# Zen Fluent Enhanced: the French text of Zen's settings window (Zen 1.25).
# Zen ships this file empty in French (1.25b): Fluent reads it from
# Enhanced's source (lib/zf-l10n.sys.mjs, useFluent) after Zen's, so once
# Zen translates a message, Zen's wins. Same ids as Zen's en-US file
# (browser/zen-settings.ftl); keep them in step on a Zen update.

zen-settings-window-title =
    .title = Paramètres

zen-settings-window-restart-note = Prend effet après le redémarrage de { -brand-short-name }

zen-settings-window-pane-general = Général
zen-settings-window-pane-appearance = Apparence
zen-settings-window-pane-tabs = Onglets
zen-settings-window-pane-containers = Conteneurs
zen-settings-window-pane-links = Liens
zen-settings-window-pane-search = Recherche
zen-settings-window-pane-language = Langue
zen-settings-window-pane-shortcuts = Raccourcis
zen-settings-window-pane-advanced = Avancé
zen-settings-window-filter =
    .placeholder = Rechercher
zen-settings-window-filter-results = Résultats de la recherche
zen-settings-window-filter-no-results = Aucun paramètre ne correspond à votre recherche.
zen-settings-window-filter-more = Rechercher dans les autres paramètres
zen-settings-window-link-privacy = Vie privée et sécurité
zen-settings-window-link-passwords = Mots de passe et remplissage
zen-settings-window-link-permissions = Autorisations
zen-settings-window-link-accessibility = Accessibilité
zen-settings-window-link-mods = Mods
zen-settings-window-link-more = Autres paramètres
zen-settings-window-link-donate = Faire un don
zen-settings-window-link-about = À propos de { -brand-short-name }

zen-settings-window-default-browser = { -brand-short-name } fonctionne mieux comme navigateur par défaut
zen-settings-window-default-browser-button = Définir { -brand-short-name } par défaut
zen-settings-window-startup-header = Démarrage
zen-settings-window-launch-on-login = Ouvrir { -brand-short-name } automatiquement au démarrage de votre ordinateur
zen-settings-window-restore-session = Ouvrir les fenêtres et onglets précédents
zen-settings-window-continue-where-left-off = Reprendre là où vous vous étiez arrêté
zen-settings-window-check-default-browser = Toujours vérifier que { -brand-short-name } est votre navigateur par défaut
zen-settings-window-downloads-header = Téléchargements
zen-settings-window-download-location = Emplacement des téléchargements
zen-settings-window-download-location-other =
    .label = Autre…
zen-settings-window-download-location-ask =
    .label = Toujours demander
zen-settings-window-download-location-picker = Choisir le dossier des téléchargements

zen-settings-window-updates-header = Mises à jour
zen-settings-window-update-version = Version { $version }
zen-settings-window-update-check = Rechercher des mises à jour…
zen-settings-window-update-history = Historique des mises à jour
zen-settings-window-update-history-button = Afficher…

zen-settings-window-layout-header = Disposition
zen-settings-window-layout = Disposition des barres d’outils
zen-settings-window-layout-single = Barre d’outils unique
zen-settings-window-layout-multiple = Plusieurs barres d’outils
zen-settings-window-layout-collapsed = Barre latérale réduite
zen-settings-window-tabs-right = Afficher les onglets à droite
zen-settings-window-newtab-button = Afficher le bouton Nouvel onglet dans la liste des onglets
zen-settings-window-newtab-button-top = Garder le bouton Nouvel onglet au-dessus des onglets
zen-settings-window-backdrop-header = Fenêtre
zen-settings-window-backdrop = Arrière-plan de la fenêtre
zen-settings-window-backdrop-description = Le matériau que Windows dessine derrière les fenêtres de { -brand-short-name }
zen-settings-window-backdrop-mica =
    .label = Mica
zen-settings-window-backdrop-mica-alt =
    .label = Mica Alt
zen-settings-window-backdrop-acrylic =
    .label = Acrylic

