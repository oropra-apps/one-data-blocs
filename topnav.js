// ============================================================================
//  TOP NAV — module One Data (OD.define)  v59 — LIEN ONE STOCK
//  v59 (23/12/2026) : menu Véhicules, entrée « One Stock » (page /one-stock),
//    affichée si la base ouvre l'atelier VO au compte (vo_atelier_droits). Le
//    contrôle d'accès accepte aussi une réponse de la forme { acces: true }.
//  v58 (10/12/2026) : menu de l'avatar, entrée « Ma formation » (page
//    /deploiement, vue formation) affichée si la base répond oui (RPC
//    dep_formation_acces : utilisateur installé ayant un parcours de
//    coaching). La vue demandée est passée à la page par __OD_DEP_VUE__.
//  v57 (10/12/2026) : module Déploiement.
//    · menu de l'avatar, entrée « Déploiement » (page /deploiement), affichée
//      si la base répond oui (RPC dep_acces : membre d'un projet actif) ;
//    · invités du projet (rôles 14 Intervenant projet et 15 Coach : comptes
//      sans site) : aucun menu métier, ni Delco, ni recherche, ni client, ni
//      sélecteur de site ; le logo et toute autre page ramènent à /deploiement.
//  v56 (09/12/2026) : Management › Reporting (page Performances, vue reporting),
//    affiché seulement si reporting_acces() répond oui.
//  v55 (08/12/2026) : au premier affichage de la session, les titres du menu
//    n'apparaissent qu'une fois leurs pastilles arrivées (vers 1,8 s après
//    l'ouverture de la page) : ils
//    glissaient de 10 à 20 px à chaque pastille (Leads, Campagnes, Delco).
//  v54 (08/12/2026) : la recherche et les titres ne font plus d'aller-retour
//    au chargement (mesuré sur l'accueil Team Colin) :
//    · la nav n'est plus reconstruite quand rien n'a changé : la reconstruction
//      vers 1,5 s démontait la recherche et l'historique des clients, la
//      recherche sautait de 245 px puis revenait, et la pastille Delco
//      disparaissait / réapparaissait (les titres du menu bougeaient avec) ;
//    · le bloc « dernier client consulté + historique » et le bouton du site
//      ont une largeur fixe : leur contenu qui arrive ne pousse plus la
//      recherche (elle bougeait à chaque nom chargé) ;
//    · la sous-barre a une hauteur fixe (elle oscillait entre 114 et 116 px).
//  v53 (essai du 08/12, retiré) : place de la barre de défilement réservée et
//    bandeau de l'accueil sur une ligne — jugé pire, abandonné.
//  v52 (03/12/2026) : croix de fermeture des fenêtres (Mon compte, dépôt)
//    centrée dans son bouton ; textes des boutons centrés (la feuille de
//    style de l'hôte alignait les boutons à gauche).
//  v51 (03/12/2026) : menu de l'avatar, entrée « Déposer un export DMS »
//    (visible si la base répond oui : RPC depot_dms_acces — administrateurs
//    et comptes de public.depot_dms_habilitation). La fenêtre téléverse le
//    fichier (Excel ou CSV) dans le bucket privé depot-dms, l'inscrit
//    (depot_dms_declarer) et suit son chargement (depot_dms_liste) : la VM le
//    pose dans le dépôt SFTP sous son nom canonique et lance le chargeur.
//  v50 (30/11/2026) : dans la liste de la pastille, « Retirer » à côté de
//    « Créer » : écarte la fiche préparée sans rien créer (toujours possible,
//    BACS ouvert ou non). La recherche client est prévenue (od-prepa-maj).
//  v49 (30/11/2026) : à gauche du sélecteur de site, une pastille « N fiches
//    à créer » liste les fiches clients que le vendeur a préparées sur
//    l'application mobile (table mobile_fiche_preparation, visible de son
//    seul auteur). Grisée tant que BACS est fermé sur le poste (veille BACS),
//    en couleur dès qu'il est ouvert. « Créer » ouvre la fenêtre de création
//    de la recherche client pré-remplie (client-search v31). Sans fiche
//    préparée — tous les comptes hors essais de l'application mobile — rien
//    ne s'affiche. Masquée sur téléphone.
//  v48 (26/11/2026) : l'entrée « Email Support » du menu Mon compte est
//    retirée.
//  v47 (17/11/2026) : « Cockpit marketing » s'affiche si la base répond oui
//    (RPC mkt_acces, champ acces des items). Pilote : seuls les utilisateurs
//    de od_predict.mkt_acces ; table vide = rôles 1, 2, 5, 6, 7, 8.
//  v46 (17/11/2026) : menu Leads, entrée « Cockpit marketing » (page
//    /cockpit-marketing, module cockpit-mkt) visible des seuls rôles 1, 2, 5,
//    6, 7 et 8 (nouveau champ roles des items de menu).
//  v45 (13/11/2026) : à droite de la pastille du Pool (Leads), une pastille VERTE
//    compte les clients à relancer dans les campagnes du site choisi : ceux à
//    prendre en libre-service et ceux déjà pris par l'utilisateur, non traités
//    (RPC campagne_compte(p_id_site)). Même rafraîchissement que le Pool.
//  v44 (06/11/2026) : Vroom Team (rôle 10) — plus de page Notifications
//    (« On vous attend ») ni de pastille sur « Clients » : ses rappels sont
//    dans son poste (« Rappels dus »). Pastille « Clients » aussi retirée
//    pour le rôle 13, qui n'avait déjà plus la page.
//  v43 (04/11/2026) : « Mon compte » complet (RPC mon_compte) : identité,
//    fonction, licence, responsable, sites et rôles ; téléphonie (numéro
//    affiché dans l'annuaire, modifiable ; poste et ligne directe 3CX ;
//    numéro One Data ; SMS ; WhatsApp) ; messagerie connectée et signature ;
//    rattachement BACS ; changement de mot de passe ; déconnexion.
//  v42 (03/11/2026) : accès « Appels entrants » (rôle 13). Menus réduits à
//  Clients › Base client et Véhicules › Stock VN / Stock VO ; bouton
//  « + Nouveau lead » dans la barre (ancre #od-lead-appel, module
//  'lead-appel') ; ni Delco, ni notifications, ni leads, ni pages de
//  pilotage. Toute autre page (accueil compris) le ramène à la Base client.
//  v41 (02/11/2026) : CHAMP DE RECHERCHE au centre de la barre client/site.
//  La nav ne pose qu'une ancre (#od-recherche, module 'recherche') entre le
//  client sélectionné et le sélecteur de site ; tout le reste vit dans
//  recherche.js. Pas d'ancre pour le préparateur (rôle 12), qui n'a que son
//  planning. Sous 560 px, le champ passe sur sa propre ligne, pleine largeur,
//  sous le client et le site. Si le module n'est pas encore publié pour le
//  tenant, l'ancre reste vide et la barre garde son aspect actuel.
//  v38 (02/11/2026) : compte « Préparateur » (rôle 12) : aucun menu, ni
//  Delco, ni fiche client, ni arbitrage ; seule la page d'accueil (son
//  planning). Toute autre page le ramène à l'accueil. Le menu de l'avatar
//  ne garde que « Se déconnecter ».
//  v37 (30/10/2026) : la pastille « Leads » compte le Pool du SITE CHOISI
//  dans le sélecteur de site (lead_pool_compte(p_id_site)), et se met à jour
//  au changement de site. Avant : le Pool de tous les sites de l'utilisateur
//  (un vendeur d'Arcueil rattaché aussi à Sceaux voyait « 99+ »).
//  v36 (28/10/2026) : plus d'« Import VN » dans le menu Véhicules (Team Colin),
//  et jamais de Delco pour les opérateurs VROOM (rôle 10), quel que soit le
//  socle chargé.
//  v35 (27/10/2026) : entrée « Leads » à part entière dans la barre, avec
//  deux pages : Leads management (le travail à faire) et Leads performances
//  (l'onglet Leads de la page Performances). Compteur sur l'entrée pour les
//  vendeurs (4) et les chefs des ventes (3) : les leads libres dans le Pool
//  de leurs sites (lead_pool_compte), rouge dès qu'un lead est hors délai,
//  orange sinon. Rafraîchi chaque minute et au retour sur l'onglet.
//  v34 (27/10/2026) : VEILLE BACS commune à toute l'application (voir le
//  bloc « VEILLE BACS » en fin de module) : bandeau rouge sous la nav quand
//  BACS est fermé, expiré ou injoignable pour un utilisateur synchronisé,
//  bouton « Ouvrir BACS », vidage de la file à la réouverture, événement
//  'od-bacs-etat' pour les modules. Rien sur téléphone.
//  v33 (26/10/2026) : la nav pose la FAVICON (le O de One Data). Le site
//  déployé ne sert ni /favicon.ico ni /images/*-favicon-oropra.png : le repli
//  SPA de l'hébergement répond par la page HTML de redirection vers /fr/, et
//  l'onglet restait sans icône. Les icônes vivent désormais dans ce dépôt
//  (assets/favicon/, épinglées au tag topnav-v33) et la nav remplace les
//  balises icon et apple-touch-icon de la page. Un tenant peut porter sa
//  propre icône via tenant.favicon_url ; à défaut, le O.
//  v32 (22/10/2026) : le lien Delco n'apparait qu'aux licences Intelligence et
//  Full (OD.peut('delco'), socle v29).
//  v30 (07/10/2026) : l'arbitrage des doublons n'apparait qu'aux roles qui
//  le tranchent — administrateur (1), vendeur (4), secretaire (9) —, comme
//  la base le fait depuis 20261007430000. Corrige aussi un defaut d'affichage
//  ancien : .od-arb-bar (display:flex) et .od-arb-badge (display:inline-flex)
//  l'emportaient sur l'attribut hidden. A zero dossier, la barre restait donc
//  affichee avec une pastille orange vide, et l'entree Doublons du menu de
//  l'avatar avec une pastille rouge vide. Constate en recette sur le compte
//  marketing (largeur 644 px).
//  v29 (07/10/2026) : pas de lien Delco pour les vendeurs (4) ni les
//  secretaires (9).
//  v24 (06/10/2026) : l'arbitrage gagne une TROISIEME COLONNE de saisie et la
//  ligne NATURE (particulier / societe), jusque-la totalement absente alors
//  qu'elle commande toute la presentation de la fiche client. 15,2 % des
//  fiches de la file sont marquees entreprise sans porter de SIRET : la ligne
//  reste donc affichee meme quand les deux cotes sont d'accord, et une alerte
//  signale « societe sans SIRET ». Corrige aussi un cas ou le choix de
//  l'arbitre etait ignore : quand un seul des deux cotes portait une valeur,
//  cliquer « non renseigne » ne changeait rien. Et le COMPTEUR passe sur la
//  barre, a cote de Delco : il ne vivait que dans le menu de l'avatar, et le
//  bandeau, seule surface visible, se tait 30 minutes quand on clique sa croix.
//
//  v25 (06/10/2026) : trois corrections d'affichage du meme defaut.
//  1. Le compteur survit a la reconstruction de la nav. build() repart d'un
//     `r.innerHTML = …`, ce qui effacait le bandeau accroche au conteneur :
//     a chaque navigation dans le SPA il disparaissait, et rien ne le
//     redessinait avant le prochain retour sur l'onglet. D'ou un compteur
//     present, puis absent, puis present, sans que personne n'ait rien
//     touche. On repeint depuis le dernier compte connu, sans requete.
//  2. Il parait des la connexion (1,2 s) au lieu d'attendre que le
//     navigateur s'ennuie (jusqu'a 9 s). Cette attente se justifiait quand le
//     comptage coutait 5 s de serveur ; il en coute 8 a 49 ms.
//  3. Les lignes d'arbitrage tiennent sur une ligne : la provenance, qui
//     etait repetee dans chaque carte, passe en en-tete de colonne une fois
//     pour toutes. Mesure au rendu : 5 lignes sur 6 a 40-42 px, seule une
//     adresse de 34 caracteres en occupe trois.
//
//  v26 (06/10/2026) : les dates de naissance s'affichent en jj/mm/aaaa dans
//  les deux colonnes de valeurs, dans la fiche finale et dans le repli des
//  champs identiques. Affichage seul : la valeur transmise a client_arbitrer
//  est relue depuis la fiche, jamais depuis le texte a l'ecran, et reste donc
//  en ISO.
//
//  v27 (06/10/2026) : apres une fusion, on ENCHAINE sur le dossier suivant au
//  lieu de fermer la modale et de partir sur la fiche client. Ce detour se
//  justifiait tant que l'arbitrage ne montrait pas tout ; depuis que la
//  nature, la civilite et la saisie libre y sont, il ne coute plus qu'une
//  navigation complete entre deux dossiers. La fiche reste a un clic depuis
//  le message de confirmation. Corrige au passage un defaut ancien : ce
//  message etait pose dans #od-arb, que arbRender reconstruit par innerHTML,
//  et vivait donc 430 ms au lieu des six secondes prevues — pour tous les
//  messages de fin d'action, pas seulement celui-ci.
//
//  v28 (06/10/2026) : les colonnes de l'arbitrage tombent enfin en face. Deux
//  causes, mesurees au rendu dans Chromium. 1) `1fr` vaut `minmax(auto,1fr)`,
//  donc chaque colonne gardait un plancher a la largeur de son contenu
//  insecable ; comme chaque ligne est une grille independante, un e-mail ou
//  une adresse longue elargissait sa colonne sur SA ligne seulement. Passe en
//  minmax(0,1fr). 2) La ligne d'en-tete portait la classe `od-arb-head`, deja
//  prise par la barre de titre de la modale (gap:14px, padding:18px 22px) :
//  elle en heritait et resolvait ses colonnes a 166,7 px contre 181,3 px pour
//  les autres. Renommee `od-arb-cols`. Les sept lignes partagent desormais
//  exactement les memes bords.
//  Chaque ligne a trancher porte un champ de saisie libre, alimente par
//  ref_type_client pour la civilite : BACS annoncait « Mme » pour un monsieur
//  au prenom compose, et l'arbitre devait fusionner l'erreur avant de
//  la corriger dans la fiche.
//  v23 (06/10/2026) : un echec du comptage n'efface plus le badge ni le
//  bandeau d'arbitrage. Trois reponses 500 relevees en une heure dans la nuit
//  du 05 au 06/10, toutes des depassements du statement_timeout de 8 s : le
//  compteur disparaissait de l'ecran sans un mot. On conserve le dernier
//  compte connu et on reessaie a 20 puis 40 secondes.
//  v22 (05/10/2026) : le badge ne se rafraichit plus a la fermeture de la modale
//  d'arbitrage mais une fois le navigateur libre. Mesure juste apres une fusion :
//  5 927 ms de temps serveur pour ce comptage, lance pile au montage de la fiche
//  client. C'est ce qui rendait la navigation apres fusion si lente.
//  v21 (05/10/2026) : le badge d'arbitrage appelle client_file_arbitrage_compte
//  au lieu de la fonction complete. Celle-ci fabriquait 99 lignes et 198 apercus
//  clients pour afficher un chiffre : 5 028 ms de temps serveur a froid, releves
//  sur le demarrage du 05/10/2026. L'ouverture de la modale garde, elle, la
//  fonction complete — c'est la qu'on a besoin des lignes.
//
//  CE QUI CHANGE EN v3
//  Le sélecteur de site listait les sites à plat. Sur un groupe de vingt-sept
//  sites répartis en deux marques et douze affaires, ce n'était plus un
//  sélecteur mais une liste à lire — et il ne permettait de choisir qu'une
//  feuille : ni « tout mon périmètre », ni une marque, ni une affaire.
//
//  Il devient une ARBORESCENCE marque › affaire › site, alimentée par
//  oropraSite.getSites() qui portait déjà reseau et affaire. Chaque ligne est un
//  choix ; le chevron déplie sans choisir. En dessous de sept sites, la liste
//  plate est conservée : un arbre à deux branches ferait perdre du temps.
//
//  Il appelle setPerimetre({level,key}) du bus v3. Sur un bus v2, qui ne connaît
//  que setSiteId, il retombe automatiquement sur la liste plate — la nav ne
//  casse donc pas si les deux modules ne sont pas déployés ensemble.
//
//  (v2, étape B — refresh user au montage)
//  Extrait de authDefine. Rendu dans __anchor (#nav-root) ; logo via
//  ctx.tenant.logo_url ; ref morte Userconnected retirée.
//  GARDÉS (constants de l'app partagée, identiques pour tous les tenants) :
//  PAGE_UID, VAR_CLIENT, VAR_NB_NOTIFS, FICHE_TAB_VAR + tout l'auto-persistance
//  (observer/heartbeat) qui maintient la nav à travers les navigations.
// ============================================================================
OD.define('topnav', {
  _inited: false,
  mount(__anchor, ctx) {
    __anchor.id = 'nav-root';
    if (this._inited) return;
    this._inited = true;
(function () {
  if (!window.wwLib) { return; }
  const wwLib = window.wwLib;
  const doc = __anchor.ownerDocument || wwLib.getFrontDocument();
  const ROOT_ID = 'nav-root';
  const NAV_VER = 59; // <- numéro de version (témoin de chargement)

  // ------------------------------------------------------------- favicon
  // Posée une fois par chargement de l'app ; les balises existantes (icônes
  // de l'export WeWeb, introuvables sur l'hébergement) sont remplacées.
  (function poserFavicon() {
    try {
      const BASE = 'https://cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@topnav-v33/assets/favicon/';
      const perso = (ctx && ctx.tenant && ctx.tenant.favicon_url) || '';
      const head = doc.head || doc.getElementsByTagName('head')[0];
      if (!head || head.querySelector('link[data-od-favicon]')) return;
      head.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]').forEach(function (l) { l.remove(); });
      const poser = function (rel, href, type, sizes) {
        const l = doc.createElement('link');
        l.rel = rel; l.href = href; l.setAttribute('data-od-favicon', '1');
        if (type) l.type = type;
        if (sizes) l.setAttribute('sizes', sizes);
        head.appendChild(l);
      };
      if (perso) {
        poser('icon', perso);
        poser('apple-touch-icon', perso);
      } else {
        poser('icon', BASE + 'favicon.svg', 'image/svg+xml');
        poser('icon', BASE + 'favicon-32.png', 'image/png', '32x32');
        poser('icon', BASE + 'favicon-16.png', 'image/png', '16x16');
        poser('apple-touch-icon', BASE + 'apple-touch-icon-180.png', null, '180x180');
      }
    } catch (e) { /* une icône manquante ne doit jamais bloquer la nav */ }
  })();

  // La barre du haut est un sélecteur de SITE, et rien d'autre.
  //
  // L'essai inverse a été fait : elle portait l'arborescence marque › affaire ›
  // site, et le périmètre choisi là valait pour toute l'application. Il a échoué
  // pour une raison de fond. La barre est partagée par toutes les pages, mais
  // aucune page opérationnelle ne sait travailler sur « une marque » : le kanban
  // se vidait (sa requête exige un site et un vendeur), le lead management
  // ignorait l'événement et restait figé sur son dernier site, les listes VN/VO
  // et l'agenda suivaient le même chemin. Un seul écran savait l'exploiter.
  //
  // Le périmètre multi-niveaux vit donc dans les pages qui savent agréger —
  // dashboard, lead management, suivi d'activité — chacune avec le sien.
  //
  // Le code d'arborescence (arbrePerim, htmlPerim, plis) est conservé tel quel :
  // il est juste débranché. Repasser ce drapeau à true le réactive en entier.
  const PERIM_EN_TOPNAV = false;
  try { window.__navVer = NAV_VER; } catch (e) {}
  function root() { return doc.getElementById(ROOT_ID); }
  // NB : on ne fait PLUS de "early return" si #nav-root est absent. Tout le démarrage
  // (rendu immédiat si possible + observer ré-armé + filets) est géré par boot(),
  // appelé en bas après toutes les déclarations. L'ancien flag __navWaiting pouvait
  // rester coincé à true (poll épuisé / navigation) et bloquait définitivement le
  // rendu -> nav qui ne réapparaissait qu'en relançant le JS à la main.

  // ---------------------------------------------------------------- constantes
  // Navigation par CHEMIN d'URL (comme l'embed Delco : wwLib.goTo("/fr/delco")).
  // LANG_PREFIX = préfixe de langue de l'app. Mets '' si un jour l'app n'a plus de /fr/.
  const LANG_PREFIX = '/fr';
  const P = {
    accueil:   '/accueil',
    admin:     '/admin',
    client:    '/client',
    notifs:    '/notifications',
    pipe:      '/pipe-commercial',
    perf:      '/performances',
    objectifs: '/objectifs',
    bilat:     '/bilaterales',
    activite:  '/activite',
    marketing: '/marketing',
    cockpitMkt: '/cockpit-marketing',
    voListe:   '/vo-liste',
    oneStock:  '/one-stock',
    vnListe:   '/vn-liste',
    vnConfig:  '/bdc-vn',
    delco:     '/delco',
    annuaire:  '/annuaire',
    tutos:     '/tutos',
    deploiement: '/deploiement',
    auth:      '/authentification',
    ficheClient: '/fiche-client'
  };
  // UID de page WeWeb (réf. référentiel section 5.1 + UID /vn-liste & /vn-config fournis).
  // Utilisés UNIQUEMENT dans l'ÉDITEUR : wwLib.wwApp.goTo(uid) y donne un vrai SPA, fenêtres
  // synchronisées, sans imbrication. En PROD, on navigue par CHEMIN (URL propre /fr/xxx, voir
  // goPage), car un UID en prod s'inscrit tel quel dans l'URL -> route inexistante au refresh
  // -> page blanche. Clé = path de P.
  const PAGE_UID = {
    '/accueil':          'f84d6f00-de35-45b9-ae23-c1f1e46bfa69',
    '/admin':            '1d30e3ac-fdee-4cce-b9c5-190aee995d23',
    '/client':           'f5b60fe2-bc14-4b3e-ba84-82ddfa11248c',
    '/notifications':    '8868fa49-e115-482d-9da2-4249e16196da',
    '/pipe-commercial':  '9e90d49a-215f-4c2b-b2bb-2d7c4f9aabd6',
    '/performances':     '1499f15f-e8cb-4561-aea8-bdeeeb080b68',
    '/objectifs':        'c9b4f9a6-460a-4365-8a06-95e30a13cbdb',
    '/bilaterales':      '7bfcfe73-4e89-40cf-bc84-1e07ddb478a6',
    '/activite':         '55717966-7e07-4957-9969-399198cce1ad',
    '/marketing':        '99519997-f935-471a-9147-b0118191b991',
    '/vo-liste':         '188b0f0b-5e80-4a77-a856-26469b08b614',
    '/vn-liste':         '08106b65-19e5-4e36-bdbb-2b12f67a2b6c',
    '/bdc-vn':           '5ecc8832-d99b-47c7-a853-0921624d80ef',
    '/delco':            'da5005d5-42e4-4b37-9d42-f8b8728ddb0e',
    '/annuaire':         'a6c1a683-2490-4263-8dc5-5e187bcbec87',
    '/tutos':            '3395973c-c8eb-476b-bda2-9862b5a3e30f',
    '/authentification': 'a97c534c-b592-4282-bd20-d0333f28ff75',
    '/fiche-client':     '259f1951-a2d4-4b90-ac83-0b3febe1d4ec'
  };
  const VAR_CLIENT = '55490583-c88b-4748-916e-4d203db07742';
  // Onglet actif de la fiche client : variable globale (Number) liée au champ
  // "Active tab index" du composant Tabs. On la force à 0 (= onglet "Fiche client")
  // au clic sur le nom du client, pour ne pas retomber sur le dernier onglet consulté.
  const FICHE_TAB_VAR = 'fb2cad2c-cd04-42e0-8909-e3c91c8dcfac';
  const FICHE_TAB_DEFAULT = 0;
  const VAR_NB_NOTIFS = '9fc0eca4-2325-4774-8e27-4c66515a9166';
  const LOGO_URL = (ctx && ctx.tenant && ctx.tenant.logo_url) || "";   // logo du tenant

  // ---------------------------------------------------------------- helpers
  // Détecte l'éditeur WeWeb : l'app y tourne dans une iframe de preview (window != top),
  // alors qu'en prod elle est au top-level. On NE FAIT JAMAIS de changement de location.*
  // dans l'éditeur : une URL relative s'y résout sur l'origine de l'ÉDITEUR -> l'éditeur se
  // recharge dans sa propre preview -> imbrications en poupées russes.
  function inEditor() {
    try { return window.self !== window.top; } catch (e) { return true; } // cross-origin -> iframe -> éditeur
  }
  function goPage(path) {
    if (!path) return;
    const uid = PAGE_UID[path];
    if (inEditor()) {
      // ÉDITEUR : navigation par UID UNIQUEMENT -> vrai SPA interne, fenêtres synchronisées,
      // aucune imbrication. Surtout PAS de chemin ici : une URL relative se résoudrait sur
      // l'origine de l'ÉDITEUR -> l'éditeur se recharge dans sa preview (poupées russes).
      if (uid) {
        try { wwLib.wwApp.goTo(uid); return; } catch (e) {}
        try { wwLib.goTo(uid); return; } catch (e) {}
      }
      return; // pas d'UID connu -> on ne tente rien en éditeur (éviter l'imbrication)
    }
    // PROD : navigation par CHEMIN -> URL propre /fr/xxx (comme l'embed Delco : wwLib.goTo("/fr/delco")).
    // C'est une vraie route, donc le rechargement de page fonctionne. À l'inverse, l'UID en prod
    // s'inscrit tel quel dans l'URL -> route inexistante au refresh -> page blanche.
    const href = LANG_PREFIX + path;
    try { wwLib.goTo(href); return; } catch (e) {}
    try { const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; w.location.href = href; } catch (e) {}
  }
  // Déconnexion RÉELLE :
  //  - on coupe la session Supabase (signOut vide le token en localStorage) ;
  //  - puis on revient au login. ÉDITEUR : par UID (vrai SPA, aucune imbrication, aucun
  //    location.*). PROD : la page d'auth est la page d'ACCUEIL servie à la racine (/fr/),
  //    donc on force un rechargement complet vers '/' -> état réinitialisé + URL propre.
  //    (Naviguer vers /fr/authentification serait un 404 : cette route n'existe pas.)
  async function goAuth() {
    // vide le cache user AVANT de couper la session (éditeur SPA + prod)
    try { const w = wwLib.getFrontWindow(); w.oropraUser = null; w.__oropraUserPromise = null; w.__oropraAuthUid = null; } catch (e) {}
    try {
      const sb = wwLib.wwPlugins && wwLib.wwPlugins.supabase && wwLib.wwPlugins.supabase.instance;
      // scope 'local' : ne ferme QUE la session de ce navigateur. Par défaut,
      // signOut() est 'global' et déconnecte l'utilisateur de tous ses appareils
      // (PC du showroom, téléphone…) — constaté en recette Team Colin le 08/10/2026.
      if (sb && sb.auth && typeof sb.auth.signOut === 'function') { await sb.auth.signOut({ scope: 'local' }); }
    } catch (e) {}
    if (inEditor()) {
      const authUid = PAGE_UID['/authentification'];
      try { wwLib.wwApp.goTo(authUid); return; } catch (e) {}
      try { wwLib.goTo(authUid); return; } catch (e) {}
      return;
    }
    try { const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; w.location.assign('/'); return; } catch (e) {}
    try { window.location.assign('/'); } catch (e) {}
  }
  // Pose l'index d'onglet de la fiche (Number) sur la variable globale liée au composant Tabs.
  function setFicheTab(idx) {
    try { wwLib.wwVariable.updateValue(FICHE_TAB_VAR, idx); } catch (e) {}
  }
  // Clic sur le nom du client -> fiche, sur l'onglet "Fiche client" (index 0).
  // On pose l'onglet UNE seule fois avant la navigation. Aucune ré-application :
  // les ré-applications répétées écrasaient le clic suivant de l'utilisateur sur
  // un autre onglet (Contacts, RDV, P.Com, Historique) et le laissaient vide.
  function openFicheClient() {
    setFicheTab(FICHE_TAB_DEFAULT);
    goPage(P.ficheClient);
  }
  // Ouvre la fiche d'un client precis (apres un arbitrage) : on pose le client
  // selectionne (variable + global + sessionStorage + evenement, comme la recherche),
  // puis on navigue vers la fiche.
  function odGoToClientFiche(idvu) {
    if (idvu == null) return;
    const obj = { IDVu: Number(idvu) };
    try { wwLib.wwVariable.updateValue(VAR_CLIENT, obj); } catch (e) {}
    try {
      const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      w.__odSelectedClient = obj;
      try { sessionStorage.setItem('od_selected_client', JSON.stringify(obj)); } catch (e2) {}
      try { w.dispatchEvent(new Event('oropra-client-selected')); } catch (e2) {}
    } catch (e) {}
    openFicheClient();
  }
  // Delco : relance l'embed externe pour réafficher le nombre après un (re)rendu de la nav.
  function kickDelco() {
    try { if (window.__delcoBadge && typeof window.__delcoBadge.refresh === 'function') window.__delcoBadge.refresh(); } catch (e) {}
  }
  function getVar(id) { try { return wwLib.wwVariable.getValue(id); } catch (e) { return null; } }
  function user() {
    try { return wwLib.getFrontWindow().oropraUser || {}; }
    catch (e) { return {}; }
  }
  function pick(o, keys) { for (const k of keys) { if (o && o[k] != null && o[k] !== '') return o[k]; } return ''; }
  function esc(s) { if (s == null) return ''; return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function clientLabelFrom(c) {
    if (!c || (c.NOM == null && c.PRENOM == null)) return null;
    const part = (c.idmultivu === 0 || c.idmultivu === '0');
    if (part) return [c.PRENOM, (c.NOM || '').toUpperCase()].filter(Boolean).join(' ');
    return [c.CIVILITE, c.NOM].filter(Boolean).join(' ');
  }
  function clientLabel() { return clientLabelFrom(getVar(VAR_CLIENT)); }
  function userInitials() {
    const u = user();
    const p = pick(u, ['prenom', 'Prenom', 'PRENOM', 'firstname']);
    const n = pick(u, ['nom', 'Nom', 'NOM', 'lastname']);
    const i = ((p || '')[0] || '') + ((n || '')[0] || '');
    return (i || pick(u, ['nomComplet', 'nom_complet_affichage']).slice(0, 2) || 'U').toUpperCase();
  }
  function userFullName() {
    const u = user();
    return pick(u, ['nomComplet', 'nom_complet_affichage'])
      || [pick(u, ['prenom', 'Prenom', 'PRENOM']), pick(u, ['nom', 'Nom', 'NOM'])].filter(Boolean).join(' ')
      || 'Mon compte';
  }

  // ---------------------------------------------------------------- icons
  const I = {
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    person:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    pin:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    bolt:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
    // Logo Delco : l'éclair officiel repris de la page Delco (LOGO_SVG),
    // fill=currentColor -> recoloré par `.od-delco svg{color:#53bda7}`. viewBox
    // RECADRÉ au plus près du tracé (bbox x18-46 / y8-56, +2 de marge) : sans ça
    // l'éclair flottait, petit, au centre d'un 64x64 quasi vide.
    delco:   '<svg viewBox="16 6 32 52" fill="currentColor"><path d="M 36 8 L 18 36 L 30 36 L 26 56 L 46 28 L 34 28 L 36 8 Z"/></svg>',
    burger:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>'
  };

  // ---------------------------------------------------------------- menus
  const MENUS = [
    { label: 'Clients', badge: true, items: [
      { t: 'Base client', p: P.client },
      { t: 'Notifications', p: P.notifs, badge: true }
    ] },
    { label: 'Ventes', items: [
      { t: 'Gestion des ventes', p: P.pipe },
      { t: 'Performances', p: P.perf, vue: 'ventes' },
      { t: 'Objectifs', p: P.objectifs }
    ] },
    { label: 'Management', items: [
      { t: 'Bilatérales', p: P.bilat },
      { t: 'Suivi activité', p: P.activite },
      { t: 'Reporting', p: P.perf, vue: 'reporting', acces: 'reporting_acces' }
    ] },
    { label: 'Leads', leads: true, items: [
      { t: 'Leads management', p: P.marketing, leads: true },
      { t: 'Leads performances', p: P.perf, vue: 'leads' },
      { t: 'Cockpit marketing', p: P.cockpitMkt, acces: 'mkt_acces' }
    ] },
    { label: 'Véhicules', items: [
      { t: 'Stock VN', p: P.vnListe },
      { t: 'Stock VO', p: P.voListe },
      { t: 'One Stock', p: P.oneStock, acces: 'vo_atelier_droits' }
    ] }
  ];
  const USER_MENU = [
    { t: 'Mon compte', act: 'account' },
    { t: 'Déposer un export DMS', act: 'depot', acces: 'depot_dms_acces' },
    { t: 'Doublons', act: 'doublons', badge: true },
    { t: 'Annuaire', p: P.annuaire },
    { t: 'Tutos', p: P.tutos },
    { t: 'Ma formation', p: P.deploiement, vue: 'formation', acces: 'dep_formation_acces' },
    { t: 'Déploiement', p: P.deploiement, vue: 'projet', acces: 'dep_acces' },
    { t: 'Se déconnecter', act: 'logout', danger: true }
  ];

  // ---------------------------------------------------------------- CSS
  const STYLE = `<style id="onedata-nav-css">
/* --od-maxw = largeur du contenu (À CALER sur ta page : 1200px). --od-gutter =
   gouttière latérale. Mets 0 si tes blocs sont flush au 1200 ; sinon mets la
   même valeur que le padding horizontal de ton conteneur de page. */
#nav-root{--od-maxw:1200px;--od-gutter:0px;font-family:"Nunito Sans",system-ui,sans-serif;color:#1F4A85;width:100%}
#nav-root *{box-sizing:border-box}
.od-nav{background:#fff;border-bottom:1px solid #e8eef7;width:100%}
.od-bar{width:100%}
.od-bar-inner{display:flex;align-items:center;gap:8px;padding:9px var(--od-gutter);position:relative;max-width:var(--od-maxw);margin:0 auto}
.od-logo{display:flex;align-items:center;gap:8px;cursor:pointer;flex:0 0 auto;margin-right:14px;font-weight:800;font-size:21px;color:#1F4A85;letter-spacing:-.5px}
.od-logo-img{height:44px;width:auto;max-width:min(190px,46vw);object-fit:contain;display:block}
.od-menus{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-width:0;transition:opacity .2s}
.od-menus.od-menus--att{opacity:0}
.od-m{position:relative}
.od-m>button{display:flex;align-items:center;gap:6px;background:none;border:none;cursor:pointer;font:inherit;font-size:14px;font-weight:600;color:#1F4A85;padding:10px 18px;border-radius:9px;transition:background .15s,color .15s;white-space:nowrap}
.od-m>button:hover{background:#f2f6fc;color:#2a5ea9}
.od-m.open>button{background:#eef4fc;color:#2a5ea9}
.od-m>button>svg{width:14px;height:14px;transition:transform .18s}
.od-m.open>button>svg{transform:rotate(180deg)}
.od-pill{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#e24b4a;color:#fff;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1}
/* La pastille de notifications est un FEU, pas un compteur : c'est la couleur
   qui dit s'il y a urgence, et elle ne compte que la file personnelle. L'état
   vient de notif-badge (window.__odNotifFeu). Sans ce module, aucune pastille
   ne porte data-feu et le rouge historique s'applique : les deux versions
   peuvent donc etre deployees separement. */
.od-pill[data-feu="calme"]{background:#8b99b0;color:#fff}
.od-pill[data-feu="tiede"]{background:#fac055;color:#5a3d05}
.od-pill[data-feu="chaud"]{background:#e24b4a;color:#fff}
.od-pill.od-camp-pill{background:#00997f;color:#fff;margin-left:4px}
.od-pill[data-bat="1"]{position:relative}
.od-pill[data-bat="1"]::after{content:'';position:absolute;inset:-3px;border-radius:12px;border:2px solid #e24b4a;opacity:.45;animation:od-pouls 2.4s ease-out infinite;pointer-events:none}
@keyframes od-pouls{0%{transform:scale(.82);opacity:.5}100%{transform:scale(1.4);opacity:0}}
@media (prefers-reduced-motion:reduce){.od-pill[data-bat="1"]::after{animation:none;opacity:.3}}
.od-drop{position:absolute;top:calc(100% + 6px);left:0;min-width:230px;background:#fff;border:1px solid #e8eef7;border-radius:12px;box-shadow:0 12px 32px rgba(31,74,133,.14);padding:6px;z-index:300;display:none}
.od-m.open .od-drop,.od-user.open .od-drop,.od-site.open .od-drop,.od-prepa.open .od-drop{display:block}
/* v49 : fiches préparées sur mobile */
.od-prepa{position:relative;flex:0 0 auto;margin-right:10px}
.od-prepa-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #d6e2f2;background:#fff;color:#7a8aa3;font:inherit;font-size:12.5px;font-weight:700;padding:6px 10px;border-radius:9px;cursor:pointer;white-space:nowrap}
.od-prepa-btn svg{width:14px;height:14px;flex:0 0 auto}
.od-prepa-btn.pret{background:#32AFA4;border-color:#32AFA4;color:#fff}
.od-prepa .od-drop{left:auto;right:0;min-width:300px;max-width:380px;padding:8px}
.od-prepa-ligne{display:flex;align-items:center;gap:8px;padding:8px 6px;border-top:1px solid #eef2f8}
.od-prepa-ligne:first-of-type{border-top:0}
.od-prepa-ligne .q{flex:1;min-width:0;font-size:13px;color:#16294A}
.od-prepa-ligne .q small{display:block;color:#5b6b86;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.od-prepa-ligne button{border:0;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;background:#2557A1;color:#fff}
.od-prepa-ligne button:disabled{background:#c9d4e4;cursor:not-allowed}
.od-prepa-ligne button.retirer{background:none;color:#5b6b86;padding:6px 4px}
.od-prepa-ligne button.retirer:hover{color:#e24b4a}
.od-prepa-info{font-size:12px;color:#5b6b86;padding:4px 6px 6px}
.od-drop a{display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:10px 12px;border-radius:8px;font-size:14px;color:#1F4A85;text-decoration:none;cursor:pointer}
.od-drop a:hover{background:#f2f6fc;color:#2a5ea9}
.od-spacer{display:none}
.od-delco{display:flex;align-items:center;gap:8px;padding:10px 18px;border-radius:9px;cursor:pointer;font-size:14px;font-weight:600;color:#1F4A85;text-decoration:none;transition:background .15s;white-space:nowrap}
.od-delco:hover{background:#f2f6fc;color:#2a5ea9}
.od-delco svg{width:auto;height:26px;margin-top:-6px;margin-bottom:-6px;color:#53bda7;flex:0 0 auto}
#delco-header-badge{min-width:18px;height:18px;padding:0 5px;border-radius:9px;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1;margin-left:8px}
#delco-header-badge[data-state="idle"]{display:none}
#delco-header-badge[data-state="warn"]{background:#fac055;color:#5a3d05}
#delco-header-badge[data-state="urgent"]{background:#e24b4a;color:#fff}
.od-arb-bar{display:flex;align-items:center;gap:7px;padding:10px 14px;border-radius:9px;cursor:pointer;font-size:14px;font-weight:600;color:#1F4A85;text-decoration:none;transition:background .15s}
.od-arb-bar:hover{background:#fdf6e9;color:#8a5d08}
.od-arb-bar svg{width:17px;height:17px;color:#d2941f;flex:0 0 auto}
#od-arb-bar-n{min-width:18px;height:18px;padding:0 5px;border-radius:9px;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;background:#d2941f;color:#fff}
@media(max-width:1100px){.od-arb-bar-txt{display:none}}
.od-arb-bar[hidden],.od-arb-badge[hidden]{display:none!important}
.od-user{position:relative;flex:0 0 auto}
.od-user>button{display:flex;align-items:center;gap:7px;background:none;border:none;cursor:pointer;padding:4px 6px 4px 4px;border-radius:30px;transition:background .15s}
.od-user>button:hover{background:#f2f6fc}
  .od-user-btn{position:relative}
  .od-user-btn::after{content:attr(data-tip);position:absolute;top:calc(100% + 8px);right:0;background:#2a5ea9;color:#fff;font-size:11px;font-weight:600;padding:5px 10px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s ease;z-index:1200;box-shadow:0 6px 18px rgba(31,74,133,.28)}
  .od-user-btn:hover::after{opacity:1}
.od-avatar{width:34px;height:34px;border-radius:50%;background:#2a5ea9;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.od-user>button>svg{width:14px;height:14px;color:#7a98c5}
.od-user .od-drop{left:auto;right:0}
.od-drop a.od-danger{color:#e24b4a}
.od-drop a.od-danger:hover{background:#fcebeb}
.od-drop .od-sep{height:1px;background:#f0f4fa;margin:5px 8px}
/* barre secondaire : client + site */
.od-sub{width:100%;border-bottom:1px solid #eef2f8;background:#fbfcfe}
.od-sub-inner{display:flex;align-items:center;gap:10px;padding:8px var(--od-gutter);max-width:var(--od-maxw);margin:0 auto}
.od-client{display:inline-flex;align-items:center;gap:8px}
.od-client-btn{display:inline-flex;align-items:center;gap:7px;background:none;border:none;cursor:pointer;font:inherit;font-size:14px;font-weight:600;color:#2a5ea9;padding:5px 8px;border-radius:7px;transition:background .15s}
.od-client-btn:hover{background:#eef4fc}
.od-client-btn svg{width:15px;height:15px;flex:0 0 auto}
.od-client-btn.is-empty{color:#9bb3d1;font-weight:500;cursor:default}
#oropra-client-history{display:inline-flex;flex:0 0 auto}
#nav-root #oropra-client-history .ch-trigger svg{transform:none}
.od-site{position:relative;margin-left:auto;flex:0 0 auto}
/* v41 : champ de recherche, centré entre le client et le site. L'emplacement
   prend toute la place libre ; le champ lui-même est borné à 520 px par le
   module. Vide (module absent), il ne prend aucune place visible. */
.od-rech-slot{flex:1 1 auto;min-width:0;display:flex;justify-content:center;padding:0 16px;min-height:36px}
.od-sub-inner{box-sizing:border-box;min-height:52px}
@media (min-width:1025px){.od-client{flex:0 0 240px;width:240px;min-width:0}.od-client-btn{min-width:0;max-width:200px}.od-client-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.od-site{flex:0 0 150px;display:flex;justify-content:flex-end}}
.od-rech-slot:empty,.od-rech-slot>#od-recherche:empty{padding:0}
.od-rech-slot+.od-site{margin-left:0}
.od-site>button{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1px solid #d6e2f2;cursor:pointer;font:inherit;font-size:13px;font-weight:600;color:#2a5ea9;padding:7px 11px;border-radius:9px}
.od-site>button:hover{border-color:#acc5e4}
.od-site>button svg.od-pin{width:15px;height:15px;color:#53bda7;flex:0 0 auto}
.od-site>button svg.od-cv{width:13px;height:13px;color:#7a98c5;transition:transform .18s}
.od-site.open>button svg.od-cv{transform:rotate(180deg)}
.od-site .od-drop{left:auto;right:0;min-width:220px;max-height:320px;overflow-y:auto}
.od-site .od-drop a.is-active{background:#eef4fc;color:#2a5ea9;font-weight:700}
/* Sélecteur de périmètre : marque › affaire › site. Le décalage dit le niveau,
   le chevron plie sans choisir. Plus étroit que la liste plate parce qu'il est
   plus haut : on garde le menu utilisable sur un portable. */
.od-site .od-drop.od-perim{min-width:280px;max-height:420px;padding:4px}
.od-drop.od-perim a.od-p{padding:5px 10px;gap:4px;font-size:13px;line-height:1.35;align-items:baseline}
.od-drop.od-perim a.od-p i.od-pli{font-style:normal;width:14px;flex:0 0 14px;color:#9db2d2;font-size:10px;text-align:center}
.od-drop.od-perim a.od-p i.od-pli[data-pli]{cursor:pointer;border-radius:3px}
.od-drop.od-perim a.od-p i.od-pli[data-pli]:hover{background:#e4ecf8;color:#2a5ea9}
.od-drop.od-perim a.od-p em{font-style:normal;font-size:10.5px;color:#9db2d2;margin-left:4px}
.od-drop.od-perim a.n0{font-weight:700;color:#1F4A85}
.od-drop.od-perim a.n1{font-weight:700;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#7a98c5}
.od-drop.od-perim a.n2{font-weight:600;padding-left:22px;color:#2a5ea9}
.od-drop.od-perim a.n3{font-weight:400;padding-left:40px;color:#42618f}
.od-drop.od-perim a.is-active{background:#eef4fc;font-weight:700;box-shadow:inset 3px 0 0 #2a5ea9}
/* burger */
.od-burger{display:none;background:none;border:none;cursor:pointer;color:#1F4A85;padding:7px;border-radius:9px;flex:0 0 auto}
.od-burger:hover{background:#f2f6fc}
.od-burger svg{width:24px;height:24px}
/* modale compte */
.od-modal-bg{position:fixed;inset:0;background:rgba(31,74,133,.45);z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px}
.od-modal{background:#fff;border-radius:16px;width:380px;max-width:100%;overflow:hidden;box-shadow:0 24px 60px rgba(31,74,133,.3)}
.od-modal-head{background:#2a5ea9;color:#fff;padding:20px;display:flex;align-items:center;gap:14px}
.od-modal-head .od-avatar{width:48px;height:48px;font-size:18px;background:rgba(255,255,255,.18)}
.od-modal-head .od-mh-name{font-size:17px;font-weight:700}
.od-modal-body{padding:8px 20px 16px}
.od-row{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-top:1px solid #f1f5fb;font-size:14px}
.od-row:first-child{border-top:none}
.od-row .od-k{color:#7a98c5}
.od-row .od-v{color:#1F4A85;font-weight:600;text-align:right;word-break:break-word}
.od-modal-foot{padding:0 20px 20px;display:flex;gap:10px}
.od-modal-foot button{flex:1;text-align:center;padding:11px;border-radius:10px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;border:1px solid #d6e2f2;background:#fff;color:#2a5ea9}
.od-modal-foot button.od-logout{border:none;background:#e24b4a;color:#fff}
@media (max-width:1024px){
  .od-bar-inner{padding:8px 14px;flex-wrap:nowrap}
  .od-logo{flex:0 1 auto;min-width:0;margin-right:8px}
  .od-burger{display:inline-flex;order:3}
  .od-user{order:2;margin-left:auto}
  .od-menus{position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;background:#fff;border-bottom:1px solid #e8eef7;box-shadow:0 16px 30px rgba(31,74,133,.14);padding:8px;display:none;z-index:400}
  .od-nav.open .od-menus{display:flex}
  .od-m>button{width:100%;justify-content:flex-start;font-size:15px;padding:13px 14px}
  .od-drop{position:static;border:none;box-shadow:none;padding:0 0 6px 14px;min-width:0}
  .od-delco{width:100%;justify-content:flex-start;font-size:15px;padding:13px 14px;border-radius:0}
  .od-delco:hover{background:#f2f6fc}
  .od-sub-inner{padding:8px 14px;gap:8px;flex-wrap:wrap}
  .od-client{flex:1 1 auto;min-width:0}
  .od-client-btn{flex:1 1 auto;min-width:0;max-width:100%}
  .od-client-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .od-site{flex:0 1 auto;max-width:48%}
  .od-rech-slot{padding:0 8px}
  .od-site>button{padding:7px 10px}
  .od-site-name{display:inline-block;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle}
  .od-site .od-drop{max-width:calc(100vw - 28px)}
}
@media (max-width:560px){
  .od-bar-inner{padding:7px 11px}
  .od-sub-inner{padding:7px 11px;flex-wrap:wrap}
  .od-logo-img{height:34px}
  .od-avatar{width:30px;height:30px;font-size:12px}
  /* barre 2 empilée : client en haut, sélecteur de site dessous -> jamais de débordement */
  .od-client{flex:1 1 100%;min-width:0}
  .od-site{flex:1 1 100%;max-width:100%;margin-left:0}
  .od-rech-slot{order:3;flex:1 1 100%;padding:0}
  .od-site>button{width:100%;justify-content:flex-start}
  .od-site-name{flex:1 1 auto;min-width:0;max-width:none;text-align:left}
  .od-modal{width:100%}
}
</style>`;

  // ---------------------------------------------------------------- render
  function build() {
    const r = root();
    if (!r) return;
    if (r.querySelector('#onedata-nav-css') && r.getAttribute('data-nav-ver') === String(NAV_VER)) return; // déjà rendu (même version)

    let menusHtml = '';
    // Opérateur plateau (rôle 10, VROOM chez Team Colin) : il qualifie et
    // oriente des leads. Pas de pages de pilotage commercial (ventes,
    // objectifs, bilatérales, activité, import VN). Les droits sont tenus
    // en base ; ce filtre évite seulement d'ouvrir des pages vides.
    var __roleMenu = Number((user() || {}).ID_Role != null ? user().ID_Role : (user() || {}).id_role);
    var __masque = (__roleMenu === 10) ? [P.pipe, P.perf, P.objectifs, P.bilat, P.activite, P.vnConfig, P.notifs]
                 : (__roleMenu === 13) ? [P.pipe, P.perf, P.objectifs, P.bilat, P.activite, P.vnConfig, P.marketing, P.notifs] : [];
    // v42 : appels entrants (rôle 13) — Base client, stocks, « Nouveau lead ».
    var __appels = (__roleMenu === 13);
    // v38 : préparateur (rôle 12) — aucun menu.
    var __prep = (__roleMenu === 12);
    // v57 : invités d'un projet de déploiement (14, 15) — aucun menu métier.
    var __invite = (__roleMenu === 14 || __roleMenu === 15);
    // v35 : compteur du Pool pour les vendeurs et les chefs des ventes.
    var __leadsBadge = (__roleMenu === 3 || __roleMenu === 4);
    MENUS.forEach(function (m, mi) {
      if (__prep || __invite) return;
      if (!m.items.some(function (it) { return __masque.indexOf(it.p) === -1 && (!it.roles || it.roles.indexOf(__roleMenu) !== -1); })) return;
      let items = '';
      m.items.forEach(function (it) {
        if (__masque.indexOf(it.p) !== -1) return;
        if (it.roles && it.roles.indexOf(__roleMenu) === -1) return;
        items += '<a data-page="' + it.p + '"' + (it.vue ? ' data-vue="' + it.vue + '"' : '') +
          (it.acces ? ' data-acces="' + it.acces + '" style="display:none"' : '') + '>' + esc(it.t) +
          (it.badge ? '<span class="od-pill od-notifs-pill" style="display:none"></span>' : '') +
          (it.leads && __leadsBadge ? '<span class="od-pill od-leads-pill" style="display:none"></span><span class="od-pill od-camp-pill" style="display:none"></span>' : '') + '</a>';
      });
      menusHtml += '<div class="od-m" data-mi="' + mi + '"><button data-toggle="' + mi + '">' + esc(m.label) +
        (m.badge && __masque.indexOf(P.notifs) === -1 ? '<span class="od-pill od-notifs-pill" style="display:none"></span>' : '') +
        (m.leads && __leadsBadge ? '<span class="od-pill od-leads-pill" style="display:none"></span><span class="od-pill od-camp-pill" style="display:none"></span>' : '') +
        '</button><div class="od-drop">' + items + '</div></div>';
    });

    var __u = user();
    var __role = Number(__u.ID_Role != null ? __u.ID_Role : __u.id_role);
    // v32 : Delco suit la licence (Intelligence, Full) ; repli : ancienne règle par rôle.
    var __invite2 = (__role === 14 || __role === 15);
    var __delcoOk = (__role !== 10) && (__role !== 12) && (__role !== 13) && !__invite2 && ((typeof OD !== 'undefined' && typeof OD.peut === 'function') ? OD.peut('delco') : (__role !== 4 && __role !== 9));
    // Arbitrage des doublons : administrateur, vendeur, secretaire (07/10/2026).
    var __arbOk = (__role === 1 || __role === 4 || __role === 9);
    var __userMenu = USER_MENU.filter(function (it) { return __arbOk || it.act !== 'doublons'; });
    if (__role === 12) __userMenu = USER_MENU.filter(function (it) { return it.act === 'logout'; });
    if (__invite2) __userMenu = USER_MENU.filter(function (it) { return it.act === 'account' || it.act === 'logout' || (it.p === P.deploiement && it.vue === 'projet'); });
    if (__role === 1 || __role === 8) { __userMenu.splice(__userMenu.length - 1, 0, { t: 'Administration', p: P.admin }); }
    let userItems = '';
    __userMenu.forEach(function (it) {
      if (it.t === 'Se déconnecter') userItems += '<div class="od-sep"></div>';
      var extra = it.badge ? '<span class="od-arb-badge" id="od-arb-badge" hidden></span>' : '';
      userItems += '<a ' + (it.p ? 'data-page="' + it.p + '"' + (it.vue ? ' data-vue="' + it.vue + '"' : '') : 'data-act="' + it.act + '"') + (it.danger ? ' class="od-danger"' : '') +
        (it.acces ? ' data-acces="' + it.acces + '" style="display:none"' : '') + '>' + esc(it.t) + extra + '</a>';
    });

    // v55 : rendu dans les 2,5 premières secondes de la page = pastilles pas encore arrivées
    var __navTot = (typeof performance !== 'undefined' && performance.now() < 2500);
    var __navHtml = STYLE +
      '<div class="od-nav">' +
        '<div class="od-bar"><div class="od-bar-inner">' +
          '<div class="od-logo" data-page="' + (__invite2 ? P.deploiement : __appels ? P.client : P.accueil) + '">' + (LOGO_URL ? '<img class="od-logo-img" src="' + LOGO_URL + '" alt="Oropra">' : 'Oropra') + '</div>' +
          '<button class="od-burger" data-burger>' + I.burger + '</button>' +
          // v55 : au tout premier affichage de la session, les titres attendent leurs pastilles
          // (Leads, Delco…) avant d'apparaître, au lieu de glisser à chaque pastille qui arrive.
          '<div class="od-menus' + (__navTot ? ' od-menus--att' : '') + '">' + menusHtml +
            (__appels ? '<div id="od-lead-appel" data-od-module="lead-appel"></div>' : '') +
            // Delco réservé à l'encadrement et aux fonctions support (07/10/2026) :
            // pas de lien pour les vendeurs (4) ni les secrétaires (9). La base
            // refuse aussi Delco à ces rôles ; ce filtre évite une page vide.
            (__delcoOk ? '<a class="od-delco" id="delco-header-link">' + I.delco + '<span class="od-delco-txt">Delco</span><span id="delco-header-badge" data-state="idle"><span class="delco-header-badge-num"></span></span></a>' : '') +
            // Compteur d'arbitrage sur la barre (06/10/2026). Il ne vivait que
            // dans le menu de l'avatar, donc invisible tant qu'on ne l'ouvre pas,
            // et le bandeau — seule surface visible — se tait 30 minutes des
            // qu'on clique sa croix. Un chef des ventes avec 99 dossiers en
            // attente ne voyait alors plus rien nulle part.
            (__arbOk ? '<a class="od-arb-bar" id="od-arb-bar" hidden title="Clients à arbitrer">'
              + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
              + '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>'
              + '<path d="M12 9v4"/><path d="M12 17h.01"/></svg>'
              + '<span class="od-arb-bar-txt">Arbitrage</span><span id="od-arb-bar-n"></span></a>' : '') +
          '</div>' +
          '<div class="od-user"><button class="od-user-btn" data-toggle="user" data-tip="' + esc(userFullName()) + '"><span class="od-avatar">' + esc(userInitials()) + '</span></button>' +
            '<div class="od-drop">' + userItems + '</div></div>' +
        '</div></div>' +
        '<div class="od-sub"><div class="od-sub-inner">' +
          '<span class="od-client">' +
            (__role === 12 || __invite2 ? '' : '<button class="od-client-btn" data-act="fiche">' + I.person + '<span class="od-client-name"></span></button>') +
            // Ancre : le loader y monte le module 'client-history'. Il vivait
            // dans auth.js et n'était initialisé qu'au login -> absent après un
            // F5 ou en navigation. Monté ici, il est présent partout.
            '<div id="oropra-client-history" data-od-module="client-history"></div>' +
          '</span>' +
          // v41 : ancre du module 'recherche' (champ + listes catégorisées).
          (__role === 12 || __invite2 ? '' : '<div class="od-rech-slot"><div id="od-recherche" data-od-module="recherche"></div></div>') +
          (__role === 12 || __role === 13 || __invite2 ? '' : '<div class="od-prepa" style="display:none"><button type="button" data-toggle="prepa" class="od-prepa-btn"></button><div class="od-drop od-prepa-drop"></div></div>') +
          (__invite2 ? '' : '<div class="od-site"><button data-toggle="site">' + I.pin.replace('<svg', '<svg class="od-pin"') +
            '<span class="od-site-name">Site</span></button>' +
            '<div class="od-drop"></div></div>') +
        '</div></div>' +
      '</div>';

    // v53 : rien n'a changé depuis le dernier rendu -> on ne touche pas au DOM
    // (reconstruire démonte la recherche et l'historique, et fait sauter la page).
    if (r.__odNavHtml === __navHtml && r.querySelector('#onedata-nav-css')) { r.setAttribute('data-nav-ver', String(NAV_VER)); return; }
    r.__odNavHtml = __navHtml;
    r.innerHTML = __navHtml;
    if (__navTot) setTimeout(function () { try { var mm = root() && root().querySelector('.od-menus--att'); if (mm) mm.classList.remove('od-menus--att'); } catch (e) {} },
                             Math.max(150, 1800 - performance.now()));
    bind();
    r.setAttribute('data-nav-ver', String(NAV_VER));
    // v38 : le préparateur n'a que la page d'accueil.
    if (__role === 12 && !inEditor()) {
      try {
        var __fw = (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
        var __path = String((__fw.location && __fw.location.pathname) || '');
        if (__path.indexOf(P.accueil) < 0 && __path.indexOf(P.auth) < 0 && !/^\/(fr\/?)?$/.test(__path)) goPage(P.accueil);
      } catch (e) {}
    }
    // v42 : appels entrants — seules la Base client, la fiche, les stocks,
    // l'annuaire et les tutos ; le reste ramène à la Base client (contrôlé
    // aussi en continu : WeWeb change de page sans reconstruire la nav).
    if (__role === 13 && !inEditor()) {
      var __garde = function () {
        try {
          var fw = (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
          var path = String((fw.location && fw.location.pathname) || '');
          var ok = [P.client, P.ficheClient, P.voListe, P.vnListe, P.annuaire, P.tutos, P.auth].some(function (p) { return path.indexOf(p) !== -1; });
          if (!ok && !/^\/(fr\/?)?$/.test(path)) goPage(P.client);
        } catch (e) {}
      };
      __garde();
      try { clearInterval(window.__odGardeAppels); } catch (e) {}
      window.__odGardeAppels = setInterval(__garde, 1500);
    }
    // v57 : invités d'un projet de déploiement (14, 15) — seule la page
    // Déploiement (et l'authentification) ; le reste y ramène.
    if ((__role === 14 || __role === 15) && !inEditor()) {
      var __gardeDep = function () {
        try {
          var fw = (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
          var path = String((fw.location && fw.location.pathname) || '');
          var ok = [P.deploiement, P.auth].some(function (p) { return path.indexOf(p) !== -1; });
          if (!ok && !/^\/(fr\/?)?$/.test(path)) goPage(P.deploiement);
        } catch (e) {}
      };
      __gardeDep();
      try { clearInterval(window.__odGardeDep); } catch (e) {}
      window.__odGardeDep = setInterval(__gardeDep, 1500);
    }
    refreshClient();
    refreshNotifs();
    refreshLeads(true);
    refreshPrepas();
    mountSite();
    watchHistoryIcon();
    kickDelco();
  }

  // ---------------------------------------------------------------- interactions
  function closeAll(except) {
    root().querySelectorAll('.od-m.open, .od-user.open, .od-site.open, .od-prepa.open').forEach(function (el) { if (el !== except) el.classList.remove('open'); });
  }
  function bind() {
    const r = root();
    // dropdowns (menus, user, site)
    r.querySelectorAll('[data-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const parent = btn.closest('.od-m, .od-user, .od-site, .od-prepa');
        const wasOpen = parent.classList.contains('open');
        closeAll(parent);
        parent.classList.toggle('open', !wasOpen);
        if (!wasOpen && parent.classList.contains('od-user')) rafraichirBadgeArbitrage();
      });
    });
    // v47 : entrées dont l'accès est tranché par la base (masquées jusqu'au oui)
    r.querySelectorAll('[data-acces]').forEach(function (el) { verifierAcces(el, 0); });
    // navigation par data-page
    r.querySelectorAll('[data-page]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); closeAll(); closeBurger();
        // v35 : Performances s'ouvre sur la vue demandée (Ventes ou Leads).
        var vue = el.getAttribute('data-vue');
        // v58 : la page Déploiement reçoit sa vue (Ma formation / projet) à part.
        if (vue && el.getAttribute('data-page') === P.deploiement) {
          try {
            var fwd = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
            fwd.__OD_DEP_VUE__ = vue; window.__OD_DEP_VUE__ = vue;
            if (typeof fwd.__odDepVue === 'function' && /\/deploiement/.test(fwd.location.pathname || '')) { fwd.__odDepVue(vue); return; }
          } catch (x) {}
          goPage(P.deploiement); return;
        }
        if (vue) {
          try { window.__OD_PERF_VUE__ = vue; } catch (x) {}
          try { var fw = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; fw.__OD_PERF_VUE__ = vue; if (typeof fw.__odPerfVue === 'function' && /\/performances/.test(fw.location.pathname || '')) { fw.__odPerfVue(vue); return; } } catch (x) {}
          try { if (typeof window.__odPerfVue === 'function' && /\/performances/.test(location.pathname || '')) { window.__odPerfVue(vue); return; } } catch (x) {}
        }
        goPage(el.getAttribute('data-page'));
      });
    });
    // actions
    r.querySelectorAll('[data-act]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        const a = el.getAttribute('data-act');
        closeAll();
        if (a === 'account') openAccount();
        else if (a === 'doublons') openArbitrage();
        else if (a === 'depot') openDepot();
        else if (a === 'logout') goAuth();
        else if (a === 'fiche') { if (clientLabel()) openFicheClient(); }
      });
    });
    // burger
    const bg = r.querySelector('[data-burger]');
    if (bg) bg.addEventListener('click', function (e) { e.stopPropagation(); r.querySelector('.od-nav').classList.toggle('open'); });
    // Delco : on gère le clic nous-mêmes (l'embed externe ne fait QUE le badge/compteur)
    const delcoLink = r.querySelector('#delco-header-link');
    if (delcoLink) delcoLink.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeAll(); closeBurger(); goPage(P.delco); });
    const arbBar = r.querySelector('#od-arb-bar');
    if (arbBar) arbBar.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeAll(); openArbitrage(); });
    // clic dehors
    if (!window.__navOutside) {
      doc.addEventListener('mousedown', function (e) { const rr = root(); if (rr && !rr.contains(e.target)) { closeAll(); } }, true);
      window.__navOutside = true;
    }
    // mise à jour du label client quand l'embed historique change de client
    if (!window.__navClientEvt) {
      const onSel = function (e) {
        refreshClient(e && e.detail);   // immédiat via le client de l'event
        setTimeout(function () { refreshClient(); }, 150);  // relecture après MAJ de la variable
        setTimeout(function () { refreshClient(); }, 500);
      };
      window.addEventListener('oropra-client-selected', onSel);
      try { doc.addEventListener('oropra-client-selected', onSel); } catch (er) {}
      window.__navClientEvt = true;
    }
    // filet : suit la variable client en continu (au cas où l'event est manqué)
    if (!window.__navClientPoll) {
      window.__navClientPoll = setInterval(function () { refreshClient(); }, 1200);
    }

    // LE COMPTEUR SURVIT A LA RECONSTRUCTION DE LA NAV (06/10/2026).
    // build() repart d'un `r.innerHTML = …` : tout ce qui etait accroche au
    // conteneur disparait, y compris le bandeau d'arbitrage, qui y est ajoute
    // par appendChild. A chaque navigation dans le SPA la nav se reconstruit,
    // le bandeau s'evaporait donc, et rien ne le redessinait avant le prochain
    // retour sur l'onglet — d'ou un compteur present, puis absent, puis
    // present, sans que personne n'ait rien touche. On repeint ici depuis le
    // dernier compte connu : aucune requete, juste le reaffichage.
    if (arbDernierCompte != null) {
      majBadgeArbitrage(arbDernierCompte);
      afficherBandeauArbitrage(arbDernierCompte);
    }
  }
  function closeBurger() { const n = root() && root().querySelector('.od-nav'); if (n) n.classList.remove('open'); }

  // ---------------------------------------------------------------- client (barre 2)
  function refreshClient(c) {
    const el = root() && root().querySelector('.od-client-name');
    const btn = root() && root().querySelector('.od-client-btn');
    if (!el || !btn) return;
    const lbl = (c ? clientLabelFrom(c) : null) || clientLabel();
    const next = lbl || 'Aucun client sélectionné';
    if (el.textContent === next) return; // pas de changement -> rien à faire
    el.textContent = next;
    btn.classList.toggle('is-empty', !lbl);
  }

  // ---------------------------------------------------------------- icône historique (forçage)
  // Remplace l'icône du déclencheur de l'embed historique par une icône "historique"
  // (horloge + flèche), quelle que soit la version de l'embed, et re-applique à chaque rendu.
  function fixHistoryIcon() {
    const r = root(); if (!r) return;
    const trg = r.querySelector('#oropra-client-history .ch-trigger');
    if (!trg || trg.getAttribute('data-od-icon') === 'clock') return;
    trg.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l3 3"/></svg>';
    trg.setAttribute('data-od-icon', 'clock');
  }
  function watchHistoryIcon() {
    const r = root(); if (!r) return;
    const host = r.querySelector('#oropra-client-history');
    if (!host) return;
    try { if (window.__navHistoMO) window.__navHistoMO.disconnect(); } catch (e) {}
    try {
      const mo = new MutationObserver(function () { fixHistoryIcon(); });
      mo.observe(host, { childList: true, subtree: true });
      window.__navHistoMO = mo;
    } catch (e) {}
    fixHistoryIcon();
  }

  // ---------------------------------------------------------------- badge Leads (v35)
  // Leads libres dans le Pool des sites de l'utilisateur. Rouge dès qu'un lead
  // a dépassé son délai, orange sinon. Le dernier compte est gardé pour
  // repeindre sans requête quand la nav se reconstruit.
  var __leadsCompte = window.__odLeadsCompte || null;
  var __leadsEnCours = false;
  function peindreLeads() {
    var c = __leadsCompte;
    (root() ? root().querySelectorAll('.od-leads-pill') : []).forEach(function (p) {
      var n = c ? Number(c.n || 0) : 0;
      if (n > 0) {
        p.textContent = n > 99 ? '99+' : String(n); p.style.display = '';
        p.setAttribute('data-feu', Number(c.hors_delai || 0) > 0 ? 'chaud' : 'tiede');
        p.setAttribute('title', n + (n > 1 ? ' leads libres' : ' lead libre') + ' dans le Pool' + (Number(c.hors_delai || 0) > 0 ? ', dont ' + c.hors_delai + ' hors délai' : ''));
      } else { p.style.display = 'none'; }
    });
    var cc = window.__odCampCompte || null;
    (root() ? root().querySelectorAll('.od-camp-pill') : []).forEach(function (p) {
      var n = cc ? Number(cc.n || 0) : 0;
      if (n > 0) {
        p.textContent = n > 99 ? '99+' : String(n); p.style.display = '';
        p.setAttribute('title', n + (n > 1 ? ' clients' : ' client') + ' à relancer dans les campagnes'
          + (Number(cc.libres || 0) > 0 ? ' (' + cc.libres + ' à prendre' + (Number(cc.miens || 0) > 0 ? ', ' + cc.miens + ' pris par vous' : '') + ')' : ''));
      } else { p.style.display = 'none'; }
    });
  }
  async function refreshLeads(depuisCache) {
    peindreLeads();
    if (depuisCache && __leadsCompte) {
      var sidC = null; try { var a0 = getSiteApi(); sidC = a0 && a0.getSiteId ? a0.getSiteId() : null; } catch (e) {}
      if (sidC == null || Number(__leadsCompte.id_site) === Number(sidC)) return;
    }
    if (__leadsEnCours || !(root() && root().querySelector('.od-leads-pill'))) return;
    var sb = null; try { sb = (ctx && ctx.supabase) || arbSb(); } catch (e) {}
    if (!sb) return;
    __leadsEnCours = true;
    try {
      var sid = null;
      try { var api = getSiteApi(); var v = api && api.getSiteId ? api.getSiteId() : null; sid = v == null || v === '' ? null : Number(v); } catch (e) {}
      var r = sid != null && !isNaN(sid) ? await sb.rpc('lead_pool_compte', { p_id_site: sid }) : await sb.rpc('lead_pool_compte');
      if (!r.error && r.data) { __leadsCompte = r.data; window.__odLeadsCompte = r.data; }
      try {
        var rc = sid != null && !isNaN(sid) ? await sb.rpc('campagne_compte', { p_id_site: sid }) : await sb.rpc('campagne_compte');
        if (!rc.error && rc.data) window.__odCampCompte = rc.data;
      } catch (e2) {}
    } catch (e) {}
    __leadsEnCours = false;
    peindreLeads();
  }
  if (!window.__navLeadsPoll) {
    window.__navLeadsPoll = setInterval(function () { if (doc.visibilityState !== 'hidden') refreshLeads(false); }, 60000);
    try { doc.addEventListener('visibilitychange', function () { if (doc.visibilityState === 'visible') refreshLeads(false); }); } catch (e) {}
  }
  setTimeout(function () { refreshLeads(false); }, 1500);

  // ---------------------------------------------------------------- v49 : fiches préparées sur mobile
  var __prepas = window.__odPrepas || [];
  var __prepasEnCours = false;
  function prepaMobile() {
    try { var W = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; var v = W.__odBacsVeille && W.__odBacsVeille.etat(); if (v && v.mobile) return true; } catch (e) {}
    try { return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ''); } catch (e) { return false; }
  }
  function prepaBacsOk() {
    try {
      var W = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      var v = W.__odBacsVeille && W.__odBacsVeille.etat();
      if (!v) return false;
      if (v.requis === false) return true;    // utilisateur sans écriture BACS : rien à attendre
      return v.ok === true;
    } catch (e) { return false; }
  }
  function peindrePrepas() {
    var r = root(); if (!r) return;
    var box = r.querySelector('.od-prepa'); if (!box) return;
    var n = (__prepas || []).length;
    if (!n || prepaMobile()) { box.style.display = 'none'; box.classList.remove('open'); return; }
    box.style.display = '';
    var ok = prepaBacsOk();
    var btn = box.querySelector('.od-prepa-btn');
    var tel = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/></svg>';
    btn.className = 'od-prepa-btn' + (ok ? ' pret' : '');
    btn.innerHTML = tel + n + (n > 1 ? ' fiches' : ' fiche') + ' à créer';
    btn.title = ok ? 'Fiches clients préparées sur votre téléphone' : 'Ouvrez BACS pour créer ces fiches';
    var drop = box.querySelector('.od-prepa-drop');
    drop.innerHTML = '<div class="od-prepa-info">' + (ok ? 'Préparées sur votre téléphone. « Créer » ouvre la fiche pré-remplie.' : 'Ouvrez BACS sur ce poste pour créer ces fiches : la création passe par BACS d\'abord.') + '</div>' +
      __prepas.map(function (f) {
        var nom = [f.civilite === 'Sté' ? '' : f.civilite, f.prenom, f.nom].filter(Boolean).join(' ');
        return '<div class="od-prepa-ligne"><div class="q"><b>' + esc(nom) + '</b><small>' + esc([f.mobile, f.email].filter(Boolean).join(' · ') || (f.projet || '')) + '</small></div>' +
          '<button type="button" data-prepa-creer="' + f.id + '"' + (ok ? '' : ' disabled') + '>Créer</button>' +
          '<button type="button" class="retirer" data-prepa-retirer="' + f.id + '">Retirer</button></div>';
      }).join('');
    drop.querySelectorAll('[data-prepa-retirer]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); retirerPreparee(b.getAttribute('data-prepa-retirer'), b); });
    });
    drop.querySelectorAll('[data-prepa-creer]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (b.disabled) return; closeAll(); creerPreparee(b.getAttribute('data-prepa-creer')); });
    });
  }
  async function refreshPrepas() {
    if (__prepasEnCours || prepaMobile()) { peindrePrepas(); return; }
    var sb = null; try { sb = (ctx && ctx.supabase) || arbSb(); } catch (e) {}
    if (!sb) return;
    __prepasEnCours = true;
    try {
      var r = await sb.from('mobile_fiche_preparation').select('id,civilite,nom,prenom,mobile,email,projet,id_site,id_lead,cree_le')
        .is('finalise_le', null).is('abandonne_le', null).order('cree_le', { ascending: true }).limit(20);
      __prepas = (!r.error && r.data) ? r.data : [];
      window.__odPrepas = __prepas;
    } catch (e) { __prepas = []; }
    __prepasEnCours = false;
    peindrePrepas();
  }
  async function retirerPreparee(id, btn) {
    var f = (__prepas || []).find(function (x) { return Number(x.id) === Number(id); });
    if (!f) return;
    var nom = [f.prenom, f.nom].filter(Boolean).join(' ');
    if (!window.confirm('Retirer la fiche préparée « ' + nom + ' » ? Elle ne sera pas créée.')) return;
    var sb = null; try { sb = (ctx && ctx.supabase) || arbSb(); } catch (e) {}
    if (!sb) return;
    if (btn) btn.disabled = true;
    try {
      var r = await sb.from('mobile_fiche_preparation').update({ abandonne_le: new Date().toISOString() }).eq('id', Number(id));
      if (r.error) throw r.error;
      __prepas = (__prepas || []).filter(function (x) { return Number(x.id) !== Number(id); });
      window.__odPrepas = __prepas;
      try {
        var W = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
        if (W.__crs && Array.isArray(W.__crs.prepas)) W.__crs.prepas = W.__crs.prepas.filter(function (x) { return Number(x.id) !== Number(id); });
      } catch (e) {}
    } catch (e) {
      if (btn) btn.disabled = false;
      try { console.warn('[nav] retrait de la fiche préparée impossible', e); } catch (x) {}
    }
    peindrePrepas();
  }
  function creerPreparee(id) {
    var f = (__prepas || []).find(function (x) { return Number(x.id) === Number(id); });
    if (!f) return;
    var demande = { le: Date.now(), origine: 'mobile', prep: f };
    var W = window; try { W = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; } catch (e) {}
    // Recherche client déjà affichée : elle ouvre la fenêtre tout de suite.
    try { if (typeof W.__crsCreerPreparee === 'function' && /\/client\/?$/.test(W.location.pathname || '')) { W.__crsCreerPreparee(f); return; } } catch (e) {}
    try { sessionStorage.setItem('od_creation_client', JSON.stringify(demande)); } catch (e) {}
    try { W.__odCreationClient = demande; } catch (e) {}
    goPage(P.client);
  }
  if (!window.__navPrepasPoll) {
    window.__navPrepasPoll = setInterval(function () { if (doc.visibilityState !== 'hidden') refreshPrepas(); }, 60000);
    try {
      doc.addEventListener('visibilitychange', function () { if (doc.visibilityState === 'visible') refreshPrepas(); });
      var Wp = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      [Wp, window].forEach(function (w, i) {
        if (i === 1 && w === Wp) return;
        w.addEventListener('od-bacs-etat', function () { peindrePrepas(); });
        w.addEventListener('od-prepa-maj', function () { refreshPrepas(); });
      });
    } catch (e) {}
  }

  // ---------------------------------------------------------------- badge Clients/Notifs
  // Le nombre vient de la variable historique ; l'ETAT (calme / tiede / chaud)
  // vient de notif-badge v2, qui le pose dans window.__odNotifFeu. Si ce module
  // n'est pas charge, feu() rend null et la pastille garde son rouge d'origine.
  function feu() {
    try {
      var w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      return w.__odNotifFeu || window.__odNotifFeu || null;
    } catch (e) { return window.__odNotifFeu || null; }
  }
  function refreshNotifs() {
    const f = feu();
    const n = f ? Number(f.n || 0) : Number(getVar(VAR_NB_NOTIFS) || 0);
    const txt = n > 99 ? '99+' : String(n);
    (root() ? root().querySelectorAll('.od-notifs-pill') : []).forEach(function (p) {
      if (n > 0) { p.textContent = txt; p.style.display = ''; } else { p.style.display = 'none'; }
      if (f && f.feu) { p.setAttribute('data-feu', f.feu); } else { p.removeAttribute('data-feu'); }
      // Le nombre est une SOMME : les clients qui attendent, plus les relances
      // promises et non tenues. Sans ce survol, on lit « 3 » en face d'un
      // onglet qui dit « 1 » et on croit a un bug.
      if (f && f.detail) {
        var d = f.detail, parts = [];
        if (Number(d.dettes || 0) > 0)
          parts.push(d.dettes + (d.dettes > 1 ? ' personnes attendent une reponse'
                                              : ' personne attend une reponse'));
        if (Number(d.relances_en_retard || 0) > 0)
          parts.push(d.relances_en_retard + (d.relances_en_retard > 1
            ? ' relances en retard' : ' relance en retard'));
        if (Number(d.rdv_a_conclure || 0) > 0)
          parts.push(d.rdv_a_conclure + ' RDV \u00e0 conclure');
        p.setAttribute('title', parts.length ? parts.join(' \u00b7 ') : 'Rien en attente');
      } else { p.removeAttribute('title'); }
      // Le battement ne signale que du NOUVEAU depuis le dernier passage sur la
      // page. Il s'arrete quand on a regarde ; la couleur, elle, ne bouge pas.
      if (f && f.nouveau && f.feu === 'chaud') { p.setAttribute('data-bat', '1'); }
      else { p.removeAttribute('data-bat'); }
    });
  }
  if (!window.__navNotifsPoll) { window.__navNotifsPoll = setInterval(refreshNotifs, 20000); }
  // Repeindre des que notif-badge a du neuf, sans attendre le cycle de 20 s.
  if (!window.__navNotifsFeuBound) {
    window.__navNotifsFeuBound = true;
    try {
      var _wf = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      _wf.addEventListener('oropra-notif-feu', function () { refreshNotifs(); });
      if (_wf !== window) window.addEventListener('oropra-notif-feu', function () { refreshNotifs(); });
      (wwLib.getFrontDocument ? wwLib.getFrontDocument() : document)
        .addEventListener('oropra-notif-feu', function () { refreshNotifs(); });
    } catch (e) {}
  }

  // ---------------------------------------------------------------- site selector
  // La nav ne fait que LIRE le site-bus (window.oropraSite). Toute la logique de
  // récupération est concentrée dans UN SEUL heartbeat persistant (jamais tué) +
  // un renderSiteState IDEMPOTENT qui ne casse plus aucune chaîne de retry. Fini
  // les dead-ends silencieux et les filets (poll 15s / flags persistants) qui
  // cédaient ensemble sur un login malchanceux -> "Site" vide + dropdown vide.
  function getSiteApi() {
    try {
      const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      return w.oropraSite || window.oropraSite || null;
    } catch (e) { return window.oropraSite || null; }
  }
  function siteName(api, id) {
    const sites = api && api.getSites && api.getSites();
    if (!sites || id == null) return null;
    const s = sites.find(function (x) { return String(x.id_site) === String(id); });
    return s ? s.site : null;
  }

  // --- Périmètre arborescent (bus v3) ----------------------------------------
  // Le bus v2 ne connaît que setSiteId : on le détecte et on retombe sur la
  // liste plate, plutôt que d'afficher un arbre dont les branches ne feraient
  // rien. Les deux modules peuvent donc être déployés séparément.
  function busPorteLePerimetre(api) {
    return !!(api && typeof api.setPerimetre === 'function' && typeof api.getPerimetre === 'function');
  }
  // Pliage : mémorisé sur window pour survivre aux reconstructions du menu.
  function plis() {
    if (!window.__navPlisPerim) window.__navPlisPerim = {};
    return window.__navPlisPerim;
  }
  // marque › affaire › site, dans l'ordre alphabétique. Les sites sans marque
  // (logistique) finissent la liste plutôt que d'ouvrir le menu.
  function arbrePerim(sites) {
    const marques = [];
    (sites || []).forEach(function (x) {
      const mk = x.reseau || '__sans';
      let m = marques.find(function (y) { return y.k === mk; });
      if (!m) { m = { k: mk, lab: x.reseau || 'Sans marque', aff: [] }; marques.push(m); }
      const ak = x.affaire || '__sans';
      let a = m.aff.find(function (y) { return y.k === ak; });
      if (!a) { a = { k: ak, lab: x.affaire || 'Sans affaire', sites: [] }; m.aff.push(a); }
      a.sites.push(x);
    });
    marques.sort(function (a, b) {
      if (a.k === '__sans') return 1; if (b.k === '__sans') return -1;
      return String(a.lab).localeCompare(String(b.lab), 'fr');
    });
    marques.forEach(function (m) {
      m.aff.sort(function (a, b) { return String(a.lab).localeCompare(String(b.lab), 'fr'); });
      m.aff.forEach(function (a) {
        a.sites.sort(function (x, y) { return String(x.site).localeCompare(String(y.site), 'fr'); });
      });
    });
    return marques;
  }
  // Un échelon qui n'offre aucun choix n'est pas un échelon : il est sauté.
  // Un seul réseau, ou une affaire qui ne contient qu'un site, produisait une
  // ligne qui ne faisait que répéter la suivante. C'est ce qui rend le même
  // sélecteur lisible pour un chef des ventes à deux sites et pour un
  // directeur de groupe qui en a vingt-sept.
  function htmlPerim(sites, perim) {
    const p = perim || { level: 'site', key: null };
    const estSel = function (lv, k) {
      return p.level === lv && String(p.key == null ? '' : p.key) === String(k);
    };
    const ligne = function (lv, k, lab, cls, pliable, ouvert, suffixe) {
      return '<a class="od-p ' + cls + (estSel(lv, k) ? ' is-active' : '') + '"'
        + ' data-lv="' + esc(lv) + '" data-k="' + esc(k == null ? '' : k) + '"'
        + ' data-lab="' + esc(lab) + '">'
        + (pliable
            ? '<i class="od-pli" data-pli="' + esc(lv + ':' + k) + '">' + (ouvert ? '\u25be' : '\u25b8') + '</i>'
            : '<i class="od-pli"></i>')
        + '<span>' + esc(lab) + '</span>'
        + (suffixe ? '<em>' + esc(suffixe) + '</em>' : '') + '</a>';
    };
    const marques = arbrePerim(sites);
    const plusieursReseaux = marques.length > 1;
    // Le repliage ne vaut que pour un petit périmètre. Au-delà de sept sites,
    // l'arbre reste complet : sauter une affaire à site unique ferait apparaître
    // un site au milieu des affaires, et on ne saurait plus ce qu'on lit.
    const compact = sites.length < 7;
    let h = ligne('all', '', 'Tout mon périmètre', 'n0', false, false, '');
    marques.forEach(function (m) {
      const nSites = m.aff.reduce(function (a, x) { return a + x.sites.length; }, 0);
      const rendreR = compact ? (plusieursReseaux && nSites > 1) : true;
      let d = 1;
      if (rendreR) {
        const pk = 'reseau:' + m.k, ouv = plis()[pk] !== false;
        h += ligne('reseau', m.k, m.lab, 'n1', true, ouv, '');
        if (!ouv) return;
        d = 2;
      }
      const plusieursAff = m.aff.length > 1;
      m.aff.forEach(function (a) {
        const rendreA = compact ? (plusieursAff && a.sites.length > 1) : true;
        let d2 = d;
        if (rendreA) {
          const ak = 'affaire:' + a.k, aouv = plis()[ak] === true;
          h += ligne('affaire', a.k, a.lab, 'n' + d, true, aouv, '');
          if (!aouv) return;
          d2 = d + 1;
        }
        const cls = 'n' + Math.min(d2, 3);
        a.sites.forEach(function (x) {
          h += ligne('site', x.id_site, x.site, cls, false, false,
                     (x.type_site && x.type_site !== 'vente') ? x.type_site : '');
        });
      });
    });
    return h;
  }
  // Rend l'état SI les données sont là. Ne casse JAMAIS de chaîne : en cas
  // d'indispo transitoire (api/DOM absents, sites vides) -> renvoie false, le
  // heartbeat rappellera. Idempotent via une signature -> coût négligeable par
  // battement + ne reconstruit pas le DOM (et ne ferme pas un menu ouvert).
  function renderSiteState() {
    const api = getSiteApi();
    const r = root();
    if (!api || !r) return false;
    const box = r.querySelector('.od-site');
    const nameEl = r.querySelector('.od-site-name');
    const drop = r.querySelector('.od-site .od-drop');
    if (!box || !nameEl || !drop) return false;
    const sites = (api.getSites && api.getSites()) || [];
    if (!sites.length) return false; // pas encore chargé -> heartbeat rappellera
    const curId = api.getSiteId && api.getSiteId();

    // Débranché : voir PERIM_EN_TOPNAV en tête de module.
    const arbo = PERIM_EN_TOPNAV && busPorteLePerimetre(api) && sites.length >= 2;
    const perim = arbo ? (api.getPerimetre() || { level: 'site', key: curId }) : null;

    const sig = (arbo ? 'A' : 'P') + '|' + (perim ? perim.level + ':' + perim.key : String(curId))
      + '|' + sites.map(function (s) { return s.id_site; }).join(',')
      + '|' + (arbo ? JSON.stringify(plis()) : '');
    if (box.getAttribute('data-sig') === sig) return true;   // déjà à jour
    if (box.classList.contains('open') && box.getAttribute('data-sig')) {
      // Un menu ouvert ne se reconstruit que si l'utilisateur vient d'y plier
      // une branche — sinon il se refermerait sous ses doigts.
      if (box.getAttribute('data-sig').split('|')[3] === sig.split('|')[3]) return true;
    }

    // Sans libellé, le niveau décide : un périmètre « site » non étiqueté doit
    // afficher le nom du site, pas « Tout mon périmètre ».
    nameEl.textContent = arbo
      ? (perim.label || (perim.level === 'site'
           ? (siteName(api, perim.key) || siteName(api, curId) || 'Site')
           : 'Tout mon périmètre'))
      : (siteName(api, curId) || (curId != null ? ('Site ' + curId) : 'Site'));

    if (arbo) {
      drop.classList.add('od-perim');
      drop.innerHTML = htmlPerim(sites, perim);
      drop.querySelectorAll('a.od-p').forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          // Le chevron plie, le reste de la ligne choisit.
          const cible = e.target;
          if (cible && cible.classList && cible.classList.contains('od-pli')) {
            const cle = cible.getAttribute('data-pli');
            if (cle) {
              const ouvertParDefaut = cle.indexOf('reseau:') === 0;
              const etat = plis()[cle];
              plis()[cle] = (etat === undefined) ? !ouvertParDefaut : !etat;
              renderSiteState();
            }
            return;
          }
          const lv = a.getAttribute('data-lv');
          const k = a.getAttribute('data-k');
          const lab = a.getAttribute('data-lab');
          try {
            api.setPerimetre({ level: lv, key: lv === 'all' ? null : (lv === 'site' ? Number(k) : k), label: lab });
          } catch (er) { console.error('[nav] setPerimetre', er); }
          box.classList.remove('open');
          renderSiteState();
        });
      });
    } else {
      drop.classList.remove('od-perim');
      drop.innerHTML = sites.slice().sort(function (a, b) {
        return String(a.site).localeCompare(String(b.site), 'fr');
      }).map(function (s) {
        return '<a data-site="' + s.id_site + '"' + (String(s.id_site) === String(curId) ? ' class="is-active"' : '') + '>' + esc(s.site) + '</a>';
      }).join('');
      drop.querySelectorAll('[data-site]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          const id = Number(a.getAttribute('data-site'));
          try { api.setSiteId(id); } catch (er) {}
          box.classList.remove('open');
          renderSiteState();
        });
      });
    }
    box.setAttribute('data-sig', sig);
    return true;
  }
  // (Ré)abonne si l'instance oropraSite a changé (site-bus ré-init après login).
  function subscribeSite() {
    const api = getSiteApi();
    if (!api || !api.onChange) return;
    if (window.__navSiteApi === api) return; // déjà abonné à CETTE instance
    try { if (typeof window.__navSiteUnsub === 'function') window.__navSiteUnsub(); } catch (e) {}
    try {
      const h = api.onChange(function () { renderSiteState(); try { refreshLeads(false); } catch (e) {} });
      window.__navSiteUnsub = (typeof h === 'function') ? h : null;
    } catch (e) {}
    window.__navSiteApi = api;
  }
  // UN SEUL heartbeat persistant, jamais tué : couvre login lent, re-mount du
  // header, ré-init du site-bus et changement d'instance. renderSiteState étant
  // idempotent (signature), le coût par battement est négligeable.
  function mountSite() {
    subscribeSite();
    if (!window.__navSiteEvt) {
      try { doc.addEventListener('oropra-site-changed', renderSiteState); } catch (e) {}
      try { window.addEventListener('oropra-site-changed', renderSiteState); } catch (e) {}
      window.__navSiteEvt = true;
    }
    renderSiteState();
    if (!window.__navSiteBeat) {
      window.__navSiteBeat = setInterval(function () {
        subscribeSite();
        renderSiteState();
      }, 800);
    }
  }

  // ---------------------------------------------------------------- modale "Mon compte"
  function openAccount() {
    closeBurger();
    const u = user();
    const nomLocal = [pick(u, ['prenom', 'Prenom', 'PRENOM']), pick(u, ['nom', 'Nom', 'NOM'])].filter(Boolean).join(' ') || pick(u, ['nomComplet', 'nom_complet_affichage']) || 'Mon compte';
    const sb = arbSb();
    const LIC = { performance: 'Performance', intelligence: 'Intelligence', connect: 'Connect', full: 'Full' };
    const telAff = function (t) {
      var n = String(t || '').replace(/[^\d+]/g, '');
      if (n.indexOf('+33') === 0) n = '0' + n.slice(3);
      return /^0\d{9}$/.test(n) ? n.replace(/(\d{2})(?=\d)/g, '$1 ').trim() : (t || '');
    };
    const quand = function (v) { try { var d = new Date(v); return d.toLocaleDateString('fr-FR') + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
    const ligne = function (k, v, cls) { return '<div class="od-ac-l"><span class="od-ac-k">' + esc(k) + '</span><span class="od-ac-v' + (cls ? ' ' + cls : '') + '">' + v + '</span></div>'; };
    const vide = '<i class="od-ac-vide">non renseigné</i>';

    const bg = doc.createElement('div'); bg.className = 'od-modal-bg';
    bg.innerHTML = STYLE + ACC_STYLE +
      '<div class="od-modal od-ac">' +
        '<div class="od-modal-head"><span class="od-avatar">' + esc(userInitials()) + '</span><div><div class="od-mh-name">' + esc(nomLocal) + '</div><div class="od-mh-sub" data-sub></div></div>' +
        '<button class="od-ac-x" data-close aria-label="Fermer">×</button></div>' +
        '<div class="od-ac-body" data-body><div class="od-ac-load">Chargement…</div></div>' +
        '<div class="od-modal-foot"><button data-close>Fermer</button><button class="od-logout" data-logout>Se déconnecter</button></div>' +
      '</div>';
    const fermer = function () { bg.remove(); };
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) fermer(); });
    bg.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', fermer); });
    bg.querySelector('[data-logout]').addEventListener('click', function () { fermer(); goAuth(); });
    doc.body.appendChild(bg);
    const body = bg.querySelector('[data-body]');

    function rendre(c) {
      c = c || {};
      var sub = [c.fonction || c.role, c.licence ? 'Licence ' + (LIC[c.licence] || c.licence) : ''].filter(Boolean).join(' · ');
      bg.querySelector('[data-sub]').textContent = sub;
      var h = '';
      h += '<section class="od-ac-s"><h3>Identité</h3>'
        + ligne('Nom', esc(c.nom_complet || nomLocal))
        + ligne('E-mail de connexion', c.email ? esc(c.email) : vide)
        + ligne('Fonction', c.fonction ? esc(c.fonction) : (c.role ? esc(c.role) : vide))
        + (c.vn_vo ? ligne('Univers', esc(c.vn_vo === 'VNVO' ? 'VN et VO' : c.vn_vo)) : '')
        + ligne('Responsable', c.manager ? esc(c.manager) : vide)
        + ligne('Licence', c.licence ? '<b class="od-ac-pill">' + esc(LIC[c.licence] || c.licence) + '</b>' : vide)
        + '</section>';
      var sites = c.sites || [];
      h += '<section class="od-ac-s"><h3>Sites et rôles</h3>'
        + (sites.length ? '<div class="od-ac-sites">' + sites.map(function (x) {
            return '<span class="od-ac-site"><b>' + esc(x.site || '') + '</b>' + (x.role ? '<small>' + esc(x.role) + (x.reseau ? ' · ' + esc(x.reseau) : '') + '</small>' : '') + '</span>';
          }).join('') + '</div>' : '<p class="od-ac-note">Aucun site rattaché.</p>')
        + '</section>';
      var p = c.poste || {};
      h += '<section class="od-ac-s"><h3>Téléphonie</h3>'
        + '<div class="od-ac-l"><span class="od-ac-k">Numéro dans l\'annuaire</span><span class="od-ac-v"><span data-tel>' + (c.telephone ? esc(telAff(c.telephone)) : vide) + '</span> <button class="od-ac-lien" data-edit-tel>' + (c.telephone ? 'Modifier' : 'Ajouter') + '</button></span></div>'
        + '<div class="od-ac-edit" data-edit hidden><input type="tel" data-tel-in placeholder="06 12 34 56 78" value="' + esc(c.telephone ? telAff(c.telephone) : '') + '"><button class="od-ac-ok" data-tel-ok>Enregistrer</button><button class="od-ac-lien" data-tel-annule>Annuler</button><p class="od-ac-note">Visible par vos collègues dans l\'annuaire One Data et l\'annuaire du standard. Laissez vide pour le retirer.</p></div>'
        + ligne('Poste', p.poste ? esc(p.poste) + (p.systeme ? ' <small>(' + esc(p.systeme) + ')</small>' : '') : vide)
        + ligne('Ligne directe', p.ligne_directe ? esc(telAff(p.ligne_directe)) : vide)
        + (c.voip ? ligne('Numéro One Data', esc(telAff(c.voip))) : '')
        + (c.sms ? ligne('Numéro SMS', esc(telAff(c.sms))) : '')
        + ligne('WhatsApp', c.whatsapp ? esc(c.whatsapp.nom || 'connecté') + (c.whatsapp.mode ? ' <small>(' + esc(c.whatsapp.mode) + ')</small>' : '') : vide)
        + '</section>';
      var m = c.messagerie;
      h += '<section class="od-ac-s"><h3>Messagerie</h3>'
        + (m ? ligne('Boîte connectée', esc(m.adresse || '') + ' <small>(' + esc(m.fournisseur === 'outlook' ? 'Outlook' : m.fournisseur === 'gmail' ? 'Gmail' : (m.fournisseur || '')) + ')</small>')
             + ligne('État', m.statut === 'active' ? '<b class="od-ac-ok-t">Connectée</b>' + (m.synchro ? ' <small>synchro ' + esc(quand(m.synchro)) + '</small>' : '') : '<b class="od-ac-ko-t">' + esc(m.statut || 'à reconnecter') + '</b>' + (m.erreur ? ' <small>' + esc(String(m.erreur).slice(0, 90)) + '</small>' : ''))
             + ligne('Signature', m.signature ? 'Définie' : vide)
           : '<p class="od-ac-note">Aucune boîte e-mail connectée : les e-mails envoyés depuis One Data ne partent pas de votre adresse.</p>')
        + '</section>';
      h += '<section class="od-ac-s"><h3>Constructeur</h3>'
        + ligne('Compte BACS', c.bacs ? '<b class="od-ac-ok-t">Rattaché</b>' : '<span class="od-ac-vide">non rattaché : vos gestes BACS ne vous sont pas attribués</span>')
        + '</section>';
      h += '<section class="od-ac-s"><h3>Sécurité</h3>'
        + '<div class="od-ac-l"><span class="od-ac-k">Mot de passe</span><span class="od-ac-v"><button class="od-ac-lien" data-mdp>Changer le mot de passe</button></span></div>'
        + '<div class="od-ac-edit" data-mdp-f hidden><input type="password" data-mdp1 placeholder="Nouveau mot de passe (8 caractères min.)" autocomplete="new-password"><input type="password" data-mdp2 placeholder="Confirmer" autocomplete="new-password"><button class="od-ac-ok" data-mdp-ok>Changer</button><p class="od-ac-msg" data-mdp-msg></p></div>'
        + (c.cree_le ? ligne('Compte créé le', esc(new Date(c.cree_le).toLocaleDateString('fr-FR'))) : '')
        + '</section>';
      body.innerHTML = h;

      const ed = body.querySelector('[data-edit]');
      body.querySelector('[data-edit-tel]').addEventListener('click', function () { ed.hidden = !ed.hidden; if (!ed.hidden) body.querySelector('[data-tel-in]').focus(); });
      body.querySelector('[data-tel-annule]').addEventListener('click', function () { ed.hidden = true; });
      body.querySelector('[data-tel-ok]').addEventListener('click', async function () {
        const v = body.querySelector('[data-tel-in]').value;
        const r = sb ? await sb.rpc('mon_compte_telephone', { p_tel: v }) : { error: { message: 'Connexion indisponible' } };
        if (r.error) { alerte(String(r.error.message || 'Numéro refusé').replace(/^.*?: /, '')); return; }
        c.telephone = r.data; try { u.N_de_telephone = r.data; } catch (e) {}
        rendre(c);
      });
      const mf = body.querySelector('[data-mdp-f]');
      body.querySelector('[data-mdp]').addEventListener('click', function () { mf.hidden = !mf.hidden; });
      body.querySelector('[data-mdp-ok]').addEventListener('click', async function () {
        const a = body.querySelector('[data-mdp1]').value, b = body.querySelector('[data-mdp2]').value, msg = body.querySelector('[data-mdp-msg]');
        msg.className = 'od-ac-msg';
        if (a.length < 8) { msg.textContent = '8 caractères minimum.'; msg.classList.add('ko'); return; }
        if (a !== b) { msg.textContent = 'Les deux saisies diffèrent.'; msg.classList.add('ko'); return; }
        const r = sb ? await sb.auth.updateUser({ password: a }) : { error: { message: 'Connexion indisponible' } };
        if (r.error) { msg.textContent = r.error.message || 'Changement refusé.'; msg.classList.add('ko'); return; }
        msg.textContent = 'Mot de passe changé.'; msg.classList.add('ok');
        body.querySelector('[data-mdp1]').value = ''; body.querySelector('[data-mdp2]').value = '';
      });
    }
    function alerte(t) { const n = body.querySelector('.od-ac-edit .od-ac-note'); if (n) { n.textContent = t; n.classList.add('ko'); } }

    (async function () {
      try {
        const r = sb ? await sb.rpc('mon_compte') : null;
        if (!r || r.error || !r.data) throw (r && r.error) || new Error('vide');
        rendre(r.data);
      } catch (e) {
        rendre({ nom_complet: nomLocal, email: pick(u, ['email', 'Email', 'mail', 'EMAIL']), telephone: pick(u, ['N_de_telephone']) });
      }
    })();
  }


  // ------------------------------------------------- v51 : dépôt d'un export DMS
  // Le fichier part dans le bucket privé depot-dms (dossier = auth.uid), puis
  // depot_dms_declarer l'inscrit. La VM le reprend dans la minute, le pose
  // dans le dépôt SFTP et lance le chargeur ; la liste suit le résultat.
  const DEP_STATUT = {
    en_attente: ['En attente', 'att'], en_cours: ['Chargement en cours', 'att'],
    charge: ['Chargé', 'ok'], deja_charge: ['Déjà chargé', 'neutre'],
    rien_a_faire: ['Rien à charger', 'neutre'], rejete: ['Refusé', 'ko'], echec: ['Échec', 'ko']
  };
  function openDepot() {
    closeBurger();
    const sb = arbSb();
    const bg = doc.createElement('div'); bg.className = 'od-modal-bg';
    bg.innerHTML = STYLE + ACC_STYLE + DEP_STYLE +
      '<div class="od-modal od-ac od-dep">' +
        '<div class="od-modal-head"><span class="od-dep-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><polyline points="7 9 12 4 17 9"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg></span>' +
          '<div><div class="od-mh-name">Déposer un export DMS</div><div class="od-mh-sub">Le fichier est chargé dans One Data dans la minute qui suit</div></div>' +
          '<button class="od-ac-x" data-close aria-label="Fermer">×</button></div>' +
        '<div class="od-ac-body">' +
          '<section class="od-ac-s">' +
            '<label class="od-dep-lab">Type de fichier</label>' +
            '<select class="od-dep-sel" data-type><option value="">Chargement…</option></select>' +
            '<label class="od-dep-zone" data-zone><input type="file" accept=".xlsx,.xlsm,.csv" data-file hidden>' +
              '<b data-fnom>Choisir le fichier</b><small data-finfo>ou le glisser ici — Excel (.xlsx) ou CSV, 50 Mo maximum</small></label>' +
            '<button class="od-ac-ok od-dep-go" data-go disabled>Déposer et charger</button>' +
            '<p class="od-ac-msg" data-msg></p>' +
          '</section>' +
          '<section class="od-ac-s"><h3>Derniers dépôts</h3><div data-liste><div class="od-ac-load">Chargement…</div></div></section>' +
        '</div>' +
        '<div class="od-modal-foot"><button data-close>Fermer</button></div>' +
      '</div>';
    let minuterie = null;
    const fermer = function () { if (minuterie) clearTimeout(minuterie); bg.remove(); };
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) fermer(); });
    bg.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', fermer); });
    doc.body.appendChild(bg);

    const sel = bg.querySelector('[data-type]'), inp = bg.querySelector('[data-file]'), zone = bg.querySelector('[data-zone]');
    const go = bg.querySelector('[data-go]'), msg = bg.querySelector('[data-msg]'), liste = bg.querySelector('[data-liste]');
    let fichier = null;
    const dire = function (t, cls) { msg.className = 'od-ac-msg' + (cls ? ' ' + cls : ''); msg.textContent = t || ''; };
    const taille = function (n) { return n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' Mo' : Math.max(1, Math.round(n / 1024)) + ' Ko'; };
    const quand = function (v) { try { var d = new Date(v); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
    const majBouton = function () { go.disabled = !(fichier && sel.value); };

    function choisir(f) {
      dire('');
      if (!f) return;
      if (!/\.(xlsx|xlsm|csv)$/i.test(f.name)) { fichier = null; dire('Seuls les fichiers Excel (.xlsx) ou CSV sont acceptés. Un ancien .xls doit être réenregistré en .xlsx depuis Excel.', 'ko'); majBouton(); return; }
      if (f.size > 52428800) { fichier = null; dire('Fichier de plus de 50 Mo.', 'ko'); majBouton(); return; }
      fichier = f;
      bg.querySelector('[data-fnom]').textContent = f.name;
      bg.querySelector('[data-finfo]').textContent = taille(f.size) + ' — cliquer pour changer';
      zone.classList.add('pret');
      majBouton();
    }
    inp.addEventListener('change', function () { choisir(inp.files && inp.files[0]); });
    sel.addEventListener('change', majBouton);
    ['dragenter', 'dragover'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add('survol'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.remove('survol'); }); });
    zone.addEventListener('drop', function (e) { choisir(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]); });

    async function charger() {
      if (!sb) { liste.innerHTML = '<p class="od-ac-note ko">Connexion indisponible.</p>'; return; }
      const r = await sb.rpc('depot_dms_liste', { p_limite: 8 });
      if (!bg.isConnected) return;
      if (r.error) { liste.innerHTML = '<p class="od-ac-note ko">' + esc(r.error.message || 'Liste indisponible') + '</p>'; return; }
      const rows = r.data || [];
      if (!rows.length) { liste.innerHTML = '<p class="od-ac-note">Aucun dépôt pour l\'instant.</p>'; }
      else {
        liste.innerHTML = rows.map(function (d) {
          const st = DEP_STATUT[d.statut] || [d.statut, 'neutre'];
          return '<div class="od-dep-row"><div class="od-dep-t"><b>' + esc(d.type_libelle) + '</b><small>' + esc(d.nom_origine) + ' · ' + esc(d.depose_par || '') + ' · ' + esc(quand(d.depose_le)) + '</small>' +
            (d.message ? '<span class="od-dep-m">' + esc(d.message) + '</span>' : '') + '</div>' +
            '<span class="od-dep-st ' + st[1] + '">' + esc(st[0]) + '</span></div>';
        }).join('');
      }
      if (minuterie) clearTimeout(minuterie);
      if (rows.some(function (d) { return d.statut === 'en_attente' || d.statut === 'en_cours'; })) minuterie = setTimeout(charger, 5000);
    }

    (async function () {
      if (!sb) { sel.innerHTML = '<option value="">Connexion indisponible</option>'; return; }
      const r = await sb.rpc('depot_dms_types');
      const types = (r && !r.error && r.data) || [];
      sel.innerHTML = types.length ? types.map(function (t) { return '<option value="' + esc(t.code) + '">' + esc(t.libelle) + '</option>'; }).join('')
                                   : '<option value="">Dépôt non autorisé pour ce compte</option>';
      majBouton();
      charger();
    })();

    go.addEventListener('click', async function () {
      if (!fichier || !sel.value || !sb) return;
      go.disabled = true; dire('Envoi du fichier…');
      try {
        const ur = await sb.auth.getUser();
        const uid = ur && ur.data && ur.data.user && ur.data.user.id;
        if (!uid) throw new Error('Session expirée : reconnectez-vous.');
        const ext = (fichier.name.match(/\.(xlsx|xlsm|csv)$/i) || ['', 'xlsx'])[1].toLowerCase();
        const chemin = uid + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
        const up = await sb.storage.from('depot-dms').upload(chemin, fichier, { upsert: false, contentType: fichier.type || 'application/octet-stream' });
        if (up.error) throw new Error(up.error.message || 'Envoi refusé');
        const dc = await sb.rpc('depot_dms_declarer', { p_type: sel.value, p_nom: fichier.name, p_chemin: chemin, p_taille: fichier.size });
        if (dc.error) throw new Error(String(dc.error.message || 'Dépôt refusé').replace(/^.*?: /, ''));
        dire('Fichier reçu. Le chargement démarre dans la minute : le résultat s\'affiche ci-dessous (vous pouvez fermer cette fenêtre).', 'ok');
        fichier = null; inp.value = ''; zone.classList.remove('pret');
        bg.querySelector('[data-fnom]').textContent = 'Choisir le fichier';
        bg.querySelector('[data-finfo]').textContent = 'ou le glisser ici — Excel (.xlsx) ou CSV, 50 Mo maximum';
        charger();
      } catch (e) {
        dire(e && e.message ? e.message : 'Dépôt impossible', 'ko');
      }
      majBouton();
    });
  }
  const DEP_STYLE = `<style id="od-dep-css">
.od-dep .od-dep-ic{width:40px;height:40px;border-radius:11px;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.od-dep .od-dep-ic svg{width:22px;height:22px;color:#fff}
.od-dep-lab{display:block;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a98c5;margin:2px 0 6px}
.od-dep-sel{width:100%;border:1px solid #cfdcef;border-radius:9px;padding:9px 10px;font:inherit;font-size:14px;color:#1F4A85;background:#fff;margin-bottom:12px}
.od-dep-sel:focus{outline:none;border-color:#2a5ea9}
.od-dep-zone{display:flex;flex-direction:column;align-items:center;gap:4px;border:2px dashed #cfdcef;border-radius:12px;padding:20px 14px;text-align:center;cursor:pointer;background:#f7f9fc;transition:.15s}
.od-dep-zone:hover,.od-dep-zone.survol{border-color:#2a5ea9;background:#eef4fc}
.od-dep-zone.pret{border-style:solid;border-color:#53bda7;background:#eaf7f4}
.od-dep-zone b{font-size:14px;color:#2a5ea9;word-break:break-all}
.od-dep-zone small{font-size:12px;color:#7a98c5}
.od-dep-go{width:100%;margin-top:12px;padding:11px 14px;font-size:14px;display:flex;align-items:center;justify-content:center;text-align:center}
.od-dep-go:disabled{opacity:.45;cursor:default}
.od-dep .od-ac-msg{margin-top:10px}
.od-dep-row{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid #eef2f8}
.od-dep-row:first-child{border-top:none}
.od-dep-t{display:flex;flex-direction:column;gap:2px;min-width:0;font-size:13.5px}
.od-dep-t small{font-size:11.5px;color:#7a98c5;word-break:break-word}
.od-dep-m{font-size:12px;color:#5a72a0}
.od-dep-st{flex:0 0 auto;border-radius:99px;padding:3px 10px;font-size:11.5px;font-weight:800;white-space:nowrap}
.od-dep-st.ok{background:#eaf7f4;color:#3a8d7b}
.od-dep-st.ko{background:#fdeceb;color:#e24b4a}
.od-dep-st.att{background:#fdf4e3;color:#d2941f}
.od-dep-st.neutre{background:#eef4fc;color:#5a72a0}
</style>`;

  const ACC_STYLE = `<style id="od-ac-css">
.od-modal.od-ac{width:520px;max-height:calc(100vh - 36px);display:flex;flex-direction:column;font-family:"Nunito Sans",system-ui,sans-serif;color:#1F4A85}
.od-ac .od-modal-head{position:relative}
.od-ac .od-mh-sub{font-size:12.5px;opacity:.85;margin-top:2px}
.od-ac-x{position:absolute;top:12px;right:12px;width:32px;height:32px;border:none;border-radius:8px;background:rgba(255,255,255,.14);color:#fff;font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;margin:0;text-align:center}
.od-ac-x:hover{background:rgba(255,255,255,.26)}
.od-ac-body{overflow:auto;padding:4px 20px 12px;flex:1 1 auto}
.od-ac-load{padding:30px 0;text-align:center;color:#7a98c5;font-size:13px}
.od-ac-s{padding:12px 0;border-top:1px solid #eef2f8}
.od-ac-s:first-child{border-top:none}
.od-ac-s h3{margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a98c5}
.od-ac-l{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:6px 0;font-size:13.5px}
.od-ac-k{color:#7a98c5;flex:0 0 auto}
.od-ac-v{color:#1F4A85;font-weight:600;text-align:right;word-break:break-word}
.od-ac-v small,.od-ac-l small{color:#7a98c5;font-weight:500}
.od-ac-vide{color:#7a98c5;font-weight:500;font-style:italic}
.od-ac-pill{display:inline-block;background:#eef4fc;color:#2a5ea9;border-radius:99px;padding:2px 10px;font-size:12px}
.od-ac-ok-t{color:#3a8d7b}.od-ac-ko-t{color:#e24b4a}
.od-ac-sites{display:flex;flex-wrap:wrap;gap:6px;padding-top:2px}
.od-ac-site{display:inline-flex;flex-direction:column;background:#f7f9fc;border:1px solid #e8eef7;border-radius:9px;padding:6px 10px;font-size:12.5px}
.od-ac-site small{color:#7a98c5;font-size:11px}
.od-ac-lien{border:none;background:none;padding:0;font:inherit;font-size:12.5px;font-weight:800;color:#2a5ea9;cursor:pointer;text-decoration:underline}
.od-ac-edit{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#f7f9fc;border:1px solid #e8eef7;border-radius:10px;padding:10px;margin:4px 0 6px}
.od-ac-edit[hidden]{display:none}
.od-ac-edit input{flex:1 1 180px;min-width:0;border:1px solid #cfdcef;border-radius:8px;padding:8px 10px;font:inherit;font-size:13.5px;color:#1F4A85;background:#fff}
.od-ac-edit input:focus{outline:none;border-color:#2a5ea9}
.od-ac-ok{border:none;background:#2a5ea9;color:#fff;border-radius:8px;padding:8px 14px;font:inherit;font-size:13px;font-weight:800;cursor:pointer}
.od-ac-ok:hover{background:#1F4A85}
.od-ac-note{flex:1 0 100%;margin:0;font-size:12px;color:#7a98c5}
.od-ac-note.ko,.od-ac-msg.ko{color:#e24b4a;font-weight:700}
.od-ac-msg{flex:1 0 100%;margin:0;font-size:12.5px}
.od-ac-msg.ok{color:#3a8d7b;font-weight:700}
@media (max-width:560px){.od-ac-l{flex-direction:column;align-items:flex-start;gap:2px}.od-ac-v{text-align:left}}
</style>`;

  const ARB_STYLE = '<style id="od-arb-css">' +
