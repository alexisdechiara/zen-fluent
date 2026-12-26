// Zen Fluent Enhanced: whether the computer goes through a VPN, as far as
// the browser can tell without running a program or asking a web service.
//
// Firefox's network link service gives the first signal: when it lists the
// network adapters (at startup and on every IPv4 interface change), it
// raises nsINetworkLinkService.VPN_DETECTED in platformDNSIndications if an
// adapter that is up, has an address and is not a loopback or VMware's
// VMnet looks like a VPN: IfType PPP (23) or PROP_VIRTUAL (53: Wintun,
// WireGuardNT and TAP-Windows6 all report it), or "VPN" (case-sensitive) in
// its name or description (nsNotifyAddrListener.cpp,
// CheckAdaptersAddresses). It then notifies
// network:dns-suffix-list-updated, after storing the flag. Without the
// flag, no VPN is on.
//
// The flag alone is not enough: a VPN client can keep its adapter up while
// it is not connected (Tailscale does), with nothing but the link-local
// addresses Windows gives by itself (169.254.x.x, fe80::), and those raise
// the flag too. So on Windows, while the flag is up, the same list is read
// again from Windows (GetAdaptersAddresses, through js-ctypes): a VPN is
// connected when an adapter that raises the flag has a real address. That
// adapter also gives the name, when it is known to belong to a VPN (Proton
// VPN, WireGuard, OpenVPN, Mullvad…) and is the only one: an adapter that
// is not in use never names the VPN. If Windows' list cannot be read, the
// flag decides alone and nothing is named.
//
// Nothing here asks a web service: the public address, the country and the
// server stay unknown. On Linux and macOS Firefox's link service does not
// implement platformDNSIndications (it throws NS_ERROR_NOT_IMPLEMENTED):
// the state is always "unknown" there.
//
// For tests without a VPN, the hidden string pref
// zen-fluent.enhanced.vpn-card.test-state replaces the detection:
// "connected", "connected:<adapter name>", "disconnected" or "unknown"
// (empty: the real detection).
//
// API: vpnState() (a copy of the current state), subscribe(fn) (fn(state)
// on every change; returns the unsubscribe function), refresh().

import { AppConstants } from "resource://gre/modules/AppConstants.sys.mjs";
import {
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
} from "resource://gre/modules/Timer.sys.mjs";

const TEST_PREF = "zen-fluent.enhanced.vpn-card.test-state";
// Firefox's network change notifications
const TOPICS = [
  "network:link-status-changed",
  "network:link-type-changed",
  "network:dns-suffix-list-updated",
  "network:networkid-changed",
  "network:offline-status-changed",
];
// The flag is computed on Firefox's own thread after a change: read it
// again a little later too
const SETTLE = [0, 1500, 5000];
// A safety net for a change no topic announced, while a window shows
const POLL_MS = 10000;
// GetAdaptersAddresses (iphlpapi.h, iptypes.h, ipifcons.h)
const AF_UNSPEC = 0;
const AF_INET = 2;
const AF_INET6 = 23;
const SKIP_ANYCAST_MULTICAST_DNS = 0x2 | 0x4 | 0x8;
const ERROR_BUFFER_OVERFLOW = 111;
const ERROR_NO_DATA = 232;
const IF_TYPE_PPP = 23;
const IF_TYPE_SOFTWARE_LOOPBACK = 24;
const IF_TYPE_PROP_VIRTUAL = 53;
const IF_OPER_STATUS_UP = 1;
// Adapter names (connection name or description) that belong to a VPN, the
// providers' own first, the generic tunnels last
const VPN_ADAPTERS = [
  /proton/i,
  /mullvad/i,
  /nord/i,
  /expressvpn/i,
  /surfshark/i,
  /windscribe/i,
  /cyberghost/i,
  /private internet access/i,
  /ivpn/i,
  /tailscale/i,
  /zerotier/i,
  /cloudflare|\bwarp\b/i,
  /anyconnect|cisco/i,
  /globalprotect|pangp/i,
  /forti/i,
  /wireguard/i,
  /openvpn|ovpn|tap-windows/i,
  /wintun/i,
  /\bvpn\b/i,
];
/** @type {{connected: boolean|null, adapter: string|null, driver: string|null, since: number|null, simulated: boolean}} */
let state = null;
const listeners = new Set();
let watching = null;

function linkService() {
  return Cc["@mozilla.org/network/network-link-service;1"]?.getService(
    Ci.nsINetworkLinkService,
  );
}