zen-settings-window-tabs-header = Comportement
zen-settings-window-tabs-links-in-tabs = Ouvrir les liens dans des onglets plutôt que dans de nouvelles fenêtres
zen-settings-window-tabs-switch-to-new = À l’ouverture d’un lien ou d’un média dans un nouvel onglet, basculer vers celui-ci immédiatement
zen-settings-window-tabs-app-links-next-to-active = Ouvrir les liens provenant d’applications à côté de l’onglet actif
zen-settings-window-tabs-recently-used-on-close = Aller à l’onglet utilisé le plus récemment à la fermeture d’un onglet
zen-settings-window-tabs-close-on-back = Fermer un onglet en revenant en arrière sans historique
zen-settings-window-tabs-warn-on-close = Demander avant de fermer plusieurs onglets
zen-settings-window-tabs-warn-on-quit =
    { PLATFORM() ->
        [macos] Avertir avant de quitter avec ⌘Q
        [windows] Avertir avant de quitter avec Ctrl+Maj+Q
       *[other] Avertir avant de quitter avec Ctrl+Q
    }
zen-settings-window-ctrl-tab-header = Ctrl+Tab
zen-settings-window-tabs-ctrl-tab-recent = Parcourir les onglets dans l’ordre d’utilisation récente
zen-settings-window-tabs-ctrl-tab-ignore-pending = Ignorer les onglets non chargés
zen-settings-window-tabs-ctrl-tab-ignore-essentials = Ignorer les Essentiels
zen-settings-window-pinned-header = Onglets épinglés
zen-settings-window-pinned-restore = Ramener les onglets épinglés à leur page épinglée au démarrage
zen-settings-window-pinned-separate-essentials = Garder des Essentiels distincts pour chaque conteneur
zen-settings-window-spaces-header = Espaces
zen-settings-window-spaces-sync-pinned-only = Ne synchroniser que les onglets épinglés entre les fenêtres
zen-settings-window-spaces-force-container = Basculer vers l’espace dont un conteneur est le conteneur par défaut à l’ouverture d’onglets de ce conteneur
zen-settings-window-spaces-hide-default-container = Masquer l’indicateur de conteneur pour le conteneur par défaut d’un espace

zen-settings-window-containers-description = Les conteneurs séparent les cookies et les connexions. Faites-les glisser pour les réordonner.
zen-settings-window-containers-add = Ajouter un conteneur…
zen-settings-window-containers-edit =
    .title = Modifier
zen-settings-window-containers-remove =
    .title = Supprimer
zen-settings-window-containers-remove-title = Supprimer ce conteneur ?
zen-settings-window-containers-remove-body =
    { $count ->
        [one] Supprimer ce conteneur ferme { $count } onglet de conteneur.
       *[other] Supprimer ce conteneur ferme { $count } onglets de conteneur.
    }
zen-settings-window-containers-remove-confirm = Supprimer
zen-settings-window-containers-remove-cancel = Annuler

zen-settings-window-little-header = Little { -brand-short-name }
zen-settings-window-little-description = Little { -brand-short-name } est une fenêtre { -brand-short-name } plus petite et plus simple, idéale pour les liens venant d’autres applications ou les liens temporaires que vous ne voulez pas dans la fenêtre principale.
zen-settings-window-little-global-shortcut = Ouvrir Little { -brand-short-name } avec son raccourci depuis n’importe quelle application
zen-settings-window-little-global-shortcut-key = Ouvrir Little { -brand-short-name } en appuyant sur { $shortcut } dans n’importe quelle application
zen-settings-window-little-external-links = Les liens venant d’autres applications s’ouvrent dans Little { -brand-short-name }
zen-settings-window-glance-header = Glance
zen-settings-window-glance-description = Glance ouvre un lien dans un aperçu par-dessus l’onglet actuel. Idéal pour une consultation rapide.
zen-settings-window-glance-trigger = Ouvrir Glance en cliquant sur un lien avec { $shortcut } enfoncé
zen-settings-window-glance-external-links = Ouvrir Glance en cliquant sur un lien vers un autre site
zen-settings-window-glance-external-links-note = Ne concerne que les Essentiels et les onglets épinglés
zen-settings-window-space-routing = Choisissez où les liens s’ouvrent dans { -brand-short-name }.
zen-settings-window-space-routing-button = Routage des espaces…