'.od-arb-bg{align-items:flex-start;padding:40px 18px;overflow:auto}' +
'.od-arb-modal{background:#fff;border-radius:20px;width:680px;max-width:100%;overflow:hidden;box-shadow:0 24px 70px -18px rgba(31,74,133,.4);font-family:"Nunito Sans",system-ui,sans-serif;color:#1F4A85}' +
'.od-arb-modal *{box-sizing:border-box}' +
'.od-arb-head{display:flex;align-items:center;gap:14px;padding:18px 22px 15px;border-bottom:1px solid #e8eef7}' +
'.od-arb-ic{width:40px;height:40px;border-radius:11px;background:#2a5ea9;display:flex;align-items:center;justify-content:center;color:#fff;flex:0 0 auto}' +
'.od-arb-ic svg{width:21px;height:21px}' +
'.od-arb-htxt{flex:1 1 auto;min-width:0}.od-arb-htxt h1{font-size:17px;font-weight:900;margin:0;letter-spacing:-.02em}.od-arb-htxt p{margin:2px 0 0;font-size:12px;color:#7a98c5}' +
'.od-arb-x{width:32px;height:32px;border-radius:8px;border:none;background:none;color:#7a98c5;font-size:20px;cursor:pointer;flex:0 0 auto}.od-arb-x:hover{background:#f7f9fc;color:#1F4A85}' +
'.od-arb-load{padding:50px 24px;text-align:center;color:#7a98c5;font-size:13.5px}' +
'.od-arb-erru{margin:12px 22px 0;padding:10px 14px;background:#fcebeb;border:1px solid #f3d4d4;color:#e24b4a;border-radius:10px;font-size:12.5px;font-weight:600}' +
'.od-arb-info{margin:12px 22px 0;padding:10px 14px;background:#eef4fb;border:1px solid #e3edf9;color:#2a5ea9;border-radius:10px;font-size:12.5px;font-weight:600}' +
'.od-arb-ruban{display:flex;align-items:center;gap:12px;padding:11px 22px;background:#f7f9fc;border-bottom:1px solid #e8eef7;font-size:12px;color:#7a98c5;font-weight:600}' +
'.od-arb-ruban .reste{color:#1F4A85;font-weight:800;font-size:14px}' +
'.od-arb-jauge{flex:1 1 auto;height:6px;border-radius:99px;background:#e8eef7;overflow:hidden}.od-arb-jauge i{display:block;height:100%;background:#53bda7;border-radius:99px;transition:width .4s cubic-bezier(.3,.8,.3,1)}' +
'.od-arb-mini{display:flex;gap:14px}.od-arb-mini b{color:#3a8d7b}.od-arb-mini .r b{color:#7a98c5}' +
'.od-arb-pile{position:relative;padding:22px}' +
'.od-arb-ghost{position:absolute;left:22px;right:22px;top:22px;height:170px;border-radius:15px;background:#fff;border:1px solid #e8eef7}' +
'.od-arb-ghost.g1{transform:translateY(9px) scale(.97);opacity:.6;z-index:1}.od-arb-ghost.g2{transform:translateY(18px) scale(.945);opacity:.35;z-index:0}' +
'.od-arb-carte{position:relative;z-index:2;background:#fff;border:1px solid #e8eef7;border-radius:15px;box-shadow:0 12px 32px -14px rgba(31,74,133,.22);overflow:hidden;animation:odArbMonte .42s cubic-bezier(.2,.7,.3,1)}' +
'@keyframes odArbMonte{from{transform:translateY(24px) scale(.97);opacity:0}to{transform:none;opacity:1}}' +
'.od-arb-carte.partir-fusion{animation:odArbFus .5s forwards cubic-bezier(.4,0,.6,1)}@keyframes odArbFus{to{transform:translateY(-38px) scale(.9);opacity:0}}' +
'.od-arb-carte.partir-rejet{animation:odArbRej .45s forwards ease-in}@keyframes odArbRej{to{transform:translateX(56px) rotate(4deg);opacity:0}}' +
'.od-arb-carte.partir-report{animation:odArbRep .45s forwards ease-in}@keyframes odArbRep{to{transform:translateY(56px) scale(.94);opacity:0}}' +
'.od-arb-mtf{display:flex;align-items:center;gap:9px;padding:12px 18px;background:#f7f9fc;border-bottom:1px solid #e8eef7;flex-wrap:wrap}' +
'.od-arb-force{font-size:10.5px;font-weight:900;letter-spacing:.05em;padding:4px 9px;border-radius:6px;text-transform:uppercase}.od-arb-force.fort{background:#eaf7f4;color:#3a8d7b}.od-arb-force.moyen{background:#fdf6e6;color:#8a5e08}' +
'.od-arb-mtf .sur{font-size:12px;color:#7a98c5}' +
'.od-arb-tag{font-size:11px;font-weight:700;background:#fff;border:1px solid #e8eef7;color:#7a98c5;padding:3px 9px;border-radius:99px}.od-arb-tag.pos{border-color:#bce4db;color:#3a8d7b;background:#eaf7f4}.od-arb-tag.neg{border-color:#f3d4d4;color:#e24b4a;background:#fcebeb}' +
'.od-arb-simple{padding:20px 22px}.od-arb-simple .duo{display:flex;border:1px solid #e8eef7;border-radius:13px;overflow:hidden}' +
'.od-arb-simple .mini{flex:1;padding:15px 17px}.od-arb-simple .mini.a{background:#eef4fc}.od-arb-simple .mini.b{background:#eaf7f4}' +
'.od-arb-simple .ref{font-size:10.5px;font-weight:800;letter-spacing:.03em;margin-bottom:6px}.od-arb-simple .mini.a .ref{color:#2a5ea9}.od-arb-simple .mini.b .ref{color:#53bda7}' +
'.od-arb-simple .n{font-size:15px;font-weight:800;margin-bottom:2px}.od-arb-simple .l{font-size:12px;color:#5a72a0}' +
'.od-arb-simple .fleche{display:flex;align-items:center;justify-content:center;padding:0 5px;background:#fff;color:#53bda7}.od-arb-simple .fleche svg{width:21px;height:21px}' +
'.od-arb-simple .verdict{margin-top:15px;text-align:center;font-size:13px;color:#5a72a0}.od-arb-simple .verdict b{color:#1F4A85}' +
'.od-arb-peint{padding:18px 22px}.od-arb-peint .intro{font-size:12px;color:#7a98c5;margin:0 0 15px;text-align:center}.od-arb-peint .intro b{color:#1F4A85}' +
'.od-arb-res{border:1.5px solid #bce4db;border-radius:13px;padding:15px 17px;margin-bottom:17px;background:#eaf7f4;position:relative}' +
'.od-arb-res::before{content:"FICHE FINALE";position:absolute;top:-9px;left:15px;background:#53bda7;color:#fff;font-size:9px;font-weight:900;letter-spacing:.08em;padding:2px 8px;border-radius:5px}' +
'.od-arb-res .rg{display:grid;grid-template-columns:1fr 1fr;gap:7px 18px;margin-top:3px}' +
'.od-arb-res .rc{display:flex;flex-direction:column;gap:1px}.od-arb-res .rk{font-size:10px;font-weight:700;color:#7a98c5;text-transform:uppercase;letter-spacing:.03em}' +
'.od-arb-res .rv{font-size:13px;font-weight:600;min-height:18px}.od-arb-res .rv.vide{color:#7a98c5;opacity:.6;font-weight:400;font-style:italic}' +
'.od-arb-res .pin{display:inline-block;width:7px;height:7px;border-radius:99px;margin-right:6px;vertical-align:1px}.od-arb-res .pin.a{background:#2a5ea9}.od-arb-res .pin.b{background:#53bda7}' +
'.od-arb-peint .ct{font-size:11px;font-weight:800;color:#7a98c5;text-transform:uppercase;letter-spacing:.04em;margin:0 0 7px}' +
'.od-arb-peint .ct + .od-arb-cols{margin-top:0}.od-arb-peint .od-arb-cf + .ct{margin-top:14px}' +
// minmax(0,1fr) et non 1fr : `1fr` vaut `minmax(auto,1fr)`, donc chaque colonne
// garde un plancher a la largeur de son contenu insecable. Comme chaque ligne
// est une grille independante, un e-mail ou une adresse longue elargissait sa
// colonne sur SA ligne seulement — d'ou des colonnes qui ne tombaient pas en
// face. Avec un plancher a zero, les quatre colonnes se resolvent a l'identique
// sur toutes les lignes, en-tete compris.
'.od-arb-cf{display:grid;grid-template-columns:74px minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:6px;align-items:stretch;margin-bottom:6px}.od-arb-cf .ck{display:flex;align-items:center;font-size:12px;font-weight:700;color:#5a72a0}' +
'.od-arb-opt{display:flex;align-items:center;min-width:0;border:2px solid #e8eef7;border-radius:10px;padding:8px 22px 8px 10px;text-align:left;background:#fff;cursor:pointer;position:relative;transition:.15s;font-family:inherit;min-height:40px}.od-arb-opt:hover{border-color:#acc5e4}' +
'.od-arb-opt .ov{font-size:13px;font-weight:700;color:#1F4A85;min-width:0;word-break:normal;overflow-wrap:anywhere;hyphens:none;line-height:1.25}.od-arb-opt .ov.vide{color:#7a98c5;opacity:.6;font-weight:400;font-style:italic;white-space:nowrap}' +
'.od-arb-cols{margin-bottom:3px}.od-arb-cols .he{font-size:10px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;padding-left:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'.od-arb-cols .he.a{color:#2a5ea9}.od-arb-cols .he.b{color:#53bda7}.od-arb-cols .he.c{color:#d2941f}' +
'.od-arb-opt.a[aria-pressed="true"]{border-color:#2a5ea9;background:#eef4fc}.od-arb-opt.b[aria-pressed="true"]{border-color:#53bda7;background:#eaf7f4}' +
'.od-arb-opt[aria-pressed="true"]::after{content:"\\2713";position:absolute;top:50%;right:7px;transform:translateY(-50%);font-size:11px;font-weight:900}' +
'.od-arb-opt.a[aria-pressed="true"]::after{color:#2a5ea9}.od-arb-opt.b[aria-pressed="true"]::after{color:#53bda7}.od-arb-opt.c[aria-pressed="true"]::after{color:#d2941f}' +
// Saisie libre : troisieme ligne sous les deux propositions, en orange de la
// charte pour la distinguer de l'existante (bleu) et de la source (vert).
'.od-arb-opt.c{display:flex;align-items:center;padding:5px 20px 5px 6px;cursor:default}' +
'.od-arb-opt.c[aria-pressed="true"]{border-color:#d2941f;background:#fdf6e9}' +
'.od-arb-si{flex:1 1 auto;width:100%;min-width:0;border:1px solid #cfdcef;border-radius:7px;padding:5px 6px;font-size:12px;font-weight:700;color:#1F4A85;background:#fff;font-family:inherit}' +
'.od-arb-si:focus{outline:none;border-color:#d2941f;box-shadow:0 0 0 2px rgba(210,148,31,.18)}' +
'.od-arb-nat-a{margin:-1px 0 10px 74px;font-size:11px;font-weight:700;color:#c0524f}' +
'.od-arb-bg .od-arb-info{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100001;max-width:min(560px,92vw);background:#eaf7f4;border:1px solid #53bda7;color:#1F4A85;border-radius:10px;padding:10px 14px;font-size:13px;font-weight:700;box-shadow:0 6px 18px rgba(31,74,133,.18);display:flex;align-items:center;gap:4px;flex-wrap:wrap}' +
'.od-arb-info-lien{margin-left:10px;border:none;background:none;padding:0;font:inherit;font-weight:800;color:#2a5ea9;text-decoration:underline;cursor:pointer}' +
'.od-arb-info-lien:hover{color:#1F4A85}' +
'.od-arb-id{margin-top:5px}.od-arb-id summary{font-size:12px;color:#7a98c5;cursor:pointer;padding:8px 0;font-weight:600;list-style:none}.od-arb-id summary::-webkit-details-marker{display:none}.od-arb-id summary::before{content:"▸ ";color:#acc5e4}.od-arb-id[open] summary::before{content:"▾ "}' +
'.od-arb-id .idr{display:grid;grid-template-columns:90px 1fr;gap:9px;font-size:12px;padding:4px 0;color:#5a72a0}.od-arb-id .idk{font-weight:700;color:#7a98c5}' +
'.od-arb-act{display:flex;gap:9px;padding:15px 22px;border-top:1px solid #e8eef7;background:#f7f9fc}' +
'.od-arb-b{flex:1;padding:12px 14px;border-radius:11px;font-size:13.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;border:none;font-family:inherit;transition:.15s}.od-arb-b svg{width:16px;height:16px}.od-arb-b:disabled{opacity:.5;cursor:default}' +
'.od-arb-b.fusion{background:#53bda7;color:#fff;flex:1.6}.od-arb-b.fusion:hover:not(:disabled){background:#48ad98}' +
'.od-arb-b.rejet{background:#fff;border:1.5px solid #e8eef7;color:#5a72a0}.od-arb-b.rejet:hover:not(:disabled){border-color:#e24b4a;color:#e24b4a;background:#fcebeb}' +
'.od-arb-b.report{background:#fff;border:1.5px solid #e8eef7;color:#5a72a0}.od-arb-b.report:hover:not(:disabled){border-color:#fac055;color:#8a5e08;background:#fdf6e6}' +
'.od-arb-vide{padding:60px 30px;text-align:center}.od-arb-vide .ok{width:64px;height:64px;border-radius:50%;background:#eaf7f4;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;color:#53bda7}.od-arb-vide .ok svg{width:30px;height:30px}' +
'.od-arb-vide h2{font-size:18px;font-weight:900;margin:0 0 6px}.od-arb-vide p{color:#7a98c5;margin:0;font-size:13px}' +
'.od-arb-badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;margin-left:auto;background:#e24b4a;color:#fff;font-size:11px;font-weight:800;border-radius:99px}' +
'@media(max-width:620px){.od-arb-modal{width:100%}.od-arb-res .rg{grid-template-columns:1fr}.od-arb-cf{grid-template-columns:1fr;gap:5px}.od-arb-cols{display:none}.od-arb-act{flex-wrap:wrap}.od-arb-b{flex:1 1 100%}}' +
'</style>';



  // ================================================================
  //  ARBITRAGE DES DOUBLONS  — modale, dans le menu utilisateur
  //  Câblé sur : client_file_arbitrage, client_arbitrage_detail,
  //  client_arbitrer. Périmètre géré côté RPC.
  // ================================================================
  const ARB_CHAMPS = [
    ['nature','Nature'],
    ['civilite','Civilité'], ['nom','Nom'], ['prenom','Prénom'],
    ['mobile','Portable'], ['email','E-mail'], ['adresse','Adresse'],
    ['code_postal','Code postal'], ['ville','Ville'], ['naissance','Naissance']
  ];
  const ARB_LIB = {
    siret_identique:'même SIRET', mobile_identique:'même portable',
    email_identique:'même e-mail', fixe_identique:'même fixe',
    nom_prenom_exact:'même nom et prénom', nom_prenom_inverses:'nom et prénom inversés',
    nom_trigram:'nom très proche', naissance_identique:'même naissance',
    naissance_differente:'naissances différentes', insee_identique:'même commune',
    adresse_trigram:'adresse très proche', email_different:'e-mails différents',
    nature_differente:'société vs particulier', vin_commun:'même véhicule'
  };

  // v47 : accès à une entrée de menu demandé à la base, une fois par utilisateur.
  const ACCES_CACHE = {};
  function verifierAcces(el, essai) {
    const fn = el.getAttribute('data-acces'); const uid = arbUserId(); const sb = arbSb();
    if (!fn) return;
    if (!sb || uid == null) { if (essai < 40) setTimeout(function () { verifierAcces(el, essai + 1); }, 500); return; }
    const cle = fn + '|' + uid;
    if (!ACCES_CACHE[cle]) {
      ACCES_CACHE[cle] = Promise.resolve(sb.rpc(fn)).then(function (r) { return !!(r && !r.error && (r.data === true || (r.data && r.data.acces === true))); }, function () { return false; });
      ACCES_CACHE[cle].then(function (ok) { if (!ok) setTimeout(function () { delete ACCES_CACHE[cle]; }, 60000); });
    }
    ACCES_CACHE[cle].then(function (ok) { if (ok) el.style.display = ''; });
  }
  function arbSb() {
    try { return wwLib.wwPlugins && wwLib.wwPlugins.supabase && wwLib.wwPlugins.supabase.instance; }
    catch (e) { return null; }
  }
  function arbUserId() {
    const u = user();
    const v = pick(u, ['ID_User','id_user','ID_USER']);
    return v !== '' ? Number(v) : null;
  }
  // Affichage seulement : la base et l'envoi gardent l'ISO (aaaa-mm-jj), c'est
  // l'ecran qui parle francais. Ne touche jamais a la valeur transmise, qui est
  // relue depuis la fiche et non depuis le texte affiche.
  function arbAff(k, v) {
    if (k !== 'naissance' || !v) return v;
    const m = String(v).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? (m[3] + '/' + m[2] + '/' + m[1]) : v;
  }
  function arbVal(f, k) {
    // La nature n'est pas une colonne mais un booleen (idmultivu = 1). On la
    // presente comme un champ ordinaire pour qu'elle se tranche comme les autres.
    if (k === 'nature') return f ? (f.societe ? 'Société' : 'Particulier') : '';
    return f && f[k] != null ? String(f[k]).trim() : '';
  }
  function arbNom(f) { return [f.civilite, f.nom, (f.societe ? '' : f.prenom)].filter(Boolean).join(' '); }

  // ---- badge compteur dans le menu -------------------------------
  function majBadgeArbitrage(n) {
    const r = root(); if (!r) return;
    const texte = n > 99 ? '99+' : String(n);
    const el = r.querySelector('#od-arb-badge');
    if (el) { if (n > 0) { el.textContent = texte; el.hidden = false; } else { el.hidden = true; } }
    const bar = r.querySelector('#od-arb-bar'), barN = r.querySelector('#od-arb-bar-n');
    if (bar && barN) { if (n > 0) { barN.textContent = texte; bar.hidden = false; } else { bar.hidden = true; } }
  }
  // Comptage unique, partage par le badge et le bandeau.
  // Le badge n'affiche qu'un nombre : client_file_arbitrage_compte s'arrete au
  // comptage et ne construit pas les 198 apercus clients que la fonction
  // complete fabriquait pour rien (8 a 11 ms contre 27 a 319 pour un encadrant).
  //
  // 06/10/2026 — UN ECHEC NE DOIT PLUS EFFACER L'AFFICHAGE. Le code rendait la
  // main sur `if (error) return;` : badge et bandeau disparaissaient sans un
  // mot. Releve dans les journaux la nuit du 05 au 06/10 : trois reponses 500
  // en une heure, toutes des depassements du statement_timeout de 8 s pendant
  // que la tache planifiee bacs_a_relire_rafraichir saturait l'instance. La
  // cause est corrigee en base, mais l'ecran ne doit pas dependre de sa bonne
  // sante : on rend null (= « je ne sais pas »), l'appelant laisse alors
  // l'affichage en l'etat, et on reessaie deux fois, a 20 puis 40 secondes.
  let arbDernierCompte = null;
  async function arbCompter(essai) {
    essai = essai || 1;
    const sb = arbSb(), uid = arbUserId();
    if (!sb || uid == null) return null;
    try {
      const { data, error } = await sb.rpc('client_file_arbitrage_compte', { p_id_user: uid, p_statut: 'en_attente', p_plafond: 99 });
      if (error) throw error;
      arbDernierCompte = Number(data) || 0;
      return arbDernierCompte;
    } catch (e) {
      if (essai < 3) {
        setTimeout(function () {
          arbCompter(essai + 1).then(function (n) {
            if (n == null) return;
            majBadgeArbitrage(n);
            afficherBandeauArbitrage(n);
          });
        }, essai * 20000);
      }
      return null;
    }
  }
  async function rafraichirBadgeArbitrage() {
    // On exigeait la presence du badge du menu de l'avatar pour seulement
    // compter. Depuis que le compteur vit aussi sur la barre, il suffit que la
    // nav soit la.
    if (!root()) return;
    const n = await arbCompter();
    if (n != null) majBadgeArbitrage(n);
  }

  // ---- ouverture de la modale ------------------------------------
  let ARB = null;   // état courant : { file, i, choix, survivant }

  async function openArbitrage() {
    closeBurger();
    const sb = arbSb(), uid = arbUserId();
    const bg = doc.createElement('div');
    bg.className = 'od-modal-bg od-arb-bg';
    bg.innerHTML = ARB_STYLE + '<div class="od-arb-modal" id="od-arb"></div>';
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) bg.remove(); });
    doc.body.appendChild(bg);
    ARB = { file: [], i: 0, choix: {}, saisie: {}, civilites: [], survivant: 'a', busy: false, fus: 0, rej: 0 };

    arbRender(true);   // état de chargement
    if (!sb || uid == null) { ARB.err = "Session indisponible."; arbRender(); return; }
    try {
      // Le referentiel des civilites part en meme temps que la file : il
      // alimente la saisie libre de la ligne « Civilite ». En parallele, donc
      // sans rien couter de plus que l'appel le plus lent des deux.
      const [r, rc] = await Promise.all([
        sb.rpc('client_file_arbitrage', { p_id_user: uid, p_statut: 'en_attente', p_limit: 200 }),
        sb.from('ref_type_client').select('libelle,libelle_court,ordre')
          .eq('actif', true).eq('multivu', 0).order('ordre')
      ]);
      if (r.error) throw r.error;
      ARB.file = (r.data && r.data.lignes) ? r.data.lignes : [];
      // Referentiel indisponible : la saisie retombe sur un champ libre, la
      // modale ne doit pas echouer pour autant.
      ARB.civilites = (rc && !rc.error && rc.data) ? rc.data : [];
    } catch (e) { ARB.err = (e && e.message) || 'Erreur de chargement.'; }
    arbRender();
  }

  // Le rafraichissement du badge partait a la fermeture, c'est-a-dire a la
  // milliseconde ou la fiche client se monte. Mesure du 05/10/2026, juste apres
  // une fusion : 5 927 ms de temps serveur pour ce seul comptage, en concurrence
  // avec entreprise.js, get_propales_client, v_historique_cycles et les lectures
  // CLIENT — d'ou la navigation « tres lente » ressentie. On laisse la fiche
  // s'afficher d'abord, exactement comme au demarrage.
  function arbClose() {
    const bg = doc.querySelector('.od-arb-bg'); if (bg) bg.remove(); ARB = null;
    let parti = false;
    const go = function () { if (parti) return; parti = true; rafraichirBadgeArbitrage(); };
    // 1,5 s : la fiche client a le temps de se monter, et le comptage qui suit
    // ne coute plus que quelques dizaines de millisecondes.
    setTimeout(go, 1500);
    setTimeout(go, 6000);   // filet : le compteur finit toujours par se remettre a jour
  }

  // ---- rendu ------------------------------------------------------
  function arbRender(loading) {
    const box = doc.getElementById('od-arb'); if (!box) return;
    if (loading && !ARB.file.length && !ARB.err) { box.innerHTML = arbHead() + '<div class="od-arb-load">Chargement de la file…</div>'; arbBindClose(); return; }
    if (ARB.err) { box.innerHTML = arbHead() + '<div class="od-arb-load">' + esc(ARB.err) + '</div>'; arbBindClose(); return; }
    const reste = ARB.file.length - ARB.i;
    if (reste <= 0) { box.innerHTML = arbHead() + arbVide(); arbBindClose(); return; }

    const d = ARB.detail || null;
    if (!d) { box.innerHTML = arbHead() + arbRuban(reste) + '<div class="od-arb-load">Ouverture du dossier…</div>'; arbBindClose(); arbLoadDetail(); return; }

    const conflits = arbAnalyse(d).conflits;
    const identiques = arbAnalyse(d).identiques;
    const simple = conflits.length === 0;
    if (!simple && Object.keys(ARB.choix).length === 0) ARB.choix = arbPreselection(d, conflits);

    box.innerHTML = arbHead() + arbRuban(reste) +
      '<div class="od-arb-pile">' +
        (reste > 1 ? '<div class="od-arb-ghost g1"></div>' : '') +
        (reste > 2 ? '<div class="od-arb-ghost g2"></div>' : '') +
        '<div class="od-arb-carte" id="od-arb-carte">' +
          arbMotif(d) +
          (simple ? arbSimple(d) : arbPeint(d, conflits, identiques)) +
          arbActions(simple) +
        '</div>' +
      '</div>';
    arbBind(d, conflits, simple);
  }

  async function arbLoadDetail() {
    const sb = arbSb(), uid = arbUserId();
    const ligne = ARB.file[ARB.i]; if (!ligne) return;
    try {
      const { data, error } = await sb.rpc('client_arbitrage_detail', { p_id_file: ligne.id_file, p_id_user: uid });
      if (error) throw error;
      // fiche_entrant = 'b' (créée), fiche_candidat = 'a' (existante)
      ARB.srcLabel = data.source_libelle || null;
      ARB.type = data.type || 'doublon';
      ARB.diff = data.champs_diff || null;
      ARB.detail = {
        id_file: ligne.id_file, score: ligne.score, detail: ligne.detail || {},
        a: data.fiche_candidat || {}, b: data.fiche_entrant || {}
      };
      ARB.choix = {}; ARB.saisie = {}; ARB.survivant = 'a';
      arbRender();
    } catch (e) { ARB.err = (e && e.message) || 'Dossier illisible.'; arbRender(); }
  }

  function arbAnalyse(d) {
    const conflits = [], identiques = [];
    // En mode « mise a jour », on ne presente QUE les champs signales divergents.
    const majKeys = (ARB && ARB.type === 'maj' && ARB.diff) ? Object.keys(ARB.diff) : null;
    ARB_CHAMPS.forEach(function (pair) {
      const k = pair[0], lbl = pair[1];
      // La nature a sa ligne dediee, toujours affichee : elle ne rejoint ni les
      // conflits ni le repli des champs identiques.
      if (k === 'nature') return;
      const va = arbVal(d.a, k), vb = arbVal(d.b, k);
      if (majKeys) {
        if (majKeys.indexOf(k) >= 0) conflits.push([k, lbl, va, vb]);
        else if (va) identiques.push([k, lbl, va]);
        return;
      }
      if (va && vb && va.toLowerCase() === vb.toLowerCase()) identiques.push([k, lbl, va]);
      else if (!va && !vb) {}
      else conflits.push([k, lbl, va, vb]);
    });
    return { conflits: conflits, identiques: identiques };
  }
  function arbPreselection(d, conflits) {
    const c = {};
    conflits.forEach(function (row) {
      const k = row[0], va = row[2], vb = row[3];
      c[k] = (vb && (!va || vb.length > va.length)) ? 'b' : 'a';
    });
    return c;
  }

  function arbHead() {
    const maj = (ARB && ARB.type === 'maj');
    const title = maj ? 'Mise à jour BACS' : 'Arbitrage des doublons';
    const sub = maj ? 'Le vendeur a modifié cette fiche dans BACS. Validez les changements.'
                    : 'Deux fiches semblent désigner le même client. Vous tranchez.';
    return '<div class="od-arb-head"><div class="od-arb-ic">' + I_ARB.users + '</div>' +
      '<div class="od-arb-htxt"><h1>' + title + '</h1><p>' + sub + '</p></div>' +
      '<button class="od-arb-x" data-arb-close>&times;</button></div>';
  }
  function arbRuban(reste) {
    const tot = ARB.file.length, pct = tot ? Math.round(ARB.i / tot * 100) : 0;
    return '<div class="od-arb-ruban"><span class="reste">' + reste + '</span><span>à arbitrer</span>' +
      '<div class="od-arb-jauge"><i style="width:' + pct + '%"></i></div>' +
      '<div class="od-arb-mini"><span><b>' + ARB.fus + '</b> fusionnés</span><span class="r"><b>' + ARB.rej + '</b> écartés</span></div></div>';
  }
  function arbMotif(d) {
    if (ARB && ARB.type === 'maj') {
      return '<div class="od-arb-mtf"><span class="od-arb-force moyen">Modifié dans BACS</span>' +
        '<span class="sur">champs à valider</span></div>';
    }
    const fort = (d.score >= 90);
    const sig = Object.keys(d.detail || {}).map(function (k) {
      const val = d.detail[k]; const cls = val > 0 ? 'pos' : 'neg';
      return '<span class="od-arb-tag ' + cls + '">' + esc(ARB_LIB[k] || k) + '</span>';
    }).join('');
    return '<div class="od-arb-mtf"><span class="od-arb-force ' + (fort ? 'fort' : 'moyen') + '">' +
      (fort ? 'Quasi certain' : 'À vérifier') + '</span><span class="sur">rapprochement sur</span>' + sig + '</div>';
  }

  function arbSimple(d) {
    return '<div class="od-arb-simple"><div class="duo">' +
      arbMini('a', d.a) + '<div class="fleche">' + I_ARB.arrow + '</div>' + arbMini('b', d.b) +
    '</div><p class="verdict">Les deux fiches concordent. La fusion conserve <b>' + esc(arbNom(d.a)) +
    '</b> (fiche ' + esc(d.a.idvu) + ') et récupère les infos de la fiche ' + esc(d.b.idvu) + '.</p></div>';
  }
  function arbMini(cote, f) {
    return '<div class="mini ' + cote + '"><div class="ref">' + (cote === 'a' ? 'Fiche existante' : (ARB && ARB.srcLabel ? ARB.srcLabel : 'Saisie vendeur')) + '</div>' +
      '<div class="n">' + esc(arbNom(f)) + '</div>' +
      '<div class="l">' + esc([f.mobile, f.email].filter(Boolean).join(' · ')) + '</div>' +
      '<div class="l">' + esc([f.code_postal, f.ville].filter(Boolean).join(' ') + (f.vehicules ? ' · ' + f.vehicules + ' véh.' : '')) + '</div></div>';
  }

  function arbPeint(d, conflits, identiques) {
    return '<div class="od-arb-peint">' +
      '<p class="intro">Pour chaque ligne, <b>touchez la valeur à conserver</b>. La fiche finale se compose au-dessus.</p>' +
      arbResultat(d, conflits) +
      arbNature(d) +
      '<p class="ct">À trancher — ' + conflits.length + ' champ' + (conflits.length > 1 ? 's' : '') + '</p>' +
      conflits.map(function (c) { return arbLigne(d, c); }).join('') +
      (identiques.length ? arbIdentiques(identiques) : '') + '</div>';
  }
  // NATURE DE LA FICHE (06/10/2026). Elle ne figurait nulle part dans
  // l'arbitrage, alors qu'elle commande toute la presentation de la fiche
  // client : a 1, le formulaire bascule en mode entreprise et remplace
  // civilite/nom/prenom par type/SIRET/raison sociale. Resultat, un
  // particulier arbitre proprement ressortait en societe sans que rien ne
  // l'ait annonce. Mesure du 06/10/2026 : 15,2 % des fiches de la file sont
  // marquees entreprise SANS porter le moindre SIRET.
  // La ligne est donc toujours affichee, meme quand les deux cotes sont
  // d'accord — c'est justement le cas ou les deux ont tort.
  function arbNature(d) {
    const va = arbVal(d.a, 'nature'), vb = arbVal(d.b, 'nature');
    const ch = ARB.choix.nature;
    const retenue = (ch === 'c') ? ((ARB.saisie && ARB.saisie.nature) || '')
                  : (ch === 'b') ? vb : (ch === 'a') ? va : (va || vb);
    const sansSiret = !arbVal(d.a, 'siret') && !arbVal(d.b, 'siret');
    const alerte = (retenue === 'Société' && sansSiret)
      ? '<p class="od-arb-nat-a">Marquée entreprise, mais aucun SIRET des deux côtés.</p>' : '';
    return '<p class="ct">Nature de la fiche</p>' + arbEntete() +
      arbLigne(d, ['nature', 'Nature', va, vb]) + alerte;
  }
  function arbResultat(d, conflits) {
    const cells = ARB_CHAMPS.map(function (pair) {
      const k = pair[0], lbl = pair[1], va = arbVal(d.a, k), vb = arbVal(d.b, k);
      const ch = ARB.choix[k];
      let src, v;
      // Une valeur saisie l'emporte sur tout le reste.
      if (ch === 'c') { src = 'c'; v = (ARB.saisie && ARB.saisie[k]) || ''; }
      else if (va && vb && va.toLowerCase() === vb.toLowerCase()) { src = ARB.survivant; v = va; }
      else if (!va && !vb) { src = null; v = ''; }
      else if (va && vb) { src = ch || 'a'; v = (src === 'a') ? va : vb; }
      // Un seul des deux cotes porte une valeur : le choix de l'arbitre restait
      // ignore ici, alors que c'est exactement le cas de la civilite de ce soir
      // (existante vide, BACS faux). On l'honore.
      else { src = ch || (va ? 'a' : 'b'); v = (src === 'a') ? va : vb; }
      const pin = src ? '<span class="pin ' + src + '"></span>' : '';
      return '<div class="rc"><span class="rk">' + lbl + '</span><span class="rv' + (v ? '' : ' vide') + '">' + pin + (esc(arbAff(k, v)) || '—') + '</span></div>';
    }).join('');
    return '<div class="od-arb-res"><div class="rg">' + cells + '</div></div>';
  }
  function arbLigne(d, row) {
    const k = row[0], lbl = row[1], va = row[2], vb = row[3];
    return '<div class="od-arb-cf" data-champ="' + k + '"><div class="ck">' + lbl + '</div>' +
      arbOpt('a', k, va) + arbOpt('b', k, vb) + arbSaisie(k) + '</div>';
  }
  // TROISIEME VOIE (06/10/2026) : aucune des deux valeurs proposees n'est
  // forcement juste. Cas rencontre ce soir — BACS propose « Mme » pour un
  // monsieur au prenom compose, et l'existante est vide : l'arbitre
  // n'avait d'autre choix que de fusionner une erreur, puis d'aller la corriger
  // dans la fiche. On ouvre donc une saisie libre a cote des deux propositions.
  // Pour la civilite, c'est le referentiel ref_type_client qui alimente la
  // liste — le meme que les formulaires client, pour ne pas reintroduire des
  // variantes la ou on vient d'en normaliser 12 745.
  function arbSaisie(k) {
    const on = ARB.choix[k] === 'c';
    const v = (ARB.saisie && ARB.saisie[k] != null) ? String(ARB.saisie[k]) : '';
    let champ;
    if (k === 'nature') {
      champ = '<select class="od-arb-si" data-saisie="nature">' +
        '<option value="">— autre —</option>' +
        ['Particulier', 'Société'].map(function (o) {
          return '<option value="' + o + '"' + (v === o ? ' selected' : '') + '>' + o + '</option>';
        }).join('') + '</select>';
    } else if (k === 'civilite' && ARB.civilites && ARB.civilites.length) {
      champ = '<select class="od-arb-si" data-saisie="' + k + '">' +
        '<option value="">— autre valeur —</option>' +
        ARB.civilites.map(function (c) {
          return '<option value="' + esc(c.libelle_court) + '"' + (v === c.libelle_court ? ' selected' : '') + '>' +
                 esc(c.libelle) + '</option>';
        }).join('') + '</select>';
    } else {
      champ = '<input class="od-arb-si" type="' + (k === 'naissance' ? 'date' : 'text') +
        '" data-saisie="' + k + '" value="' + esc(v) + '" placeholder="autre valeur">';
    }
    return '<div class="od-arb-opt c" data-champ="' + k + '" data-cote="c" aria-pressed="' + on + '">' +
      champ + '</div>';
  }
  // Le libelle complet de la source (« BACS2 (Toyota/Lexus) ») tenait sur deux
  // lignes et forcait la valeur a se couper au milieu d'un mot. On n'affiche que
  // sa premiere partie ; le detail reste en infobulle.
  function arbSrcCourt(cote) {
    if (cote === 'a') return 'existante';
    const l = (ARB && ARB.srcLabel) ? String(ARB.srcLabel) : 'saisie vendeur';
    return l.split(' (')[0].trim() || l;
  }
  function arbOpt(cote, k, v) {
    const on = (ARB.choix[k] || 'a') === cote;
    const plein = (cote === 'a') ? 'Valeur déjà dans la fiche' : ((ARB && ARB.srcLabel) ? String(ARB.srcLabel) : 'saisie vendeur');
    return '<button class="od-arb-opt ' + cote + '" data-champ="' + k + '" data-cote="' + cote + '" aria-pressed="' + on + '" title="' + esc(plein) + '">' +
      '<span class="ov' + (v ? '' : ' vide') + '">' + (esc(arbAff(k, v)) || 'non renseigné') + '</span></button>';
  }
  // En-tete de colonnes. CLASSE `od-arb-cols` ET NON `od-arb-head` : ce dernier
  // nom est deja pris par la barre de titre de la modale, avec gap:14px et
  // padding:18px 22px — la ligne en heritait et ses colonnes ne tombaient plus
  // en face des autres (166,7 px contre 181,3 px, mesure au rendu).
  // La provenance est identique sur toutes les lignes, la
  // repeter dans chaque carte mangeait la largeur et coupait les valeurs au
  // milieu des mots (« 12 RUE DE LA REPUBLIQU / E »).
  function arbEntete() {
    return '<div class="od-arb-cf od-arb-cols" aria-hidden="true"><div class="ck"></div>' +
      '<div class="he a">Existante</div>' +
      '<div class="he b" title="' + esc((ARB && ARB.srcLabel) || '') + '">' + esc(arbSrcCourt('b')) + '</div>' +
      '<div class="he c">Saisie</div></div>';
  }
  function arbIdentiques(identiques) {
    return '<details class="od-arb-id"><summary>' + identiques.length + ' champ' + (identiques.length > 1 ? 's identiques' : ' identique') + '</summary>' +
      identiques.map(function (r) { return '<div class="idr"><span class="idk">' + r[1] + '</span><span>' + esc(arbAff(r[0], r[2])) + '</span></div>'; }).join('') + '</details>';
  }

  function arbActions(simple) {
    const maj = (ARB && ARB.type === 'maj');
    const bFus = maj ? 'Appliquer' : (simple ? 'Fusionner' : 'Fusionner ainsi');
    const bRej = maj ? 'Garder One Data' : 'Pas un doublon';
    return '<div class="od-arb-act">' +
      '<button class="od-arb-b fusion" data-arb="fusion"' + (ARB.busy ? ' disabled' : '') + '>' + I_ARB.check + '<span>' + bFus + '</span></button>' +
      '<button class="od-arb-b rejet" data-arb="rejet"' + (ARB.busy ? ' disabled' : '') + '>' + I_ARB.x + '<span>' + bRej + '</span></button>' +
      '<button class="od-arb-b report" data-arb="report"' + (ARB.busy ? ' disabled' : '') + '>' + I_ARB.clock + '<span>Plus tard</span></button></div>';
  }
  function arbVide() {
    return '<div class="od-arb-vide"><div class="ok">' + I_ARB.check + '</div><h2>File vide</h2>' +
      '<p>Plus aucun doublon à arbitrer dans votre périmètre. ' + ARB.fus + ' fusionnés, ' + ARB.rej + ' écartés.</p></div>';
  }

  // ---- interactions ----------------------------------------------
  function arbBindClose() {
    const x = doc.querySelector('[data-arb-close]'); if (x) x.addEventListener('click', arbClose);
  }
  function arbBind(d, conflits, simple) {
    arbBindClose();
    if (!simple) {
      doc.querySelectorAll('.od-arb-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          const k = b.getAttribute('data-champ'), cote = b.getAttribute('data-cote');
          // Cliquer la zone de saisie alors qu'elle est vide ne doit pas
          // imposer une valeur vide : on la laisse prendre le focus.
          if (cote === 'c' && !(ARB.saisie && ARB.saisie[k])) return;
          ARB.choix[k] = cote;
          arbRepeindre(d, conflits);
        });
      });
      // Saisie libre : on met a jour sans re-rendre la ligne, sinon le champ
      // perdrait le focus a chaque frappe. arbRepeindre ne refait que la fiche
      // finale et les etats des boutons.
      doc.querySelectorAll('[data-saisie]').forEach(function (el) {
        const k = el.getAttribute('data-saisie');
        const maj = function () {
          const val = el.value;
          if (!ARB.saisie) ARB.saisie = {};
          ARB.saisie[k] = val;
          if (val === '') { delete ARB.choix[k]; } else { ARB.choix[k] = 'c'; }
          arbRepeindre(d, conflits);
        };
        el.addEventListener('input', maj);
        el.addEventListener('change', maj);
        el.addEventListener('click', function (e) { e.stopPropagation(); });
      });
    }
    doc.querySelectorAll('[data-arb]').forEach(function (b) {
      b.addEventListener('click', function () { arbTrancher(b.getAttribute('data-arb'), d, conflits); });
    });
  }
  function arbRepeindre(d, conflits) {
    const carte = doc.getElementById('od-arb-carte'); if (!carte) return;
    const old = carte.querySelector('.od-arb-res');
    const tmp = doc.createElement('div'); tmp.innerHTML = arbResultat(d, conflits);
    if (old) old.replaceWith(tmp.firstChild);
    carte.querySelectorAll('.od-arb-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', String((ARB.choix[b.getAttribute('data-champ')] || 'a') === b.getAttribute('data-cote')));
    });
  }

  async function arbTrancher(action, d, conflits) {
    if (ARB.busy) return;
    ARB.busy = true;
    let __arbData = null;
    const sb = arbSb(), uid = arbUserId();
    const carte = doc.getElementById('od-arb-carte');
    const anim = action === 'fusion' ? 'partir-fusion' : action === 'rejet' ? 'partir-rejet' : 'partir-report';

    try {
      let params;
      if (action === 'fusion') {
        // survivant = fiche qui garde l'identité (le nom) = 'a' par défaut (existante).
        // Champs peints : pour chaque conflit où l'arbitre a choisi la valeur de
        // l'absorbé, on la passe à client_merge via p_champs.
        const survCote = ARB.survivant;                 // 'a'
        const survivant = survCote === 'a' ? d.a.idvu : d.b.idvu;
        const absorbe   = survCote === 'a' ? d.b.idvu : d.a.idvu;
        const champs = {};
        (conflits || []).forEach(function (row) {
          const k = row[0]; const choisi = ARB.choix[k] || 'a';
          if (choisi === 'c') {
            // Valeur saisie par l'arbitre : ni celle de la fiche, ni celle de
            // la source. On l'impose toujours, quel que soit le survivant.
            champs[k] = (ARB.saisie && ARB.saisie[k]) || '';
          } else if (choisi !== survCote) {
            // la valeur retenue vient de l'absorbé -> on l'impose
            const f = choisi === 'a' ? d.a : d.b;
            champs[k] = f[k];
          }
        });
        // La nature est presentee a part : on la traduit ici en idmultivu, et
        // seulement si elle differe de celle que porte deja le survivant.
        const chNat = ARB.choix.nature;
        if (chNat) {
          const nat = (chNat === 'c') ? ((ARB.saisie && ARB.saisie.nature) || '')
                    : arbVal(chNat === 'a' ? d.a : d.b, 'nature');
          if (nat) {
            const vise = (nat === 'Société') ? '1' : '0';
            const porte = ((survCote === 'a' ? d.a : d.b) || {}).societe ? '1' : '0';
            if (vise !== porte) champs.idmultivu = vise;
          }
        }
        params = { p_id_file: d.id_file, p_decision: 'fusionner', p_survivant: Number(survivant), p_absorbe: Number(absorbe), p_id_user: uid, p_champs: champs };
      } else if (action === 'rejet') {
        params = { p_id_file: d.id_file, p_decision: 'rejeter', p_id_user: uid };
      } else {
        params = { p_id_file: d.id_file, p_decision: 'reporter', p_id_user: uid };
      }
      const res = await sb.rpc('client_arbitrer', params);
      if (res.error) throw res.error;
      __arbData = res.data;
      // La base peut refuser sans lever d'erreur : ligne deja traitee par un
      // autre vendeur, par exemple. Sans ce controle, le refus passait pour une
      // reussite, la carte se fermait et on redirigeait vers la fiche comme si
      // quelque chose avait ete ecrit.
      if (__arbData && __arbData.ok === false) throw new Error(__arbData.motif || 'Action refusee.');
    } catch (e) {
      ARB.busy = false;
      // afficher l'erreur sans perdre la carte
      const box = doc.getElementById('od-arb');
      if (box) { const w = doc.createElement('div'); w.className = 'od-arb-erru'; w.textContent = (e && e.message) || 'Action refusée.'; box.prepend(w); setTimeout(function(){ w.remove(); }, 4000); }
      return;
    }

    // Un ecart peut avoir disparu entre l'affichage et la validation : une autre
    // remontee a corrige la fiche entre-temps. La base ne l'ecrase pas et le dit
    // par decision='sans_objet'. On l'annonce plutot que de feindre une fusion.
    if (action === 'fusion' && __arbData && __arbData.decision === 'sans_objet') {
      arbInfo(__arbData.motif || 'La fiche a ete mise a jour entre-temps : plus aucun ecart a trancher.');
      ARB.rej++;
      if (carte) carte.classList.add(anim);
      setTimeout(function () {
        ARB.i++; ARB.detail = null; ARB.choix = {}; ARB.saisie = {}; ARB.survivant = 'a'; ARB.busy = false;
        arbRender();
      }, 430);
      return;
    }

    // Validation (fusion / application) : ON ENCHAINE SUR LE DOSSIER SUIVANT.
    // On fermait la modale pour partir sur la fiche client fusionnee. C'etait
    // utile tant que l'arbitrage ne montrait pas tout : il fallait aller
    // verifier le resultat ailleurs. Depuis que la nature, la civilite et la
    // saisie libre sont dans la fenetre, ce detour coute une navigation
    // complete entre deux dossiers — mesuree a plus d'une seconde le
    // 06/10/2026 — et oblige a rouvrir la file a chaque fois. La fiche reste
    // accessible d'un clic depuis le message de confirmation.
    if (action === 'fusion') {
      ARB.fus++;
      const cid = (__arbData && (__arbData.id_client != null ? __arbData.id_client : __arbData.survivant)) || (d.a && d.a.idvu);
      const ecartes = (__arbData && Array.isArray(__arbData.ecartes) && __arbData.ecartes.length)
        ? ' Champs déjà à jour, non modifiés : ' + __arbData.ecartes.join(', ') + '.' : '';
      arbInfo('Fiches fusionnées.' + ecartes, (cid != null) ? { libelle: 'Ouvrir la fiche', cid: cid } : null);
      if (carte) carte.classList.add(anim);
      setTimeout(function () {
        ARB.i++; ARB.detail = null; ARB.choix = {}; ARB.saisie = {}; ARB.survivant = 'a'; ARB.busy = false;
        arbRender();
      }, 430);
      return;
    }
    if (action === 'rejet') ARB.rej++;
    if (carte) carte.classList.add(anim);
    setTimeout(function () {
      ARB.i++; ARB.detail = null; ARB.choix = {}; ARB.saisie = {}; ARB.survivant = 'a'; ARB.busy = false;
      arbRender();
    }, 430);
  }

  // Information neutre, la ou od-arb-erru signale un echec.
  // Le message etait pose dans #od-arb, que arbRender reconstruit par innerHTML :
  // il vivait 430 ms, le temps de l'animation, puis disparaissait. Les six
  // secondes prevues n'ont donc jamais existe, pour aucun des messages de fin
  // d'action. On l'accroche desormais au fond de la modale, qui n'est pas
  // reconstruit, et il survit a l'enchainement sur le dossier suivant.
  function arbInfo(msg, lien) {
    const fond = doc.querySelector('.od-arb-bg');
    if (!fond) { console.log('[arbitrage]', msg); return; }
    const vieux = fond.querySelector('.od-arb-info'); if (vieux) vieux.remove();
    const w = doc.createElement('div');
    w.className = 'od-arb-info';
    w.textContent = msg;
    // Lien facultatif : la fiche reste a un clic, sans l'imposer a chaque fusion.
    if (lien && lien.cid != null) {
      const b = doc.createElement('button');
      b.type = 'button'; b.className = 'od-arb-info-lien'; b.textContent = lien.libelle || 'Ouvrir';
      b.addEventListener('click', function (e) { e.stopPropagation(); arbClose(); odGoToClientFiche(lien.cid); });
      w.appendChild(b);
    }
    fond.appendChild(w);
    setTimeout(function () { try { w.remove(); } catch (e) {} }, 6000);
  }

  const I_ARB = {
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6M18.5 20a5.5 5.5 0 0 0-3-4.9"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };


  // ---------------------------------------------------------------- boot robuste & ré-entrant
  // (Re)construit la nav dès que #nav-root est présent mais vide : premier rendu,
  // apparition du header APRÈS le login, re-mount du header par WeWeb, changement
  // de page... Idempotent : si la nav est déjà rendue (CSS présent), ne fait rien.
  function ensureNav() {
    const r = root();
    if (r && !r.querySelector('#onedata-nav-css')) { build(); return true; }
    return !!r;
  }
  // UN SEUL observer persistant, (RÉ)ARMÉ à chaque exécution pour toujours pointer
  // le <body> vivant du front (après une navigation, l'ancien peut être mort).
  function armNavObserver() {
    try { if (window.__navMo && typeof window.__navMo.disconnect === 'function') window.__navMo.disconnect(); } catch (e) {}
    try {
      const mo = new MutationObserver(function () { ensureNav(); });
      mo.observe(doc.body, { childList: true, subtree: true });
      window.__navMo = mo;
    } catch (e) {}
  }
  // Le user arrive de façon asynchrone (socle). Quand il est prêt, on FORCE un
  // re-render (sinon la garde de version empêche la mise à jour avec le user).
  function onUserReady() {
    try { const r = root(); if (r) r.setAttribute('data-nav-ver', ''); build(); } catch (e) {}
  }
  if (!window.__navUserReadyBound) {
    window.__navUserReadyBound = true;
    try { const wf = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; wf.addEventListener('oropra-user-ready', onUserReady); } catch (e) {}
    try { window.addEventListener('oropra-user-ready', onUserReady); } catch (e) {}
  }
  function boot() {
    ensureNav();          // rendu immédiat si #nav-root est déjà là
    armNavObserver();     // (ré)arme le watcher sur le body vivant
    // filets : tentatives échelonnées (header monté en différé) + intervalle léger permanent
    [50, 150, 300, 600, 1200, 2500, 5000].forEach(function (d) { setTimeout(ensureNav, d); });
    if (!window.__navSafety) { window.__navSafety = setInterval(ensureNav, 4000); }
  }

  // ---- Rappel d'arbitrage au retour sur One Data (patch BACS2) ----
  // Réutilise rafraichirBadgeArbitrage / openArbitrage / arbSb / arbUserId / root / doc.
  // ⚠️ 21/09/2026 : au retour sur l'onglet, « focus » ET « visibilitychange »
  //    se déclenchent tous les deux, et chacun lançait DEUX fois la même
  //    requête (badge + bandeau) — 4 appels par retour. Avec BACS ouvert à
  //    côté, un vendeur change d'onglet sans arrêt. Désormais : un seul
  //    appel, qui sert au badge et au bandeau, et au plus un toutes les 30 s.
  let arbDernierRappel = 0;
  async function rappelArbitrageAuRetour() {
    if (Date.now() - arbDernierRappel < 30000) return;
    try {
      const sb = arbSb(), uid = arbUserId();
      if (!sb || uid == null) return;
      arbDernierRappel = Date.now();
      // Badge + bandeau : un nombre suffit ici aussi. C'est CET appel qui partait
      // au demarrage (releve a 1,56 s dans le HAR du 05/10/2026) et qui coutait
      // 5 028 ms de temps serveur a froid. Passe par arbCompter, donc protege
      // par la meme reprise sur echec : null veut dire « on ne sait pas », et on
      // laisse alors l'affichage tel qu'il est plutot que de l'effacer.
      const n = await arbCompter();
      if (n == null) return;
      majBadgeArbitrage(n);
      afficherBandeauArbitrage(n);
    } catch (e) {}
  }
  // 02/10/2026 \u2014 sur t\u00E9l\u00E9phone, le bandeau (fix\u00E9 en haut \u00E0 droite) recouvrait
  // le nom de l'utilisateur et le s\u00E9lecteur de site, sans moyen de le fermer.
  // D\u00E9sormais : en bas d'\u00E9cran sous 640 px (\u00E0 gauche du bouton Pulse), et une
  // croix qui le met en sourdine 30 min \u2014 le badge du menu reste \u00E0 jour.
  let arbBandeauSourdine = 0;
  function cssBandeauArbitrage() {
    if (doc.getElementById('od-arb-rappel-css')) return;
    const st = doc.createElement('style'); st.id = 'od-arb-rappel-css';
    st.textContent = '#od-arb-rappel{position:fixed;top:64px;right:16px;z-index:99999;background:#1F4A85;color:#fff;'
      + 'padding:10px 10px 10px 14px;border-radius:10px;box-shadow:0 3px 12px rgba(0,0,0,.25);'
      + 'font:600 13px "Nunito Sans",system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;gap:10px;max-width:360px}'
      + '#od-arb-rappel .arb-go{opacity:.85;text-decoration:underline;white-space:nowrap}'
      + '#od-arb-rappel .arb-x{border:none;background:rgba(255,255,255,.14);color:#fff;width:22px;height:22px;border-radius:6px;'
      + 'font:700 14px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:0 0 auto;padding:0}'
      + '#od-arb-rappel .arb-x:hover{background:rgba(255,255,255,.28)}'
      + '@media(max-width:640px){#od-arb-rappel{top:auto;right:72px;left:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));'
      + 'max-width:none;font-size:12.5px;padding:9px 8px 9px 12px}#od-arb-rappel .arb-txt{flex:1;min-width:0}}';
    (doc.head || doc.documentElement).appendChild(st);
  }
  function afficherBandeauArbitrage(n) {
    const r = root(); if (!r) return;
    let b = r.querySelector('#od-arb-rappel');
    if (!n || n <= 0 || Date.now() < arbBandeauSourdine) { if (b) b.remove(); return; }
    cssBandeauArbitrage();
    if (!b) {
      b = doc.createElement('div');
      b.id = 'od-arb-rappel';
      b.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('.arb-x')) {
          e.stopPropagation(); arbBandeauSourdine = Date.now() + 30 * 60 * 1000; b.remove(); return;
        }
        b.remove(); openArbitrage();
      });
      r.appendChild(b);
    }
    b.innerHTML = '<span class="arb-txt">\u26A0\uFE0F ' + n + ' client' + (n > 1 ? 's' : '') + ' \u00E0 arbitrer</span>'
      + '<span class="arb-go">Ouvrir</span>'
      + '<button type="button" class="arb-x" aria-label="Masquer">\u00D7</button>';
  }
  if (!window.__navArbReturnBound) {
    window.__navArbReturnBound = true;
    var __onArbReturn = function () { if (doc.visibilityState === 'visible') rappelArbitrageAuRetour(); };
    try { doc.addEventListener('visibilitychange', __onArbReturn); } catch (e) {}
    try { window.addEventListener('focus', __onArbReturn); } catch (e) {}
    // LE COMPTEUR DOIT ETRE LA DES LA CONNEXION (06/10/2026).
    // Il attendait que le navigateur n'ait plus rien a faire, avec un filet a
    // 9 s : c'etait justifie quand le comptage passait par la fonction
    // complete, qui coutait jusqu'a 5 s de serveur. Depuis
    // client_file_arbitrage_compte il coute 8 a 49 ms, et la tache planifiee
    // qui saturait l'instance quatre fois par heure est corrigee. Plus rien ne
    // justifie de faire attendre : on part a 1,2 s, le temps que la page
    // s'affiche, et le filet a 6 s ne sert plus qu'aux demarrages pateux.
    (function pastilleDesLaConnexion() {
      let parti = false;
      const go = function () { if (parti) return; parti = true; rappelArbitrageAuRetour(); };
      setTimeout(go, 1200);
      setTimeout(go, 6000);
    })();
  }
  // ============================ VEILLE BACS (v34) ============================
  // Une seule surveillance de BACS pour toute l'application (27/10/2026).
  // Avant, chaque fenêtre (création de client, agenda) pingait l'extension de
  // son côté, et le vendeur ne découvrait BACS fermé qu'au moment
  // d'enregistrer. La nav étant présente sur toutes les pages connectées, elle
  // porte la veille :
  //   - qui : bacs_veille_etat dit si les gestes de l'utilisateur partent vers
  //     BACS (site synchronisé + identifiant BACS). Sur téléphone : jamais —
  //     pas d'extension possible, les gestes attendent en file ;
  //   - quoi : ping de l'extension sur ce navigateur toutes les 10 s (5 s quand
  //     BACS est fermé) et au retour sur l'onglet ; battement serveur de
  //     l'extension (bacs_presence) en second avis ;
  //   - signal : un bandeau rouge sous la nav « BACS est fermé… » avec
  //     « Ouvrir BACS » ; à la réouverture, la file d'envoi est vidée et un
  //     bandeau vert le confirme ;
  //   - diffusion : événement 'od-bacs-etat' sur la fenêtre (detail : ok,
  //     precedent, motif, en_attente) et W.__odBacsVeille.etat().
  // Deux échecs de suite avant de déclarer BACS fermé : une page BACS qui se
  // recharge ne doit pas faire clignoter le bandeau.
  (function veilleBacs() {
    const W = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
    if (W.__odBacsVeille) return;
    const URL_BACS = 'https://toyota-france.my.site.com/bacs2/s/';
    const MOBILE = (function () {
      try {
        if (/Android|iPhone|iPad|iPod|Mobile/i.test(W.navigator.userAgent || '')) return true;
        return !!(W.matchMedia && W.matchMedia('(hover: none) and (pointer: coarse)').matches);
      } catch (e) { return false; }
    })();
    const etat = { requis: null, ok: null, motif: null, vivant: false, en_attente: 0, depuis: null };
    let echecs = 0, tTour = null, enCours = false, dernierServeur = 0, masqueJusqu = 0, uidVu = null;

    function sbc() {
      try { return (ctx && ctx.supabase) || (wwLib.wwPlugins && wwLib.wwPlugins.supabase && wwLib.wwPlugins.supabase.instance) || null; }
      catch (e) { return null; }
    }
    function uid() { try { const u = W.oropraUser; return u && u.ID_User != null ? Number(u.ID_User) : null; } catch (e) { return null; } }
    function demander(action, params, delai) {
      const g = (W.OD && W.OD.bacs) || (window.OD && window.OD.bacs);
      if (g && typeof g.demander === 'function') return g.demander(action, params, delai);
      return new Promise(function (resolve) {
        const id = 'veille_' + Date.now() + '_' + Math.random().toString(16).slice(2);
        let t = null;
        function fin(r) { try { W.removeEventListener('message', ecoute); } catch (e) {} clearTimeout(t); resolve(r); }
        function ecoute(e) { const m = e.data; if (m && m.__od_bacs_result && m.id === id) fin(m); }
        W.addEventListener('message', ecoute);
        t = setTimeout(function () { fin({ ok: false, erreur: 'delai_depasse' }); }, delai || 4000);
        try { W.postMessage({ __od_bacs: true, id: id, action: action, params: params || {} }, '*'); }
        catch (e) { fin({ ok: false, erreur: 'extension_absente' }); }
      });
    }
    function noter(ev, det) { try { const c = sbc(); if (c) c.rpc('bacs_veille_noter', { p_evenement: ev, p_detail: det || null }).then(function () {}, function () {}); } catch (e) {} }

    async function lireServeur() {
      const c = sbc(); if (!c) return;
      try {
        const r = await c.rpc('bacs_veille_etat');
        if (!r.error && r.data) {
          etat.requis = !!r.data.requis && !MOBILE;
          etat.vivant = !!r.data.vivant;
          etat.en_attente = Number(r.data.en_attente) || 0;
        }
      } catch (e) {}
      dernierServeur = Date.now();
    }
    async function pinger() {
      const p = await demander('ping', {}, 4000);
      if (p && p.ok && p.contexte !== false) return 'ouvert';
      if (p && p.ok) return 'non_pret';
      if (p && p.erreur === 'bacs_non_ouvert') return 'ferme';
      if (p && p.erreur === 'bacs_non_pret') return 'non_pret';
      return 'sans_pont';                 // pas de réponse : pas d'extension sur ce navigateur
    }

    function diffuser(precedent) {
      const detail = { ok: etat.ok, precedent: precedent, motif: etat.motif, en_attente: etat.en_attente };
      [W, window].forEach(function (w, i) {
        if (i === 1 && w === W) return;
        try { w.dispatchEvent(new CustomEvent('od-bacs-etat', { detail: detail })); } catch (e) {}
      });
    }

    async function tour() {
      clearTimeout(tTour);
      if (enCours) return; enCours = true;
      try {
        const u = uid();
        if (u == null) { etat.requis = null; etat.ok = null; rendre(); return; }   // déconnecté : on se tait
        if (u !== uidVu) { uidVu = u; etat.requis = null; etat.ok = null; echecs = 0; }
        if (etat.requis === null || Date.now() - dernierServeur > 30000) await lireServeur();
        if (!etat.requis) { rendre(); tTour = setTimeout(tour, 120000); return; }

        const local = await pinger();
        let okMaintenant;
        if (local === 'ouvert') okMaintenant = true;
        else if (local === 'sans_pont') okMaintenant = etat.vivant;     // BACS ouvert ailleurs ?
        else okMaintenant = false;                                       // l'extension d'ici dit : fermé / pas prêt

        if (okMaintenant) echecs = 0; else echecs++;
        const nouveau = okMaintenant ? true : (echecs >= 2 ? false : etat.ok);
        if (nouveau !== etat.ok && nouveau !== null) {
          const precedent = etat.ok;
          etat.ok = nouveau; etat.motif = okMaintenant ? null : local; etat.depuis = Date.now();
          if (nouveau === false) {
            noter(local === 'non_pret' ? 'session_expiree' : 'bacs_ferme', { motif: local });
          } else if (precedent === false) {
            noter('bacs_rouvert', { en_attente: etat.en_attente });
            try { demander('vider_file', {}, 4000); } catch (e) {}
            confirmerReouverture();
            setTimeout(function () { lireServeur(); }, 12000);
          }
          diffuser(precedent);
        } else if (!okMaintenant && etat.ok === false && etat.motif !== local) {
          etat.motif = local;
        }
        rendre();
        tTour = setTimeout(tour, etat.ok === true ? 10000 : 5000);
      } catch (e) {
        tTour = setTimeout(tour, 15000);
      } finally { enCours = false; }
    }

    // ------------------------------------------------------------ bandeau
    function posTop() {
      try { const n = root(); const r = n && n.getBoundingClientRect(); return r && r.bottom > 0 ? Math.round(r.bottom) + 8 : 8; }
      catch (e) { return 8; }
    }
    function styleBandeau(b, fond, ombre) {
      b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:' + posTop() + 'px;z-index:950;'
        + 'width:calc(100% - 24px);max-width:920px;box-sizing:border-box;display:flex;align-items:center;gap:12px;'
        + 'padding:10px 12px 10px 16px;border-radius:12px;background:' + fond + ';color:#fff;'
        + 'font-family:"Nunito Sans",system-ui,sans-serif;font-size:13.5px;font-weight:600;line-height:1.4;'
        + 'box-shadow:0 10px 28px ' + ombre + ';';
    }
    function texte() {
      const n = etat.en_attente;
      const attente = n > 0
        ? (n + ' geste' + (n > 1 ? 's' : '') + ' d’agenda en attente : ' + (n > 1 ? 'ils partiront' : 'il partira') + ' vers BACS dès sa réouverture.')
        : 'Vos rendez-vous restent enregistrés ici et partiront vers BACS dès sa réouverture.';
      if (etat.motif === 'non_pret') return ['La session BACS a expiré ou la page BACS ne répond pas.', 'Reconnectez-vous dans l’onglet BACS. ' + attente];
      if (etat.motif === 'sans_pont') return ['Le pont BACS ne répond pas sur ce navigateur.', 'Ouvrez BACS dans Chrome avec l’extension One Data. ' + attente];
      return ['BACS est fermé sur ce poste.', attente];
    }
    function rendre() {
      const d = doc;
      let b = d.getElementById('od-bacs-veille');
      const montrer = etat.requis === true && etat.ok === false && Date.now() >= masqueJusqu;
      if (!montrer) { if (b && !b.dataset.vert) b.remove(); return; }
      if (!b || b.dataset.vert) {
        if (b) b.remove();
        b = d.createElement('div'); b.id = 'od-bacs-veille'; b.setAttribute('role', 'alert');
        (d.body || d.documentElement).appendChild(b);
      }
      styleBandeau(b, '#e24b4a', 'rgba(226,75,74,.32)');
      const t = texte();
      b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex:0 0 auto"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>'
        + '<div style="flex:1 1 auto;min-width:0"><b style="font-weight:800">' + t[0] + '</b> <span style="opacity:.92">' + t[1] + '</span></div>'
        + '<button type="button" data-ouvrir style="flex:0 0 auto;border:none;border-radius:9px;background:#fff;color:#e24b4a;font:inherit;font-weight:800;padding:8px 14px;cursor:pointer;white-space:nowrap">Ouvrir BACS</button>'
        + '<button type="button" data-masquer title="Masquer 10 minutes" aria-label="Masquer" style="flex:0 0 auto;border:none;background:none;color:#fff;font-size:20px;line-height:1;cursor:pointer;padding:2px 6px;opacity:.85">×</button>';
      b.querySelector('[data-ouvrir]').addEventListener('click', ouvrirBacs);
      b.querySelector('[data-masquer]').addEventListener('click', function () { masqueJusqu = Date.now() + 600000; rendre(); });
    }
    function confirmerReouverture() {
      const d = doc;
      let b = d.getElementById('od-bacs-veille'); if (b) b.remove();
      b = d.createElement('div'); b.id = 'od-bacs-veille'; b.dataset.vert = '1';
      (d.body || d.documentElement).appendChild(b);
      styleBandeau(b, '#53bda7', 'rgba(83,189,167,.32)');
      b.innerHTML = '<span style="font-weight:800">✓ BACS est de nouveau ouvert.</span>'
        + '<span style="opacity:.92">' + (etat.en_attente > 0 ? 'Les gestes en attente partent vers BACS.' : 'La synchronisation reprend.') + '</span>';
      setTimeout(function () { try { if (b.dataset.vert) b.remove(); } catch (e) {} }, 5000);
    }
    function ouvrirBacs() {
      try { const w = W.open(URL_BACS, 'od_bacs'); if (w) w.focus(); } catch (e) {}
      echecs = 0;
      setTimeout(tour, 4000);
    }

    // Retour sur l'onglet One Data (le vendeur revient de BACS) : vérification immédiate.
    let tRetour = null;
    const auRetour = function () { if (doc.visibilityState !== 'visible') return; clearTimeout(tRetour); tRetour = setTimeout(tour, 300); };
    try { doc.addEventListener('visibilitychange', auRetour); } catch (e) {}
    try { W.addEventListener('focus', auRetour); } catch (e) {}
    try { W.addEventListener('oropra-user-ready', function () { setTimeout(tour, 500); }); } catch (e) {}
    try { W.addEventListener('resize', function () { const b = doc.getElementById('od-bacs-veille'); if (b) b.style.top = posTop() + 'px'; }); } catch (e) {}

    const api = {
      etat: function () { return Object.assign({ mobile: MOBILE }, etat); },
      verifier: function () { echecs = 0; return tour(); },
      ouvrirBacs: ouvrirBacs,
    };
    W.__odBacsVeille = api; try { window.__odBacsVeille = api; } catch (e) {}
    setTimeout(tour, 2500);
  })();

  boot();
})();
    // La nav s'est peut-être construite AVANT que oropraUser soit à jour (event
    // 'oropra-user-ready' émis par le socle avant le chargement CDN du module).
    // On re-déclenche l'event -> onUserReady() force un rebuild avec le user courant.
    try {
      const W = (window.wwLib && window.wwLib.getFrontWindow && window.wwLib.getFrontWindow()) || window;
      const fire = () => { try { W.dispatchEvent(new CustomEvent('oropra-user-ready')); } catch (e) {} };
      fire(); setTimeout(fire, 300); setTimeout(fire, 1000);
    } catch (e) {}

  }
});
