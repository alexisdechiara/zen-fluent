# Zen Fluent Enhanced: the French text Zen 1.25b lacks in browser/zen-general.ftl.
# Only the messages missing from Zen's own French file: Fluent reads them
# from Enhanced's source (lib/zf-l10n.sys.mjs) after Zen's, so a message
# Zen translates later wins. Same ids as Zen's en-US file.

zen-copy-urls-confirmation =
    { $count ->
        [1] URL actuelle copiée !
       *[other] { $count } URL copiées !
    }
zen-copy-urls-as-markdown-confirmation =
    { $count ->
        [1] URL actuelle copiée en Markdown !
       *[other] { $count } URL copiées en Markdown !
    }

zen-zoom-changed-toast = { NUMBER($percentage, style: "percent") }
zen-shortcut-blocked-toast = <span>{ $shortcut }</span> encore une fois pour { $action }
zen-shortcut-blocked-toast-default-action = l’utiliser dans { -brand-short-name }
zen-appmenu-new-little-window =
    .label = Nouvelle petite fenêtre

zen-little-window-open-in-space = Ouvrir dans <b data-l10n-name="space">{ $space }</b>
zen-little-window-open-in-new-window = Ouvrir dans { -brand-short-name }
zen-little-window-choose-space =
    .tooltiptext = Choisir un espace
zen-little-window-title = Little Zen
zen-little-window-intro-title = Ouvert dans <i data-l10n-name="name">Little Zen</i>
zen-little-window-intro-description = Cliquez sur « Ouvrir dans » pour passer cette page dans une fenêtre complète, ou { $shortcut } pour fermer
zen-little-window-download-source =
    .value = De { $host }