zen-settings-window-search-engine = Moteur de recherche par défaut
zen-settings-window-search-suggestions = Afficher les suggestions de recherche
zen-settings-window-search-suggestions-private = Afficher les suggestions de recherche dans les fenêtres privées
zen-settings-window-search-engines-header = Moteurs de recherche
zen-settings-window-search-engines-description = Saisissez le mot-clé d’un moteur dans la barre d’adresse pour rechercher avec lui. Désactivez un moteur pour le masquer de la recherche.
zen-settings-window-search-keyword =
    .placeholder = Mot-clé
    .aria-label = Mot-clé
zen-settings-window-search-engine-remove =
    .title = Supprimer
zen-settings-window-search-add = Ajouter un moteur de recherche…
zen-settings-window-search-restore = Restaurer les moteurs par défaut

zen-settings-window-language = Langue de { -brand-short-name }
zen-settings-window-language-note = La changer pourrait permettre aux sites web de vous pister plus facilement.
zen-settings-window-language-more =
    .label = Plus de langues…
zen-settings-window-website-languages = Langues préférées pour les sites web
zen-settings-window-website-languages-button = Choisir…
zen-settings-window-translations-header = Traductions
zen-settings-window-translations-enabled = Traduire les pages web
zen-settings-window-translations-offer = Proposer de traduire les pages dans d’autres langues
zen-settings-window-translations-languages = Langues à toujours ou ne jamais traduire
zen-settings-window-translations-button = Paramètres de traduction…
zen-settings-window-spelling-header = Orthographe
zen-settings-window-spellcheck = Vérifier l’orthographe pendant la saisie
zen-settings-window-dictionaries = Dictionnaires
zen-settings-window-dictionaries-download = Télécharger des dictionnaires…

zen-settings-window-shortcuts-search =
    .placeholder = Saisissez un nom de fonction ou un raccourci
zen-settings-window-shortcuts-header = Raccourcis clavier
zen-settings-window-shortcuts-description = Sélectionnez un raccourci, puis cliquez sur ses touches pour en enregistrer de nouvelles. Appuyez sur Suppr pour le retirer ou sur Échap pour annuler.
zen-settings-window-shortcuts-customized = Vos raccourcis
zen-settings-window-shortcuts-conflict =
    .aria-label = Quand un site web utilise le même raccourci
zen-settings-window-shortcuts-conflict-both =
    .label = Utiliser les deux
zen-settings-window-shortcuts-conflict-zen =
    .label = Privilégier { -brand-short-name }
zen-settings-window-shortcuts-conflict-website =
    .label = Privilégier le site web
zen-settings-window-shortcuts-conflict-both-description = Appuyez une fois sur un raccourci pour utiliser celui du site web. Appuyez deux fois pour utiliser celui de { -brand-short-name }.
zen-settings-window-shortcuts-conflict-zen-description = Quand un site web utilise le même raccourci, celui de { -brand-short-name } s’exécute toujours.
zen-settings-window-shortcuts-conflict-website-description = Quand un site web utilise le même raccourci, celui du site web s’exécute toujours.
zen-settings-window-shortcuts-conflict-reserved-description = { -brand-short-name } exécute toujours ce raccourci : les sites web ne peuvent pas le reprendre.
zen-settings-window-shortcuts-reset-one = Rétablir le raccourci par défaut
zen-settings-window-shortcuts-more = •••
    .title = Plus
zen-settings-window-shortcuts-menu-remove =
    .label = Supprimer le raccourci
zen-settings-window-shortcuts-menu-reset-all =
    .label = Rétablir tous les raccourcis
zen-settings-window-shortcuts-menu-extensions =
    .label = Raccourcis des extensions…