/** true, false, or null when the platform does not say. */
function platformFlag() {
  try {
    const indications = linkService()?.platformDNSIndications;
    if (typeof indications !== "number") {
      return null;
    }
    return Boolean(indications & Ci.nsINetworkLinkService.VPN_DETECTED);
  } catch {
    return null;
  }
}

/** iphlpapi.dll's GetAdaptersAddresses and its types, loaded once. */
let api = null;

function adaptersApi() {
  if (api) {
    return api;
  }
  // What ctypes.sys.mjs does; its address changes with Firefox versions
  const scope = {};
  Cc["@mozilla.org/jsctypes;1"].createInstance()(scope);
  const { ctypes } = scope;
  const { uint32_t, int32_t, uint8_t, char16_t, voidptr_t } = ctypes;
  // The start of IP_ADAPTER_UNICAST_ADDRESS_LH and IP_ADAPTER_ADDRESSES_LH:
  // the lists are walked by their Next pointers, the rest is not needed
  const Unicast = new ctypes.StructType("ZFUnicastAddress");
  Unicast.define([
    { Length: uint32_t },
    { Flags: uint32_t },
    { Next: Unicast.ptr },
    { Sockaddr: uint8_t.ptr },
    { SockaddrLength: int32_t },
  ]);
  const Adapter = new ctypes.StructType("ZFAdapterAddresses");
  Adapter.define([
    { Length: uint32_t },
    { IfIndex: uint32_t },
    { Next: Adapter.ptr },
    { AdapterName: voidptr_t },
    { FirstUnicastAddress: Unicast.ptr },
    { FirstAnycastAddress: voidptr_t },
    { FirstMulticastAddress: voidptr_t },
    { FirstDnsServerAddress: voidptr_t },
    { DnsSuffix: voidptr_t },
    { Description: char16_t.ptr },
    { FriendlyName: char16_t.ptr },
    { PhysicalAddress: uint8_t.array(8) },
    { PhysicalAddressLength: uint32_t },
    { AdapterFlags: uint32_t },
    { Mtu: uint32_t },
    { IfType: uint32_t },
    { OperStatus: int32_t },
  ]);
  const getAdaptersAddresses = ctypes
    .open("iphlpapi.dll")
    .declare(
      "GetAdaptersAddresses",
      ctypes.winapi_abi,
      uint32_t,
      uint32_t,
      uint32_t,
      voidptr_t,
      Adapter.ptr,
      uint32_t.ptr,
    );
  api = { ctypes, Adapter, getAdaptersAddresses };
  return api;
}

/** Whether a SOCKADDR holds an address someone gave, not a link-local one. */
function isRealAddress(ctypes, sockaddr, length) {
  if (sockaddr.isNull() || length < 16) {
    return false;
  }
  const bytes = ctypes.cast(
    sockaddr,
    ctypes.uint8_t.array(length).ptr,
  ).contents;
  const family = bytes[0] | (bytes[1] << 8);
  if (family === AF_INET) {
    const [a, b] = [bytes[4], bytes[5]];
    return a !== 0 && a !== 127 && !(a === 169 && b === 254);
  }
  if (family === AF_INET6 && length >= 24) {
    const linkLocal = bytes[8] === 0xfe && (bytes[9] & 0xc0) === 0x80;
    // :: and ::1
    let empty = true;
    for (let i = 8; i < 23; i++) {
      empty &&= bytes[i] === 0;
    }
    return !linkLocal && !empty;
  }
  return false;
}

/**
 * Windows' network adapters that are up:
 * [{ name, description, type, real (has a real address) }].
 * Null when they cannot be read, or elsewhere than on Windows.
 */
function activeAdapters() {
  if (AppConstants.platform !== "win") {
    return null;
  }
  try {
    const { ctypes, Adapter, getAdaptersAddresses } = adaptersApi();
    const size = ctypes.uint32_t(16384);
    let buffer;
    let result = ERROR_BUFFER_OVERFLOW;
    // The list can grow between two calls
    for (let i = 0; i < 3 && result === ERROR_BUFFER_OVERFLOW; i++) {
      buffer = ctypes.uint8_t.array(size.value)();
      result = getAdaptersAddresses(
        AF_UNSPEC,
        SKIP_ANYCAST_MULTICAST_DNS,
        null,
        ctypes.cast(buffer.address(), Adapter.ptr),
        size.address(),
      );
    }
    if (result === ERROR_NO_DATA) {
      return [];
    }
    if (result !== 0) {
      return null;
    }
    const list = [];
    for (
      let p = ctypes.cast(buffer.address(), Adapter.ptr);
      !p.isNull();
      p = p.contents.Next
    ) {
      const adapter = p.contents;
      if (adapter.OperStatus !== IF_OPER_STATUS_UP) {
        continue;
      }
      let real = false;
      for (
        let u = adapter.FirstUnicastAddress;
        !real && !u.isNull();
        u = u.contents.Next
      ) {
        real = isRealAddress(
          ctypes,
          u.contents.Sockaddr,
          u.contents.SockaddrLength,
        );
      }
      const text = (s) => (s.isNull() ? "" : s.readString());
      list.push({
        name: text(adapter.FriendlyName),
        description: text(adapter.Description),
        type: adapter.IfType,
        real,
      });
    }
    return list;
  } catch (error) {
    console.error("[Zen Fluent Enhanced] vpn: adapters not read", error);
    return null;
  }
}