zen-settings-window-shortcuts-unassigned = ---
zen-settings-window-shortcuts-recording = Appuyez sur des touches…
zen-settings-window-shortcuts-no-window = Ouvrez une fenêtre { -brand-short-name } pour voir et modifier ses raccourcis.
zen-settings-window-shortcuts-no-results = Aucun raccourci ne correspond à votre recherche.

zen-settings-window-sync-signed-out = Emportez { -brand-short-name } partout
zen-settings-window-sync-signed-out-description = Connectez-vous pour synchroniser vos espaces, marque-pages, mots de passe et plus encore entre vos appareils.
zen-settings-window-sync-sign-in = Se connecter…
zen-settings-window-sync-account-header = Compte
zen-settings-window-sync-manage-account = Gérer le compte
zen-settings-window-sync-not-verified = Ce compte doit être vérifié
zen-settings-window-sync-login-failed = Reconnectez-vous pour continuer à synchroniser
zen-settings-window-sync-sign-in-again = Se reconnecter…
zen-settings-window-sync-header = Synchronisation
zen-settings-window-sync-settings = Paramètres de synchronisation…
zen-settings-window-dialog-done = Terminé
zen-settings-window-dialog-close =
    .title = Fermer
    .aria-label = Fermer
zen-settings-window-sync-off = La synchronisation est désactivée
zen-settings-window-sync-turn-on = Activer la synchronisation…
zen-settings-window-sync-status = État
zen-settings-window-sync-status-syncing = Synchronisation…
zen-settings-window-sync-status-never = Pas encore synchronisé
zen-settings-window-sync-status-just-now = Mis à jour à l’instant
zen-settings-window-sync-status-date = Mis à jour le { DATETIME($date, dateStyle: "medium", timeStyle: "short") }
zen-settings-window-sync-now = Synchroniser maintenant
zen-settings-window-sync-engine-spaces = Espaces
zen-settings-window-sync-spaces-unpinned = Inclure les onglets non épinglés
zen-settings-window-sync-spaces-unpinned-description = Synchroniser aussi les onglets ordinaires de chaque espace, pas seulement vos onglets épinglés et vos dossiers.
zen-settings-window-sync-engine-bookmarks = Marque-pages
zen-settings-window-sync-engine-history = Historique
zen-settings-window-sync-engine-tabs = Onglets ouverts
zen-settings-window-sync-engine-passwords = Mots de passe
zen-settings-window-sync-engine-addons = Modules complémentaires
zen-settings-window-sync-engine-prefs = Paramètres
zen-settings-window-sync-note = Les données synchronisées sont chiffrées de bout en bout.
zen-settings-window-sync-connect-device = Connecter un autre appareil…
zen-settings-window-sync-sign-out = Se déconnecter…
zen-settings-window-sync-more = Plus de paramètres de synchronisation…

zen-settings-window-browsing-header = Navigation
zen-settings-window-smooth-scroll = Utiliser le défilement doux
zen-settings-window-autoscroll = Utiliser le défilement automatique
zen-settings-window-caret-browsing = Toujours utiliser les touches de direction pour naviguer dans les pages
zen-settings-window-find-as-you-type = Rechercher du texte dès que vous commencez à taper
zen-settings-window-media-header = Médias
zen-settings-window-drm = Lire le contenu protégé par DRM
zen-settings-window-pip-toggle = Afficher les contrôles vidéo d’incrustation
zen-settings-window-pip-auto = Activer l’incrustation quand vous quittez un onglet avec une vidéo
zen-settings-window-window-header = Fenêtre
zen-settings-window-haptic-feedback = Retour haptique lors du réordonnancement des onglets
zen-settings-window-drag-from-content = Déplacer la fenêtre depuis le haut de la page
zen-settings-window-compact-flash-popup = Afficher brièvement la barre d’outils en changeant d’onglet en mode compact
zen-settings-window-performance-header = Performances
zen-settings-window-more-settings = Autres paramètres…