/** The adapters a VPN is connected through: Firefox's own test, plus a real address. */
function vpnAdapters(list) {
  return list.filter(({ name, description, type, real }) => {
    const has = (word) => name.includes(word) || description.includes(word);
    return (
      real &&
      type !== IF_TYPE_SOFTWARE_LOOPBACK &&
      !has("VMnet") &&
      (type === IF_TYPE_PPP || type === IF_TYPE_PROP_VIRTUAL || has("VPN"))
    );
  });
}

function simulated() {
  const value = Services.prefs.getStringPref(TEST_PREF, "").trim();
  if (!value) {
    return null;
  }
  const [kind, ...rest] = value.split(":");
  const adapter = rest.join(":").trim() || null;
  return {
    connected:
      kind === "connected" ? true : kind === "disconnected" ? false : null,
    adapter: kind === "connected" ? adapter : null,
    driver: null,
  };
}

function detect() {
  const fake = simulated();
  if (fake) {
    return { ...fake, simulated: true };
  }
  let connected = platformFlag();
  let adapter = null;
  let driver = null;
  const list = connected ? activeAdapters() : null;
  if (list) {
    const active = vpnAdapters(list);
    connected = active.length > 0;
    // With several, none can be named for sure
    if (active.length === 1) {
      const [{ name, description }] = active;
      if (VPN_ADAPTERS.some((p) => p.test(name) || p.test(description))) {
        adapter = name || description;
        driver = description && description !== adapter ? description : null;
      }
    }
  }
  return { connected, adapter, driver, simulated: false };
}

function update() {
  const next = detect();
  const previous = state;
  // "since" only when this browser saw the VPN come up
  let since = null;
  if (next.connected) {
    since =
      previous?.connected === true
        ? previous.since
        : previous && previous.connected !== true
          ? Date.now()
          : null;
  }
  const changed =
    !previous ||
    previous.connected !== next.connected ||
    previous.adapter !== next.adapter ||
    previous.driver !== next.driver ||
    previous.simulated !== next.simulated;
  state = { ...next, since };
  if (changed && previous) {
    for (const fn of [...listeners]) {
      try {
        fn(vpnState());
      } catch (error) {
        console.error("[Zen Fluent Enhanced] vpn: listener failed", error);
      }
    }
  }
}

/** The current state: { connected (true, false or null), adapter, driver, since, simulated }. */
export function vpnState() {
  if (!state) {
    update();
  }
  return { ...state };
}

/** Reads the state again now and a little later (after a network change). */
export function refresh() {
  if (!watching) {
    update();
    return;
  }
  for (const id of watching.settle) {
    clearTimeout(id);
  }
  watching.settle = SETTLE.map((ms) => setTimeout(update, ms));
}

/** The regular check; a minimized or covered window has nothing to show. */
function poll() {
  for (const win of Services.wm.getEnumerator("navigator:browser")) {
    if (!win.document.hidden) {
      update();
      return;
    }
  }
}

function startWatching() {
  const observer = { observe: () => refresh() };
  for (const topic of TOPICS) {
    Services.obs.addObserver(observer, topic);
  }
  Services.prefs.addObserver(TEST_PREF, observer);
  watching = { observer, settle: [], poll: setInterval(poll, POLL_MS) };
}

function stopWatching() {
  for (const topic of TOPICS) {
    Services.obs.removeObserver(watching.observer, topic);
  }
  Services.prefs.removeObserver(TEST_PREF, watching.observer);
  clearInterval(watching.poll);
  for (const id of watching.settle) {
    clearTimeout(id);
  }
  watching = null;
  // Unwatched, a VPN could come up unseen: "since" would be wrong
  state = null;
}

/** fn(state) on every change, while subscribed. Returns the unsubscribe. */
export function subscribe(fn) {
  listeners.add(fn);
  if (!watching) {
    startWatching();
    update();
  }
  return () => {
    listeners.delete(fn);
    if (!listeners.size && watching) {
      stopWatching();
    }
  };
}
