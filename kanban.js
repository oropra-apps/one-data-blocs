// ============================================================================
//  v87 (16/12/2026) : FICHE VO — le prix d'achat est affiché en TTC (même règle
//    que vo-liste v48).
//  v86 (14/12/2026) : chez Lexus, les VD/VK sont rangés en VO dans la gestion
//    des ventes, quel que soit le vendeur.
//  v84 (09/12/2026) : MODALE DE CHOIX (plusieurs commandes / propositions dans
//    l'affaire) — chaque ligne se distingue d'un coup d'œil : visuel plus grand
//    et plus net (560 px), secours sur une autre configuration du même modèle
//    puis silhouette quand Toyota ne sert aucune image ; sous le véhicule, la
//    motorisation, la teinte, puis statut BACS, n° TFR, date, livraison
//    souhaitée, VIN réel, options et accessoires, campagnes, financement et
//    reprise (RPC affaire_quotes_details, facultative : sans elle, la modale
//    reste celle de la v83). Reprend aussi la date de création des commandes
//    en haut à droite des cartes (commit du 09/12 9h52).
//  v83 (26/11/2026) : FICHE VO — « Ancien propriétaire » et « Repreneur »
//    (Planet VO²) dans « Stock · Achat », lus par public.vo_pvo_personnes(vin),
//    comme dans la liste VO (vo-liste v44).
//  v82 (16/11/2026) : après un déplacement par glisser-déposer, la carte
//    restait dans sa colonne d'origine jusqu'au clic suivant. Cause : les
//    écouteurs de glisser-déposer, posés une fois par fenêtre, appelaient
//    l'instance du module montée AVANT la dernière navigation (tableau
//    détaché). Ils passent désormais par l'instance courante ; la carte
//    validée à la main change aussi de colonne dès la confirmation.
//  v81 (16/11/2026) : VALIDATION MANUELLE PAR L'ENCADREMENT (Team Colin). Le
//    chef des ventes (rôles 1, 2, 3, 6, 7, 8) peut glisser une commande de
//    « Demande d'approbation » vers « Transmis TFR / Validée » quand BACS ne
//    peut pas l'y mettre (véhicule non cessible d'une affaire à l'autre) : la
//    vente compte aussitôt dans les performances du vendeur, AUCUN effet dans
//    BACS (RPC kanban_forcer_validee). Chemin inverse possible, seulement pour
//    une commande validée ainsi. Pastille « Validée dans One Data ». Si BACS
//    finit par valider ou annuler la commande, BACS reprend la main.
//  v80 (06/11/2026) : la PLAGE DE DATES choisie est retrouvée au retour sur la
//    page (fiche client, simulation…) le jour même ; quand ce n'est pas le
//    mois en cours, bandeau orange « Ce n'est pas le mois en cours » et bouton
//    « Revenir au mois en cours ». Mémoire locale du navigateur, effacée le
//    lendemain ou au retour au mois en cours.
//  v79 (06/11/2026) : module partagé oropra-bacs-client v7 — la création d'un
//    client ne propose plus d'envoyer la demande de consentement par SMS (les
//    vendeurs la recueillent à la commande). Aucun autre changement.
//  v78 (04/11/2026) : création d'une SOCIÉTÉ comme dans BACS — module partagé
//    oropra-bacs-client v6 : la société est créée dans BACS d'abord (compte
//    Business Account), puis dans One Data ; le panneau final rappelle de lui
//    désigner un interlocuteur (onglet Entreprise de la fiche). Actif quand
//    la base l'active (societe_ecrire_bacs) ; sinon comportement inchangé.
//    Aucun autre changement.
//  v77 (04/11/2026) : HISTORIQUE DU VÉHICULE — la barre « Achat du VO »
//    porte le prix d'achat, pour les chefs des ventes et leur hiérarchie.
//  v76 (04/11/2026) : FICHE VO — le prix d'achat (et les frais de remise en
//    état réels quand ils sont connus) s'affiche dans « Stock · Achat » pour
//    les chefs des ventes et leur hiérarchie (la base ne le rend qu'à eux).
//  v75 (03/11/2026) : charge le module partagé sous l'étiquette
//    oropra-bacs-client-v5 (l'étiquette v4 a été posée par erreur sur
//    l'ancien code v3). Aucun autre changement que v74.
//  v74 (03/11/2026) : création d'un client — DEMANDE DE CONSENTEMENT en fin
//    de création (SMS envoyé par BACS au client, qui répond lui-même) et
//    message clair quand l'extension BACS n'est pas à jour (module partagé
//    oropra-bacs-client v4). Aucun autre changement.
//  v73 (03/11/2026) : création d'un client — BACS D'ABORD, One Data ensuite
//    (module partagé oropra-bacs-client v3). BACS vérifie le portable et
//    l'e-mail ; s'il refuse, aucune fiche n'est créée dans One Data et la
//    fenêtre reste ouverte pour corriger. Aucun autre changement.
//  v72 (02/11/2026) : tuiles au design One Data (fond bleu très pâle, sans
//    bordure ni ombre, coins 8 px, chiffres en bleu, aucun rouge ni beige).
//    Liseré bleu à gauche au survol, seulement sur une tuile cliquable ;
//    la tuile choisie garde son liseré en bleu foncé.
//  v70 (26/10/2026) : pastille « Clôturée » pour les commandes que BACS a
//  clôturées. Elles restaient sans statut, à côté des « Transmise à TFR » et
//  « Validée ».
//  v69 (25/10/2026) : filtre « Opportunités vides : affichées / masquées » dans la
//  barre du haut (mémorisé dans le navigateur). Masquées, elles sortent aussi
//  des compteurs et du taux de conversion.
//  v68 (25/10/2026) : demande Team Colin — les opportunités BACS sans simulation
//  ni commande ont leur carte, dans la colonne Simulations (Abandonné si
//  l'opportunité est abandonnée), pour suivre le nombre total d'opportunités.
//  Carte « opportunité » : client, mention « Aucune simulation », ancienneté,
//  bouton « B » ; ni loupe, ni corbeille, ni déplacement. Elle compte une
//  affaire et zéro document dans l'en-tête de colonne.
//  v67 (22/10/2026) : bouton « Enregistrer » verrouillé en rouge (« Bacs doit être
//  ouvert pour pouvoir valider ») tant que BACS n'est pas ouvert ; il redevient
//  normal dès que BACS répond (module partagé oropra-bacs-client v2).
//  v66 (22/10/2026) : création de client SUIVIE — panneau d'avancement One Data
//  puis BACS (spinners), bouton « B » vers le compte BACS ; erreur si BACS n'est
//  pas ouvert chez le vendeur (module partagé oropra-bacs-client v1).
//  v65 (14/10/2026) : passage en commande (caddie ou glisser), la simulation
//  disparaissait sans que la commande n'apparaisse : rechargement unique trop
//  tôt. Rechargements successifs jusqu'à voir la commande de l'affaire.
//  v64 (13/10/2026) : historique du vehicule, la barre « Achat du VO » se
//  placait sous le bandeau de l'annee de la facture suivante (achat 18/03/2026
//  affiche sous « 2025 »). Elle se place a sa date, sous le bandeau de son
//  annee, cree s'il n'existe pas.
//  v63 (13/10/2026) : historique du vehicule, une ligne horizontale
//  verte « Achat du VO · JJ/MM/AAAA » materialise l'entree en stock : au-dessus,
//  les factures depuis l'achat ; en dessous, la vie anterieure du vehicule.
//  Date prise sur la fiche (D_ACHAT), sinon lue dans v_liste_vo.
//  v62 (13/10/2026) : opportunité mêlant simulations VN et VO (recette Team
//  Colin, Julien Lemaignen : RAV4 PHV + Aygo X du stock). get_kanban_cards
//  renvoie vn_vo = « VN+VO » : la carte affiche « VN · VO », reste visible
//  sous les filtres VN ET VO ; avec 2 simulations ou plus sur des marques /
//  modèles différents, la carte n'affiche plus de marque ni de modèle. Dans
//  la liste des propositions, liseré vert (VN) ou orange (VO) comme les
//  cartes. Photo et libellé du VO corrigés côté base (get_affaire_quotes).
//  v59 (12/10/2026) : le cycle BACS ne s'applique qu'aux clients raccordés à
//  BACS (Team Colin). Ailleurs : colonnes Simulations / Propale / BDC / Gagné /
//  Perdu, ni pastille de statut BACS ni bouton « B », cartes déplaçables.
//  v56 (08/10/2026) : diaporama des photos, meme correction que vo-liste v11
//  (un seul ecouteur clavier, premier plan au-dessus de la bulle Pulse).
//  v54 (07/10/2026) : recette Team Colin, gestion des ventes du marketing et
//  de la secretaire.
//  * Responsable marketing (5) : decision d'Antoine, il voit TOUS les chefs
//    des ventes et vendeurs de sa marque, tries par site, role, VN / VO, nom.
//    Il passait par la cascade des directeurs, qui suit l'organigramme
//    (Manager_User_ID) : sans N-1, il ne voyait que lui-meme (0 affaire).
//    Il rejoint le mode « chef » : un seul selecteur, groupe par site.
//    Choisir quelqu'un d'un autre site cale le site de la top nav sur le
//    sien, puisque les affaires sont lues par site.
//  * Secretaire (9) : le chef des ventes du site (qui vend aussi) entre dans
//    la liste ; elle-meme n'y figure plus sous « Chef des ventes ».
//  Source : get_kanban_collaborateurs (migration 20261007450000).
//  Le chef des ventes (3) garde get_kanban_vendeurs, inchange.
//  v55 (07/10/2026) : le marketing CONSULTE (« voir », decision d'Antoine) :
//  cartes sans glisser-deposer, sans corbeille ni bouton Deplacer ; la loupe,
//  la fiche client et le renvoi BACS restent. La base refuse aussi ses
//  deplacements sur les affaires des autres (20261007460000).
// ============================================================================
//  v52 (07/10/2026) : réglage du tenant propale_creation_one_data. Chez un
//  client qui crée ses propositions dans BACS (Team Colin), la fiche VO et le
//  sélecteur de client n'offrent plus que le Like : bouton « Proposition »
//  masqué, doPcom bloqué. Réglage absent : rien ne change.
// ============================================================================
//  v50 (05/10/2026) : filet d'affichage. Une valeur stockee hors referentiel
//  ("Other", une variante d'un import) ne retombe plus sur « Selectionner » :
//  elle est ajoutee comme option, avec son libelle propre quand on sait la
//  reconnaitre (casse, accents, point final), sinon telle quelle. Aucune
//  ecriture : la donnee reste visible et l'utilisateur corrige s'il le souhaite.
//  v49 (05/10/2026) : le select Civilite proposait `libelle` comme valeur
//  ("Monsieur") alors que la base stocke `libelle_court` ("M."), comme le fait
//  deja le select Type des societes. Aucune valeur ne correspondait donc jamais
//  et le champ retombait sur « Selectionner » : 145 fiches sur 60 181 affichaient
//  leur civilite. Le correctif en repare 45 708.
//  GESTION DES VENTES — KANBAN — module One Data (OD.define)  v1
//  Rendu dans __anchor ; SUPABASE_URL -> ctx.tenant (6 edge functions photos) ;
//  client via ctx.supabase ; attente d'ancre + filets de re-render retirés
//  (le loader possède le cycle de vie). User via socle (cas tableau géré).
//  Contient : kanban, overlay fiche VO, sélecteur client VO (IIFE imbriquées).
// ============================================================================
// ============================================================================
//  PAGE GESTION DES VENTES — KANBAN — CRM360  (v2 : nav prod + fiche VO)
// ============================================================================
OD.define('kanban', {
  async mount(__anchor, ctx) {

    // ── Profil du tenant (v59) ────────────────────────────────────────────
    // Le cycle BACS (libellés des colonnes, pastilles de statut, bouton « B »,
    // règles de déplacement des cartes BACS) n'a de sens que chez un client
    // raccordé à BACS. Ailleurs — démo publique comprise — le pipeline garde
    // ses libellés génériques et toutes les cartes se déplacent librement.
    // Forçage manuel pour tester ailleurs : window.__OD_KANBAN_PROFILE__ = 'bacs'
    const KAN_BACS = (function () {
      try {
        if (window.__OD_KANBAN_PROFILE__ === 'bacs') return true;
        const t = ctx.tenant || {};
        if (String(t.supabase_url || '').indexOf('ieztupavcdnubmpbjvuq') !== -1) return true;
        const slug = String(t.slug || t.code || t.tenant_slug || t.name || '').toLowerCase().replace(/[^a-z]/g, '');
        return slug === 'teamcolin';
      } catch (e) { return false; }
    })();

    // ── Réglage du tenant : propositions créées dans One Data ou dans BACS ──
    // app_settings.propale_creation_one_data = false chez un client qui crée
    // toutes ses propositions VO/VN dans BACS (Team Colin) : on masque alors
    // la « Proposition » / P.Com. Réglage absent = comportement historique.
    function odCreaPropale(sbc) {
      if (!OD.__creaPropale) {
        OD.__creaPropale = (async () => {
          try {
            const r = await sbc.from('app_settings').select('value').eq('key', 'propale_creation_one_data').maybeSingle();
            OD.__creaPropaleVal = !(r && r.data && r.data.value === false);
          } catch (e) { OD.__creaPropaleVal = true; }
          return OD.__creaPropaleVal;
        })();
      }
      return OD.__creaPropale;
    }
    function odCreaPropaleSync() { return OD.__creaPropaleVal !== false; }
    odCreaPropale(ctx.supabase);
    const OROPRA_DOUBLONS_URL = 'https://cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@aa457b862a926340283e1b8e2e956cbff6357658/oropra-doublons.js';
    function chargerDoublons() {
      if (window.oropraDoublons) return Promise.resolve();
      if (window.__oropraDoublonsChargement) return window.__oropraDoublonsChargement;
      window.__oropraDoublonsChargement = new Promise((resolve) => {
        const sc = document.createElement('script'); sc.src = OROPRA_DOUBLONS_URL; sc.async = true;
        sc.onload = () => resolve(); sc.onerror = () => { console.warn('[od] doublons introuvable'); resolve(); };
        document.head.appendChild(sc);
      }); return window.__oropraDoublonsChargement;
    }
    chargerDoublons().then(function(){ try { if (window.oropraDoublons && !document.getElementById('od-css-vop')) { var e=document.createElement('style'); e.id='od-css-vop'; e.textContent=window.oropraDoublons.css('vop'); document.head.appendChild(e); } } catch(x){} });
  __anchor.id = 'kanban-root';

  const doc = __anchor.ownerDocument || document;
  try { const old = doc.getElementById('kanban-responsive-css'); if (old) old.remove(); } catch (e) { }
  function getRoot() { return __anchor; }

  function viewerData() { try { let d = wwLib.getFrontWindow().oropraUser; if (Array.isArray(d)) d = d[0]; return d || {}; } catch (e) { return {}; } }
  function getViewerId() { const v = viewerData().ID_User; return v != null ? Number(v) : null; }
  function getViewerRole() { const v = viewerData().ID_Role; return v != null ? Number(v) : null; }
  function getViewerName() { return viewerData().nomComplet || ''; }
  // Rôles qui voient au-delà de leurs propres dossiers. Miroir de la fonction
  // SQL public.role_est_manager() (04/10/2026) : 4 (vendeur) et 10 (opérateur
  // plateau, VROOM chez Team Colin) n'y sont pas. Tout rôle non listé est
  // traité comme un vendeur : fermé par défaut, jamais manager par accident.
  const ROLES_MANAGER = [1, 2, 3, 5, 6, 7, 8, 9];
  function isManager() { const r = getViewerRole(); return r != null && ROLES_MANAGER.includes(r); }
  // Valider, refuser, rouvrir une commande : encadrement commercial seul (07/10/2026).
  // La secrétaire (9) et le marketing (5) voient comme des managers mais ne valident pas.
  // Miroir de role_peut_valider() en base, qui reste l'autorité.
  const ROLES_VALIDEURS = [1, 2, 3, 6, 7, 8];
  // Cartes affichées par colonne avant « Afficher plus » (déclarée ici, en tête,
  // pour éviter toute zone morte temporelle si un rendu part avant la suite).
  const KAN_PAGE = 50;
  function peutValider() { const r = getViewerRole(); return r != null && ROLES_VALIDEURS.includes(r); }
  // La secrétaire commerciale (9) voit tout son site, comme le chef des ventes :
  // la cascade hiérarchique ne lui donnait qu'elle-même (décision d'Antoine,
  // recette Team Colin 07/10/2026).
  function perimMode() { const r = getViewerRole(); if (r == null || !ROLES_MANAGER.includes(r)) return 'self'; if (r === 3 || r === 5 || r === 9) return 'chef'; return 'cascade'; }
  // v54 : roles servis par get_kanban_collaborateurs (liste triee en base, sans soi-meme).
  function estListeCollab() { const r = getViewerRole(); return r === 5 || r === 9; }
  function estMarque() { return getViewerRole() === 5; }
  function fmtPeriodKan() { const f = (s) => { const d = new Date(s + 'T12:00:00'); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }); }; return f(state.period.from) + ' \u2192 ' + f(state.period.to); }
  function vnvoNorm(t) { return (t || '').toUpperCase().replace(/[^A-Z]/g, ''); }
  function vnvoRank(t) { const n = vnvoNorm(t); if (n === 'ADJOINT') return -1; if (n === 'VN') return 0; if (n === 'VO') return 1; if (n === 'VNVO') return 2; return 3; }
  function vnvoLabel(t) { const n = vnvoNorm(t); if (n === 'ADJOINT') return 'Adjoints'; if (n === 'VN') return 'VN'; if (n === 'VO') return 'VO'; if (n === 'VNVO') return 'VN/VO'; return 'Autres'; }
  function siteBus() { try { const w = wwLib.getFrontWindow(); if (w && w.oropraSite) return w.oropraSite; } catch (e) { } return window.oropraSite || null; }

  // ── Navigation : éditeur vs prod ──────────────────────────────────────────
  const VAR_ID_PROPALE = 'aac565e9-ad32-4f81-bf8d-adb611322e62';
  // L'ancienne variable d'onglet (composant Tabs natif) et la variable "client
  // sélectionné" n'existent plus dans le projet : fiche-shell rend ses propres
  // onglets et lit un global / sessionStorage.

  const VAR_VIN_FICHE = 'bcb187ac-e66e-4bfb-bc48-1b7b7dfda0ba';
  const PAGE_PROPALE_UPDATE = 'efb6187d-2330-4392-86ed-bc5ad2489fed';
  const PAGE_FICHE_ID = '259f1951-a2d4-4b90-ac83-0b3febe1d4ec';
  const WF_GET_FICHE = '53250f54-d14c-4622-baf4-0b89064316b6';
  const TAB_PCOM = 5;
  const PDF_EDGE_FN = 'generate-document';
  const TPL_PROPOSITION = 'a8a39792-b795-4a07-92a2-8bd307ec105b';
  const TPL_BON_COMMANDE = 'a440bca0-e10a-4549-a11b-f4ad512b010d';
  const PDF_BUCKET = 'commercial-documents';

  const PATH_FICHE_CLIENT = '/fr/fiche-client';
  const PATH_PROPALE_UPDATE = '/fr/propo-vo-update';
  const PATH_LISTE_VO = '/fr/vo-liste';
  const PAGE_LISTE_VO = '188b0f0b-5e80-4a77-a856-26469b08b614';
  // Éditeur VN (reflet BACS) : ouvert en surcouche, chargé comme oropra-doublons.
  const PROPALE_VN_URL = 'https://cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@d9068ea41e5bf7964b640c6bd789fa6cdf489695/propale-vn.js';
  function chargerPropaleVN() {
    if (window.oropraPropaleVN) return Promise.resolve();
    if (window.__oropraPropaleVNChargement) return window.__oropraPropaleVNChargement;
    window.__oropraPropaleVNChargement = new Promise((resolve, reject) => {
      // ⚠️ 21/09 : l'adresse était FIGÉE sur la v3 (commit d9068ea). Une
      //    version publiée ensuite n'était jamais chargée. On prend celle que
      //    le socle résout pour ce tenant ; l'adresse figée ne sert que de repli.
      const man = window.OD && window.OD.manifest && window.OD.manifest['propale-vn'];
      const url = (man && man.cdn_url) || PROPALE_VN_URL;
      const sc = document.createElement('script'); sc.src = url; sc.async = true;
      sc.onload = () => resolve(); sc.onerror = () => reject(new Error('propale-vn.js introuvable'));
      document.head.appendChild(sc);
    }); return window.__oropraPropaleVNChargement;
  }

  function inEditor() { try { return window.self !== window.top; } catch (e) { return true; } }
  function kanGoTo(pageId, path) {
    if (inEditor()) {
      try { if (pageId) { wwLib.wwApp.goTo(pageId); return; } } catch (e) { }
    }
    try { if (path) { wwLib.goTo(path); return; } } catch (e) { }
    try { if (pageId) { wwLib.wwApp.goTo(pageId); } } catch (e) { }
  }

  // ── Transitions ─────────────────────────────────────────────────────────
  const TRANSITIONS = {
    draft: { propale: 'V', bdc: 'V' },
    propale: { draft: 'V', bdc: 'V' },
    bdc: { draft: 'V', propale: 'V', win: 'M', lose: 'M' },
    win: { bdc: 'M', lose: 'M' },
    lose: { bdc: 'M' }
  };
  // Cartes BACS (21/09) : c'est BACS qui fait avancer la commande. Le vendeur
  // passe une simulation en commande ou abandonne ; l'édition — qui mène en
  // demande d'approbation — se fait dans BACS ; seul le chef transmet /
  // valide ou abandonne une commande en demande d'approbation. Aucun retour
  // en arrière à la main : One Data et BACS divergeraient.
  // 25/09 : le seul deplacement autorise a la main est simulation -> commande.
  // Tout le reste (edition, approbation, transmission, abandon) se fait dans
  // BACS ; One Data reflete. Un glisser-deposer de plus ferait diverger les
  // deux outils.
  // 16/11/2026 (v81) : seule exception, la validation MANUELLE par
  // l'encadrement (bdc -> win, et retour win -> bdc pour une commande validée
  // ainsi), sans aucun effet dans BACS. Voir forcerValidee().
  const TRANSITIONS_BACS = {
    draft: { propale: 'V' },
    propale: {},
    bdc: { win: 'M' },
    win: { bdc: 'M' },
    lose: {}
  };
  function transitionLevel(from, to, bacs) {
    const T = bacs ? TRANSITIONS_BACS : TRANSITIONS;
    return (T[from] && T[from][to]) || null;
  }
  function canMove(from, to, bacs, force) { const lvl = transitionLevel(from, to, bacs); if (!lvl) return false; if (lvl === 'M' && !peutValider()) return false;
    // Retour en demande d'approbation : seulement une commande validée à la main.
    if (bacs && from === 'win' && to === 'bdc' && !force) return false;
    return true; }
  function canMoveCard(c, to) { return !!c && canMove(c.status, to, estBacs(c), !!c.force_validee_le); }
  function estBacs(c) { return KAN_BACS && !!(c && (c.bacs_sf_id || c.id_affaire_bacs)); }
  function canArchive(status) { return status === 'draft' || status === 'propale'; }

  const COLS = KAN_BACS ? [
    // Libellé d'affichage seulement : le statut reste 'draft' en base.
    // Libellés du cycle BACS (21/09). Les codes restent en base.
    { key: 'draft', label: 'Simulations' },
    { key: 'propale', label: 'Commandes' },
    { key: 'bdc', label: "Demande d'approbation" },
    { key: 'win', label: 'Transmis TFR / Validée' },
    { key: 'lose', label: 'Abandonné' }
  ] : [
    // Libellés génériques (tout client non raccordé à BACS).
    { key: 'draft', label: 'Simulations' },
    { key: 'propale', label: 'Propale' },
    { key: 'bdc', label: 'BDC' },
    { key: 'win', label: 'Gagné' },
    { key: 'lose', label: 'Perdu' }
  ];
  const COL_KEYS = COLS.map(c => c.key);

  function esc(s) { if (s == null) return ''; return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function eur(n) { if (n == null || n === '') return '—'; return new Intl.NumberFormat('fr-FR').format(Math.round(Number(n))) + ' €'; }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function ageJours(iso) { if (!iso) return null; const d = new Date(String(iso).replace(' ', 'T')); if (isNaN(d)) return null; return Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000)); }
  function ageBadge(j) { if (j == null) return ''; const cls = j <= 7 ? 'ok' : (j <= 21 ? 'warn' : 'late'); return '<span class="k-age ' + cls + '">' + j + ' j</span>'; }

  const state = window.__kanban || {};
  // Periode reinitialisee au mois en cours a l'arrivee sur la page (13/08/2026),
  // SAUF (v80, 06/11/2026) si le vendeur a choisi une autre plage aujourd'hui :
  // elle est retrouvee au retour (fiche client, simulation…), avec un bandeau
  // « pas le mois en cours » et un bouton pour y revenir.
  function moisCourantKan() { const now = new Date(), first = new Date(now.getFullYear(), now.getMonth(), 1); return { from: ymd(first), to: ymd(now) }; }
  function estMoisCourantKan(p) { const m = moisCourantKan(); return !!p && p.from === m.from && p.to === m.to; }
  function memoPeriodKan() {
    try {
      if (estMoisCourantKan(state.period)) localStorage.removeItem('od.kanban.period');
      else localStorage.setItem('od.kanban.period', JSON.stringify({ from: state.period.from, to: state.period.to, le: ymd(new Date()) }));
    } catch (e) {}
  }
  state.period = moisCourantKan();
  try {
    const mp = JSON.parse(localStorage.getItem('od.kanban.period') || 'null');
    if (mp && mp.le === ymd(new Date()) && /^\d{4}-\d{2}-\d{2}$/.test(mp.from) && /^\d{4}-\d{2}-\d{2}$/.test(mp.to) && mp.from <= mp.to) state.period = { from: mp.from, to: mp.to };
    else localStorage.removeItem('od.kanban.period');
  } catch (e) {}
  if (state.vendeurId === undefined) state.vendeurId = null;
  if (state.busSite === undefined) state.busSite = null;
  if (state.cards === undefined) state.cards = null;
  if (state.loading === undefined) state.loading = false;
  if (state.error === undefined) state.error = null;
  state.fClient = state.fClient || 'tous';
  state.fType = state.fType || 'tous';
  state.fFin = state.fFin || 'tous';
  // v69 : opportunités sans simulation affichées ('oui') ou masquées ('non').
  if (state.fOpp === undefined) {
    state.fOpp = 'oui';
    try { const v = localStorage.getItem('od.kanban.fOpp'); if (v === 'oui' || v === 'non') state.fOpp = v; } catch (e) {}
  }
  state.menuFor = null;
  state.openVersions = null;
  state.selOpen = false;
  if (state.vendeurSearch === undefined) state.vendeurSearch = '';
  if (state.vendeurs === undefined) state.vendeurs = null;
  if (state.versionsData === undefined) state.versionsData = {};
  window.__kanban = state;
  window.__kanVer = 11;

  async function loadData() {
    window.__kanLoadData = loadData;
    state.colLimit = {};
    const _pm = perimMode();
    if (_pm === 'self') {
      if (state.vendeurId == null) state.vendeurId = getViewerId();
      if (state.vendeurId == null) { state.error = 'Utilisateur non identifié'; render(); return; }
    } else if (_pm === 'cascade') {
      if (state.vendeurId == null) { state.cards = []; state.loading = false; state.error = null; render(); return; }
    } else {
      if (state.busSite == null || state.vendeurId == null) { state.cards = []; state.loading = false; state.error = null; render(); return; }
    }
    // Sans site connu, on n'interroge pas : une requete sans filtre renverrait
    // les affaires de TOUS les sites (constate au premier chargement, avant que
    // le selecteur de la topnav ait publie sa valeur).
    if (state.busSite == null) { state.cards = []; state.loading = false; state.error = null; render(); return; }
    if (state.loading) return;
    state.loading = true; state.error = null; render();
    try {
      const supabase = ctx.supabase;
      // p_id_site : le sélecteur de site de la topnav filtre les affaires (null = tous).
      const r = await supabase.rpc('get_kanban_cards', { p_id_user: state.vendeurId, p_date_from: state.period.from, p_date_to: state.period.to, p_id_site: state.busSite != null ? Number(state.busSite) : null });
      if (r.error) throw r.error;
      state.cards = normalizeCards(r.data || []);
      // 13/10/2026 : les cartes s'affichent TOUT DE SUITE ; les pastilles BACS
      // (lecture REST sous RLS, ~300 ms) arrivent ensuite et redessinent.
      state.loading = false; render();
      // Statut BACS et n° de commande : lus à part, sur les seules cartes
      // BACS. `get_kanban_cards` renvoie une table au format figé ; y ajouter
      // une colonne obligerait à la recréer avec ses droits.
      try {
        const ids = state.cards.filter(estBacs).map(c => c.id_propale_bdc);
        if (ids.length) {
          const rb = await supabase.from('PROPALE_BDC')
            .select('id_propale_bdc,statut_bacs,num_commande_constructeur,id_user_creation,force_validee_le,date_creation_bacs,created_at,id_site').in('id_propale_bdc', ids);
          const ix = {}; (rb.data || []).forEach(x => { ix[x.id_propale_bdc] = x; });
          state.cards.forEach(c => { const x = ix[c.id_propale_bdc];
            if (x) { c.statut_bacs = x.statut_bacs; c.num_commande_constructeur = x.num_commande_constructeur; c.force_validee_le = x.force_validee_le || null;
                     c.id_user_creation = x.id_user_creation; if (x.id_site != null) c.id_site_bdc = Number(x.id_site); c.cree = x.date_creation_bacs || (x.created_at ? String(x.created_at).slice(0, 10) : null); } });
          render();

          // VD/VK (21/09) : filtré et coloré comme VN ou VO selon le vendeur.
          // VO pour un vendeur VO ; VN pour un vendeur VN, polyvalent ou sans
          // spécialité — même règle que les objectifs (vn_vo_objectif).
          // v86 (14/12/2026) : chez Lexus, un VD/VK est TOUJOURS un VO, quel que
          // soit le vendeur (même règle que vn_vo_objectif côté base).
          const vdvk = state.cards.filter(c => c.vn_vo === 'VD/VK');
          if (vdvk.length) {
            const uids = Array.from(new Set(vdvk.map(c => c.id_user_creation).filter(v => v != null)));
            const sids = Array.from(new Set(vdvk.map(c => c.id_site_bdc != null ? c.id_site_bdc : c.id_site).filter(v => v != null)));
            const spec = {}, lexus = {};
            if (uids.length) {
              const ru = await supabase.from('USER').select('ID_User,VN_VO').in('ID_User', uids);
              (ru.data || []).forEach(u => { spec[u.ID_User] = String(u.VN_VO || '').toUpperCase(); });
            }
            if (sids.length) {
              const rs = await supabase.from('SITE').select('ID_SITE,RESEAU').in('ID_SITE', sids);
              (rs.data || []).forEach(x => { lexus[x.ID_SITE] = String(x.RESEAU || '').toUpperCase() === 'LEXUS'; });
            }
            vdvk.forEach(c => {
              const sid = c.id_site_bdc != null ? c.id_site_bdc : c.id_site;
              c.vn_vo_effectif = (lexus[sid] || spec[c.id_user_creation] === 'VO') ? 'VO' : 'VN';
            });
          }
        }
      } catch (e) { /* les pastilles sont un confort */ }
    } catch (e) {
      console.warn('[kanban] get_kanban_cards indisponible, fallback mock', e);
      state.cards = MOCK_CARDS();
      state.error = null;
    } finally {
      state.loading = false; render();
    }
  }

  function normalizeCards(rows) {
    return rows.map(c => ({
      id_propale_bdc: Number(c.id_propale_bdc),
      status: c.status,
      id_client: c.id_client != null ? Number(c.id_client) : null,
      client: c.client || '',
      client_type: (c.client_type || '').toLowerCase(),
      vehicule: c.vehicule || '',
      vin: c.vin || '',
      vn_vo: (c.vn_vo || '').toUpperCase(),
      montant: c.montant != null ? Number(c.montant) : null,
      financement: (c.financement || '').toLowerCase(),
      maj: c.maj || c.updated_at || null,
      rpv_cde: c.rpv_cde != null ? Number(c.rpv_cde) : null,
      nb_versions: c.nb_versions != null ? Number(c.nb_versions) : 1,
      veh_uniforme: c.veh_uniforme !== false,
      id_affaire_bacs: c.id_affaire_bacs || null,
      bacs_sf_id: c.bacs_sf_id || null,
      nature: c.nature || null,
      a_commande: c.a_commande === true,
      _moving: false
    }));
  }

  async function loadVendeurs() {
    if (state.vendeurs !== null) return;
    if (estListeCollab()) {
      // v54 : marketing = toute sa marque (p_id_site null) ; secretaire = son site.
      if (!estMarque() && state.busSite == null) { state.vendeurs = []; return; }
      try {
        const r = await ctx.supabase.rpc('get_kanban_collaborateurs', { p_id_site: estMarque() ? null : Number(state.busSite) });
        if (r.error) throw r.error;
        state.vendeurs = (r.data || []).map(v => ({ id_user: Number(v.id_user), nom: v.nom_complet || ('#' + v.id_user), id_site: v.id_site != null ? Number(v.id_site) : null, site: v.nom_site || '', isChef: Number(v.id_role) === 3, vn_vo: (v.vn_vo || '').toUpperCase() }));
      } catch (e) { console.warn('[kanban] get_kanban_collaborateurs', e); state.vendeurs = []; }
      if (state.selOpen) render();
      return;
    }
    if (state.busSite == null) { state.vendeurs = []; return; }
    try {
      const supabase = ctx.supabase;
      const r = await supabase.rpc('get_kanban_vendeurs', { p_viewer_id_user: getViewerId(), p_id_site: state.busSite });
      if (r.error) throw r.error;
      state.vendeurs = (r.data || []).map(v => ({ id_user: Number(v.id_user), nom: v.nom_complet || ('#' + v.id_user), site: v.nom_site || '', affaire: v.affaire || '', reseau: v.reseau || '', vn_vo: (v.vn_vo || '').toUpperCase() }));
      if (isManager()) {
        const selfId = getViewerId();
        if (selfId != null) {
          const me = state.vendeurs.find(v => v.id_user === selfId);
          if (me) me.isChef = true;
          else state.vendeurs.push({ id_user: selfId, nom: getViewerName() || ('#' + selfId), site: '', affaire: '', reseau: '', vn_vo: '', isChef: true });
        }
      }
      state.vendeurs.sort((a, b) => { if (!!a.isChef !== !!b.isChef) return a.isChef ? -1 : 1; return (vnvoRank(a.vn_vo) - vnvoRank(b.vn_vo)) || a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' }); });
    } catch (e) { console.warn('[kanban] get_kanban_vendeurs', e); state.vendeurs = []; }
    if (state.selOpen) render();
  }

  async function applyBusSite(siteId) {
    const id = siteId != null ? Number(siteId) : null;
    if (String(state.busSite) === String(id)) return;
    // Hors mode chef, le sélecteur de site doit AUSSI filtrer les cartes : on
    // mémorise le site et on recharge (sans toucher à la liste des vendeurs).
    if (perimMode() !== 'chef') { state.busSite = id; loadData(); return; }
    if (estMarque()) {
      // v54 : la liste du marketing couvre toute la marque, elle ne se recharge
      // pas. Si la personne choisie n'est pas sur le nouveau site, on prend la
      // premiere de ce site (un chef des ventes d'abord).
      state.busSite = id; state.openVersions = null; state.versionsData = {};
      if (id == null) { state.cards = []; render(); return; }
      await loadVendeurs();
      const liste = Array.isArray(state.vendeurs) ? state.vendeurs : [];
      const cur = liste.find(v => v.id_user === state.vendeurId && v.id_site === id);
      if (!cur) { const p = liste.find(v => v.id_site === id) || null; state.vendeurId = p ? p.id_user : null; state.vendeurName = p ? p.nom : ''; }
      state.cards = null; loadData();
      return;
    }
    state.busSite = id; state.vendeurs = null; state.vendeurId = null; state.vendeurName = '';
    state.vendeurSearch = ''; state.selOpen = false; state.openVersions = null; state.versionsData = {};
    if (id == null) { state.cards = []; render(); return; }
    await loadVendeurs();
    if (state.vendeurId == null && estListeCollab()) {
      // v54 : la secretaire n'a pas d'affaires a elle ; on ouvre sur la premiere personne du site.
      const p = Array.isArray(state.vendeurs) && state.vendeurs.length ? state.vendeurs[0] : null;
      if (p) { state.vendeurId = p.id_user; state.vendeurName = p.nom; }
    }
    if (state.vendeurId == null) {
      const self = getViewerId();
      if (self != null) { state.vendeurId = self; const me = Array.isArray(state.vendeurs) ? state.vendeurs.find(v => v.id_user === self) : null; state.vendeurName = me ? me.nom : getViewerName(); }
      else if (Array.isArray(state.vendeurs) && state.vendeurs.length) { state.vendeurId = state.vendeurs[0].id_user; state.vendeurName = state.vendeurs[0].nom; }
    }
    loadData();
  }

  async function loadVersions(cardId) {
    try {
      const supabase = ctx.supabase;
      const r = await supabase.rpc('get_affaire_versions', { p_id_propale_bdc: Number(cardId) });
      if (r.error) throw r.error;
      state.versionsData[cardId] = (r.data || []).map(v => ({ id: Number(v.id_propale_bdc), status: v.status, montant: v.montant != null ? Number(v.montant) : null, maj: v.maj || null, official: !!v.is_official }));
    } catch (e) { console.warn('[kanban] get_affaire_versions', e); state.versionsData[cardId] = null; }
    if (state.openVersions === Number(cardId)) render();
  }

  function passFilters(c) {
    // v62 : « VN+VO » (affaire mixte) passe sous les deux filtres.
    if (state.fType !== 'tous' && String(c.vn_vo_effectif || c.vn_vo || '').split('+').indexOf(state.fType) < 0) return false;
    if (state.fClient !== 'tous' && c.client_type !== state.fClient) return false;
    if (state.fFin !== 'tous' && c.financement !== state.fFin) return false;
    if (state.fOpp === 'non' && c.nature === 'opportunite') return false;
    return true;
  }
  function visibleCards() { return (state.cards || []).filter(passFilters); }
  function cardsOf(statusKey) { return visibleCards().filter(c => c.status === statusKey); }
  function findCard(id) { return (state.cards || []).find(c => c.id_propale_bdc === Number(id)); }
  function shell(inner) { return '<div class="kan">' + STYLE + inner + '</div>'; }

  function render() {
    const root = getRoot(); if (!root) return;
    if (state.loading || state.cards === null) { root.innerHTML = shell('<div class="kan-load">Chargement du pipe commercial…</div>'); return; }
    if (state.error) { root.innerHTML = shell('<div class="kan-err">Erreur : ' + esc(state.error) + '</div>'); return; }
    root.innerHTML = shell(renderToolbar() + renderHint() + renderBoard());
    if (perimMode() === 'cascade') renderKanPerim();
  }

  function renderHint() {
    const pm = perimMode();
    if (pm === 'self') return '';
    if (pm === 'cascade') { if (state.vendeurId == null) return '<div class="kan-hint">Sélectionnez un collaborateur.</div>'; return ''; }
    if (state.busSite == null) return '<div class="kan-hint">Sélectionnez un site pour afficher les affaires.</div>';
    if (state.vendeurId == null) return '<div class="kan-hint">Aucun vendeur sur ce site.</div>';
    return '';
  }

  function renderToolbar() {
    const chip = (group, val, cur, label) => '<span class="k-chip' + (cur === val ? ' on' : '') + '" data-filter="' + group + ':' + val + '">' + esc(label) + '</span>';
    let h = '<div class="kan-toolbar">';
    const vendName = esc(state.vendeurName || getViewerName() || ('#' + state.vendeurId));
    const pmode = perimMode();
    if (pmode === 'cascade') {
      h += '<div class="k-perim" id="kan-perim"><span class="k-perim-load">Chargement du périmètre…</span></div>';
    } else if (pmode === 'chef') {
      if (state.busSite == null) {
        h += '<div class="k-vend k-vend-nosite"><span class="k-vend-l">Vendeur</span><span class="k-vend-n">Sélectionnez un site</span></div>';
      } else {
        h += '<div class="k-vend-sel"><button class="k-vend k-vend-btn" data-selopen="1"><span class="k-vend-l">Vendeur</span><span class="k-vend-n">' + (state.vendeurName ? esc(state.vendeurName) : 'Choisir…') + ' <span class="k-caret">▾</span></span></button>' + (state.selOpen ? renderVendeurPanel() : '') + '</div>';
      }
    } else {
      h += '<div class="k-vend"><span class="k-vend-l">Vendeur</span><span class="k-vend-n">' + vendName + '</span></div>';
    }
    h += '<div class="k-dates"><button type="button" class="k-range' + (estMoisCourantKan(state.period) ? '' : ' k-range-autre') + '" data-krange="1">\ud83d\udcc5 <span class="k-range-t">' + esc(fmtPeriodKan()) + '</span> <span class="k-caret">▾</span></button>'
      + (estMoisCourantKan(state.period) ? '' : '<span class="k-autre">Ce n\'est pas le mois en cours <button type="button" class="k-mois" data-kmois="1">Revenir au mois en cours</button></span>') + '</div>';
    h += '<div class="k-filters"><div class="k-fgroup">' + chip('type', 'tous', state.fType, 'Tous') + chip('type', 'VN', state.fType, 'VN') + chip('type', 'VO', state.fType, 'VO') + '</div>';
    h += '<div class="k-fgroup">' + chip('client', 'tous', state.fClient, 'Tous clients') + chip('client', 'particulier', state.fClient, 'Particuliers') + chip('client', 'societe', state.fClient, 'Sociétés') + '</div>';
    h += '<div class="k-fgroup">' + chip('fin', 'tous', state.fFin, 'Tous') + chip('fin', 'financement', state.fFin, 'Financement') + chip('fin', 'comptant', state.fFin, 'Comptant') + '</div>';
    // v69 : seulement s'il y a des opportunités vides dans la période.
    const nOpp = (state.cards || []).filter(c => c.nature === 'opportunite').length;
    if (nOpp) h += '<div class="k-fgroup" title="Opportunités BACS sans simulation ni commande">' + chip('opp', 'oui', state.fOpp, 'Opportunités vides (' + nOpp + ')') + chip('opp', 'non', state.fOpp, 'Masquées') + '</div>';
    h += '</div></div>';
    return h;
  }

  function renderVendeurPanel() {
    let h = '<div class="k-vpanel"><input type="text" class="k-vsearch" placeholder="' + (estMarque() ? 'Rechercher un nom ou un site…' : 'Rechercher un vendeur…') + '" value="' + esc(state.vendeurSearch) + '" oninput="window.__kanVendSearch(this.value)">';
    if (state.vendeurs === null) { h += '<div class="k-vempty">Chargement…</div></div>'; return h; }
    const q = (state.vendeurSearch || '').toLowerCase().trim();
    const list = state.vendeurs.filter(v => !q || v.nom.toLowerCase().includes(q) || (estMarque() && String(v.site || '').toLowerCase().includes(q)));
    if (!list.length) { h += '<div class="k-vempty">Aucun vendeur sur ce site.</div></div>'; return h; }
    let lastType = null;
    list.forEach(v => {
      const t0 = v.isChef ? 'Chef des ventes' : vnvoLabel(v.vn_vo);
      const t = estMarque() ? (v.site + ' · ' + t0) : t0;
      if (t !== lastType) { h += '<div class="k-vgroup">' + esc(t) + '</div>'; lastType = t; }
      h += '<button class="k-vitem' + (v.id_user === state.vendeurId ? ' on' : '') + '" data-vend="' + v.id_user + '" data-vname="' + esc(v.nom) + '"' + (v.id_site != null ? ' data-vsite="' + v.id_site + '"' : '') + '>' + esc(v.nom) + '</button>';
    });
    return h + '</div>';
  }

  // ============================================================================
  //  AJOUT : date range picker (1 calendrier, 2 clics) + cascade périmètre directeur
  // ============================================================================
  function closeRangePickerKan() {
    const e = doc.getElementById('kan-dp'); if (e) e.remove();
    if (window.__kanDpOutside) { doc.removeEventListener('mousedown', window.__kanDpOutside, true); window.__kanDpOutside = null; }
  }
  function applyPeriodKan(from, to) {
    closeRangePickerKan();
    if (!from || !to) return;
    if (from === state.period.from && to === state.period.to) return;
    state.period.from = from; state.period.to = to;
    memoPeriodKan();
    state.cards = null; state.versionsData = {}; state.openVersions = null;
    loadData();
  }
  function openRangePickerKan(anchor) {
    closeRangePickerKan();
    const pk = { month: null, start: null, end: null, hover: null };
    const m0 = new Date(state.period.from + 'T12:00:00');
    pk.month = new Date(m0.getFullYear(), m0.getMonth(), 1);
    const pop = doc.createElement('div'); pop.id = 'kan-dp';
    const rct = anchor.getBoundingClientRect();
    pop.style.cssText = 'position:fixed;z-index:9999;top:' + (rct.bottom + 6) + 'px;left:' + Math.max(8, rct.left) + 'px';
    injectDpStyleKan(); doc.body.appendChild(pop);
    function calHtml() {
      const y = pk.month.getFullYear(), m = pk.month.getMonth();
      const first = new Date(y, m, 1); const startIdx = (first.getDay() + 6) % 7; const nbDays = new Date(y, m + 1, 0).getDate();
      const today = ymd(new Date()); const selA = pk.start, selB = pk.end || pk.hover;
      const lo = selA && selB ? (selA < selB ? selA : selB) : null; const hi = selA && selB ? (selA < selB ? selB : selA) : null;
      let h = '<div class="kan-dp-box">';
      h += '<div class="kan-dp-head"><button type="button" data-nav="-1">\u2039</button><span>' + esc(first.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })) + '</span><button type="button" data-nav="1">\u203a</button></div>';
      h += '<div class="kan-dp-grid">';
      for (const d of ['L', 'M', 'M', 'J', 'V', 'S', 'D']) h += '<span class="kan-dp-dow">' + d + '</span>';
      for (let i = 0; i < startIdx; i++) h += '<span></span>';
      for (let d = 1; d <= nbDays; d++) {
        const ds = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        let cls = 'kan-dp-day';
        if (ds === today) cls += ' today'; if (pk.start === ds || pk.end === ds) cls += ' sel'; else if (lo && hi && ds > lo && ds < hi) cls += ' inr';
        h += '<span class="' + cls + '" data-d="' + ds + '">' + d + '</span>';
      }
      h += '</div><div class="kan-dp-foot">' + (pk.start ? 'Cliquez la date de fin' : 'Cliquez la date de d\u00e9but') + '</div></div>';
      return h;
    }
    function wire() {
      pop.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); pk.month = new Date(pk.month.getFullYear(), pk.month.getMonth() + Number(b.getAttribute('data-nav')), 1); paint(); }));
      pop.querySelectorAll('.kan-dp-day').forEach(c => {
        c.addEventListener('click', () => { const ds = c.getAttribute('data-d'); if (!pk.start || pk.end) { pk.start = ds; pk.end = null; pk.hover = null; paint(); return; } pk.end = ds; let a = pk.start, b = pk.end; if (b < a) { const t = a; a = b; b = t; } applyPeriodKan(a, b); });
        c.addEventListener('mouseenter', () => { if (pk.start && !pk.end && pk.hover !== c.getAttribute('data-d')) { pk.hover = c.getAttribute('data-d'); paint(); } });
      });
    }
    function paint() { pop.innerHTML = calHtml(); wire(); }
    paint();
    window.__kanDpOutside = (e) => { if (!pop.contains(e.target) && e.target !== anchor && !anchor.contains(e.target)) closeRangePickerKan(); };
    setTimeout(() => doc.addEventListener('mousedown', window.__kanDpOutside, true), 0);
  }
  function injectDpStyleKan() {
    if (doc.getElementById('kan-dp-style')) return;
    const st = doc.createElement('style'); st.id = 'kan-dp-style';
    st.textContent = '#kan-dp .kan-dp-box{background:#fff;border:1.5px solid #e8eef7;border-radius:12px;box-shadow:0 8px 30px rgba(42,94,169,.18);padding:13px;width:262px;font-family:"Nunito Sans",system-ui,sans-serif}'
      + '#kan-dp .kan-dp-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}'
      + '#kan-dp .kan-dp-head span{font-size:12px;font-weight:700;color:#2a5ea9;text-transform:capitalize}'
      + '#kan-dp .kan-dp-head button{width:26px;height:26px;border:1.5px solid #e8eef7;background:#fff;border-radius:8px;cursor:pointer;color:#2a5ea9;font-size:13px;line-height:1;padding:0}'
      + '#kan-dp .kan-dp-head button:hover{background:#f5f8fc}'
      + '#kan-dp .kan-dp-grid{display:grid;grid-template-columns:repeat(7,33px);gap:2px}'
      + '#kan-dp .kan-dp-dow{font-size:9px;color:#acc5e4;text-align:center;font-weight:800;padding-bottom:3px}'
      + '#kan-dp .kan-dp-day{height:29px;line-height:29px;text-align:center;font-size:11px;color:#2c2c2a;border-radius:7px;cursor:pointer}'
      + '#kan-dp .kan-dp-day:hover{background:#eef4fc}'
      + '#kan-dp .kan-dp-day.today{box-shadow:inset 0 0 0 1.5px #acc5e4}'
      + '#kan-dp .kan-dp-day.sel{background:#2a5ea9;color:#fff;font-weight:800}'
      + '#kan-dp .kan-dp-day.inr{background:#eef4fc}'
      + '#kan-dp .kan-dp-foot{margin-top:8px;text-align:center;font-size:10px;color:#9bb3d1;font-style:italic}';
    doc.head.appendChild(st);
  }

  // ── Cascade périmètre directeur (rôles 1/2/6/7/8) : Réseau→Affaire→Site→Vendeur
  function kanPerimRows() { return window.__kanPerim || null; }
  function kanSetPerim(v) { window.__kanPerim = v; }
  let kanPerimLoading = false;
  async function loadKanPerim() {
    if (kanPerimRows() || kanPerimLoading) return;
    kanPerimLoading = true;
    try {
      const supabase = ctx.supabase;
      const r = await supabase.rpc('get_agenda_perimeter', { p_viewer_id_user: getViewerId() });
      if (r.error) throw r.error;
      const rows = (r.data || []).map(x => ({
        id_user: x.id_user != null ? Number(x.id_user) : null,
        nom: x.nom_complet || ('Vendeur ' + x.id_user),
        id_site: x.id_site != null ? Number(x.id_site) : null,
        nom_site: x.nom_site || ('Site ' + x.id_site),
        reseau: x.reseau || '(Sans réseau)',
        affaire: x.affaire || '(Sans affaire)',
        id_affaire: x.id_affaire != null ? Number(x.id_affaire) : null,
        id_role: x.id_role != null ? Number(x.id_role) : null,
        vn_vo: (x.vn_vo || '').toUpperCase()
      }));
      kanSetPerim(rows);
    } catch (e) { console.error('[kanban] get_agenda_perimeter', e); kanSetPerim([]); }
    finally {
      kanPerimLoading = false;
      const had = state.vendeurId != null;
      renderKanPerim();
      if (state.vendeurId != null && !had) { state.cards = null; loadData(); }
    }
  }
  function kanPerimSel() {
    if (!window.__kanPerimSel) window.__kanPerimSel = { reseau: null, affKey: null, idSite: null, init: false };
    return window.__kanPerimSel;
  }
  function kanAffKey(r) { return r.reseau + '~~' + r.id_affaire; }
  function kanUniq(arr, keyFn, labelFn) {
    const m = {}; for (const x of arr) { const k = keyFn(x); if (k == null) continue; if (!(k in m)) m[k] = { key: k, label: labelFn(x) }; }
    return Object.values(m).sort((a, b) => String(a.label).localeCompare(String(b.label), 'fr'));
  }
  function resolveKanCascade(rows) {
    const sel = kanPerimSel();
    if (!sel.init) {
      let self = rows.find(r => String(r.id_user) === String(getViewerId()));
      if (!self) self = rows[0];
      if (self) { sel.reseau = self.reseau; sel.affKey = kanAffKey(self); sel.idSite = self.id_site; }
      sel.init = true;
    }
    const reseaux = kanUniq(rows, r => r.reseau, r => r.reseau);
    if (!reseaux.some(o => o.key === sel.reseau)) sel.reseau = reseaux.length ? reseaux[0].key : null;
    const afRows = rows.filter(r => r.reseau === sel.reseau);
    const affaires = kanUniq(afRows, kanAffKey, r => r.affaire);
    if (!affaires.some(o => o.key === sel.affKey)) sel.affKey = affaires.length ? affaires[0].key : null;
    const stRows = afRows.filter(r => kanAffKey(r) === sel.affKey);
    const sites = kanUniq(stRows, r => String(r.id_site), r => r.nom_site);
    if (!sites.some(o => String(o.key) === String(sel.idSite))) sel.idSite = sites.length ? Number(sites[0].key) : null;
    const veRows = stRows.filter(r => String(r.id_site) === String(sel.idSite));
    const seen = {}, vendeurs = [];
    for (const v of veRows) { const k = String(v.id_user); if (seen[k]) continue; seen[k] = 1; vendeurs.push(v); }
    return { reseaux, affaires, sites, vendeurs, sel };
  }
  function kanCollabCat(r) {
    const role = Number(r.id_role);
    if (role === 4) { const s = String(r.vn_vo || '').toUpperCase(), vn = s.includes('VN'), vo = s.includes('VO'); if (vn && vo) return { key: 'v3', label: 'Vendeurs VN/VO', order: 90 }; if (vn) return { key: 'v1', label: 'Vendeurs VN', order: 88 }; if (vo) return { key: 'v2', label: 'Vendeurs VO', order: 89 }; return { key: 'v0', label: 'Vendeurs', order: 91 }; }
    const M = { 8: ['Directeurs groupe', 10], 7: ['Directeurs marque', 20], 6: ['Directeurs plaque', 30], 2: ['Directeurs', 40], 1: ['Admins', 60], 3: ['Chefs des ventes', 70] };
    const m = M[role] || ['Autres', 99]; return { key: 'r' + role, label: m[0], order: m[1] };
  }
  function renderKanPerim() {
    const host = doc.getElementById('kan-perim'); if (!host) return;
    const rows = kanPerimRows();
    if (rows === null) { loadKanPerim(); host.innerHTML = '<span class="k-perim-load">Chargement du périmètre…</span>'; return; }
    if (!rows.length) { host.innerHTML = ''; return; }
    const r = resolveKanCascade(rows);
    if (state.vendeurId == null || !r.vendeurs.some(v => String(v.id_user) === String(state.vendeurId))) {
      const v0 = r.vendeurs[0] || null;
      if (v0) { state.vendeurId = Number(v0.id_user); state.vendeurName = v0.nom; }
    }
    const lvl = (id, label, opts, val, show) => { if (!show) return ''; return '<label class="k-perim-lvl"><span class="k-perim-lbl">' + esc(label) + '</span><select class="k-perim-sel" id="' + id + '">' + opts.map(o => '<option value="' + esc(o.key) + '"' + (String(o.key) === String(val) ? ' selected' : '') + '>' + esc(o.label) + '</option>').join('') + '</select></label>'; };
    const cats = {};
    for (const v of r.vendeurs) { const c = kanCollabCat(v); (cats[c.key] = cats[c.key] || { label: c.label, order: c.order, items: [] }).items.push(v); }
    const grps = Object.values(cats).sort((a, b) => a.order - b.order);
    grps.forEach(g => g.items.sort((a, b) => String(a.nom).localeCompare(String(b.nom), 'fr')));
    const vendOpts = grps.map(g => '<optgroup label="' + esc(g.label) + '">' + g.items.map(v => '<option value="' + esc(v.id_user) + '"' + (String(v.id_user) === String(state.vendeurId) ? ' selected' : '') + '>' + esc(v.nom) + '</option>').join('') + '</optgroup>').join('');
    host.innerHTML = '<div class="k-perim-row">'
      + lvl('kan-c-reseau', 'Réseau', r.reseaux, r.sel.reseau, r.reseaux.length > 1)
      + lvl('kan-c-affaire', 'Affaire', r.affaires, r.sel.affKey, r.affaires.length > 1)
      + lvl('kan-c-site', 'Site', r.sites, r.sel.idSite, r.sites.length > 1)
      + '<label class="k-perim-lvl"><span class="k-perim-lbl">Vendeur</span><select class="k-perim-sel" id="kan-c-vend">' + vendOpts + '</select></label>'
      + '</div>';
    wireKanCascade(host);
  }
  function kanCascadeChanged() { state.vendeurId = null; state.vendeurName = ''; state.cards = null; state.versionsData = {}; state.openVersions = null; renderKanPerim(); loadData(); }
  function wireKanCascade(host) {
    const g = (id) => host.querySelector('#' + id);
    const sel = kanPerimSel();
    const re = g('kan-c-reseau'); if (re) re.addEventListener('change', () => { sel.reseau = re.value; sel.affKey = null; sel.idSite = null; kanCascadeChanged(); });
    const af = g('kan-c-affaire'); if (af) af.addEventListener('change', () => { sel.affKey = af.value; sel.idSite = null; kanCascadeChanged(); });
    const si = g('kan-c-site'); if (si) si.addEventListener('change', () => { sel.idSite = Number(si.value); kanCascadeChanged(); });
    const ve = g('kan-c-vend'); if (ve) ve.addEventListener('change', () => {
      const opt = ve.options[ve.selectedIndex];
      state.vendeurId = Number(ve.value); state.vendeurName = opt ? opt.textContent : '';
      state.cards = null; state.versionsData = {}; state.openVersions = null;
      loadData();
    });
  }

  function conversion(idx) {
    if (idx === 0) return null;
    const prev = cardsOf(COL_KEYS[idx - 1]).length, cur = cardsOf(COL_KEYS[idx]).length;
    if (prev + cur === 0) return null;
    return Math.round(100 * cur / (prev + cur));
  }

  function renderBoard() {
    let h = '<div class="kan-board">';
    COLS.forEach((col, idx) => {
      const list = cardsOf(col.key);
      const total = list.reduce((s, c) => s + (c.montant || 0), 0);
      const conv = conversion(idx);
      // Compteur : une carte regroupe les documents d'une meme affaire. On
      // affiche donc le nombre d'AFFAIRES (= cartes = opportunites) et, entre
      // parentheses, le nombre de DOCUMENTS reels (simulations ou commandes).
      const nbAffaires = list.length;
      const nbDocs = list.reduce((s, c) => s + (c.nature === 'opportunite' ? 0 : Math.max(1, Number(c.nb_versions || 1))), 0);
      const compteur = (nbDocs > nbAffaires)
        ? nbAffaires + '<span class="kc-n-docs">/' + nbDocs + '</span>'
        : String(nbAffaires);
      h += '<div class="kan-col" data-col="' + col.key + '">';
      h += '<div class="kc-head kc-' + col.key + '"><div class="kc-title"><span class="kc-dot"></span>' + esc(col.label) + '<span class="kc-n" title="' + nbAffaires + ' affaire(s), ' + nbDocs + ' document(s)">' + compteur + '</span></div><div class="kc-sum">' + eur(total) + (conv != null ? '<span class="kc-conv">' + conv + '% ↗</span>' : '') + '</div></div>';
      h += '<div class="kc-body">';
      if (!list.length) h += '<div class="kc-empty">—</div>';
      // Pagination (07/10/2026) : une plage de dates large peut ramener des
      // centaines de documents. On n'affiche que les KAN_PAGE premiers par
      // colonne ; les compteurs et montants de l'en-tête restent ceux de TOUTE
      // la colonne.
      const lim = (state.colLimit && state.colLimit[col.key]) || KAN_PAGE;
      list.slice(0, lim).forEach(c => { h += renderCard(c); });
      if (list.length > lim) {
        const reste = list.length - lim;
        h += '<button type="button" class="kc-more" data-kmore="' + col.key + '">Afficher ' + Math.min(KAN_PAGE, reste) + ' de plus <span class="kc-more-n">(' + reste + ' restante' + (reste > 1 ? 's' : '') + ')</span></button>';
      }
      h += '</div></div>';
    });
    return h + '</div>';
  }

  // Pastille du statut BACS : deux états partagent la colonne « Demande
  // d'approbation » (édition par le vendeur, puis approbation lancée), et le
  // chef doit voir ce qui lui revient.
  const PASTILLES_BACS = {
    'Printed':           ['Éditée', '#8a5a00', '#fdf2dd'],
    'Awaiting Approval': ['Approbation lancée', '#1f4a87', '#eaf0f9'],
    'Refused':           ['Refusée', '#a32d2d', '#fcebeb'],
    'Transmitted to TFR':['Transmise à TFR', '#1d6e5f', '#e1f5ee'],
    'Validated':         ['Validée', '#1d6e5f', '#e1f5ee'],
    'Delivered':         ['Livrée', '#1d6e5f', '#e1f5ee'],
    'Closed':            ['Clôturée', '#5a6b86', '#eef2f8']
  };
  function pastilleBacs(c) {
    const p = KAN_BACS ? (c.force_validee_le && c.status === 'win'
      ? ['Validée dans One Data', '#1d6e5f', '#e1f5ee'] : PASTILLES_BACS[c.statut_bacs]) : null;
    let h = '';
    if (p) h += '<span style="display:inline-block;font-size:10.5px;font-weight:800;border-radius:999px;padding:2px 9px;'
      + 'margin:0 6px 6px 0;color:' + p[1] + ';background:' + p[2] + '">' + esc(p[0]) + '</span>';
    if (c.vn_vo === 'VD/VK') h += '<span style="display:inline-block;font-size:10.5px;font-weight:800;border-radius:999px;'
      + 'padding:2px 9px;margin:0 6px 6px 0;color:#5b21b6;background:#ede9fe">VD/VK</span>';
    if (c.num_commande_constructeur) h += '<span style="display:inline-block;font-size:10.5px;color:#888780;margin-bottom:6px">'
      + 'Cde ' + esc(c.num_commande_constructeur) + '</span>';
    return h ? '<div>' + h + '</div>' : '';
  }

  // ⚠️ La carte porte `data-kbacs`, JAMAIS `data-bacs` : ce nom appartient au
  //    bouton « B », dont le gestionnaire cherche l'élément `[data-bacs]` le
  //    plus proche du clic. Sur la carte entière (v41 à v43), il captait TOUT
  //    clic — loupe, fiche client, véhicule — et ouvrait BACS à l'adresse
  //    /quote/1 (relevé le 21/09).
  // v68 : opportunité BACS sans simulation ni commande. Rien à consulter ni à
  // déplacer : elle dit seulement qu'une affaire est ouverte pour ce client.
  function renderCardOpportunite(c) {
    const j = ageJours(c.maj);
    let h = '<div class="kc-card vt-na kc-opp" draggable="false" data-card="' + c.id_propale_bdc + '" data-from="' + c.status + '" data-kbacs="1">';
    const cliName = esc(c.client || ('Client #' + (c.id_client || '?')));
    h += '<div class="kc-cli">' + (c.id_client != null ? '<button type="button" class="kc-cli-link" data-fiche="' + c.id_client + '" title="Ouvrir la fiche client — Propositions commerciales">' + cliName + '</button>' : '<span>' + cliName + '</span>') + (c.client_type ? '<span class="kc-ctype">' + (c.client_type === 'societe' ? 'Société' : 'Particulier') + '</span>' : '') + '</div>';
    h += '<div class="kc-veh" style="color:#7a8aa3;font-style:italic"><span class="kc-vdot"></span>Opportunité · aucune simulation</div>';
    h += '<div class="kc-row"><span class="kc-eur" style="color:#9fb0c4">—</span>' + ageBadge(j) + '</div>';
    h += '<div class="kc-actions">';
    const cible = c.bacs_sf_id || c.id_affaire_bacs;
    if (KAN_BACS && cible) h += '<button class="kc-ic kc-bacs" data-bacs="' + esc(cible) + '" title="Ouvrir l\'opportunité dans BACS">B</button>';
    h += '</div>';
    return h + '</div>';
  }

  function renderCard(c) {
    if (c.nature === 'opportunite') return renderCardOpportunite(c);
    const vnvo = c.vn_vo_effectif || c.vn_vo;   // VD/VK : l'univers du vendeur
    const vt = vnvo === 'VN' ? 'vn' : (vnvo === 'VO' ? 'vo' : 'na');
    // Plusieurs documents de meme nature dans l'affaire : on affiche leur nombre
    // et on ouvre la liste au clic, plutot qu'un contenu arbitraire.
    // Ce qui distingue les deux presentations n'est PAS le neuf et l'occasion,
    // mais l'ORIGINE du document. Un VO propose dans BACS suit exactement la
    // chaine d'un VN — opportunite, simulations, commande — et doit donc
    // s'afficher comme lui : liste des propositions, photo, montant. Le chemin
    // historique (versions depliables, « definir comme propale ») appartient
    // aux propales VO saisies dans One Data, ou le vendeur pilote lui-meme le
    // statut. Brancher sur vn_vo faisait tomber les VO de BACS du mauvais cote.
    const deBacs = !!(c.bacs_sf_id || c.id_affaire_bacs);
    const vnMulti = (deBacs && c.nb_versions > 1 &&
                     (c.nature === 'simulation' || c.nature === 'commande'));
    const motMulti = (c.nature === 'commande') ? 'commandes' : 'propositions';
    const j = ageJours(c.maj);
    const isPdf = (c.status === 'propale' || c.status === 'bdc' || c.status === 'win');
    const pdfType = (c.status === 'propale') ? 'propale' : 'bdc';
    const lecture = estMarque();   // v55 : marketing en consultation
    let h = '<div class="kc-card vt-' + vt + (c._moving ? ' moving' : '') + '" draggable="' + (lecture ? 'false' : 'true') + '" data-card="' + c.id_propale_bdc + '" data-from="' + c.status + '" data-kbacs="' + (deBacs ? '1' : '') + '" data-kforce="' + (c.force_validee_le ? '1' : '') + '">';
    // 09/12/2026 : date de création de la commande, en tout petit en haut à droite
    // (une commande en demande d'approbation reste affichée quelle que soit la période).
    if (c.nature === 'commande' && c.cree) {
      const pc = String(c.cree).slice(0, 10).split('-');
      if (pc.length === 3) h += '<span class="kc-cree" title="Commande créée le ' + pc[2] + '/' + pc[1] + '/' + pc[0] + '">' + pc[2] + '/' + pc[1] + (pc[0] !== String(new Date().getFullYear()) ? '/' + pc[0].slice(2) : '') + '</span>';
    }
    h += pastilleBacs(c);
    if (c._moving) h += '<div class="kc-spin"><span class="kc-spinner"></span></div>';

    // Client
    const cliName = esc(c.client || ('Client #' + (c.id_client || '?')));
    h += '<div class="kc-cli">' + (c.id_client != null ? '<button type="button" class="kc-cli-link" data-fiche="' + c.id_client + '" title="Ouvrir la fiche client — Propositions commerciales">' + cliName + '</button>' : '<span>' + cliName + '</span>') + (c.client_type ? '<span class="kc-ctype">' + (c.client_type === 'societe' ? 'Société' : 'Particulier') + '</span>' : '') + '</div>';

    // Vignette du vehicule, sur les cartes UNITAIRES seulement : une carte
    // plurale renvoie a sa liste, ou chaque version porte deja la sienne, et y
    // montrer celle d'une version au hasard serait trompeur.
    if (!vnMulti && c.photo) {
      h += '<div class="kc-photo"><img src="' + esc(c.photo) + '" alt="" loading="lazy" '
        + 'onerror="this.parentNode.style.display=\'none\'">'
        + (c.couleur ? '<span class="kc-photo-c">' + esc(c.couleur) + '</span>' : '')
        + '</div>';
    }

    // Véhicule — cliquable si VO (ouvre la fiche VO)
    if (c.vn_vo === 'VO' && c.vin) {
      h += '<div class="kc-veh"><span class="kc-vdot"></span><button type="button" class="kc-veh-link" data-vin="' + esc(c.vin) + '" title="Ouvrir la fiche VO">' + esc(c.vehicule || c.vin || '—') + '</button> <span class="kc-vt">VO</span></div>';
    } else {
      // v62 : 2 simulations ou plus sur des marques / modèles différents -> pas
      // de marque ni de modèle (ce serait ceux d'une simulation au hasard).
      const libVt = c.vn_vo === 'VN+VO' ? 'VN \u00b7 VO' : c.vn_vo;
      if (vnMulti && c.veh_uniforme === false) {
        if (libVt) h += '<div class="kc-veh"><span class="kc-vt" style="margin-left:0">' + esc(libVt) + '</span></div>';
      } else {
        h += '<div class="kc-veh"><span class="kc-vdot"></span>' + esc(c.vehicule || c.vin || '—') + (libVt ? ' <span class="kc-vt">' + esc(libVt) + '</span>' : '') + '</div>';
      }
    }

    // Commandes : la somme a un sens (ventes reelles) et s'affiche a cote du
    // nombre. Simulations : ce sont des alternatives, aucun total n'est affiche.
    // Carte PLURALE : bandeau explicite et cliquable. Carte UNIQUE : le montant.
    if (vnMulti) {
      h += '<div class="kc-row" style="align-items:center">'
        + '<button type="button" data-vnchoose="' + c.id_propale_bdc + '" class="kc-plural">'
        + '<span class="kc-plural-n">' + c.nb_versions + '</span>'
        + '<span class="kc-plural-t">' + motMulti + '</span>'
        + '<span class="kc-plural-go">\u203a</span></button>' + ageBadge(j) + '</div>';
      if (c.nature === 'commande' && c.montant != null) {
        h += '<div class="kc-row" style="margin-top:6px"><span class="kc-eur">' + eur(c.montant) + '</span>'
          + '<span style="font-size:11px;color:#9c9a93;margin-left:7px">total</span></div>';
      }
    } else {
      h += '<div class="kc-row"><span class="kc-eur">' + eur(c.montant) + '</span>' + ageBadge(j) + '</div>';
    }

    if (c.nb_versions > 1 && !vnMulti && !deBacs) {
      const open = state.openVersions === c.id_propale_bdc;
      h += '<button class="kc-vers" data-versions="' + c.id_propale_bdc + '">' + c.nb_versions + ' versions ' + (open ? '▾' : '▸') + '</button>';
      if (open) h += renderVersionList(c);
    }

    h += '<div class="kc-actions">';
    // 25/09 : plus de bouton PDF sur les cartes — le document de reference est
    // celui de BACS, qu'on ouvre par le bouton « B ».
    // La consultation vaut aussi pour une COMMANDE : c'est le document qu'on a
    // le plus de raisons de relire. En VN elle reste une lecture — le
    // configurateur est chez le constructeur, One Data reflete.
    // 25/09 : la loupe est disponible sur TOUTES les colonnes — une commande
    // transmise ou abandonnee se consulte autant qu'une simulation. Sur une
    // carte plurale, c'est la liste des versions qui donne acces a chacune.
    if (!vnMulti) {
      if (deBacs) {
        h += '<button class="kc-ic" data-modif="' + c.id_propale_bdc + '" title="Consulter">' + ICON_SEARCH_VN + '</button>';
      } else if (!lecture && (c.status === 'propale' || c.status === 'draft')) {
        h += '<button class="kc-ic" data-modif="' + c.id_propale_bdc + '" title="Modifier">' + ICON_EDIT + '</button>';
      } else {
        h += '<button class="kc-ic" data-modif="' + c.id_propale_bdc + '" title="Consulter">' + ICON_SEARCH_VN + '</button>';
      }
    }
    // Une affaire qui porte deja une commande ne peut pas etre abandonnee dans
    // BACS : on retire la corbeille de la carte plutot que d'exposer un geste
    // voue a l'echec. Les corbeilles de chaque simulation restent, elles,
    // disponibles dans le detail.
    const abandonPossible = !(c.nature === 'simulation' && c.a_commande);
    // Carte de COMMANDE unitaire : la corbeille abandonne la commande, pas
    // l'affaire — BACS refuse d'abandonner une affaire qui en porte une, et
    // l'affaire doit rester ouverte. Sur une carte plurale, ce sont les croix
    // de la liste qui tranchent, une commande a la fois.
    const cmdUnitaire = (c.nature === 'commande' && !!c.bacs_sf_id
                         && /^801/.test(String(c.bacs_sf_id)) && Number(c.nb_versions || 1) <= 1);
    // 25/09 : la corbeille n'existe QUE dans les colonnes Simulations et
    // Commandes. Au-dela (approbation lancee, transmise, abandonnee), c'est
    // BACS qui tranche.
    const colonneAvecCorbeille = (c.status === 'draft' || c.status === 'propale');
    if (!lecture && colonneAvecCorbeille && ((canArchive(c.status) && abandonPossible) || cmdUnitaire))
      h += '<button class="kc-ic" data-archive="' + c.id_propale_bdc + '" title="'
         + (cmdUnitaire ? 'Abandonner la commande' : 'Archiver') + '">' + ICON_TRASH + '</button>';
    // Renvoi vers BACS : l'affaire si la carte est plurale (plusieurs documents),
    // le document lui-meme si elle est unitaire.
    if (KAN_BACS && (c.id_affaire_bacs || c.bacs_sf_id)) {
      const cible = vnMulti ? c.id_affaire_bacs : (c.bacs_sf_id || c.id_affaire_bacs);
      if (cible) h += '<button class="kc-ic kc-bacs" data-bacs="' + esc(cible) + '" title="Ouvrir dans BACS">B</button>';
    }
    if (!lecture) h += '<button class="kc-ic kc-move" data-menu="' + c.id_propale_bdc + '" title="Déplacer">' + ICON_MOVE + '</button>';
    h += '</div>';
    if (state.menuFor === c.id_propale_bdc) h += renderMoveMenu(c);
    return h + '</div>';
  }

  function renderMoveMenu(c) {
    const targets = COL_KEYS.filter(k => k !== c.status && canMoveCard(c, k));
    let h = '<div class="kc-menu">';
    if (!targets.length) h += '<div class="kc-menu-empty">Aucun déplacement possible</div>';
    targets.forEach(k => { const col = COLS.find(x => x.key === k); h += '<button class="kc-menu-b" data-go="' + c.id_propale_bdc + ':' + k + '">→ ' + esc(col.label) + '</button>'; });
    return h + '</div>';
  }

  function renderVersionList(c) {
    const vs = state.versionsData[c.id_propale_bdc];
    if (vs === undefined) return '<div class="kc-vlist"><div class="kc-vload">Chargement…</div></div>';
    if (vs === null) return '<div class="kc-vlist"><div class="kc-vload">Versions indisponibles.</div></div>';
    const swappable = (c.status === 'draft' || c.status === 'propale');
    const lbl = s => ({ draft: 'brouillon', propale: 'propale', bdc: 'BDC', win: 'gagné', lose: 'perdu' })[s] || s;
    let h = '<div class="kc-vlist">';
    vs.forEach(v => {
      const isOfficial = v.status !== 'draft';
      h += '<div class="kc-vrow' + (isOfficial ? ' off' : '') + '"><div class="kc-vinfo"><span class="kc-vst kc-vst-' + v.status + '">' + lbl(v.status) + '</span><span class="kc-vmt">' + eur(v.montant) + '</span></div>';
      if (swappable && v.status === 'draft') h += '<button class="kc-vset" data-setprop="' + v.id + '">Définir comme propale</button>';
      else if (isOfficial) h += '<span class="kc-vactive">active</span>';
      h += '</div>';
    });
    return h + '</div>';
  }

  async function setAsPropale(versionId) {
    try {
      const supabase = ctx.supabase;
      const r = await supabase.rpc('move_propale', { p_id: Number(versionId), p_target_state: 'propale', p_payload: {} });
      if (r.error) throw r.error;
      state.versionsData = {}; state.openVersions = null;
      toast('Version définie comme propale');
      await loadData();
    } catch (e) { console.error('[kanban] setAsPropale', e); const pc = findCard(state.openVersions); toast(await humanErrorAsync(e, pc && pc.vin), true); }
  }


  // ── Gestes BACS ────────────────────────────────────────────────────────
  // Ils vivent desormais dans le socle (OD.bacs) : une seule implementation,
  // partagee avec l'onglet des propositions de la fiche client. Ce sont des
  // ecritures irreversibles chez le constructeur ; les avoir en double revenait
  // a accepter qu'un correctif n'aille qu'a un endroit — c'est ainsi que l'envoi
  // multi-frames a cree deux commandes reelles le 08/09 sans qu'on le voie.
  //
  // Regle inchangee : on n'archive RIEN tant que BACS n'a pas confirme.
  function gestesBacs() {
    const g = window.OD && window.OD.bacs;
    if (!g) { toast("Les gestes BACS ne sont pas disponibles : rechargez la page.", true); return null; }
    return g;
  }

  // Abandon de l'AFFAIRE, depuis la corbeille d'une carte.
  async function ouvrirAbandon(id) {
    const c = findCard(id); if (!c) return;
    const g = gestesBacs(); if (!g) return;
    const lib = [c.client, c.vehicule].filter(Boolean).join(' \u00b7 ');
    const r = await g.abandonnerAffaire({
      affaire: c.id_affaire_bacs, idPropale: id, libelle: lib, toast: toast
    });
    if (r && r.ok) await loadData();
  }

  // Abandon d'UN document : une proposition ou une commande. L'affaire reste
  // ouverte, meme s'il s'agissait de sa derniere simulation.
  async function abandonnerProposition(idPropale, bacsQuoteId, libelle) {
    const g = gestesBacs(); if (!g) return;
    const r = await g.abandonnerDocument({
      idPropale: idPropale, sfId: bacsQuoteId, libelle: libelle, toast: toast
    });
    if (r && r.ok) {
      try { const ov = doc.getElementById('vn-choose-overlay'); if (ov) ov.remove(); } catch (e) {}
      await loadData();
    }
  }

  async function convertirEnCommande(id, bacsQuoteId, libelle) {
    const g = gestesBacs(); if (!g) return;
    const r = await g.convertir({
      idPropale: id, sfId: bacsQuoteId, libelle: libelle, toast: toast
    });
    if (r && r.ok) {
      try { const ov = doc.getElementById('vn-choose-overlay'); if (ov) ov.remove(); } catch (e) {}
      await attendreCommande(id);
      return true;
    }
    return false;
  }

  // v65 : BACS crée la commande puis l'extension la remonte quelques secondes
  // plus tard. Recharger une seule fois tout de suite montrait la simulation
  // disparue (archivée « Convertie ») sans la commande. On recharge jusqu'à
  // voir une commande sur la même affaire (0 s, 2 s, 4 s, 8 s, 15 s).
  async function attendreCommande(idQuote) {
    let aff = null;
    try {
      const r = await ctx.supabase.from('PROPALE_BDC').select('id_affaire_bacs')
        .eq('id_propale_bdc', Number(idQuote)).maybeSingle();
      aff = r && r.data ? r.data.id_affaire_bacs : null;
    } catch (e) {}
    const aCommande = () => (state.cards || []).some(c => c.id_affaire_bacs === aff
      && (c.nature === 'commande' || /^801/.test(String(c.bacs_sf_id || ''))));
    const delais = [0, 2000, 4000, 8000, 15000];
    for (let i = 0; i < delais.length; i++) {
      if (delais[i]) await new Promise(res => setTimeout(res, delais[i]));
      await loadData();
      if (!aff || aCommande()) return;
      if (i === 0) toast('Commande créée dans BACS, elle arrive dans la colonne Commandes…');
    }
    toast('La commande est bien dans BACS ; elle apparaîtra ici à sa remontée.');
  }


  // ── Validation / transmission TFR depuis One Data (chef) ──────────────
  // Même geste que dans BACS : approbateurs, lancement de l'approbation,
  // puis transmission (VN, avec le choix de la commande constructeur) ou
  // validation (VO). Les garde-fous sont dans l'extension : statut relu dans
  // BACS avant chaque étape, états connus seulement, jamais deux fois.
  // Transport direct vers le pont de l'extension — le geste n'est pas
  // (encore) dans OD.bacs ; la logique, elle, n'existe qu'une fois.
  function traduireErreurBacs(e) {
    return ({ extension_absente: "L'extension One Data n'est pas installée sur ce navigateur.",
              extension_indisponible: "L'extension One Data ne répond pas : rechargez la page.",
              bacs_non_ouvert: "Aucun onglet BACS n'est ouvert : connectez-vous à BACS dans un autre onglet.", sans_reponse: "BACS n'a rien répondu.",
              bacs_non_pret: "L'onglet BACS n'est pas prêt : rechargez-le.",
              delai_depasse: "BACS n'a pas répondu à temps. Vérifiez la commande dans BACS avant toute nouvelle tentative." })[e] || e || null;
  }

  function appelBacs(action, params, delaiMs) {
    return new Promise((resolve) => {
      const id = 'kv' + Date.now() + Math.random().toString(36).slice(2, 7);
      const w = window;
      let fini = false;
      const ecoute = (ev) => {
        const d = ev && ev.data;
        if (!d || d.__od_bacs_result !== true || d.id !== id) return;
        fini = true; w.removeEventListener('message', ecoute); resolve(d.result || d);
      };
      w.addEventListener('message', ecoute);
      w.postMessage({ __od_bacs: true, id: id, action: action, params: params || {} }, '*');
      setTimeout(() => { if (!fini) { w.removeEventListener('message', ecoute);
        resolve({ ok: false, refus: "BACS ne répond pas : vérifiez qu'un onglet BACS est ouvert." }); } }, delaiMs || 90000);
    });
  }

  async function ouvrirValidation(c) {
    if (!peutValider()) { toast('Réservé à l\'encadrement commercial.', true); return; }
    const orderId = String(c.bacs_sf_id || '');
    if (!/^801/.test(orderId)) { toast('Ouvrez la commande à transmettre.', true); return; }
    const estVN = c.vn_vo === 'VN';
    const titre = estVN ? 'Transmettre à TFR' : 'Valider la commande';
    const ov = doc.createElement('div');
    ov.id = 'kan-valid-ov';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(28,43,69,.45);z-index:9999;display:flex;align-items:center;'
      + 'justify-content:center;font-family:"Nunito Sans",sans-serif';
    const fermer = () => { try { ov.remove(); } catch (e) {} };
    const corps = (html) => {
      ov.innerHTML = '<div style="background:#fff;border-radius:14px;width:min(560px,92vw);max-height:86vh;overflow:auto;'
        + 'box-shadow:0 20px 50px rgba(0,0,0,.25);padding:20px 22px;color:#1c2b45">'
        + '<div style="font-size:17px;font-weight:800;margin-bottom:4px">' + esc(titre) + '</div>'
        + '<div style="font-size:13px;color:#888780;margin-bottom:14px">' + esc([c.client, c.vehicule].filter(Boolean).join(' · ')) + '</div>'
        + html + '</div>';
      ov.addEventListener('click', (e) => { if (e.target === ov) fermer(); });
    };
    doc.body.appendChild(ov);
    const btn = (lib, attr, prim) => '<button type="button" ' + attr + ' style="border-radius:8px;padding:9px 18px;font:inherit;'
      + 'font-size:13px;font-weight:700;cursor:pointer;border:1px solid ' + (prim ? '#2a5ea9;background:#2a5ea9;color:#fff' : '#ece9e1;background:#fff;color:#2a5ea9') + '">' + lib + '</button>';
    const pied = (lib) => '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">'
      + btn('Annuler', 'data-kv-annuler', false) + btn(lib, 'data-kv-ok', true) + '</div>';
    const avert = '<div style="font-size:12.5px;background:#fdf2dd;color:#8a5a00;border-radius:8px;padding:9px 12px;margin-top:12px">'
      + (estVN ? 'La commande sera <b>transmise à Toyota France</b>. Ce geste est définitif.'
               : 'La commande sera <b>validée dans BACS</b>. Ce geste est définitif.') + '</div>';

    let numCde = null;
    if (estVN) {
      corps('<div style="font-size:13px;color:#888780">Recherche des commandes constructeur disponibles…</div>');
      const r = await appelBacs('correspondances_as400', { orderId: orderId }, 60000);
      const liste = (r && r.ok && r.liste) || [];
      if (!liste.length) {
        corps('<div style="font-size:13px;color:#a32d2d">' + esc((r && (r.refus || traduireErreurBacs(r.erreur))) || 'Aucune commande constructeur disponible pour cette configuration.') + '</div>'
          + '<div style="display:flex;justify-content:flex-end;margin-top:14px">' + btn('Fermer', 'data-kv-annuler', false) + '</div>');
        ov.querySelector('[data-kv-annuler]').onclick = fermer;
        return;
      }
      const fmt = (d) => (d && d.length === 8) ? d.slice(6, 8) + '/' + d.slice(4, 6) + '/' + d.slice(0, 4) : (d || '');
      let h = '<div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#888780;margin-bottom:8px">'
        + 'Commande constructeur</div><div style="display:flex;flex-direction:column;gap:6px">';
      liste.forEach((x, i) => {
        h += '<label style="display:flex;gap:10px;align-items:flex-start;border:1px solid #ece9e1;border-radius:9px;padding:9px 11px;cursor:pointer">'
          + '<input type="radio" name="kv-cde" value="' + esc(x.numCde) + '"' + (i === 0 ? ' checked' : '') + ' style="margin-top:3px">'
          + '<span style="font-size:13px"><b>' + esc(x.numCde) + '</b> · ' + esc(x.version) + '<br>'
          + '<span style="color:#888780">' + esc(x.couleur) + (x.dateLiv ? ' · livraison ' + esc(fmt(x.dateLiv)) : '')
          + (x.villeLiv ? ' · ' + esc(x.villeLiv) : '') + '</span></span></label>';
      });
      corps(h + '</div>' + avert + pied('Transmettre à TFR'));
    } else {
      corps('<div style="font-size:13px">BACS vérifiera la disponibilité du véhicule avant validation.</div>' + avert + pied('Valider'));
    }
    ov.querySelector('[data-kv-annuler]').onclick = fermer;
    ov.querySelector('[data-kv-ok]').onclick = async () => {
      if (estVN) {
        const choix = ov.querySelector('input[name="kv-cde"]:checked');
        numCde = choix ? choix.value : null;
        if (!numCde) { toast('Choisissez une commande constructeur.', true); return; }
      }
      const ok = ov.querySelector('[data-kv-ok]');
      ok.disabled = true; ok.textContent = 'Transmission en cours…';
      const r = await appelBacs('valider_commande', { orderId: orderId, numCde: numCde }, 120000);
      fermer();
      if (r && r.ok) {
        toast(estVN ? 'Commande transmise à TFR.' : 'Commande validée.');
        // La projection range la carte dès que la commande remonte.
        setTimeout(() => { loadData(); }, 2500);
      } else {
        toast('Refusé par BACS : ' + ((r && (r.refus || traduireErreurBacs(r.erreur))) || 'raison inconnue'), true);
      }
    };
  }

  // ── v81 : validation manuelle par l'encadrement, sans effet BACS ──────
  function forcerValidee(c, valider) {
    return new Promise((resolve) => {
      const ov = doc.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(28,43,69,.45);z-index:9999;display:flex;align-items:center;'
        + 'justify-content:center;font-family:"Nunito Sans",sans-serif';
      const fermer = (v) => { try { ov.remove(); } catch (e) {} resolve(v); };
      const btn = (lib, attr, prim) => '<button type="button" ' + attr + ' style="border-radius:8px;padding:9px 18px;font:inherit;'
        + 'font-size:13px;font-weight:700;cursor:pointer;border:1px solid ' + (prim ? '#2a5ea9;background:#2a5ea9;color:#fff' : '#acc5e4;background:#fff;color:#2a5ea9') + '">' + lib + '</button>';
      const titre = valider ? 'Valider la commande dans One Data' : 'Remettre en demande d\u2019approbation';
      const texte = valider
        ? 'La commande passe en <b>Transmis TFR / Validée</b> dans One Data et compte aussitôt dans les performances du vendeur.'
          + '<br><br><b>Rien ne change dans BACS</b> : la commande y reste en demande d\u2019approbation. À utiliser quand BACS ne peut pas'
          + ' la valider (véhicule non cessible d\u2019une affaire à l\u2019autre). Si BACS la valide ou l\u2019annule plus tard, BACS reprend la main.'
        : 'La commande revient en <b>Demande d\u2019approbation</b> et ne compte plus dans les performances du vendeur. Rien ne change dans BACS.';
      ov.innerHTML = '<div style="background:#fff;border-radius:14px;width:min(520px,92vw);box-shadow:0 20px 50px rgba(28,43,69,.25);padding:20px 22px;color:#1c2b45">'
        + '<div style="font-size:17px;font-weight:800;margin-bottom:4px;color:#2a5ea9">' + esc(titre) + '</div>'
        + '<div style="font-size:13px;color:#7a9cc4;margin-bottom:14px">' + esc([c.client, c.vehicule].filter(Boolean).join(' · ')) + '</div>'
        + '<div style="font-size:13.5px;line-height:1.5">' + texte + '</div>'
        + '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px">' + btn('Annuler', 'data-kf-non', false) + btn(valider ? 'Valider dans One Data' : 'Remettre en approbation', 'data-kf-oui', true) + '</div></div>';
      ov.addEventListener('click', (e) => { if (e.target === ov) fermer(false); });
      doc.body.appendChild(ov);
      ov.querySelector('[data-kf-non]').onclick = () => fermer(false);
      ov.querySelector('[data-kf-oui]').onclick = async () => {
        const b = ov.querySelector('[data-kf-oui]'); b.disabled = true; b.textContent = 'Enregistrement…';
        try {
          const r = await ctx.supabase.rpc('kanban_forcer_validee', { p_id: Number(c.id_propale_bdc), p_valider: !!valider });
          if (r.error) throw r.error;
          // La carte change de colonne tout de suite ; le rechargement confirme.
          c.status = valider ? 'win' : 'bdc'; c.force_validee_le = valider ? new Date().toISOString() : null;
          fermer(true); render();
          toast(valider ? 'Commande validée dans One Data (BACS inchangé).' : 'Commande remise en demande d\u2019approbation.');
          await loadData();
        } catch (e) {
          console.error('[kanban] kanban_forcer_validee', e);
          fermer(false);
          toast(humanError(e), true);
        }
      };
    });
  }

  async function doMove(id, to) {
    const c = findCard(id); if (!c) return;
    const from = c.status;
    if (from === to) return;
    // Carte BACS : chaque déplacement est un geste BACS. On ne touche à la
    // carte qu'après confirmation de BACS — c'est la projection qui la range.
    if (estBacs(c) && to !== 'archived') {
      if (!canMoveCard(c, to)) {
        toast(to === 'bdc' ? (from === 'win' ? 'Commande validée dans BACS : elle ne peut pas revenir en demande d\u2019approbation.'
                                             : "La demande d'approbation part de BACS : éditez la commande dans BACS.")
                           : 'Déplacement interdit', true);
        return;
      }
      state.menuFor = null; render();
      const sf = String(c.bacs_sf_id || '');
      if (to === 'propale') {
        if (/^0Q0/.test(sf)) await convertirEnCommande(id, sf, c.vehicule);
        else toast('Ouvrez la simulation à passer en commande.', true);
        return;
      }
      if (to === 'lose') {
        if (/^(0Q0|801)/.test(sf)) await abandonnerProposition(id, sf, [c.client, c.vehicule].filter(Boolean).join(' \u00b7 '));
        else await ouvrirAbandon(id);
        return;
      }
      if (from === 'bdc' && to === 'win') { await forcerValidee(c, true); return; }
      if (from === 'win' && to === 'bdc') { await forcerValidee(c, false); return; }
      return;
    }
    if (!canMove(from, to) && to !== 'archived') { toast('Déplacement interdit', true); return; }
    const prevStatus = c.status;
    c._moving = true;
    if (to !== 'archived') c.status = to;
    state.menuFor = null; render();
    try {
      const supabase = ctx.supabase;
      const r = await supabase.rpc('move_propale', { p_id: Number(id), p_target_state: to, p_payload: {} });
      if (r.error) throw r.error;
      if (to === 'archived') { state.cards = (state.cards || []).filter(x => x.id_propale_bdc !== Number(id)); render(); toast('Affaire archivée'); }
      else { c._moving = false; await loadData(); }
    } catch (e) { console.error('[kanban] move_propale', e); c._moving = false; c.status = prevStatus; render(); toast(await humanErrorAsync(e, c.vin), true); }
  }

  function humanError(e) {
    const m = (e && e.message) ? e.message : String(e);
    if (/périmètre/i.test(m)) return 'Affaire hors de votre périmètre.';
    if (/manager/i.test(m)) return 'Réservé au manager.';
    if (/propres affaires/i.test(m)) return 'Vous ne pouvez déplacer que vos propres affaires.';
    if (/Réouverture impossible/i.test(m)) return 'Un cycle est déjà ouvert pour ce client.';
    if (/interdite/i.test(m)) return "Ce déplacement n'est pas autorisé.";
    if (/row-level security/i.test(m)) return "Vous n'avez pas les droits sur ce véhicule.";
    return 'Échec : ' + m;
  }

  // ── Contremarque : même libellé que le survol dans la liste VO ─────────
  function cmPick(o, keys) { for (let i = 0; i < keys.length; i++) { const v = o ? o[keys[i]] : null; if (v != null && v !== '') return v; } return null; }
  function cmDateFR(iso) { if (iso == null || iso === '') return ''; const p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? (p[2] + '-' + p[1] + '-' + p[0]) : String(iso); }

  async function cmLabel(vin) {
    if (!vin) return 'Contremarqué';
    try {
      const supabase = ctx.supabase;
      const r = await supabase.from('CONTRE_MARQUE').select('*')
        .eq('VIN', vin).eq('ETAT', true)
        .order('UPDATE_CM', { ascending: false }).limit(1);
      if (r.error) { console.warn('[kanban] cmLabel CM', r.error); return 'Contremarqué'; }
      const cm = r.data && r.data[0];
      if (!cm) return 'Contremarqué';
      const date = cmPick(cm, ['DATE_CM', 'date_cm', 'Date_CM']);
      const uid_ = cmPick(cm, ['ID_USER_CM', 'id_user_cm']);
      const cid_ = cmPick(cm, ['ID_CLIENT_CM', 'id_client_cm']);
      let who = '', forWho = '';
      if (uid_ != null) {
        const u = await supabase.from('USER').select('*').eq('ID_User', uid_).limit(1);
        const ur = u.data && u.data[0];
        if (ur) who = cmPick(ur, ['nomComplet', 'NomComplet']) || [cmPick(ur, ['prenom', 'PRENOM']), cmPick(ur, ['nom', 'NOM'])].filter(Boolean).join(' ');
      }
      if (cid_ != null) {
        const cl = await supabase.from('CLIENT').select('*').eq('IDVu', cid_).limit(1);
        const cr = cl.data && cl.data[0];
        if (cr) forWho = cmPick(cr, ['nom_complet', 'nomComplet']) || [cmPick(cr, ['CIVILITE', 'Civilite']), cmPick(cr, ['PRENOM', 'Prenom']), cmPick(cr, ['NOM', 'Nom'])].filter(Boolean).join(' ') || cmPick(cr, ['nom']);
      }
      return 'Contremarqué' + (date ? ' le ' + cmDateFR(date) : '') + (who ? ' par ' + who : '') + (forWho ? ' pour ' + forWho : '');
    } catch (e) { console.warn('[kanban] cmLabel', e); return 'Contremarqué'; }
  }

  function isCmError(e) {
    const m = (e && e.message) ? e.message : String(e);
    return /contremarqu/i.test(m) || /ux_contre_marque_vin_active/i.test(m);
  }

  async function humanErrorAsync(e, vin) {
    if (isCmError(e)) return await cmLabel(vin);
    return humanError(e);
  }

  let __toastTimer = null;
  function hideToast() {
    const t = doc.getElementById('kan-toast'); if (!t) return;
    if (__toastTimer) { clearTimeout(__toastTimer); __toastTimer = null; }
    t.style.opacity = '0'; t.classList.remove('sticky');
  }
  // Succès : disparition auto. Erreur : reste affichée jusqu'à fermeture manuelle.
  function toast(msg, isErr) {
    const root = getRoot(); if (!root) return;
    let t = doc.getElementById('kan-toast');
    if (!t) { t = doc.createElement('div'); t.id = 'kan-toast'; root.appendChild(t); }
    if (__toastTimer) { clearTimeout(__toastTimer); __toastTimer = null; }
    t.className = isErr ? 'err' : 'ok';
    t.innerHTML = '';
    const span = doc.createElement('span');
    span.className = 'kan-toast-msg';
    span.textContent = msg;
    t.appendChild(span);
    if (isErr) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'kan-toast-x';
      btn.setAttribute('aria-label', 'Fermer');
      btn.textContent = '\u2715';
      btn.addEventListener('click', hideToast);
      t.appendChild(btn);
      t.classList.add('sticky');
    } else {
      t.classList.remove('sticky');
      __toastTimer = setTimeout(hideToast, 2200);
    }
    t.style.opacity = '1';
  }

  async function pdfDoc(idPropale, kind, majIso) {
    const supabase = ctx.supabase;
    const isProp = (kind === 'propale');
    const type = isProp ? 'proposition_commerciale' : 'bon_de_commande';
    const templateId = isProp ? TPL_PROPOSITION : TPL_BON_COMMANDE;
    const btn = doc.querySelector('[data-pdf="' + idPropale + ':' + kind + '"]');
    if (btn) { btn.disabled = true; btn.style.opacity = '.5'; }
    const open = (url) => { try { wwLib.getFrontWindow().open(url, '_blank'); } catch (e) { window.open(url, '_blank'); } };
    const done = () => { if (btn) { btn.disabled = false; btn.style.opacity = ''; } };
    const generer = async () => {
      const { data: gen, error } = await supabase.functions.invoke(PDF_EDGE_FN, { body: { id_propale_bdc: idPropale, template_id: templateId, type } });
      if (error) throw error;
      if (gen && gen.ok && gen.signed_url) open(gen.signed_url);
      else throw new Error(gen && gen.error ? gen.error : 'Génération PDF échouée');
    };
    try {
      const { data: docs, error } = await supabase.from('generated_documents').select('storage_path,ready_at').eq('id_propale_bdc', idPropale).eq('type', type).eq('status', 'ready').order('ready_at', { ascending: false }).limit(1);
      if (error) throw error;
      if (docs && docs.length && docs[0].storage_path) {
        const pdfTime = docs[0].ready_at ? new Date(docs[0].ready_at).getTime() : 0;
        const majTime = majIso ? new Date(String(majIso).replace(' ', 'T')).getTime() : 0;
        if (pdfTime >= majTime) {
          const { data: signed, error: sErr } = await supabase.storage.from(PDF_BUCKET).createSignedUrl(docs[0].storage_path, 3600);
          if (!sErr && signed && signed.signedUrl) { open(signed.signedUrl); return; }
        }
      }
      await generer();
    } catch (e) { console.error('[kanban] pdf', e); toast('PDF impossible : ' + ((e && e.message) ? e.message : e), true); }
    finally { done(); }
  }

  // ── Navigation : propale update ──────────────────────────────────────────
  function modifPropale(idPropale) {
    const c = findCard(idPropale);
    // Une carte BACS — VN, VO ou VD/VK — se consulte dans la vue SIMULATION
    // (module propale-vn), qui sait désormais afficher un VO de BACS : infos
    // PlanetVO, stock, photo. Le 21/09, une carte VD/VK partait vers la page
    // de proposition VO de One Data — faite pour les propositions SAISIES
    // dans One Data — et finissait sur une page d'erreur.
    if (c && (estBacs(c) || String(c.vn_vo || '').toUpperCase() === 'VN')) {
      if (c.status === 'draft' && c.nb_versions > 1) { choisirQuoteVN(idPropale); return; }
      try { wwLib.wwVariable.updateValue(VAR_ID_PROPALE, Number(idPropale)); } catch (e) { }
      ouvrirEditeurVN(idPropale); return;
    }
    try { wwLib.wwVariable.updateValue(VAR_ID_PROPALE, Number(idPropale)); } catch (e) { }
    kanGoTo(PAGE_PROPALE_UPDATE, PATH_PROPALE_UPDATE);
  }

  // Éditeur VN en surcouche : charge propale-vn.js (script + global) et monte le module.
  async function ouvrirEditeurVN(idPropale) {
    const d = doc;
    const prev = d.getElementById('vn-edit-overlay'); if (prev) prev.remove();
    const ov = d.createElement('div');
    ov.id = 'vn-edit-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2000;display:flex;align-items:flex-start;justify-content:center;padding:20px;background:rgba(31,74,133,.45);overflow-y:auto';
    const modal = d.createElement('div');
    modal.style.cssText = 'background:#fff;border-radius:18px;width:100%;max-width:1220px;box-shadow:0 30px 80px rgba(31,74,133,.35);margin:auto;position:relative;padding:20px';
    const close = d.createElement('button');
    close.type = 'button'; close.textContent = '\u2715';
    close.style.cssText = 'position:absolute;top:-12px;right:-12px;width:34px;height:34px;border-radius:50%;border:1.5px solid #e2eaf5;background:#fff;cursor:pointer;color:#7a98c5;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 8px rgba(31,74,133,.25);z-index:20';
    const anchor = d.createElement('div');
    const fermer = () => { try { ov.remove(); } catch (e) {} };
    close.addEventListener('click', fermer);
    ov.addEventListener('mousedown', e => { if (e.target === ov) fermer(); });
    modal.appendChild(close); modal.appendChild(anchor); ov.appendChild(modal); d.body.appendChild(ov);
    anchor.innerHTML = '<div style="padding:36px;color:#7a98c5;text-align:center">Chargement de la proposition\u2026</div>';
    try {
      await chargerPropaleVN();
      const m = window.oropraPropaleVN;
      if (!m || !m.mount) throw new Error('module VN indisponible');
      await m.mount(anchor, Object.assign({}, ctx, { onClose: fermer }));
      anchor.addEventListener('click', e => { const a = e.target.closest('a[target="_blank"]'); if (a) fermer(); });
    } catch (e) {
      anchor.innerHTML = '<div style="padding:24px;color:#e24b4a;font-weight:600">Impossible de charger l\'\u00e9diteur VN : ' + ((e && e.message) || e) + '</div>';
    }
  }

  // v84 : visuel d'une ligne de la modale de choix. Le CDN Toyota ne sert pas
  // toutes les configurations : 560 px, puis 280 px, puis une autre
  // configuration du même modèle (bacs_photos_alt, Team Colin), sinon silhouette.
  const ODQ_SIL = '<svg width="58" height="36" viewBox="0 0 24 15" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l1.6-4.6A2 2 0 0 1 6.5 5h11a2 2 0 0 1 1.9 1.4L21 11"/><rect x="1.5" y="11" width="21" height="3" rx="1"/><circle cx="6.5" cy="14" r="1.2"/><circle cx="17.5" cy="14" r="1.2"/></svg>';
  const ODQ_ALT = {};
  function odqEssai(u) {
    return new Promise(ok => {
      if (!u) return ok(false);
      const i = new Image(); let fini = false;
      const t = setTimeout(() => { if (!fini) { fini = true; ok(false); } }, 6000);
      i.onload = () => { if (!fini) { fini = true; clearTimeout(t); ok(i.naturalWidth > 1); } };
      i.onerror = () => { if (!fini) { fini = true; clearTimeout(t); ok(false); } };
      i.src = u;
    });
  }
  async function odqPhoto(el, src) {
    const grand = u => String(u || '').replace(/\/width\/280\/height\/167\//, '/width/560/height/334/');
    const montrer = (u, ind) => { el.classList.remove('odq-img-vide'); if (ind) el.classList.add('odq-img-ind'); el.innerHTML = '<img src="' + esc(u) + '" alt="">'; };
    if (src) {
      for (const u of [grand(src), src]) if (u && await odqEssai(u)) return montrer(u, false);
      if (/images\.toyota-europe\.com/.test(src)) {
        try {
          if (!ODQ_ALT[src]) ODQ_ALT[src] = ctx.supabase.rpc('bacs_photos_alt', { p_photo: src });
          const r = await ODQ_ALT[src];
          for (const a of ((r && !r.error && Array.isArray(r.data)) ? r.data : []))
            for (const u of [grand(a), a]) if (await odqEssai(u)) return montrer(u, true);
        } catch (e) {}
      }
    }
    el.innerHTML = ODQ_SIL;
  }

  // Plusieurs Quotes dans l'affaire : modale de choix, puis éditeur VN du Quote choisi.
  async function choisirQuoteVN(idPropale) {
    let quotes = [];
    try { const r = await ctx.supabase.rpc('get_affaire_quotes', { p_id_propale_bdc: Number(idPropale) }); quotes = (r && r.data) || []; } catch (e) {}
    // v62 : neuf ou occasion de chaque proposition (liseré vert VN / orange VO, comme les cartes)
    if (quotes.length > 1) {
      try {
        const rv = await ctx.supabase.from('PROPALE_BDC').select('id_propale_bdc,"VN_VO"')
          .in('id_propale_bdc', quotes.map(q => Number(q.id_propale_bdc)));
        const nat = {};
        ((rv && rv.data) || []).forEach(x => { nat[String(x.id_propale_bdc)] = String(x.VN_VO || '').toUpperCase(); });
        quotes.forEach(q => { q.vn_vo = nat[String(q.id_propale_bdc)] || ''; });
      } catch (e) {}
    }
    // v84 : détails pour distinguer les lignes (facultatif, Team Colin)
    let DET = {};
    if (quotes.length > 1) {
      try {
        const rd = await ctx.supabase.rpc('affaire_quotes_details', { p_ids: quotes.map(q => Number(q.id_propale_bdc)) });
        if (rd && !rd.error && rd.data && typeof rd.data === 'object') DET = rd.data;
      } catch (e) {}
    }
    if (quotes.length <= 1) {
      const only = quotes.length ? quotes[0].id_propale_bdc : idPropale;
      try { wwLib.wwVariable.updateValue(VAR_ID_PROPALE, Number(only)); } catch (e) {}
      ouvrirEditeurVN(only); return;
    }
    const d = doc;
    const prev = d.getElementById('vn-choose-overlay'); if (prev) prev.remove();
    const ov = d.createElement('div');
    ov.id = 'vn-choose-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2000;display:flex;align-items:flex-start;justify-content:center;padding:24px;background:rgba(31,74,133,.45);overflow-y:auto';
    const fermer = () => { try { ov.remove(); } catch (e) {} };
    ov.addEventListener('mousedown', e => { if (e.target === ov) fermer(); });
    const cSrc = findCard(idPropale) || {};
    const estCmd = (cSrc.nature === 'commande');
    const STQ = { 'Draft': 'Simulation', 'Printed': 'Éditée', 'Awaiting Approval': 'Approbation lancée', 'Refused': 'Refusée',
      'Transmitted to TFR': 'Transmise à TFR', 'Validated': 'Validée', 'Delivered': 'Livrée', 'Closed': 'Clôturée',
      'Cancelled': 'Abandonnée', 'Canceled': 'Abandonnée' };
    const jjq = v => { if (!v) return ''; const x = new Date(String(v).length === 10 ? v + 'T12:00:00' : v); return isNaN(x) ? '' : x.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' }); };
    const rows = quotes.map(q => {
      const prix = (q.montant != null && q.montant !== '') ? eur(q.montant) : '—';
      const D = DET[String(q.id_propale_bdc)] || {};
      const img = '<span class="odq-img odq-img-vide" data-odq-photo="' + esc(q.photo || '') + '"></span>';
      const sf = esc(q.bacs_sf_id || ''), lib = esc(q.vehicule || '');
      const vinOk = D.vin && !/^UNDEF/i.test(D.vin) ? D.vin : '';
      const chips = [
        D.statut && STQ[D.statut] ? '<span class="odq-chip odq-st"' + (PASTILLES_BACS[D.statut] ? ' style="color:' + PASTILLES_BACS[D.statut][1] + ';background:' + PASTILLES_BACS[D.statut][2] + '"' : '') + '>' + esc(STQ[D.statut]) + '</span>' : '',
        D.num_tfr ? '<span class="odq-chip">TFR ' + esc(D.num_tfr) + '</span>' : '',
        D.date ? '<span class="odq-chip">' + (estCmd ? 'cde ' : 'du ') + esc(jjq(D.date)) + '</span>' : '',
        D.livraison ? '<span class="odq-chip">livr. ' + esc(jjq(String(D.livraison).slice(0, 10))) + '</span>' : '',
        vinOk ? '<span class="odq-chip">VIN …' + esc(vinOk.slice(-8)) + '</span>' : ''
      ].join('');
      const det = [
        (D.options || []).length ? '<span><em>Options</em> ' + esc(D.options.join(' · ')) + '</span>' : '',
        (D.campagnes || []).length ? '<span><em>Remises</em> ' + esc(D.campagnes.join(' · ')) + '</span>' : '',
        D.financement ? '<span><em>Financement</em> ' + esc(D.financement) + '</span>' : '',
        D.reprise ? '<span><em>Reprise</em> ' + esc(eur(D.reprise)) + '</span>' : ''
      ].filter(Boolean).join('');
      return '<div class="odq-row">'
        + '<button type="button" data-vnq="' + q.id_propale_bdc + '" class="odq-main' + (q.vn_vo === 'VN' ? ' odq-vn' : (q.vn_vo === 'VO' ? ' odq-vo' : '')) + '">' + img
        + '<span class="odq-txt"><b>' + (lib || '—') + '</b>'
        + (D.motorisation || q.couleur
            ? '<i>' + esc([D.motorisation, q.couleur].filter(Boolean).join(' · ')) + '</i>'
            : '<i class="odq-vide">couleur non renseignée</i>')
        + (chips ? '<span class="odq-chips">' + chips + '</span>' : '')
        + (det ? '<span class="odq-det">' + det + '</span>' : '')
        + '</span>'
        + '<span class="odq-prix">' + prix + '</span></button>'
        + (estCmd ? '' : '<button type="button" class="odq-act odq-cmd" title="Passer en commande" data-vnq-cmd="' + q.id_propale_bdc + '" data-vnq-sf="' + sf + '">' + ICON_CART + '</button>')
        + '<button type="button" class="odq-act odq-del" title="Abandonner" data-vnq-del="' + q.id_propale_bdc + '" data-vnq-sf="' + sf + '" data-vnq-lib="' + lib + '">' + ICON_X + '</button>'
        + '</div>';
    }).join('');
    const modal = d.createElement('div');
    modal.style.cssText = 'background:#fff;border-radius:18px;width:100%;max-width:760px;box-shadow:0 30px 80px rgba(31,74,133,.35);margin:auto;position:relative;padding:22px;font-family:inherit';
    if (!doc.getElementById('odq-style-84')) {
      const vieux = doc.getElementById('odq-style'); if (vieux) vieux.remove();
      const st = doc.createElement('style'); st.id = 'odq-style-84';
      st.textContent =
        '.odq-row{display:flex;gap:8px;align-items:stretch;margin-bottom:2px}' +
        '.odq-main{flex:1;display:flex;gap:14px;align-items:center;text-align:left;border:1px solid #e3edf9;background:#fff;border-radius:12px;padding:10px 14px;cursor:pointer;font:inherit;transition:.12s}' +
        '.odq-main:hover{border-color:#2a5ea9;background:#f7faff}' +
        '.odq-main.odq-vn{border-left:3px solid #53bda7}.odq-main.odq-vo{border-left:3px solid #fac055}' +
        '.odq-main.odq-vn:hover{border-left-color:#53bda7}.odq-main.odq-vo:hover{border-left-color:#fac055}' +
        '.odq-main{align-items:flex-start}' +
        '.odq-img{width:132px;height:79px;object-fit:contain;border-radius:8px;background:#eef2f7;flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;color:#9fb3cc;overflow:hidden}' +
        '.odq-img img{width:100%;height:100%;object-fit:contain}' +
        '.odq-img-ind{position:relative}.odq-img-ind::after{content:"indicatif";position:absolute;right:4px;bottom:3px;font-size:9px;font-weight:700;color:#4a6a8a;background:rgba(255,255,255,.85);border-radius:4px;padding:0 4px}' +
        '.odq-chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}' +
        '.odq-chip{font-size:11px;font-weight:700;color:#1f4a87;background:#eaf0f9;border-radius:999px;padding:1px 8px;white-space:nowrap}' +
        '.odq-chip.odq-st{color:#1d6e5f;background:#e1f5ee}' +
        '.odq-det{display:flex;flex-direction:column;gap:1px;margin-top:5px;font-size:11.5px;line-height:15px;color:#4a6a8a}' +
        '.odq-det span{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}' +
        '.odq-det em{font-style:normal;font-weight:800;color:#6b8bb3;margin-right:4px}' +
        '.odq-txt{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}' +
        '.odq-txt b{font-weight:800;color:#1f2b45;font-size:14px}' +
        '.odq-txt i{font-style:normal;color:#7a98c5;font-size:12.5px}' +
        '.odq-txt i.odq-vide{color:#c3cfdd}' +
        '.odq-prix{font-weight:800;color:#2a5ea9;white-space:nowrap;font-size:14px}' +
        '.odq-act{flex:0 0 auto;align-self:center;width:38px;height:38px;border-radius:50%;border:1.5px solid #e3edf9;background:#fff;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center;line-height:0;transition:.14s}' +
        '.odq-act svg{display:block}' +
        '.odq-cmd{color:#53bda7;border-color:#cfe8e0}' +
        '.odq-cmd:hover{background:#53bda7;border-color:#53bda7;color:#fff;transform:scale(1.06)}' +
        '.odq-del{color:#d97070;border-color:#f0d6d6}' +
        '.odq-del:hover{background:#e24b4a;border-color:#e24b4a;color:#fff;transform:scale(1.06)}';
      doc.head.appendChild(st);
    }
    modal.innerHTML = '<div style="font-weight:800;color:#1f4a87;font-size:15px;margin-bottom:4px">' + quotes.length + (estCmd ? ' commandes' : ' propositions') + '</div>'
      + '<div style="color:#7a98c5;font-size:13px;margin-bottom:14px">Choisissez ' + (estCmd ? 'la commande' : 'la proposition') + ' \u00e0 consulter.</div>'
      + '<div style="display:flex;flex-direction:column;gap:10px">' + rows + '</div>';
    const close = d.createElement('button');
    close.type = 'button'; close.textContent = '\u2715';
    close.style.cssText = 'position:absolute;top:-12px;right:-12px;width:34px;height:34px;border-radius:50%;border:1.5px solid #e2eaf5;background:#fff;cursor:pointer;color:#7a98c5;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 8px rgba(31,74,133,.25);z-index:20';
    close.addEventListener('click', fermer);
    modal.appendChild(close); ov.appendChild(modal); d.body.appendChild(ov);
    modal.querySelectorAll('[data-odq-photo]').forEach(el => odqPhoto(el, el.getAttribute('data-odq-photo')));
    modal.addEventListener('click', e => {
      const cmd = e.target.closest('[data-vnq-cmd]');
      if (cmd) {
        const sfq = cmd.getAttribute('data-vnq-sf');
        if (!sfq) { toast('Proposition sans identifiant BACS', true); return; }
        fermer();
        convertirEnCommande(Number(cmd.getAttribute('data-vnq-cmd')), sfq, (cmd.closest('.odq-row').querySelector('.odq-txt b') || {}).textContent || '');
        return;
      }
      const del = e.target.closest('[data-vnq-del]');
      if (del) {
        const sf = del.getAttribute('data-vnq-sf');
        if (!sf) { toast('Proposition sans identifiant BACS', true); return; }
        abandonnerProposition(Number(del.getAttribute('data-vnq-del')), sf, del.getAttribute('data-vnq-lib'));
        return;
      }
      const b = e.target.closest('[data-vnq]'); if (!b) return;
      const chosen = Number(b.getAttribute('data-vnq'));
      fermer();
      try { wwLib.wwVariable.updateValue(VAR_ID_PROPALE, chosen); } catch (e2) {}
      ouvrirEditeurVN(chosen);
    });
  }

  // ── Navigation : fiche client onglet P.Com ────────────────────────────────
  async function openClientFichePcom(idClient, el) {
    if (!idClient) return;
    if (el) el.classList.add('kc-cli-loading');
    try {
      // fiche-shell lit l'IDVu dans SA variable et recharge le client lui-même
      // -> plus de workflow WeWeb. L'onglet voulu passe par un global.
      try { wwLib.wwVariable.updateValue('55490583-c88b-4748-916e-4d203db07742', { IDVu: Number(idClient) }); } catch (e) { }
      try { const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; w.__odFicheTab = TAB_PCOM; } catch (e) { }
      kanGoTo(PAGE_FICHE_ID, PATH_FICHE_CLIENT);
    } catch (e) {
      console.error('[kanban] fiche client', e);
      if (el) el.classList.remove('kc-cli-loading');
      toast('Impossible d\'ouvrir la fiche client', true);
    }
  }

  // ── Navigation : fiche VO (liste VO filtrée sur le VIN) ───────────────────
  // ── Fiche VO popup (portée depuis vo_liste_v1.js) ─────────────────────────

  // ── Helpers partagés avec vo_liste (nécessaires pour la fiche VO) ──────────
  function num(v) { if (v == null || v === '') return 0; if (typeof v === 'number') return v; var n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.').replace(/[^0-9.\-]/g, '')); return isNaN(n) ? 0 : n; }
  function notEmpty(v) { return v != null && v !== '' && v !== 0 && v !== '0'; }
  function images(row) { var u = row && row.ImageUrls; if (!u) return []; if (Array.isArray(u)) return u.filter(Boolean); try { var a = JSON.parse(u); return Array.isArray(a) ? a.filter(Boolean) : []; } catch (e) { return []; } }
  function mainImage(row) { if (!row) return ''; var u = row.cover_url || row.ImageUrls; if (!u) return ''; if (typeof u === 'string') { try { var a = JSON.parse(u); return Array.isArray(a) && a[0] ? a[0] : u; } catch (e) { return u; } } if (Array.isArray(u)) return u[0] || ''; return ''; }
  function destination(row) { return num(row && row.GARANTIE) === -1 ? 'VOM' : 'VOP'; }
  function nbjDays(row) { var d = row && row.D_ENTREE_STOCK; if (!d) return null; var n = Math.floor((Date.now() - new Date(d).getTime()) / 86400000); return isNaN(n) ? null : n; }
  function fmtDateFR(s) { if (!s) return ''; try { var d = new Date(s); return d.toLocaleDateString('fr-FR'); } catch (e) { return s; } }
  // Cache photos pour la fiche VO ouverte depuis le kanban
  if (!window.__kanPhotoCache) window.__kanPhotoCache = {};

  // Constantes Supabase (pour callPhotosEF dans la fiche VO)
  var SUPABASE_URL = ctx.tenant.supabase_url;
  var SUPABASE_KEY = 'sb_publishable_ZoOXdKyHTcyePPDUeeAWBw_rZEFz_tG';
  var FN_PHOTOS = SUPABASE_URL + '/functions/v1/vo-photos-list';
  var FN_PHOTOS_INIT = SUPABASE_URL + '/functions/v1/vo-photos-init-upload';
  var FN_PHOTOS_CONFIRM = SUPABASE_URL + '/functions/v1/vo-photos-confirm-upload';
  var FN_PHOTOS_DELETE = SUPABASE_URL + '/functions/v1/delete-stockvo-photo';
  var FN_PHOTOS_MOVE = SUPABASE_URL + '/functions/v1/vo-photos-move';
  var FN_PHOTOS_COVER = SUPABASE_URL + '/functions/v1/vo-photos-iscover';
  var VAR_FICHE_VO_LOCAL = 'bcb187ac-e66e-4bfb-bc48-1b7b7dfda0ba';
  var VAR_DIAPORAMA_LOCAL = '12e65fb5-6e56-410b-b8df-8fd226a132de';

  // Helpers fiche VO manquants dans le contexte kanban
  function contremarque(row) { return !!(row && row.ID_CM); }
  function designation(row) { if (!row) return ''; return row.DESIGNATION_DMS || row.VERSION_EUROTAX || row.MODELE_DMS || ''; }
  function sb() { return ctx.supabase; }
  var AUTH_VAR_FICHE = '1fa0dd68-5069-436c-9a7d-3b54c340f1fa';
  async function getJwt() {
    try { var pv = wwLib.wwVariable.getValue(AUTH_VAR_FICHE); var u = pv && (pv.user || pv); var tok = u && u._session && u._session.access_token; if (tok) return tok; } catch (e) { }
    var c = sb(); if (!c || !c.auth) return null;
    try { if (typeof c.auth.getSession === 'function') { var r = await c.auth.getSession(); if (r && r.data && r.data.session) return r.data.session.access_token; } } catch (e) { }
    try { if (typeof c.auth.session === 'function') { var s2 = c.auth.session(); if (s2) return s2.access_token; } } catch (e) { }
    return null;
  }
  var win = (function () { try { return wwLib.getFrontWindow(); } catch (e) { return window; } })();

  function fmtDateFR(iso) { if (!notEmpty(iso)) return '-'; var p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? (p[2] + '-' + p[1] + '-' + p[0]) : iso; }
  function nbjDays(row) { if (!notEmpty(row.D_ACHAT)) return null; var d = new Date(String(row.D_ACHAT).slice(0, 10) + 'T00:00:00'); if (isNaN(d.getTime())) return null; return Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000)); }
  function garantieTxt(row) { if (notEmpty(row.LIBELLE_GARANTIE)) return row.LIBELLE_GARANTIE; var c = num(row.CODE_GARANTIE); return c != null ? c + ' mois' : '-'; }
  function contremarque(row) { return notEmpty(row.ID_CM); }
  function destination(row) { return num(row.GARANTIE) === -1 ? 'VOM' : 'VOP'; }

  // Crit'Air — réplique exacte de la formule WeWeb.
  function critairNum(row) {
    var carb = (row.CARBURANT_DMS || '').toLowerCase();
    var d = notEmpty(row.D_1MEC) ? String(row.D_1MEC).slice(0, 10) : '';
    if (carb === 'essence') { if (d > '1997-01-01') { if (d >= '2006-01-01') { return d >= '2011-01-01' ? 1 : 2; } return 3; } return 99; }
    if (carb === 'diesel') { if (d >= '1997-01-01') { if (d >= '2001-01-01') { if (d >= '2006-01-01') { if (d >= '2011-01-01') { return d >= '2014-09-01' ? 1 : 2; } return 3; } return 4; } return 5; } return 99; }
    return 0;
  }
  var CRITAIR_COLOR = { 0: '#38723F', 1: '#7A4983', 2: '#EDBE33', 3: '#F1721B', 4: '#472122', 5: '#42535D', 99: '#6b7280' };
  function critair(row) { var n = critairNum(row); return { n: n, color: CRITAIR_COLOR[n] || '#6b7280', label: n === 99 ? 'Non classé' : "Crit'Air " + n }; }

  // ─────────────────────────────────────────────────────────── workflows / nav
  // (helper runWf retiré : plus aucun workflow WeWeb n'est appelé par ce module)
  // Diaporama depuis la liste (fiche non ouverte) : on charge les photos du VIN
  // puis on ouvre le diaporama JS. Remplace le workflow WeWeb « Diaporama ».
  async function openDiaporama(vin) {
    if (!vin) return;
    var photos = null;
    try {
      if (!photos) {
        var d = await callPhotosEF(FN_PHOTOS, { vin: vin, expiresIn: 3600 });
        photos = (d && d.photos) ? d.photos : [];
      }
    } catch (e) { console.error('[vo] openDiaporama', e); photos = []; }
    var urls = (photos || []).map(function (p) { return p.signedUrl; }).filter(Boolean);
    showDiaporama(urls, 0);
  }
  function openWeb(url) { if (notEmpty(url)) { try { win.open(url, '_blank', 'noopener'); } catch (e) { window.open(url, '_blank'); } } }

  // ─────────────────────────────────────────────────────────── popup fiche VO



  function sb() { return ctx.supabase; }
  var win = (function () { try { return wwLib.getFrontWindow(); } catch (e) { return window; } })();

  function fmtDateFR(iso) { if (!notEmpty(iso)) return '-'; var p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? (p[2] + '-' + p[1] + '-' + p[0]) : iso; }
  function nbjDays(row) { if (!notEmpty(row.D_ACHAT)) return null; var d = new Date(String(row.D_ACHAT).slice(0, 10) + 'T00:00:00'); if (isNaN(d.getTime())) return null; return Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000)); }
  function garantieTxt(row) { if (notEmpty(row.LIBELLE_GARANTIE)) return row.LIBELLE_GARANTIE; var c = num(row.CODE_GARANTIE); return c != null ? c + ' mois' : '-'; }
  function contremarque(row) { return notEmpty(row.ID_CM); }
  function destination(row) { return num(row.GARANTIE) === -1 ? 'VOM' : 'VOP'; }

  // Crit'Air — réplique exacte de la formule WeWeb.
  function critairNum(row) {
    var carb = (row.CARBURANT_DMS || '').toLowerCase();
    var d = notEmpty(row.D_1MEC) ? String(row.D_1MEC).slice(0, 10) : '';
    if (carb === 'essence') { if (d > '1997-01-01') { if (d >= '2006-01-01') { return d >= '2011-01-01' ? 1 : 2; } return 3; } return 99; }
    if (carb === 'diesel') { if (d >= '1997-01-01') { if (d >= '2001-01-01') { if (d >= '2006-01-01') { if (d >= '2011-01-01') { return d >= '2014-09-01' ? 1 : 2; } return 3; } return 4; } return 5; } return 99; }
    return 0;
  }
  var CRITAIR_COLOR = { 0: '#38723F', 1: '#7A4983', 2: '#EDBE33', 3: '#F1721B', 4: '#472122', 5: '#42535D', 99: '#6b7280' };
  function critair(row) { var n = critairNum(row); return { n: n, color: CRITAIR_COLOR[n] || '#6b7280', label: n === 99 ? 'Non classé' : "Crit'Air " + n }; }

  // ─────────────────────────────────────────────────────────── workflows / nav
  // (helper runWf retiré : plus aucun workflow WeWeb n'est appelé par ce module)
  function openWeb(url) { if (notEmpty(url)) { try { win.open(url, '_blank', 'noopener'); } catch (e) { window.open(url, '_blank'); } } }

  // ─────────────────────────────────────────────────────────── popup fiche VO


  var ficheState = { vin: null, row: null, tab: 'fiche', photos: null, photosLoading: false, apv: null, apvLoading: false };

  function fmtEurTTC(v) { var n = num(v); return n ? n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' € TTC' : '-'; }

  async function openFicheVO(vin, rowArg) {
    if (!vin) return;
    console.log('[kanFiche] openFicheVO', vin, !!rowArg);
    var row = rowArg || window.__kanCurrentVORow || null;
    if (!row) {
      var c = sb();
      if (c) { var r = await c.from('v_liste_vo').select('*').eq('VIN', vin).limit(1); row = (r.data && r.data[0]) || { VIN: vin }; }
      else row = { VIN: vin };
    }
    console.log('[kanFiche] row loaded', !!row);
    try { wwLib.wwVariable.updateValue(VAR_FICHE_VO_LOCAL, row); } catch (e) { }
    ficheState.vin = vin; ficheState.row = row; ficheState.tab = 'fiche';
    ficheState.photos = window.__kanPhotoCache[vin] || null;
    ficheState.apv = null;
    ficheState.photosLoading = !ficheState.photos; ficheState.apvLoading = false;
    ficheState.pers = undefined;
    renderFichePopup();
    loadPersonnesPvo(vin);
    console.log('[kanFiche] renderFichePopup called, overlay:', !!doc.getElementById('vo-fiche-overlay'));
    if (!ficheState.photos) loadPhotos(vin);
  }

  // v83 : ancien propriétaire et repreneur Planet VO²
  async function loadPersonnesPvo(vin) {
    var c = sb(); if (!c || !vin) return;
    try {
      var r = await c.rpc('vo_pvo_personnes', { p_vin: vin });
      if (ficheState.vin !== vin) return;
      ficheState.pers = (r && !r.error && r.data) ? r.data : null;
    } catch (e) { if (ficheState.vin === vin) ficheState.pers = null; }
    if (ficheState.vin === vin && ficheState.tab === 'fiche' && doc.getElementById('vo-fiche-overlay')) renderFichePopup();
  }
  function persPvoRows() {
    var p = ficheState.pers;
    var att = '<span style="color:#9bb3d1">\u2026</span>';
    var ap = p === undefined ? att : (p && p.ancien_proprietaire ? esc(p.ancien_proprietaire) : '-');
    var rp = p === undefined ? att : (p && p.repreneur ? esc(p.repreneur) : '-');
    return vfRow('Ancien propriétaire', ap) + vfRow('Repreneur', rp);
  }

  function closeFichePopup() {
    var el = doc.getElementById('vo-fiche-overlay'); if (el) el.remove();
  }

  function renderFichePopup() {
    var old = doc.getElementById('vo-fiche-overlay'); if (old) old.remove();
    var row = ficheState.row || {}; var vin = ficheState.vin;
    var tab = ficheState.tab;
    var isDisp = !contremarque(row);
    var marque = esc((row.MARQUE_DMS || '') + ' ' + (row.MODELE_DMS || '')).trim();
    var version = esc(designation(row));
    var noVo = esc(row.NO_VO || '');
    var noImmat = esc(row.NO_IMMAT || '');
    var site = esc(row.SITE || '');
    var prix = fmtEurTTC(row.PVENTE);
    var nbj = nbjDays(row);

    // ── CSS popup ──
    var CSS = '<style id="vo-fiche-css">'
      + '#vo-fiche-overlay{position:fixed;inset:0;z-index:2000;display:flex;align-items:flex-start;justify-content:center;padding:20px;background:rgba(31,74,133,.45);overflow-y:auto}'
      + '#vo-fiche-modal{background:#fff;border-radius:18px;width:100%;max-width:1080px;box-shadow:0 30px 80px rgba(31,74,133,.35);font-family:"Nunito Sans",system-ui,sans-serif;overflow:hidden;margin:auto}'
      + '.vf-head{padding:18px 52px 12px 24px;border-bottom:1px solid #eef2f8;position:relative}'
      + '.vf-head-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}'
      + '.vf-title{font-size:26px;font-weight:800;color:#1F4A85;line-height:1.1}'
      + '.vf-sub{font-size:13px;color:#9bb3d1;font-weight:600;margin-top:3px}'
      + '.vf-head-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}'
      + '.vf-price{font-size:24px;font-weight:800;color:#1F4A85}'
      + '.vf-status{padding:6px 14px;border-radius:999px;font-size:12px;font-weight:700}'
      + '.vf-status.dispo{background:#eaf7f3;color:#0f6e56;border:1px solid #9ad9c5}'
      + '.vf-status.cm{background:#fcebeb;color:#a32d2d;border:1px solid #f5a5a5}'
      + '.vf-close{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;border:1.5px solid #e2eaf5;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#7a98c5;flex:0 0 auto;transition:all .12s;z-index:10}'
      + '.vf-close:hover{background:#fcebeb;border-color:#e24b4a;color:#e24b4a}'
      + '.vf-like{padding:7px 14px;border-radius:999px;background:#53bda7;color:#fff;font:inherit;font-size:13px;font-weight:700;border:none;cursor:pointer;transition:background .12s;white-space:nowrap;flex-shrink:0}'
      + '.vf-like:hover{background:#3da08a}'
      // chips KPI
      + '.vf-chips{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}'
      + '.vf-chip{background:#f4f7fc;border:1.5px solid #e2eaf5;border-radius:10px;padding:8px 16px;text-align:center;min-width:90px}'
      + '.vf-chip-lbl{font-size:10px;color:#9bb3d1;font-weight:700;text-transform:uppercase;letter-spacing:.04em}'
      + '.vf-chip-val{font-size:14px;font-weight:800;color:#1F4A85;margin-top:2px}'
      // tabs
      + '.vf-tabs{display:flex;gap:0;padding:0 24px;border-bottom:1px solid #eef2f8}'
      + '.vf-tab{padding:12px 20px;font:inherit;font-size:14px;font-weight:700;color:#9bb3d1;background:none;border:none;border-bottom:3px solid transparent;cursor:pointer;transition:all .12s;margin-bottom:-1px}'
      + '.vf-tab.on{color:#2a5ea9;border-bottom-color:#2a5ea9}'
      + '.vf-tab:hover{color:#2a5ea9}'
      // body
      + '.vf-body{padding:20px 24px}'
      // fiche : image + grille
      + '.vf-fiche{display:grid;grid-template-columns:300px 1fr;gap:20px;align-items:start}'
      + '.vf-img-wrap{border-radius:14px;overflow:hidden;background:#eef2f8;aspect-ratio:4/3;position:relative}'
      + '.vf-img-wrap img{width:100%;height:100%;object-fit:cover;display:block}'
      + '.vf-img-ph{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#c0cee0}'
      + '.vf-thumbs{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}'
      + '.vf-thumb{width:50px;height:36px;border-radius:6px;object-fit:cover;cursor:pointer;border:2px solid transparent;transition:border-color .12s}'
      + '.vf-thumb.on,.vf-thumb:hover{border-color:#2a5ea9}'
      + '.vf-grid{display:grid;grid-template-columns:1fr 1fr;gap:0}'
      + '.vf-field{padding:10px 0;border-bottom:1px solid #f1f5fb}'
      + '.vf-field:nth-last-child(-n+2){border-bottom:none}'
      + '.vf-field-lbl{font-size:11px;color:#9bb3d1;font-weight:700;text-transform:uppercase;letter-spacing:.03em;margin-bottom:3px}'
      + '.vf-field-val{font-size:14px;font-weight:700;color:#1F4A85}'
      // sections fiche détail
      + '.vf-sections{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:4px}'
      + '.vf-section{background:#f7f9fc;border:1.5px solid #e8eef7;border-radius:12px;padding:14px}'
      + '.vf-section-title{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#fff;background:#2a5ea9;padding:7px 12px;border-radius:7px;text-align:center;margin-bottom:12px}'
      + '.vf-row{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:.5px solid #eef2f8;font-size:12px}'
      + '.vf-row:last-child{border-bottom:none}'
      + '.vf-row-lbl{color:#9bb3d1;font-weight:600}'
      + '.vf-row-val{color:#1F4A85;font-weight:700;text-align:right}'
      // photos
      + '.vf-photos-header{display:flex;align-items:center;gap:10px;margin-bottom:16px}'
      + '.vf-photos-title{font-size:15px;font-weight:800;color:#1F4A85}'
      + '.vf-photo-actions{display:flex;gap:8px;margin-left:auto}'
      + '.vf-photo-btn{width:34px;height:34px;border-radius:8px;border:1.5px solid #e2eaf5;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#7a98c5;transition:all .12s}'
      + '.vf-photo-btn:hover{border-color:#2a5ea9;color:#2a5ea9}'
      + '.vf-photo-btn.del:hover{border-color:#e24b4a;color:#e24b4a}'
      + '.vf-photo-btn svg{width:16px;height:16px}'
      + '.vf-photo-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}'
      + '.vf-photo-item{border-radius:10px;overflow:hidden;aspect-ratio:4/3;background:#eef2f8;cursor:pointer;transition:transform .12s}'
      + '.vf-photo-item:hover{transform:scale(1.02)}'
      + '.vf-photo-item img{width:100%;height:100%;object-fit:cover;display:block}'
      // APV
      + '.vf-apv-empty{padding:30px;text-align:center;color:#9bb3d1;font-size:13px;font-weight:600}'
      + '.vf-apv-table{width:100%;border-collapse:collapse;font-size:12px}'
      + '.vf-apv-table th{background:#2a5ea9;color:#fff;font-weight:700;padding:8px 10px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.04em}'
      + '.vf-apv-table th:first-child{border-radius:8px 0 0 8px}.vf-apv-table th:last-child{border-radius:0 8px 8px 0}'
      + '.vf-apv-table td{padding:8px 10px;border-bottom:.5px solid #eef2f8}'
      + '.vf-apv-table tbody tr:hover td{background:#f7f9fc}'
      + '.vf-apv-total{margin-top:12px;text-align:right;font-size:13px;font-weight:700;color:#1F4A85}'
      + '@media(max-width:860px){.vf-fiche{grid-template-columns:1fr}.vf-sections{grid-template-columns:1fr 1fr}}'
      + '@media(max-width:600px){.vf-sections{grid-template-columns:1fr}.vf-head{padding:12px 48px 10px 14px}.vf-head-top{flex-wrap:wrap;gap:8px}.vf-head-right{gap:6px;max-width:100%}.vf-title{font-size:16px;line-height:1.2}.vf-sub{font-size:11px}.vf-price{font-size:15px}.vf-status{font-size:10px;padding:3px 8px}.vf-like{font-size:11px;padding:5px 11px}.vf-body{padding:12px 14px}.vf-tabs{padding:0 14px}.vf-tab{padding:9px 12px;font-size:12px}.vf-chips{gap:6px;margin-top:8px}.vf-chip{padding:5px 9px;font-size:11px}}'
      + '</style>';

    // ── header ──
    var headHtml = '<div class="vf-head">'
      + '<button type="button" class="vf-close" id="vf-close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" width="16" height="16"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button>'
      + '<div class="vf-head-top">'
      + '<div><div class="vf-title">' + marque + ' ' + version + '</div>'
      + '<div class="vf-sub">' + noVo + (noImmat ? ' · ' + noImmat : '') + ' · ' + esc(vin) + (site ? ' · ' + site : '') + '</div></div>'
      + '<div class="vf-head-right">'
      + '<div class="vf-price">' + esc(prix) + '</div>'
      + '<span class="vf-status ' + (isDisp ? 'dispo' : 'cm') + '">' + (isDisp ? 'Disponible à la vente' : 'Contremarqué') + '</span>'
      + '<button type="button" class="vf-like" id="vf-like">' + (odCreaPropaleSync() ? 'Like / P.Com' : 'Like') + '</button>'
      + '</div>'
      + '</div>';

    // chips KPI
    var ca = critair(row);
    headHtml += '<div class="vf-chips">'
      + vfChip('KMS', num(row.KMS) ? num(row.KMS).toLocaleString('fr-FR') + ' km' : '-')
      + vfChip('Carburant', esc(row.CARBURANT_DMS || '-'))
      + vfChip('Boîte', esc(row.BOITEV_EUROTAX || '-'))
      + vfChip('Carrosserie', esc(row.CARROSSERIE_EUROTAX || '-'))
      + '</div></div>';

    // ── tabs ──
    var tabsHtml = '<div class="vf-tabs">'
      + vfTab('fiche', 'Fiche VO', tab)
      + vfTab('photos', 'Photos', tab)
      + vfTab('apv', 'Historique véhicule', tab)
      + '</div>';

    // ── body selon onglet ──
    var bodyHtml = '<div class="vf-body">' + renderFicheTab(row, vin, ca) + '</div>';
    if (tab === 'photos') bodyHtml = '<div class="vf-body">' + renderPhotosTab() + '</div>';
    if (tab === 'apv') bodyHtml = '<div class="vf-body">' + renderApvTab() + '</div>';

    // ── assemblage ──
    var overlay = doc.createElement('div');
    overlay.id = 'vo-fiche-overlay';
    overlay.innerHTML = CSS + '<div id="vo-fiche-modal">' + headHtml + tabsHtml + bodyHtml + '</div>';
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) closeFichePopup(); });
    doc.body.appendChild(overlay);

    // bindings
    doc.getElementById('vf-close').addEventListener('click', closeFichePopup);
    var likeBtn = doc.getElementById('vf-like');
    if (likeBtn) likeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      openLikePopup();
    });
    doc.querySelectorAll('.vf-tab[data-tab]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        ficheState.tab = el.getAttribute('data-tab');
        if (ficheState.tab === 'photos' && !ficheState.photos && !ficheState.photosLoading) loadPhotos(ficheState.vin);
        if (ficheState.tab === 'apv' && !ficheState.apv && !ficheState.apvLoading) loadApv(ficheState.vin);
        renderFichePopup();
      });
    });
    // miniatures onglet Fiche : change image principale ET ouvre diaporama au clic
    doc.querySelectorAll('.vf-thumb[data-src]').forEach(function (el) {
      el.addEventListener('click', function () {
        var main = doc.getElementById('vf-main-img');
        if (main) { main.src = el.getAttribute('data-src'); }
        doc.querySelectorAll('.vf-thumb').forEach(function (t) { t.classList.remove('on'); });
        el.classList.add('on');
        openFicheDiaporama(Number(el.getAttribute('data-idx') || 0));
      });
    });
    // clic image principale ou miniature → diaporama inline
    var mainImg = doc.getElementById('vf-main-img');
    if (mainImg) mainImg.addEventListener('click', function () { openFicheDiaporama(0); });
    // Rebind photos si on est sur l'onglet photos (le DOM vient d'être recréé)
    if (ficheState.tab === 'photos') bindPhotos();
  }


  // ── Point d'entrée kanban → fiche VO ─────────────────────────────────────
  // Charge le véhicule depuis STOCKVO puis ouvre le popup fiche VO.
  async function kanOpenFicheVO(vin) {
    if (!vin) return;
    var supabase = ctx.supabase;
    var row = null;
    try {
      var r = await supabase.from('STOCKVO').select('*').eq('VIN', vin).limit(1);
      row = (r.data && r.data[0]) || { VIN: vin };
    } catch (e) { row = { VIN: vin }; }
    openFicheVO(vin, row);
  }

  // ─────────────────────────────────────────────────────────── diaporama inline fiche
  // Ferme le popup fiche, exécute fn(), puis rouvre quand la popup WeWeb est fermée.
  // WeWeb rend ses popups dans le front-document avec des z-index élevés.
  // On détecte la fermeture en surveillant l'overlay WeWeb (présence puis disparition).
  function withFicheClosed(fn) {
    var snap = { vin: ficheState.vin, row: ficheState.row, tab: ficheState.tab, photos: ficheState.photos, apv: ficheState.apv, apvDet: ficheState.apvDet };
    closeFichePopup();
    // Attend que le popup WeWeb soit visible, puis surveille sa fermeture
    var waitOpen = 0;
    var tiOpen = setInterval(function () {
      waitOpen++;
      // Cherche un overlay WeWeb ouvert (div pleine page avec fond semi-transparent)
      var wwOverlay = findWwOverlay();
      if (wwOverlay || waitOpen > 20) { // 20 × 50ms = 1s max d'attente
        clearInterval(tiOpen);
        if (!wwOverlay) { restoreFiche(snap); return; } // pas de popup WeWeb → rouvre direct
        // Attend la fermeture du popup WeWeb
        var tiClose = setInterval(function () {
          if (!doc.body.contains(wwOverlay) || wwOverlay.style.display === 'none' || parseFloat(getComputedStyle(wwOverlay).opacity) < 0.05) {
            clearInterval(tiClose);
            setTimeout(function () { restoreFiche(snap); }, 80);
          }
        }, 100);
      }
    }, 50);
    fn(); // Lance le workflow immédiatement
  }

  function findWwOverlay() {
    // Cherche un élément WeWeb qui ressemble à un overlay modal (fond semi-transparent pleine page)
    var all = doc.querySelectorAll('body > div, body > section');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.id === 'vo-fiche-overlay' || el.id === 'vo-fiche-modal') continue;
      var st = getComputedStyle(el);
      var pos = st.position;
      if ((pos === 'fixed' || pos === 'absolute') && parseFloat(st.opacity) > 0.1) {
        var bg = st.backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return el;
      }
    }
    // Fallback : cherche dans le front-document (WeWeb iframe)
    try {
      var fw = wwLib.getFrontWindow && wwLib.getFrontWindow();
      if (fw && fw.document && fw.document !== doc) {
        var fdAll = fw.document.querySelectorAll('body > div, body > section');
        for (var j = 0; j < fdAll.length; j++) {
          var fel = fdAll[j]; var fst = fw.getComputedStyle(fel);
          if ((fst.position === 'fixed' || fst.position === 'absolute') && parseFloat(fst.opacity) > 0.1) {
            var fbg = fst.backgroundColor;
            if (fbg && fbg !== 'rgba(0, 0, 0, 0)' && fbg !== 'transparent') return fel;
          }
        }
      }
    } catch (e) { }
    return null;
  }

  function restoreFiche(snap) {
    ficheState.vin = snap.vin; ficheState.row = snap.row; ficheState.tab = snap.tab;
    ficheState.photos = snap.photos; ficheState.apv = snap.apv; ficheState.apvDet = snap.apvDet;
    ficheState.photosLoading = false; ficheState.apvLoading = false;
    renderFichePopup();
    if (snap.tab === 'photos') bindPhotos();
  }

  // (ancienne openFicheDiaporama qui passait par le workflow WeWeb « Diaporama »
  //  RETIRÉE : elle était de toute façon écrasée par la version JS ci-dessous.)


  // ─────────────────────────────────────────────────────────────── Diaporama JS natif  // ─────────────────────────────────────────────────────────────── Diaporama JS natif (z-index contrôlé)
  function openFicheDiaporama(startIdx) {
    var urls = [];
    if (ficheState.photos && ficheState.photos.length) {
      urls = ficheState.photos.map(function (p) { return p.signedUrl; }).filter(Boolean);
    } else {
      urls = images(ficheState.row || {});
      if (!urls.length && mainImage(ficheState.row || {})) urls = [mainImage(ficheState.row || {})];
    }
    showDiaporama(urls, startIdx || 0);
  }

  // Diaporama 100% JS, rendu à partir d'une liste d'URLs. Remplace le workflow
  // WeWeb « Diaporama » et sa popup native : plus aucune dépendance à WeWeb.
  function showDiaporama(urls, startIdx) {
    if (!urls || !urls.length) return;
    var idx = startIdx || 0;
    var old = doc.getElementById('vf-diap-ov'); if (old) old.remove();
    function buildDiap() {
      var total = urls.length;
      var ov = doc.createElement('div'); ov.id = 'vf-diap-ov';
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:"Nunito Sans",system-ui,sans-serif';
      // Image principale
      var imgW = doc.createElement('div'); imgW.style.cssText = 'flex:1;display:flex;align-items:center;justify-content:center;width:100%;padding:48px 70px 10px;position:relative';
      var img = doc.createElement('img'); img.src = urls[idx]; img.style.cssText = 'max-width:100%;max-height:78vh;object-fit:contain;border-radius:8px;display:block;user-select:none';
      imgW.appendChild(img);
      // Compteur
      var ctr = doc.createElement('div'); ctr.style.cssText = 'position:absolute;top:12px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.12);color:rgba(255,255,255,.85);font-size:13px;font-weight:700;padding:4px 14px;border-radius:999px;white-space:nowrap';
      ctr.textContent = (idx + 1) + ' / ' + total; imgW.appendChild(ctr);
      // Bouton fermer
      var btnClose = doc.createElement('button'); btnClose.style.cssText = 'position:absolute;top:12px;right:16px;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.15);border:none;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2';
      btnClose.innerHTML = '✕'; btnClose.addEventListener('click', function () { ov.remove(); }); imgW.appendChild(btnClose);
      // Flèches
      if (total > 1) {
        var bL = doc.createElement('button'); bL.style.cssText = 'position:absolute;left:10px;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.15);border:none;color:#fff;font-size:26px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .12s' + (idx === 0 ? ';opacity:.3;pointer-events:none' : '');
        bL.innerHTML = '‹'; bL.addEventListener('click', function (e) { e.stopPropagation(); if (idx > 0) { idx--; refresh(); } }); imgW.appendChild(bL);
        var bR = doc.createElement('button'); bR.style.cssText = 'position:absolute;right:10px;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.15);border:none;color:#fff;font-size:26px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .12s' + (idx === total - 1 ? ';opacity:.3;pointer-events:none' : '');
        bR.innerHTML = '›'; bR.addEventListener('click', function (e) { e.stopPropagation(); if (idx < total - 1) { idx++; refresh(); } }); imgW.appendChild(bR);
      }
      ov.appendChild(imgW);
      // Miniatures
      if (total > 1) {
        var thumbRow = doc.createElement('div'); thumbRow.style.cssText = 'display:flex;gap:6px;padding:8px 16px 16px;overflow-x:auto;max-width:100%;justify-content:center;flex-shrink:0';
        urls.forEach(function (u, i) {
          var th = doc.createElement('img'); th.src = u; th.style.cssText = 'width:52px;height:38px;object-fit:cover;border-radius:6px;cursor:pointer;flex:0 0 auto;border:2.5px solid ' + (i === idx ? '#fff' : 'transparent') + ';opacity:' + (i === idx ? '1' : '0.55') + ';transition:all .12s';
          th.addEventListener('click', function (e) { e.stopPropagation(); idx = i; refresh(); }); thumbRow.appendChild(th);
        }); ov.appendChild(thumbRow);
      }
      ov.addEventListener('mousedown', function (e) { if (e.target === ov) ov.remove(); });
      return ov;
    }
    function refresh() { var old2 = doc.getElementById('vf-diap-ov'); if (old2) old2.remove(); doc.body.appendChild(buildDiap()); }
    // 08/10/2026 (recette Team Colin) : UN seul ecouteur clavier par diaporama.
    // Il etait pose dans buildDiap, donc a chaque photo affichee : apres trois
    // photos, une fleche avancait de quatre. Il se retire tout seul quand le
    // diaporama est ferme, quel que soit le moyen (croix, fond, Echap).
    var onKey = function (e) {
      if (!doc.getElementById('vf-diap-ov')) { doc.removeEventListener('keydown', onKey); return; }
      var total = urls.length;
      if (e.key === 'ArrowLeft' && idx > 0) { idx--; refresh(); }
      else if (e.key === 'ArrowRight' && idx < total - 1) { idx++; refresh(); }
      else if (e.key === 'Escape') { var o = doc.getElementById('vf-diap-ov'); if (o) o.remove(); doc.removeEventListener('keydown', onKey); }
    };
    if (doc.__vfDiapKey) doc.removeEventListener('keydown', doc.__vfDiapKey);
    doc.__vfDiapKey = onKey;
    doc.addEventListener('keydown', onKey);
    doc.body.appendChild(buildDiap());
  }

  // ─────────────────────────────────────────────────────────────── Popup Like / P.Com JS natif
  function openLikePopup() {
    var old = doc.getElementById('vf-like-ov'); if (old) old.remove();
    var row = ficheState.row || {}; var vin = ficheState.vin;
    // Met la variable fiche VO à jour pour que __vopMain la lise
    try { wwLib.wwVariable.updateValue(VAR_FICHE_VO_LOCAL, row); } catch (e) { }
    // Overlay
    var ov = doc.createElement('div'); ov.id = 'vf-like-ov';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(31,74,133,.5);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Nunito Sans",system-ui,sans-serif';
    // Modal
    var modal = doc.createElement('div'); modal.style.cssText = 'background:#fff;border-radius:18px;width:100%;max-width:960px;max-height:88vh;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 30px 80px rgba(31,74,133,.35)';
    // Header
    var hd = doc.createElement('div'); hd.style.cssText = 'padding:16px 22px;border-bottom:1px solid #eef2f8;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;background:#fff';
    var titleEl = doc.createElement('div'); titleEl.style.cssText = 'font-size:17px;font-weight:800;color:#1F4A85';
    titleEl.textContent = (odCreaPropaleSync() ? 'Like / Proposition commerciale — ' : 'Like — ') + (esc(row.MARQUE_DMS || '') + ' ' + esc(row.MODELE_DMS || '')).trim() + (vin ? ' (' + esc(vin) + ')' : '');
    var btnX = doc.createElement('button'); btnX.style.cssText = 'width:34px;height:34px;border-radius:50%;border:1.5px solid #e2eaf5;background:#fff;cursor:pointer;color:#7a98c5;display:flex;align-items:center;justify-content:center;font-size:18px';
    btnX.innerHTML = '✕'; btnX.addEventListener('click', function () { ov.remove(); });
    hd.appendChild(titleEl); hd.appendChild(btnX); modal.appendChild(hd);
    // Body : contient le picker
    var body = doc.createElement('div'); body.style.cssText = 'flex:1;overflow-y:auto;padding:20px 22px';
    var pickerRoot = doc.createElement('div'); pickerRoot.id = 'oropra-vo-client-picker';
    body.appendChild(pickerRoot); modal.appendChild(body);
    ov.appendChild(modal);
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) ov.remove(); });
    doc.body.appendChild(ov);
    // Lance le picker directement — PAS de workflow (évite le popup WeWeb natif)
    setTimeout(function () { vopBoot(); }, 60);
  }


  // ─────────────────────────────────────────────────────────── Picker Like / P.Com
  // Picker Like/P.Com — injecté dans le scope de vo_liste_v1.js
  // Transformé depuis (function __vopMain(){...})() vers function __vopMain(){...}
  function __vopMain() {

    const VO_VAR_ID = 'bcb187ac-e66e-4bfb-bc48-1b7b7dfda0ba';
    const SELECTED_CLIENT_VAR_ID = '55490583-c88b-4748-916e-4d203db07742';
    const PROPALE_VAR_ID = 'aac565e9-ad32-4f81-bf8d-adb611322e62';
    const LOOKUP_VAR_ID = 'cced74ab-5a0a-418d-9479-2366e05a8754';
    const NPAI_VAR_ID = '7e24f595-e1fd-4257-99f4-76f179032788';
      const WF_GET_FICHE = '53250f54-d14c-4622-baf4-0b89064316b6';
    const PAGE_FICHE_ID = '259f1951-a2d4-4b90-ac83-0b3febe1d4ec';
    const PAGE_PROPO_VO = '8c7d5738-4d1f-4047-b101-814651576678';
    const PAGE_PROPO_VO_UPDATE = 'efb6187d-2330-4392-86ed-bc5ad2489fed';
    const TAB_LIKE = 1;
    const SITE_TABLE = 'SITE';
    const SITE_ID_COL = 'ID_SITE';
    const SITE_AFFAIRE_COL = 'ID_AFFAIRE';
    const GEOPF_ENDPOINT = 'https://data.geopf.fr/geocodage/search';
    const EDGE_FN_SIRENE_SEARCH = 'sirene-search';
    const EDGE_FN_SIRENE_UPSERT = 'sirene-upsert';
    const PAGE_SIZE = 10;

    const vopDoc = doc;
    function getRoot() { return vopDoc.getElementById('oropra-vo-client-picker'); }

    if (!getRoot()) { console.warn('[vop] #oropra-vo-client-picker not found'); return; }

    let userConnected = wwLib.getFrontWindow().oropraUser; if (Array.isArray(userConnected)) userConnected = userConnected[0]; userConnected = userConnected || {};
    const viewerId = userConnected.ID_User;

    function readVar(id) { try { return wwLib.wwVariable.getValue(id); } catch (e) { return null; } }
    const lookup = Array.isArray(readVar(LOOKUP_VAR_ID)) ? readVar(LOOKUP_VAR_ID) : [];
    const civilitesP = lookup.filter(x => x.multivu === 0);
    const typesS = lookup.filter(x => x.multivu === 1);
    const npaiOptionsRaw = readVar(NPAI_VAR_ID);
    const npaiOptions = Array.isArray(npaiOptionsRaw) && npaiOptionsRaw.length ? npaiOptionsRaw : ['Aucun', 'NPAI', 'Décédé'];

    const vo = readVar(VO_VAR_ID) || {};

    const emptyP = () => ({ NOM: '', PRENOM: '', EMAIL: '', IDVu: '', tel: '', ville: '', cp: '', birthMin: '', birthMax: '', CSP: '', marque: '' });
    const emptyS = () => ({ SIRET: '', NOM: '', EMAIL: '', IDVu: '' });

    const state = window.__vop || {};
    state.activeTab = 'particulier';
    state.showMore = false;
    state.filters = { particulier: emptyP(), societe: emptyS() };
    state.page = 1;
    state.results = [];
    state.totalCount = 0;
    state.loading = false;
    state.searched = false;
    state.error = null;
    state.modal = null;
    state.busy = false;
    state.busyError = null;
    (function preselect() {
      const cur = readVar(SELECTED_CLIENT_VAR_ID);
      if (cur && typeof cur === 'object' && cur.IDVu != null) {
        const c = JSON.parse(JSON.stringify(cur));
        delete c.full_count;
        state.selectedClient = c;
      } else { state.selectedClient = null; }
    })();
    window.__vop = state;

    function vopEsc(s) {
      if (s == null) return '';
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function cleanDigits(s) { return s == null ? '' : String(s).replace(/\D/g, ''); }
    function cleanEmail(s) { return s == null ? '' : String(s).trim().toLowerCase(); }
    function isValidEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s).trim()); }
    function isValidMobile(s) { const d = cleanDigits(s); return /^(0[67]\d{8}|33[67]\d{8})$/.test(d); }
    function isValidFixe(s) { const d = cleanDigits(s); return /^(0[1-589]\d{8}|33[1-589]\d{8})$/.test(d); }
    function clientFullName(c) {
      if (!c) return '';
      const soc = c.idmultivu === 1 || c.idmultivu === '1';
      return soc ? [c.CIVILITE, c.NOM].filter(Boolean).join(' ') : [c.CIVILITE, c.PRENOM, c.NOM].filter(Boolean).join(' ');
    }
    function _writeVar(varId, value) {
      try { wwLib.wwVariable.updateValue(varId, value); return; } catch (e) { }
    }
    const PAGE_PATHS = {
      '259f1951-a2d4-4b90-ac83-0b3febe1d4ec': '/fr/fiche-client',
      '8c7d5738-4d1f-4047-b101-814651576678': '/fr/propo-vo-create',
      'efb6187d-2330-4392-86ed-bc5ad2489fed': '/fr/propo-vo-update'
    };
    function inEditor() { try { return window.self !== window.top; } catch (e) { return true; } }
    function goToPage(pageId) {
      if (inEditor()) {
        // Éditeur : UID uniquement (chemin se résoudrait sur l'origine éditeur → poupées russes)
        try { wwLib.wwApp.goTo(pageId); return; } catch (e) { }
        try { wwLib.goTo(pageId); } catch (e) { }
      } else {
        // Prod : chemin URL propre (/fr/...) — l'UID en prod = route inexistante → page vide
        const path = PAGE_PATHS[pageId];
        if (path) { try { wwLib.goTo(path); return; } catch (e) { } }
        try { wwLib.wwApp.goTo(pageId); } catch (e) { }
      }
    }

    async function lookupAffaire(idSite) {
      if (idSite == null) return null;
      try {
        const supabase = ctx.supabase;
        const { data } = await supabase.from(SITE_TABLE).select(SITE_AFFAIRE_COL).eq(SITE_ID_COL, idSite).limit(1).maybeSingle();
        return (data && data[SITE_AFFAIRE_COL] != null) ? Number(data[SITE_AFFAIRE_COL]) : null;
      } catch (e) { return null; }
    }

    async function upsertClientStock(client) {
      const vin = vo.VIN;
      if (!vin || client.IDVu == null) return;
      const supabase = ctx.supabase;
      const idClient = Number(client.IDVu);
      const now = new Date().toISOString();
      const { data: existing } = await supabase.from('CLIENT_STOCK').select('id_client_stock').eq('ID_CLIENT', idClient).eq('VIN', vin).limit(1).maybeSingle();
      if (existing) {
        await supabase.from('CLIENT_STOCK').update({ Status: 'interested', update_date: now }).eq('id_client_stock', existing.id_client_stock);
        return;
      }
      const { data: maxRow } = await supabase.from('CLIENT_STOCK').select('id_client_stock').order('id_client_stock', { ascending: false }).limit(1).maybeSingle();
      const nextId = (maxRow && maxRow.id_client_stock != null ? Number(maxRow.id_client_stock) : 0) + 1;
      const idAffaire = await lookupAffaire(vo.IDSITE);
      await supabase.from('CLIENT_STOCK').insert({
        id_client_stock: nextId, ID_CLIENT: idClient, VIN: vin, Status: 'interested',
        NomModele: vo.MODELE_DMS || null, VERSION: vo.VERSION_EUROTAX || null, IMMAT: vo.NO_IMMAT || null,
        MARQUE: vo.MARQUE_DMS || null, ID_AFFAIRE: idAffaire, ID_USER: viewerId != null ? Number(viewerId) : null,
        TYPE_STOCK: 'VO', DT_PMEC: vo.D_1MEC || null, creation_date: now, update_date: now
      });
    }

    async function findActivePropale(client) {
      const vin = vo.VIN;
      if (!vin || client.IDVu == null || viewerId == null) return null;
      try {
        const supabase = ctx.supabase;
        const { data, error } = await supabase
          .from('PROPALE_BDC')
          .select('id_propale_bdc')
          .eq('VIN', vin)
          .eq('id_client_vu', Number(client.IDVu))
          .eq('id_user_creation', Number(viewerId))
          .not('status', 'in', '("draft","win","lose")')
          .neq('Archived', true)
          .limit(1)
          .maybeSingle();
        if (error) { console.warn('[vop] findActivePropale', error.message); return null; }
        return data || null;
      } catch (e) { console.warn('[vop] findActivePropale catch', e); return null; }
    }

    function setBusy(v, err) { state.busy = v; state.busyError = err || null; render(); }

    async function doLike() {
      if (!state.selectedClient || state.busy) return;
      setBusy(true);
      try {
        const client = state.selectedClient;
        _writeVar(SELECTED_CLIENT_VAR_ID, Object.assign({}, client));
        await upsertClientStock(client);
        // (client déjà écrit dans SELECTED_CLIENT_VAR_ID ci-dessus -> fiche-shell recharge)
        // Ferme popup Like ET popup Fiche VO
        const ovLike = vopDoc.getElementById('vf-like-ov'); if (ovLike) ovLike.remove();
        const ovFiche = vopDoc.getElementById('vo-fiche-overlay'); if (ovFiche) ovFiche.remove();
        // Onglet demandé (TAB_LIKE = 1) via le global lu par fiche-shell
        try { const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; w.__odFicheTab = TAB_LIKE; } catch (e) { }
        goToPage(PAGE_FICHE_ID);
      } catch (e) { setBusy(false, e.message || String(e)); }
    }

    async function doPcom() {
      if (!state.selectedClient || state.busy) return;
      if (!(await odCreaPropale(ctx.supabase))) return;   // propositions créées dans BACS
      setBusy(true);
      try {
        const client = state.selectedClient;
        console.log('[vop] doPcom start', { client: client.IDVu, vin: vo.VIN });
        _writeVar(SELECTED_CLIENT_VAR_ID, Object.assign({}, client));
        console.log('[vop] doPcom writeVar OK');
        await upsertClientStock(client);
        console.log('[vop] doPcom upsertClientStock OK');
        const propale = await findActivePropale(client);
        console.log('[vop] doPcom findActivePropale OK', propale);
        // Ferme les popups
        const ovLike = vopDoc.getElementById('vf-like-ov'); if (ovLike) ovLike.remove();
        const ovFiche = vopDoc.getElementById('vo-fiche-overlay'); if (ovFiche) ovFiche.remove();
        console.log('[vop] doPcom popups fermés, navigation vers', propale ? PAGE_PROPO_VO_UPDATE : PAGE_PROPO_VO);
        if (propale && propale.id_propale_bdc != null) {
          _writeVar(PROPALE_VAR_ID, Number(propale.id_propale_bdc));
          goToPage(PAGE_PROPO_VO_UPDATE);
        } else {
          goToPage(PAGE_PROPO_VO);
        }
        console.log('[vop] doPcom goToPage appelé');
      } catch (e) {
        console.error('[vop] doPcom ERREUR', e);
        setBusy(false, 'Erreur : ' + (e.message || String(e)));
      }
    }

    function buildQuery(supabase) {
      const tab = state.activeTab;
      const f = state.filters[tab];
      let q = supabase.from('CLIENT').select('*', { count: 'exact' });
      q = q.eq('idmultivu', tab === 'societe' ? 1 : 0);
      if (tab === 'particulier') {
        if (f.NOM) q = q.ilike('NOM', `%${f.NOM}%`);
        if (f.PRENOM) q = q.ilike('PRENOM', `%${f.PRENOM}%`);
        if (f.EMAIL) q = q.ilike('EMAIL', `%${f.EMAIL}%`);
        if (f.IDVu) q = q.eq('IDVu', Number(f.IDVu));
        if (f.tel) q = q.or(`TEl_MOB.ilike.%${f.tel}%,TEL_FIXE.ilike.%${f.tel}%`);
        if (f.ville) q = q.ilike('ville', `%${f.ville}%`);
        if (f.cp) q = q.ilike('code_postal', `${f.cp}%`);
        if (f.birthMin) q = q.gte('BIRTHDAY', f.birthMin);
        if (f.birthMax) q = q.lte('BIRTHDAY', f.birthMax);
        if (f.CSP) q = q.ilike('CSP', `%${f.CSP}%`);
        if (f.marque) q = q.ilike('MARQUE_CLIENT_VEHICULE', `%${f.marque}%`);
      } else {
        if (f.SIRET) { const c = cleanDigits(f.SIRET); if (c) q = q.eq('SIRET', c); }
        if (f.NOM) q = q.ilike('NOM', `%${f.NOM}%`);
        if (f.EMAIL) q = q.ilike('EMAIL', `%${f.EMAIL}%`);
        if (f.IDVu) q = q.eq('IDVu', Number(f.IDVu));
      }
      const start = (state.page - 1) * PAGE_SIZE;
      q = q.order('NOM', { ascending: true, nullsFirst: false }).range(start, start + PAGE_SIZE - 1);
      return q;
    }

    async function runSearch() {
      state.loading = true; state.searched = true; render();
      try {
        const supabase = ctx.supabase;
        const { data, error, count } = await buildQuery(supabase);
        if (error) throw error;
        state.results = data || []; state.totalCount = count || 0; state.error = null;
      } catch (e) { state.error = e.message || String(e); state.results = []; state.totalCount = 0; }
      state.loading = false; render();
    }

    function clearFilters() {
      state.filters[state.activeTab] = state.activeTab === 'particulier' ? emptyP() : emptyS();
      state.page = 1; state.results = []; state.totalCount = 0; state.searched = false; state.error = null; render();
    }
    function changeTab(tab) {
      if (state.activeTab === tab) return;
      state.activeTab = tab; state.page = 1; state.results = []; state.totalCount = 0;
      state.searched = false; state.error = null; state.showMore = false; render();
    }
    function pickClient(row) { state.selectedClient = Object.assign({}, row); render(); }
    function changePage(p) {
      const total = Math.max(1, Math.ceil(state.totalCount / PAGE_SIZE));
      if (p < 1 || p > total || p === state.page) return;
      state.page = p; runSearch();
    }
    function buildPagerItems(current, total) {
      if (total <= 1) return [];
      if (total <= 7) { const a = []; for (let i = 1; i <= total; i++) a.push({ page: i }); return a; }
      const set = new Set([1, total, current]);
      if (current > 1) set.add(current - 1);
      if (current < total) set.add(current + 1);
      const arr = Array.from(set).sort((a, b) => a - b);
      const out = []; let prev = 0;
      for (const p of arr) { if (p > prev + 1) out.push({ ellipsis: true }); out.push({ page: p }); prev = p; }
      return out;
    }

    function openCreateModal() {
      const f = state.filters[state.activeTab];
      const isSoc = state.activeTab === 'societe';
      state.modal = {
        isSoc, saving: false, error: null, duplicate: null,
        addressQuery: '', addressSuggestions: [], addressLoading: false,
        siretQuery: isSoc && f.SIRET ? cleanDigits(f.SIRET) : '', siretSuggestions: [], siretLoading: false,
        data: {
          CIVILITE: '', NOM: f.NOM || '', PRENOM: !isSoc ? (f.PRENOM || '') : '',
          BIRTHDAY: '', EMAIL: f.EMAIL || '', TEl_MOB: !isSoc ? (f.tel || '') : '', TEL_FIXE: '',
          ADRESSE: '', code_postal: !isSoc ? (f.cp || '') : '', ville: !isSoc ? (f.ville || '') : '',
          code_insee: '', lat: null, lon: null, adresse_label: '', adresse_source: 'manual',
          adresse_status: null, adresse_score: null, adresse_ban: null,
          STOP_COM: false, NPAI: 'Aucun', CSP: '', PROFESSION: '', LOISIR: '',
          MARQUE_CLIENT_VEHICULE: '', MODELE_CLIENT_VEHICULE: '', ANNEE_CLIENT_VEHICULE: '',
          KM_CLIENT_VEHICULE: '', KM_MOY: '', COMMENTAIRE: '',
          SIRET: isSoc && f.SIRET ? cleanDigits(f.SIRET) : '', idmultivu: isSoc ? 1 : 0
        }
      };
      render();
    }
    function closeModal() { state.modal = null; render(); }
    function updateModalField(field, value) { if (state.modal) state.modal.data[field] = value; }

    function validateModal() {
      if (!state.modal) return null;
      const d = state.modal.data; const isSoc = state.modal.isSoc; const errors = [];
      if (isSoc) {
        if (!cleanDigits(d.SIRET) || cleanDigits(d.SIRET).length !== 14) errors.push('Le SIRET doit comporter 14 chiffres.');
        if (!d.NOM || !String(d.NOM).trim()) errors.push('La raison sociale est obligatoire.');
      } else {
        if (!d.CIVILITE) errors.push('La civilité est obligatoire.');
        if (!d.NOM || !String(d.NOM).trim()) errors.push('Le nom est obligatoire.');
        if (!d.PRENOM || !String(d.PRENOM).trim()) errors.push('Le prénom est obligatoire.');
        if (!d.TEl_MOB) errors.push('Le téléphone portable est obligatoire.');
        else if (!isValidMobile(d.TEl_MOB)) errors.push('Téléphone portable invalide (06/07).');
        if (!d.EMAIL) errors.push("L'email est obligatoire.");
        else if (!isValidEmail(d.EMAIL)) errors.push("Email invalide.");
      }
      if (d.TEL_FIXE && !isValidFixe(d.TEL_FIXE)) errors.push('Téléphone fixe invalide.');
      if (isSoc && d.TEl_MOB && !isValidMobile(d.TEl_MOB)) errors.push('Téléphone portable invalide.');
      if (isSoc && d.EMAIL && !isValidEmail(d.EMAIL)) errors.push('Email invalide.');
      return errors.length ? errors : null;
    }

    async function checkDuplicates() {
      if (!state.modal) return null;
      await chargerDoublons();
      const od = window.oropraDoublons;
      if (!od) return null;
      return od.check(ctx.supabase, state.modal.data, { societe: state.modal.isSoc });
    }
    function dismissDuplicate() { if (state.modal) { state.modal.duplicate = null; state.modal.dupAck = false; } render(); }
    async function viewDuplicate(ev) {
      const id = ev && ev.currentTarget && ev.currentTarget.getAttribute('data-od-idvu');
      if (!id) return;
      const { data } = await ctx.supabase.from('CLIENT').select('*').eq('IDVu', Number(id)).maybeSingle();
      if (data) { state.selectedClient = Object.assign({}, data); state.modal = null; }
      render();
    }
    async function saveAnyway() {
      if (!state.modal) return;
      const cands = state.modal.duplicate ? state.modal.duplicate.candidats.slice() : [];
      state.modal.dupAck = true; state.modal.duplicate = null; state.__dupEnAttente = cands;
      await saveCreation();
    }

    async function saveCreation() {
      if (!state.modal) return;
      const errs = validateModal();
      if (errs) { state.modal.error = errs.join(' '); state.modal.duplicate = null; render(); return; }
      state.modal.saving = true; state.modal.error = null; state.modal.duplicate = null; render();
      try {
        const dup = await checkDuplicates();
        if (dup) { state.modal.duplicate = dup; state.modal.saving = false; render(); return; }
        const supabase = ctx.supabase;
        const now = new Date().toISOString();
        const isSoc = state.modal.isSoc;
        const siteApi = window.oropraSite || null;
        const idSite = siteApi && siteApi.getSiteId ? siteApi.getSiteId() : null;
        if (idSite == null) { state.modal.saving = false; state.modal.error = "Aucun site sélectionné (choisissez un site en haut à droite)."; render(); return; }
        const payload = Object.assign({}, state.modal.data, {
          CreationDate: now, UpdateDate: now,
          ID_VENDEUR_CREATION: viewerId != null ? String(viewerId) : null,
          ID_VENDEUR_UPDATE: viewerId != null ? String(viewerId) : null,
          adresse_checked_at: state.modal.data.adresse_status === 'verified' ? now : null,
          CP_VILLE: [state.modal.data.code_postal, state.modal.data.ville].filter(Boolean).join(' ')
        });
        if (payload.TEl_MOB) payload.TEl_MOB = cleanDigits(payload.TEl_MOB);
        if (payload.TEL_FIXE) payload.TEL_FIXE = cleanDigits(payload.TEL_FIXE);
        if (payload.EMAIL) payload.EMAIL = cleanEmail(payload.EMAIL);
        ['ANNEE_CLIENT_VEHICULE', 'KM_CLIENT_VEHICULE', 'KM_MOY', 'SIRET', 'adresse_score'].forEach(k => {
          if (payload[k] === '' || payload[k] == null) payload[k] = null;
          else if (k === 'adresse_score') payload[k] = Number(payload[k]);
          else payload[k] = Number(cleanDigits(payload[k])) || null;
        });
        if (payload.BIRTHDAY === '') payload.BIRTHDAY = null;
        const _od = window.oropraDoublons; if (_od) _od.nettoyerPayload(payload);
        delete payload.IDVu;
        // v66 : création suivie One Data + BACS (oropra-bacs-client). Repli sur
        // l'appel direct si le module partagé ne se charge pas : la base exige
        // de toute façon que BACS soit ouvert chez le vendeur.
        const _bc = await (window.__odBacsClientPret || (window.__odBacsClientPret = new Promise(function (ok) {
              if (window.oropraBacsClient && window.oropraBacsClient.version >= 7) return ok(window.oropraBacsClient);
              var sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@oropra-bacs-client-v7/oropra-bacs-client.js'; sc.async = true;
              sc.onload = function () { ok(window.oropraBacsClient || null); };
              sc.onerror = function () { window.__odBacsClientPret = null; ok(null); };
              document.head.appendChild(sc);
            })));
        const { data: creation, error } = _bc
          ? await _bc.creer(supabase, { p_payload: payload, p_id_site: idSite, p_id_user: viewerId != null ? Number(viewerId) : null })
          : await supabase.rpc('client_creer', { p_payload: payload, p_id_site: idSite, p_id_user: viewerId != null ? Number(viewerId) : null });
        if (error) throw error;
        const inserted = creation && creation.client ? creation.client : null;
        if (!inserted) throw new Error('création : aucune fiche renvoyée');
        if (state.__dupEnAttente && state.__dupEnAttente.length && _od) { for (const c of state.__dupEnAttente) { if (c.id_client == null || Number(c.id_client) === Number(inserted.IDVu)) continue; try { await _od.signaler(ctx.supabase, inserted.IDVu, [c]); } catch(e){} } state.__dupEnAttente = null; }
        if (isSoc && payload.SIRET) {
          try { await supabase.functions.invoke(EDGE_FN_SIRENE_UPSERT, { body: { siret: String(inserted.SIRET), idvu: String(inserted.IDVu), setPrimary: true } }); } catch (e) { }
        }
        state.selectedClient = Object.assign({}, inserted);
        state.modal = null; render();
      } catch (e) { state.modal.saving = false; state.modal.error = e.message || String(e); render(); }
    }

    async function inseeSearchAddress(query) {
      const url = `${GEOPF_ENDPOINT}?q=${encodeURIComponent(query)}&limit=8`;
      const r = await fetch(url); if (!r.ok) throw new Error('Geocoding ' + r.status);
      const json = await r.json();
      return (json?.features || []).map(f => ({ label: f?.properties?.label || '', value: f?.properties?.id || '', raw: f })).filter(o => o.label && o.value);
    }
    let addressDebounce = null;
    function onAddressInput(query) {
      if (!state.modal) return;
      state.modal.addressQuery = query; state.modal.data.ADRESSE = query;
      state.modal.data.adresse_source = 'manual'; state.modal.data.adresse_status = null;
      if (!query || query.length < 4) { state.modal.addressSuggestions = []; render(); return; }
      if (addressDebounce) clearTimeout(addressDebounce);
      addressDebounce = setTimeout(async () => {
        state.modal.addressLoading = true; render();
        try { state.modal.addressSuggestions = await inseeSearchAddress(query); } catch (e) { state.modal.addressSuggestions = []; }
        state.modal.addressLoading = false; render();
      }, 350);
    }
    function applyAddressSuggestion(s) {
      if (!state.modal) return;
      const p = (s.raw && s.raw.properties) || {};
      const c = (s.raw && s.raw.geometry && s.raw.geometry.coordinates) || [];
      Object.assign(state.modal.data, {
        ADRESSE: p.name || p.label || '', code_postal: p.postcode || '', ville: p.city || '',
        code_insee: p.citycode || '', lat: c[1] != null ? Number(c[1]) : null, lon: c[0] != null ? Number(c[0]) : null,
        adresse_label: p.label || '', adresse_source: 'ban', adresse_status: 'verified',
        adresse_score: p.score != null ? Number(p.score) : null, adresse_ban: s.raw || null
      });
      state.modal.addressSuggestions = []; state.modal.addressQuery = p.label || ''; render();
    }
    async function inseeSearchSiret(query) {
      const supabase = ctx.supabase;
      const qs = new URLSearchParams({ query, limit: '8', activeOnly: 'false' }).toString();
      const { data, error } = await supabase.functions.invoke(`${EDGE_FN_SIRENE_SEARCH}?${qs}`, { method: 'GET' });
      if (error) throw error;
      return (data && data.items) || [];
    }
    let siretDebounce = null;
    function onSiretInput(query) {
      if (!state.modal) return;
      state.modal.siretQuery = query;
      const onlyDigits = cleanDigits(query);
      if (onlyDigits === query.replace(/\s/g, '')) state.modal.data.SIRET = onlyDigits;
      if (!query || query.length < 2) { state.modal.siretSuggestions = []; render(); return; }
      if (siretDebounce) clearTimeout(siretDebounce);
      siretDebounce = setTimeout(async () => {
        state.modal.siretLoading = true; render();
        try { state.modal.siretSuggestions = await inseeSearchSiret(query); } catch (e) { state.modal.siretSuggestions = []; state.modal.error = e.message || String(e); }
        state.modal.siretLoading = false; render();
      }, 400);
    }
    function applySiretSuggestion(item) {
      if (!state.modal) return;
      const t = typesS.find(x => String(x.code) === String(item.categorie_juridique_code));
      Object.assign(state.modal.data, {
        SIRET: cleanDigits(item.siret), NOM: item.raison_sociale || state.modal.data.NOM,
        CIVILITE: t ? t.libelle_court : state.modal.data.CIVILITE,
        ADRESSE: item.adresse_ligne1 || '', code_postal: item.code_postal || '', ville: item.commune || '',
        adresse_label: item.adresse || '', adresse_source: 'sirene', adresse_status: 'verified',
        adresse_score: null, code_insee: '', lat: null, lon: null
      });
      state.modal.siretSuggestions = []; state.modal.siretQuery = cleanDigits(item.siret);
      state.modal.addressQuery = item.adresse || item.adresse_ligne1 || ''; render();
    }

    const VOP_ICON_P = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
    const VOP_ICON_S = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 21V12h6v9"/></svg>';
    const VOP_ICON_MOB = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/></svg>';
    const VOP_ICON_FIXE = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
    const VOP_ICON_PLUS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>';
    const VOP_ICON_MINUS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="8" y1="12" x2="16" y2="12"/></svg>';
    const VOP_ICON_REFRESH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';
    const VOP_ICON_SEARCH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
    const VOP_ICON_CLOSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    const VOP_ICON_WARN = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17"/></svg>';
    const VOP_ICON_HEART = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>';
    const VOP_ICON_DOC = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>';
    const VOP_ICON_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

    const VOP_STYLE = `<style id="vop-style">
  #oropra-vo-client-picker{font-family:"Nunito Sans",system-ui,sans-serif;color:#2a5ea9;display:flex;flex-direction:column;height:100%}
  #oropra-vo-client-picker *{box-sizing:border-box}
  #oropra-vo-client-picker .vop-body{overflow-y:auto;flex:1;padding:2px}
  #oropra-vo-client-picker .vop-selected{background:#eef9f5;border:1px solid #b6e3d6;border-radius:10px;padding:14px 16px;margin-bottom:16px;display:flex;align-items:flex-start;gap:12px}
  #oropra-vo-client-picker .vop-selected.is-empty{background:#fdf2dd;border-color:#f5c785}
  #oropra-vo-client-picker .vop-selected-icon{flex:0 0 auto;width:34px;height:34px;border-radius:50%;background:#53bda7;color:#fff;display:flex;align-items:center;justify-content:center}
  #oropra-vo-client-picker .vop-selected.is-empty .vop-selected-icon{background:#fac055}
  #oropra-vo-client-picker .vop-selected-label{font-size:10px;text-transform:uppercase;letter-spacing:.4px;color:#3d8a76;font-weight:700;margin-bottom:3px}
  #oropra-vo-client-picker .vop-selected.is-empty .vop-selected-label{color:#a65f00}
  #oropra-vo-client-picker .vop-selected-name{font-size:15px;font-weight:700;color:#2a5ea9}
  #oropra-vo-client-picker .vop-selected-detail{font-size:12px;color:#5a7ba8;margin-top:3px}
  #oropra-vo-client-picker .vop-tabs{display:flex;border-bottom:1px solid #e3edf9;margin-bottom:16px}
  #oropra-vo-client-picker .vop-tab{display:inline-flex;align-items:center;gap:8px;padding:11px 16px;cursor:pointer;color:#acc5e4;font-size:13px;font-weight:600;border:none;background:none;border-bottom:2px solid transparent;margin-bottom:-1px;font-family:inherit}
  #oropra-vo-client-picker .vop-tab.is-active{color:#53bda7;border-bottom-color:#53bda7}
  #oropra-vo-client-picker .vop-form{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 14px;margin-bottom:12px}
  #oropra-vo-client-picker .vop-field{display:flex;flex-direction:column}
  #oropra-vo-client-picker .vop-label{font-size:11px;color:#7a98c5;margin-bottom:4px;text-transform:uppercase;letter-spacing:.4px;font-weight:600}
  #oropra-vo-client-picker .vop-input{border:1.5px solid #e2eaf5;border-radius:8px;padding:9px 11px;font-size:13px;color:#1F4A85;outline:none;background:#fff;font-family:inherit;width:100%;transition:border-color .12s}
  #oropra-vo-client-picker .vop-input:focus{border-color:#2a5ea9}
  #oropra-vo-client-picker .vop-input::placeholder{color:#acc5e4}
  #oropra-vo-client-picker select.vop-input{cursor:pointer;appearance:none}
  #oropra-vo-client-picker .vop-toolbar{display:flex;align-items:center;justify-content:space-between;margin:12px 0;gap:12px;flex-wrap:wrap}
  #oropra-vo-client-picker .vop-tsec{display:flex;align-items:center;flex:1}
  #oropra-vo-client-picker .vop-tsec.right{justify-content:flex-end}
  #oropra-vo-client-picker .vop-more{display:inline-flex;align-items:center;gap:6px;color:#2a5ea9;font-size:13px;cursor:pointer;background:none;border:none;font-family:inherit;font-weight:600}
  #oropra-vo-client-picker .vop-pager{display:inline-flex;align-items:center;gap:2px}
  #oropra-vo-client-picker .vop-pager-item{padding:6px 10px;cursor:pointer;color:#2a5ea9;font-size:13px;border-radius:6px;background:none;border:none;font-family:inherit;min-width:28px;font-weight:600}
  #oropra-vo-client-picker .vop-pager-item.is-active{background:#eef4fc}
  #oropra-vo-client-picker .vop-pager-item:disabled{color:#cad6e5;cursor:not-allowed}
  #oropra-vo-client-picker .vop-btns{display:flex;gap:8px}
  #oropra-vo-client-picker .vop-btn{padding:9px 16px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;border:1.5px solid transparent;outline:none;font-family:inherit;display:inline-flex;align-items:center;gap:6px}
  #oropra-vo-client-picker .vop-btn-primary{background:#2a5ea9;color:#fff;border-color:#2a5ea9}
  #oropra-vo-client-picker .vop-btn-primary:hover{background:#1F4A85}
  #oropra-vo-client-picker .vop-btn-ghost{background:transparent;color:#2a5ea9;border-color:#e2eaf5}
  #oropra-vo-client-picker .vop-btn-ghost:hover{border-color:#2a5ea9}
  #oropra-vo-client-picker .vop-table{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}
  #oropra-vo-client-picker .vop-table thead th{background:#f4f7fc;padding:9px 12px;text-align:left;color:#2a5ea9;font-weight:700;font-size:11px;text-transform:uppercase;letter-spacing:.04em}
  #oropra-vo-client-picker .vop-table tbody tr{border-bottom:1px solid #f0f4fa;cursor:pointer;transition:background .1s}
  #oropra-vo-client-picker .vop-table tbody tr:hover{background:#f7fafd}
  #oropra-vo-client-picker .vop-table tbody tr.is-picked{background:#eef9f5}
  #oropra-vo-client-picker .vop-table tbody tr.is-picked td:first-child{box-shadow:inset 3px 0 0 #53bda7}
  #oropra-vo-client-picker .vop-table td{padding:12px;color:#2a5ea9;vertical-align:middle}
  #oropra-vo-client-picker .vop-tel-row{display:flex;align-items:center;gap:5px;font-size:12px}
  #oropra-vo-client-picker .vop-pick-dot{width:22px;height:22px;border-radius:50%;border:2px solid #e2eaf5;display:inline-flex;align-items:center;justify-content:center;color:transparent}
  #oropra-vo-client-picker tr.is-picked .vop-pick-dot{border-color:#53bda7;background:#53bda7;color:#fff}
  #oropra-vo-client-picker .vop-empty{padding:36px;text-align:center;color:#9bb3d1;font-size:13px;font-weight:600}
  #oropra-vo-client-picker .vop-footer{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:14px 4px 4px;border-top:1px solid #eef2f8;margin-top:8px;flex-shrink:0}
  #oropra-vo-client-picker .vop-footer-err{flex:1;color:#e24b4a;font-size:12px;font-weight:600}
  #oropra-vo-client-picker .vop-act{padding:10px 22px;border-radius:999px;font-size:14px;font-weight:700;cursor:pointer;border:1.5px solid transparent;outline:none;font-family:inherit;display:inline-flex;align-items:center;gap:8px;transition:all .12s}
  #oropra-vo-client-picker .vop-act-like{background:#fff;color:#e24b4a;border-color:#e24b4a}
  #oropra-vo-client-picker .vop-act-like:hover:not(:disabled){background:#fcebeb}
  #oropra-vo-client-picker .vop-act-pcom{background:#2a5ea9;color:#fff;border-color:#2a5ea9}
  #oropra-vo-client-picker .vop-act-pcom:hover:not(:disabled){background:#1F4A85}
  #oropra-vo-client-picker .vop-act:disabled{opacity:.4;cursor:not-allowed}
  #oropra-vo-client-picker .vop-spinner{display:inline-block;width:13px;height:13px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:vop-spin .8s linear infinite}
  #oropra-vo-client-picker .vop-act-like .vop-spinner{border-color:#f3c4c4;border-top-color:#e24b4a}
  @keyframes vop-spin{to{transform:rotate(360deg)}}
  #oropra-vo-client-picker .vop-modal-overlay{position:absolute;inset:0;background:rgba(42,94,169,.35);z-index:10;display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow-y:auto}
  #oropra-vo-client-picker .vop-modal{background:#fff;border-radius:14px;width:100%;max-width:700px;box-shadow:0 20px 60px rgba(0,0,0,.18);display:flex;flex-direction:column;max-height:calc(100vh - 200px)}
  #oropra-vo-client-picker .vop-modal-header{padding:14px 20px;border-bottom:1px solid #eef2f8;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
  #oropra-vo-client-picker .vop-modal-title{font-size:16px;font-weight:800;margin:0;color:#1F4A85}
  #oropra-vo-client-picker .vop-modal-close{background:none;border:none;cursor:pointer;color:#9bb3d1;padding:4px;display:flex}
  #oropra-vo-client-picker .vop-modal-body{padding:16px 20px;overflow-y:auto;flex:1}
  #oropra-vo-client-picker .vop-section{margin-bottom:18px}
  #oropra-vo-client-picker .vop-section-title{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#9bb3d1;margin:0 0 10px;font-weight:800}
  #oropra-vo-client-picker .vop-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 14px}
  #oropra-vo-client-picker .vop-grid .full{grid-column:1 / -1}
  #oropra-vo-client-picker .vop-grid .two{grid-column:span 2}
  #oropra-vo-client-picker .vop-modal-footer{padding:12px 20px;border-top:1px solid #eef2f8;display:flex;justify-content:flex-end;gap:8px;flex-shrink:0}
  #oropra-vo-client-picker .vop-modal-error{color:#e24b4a;font-size:13px;padding:10px 13px;background:#fcebeb;border-radius:8px;margin-bottom:12px;border:1px solid #f5a5a5;font-weight:600}
  #oropra-vo-client-picker .vop-dup{background:#fff8e8;border:1px solid #fac055;border-radius:10px;padding:14px;margin-bottom:14px;display:flex;flex-direction:column;gap:10px}
  #oropra-vo-client-picker .vop-dup-head{display:flex;gap:10px;align-items:flex-start;color:#854f0b;font-weight:700}
  #oropra-vo-client-picker .vop-dup-client{font-size:13px;line-height:1.5}
  #oropra-vo-client-picker .vop-dup-actions{display:flex;gap:8px;justify-content:flex-end}
  #oropra-vo-client-picker .vop-checkbox{display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;padding:8px 0}
  #oropra-vo-client-picker .vop-ac{position:relative}
  #oropra-vo-client-picker .vop-suggestions{position:absolute;top:calc(100% + 4px);left:0;right:0;background:#fff;border:1.5px solid #e2eaf5;border-radius:8px;box-shadow:0 6px 20px rgba(42,94,169,.12);z-index:20;max-height:240px;overflow-y:auto}
  #oropra-vo-client-picker .vop-sg{padding:9px 12px;cursor:pointer;font-size:13px;border-bottom:.5px solid #f0f4fa}
  #oropra-vo-client-picker .vop-sg:hover{background:#f2f6fc}
  #oropra-vo-client-picker .vop-status{font-size:11px;color:#53bda7;margin-top:4px;display:inline-flex;align-items:center;gap:4px}
  @media(max-width:640px){
    #oropra-vo-client-picker .vop-form{grid-template-columns:1fr 1fr}
    #oropra-vo-client-picker .vop-grid{grid-template-columns:1fr 1fr}
    #oropra-vo-client-picker .vop-table thead{display:none}
    #oropra-vo-client-picker .vop-table tbody tr{display:block;padding:10px 12px;border-bottom:1px solid #eef2f8}
    #oropra-vo-client-picker .vop-table td{display:inline;padding:0 4px 0 0;font-size:12px}
    #oropra-vo-client-picker .vop-act{padding:9px 16px;font-size:13px}
  }
  </style>`;

    function fieldHtml(label, field, type, placeholder) {
      const val = state.filters[state.activeTab][field] || '';
      const isDate = type === 'date';
      return `<div class="vop-field">${isDate ? `<label class="vop-label">${vopEsc(label)}</label>` : ''}<input class="vop-input" type="${type || 'text'}" data-vop-field="${vopEsc(field)}" value="${vopEsc(val)}" placeholder="${vopEsc(placeholder || label)}" /></div>`;
    }

    function renderSelectedCard() {
      const c = state.selectedClient;
      if (!c) return `<div class="vop-selected is-empty"><div class="vop-selected-icon">${VOP_ICON_WARN}</div><div><div class="vop-selected-label">Aucun client sélectionné</div><div class="vop-selected-detail">Recherchez ou créez un client ci-dessous.</div></div></div>`;
      const soc = c.idmultivu === 1 || c.idmultivu === '1';
      const detail = [c.IDVu ? 'ID ' + vopEsc(c.IDVu) : '', c.EMAIL ? vopEsc(c.EMAIL) : '', c.TEl_MOB ? vopEsc(c.TEl_MOB) : '', [c.code_postal, c.ville].filter(Boolean).join(' ')].filter(Boolean).join(' · ');
      return `<div class="vop-selected"><div class="vop-selected-icon">${soc ? VOP_ICON_S : VOP_ICON_P}</div><div><div class="vop-selected-label">Client sélectionné</div><div class="vop-selected-name">${vopEsc(clientFullName(c))}</div><div class="vop-selected-detail">${detail}</div></div></div>`;
    }

    function renderForm() {
      const tab = state.activeTab;
      let h = '<div class="vop-form">';
      if (tab === 'particulier') {
        h += fieldHtml('Nom', 'NOM') + fieldHtml('Prénom', 'PRENOM') + fieldHtml('Email', 'EMAIL') + fieldHtml('ID Client', 'IDVu') + '<div></div><div></div>';
        if (state.showMore) h += fieldHtml('Téléphone', 'tel') + fieldHtml('Ville', 'ville') + fieldHtml('Code postal', 'cp') + fieldHtml('Né(e) après le', 'birthMin', 'date') + fieldHtml('Né(e) avant le', 'birthMax', 'date') + fieldHtml('CSP', 'CSP') + fieldHtml('Marque véhicule', 'marque');
      } else {
        h += fieldHtml('SIRET', 'SIRET') + fieldHtml('Raison sociale', 'NOM') + fieldHtml('Email', 'EMAIL') + fieldHtml('ID Client', 'IDVu') + '<div></div><div></div>';
      }
      return h + '</div>';
    }

    function renderToolbar() {
      const total = Math.max(1, Math.ceil(state.totalCount / PAGE_SIZE));
      let h = '<div class="vop-toolbar"><div class="vop-tsec">';
      if (state.activeTab === 'particulier') h += `<button class="vop-more" data-vop-action="toggle-more">${state.showMore ? VOP_ICON_MINUS : VOP_ICON_PLUS}<span>${state.showMore ? 'Moins de critères' : 'Plus de critères'}</span></button>`;
      h += '</div><div class="vop-tsec" style="justify-content:center">';
      if (state.searched && state.totalCount > 0) {
        h += '<div class="vop-pager">';
        h += `<button class="vop-pager-item" data-vop-action="prev-page"${state.page <= 1 ? ' disabled' : ''}>‹</button>`;
        for (const it of buildPagerItems(state.page, total)) {
          if (it.ellipsis) h += '<span style="padding:0 4px;color:#acc5e4">…</span>';
          else h += `<button class="vop-pager-item${it.page === state.page ? ' is-active' : ''}" data-vop-action="page" data-page="${it.page}">${it.page}</button>`;
        }
        h += `<button class="vop-pager-item" data-vop-action="next-page"${state.page >= total ? ' disabled' : ''}>›</button></div>`;
      }
      h += '</div><div class="vop-tsec right"><div class="vop-btns">';
      h += `<button class="vop-btn vop-btn-ghost" data-vop-action="cancel">${VOP_ICON_REFRESH}<span>Annuler</span></button>`;
      h += `<button class="vop-btn vop-btn-primary" data-vop-action="search">${VOP_ICON_SEARCH}<span>Rechercher</span></button>`;
      return h + '</div></div></div>';
    }

    function renderTable() {
      if (state.loading) return '<div class="vop-empty">Chargement…</div>';
      if (state.error) return `<div class="vop-empty">Erreur : ${vopEsc(state.error)}</div>`;
      if (!state.searched) return '';
      if (!state.results.length) {
        const label = state.activeTab === 'societe' ? 'une société' : 'un particulier';
        return `<div class="vop-empty">Aucun résultat.<br><br><button class="vop-btn vop-btn-primary" data-vop-action="create">${VOP_ICON_PLUS}<span>Créer ${label}</span></button></div>`;
      }
      const isSoc = state.activeTab === 'societe';
      const selId = state.selectedClient ? String(state.selectedClient.IDVu) : null;
      let h = '<table class="vop-table"><thead><tr><th>ID</th><th>Nom</th><th>Adresse</th><th>Email</th><th>Tél.</th><th></th></tr></thead><tbody>';
      for (const r of state.results) {
        const fullName = isSoc ? [r.CIVILITE, r.NOM].filter(Boolean).join(' ') : [r.CIVILITE, r.NOM, r.PRENOM].filter(Boolean).join(' ');
        const cpVille = [r.code_postal, r.ville].filter(Boolean).join(' ') || r.CP_VILLE || '';
        const adr = [r.ADRESSE, cpVille, isSoc && r.SIRET ? String(r.SIRET) : ''].filter(Boolean).map(vopEsc).join('<br>');
        let tel = '';
        if (r.TEl_MOB) tel += `<div class="vop-tel-row">${VOP_ICON_MOB} ${vopEsc(r.TEl_MOB)}</div>`;
        if (r.TEL_FIXE) tel += `<div class="vop-tel-row">${VOP_ICON_FIXE} ${vopEsc(r.TEL_FIXE)}</div>`;
        const picked = selId && String(r.IDVu) === selId;
        h += `<tr class="${picked ? 'is-picked' : ''}" data-vop-action="pick-row" data-idvu="${vopEsc(r.IDVu)}"><td>${vopEsc(r.IDVu)}</td><td>${vopEsc(fullName)}</td><td>${adr}</td><td>${vopEsc(r.EMAIL || '')}</td><td>${tel}</td><td><span class="vop-pick-dot">${VOP_ICON_CHECK}</span></td></tr>`;
      }
      return h + '</tbody></table>';
    }

    function renderFooter() {
      const disabled = !state.selectedClient || state.busy;
      let h = '<div class="vop-footer">';
      if (state.busyError) h += `<div class="vop-footer-err">${vopEsc(state.busyError)}</div>`;
      h += `<button class="vop-act vop-act-like" data-vop-action="like"${disabled ? ' disabled' : ''}>${state.busy ? '<span class="vop-spinner"></span>' : VOP_ICON_HEART}<span>Like</span></button>`;
      if (odCreaPropaleSync()) h += `<button class="vop-act vop-act-pcom" data-vop-action="pcom"${disabled ? ' disabled' : ''}>${state.busy ? '<span class="vop-spinner"></span>' : VOP_ICON_DOC}<span>Proposition</span></button>`;
      return h + '</div>';
    }

    function mfieldInput(label, field, type, opts) {
      opts = opts || {};
      const val = state.modal.data[field]; const v = val == null ? '' : val;
      const cls = opts.gridClass ? `vop-field ${opts.gridClass}` : 'vop-field';
      const req = opts.required ? ' <span style="color:#e24b4a">*</span>' : '';
      let inp;
      if (type === 'textarea') inp = `<textarea class="vop-input" data-vop-mfield="${vopEsc(field)}" rows="3">${vopEsc(v)}</textarea>`;
      else if (type === 'select') {
        // Filet d'affichage (05/10/2026) : une valeur deja en base qui ne figure
        // pas dans la liste faisait retomber le select sur « Selectionner », et la
        // donnee disparaissait de l'ecran sans prevenir. On l'ajoute en option, avec
        // le libelle propre quand on sait la reconnaitre (casse, accents, point final),
        // sinon telle quelle. Rien n'est ecrit : l'utilisateur voit et corrige s'il veut.
        let _listeOD = (opts.options || []).slice();
        if (v != null && String(v) !== '' && !_listeOD.some(function (o) { return String(o.value) === String(v); })) {
          var _cleOD = function (s) { return String(s == null ? '' : s).toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ''); };
          var _procheOD = _listeOD.filter(function (o) { return _cleOD(o.value) === _cleOD(v) || _cleOD(o.label) === _cleOD(v); })[0];
          _listeOD = _listeOD.concat([{ value: v, label: _procheOD ? _procheOD.label : String(v) }]);
        }
        const opts2 = _listeOD.map(o => `<option value="${vopEsc(o.value)}"${String(o.value) === String(v) ? ' selected' : ''}>${vopEsc(o.label)}</option>`).join('');
        inp = `<select class="vop-input" data-vop-mfield="${vopEsc(field)}"><option value="">—</option>${opts2}</select>`;
      } else if (type === 'checkbox') {
        return `<div class="${cls}"><label class="vop-checkbox"><input type="checkbox" data-vop-mfield="${vopEsc(field)}"${v ? ' checked' : ''}/> <span>${vopEsc(label)}</span></label></div>`;
      } else inp = `<input class="vop-input" type="${type || 'text'}" data-vop-mfield="${vopEsc(field)}" value="${vopEsc(v)}" placeholder="${vopEsc(opts.placeholder || '')}"/>`;
      return `<div class="${cls}"><label class="vop-label">${vopEsc(label)}${req}</label>${inp}</div>`;
    }

    function renderModal() {
      if (!state.modal) return '';
      const m = state.modal; const isSoc = m.isSoc;
      let body = '';
      if (m.duplicate) {
        if (window.oropraDoublons) body += window.oropraDoublons.html(m.duplicate, 'vop', { saving: m.saving, libelleForce: 'Créer quand même' });
      }
      if (m.error && !m.duplicate) body += `<div class="vop-modal-error">${vopEsc(m.error)}</div>`;
      body += '<div class="vop-section"><div class="vop-section-title">Identité</div><div class="vop-grid">';
      if (isSoc) {
        body += mfieldInput('Type', 'CIVILITE', 'select', { options: typesS.map(t => ({ value: t.libelle_court, label: `${t.libelle_court} — ${t.libelle}` })) });
        body += `<div class="vop-field two"><label class="vop-label">SIRET / Raison sociale <span style="color:#e24b4a">*</span></label><input class="vop-input" type="text" data-vop-mfield="__siretQuery" value="${vopEsc(m.siretQuery || '')}" placeholder="Rechercher SIRENE"/>${m.siretSuggestions && m.siretSuggestions.length ? `<div class="vop-suggestions">${m.siretSuggestions.map((s, i) => `<div class="vop-sg" data-vop-action="pick-siret" data-idx="${i}"><strong>${vopEsc(s.raison_sociale || '')}</strong><div style="font-size:11px;color:#9bb3d1">${vopEsc(s.siret || '')} — ${vopEsc(s.commune || '')}</div></div>`).join('')}</div>` : ''}</div>`;
        body += mfieldInput('Raison sociale', 'NOM', 'text', { gridClass: 'full', required: true });
      } else {
        body += mfieldInput('Civilité', 'CIVILITE', 'select', { options: civilitesP.map(c => ({ value: c.libelle_court, label: c.libelle })), required: true });
        body += mfieldInput('Nom', 'NOM', 'text', { required: true });
        body += mfieldInput('Prénom', 'PRENOM', 'text', { required: true });
        body += mfieldInput('Date de naissance', 'BIRTHDAY', 'date');
      }
      body += '</div></div><div class="vop-section"><div class="vop-section-title">Contact</div><div class="vop-grid">';
      body += mfieldInput('Téléphone portable', 'TEl_MOB', 'text', { required: !isSoc });
      body += mfieldInput('Téléphone fixe', 'TEL_FIXE');
      body += mfieldInput('Email', 'EMAIL', 'text', { required: !isSoc });
      body += '</div></div><div class="vop-section"><div class="vop-section-title">Adresse</div><div class="vop-grid">';
      const verified = m.data.adresse_status === 'verified';
      body += `<div class="vop-field full"><label class="vop-label">Adresse</label><div class="vop-ac"><input class="vop-input" type="text" data-vop-mfield="__addressQuery" value="${vopEsc(m.addressQuery || m.data.ADRESSE || '')}" placeholder="Tapez une adresse"/>${verified ? '<div class="vop-status">✓ Vérifiée</div>' : ''}${m.addressSuggestions && m.addressSuggestions.length ? `<div class="vop-suggestions">${m.addressSuggestions.map((s, i) => `<div class="vop-sg" data-vop-action="pick-address" data-idx="${i}">${vopEsc(s.label || '')}</div>`).join('')}</div>` : ''}</div></div>`;
      body += mfieldInput('Code postal', 'code_postal');
      body += mfieldInput('Ville', 'ville', 'text', { gridClass: 'two' });
      body += '</div></div>';
      if (!isSoc) {
        body += '<div class="vop-section"><div class="vop-section-title">Commentaires</div><div class="vop-grid">' + mfieldInput('Commentaires', 'COMMENTAIRE', 'textarea', { gridClass: 'full' }) + '</div></div>';
      }
      return `<div class="vop-modal-overlay" data-vop-action="close-modal-bg"><div class="vop-modal"><div class="vop-modal-header"><h2 class="vop-modal-title">${isSoc ? 'Créer une société' : 'Créer un particulier'}</h2><button class="vop-modal-close" data-vop-action="close-modal">${VOP_ICON_CLOSE}</button></div><div class="vop-modal-body">${body}</div><div class="vop-modal-footer"><button class="vop-btn vop-btn-ghost" data-vop-action="close-modal">Annuler</button><button class="vop-btn vop-btn-primary" data-vop-action="save-modal"${m.saving ? ' disabled' : ''}>${m.saving ? '<span style="display:inline-block;width:12px;height:12px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:vop-spin .8s linear infinite"></span>' : VOP_ICON_PLUS}<span>${m.saving ? 'Enregistrement…' : 'Enregistrer'}</span></button></div></div></div>`;
    }

    function render() {
      const root = getRoot(); if (!root) return;
      const active = vopDoc.activeElement;
      const af = active?.getAttribute?.('data-vop-field') || active?.getAttribute?.('data-vop-mfield');
      const ak = active?.getAttribute?.('data-vop-mfield') ? 'm' : 'f';
      const ac = af && typeof active.selectionStart === 'number' ? active.selectionStart : null;
      root.innerHTML = VOP_STYLE + '<div class="vop-body">' + renderSelectedCard() + '<div class="vop-tabs"><button class="vop-tab' + (state.activeTab === 'particulier' ? ' is-active' : '') + '" data-vop-action="tab" data-tab="particulier">' + VOP_ICON_P + '<span>Particulier</span></button><button class="vop-tab' + (state.activeTab === 'societe' ? ' is-active' : '') + '" data-vop-action="tab" data-tab="societe">' + VOP_ICON_S + '<span>Société</span></button></div>' + renderForm() + renderToolbar() + renderTable() + '</div>' + renderFooter() + renderModal();
      bindEvents();
      if (af) {
        const sel = ak === 'm' ? `[data-vop-mfield="${af}"]` : `input[data-vop-field="${af}"]`;
        const next = root.querySelector(sel);
        if (next) { next.focus(); if (ac != null && next.setSelectionRange) try { next.setSelectionRange(ac, ac); } catch (e) { } }
      }
    }

    function bindEvents() {
      const root = getRoot(); if (!root) return;
      root.querySelectorAll('[data-vop-action="tab"]').forEach(el => el.addEventListener('click', () => changeTab(el.getAttribute('data-tab'))));
      root.querySelectorAll('input[data-vop-field]').forEach(el => {
        el.addEventListener('input', () => { state.filters[state.activeTab][el.getAttribute('data-vop-field')] = el.value; });
        el.addEventListener('keydown', e => { if (e.key === 'Enter') { state.page = 1; runSearch(); } });
      });
      root.querySelectorAll('[data-vop-action="toggle-more"]').forEach(el => el.addEventListener('click', () => { state.showMore = !state.showMore; render(); }));
      root.querySelectorAll('[data-vop-action="cancel"]').forEach(el => el.addEventListener('click', clearFilters));
      root.querySelectorAll('[data-vop-action="search"]').forEach(el => el.addEventListener('click', () => { state.page = 1; runSearch(); }));
      root.querySelectorAll('[data-vop-action="prev-page"]').forEach(el => el.addEventListener('click', () => changePage(state.page - 1)));
      root.querySelectorAll('[data-vop-action="next-page"]').forEach(el => el.addEventListener('click', () => changePage(state.page + 1)));
      root.querySelectorAll('[data-vop-action="page"]').forEach(el => el.addEventListener('click', () => changePage(Number(el.getAttribute('data-page')))));
      root.querySelectorAll('[data-vop-action="create"]').forEach(el => el.addEventListener('click', openCreateModal));
      root.querySelectorAll('tr[data-vop-action="pick-row"]').forEach(el => el.addEventListener('click', () => { const r = state.results.find(r => String(r.IDVu) === el.getAttribute('data-idvu')); if (r) pickClient(r); }));
      root.querySelectorAll('[data-vop-action="like"]').forEach(el => el.addEventListener('click', doLike));
      root.querySelectorAll('[data-vop-action="pcom"]').forEach(el => el.addEventListener('click', doPcom));
      root.querySelectorAll('[data-vop-action="close-modal"]').forEach(el => el.addEventListener('click', closeModal));
      root.querySelectorAll('[data-vop-action="close-modal-bg"]').forEach(el => el.addEventListener('click', e => { if (e.target === el) closeModal(); }));
      // v67 : le bouton reste verrouillé (rouge) tant que BACS n'est pas ouvert sur ce poste.
      root.querySelectorAll('[data-vop-action="save-modal"]').forEach(el => {
        el.addEventListener('click', () => { if (el.dataset.obcBloque === '1') return; saveCreation(); });
        const _m = state.modal;
        if (!_m || _m.isSoc) return;
        if (window.oropraBacsClient) window.oropraBacsClient.appliquer(el, _m);
        if (_m.__bacsSuivi) return;
        (window.__odBacsClientPret || (window.__odBacsClientPret = new Promise(function (ok) {
          if (window.oropraBacsClient && window.oropraBacsClient.version >= 7) return ok(window.oropraBacsClient);
          var sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@oropra-bacs-client-v7/oropra-bacs-client.js'; sc.async = true;
          sc.onload = function () { ok(window.oropraBacsClient || null); };
          sc.onerror = function () { window.__odBacsClientPret = null; ok(null); };
          document.head.appendChild(sc);
        }))).then(function (bc) {
          if (!bc || state.modal !== _m) return;
          bc.surveiller(ctx.supabase, _m, function () {
            const b = root.querySelector('[data-vop-action="save-modal"]'); if (b) bc.appliquer(b, _m);
          }, function () { return state.modal === _m; });
        });
      });
      root.querySelectorAll('[data-vop-action="dismiss-duplicate"], [data-od-action="dup-dismiss"]').forEach(el => el.addEventListener('click', dismissDuplicate));
      root.querySelectorAll('[data-vop-action="view-duplicate"], [data-od-action="dup-open"]').forEach(el => el.addEventListener('click', viewDuplicate));
      root.querySelectorAll('[data-od-action="dup-force"]').forEach(el => el.addEventListener('click', saveAnyway));
      root.querySelectorAll('[data-vop-action="pick-address"]').forEach(el => el.addEventListener('click', () => { const idx = Number(el.getAttribute('data-idx')); if (state.modal && state.modal.addressSuggestions[idx]) applyAddressSuggestion(state.modal.addressSuggestions[idx]); }));
      root.querySelectorAll('[data-vop-action="pick-siret"]').forEach(el => el.addEventListener('click', () => { const idx = Number(el.getAttribute('data-idx')); if (state.modal && state.modal.siretSuggestions[idx]) applySiretSuggestion(state.modal.siretSuggestions[idx]); }));
      root.querySelectorAll('[data-vop-mfield]').forEach(el => {
        const field = el.getAttribute('data-vop-mfield');
        if (field === '__addressQuery') { el.addEventListener('input', () => onAddressInput(el.value)); return; }
        if (field === '__siretQuery') { el.addEventListener('input', () => onSiretInput(el.value)); return; }
        if (el.tagName === 'SELECT') el.addEventListener('change', () => updateModalField(field, el.value));
        else if (el.type === 'checkbox') el.addEventListener('change', () => updateModalField(field, el.checked));
        else el.addEventListener('input', () => updateModalField(field, el.value));
      });
    }

    render();
  } // end __vopMain


  // Lance le picker Like/P.Com en appelant directement la fonction du script WeWeb
  // Lance le picker directement — workflow WeWeb supprimé, JS inline
  function vopBoot() {
    // __vopMain est défini dans le même scope IIFE que vopBoot,
    // il suffit de l'appeler directement.
    try { __vopMain(); } catch (e) { console.error('[vo] vopBoot', e); }
  }
  function vfChip(lbl, val) { return '<div class="vf-chip"><div class="vf-chip-lbl">' + lbl + '</div><div class="vf-chip-val">' + val + '</div></div>'; }
  function vfTab(id, lbl, cur) { return '<button type="button" class="vf-tab' + (cur === id ? ' on' : '') + '" data-tab="' + id + '">' + lbl + '</button>'; }
  // Prix d'achat TTC de la fiche VO. La base rend le HT quand la TVA est récupérable
  // (on ajoute 20 %) ; sur marge, le prix payé est déjà le prix TTC. Régime inconnu :
  // montant laissé tel quel, sans mention TTC.
  function vfPaTtc(row) {
    var v = row ? row.PA_HT_TTC : null, n = (v == null || v === '') ? NaN : Number(v);
    if (isNaN(n)) return null;
    var code = String(row.CODETVA == null ? '' : row.CODETVA), tva = String(row.TVA || '');
    if (code === '1' || /^r[ée]cup/i.test(tva)) return { montant: Math.round(n * 120) / 100, lbl: 'Prix d\'achat TTC' };
    if (code === '0' || /marge/i.test(tva)) return { montant: n, lbl: 'Prix d\'achat TTC' };
    return { montant: n, lbl: 'Prix d\'achat' };
  }
  function vfRow(lbl, val) { return '<div class="vf-row"><span class="vf-row-lbl">' + lbl + '</span><span class="vf-row-val">' + val + '</span></div>'; }
  function vfSection(title, rows) { return '<div class="vf-section"><div class="vf-section-title">' + title + '</div>' + rows + '</div>'; }

  function renderFicheTab(row, vin, ca) {
    var cover = mainImage(row);
    // Sources d'images : photos supabase si chargées, sinon ImageUrls
    var thumbUrls = [];
    if (ficheState.photos && ficheState.photos.length) {
      thumbUrls = ficheState.photos.map(function (p) { return p.signedUrl; }).filter(Boolean);
    } else {
      thumbUrls = images(row);
      if (!thumbUrls.length && cover) thumbUrls = [cover];
    }
    var mainSrc = (thumbUrls.length ? thumbUrls[0] : cover) || '';
    var imgHtml;
    if (mainSrc) {
      imgHtml = '<div class="vf-img-wrap" style="cursor:zoom-in"><img id="vf-main-img" src="' + esc(mainSrc) + '" loading="lazy" style="cursor:zoom-in" onerror="this.style.display=\'none\'"></div>';
      if (thumbUrls.length > 1) {
        imgHtml += '<div class="vf-thumbs">';
        thumbUrls.slice(0, 10).forEach(function (u, i) {
          imgHtml += '<img class="vf-thumb' + (i === 0 ? ' on' : '') + '" data-src="' + esc(u) + '" data-idx="' + i + '" src="' + esc(u) + '" loading="lazy">';
        });
        imgHtml += '</div>';
      } else if (ficheState.photosLoading) {
        imgHtml += '<div class="vf-thumbs" style="color:#9bb3d1;font-size:11px;padding:4px 0">Chargement des photos\u2026</div>';
      }
    } else {
      imgHtml = '<div class="vf-img-wrap"><div class="vf-img-ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" width="56" height="56"><path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg></div></div>';
    }

    var nbj = nbjDays(row);
    var dest = destination(row);
    // 3 sections : Identité / Technique / Stock-Achat
    var sIdentite = vfSection('Identité',
      vfRow('N° VO', esc(row.NO_VO || '-')) +
      vfRow('VIN', esc(vin || '-')) +
      vfRow('Immatriculation', esc(row.NO_IMMAT || '-')) +
      vfRow('Label', esc(row.LABEL_Codifie || '-')) +
      vfRow('Site', esc(row.SITE || '-'))
    );
    var sTechnique = vfSection('Technique',
      vfRow('Carburant', esc(row.CARBURANT_DMS || '-')) +
      vfRow('Boîte de vitesse', esc(row.BOITEV_EUROTAX || '-')) +
      vfRow('CV', esc(row.CV_DMS != null ? row.CV_DMS + ' Ch' : '-')) +
      vfRow('CO2', esc(row.TAUX_CO2 != null ? row.TAUX_CO2 + ' g' : '-')) +
      vfRow('Carrosserie', esc(row.CARROSSERIE_EUROTAX || '-')) +
      vfRow('Nb de portes', esc(row.NBPORTE_EUROTAX != null ? String(row.NBPORTE_EUROTAX) : '-')) +
      vfRow('Couleur', esc(row.COULEUR_DMS || '-')) +
      vfRow("Crit'Air", '<span style="display:inline-flex;align-items:center;gap:5px"><i style="width:9px;height:9px;border-radius:50%;background:' + ca.color + ';display:inline-block"></i>' + esc(ca.label) + '</span>')
    );
    var sStock = vfSection('Stock · Achat',
      vfRow('Nb jours de stock', nbj != null ? nbj + ' jrs' : '-') +
      vfRow('Détail Stockage', esc(row.DETAIL_STOCKAGE_Codifie || '-')) +
      vfRow('Origine Achat', esc(row.ORIGINEACHAT_Codifie || '-')) +
      vfRow('Origine légale', esc(row.ORIGINEACHAT_Codifie ? row.ORIGINEACHAT_Codifie : (row.ORIGINE_LEGALE || row.ORIGINELEG_Codifie || '-'))) +
      vfRow('Garantie', esc(garantieTxt(row))) +
      vfRow('1ère MEC', esc(fmtDateFR(row.D_1MEC))) +
      vfRow('Date achat', esc(fmtDateFR(row.D_ACHAT))) +
      persPvoRows() +
      // Prix d'achat : la base ne le rend qu'aux chefs des ventes et à leur hiérarchie (od_voit_prix_achat).
      (vfPaTtc(row) ? vfRow(vfPaTtc(row).lbl, '<b style="color:#1F4A85">' + esc(eur(vfPaTtc(row).montant)) + '</b>') : '') +
      (row.MT_FREVO_R != null && row.MT_FREVO_R !== '' && Number(row.MT_FREVO_R) !== 0 ? vfRow('Frais de remise en état', esc(eur(row.MT_FREVO_R))) : '') +
      vfRow('Destination', dest) +
      vfRow('Prêt à la vente', row.PRET_A_LA_VENTE === 'O' ? 'Oui' : 'Non') +
      vfRow('TVA', esc(row.TVA || '-'))
    );

    return '<div class="vf-fiche">'
      + '<div>' + imgHtml + '</div>'
      + '<div class="vf-sections">' + sIdentite + sTechnique + sStock + '</div>'
      + '</div>';
  }

  function renderPhotosTab() {
    var ICO_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';
    var ICO_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
    var ICO_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
    var ICO_STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    var ICO_DEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M9 6V4h6v2"/></svg>';
    var n = ficheState.photos ? ficheState.photos.length : 0;
    var extraCss = '<style id="vf-photo-css">'
      + '.vf-drop{border:1.5px dashed #e2eaf5;border-radius:9px;padding:8px 14px;cursor:pointer;transition:all .15s;position:relative;margin-bottom:12px;display:inline-flex;align-items:center;gap:7px;background:#fff}.vf-drop:hover{border-color:#2a5ea9;background:#f7f9ff}.vf-drop.drag{border-color:#2a5ea9;background:#eef4fc}'
      + '.vf-drop.drag{border-color:#2a5ea9;background:#f0f5ff}'
      + '.vf-drop input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}'
      + '.vf-drop-txt{font-size:13px;font-weight:700;color:#9bb3d1;pointer-events:none}'
      + '.vf-drop-sub{font-size:11px;color:#c0cee0;margin-top:4px;pointer-events:none}'
      + '.vf-upload-status{font-size:12px;color:#9bb3d1;text-align:center;margin-bottom:10px}'
      + '.vf-photo-card{position:relative;border-radius:10px;overflow:hidden;aspect-ratio:4/3;background:#eef2f8;border:2px solid transparent;transition:border-color .12s}'
      + '.vf-photo-card.is-cover{border-color:#fac055}'
      + '.vf-photo-card img{width:100%;height:100%;object-fit:cover;display:block;cursor:pointer}'
      + '.vf-photo-card .vf-pov{position:absolute;inset:0;background:rgba(31,74,133,0);transition:background .15s;display:flex;flex-direction:column;justify-content:flex-end}'
      + '.vf-photo-card:hover .vf-pov{background:rgba(31,74,133,.35)}'
      + '.vf-photo-card .vf-pbar{display:flex;align-items:center;justify-content:center;gap:4px;padding:6px;opacity:0;transition:opacity .15s}'
      + '.vf-photo-card:hover .vf-pbar{opacity:1}'
      + '.vf-pbtn{width:28px;height:28px;border-radius:7px;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .12s}'
      + '.vf-pbtn svg{width:13px;height:13px;pointer-events:none}'
      + '.vf-pbtn.move{background:rgba(255,255,255,.9);color:#2a5ea9}.vf-pbtn.move:hover{background:#fff}'
      + '.vf-pbtn.cover{background:rgba(255,255,255,.9);color:#854f0b}.vf-pbtn.cover.on{background:#fac055;color:#fff}'
      + '.vf-pbtn.del{background:rgba(255,255,255,.9);color:#e24b4a}.vf-pbtn.del:hover{background:#e24b4a;color:#fff}'
      + '.vf-cover-badge{position:absolute;top:6px;left:6px;background:#fac055;color:#633806;font-size:9px;font-weight:800;padding:2px 7px;border-radius:999px;text-transform:uppercase;letter-spacing:.04em}'
      + '.vf-photo-msg{font-size:12px;text-align:center;padding:7px;border-radius:8px;margin-bottom:10px}'
      + '.vf-photo-msg.err{background:#fcebeb;color:#a32d2d}.vf-photo-msg.ok{background:#eaf7f3;color:#0f6e56}'
      + '</style>';
    var h = extraCss;
    h += '<div class="vf-photos-header"><span class="vf-photos-title">Photos du véhicule' + (n ? ' (' + n + ')' : '') + '</span></div>';
    h += '<label class="vf-drop" id="vf-drop-zone" for="vf-file-input">'
      + '<input type="file" id="vf-file-input" accept="image/jpeg,image/png,image/webp" multiple>'
      + '<span style="display:inline-flex;align-items:center;gap:6px;color:#9bb3d1;pointer-events:none">' + ICO_UP + '<span class="vf-drop-txt">Importer des photos</span></span>'
      + '</label>';
    h += '<div id="vf-upload-status" class="vf-upload-status" style="display:none"></div>';
    h += '<div id="vf-photo-msg" style="display:none" class="vf-photo-msg"></div>';
    if (ficheState.photosLoading) return h + '<div style="padding:30px;text-align:center;color:#9bb3d1">Chargement des photos…</div>';
    if (!ficheState.photos) { if (!ficheState.photosLoading) loadPhotos(ficheState.vin); return h + '<div style="padding:30px;text-align:center;color:#9bb3d1">Chargement des photos…</div>'; }
    if (!ficheState.photos.length) return h + '<div style="padding:30px;text-align:center;color:#9bb3d1;font-weight:600">Aucune photo — importez-en ci-dessus.</div>';
    h += '<div class="vf-photo-grid" id="vf-photo-grid">';
    ficheState.photos.forEach(function (p, i) {
      if (!p.signedUrl) return;
      var isCov = !!p.is_cover; var isFirst = i === 0; var isLast = i === ficheState.photos.length - 1;
      h += '<div class="vf-photo-card' + (isCov ? ' is-cover' : '') + '" data-id="' + esc(p.id) + '" data-path="' + esc(p.storage_path) + '">';
      h += '<img src="' + esc(p.signedUrl) + '" loading="lazy" data-idx="' + i + '">';
      if (isCov) h += '<span class="vf-cover-badge">\u2605 Cover</span>';
      h += '<div class="vf-pov"><div class="vf-pbar">';
      if (!isFirst) h += '<button type="button" class="vf-pbtn move" data-act="move-left" data-id="' + esc(p.id) + '" title="D\u00e9placer \u00e0 gauche">' + ICO_L + '</button>';
      if (!isLast) h += '<button type="button" class="vf-pbtn move" data-act="move-right" data-id="' + esc(p.id) + '" title="D\u00e9placer \u00e0 droite">' + ICO_R + '</button>';
      h += '<button type="button" class="vf-pbtn cover' + (isCov ? ' on' : '') + '" data-act="cover" data-id="' + esc(p.id) + '" title="D\u00e9finir comme cover">' + ICO_STAR + '</button>';
      h += '<button type="button" class="vf-pbtn del" data-act="del" data-path="' + esc(p.storage_path) + '" title="Supprimer">' + ICO_DEL + '</button>';
      h += '</div></div></div>';
    });
    h += '</div>';
    return h;
  }

  function showPhotoMsg(txt, type) { var el = doc.getElementById('vf-photo-msg'); if (!el) return; el.textContent = txt; el.className = 'vf-photo-msg ' + (type || 'ok'); el.style.display = ''; setTimeout(function () { el.style.display = 'none'; }, 3500); }
  function showUploadStatus(txt) { var el = doc.getElementById('vf-upload-status'); if (el) { el.textContent = txt; el.style.display = txt ? '' : 'none'; } }

  async function callPhotosEF(url, body) {
    var jwt = await getJwt();
    var res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (jwt || ''), 'apikey': SUPABASE_KEY }, body: JSON.stringify(body) });
    return res.json();
  }

  async function uploadFiles(files) {
    if (!files || !files.length) return;
    var total = files.length; var done = 0;
    showUploadStatus('Envoi de ' + total + ' photo' + (total > 1 ? 's' : '') + '\u2026');
    for (var i = 0; i < total; i++) {
      var file = files[i];
      try {
        var init = await callPhotosEF(FN_PHOTOS_INIT, { vin: ficheState.vin, fileName: file.name, contentType: file.type, size: file.size });
        if (!init.signedUrl) throw new Error(init.error || 'init \u00e9chou\u00e9');
        var put = await fetch(init.signedUrl, { method: 'PUT', headers: { 'Content-Type': file.type, 'x-upsert': 'false' }, body: file });
        if (!put.ok) throw new Error('PUT ' + put.status);
        var conf = await callPhotosEF(FN_PHOTOS_CONFIRM, { vin: ficheState.vin, path: init.path, fileName: file.name, mimeType: file.type, fileSize: file.size });
        if (!conf.ok && !conf.alreadyExists) throw new Error(conf.error || 'confirm \u00e9chou\u00e9');
        done++;
        showUploadStatus(done + '/' + total + ' photo' + (total > 1 ? 's' : '') + ' envoy\u00e9e' + (done > 1 ? 's' : '') + '\u2026');
      } catch (e) { console.error('[vo] upload', file.name, e); showPhotoMsg('Erreur : ' + file.name + ' \u2014 ' + e.message, 'err'); }
    }
    showUploadStatus('');
    showPhotoMsg(done + ' photo' + (done > 1 ? 's' : '') + ' ajout\u00e9e' + (done > 1 ? 's' : '') + '.', 'ok');
    await loadPhotos(ficheState.vin);
  }

  async function loadPhotos(vin) {
    ficheState.photosLoading = true;
    if (ficheState.tab === 'photos') renderFichePopup();
    try {
      var data = await callPhotosEF(FN_PHOTOS, { vin: vin, expiresIn: 3600 });
      ficheState.photos = (data && data.photos) ? data.photos : [];
      window.__kanPhotoCache[vin] = ficheState.photos; // stocke en cache
    } catch (e) { console.error('[vo] loadPhotos', e); ficheState.photos = []; }
    ficheState.photosLoading = false;
    renderFichePopup();
    if (ficheState.tab === 'photos') bindPhotos();
  }

  function bindPhotos() {
    var dz = doc.getElementById('vf-drop-zone'); var fi = doc.getElementById('vf-file-input');
    if (dz) {
      dz.addEventListener('dragover', function (e) { e.preventDefault(); dz.classList.add('drag'); });
      dz.addEventListener('dragleave', function () { dz.classList.remove('drag'); });
      dz.addEventListener('drop', function (e) { e.preventDefault(); dz.classList.remove('drag'); uploadFiles(e.dataTransfer.files); });
    }
    if (fi) fi.addEventListener('change', function () { uploadFiles(fi.files); });
    var grid = doc.getElementById('vf-photo-grid'); if (!grid) return;
    grid.addEventListener('click', async function (e) {
      var btn = e.target.closest('[data-act]'); var img = e.target.closest('img[data-idx]');
      if (btn) {
        var act = btn.getAttribute('data-act'); var id = btn.getAttribute('data-id'); var path = btn.getAttribute('data-path');
        if (act === 'move-left' || act === 'move-right') {
          btn.disabled = true;
          var r = await callPhotosEF(FN_PHOTOS_MOVE, { photo_id: id, direction: act === 'move-left' ? 'left' : 'right' });
          if (!r.success) showPhotoMsg('Erreur d\u00e9placement', 'err');
          await loadPhotos(ficheState.vin);
        } else if (act === 'cover') {
          btn.disabled = true;
          var r = await callPhotosEF(FN_PHOTOS_COVER, { photo_id: id });
          if (!r.success) showPhotoMsg('Erreur cover', 'err');
          await loadPhotos(ficheState.vin);
        } else if (act === 'del') {
          if (!confirm('Supprimer cette photo ?')) return;
          btn.disabled = true;
          var r = await callPhotosEF(FN_PHOTOS_DELETE, { path: path });
          if (!r.success) showPhotoMsg('Erreur suppression', 'err');
          await loadPhotos(ficheState.vin);
        }
      } else if (img) {
        var idx = Number(img.getAttribute('data-idx'));
        var urls = (ficheState.photos || []).map(function (p) { return p.signedUrl; }).filter(Boolean);
        showDiaporama(urls, idx);
      }
    });
  }

  function renderApvTab() { return hvRenderTab(ficheState, function () { if (!ficheState.apvLoading) loadApv(ficheState.vin); }); }
  function apvKpi(lbl, val, color) {
    return '<div style="background:#f7f9fc;border:1.5px solid #e8eef7;border-radius:12px;padding:14px">'
      + '<div style="font-size:11px;color:#9bb3d1;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px">' + esc(lbl) + '</div>'
      + '<div style="font-size:22px;font-weight:800;color:' + color + '">' + val + '</div>'
      + '</div>';
  }

  async function loadApv(vin) { await hvLoad(ficheState, sb(), vin, renderFichePopup); }

  // ─────────────────────────────────────────── historique véhicule (onglet Factures APV)
  //  09/10/2026 : toutes les factures du véhicule, tous sites du groupe, quel que soit le
  //  client facturé (affiché) — atelier, magasin et ventes VN/VO —, chacune avec un
  //  intitulé déduit de ses lignes (vehicule_historique) et son détail dépliable « + »
  //  (apv_vehicule_detail). Le kilométrage n'est pas affiché : l'export DMS porte le
  //  kilométrage actuel du véhicule sur chaque facture, pas celui relevé à l'OR.
  //  Locataire sans ces fonctions : repli sur la vue APV (ancien comportement).
  var HV_CSS = '<style>'
    + '.hv-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:none;border:0;border-radius:0;overflow:visible;margin-bottom:18px}'
    + '.hv-kpi{background:#f5f8fc;padding:13px 15px;border-radius:8px}'
    + '.hv-kpi-l{font-size:11.5px;color:#8ba3c0;font-weight:600;margin-bottom:5px}'
    + '.hv-kpi-v{font-size:21px;font-weight:800;line-height:1.1;color:#1F4A85;font-variant-numeric:tabular-nums}'
    + '.hv-kpi-n{font-size:11.5px;color:#a8bcd4;margin-top:3px}'
    + '.hv-tab{width:100%;border-collapse:collapse;font-size:12.5px;table-layout:fixed}'
    + '.hv-tab th{color:#54678a;font-weight:600;padding:0 10px 7px;text-align:left;font-size:11.5px;border-bottom:1.5px solid #d7e2f0;background:none;text-transform:none;letter-spacing:0}'
    + '.hv-tab td{padding:9px 10px;border-bottom:1px solid #f0f4fa;vertical-align:top}'
    + '.hv-tab .c-date{width:84px;white-space:nowrap;color:#54678a;font-variant-numeric:tabular-nums}'
    + '.hv-tab .c-num{width:96px;text-align:right;color:#54678a;font-variant-numeric:tabular-nums;white-space:nowrap}'
    + '.hv-tab .c-tot{color:#1F4A85;font-weight:700}'
    + '.hv-annee td{background:#f4f8fd;color:#1F4A85;font-weight:700;font-size:11.5px;padding:5px 10px;border-bottom:1px solid #e3ecf7}'
    + '.hv-vente td{background:#f7fafe}'
    + '.hv-avoir .c-tot{color:#b05a3c}'
    + '.hv-tab tr.hv-achat td{padding:8px 0;border-bottom:none;background:none}'
    + '.hv-achat-l{display:flex;align-items:center;gap:10px;color:#2f8a76;font-size:11px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;white-space:nowrap}'
    + '.hv-achat-l::before{content:"";width:84px;flex:none;border-top:2px solid #2f8a76}'
    + '.hv-achat-l::after{content:"";flex:1;border-top:2px solid #2f8a76}'
    + '.hv-t{font-weight:700;color:#1F4A85;font-size:13px}'
    + '.hv-s{font-size:11.5px;color:#7a98c5;margin-top:2px}'
    + '.hv-s b{font-weight:700;color:#54678a}'
    + '.hv-bdg{display:inline-block;font-size:10px;font-weight:800;letter-spacing:.3px;border-radius:20px;padding:1px 8px;margin-left:6px;vertical-align:1px}'
    + '.hv-gar{color:#a9791a;background:#fbf6ec;border:1px solid #ecdcbc}'
    + '.hv-vte{color:#2a5ea9;background:#eef4fc;border:1px solid #c9dcf3}'
    + '.hv-nd{font-size:11.5px;font-style:italic;color:#adc0dd;margin-top:3px}'
    + '.hv-det{margin-top:5px}'
    + '.hv-det summary{cursor:pointer;list-style:none;display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#2a5ea9}'
    + '.hv-det summary::-webkit-details-marker{display:none}'
    + '.hv-det summary::before{content:"+";display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;background:#eef4fc;border:1px solid #c9dcf3;font-size:12px;line-height:1}'
    + '.hv-det[open] summary::before{content:"\\2212"}'
    + '.hv-lines{margin-top:7px;padding:6px 0 2px;border-top:1px dashed #dbe6f5}'
    + '.hv-lg-t{font-size:10.5px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;color:#7a98c5;margin:6px 0 3px}'
    + '.hv-lg-t:first-child{margin-top:0}'
    + '.hv-lg{display:flex;align-items:baseline;gap:10px;font-size:12px;color:#2e4260;padding:1px 0}'
    + '.hv-lg-d{flex:1;min-width:0}'
    + '.hv-lg-q{font-size:11px;color:#7a98c5;font-weight:600;white-space:nowrap}'
    + '.hv-lg-m{font-size:11.5px;font-weight:700;color:#2f8a76;white-space:nowrap;min-width:72px;text-align:right}'
    + '.hv-empty{padding:40px;text-align:center;color:#9bb3d1;font-size:13px;font-weight:600}'
    + '@media(max-width:700px){.hv-kpis{grid-template-columns:1fr}.hv-tab .c-num{width:74px}}'
    + '</style>';
  function hvEsc(s) { if (s == null) return ''; return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hvNum(v) { if (v == null || v === '') return null; var n = Number(v); return isNaN(n) ? null : n; }
  function hvEur(v) { var n = hvNum(v); return n == null ? '—' : n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'; }
  function hvDate(iso) { if (!iso) return '—'; var p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? (p[2] + '/' + p[1] + '/' + p[0]) : String(iso); }
  var HV_MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  function hvDateLong(iso) { var p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? Number(p[2]) + ' ' + HV_MOIS[Number(p[1]) - 1] + ' ' + p[0] : String(iso); }
  function hvDepuis(iso) {
    var d = new Date(String(iso).slice(0, 10)); if (isNaN(d)) return '';
    var j = Math.floor((Date.now() - d.getTime()) / 86400000); if (j < 0) return '';
    if (j === 0) return 'aujourd\'hui'; if (j === 1) return 'hier'; if (j < 31) return 'il y a ' + j + ' jours';
    var m = Math.round(j / 30.4); if (m < 24) return 'il y a ' + m + ' mois'; return 'il y a ' + Math.floor(m / 12) + ' ans';
  }
  var HV_SIGLES = { MO: 1, AR: 1, AV: 1, AVG: 1, AVD: 1, ARG: 1, ARD: 1, HT: 1, CT: 1, ABS: 1, ESP: 1, LED: 1, ML: 1 };
  var HV_PROPRES = { TOYOTA: 'Toyota', LEXUS: 'Lexus', ADBLUE: 'AdBlue' };
  function hvPhrase(t) {
    var i = 0;
    return String(t || '').replace(/[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9'.\/-]*/g, function (w) {
      var up = w.toUpperCase(), first = (i++ === 0);
      if (/[0-9]/.test(w) || HV_SIGLES[up]) return up;
      if (HV_PROPRES[up]) return HV_PROPRES[up];
      var lo = w.toLowerCase(); return first ? lo.charAt(0).toUpperCase() + lo.slice(1) : lo;
    });
  }
  function hvNom(s) { return String(s || '').toLowerCase().replace(/(^|[\s\-'\/])([a-zà-ÿ])/g, function (m, sep, c) { return sep + c.toUpperCase(); }); }
  function hvEstAtelier(r) { return r.type_doc === 'APV' || r.type_doc === 'MAGASIN'; }
  function hvLignes(ls) {
    var estMo = function (l) { var t = (l.type_ligne || '').toUpperCase(); return t === 'MO' || t === 'FORFAIT'; };
    var bloc = function (titre, arr, mo) {
      if (!arr.length) return '';
      return '<div class="hv-lg-t">' + titre + '</div>' + arr.map(function (l) {
        var q = hvNum(l.quantite), qs = (q == null || q === 0) ? '' : (mo ? q.toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' h' : '× ' + q.toLocaleString('fr-FR', { maximumFractionDigits: 2 }));
        var m = hvNum(l.montant_ht);
        return '<div class="hv-lg"><span class="hv-lg-d">' + hvEsc(hvPhrase(l.description)) + '</span>'
          + (qs ? '<span class="hv-lg-q">' + hvEsc(qs) + '</span>' : '')
          + '<span class="hv-lg-m">' + (m ? hvEur(m) : 'offert') + '</span></div>';
      }).join('');
    };
    var av = (ls || []).filter(function (l) { return l.description; });
    return '<div class="hv-lines">' + bloc('Main-d’œuvre', av.filter(estMo), true) + bloc('Pièces et fournitures', av.filter(function (l) { return !estMo(l); }), false) + '</div>';
  }
  function hvIntervention(r, det) {
    var badges = (r.garantie ? '<span class="hv-bdg hv-gar">Garantie</span>' : '') + (hvEstAtelier(r) ? '' : '<span class="hv-bdg hv-vte">Vente</span>');
    var sub = [];
    if (r.client_nom) sub.push('Facturé à <b>' + hvEsc(hvNom(r.client_nom)) + '</b>');
    if (r.site) sub.push(hvEsc(r.site));
    if (r.num_or) sub.push('OR ' + hvEsc(r.num_or)); else if (r.num_fact) sub.push('Facture ' + hvEsc(r.num_fact));
    if (r.date_livraison) sub.push('livré le ' + hvEsc(hvDate(r.date_livraison)));
    var fin = [];
    if (r.financement) fin.push('Financement : ' + hvEsc(r.financement));
    if (r.utilisateur) fin.push('Utilisateur : <b>' + hvEsc(hvNom(r.utilisateur)) + '</b>');
    var h = '<div class="hv-t">' + hvEsc(r.titre || 'Intervention atelier') + badges + '</div>'
      + (sub.length ? '<div class="hv-s">' + sub.join(' · ') + '</div>' : '')
      + (fin.length ? '<div class="hv-s">' + fin.join(' · ') + '</div>' : '');
    var ls = det && r.num_or ? (det[String(r.num_or)] || []) : [];
    if (ls.length) h += '<details class="hv-det"><summary>Détail (' + ls.length + ' ligne' + (ls.length > 1 ? 's' : '') + ')</summary>' + hvLignes(ls) + '</details>';
    else if (hvEstAtelier(r)) h += '<div class="hv-nd">Détail des opérations non transmis par le DMS.</div>';
    return h;
  }
  function hvRenderTab(st, startLoad) {
    if (st.apvLoading) return '<div class="hv-empty">Chargement de l’historique…</div>';
    if (!st.apv) { startLoad(); return '<div class="hv-empty">Chargement de l’historique…</div>'; }
    var h = HV_CSS + '<div style="font-size:16px;font-weight:800;color:#1F4A85;margin-bottom:4px">Historique du véhicule</div>'
      + '<div style="font-size:13px;color:#9bb3d1;margin-bottom:16px">Toutes ses factures dans le groupe — atelier, magasin et ventes —, quel que soit le client facturé</div>';
    if (!st.apv.length) return h + '<div class="hv-empty">Aucune facture pour ce véhicule.</div>';
    var rows = st.apv.slice().sort(function (a, b) { return String(b.date_fac || '').localeCompare(String(a.date_fac || '')); });
    var at = rows.filter(hvEstAtelier);
    var tot = at.reduce(function (s, r) { return s + (hvNum(r.montant_ht) || 0); }, 0);
    var detaillees = at.filter(function (r) { return r.nb_lignes > 0; });
    var mo = detaillees.reduce(function (s, r) { return s + (hvNum(r.mo_ht) || 0); }, 0);
    var der = at[0] && at[0].date_fac;
    h += '<div class="hv-kpis">'
      + '<div class="hv-kpi"><div class="hv-kpi-l">Total atelier HT</div><div class="hv-kpi-v">' + hvEur(tot) + '</div><div class="hv-kpi-n">' + at.length + (at.length > 1 ? ' factures' : ' facture') + '</div></div>'
      + '<div class="hv-kpi"><div class="hv-kpi-l">Main-d’œuvre HT</div><div class="hv-kpi-v">' + (detaillees.length ? hvEur(mo) : '—') + '</div><div class="hv-kpi-n">' + (detaillees.length ? 'sur ' + detaillees.length + ' facture' + (detaillees.length > 1 ? 's' : '') + ' détaillée' + (detaillees.length > 1 ? 's' : '') : 'détail non transmis') + '</div></div>'
      + '<div class="hv-kpi"><div class="hv-kpi-l">Dernier passage atelier</div><div class="hv-kpi-v">' + (der ? hvDateLong(der) : '—') + '</div><div class="hv-kpi-n">' + (der ? hvDepuis(der) : '') + '</div></div>'
      + '</div>';
    h += '<table class="hv-tab"><thead><tr><th class="c-date">Date</th><th>Intervention</th><th class="c-num">Main-d’œuvre</th><th class="c-num">Pièces</th><th class="c-num">Total HT</th></tr></thead><tbody>';
    var an = null;
    var achat = st.achat ? String(st.achat).slice(0, 10) : null, achatFait = !achat;
    var achatLigne = function () {
      achatFait = true;
      // Prix d'achat : rendu par la base aux seuls chefs des ventes et à leur hiérarchie.
      var pa = st.paAchat ? hvNum(st.paAchat.montant) : null;
      return '<tr class="hv-achat"><td colspan="' + (pa != null ? 4 : 5) + '"><div class="hv-achat-l">Achat du VO · ' + hvEsc(hvDate(achat)) + (pa != null ? ' · ' + st.paAchat.lbl.replace('Prix', 'prix') : '') + '</div></td>'
        + (pa != null ? '<td class="c-num c-tot" style="color:#2f8a76">' + hvEur(pa) + '</td>' : '') + '</tr>';
    };
    // bandeau d'annee : emis une fois par annee, y compris pour l'annee de l'achat
    // quand aucune facture ne la porte (la barre se place alors sous son annee).
    var annee = function (a) {
      if (!a || a === an) return '';
      an = a;
      var ta = at.filter(function (x) { return String(x.date_fac || '').slice(0, 4) === a; }).reduce(function (s, x) { return s + (hvNum(x.montant_ht) || 0); }, 0);
      return '<tr class="hv-annee"><td colspan="4">' + a + '</td><td class="c-num">' + (ta ? hvEur(ta) : '') + '</td></tr>';
    };
    var barreAchat = function () { return annee(achat.slice(0, 4)) + achatLigne(); };
    rows.forEach(function (r) {
      if (!achatFait && String(r.date_fac || '').slice(0, 10) < achat) h += barreAchat();
      h += annee(r.date_fac ? String(r.date_fac).slice(0, 4) : null);
      var cls = (hvEstAtelier(r) ? '' : 'hv-vente') + ((hvNum(r.montant_ht) || 0) < 0 ? ' hv-avoir' : '');
      h += '<tr' + (cls.trim() ? ' class="' + cls.trim() + '"' : '') + '>'
        + '<td class="c-date">' + hvEsc(hvDate(r.date_fac)) + '</td>'
        + '<td>' + hvIntervention(r, st.apvDet) + '</td>'
        + '<td class="c-num">' + (r.nb_lignes > 0 && hvNum(r.mo_ht) ? hvEur(r.mo_ht) : '—') + '</td>'
        + '<td class="c-num">' + (r.nb_lignes > 0 && hvNum(r.pieces_ht) ? hvEur(r.pieces_ht) : '—') + '</td>'
        + '<td class="c-num c-tot">' + hvEur(r.montant_ht) + '</td></tr>';
    });
    if (!achatFait) h += barreAchat();
    h += '</tbody><tfoot><tr><td colspan="4" style="padding:11px 10px 0;border-top:1.5px solid #d7e2f0;color:#54678a;font-weight:600">Total atelier</td>'
      + '<td class="c-num c-tot" style="padding:11px 10px 0;border-top:1.5px solid #d7e2f0">' + hvEur(tot) + '</td></tr></tfoot></table>';
    return h;
  }
  async function hvLoad(st, client, vin, rerender) {
    st.apvLoading = true; rerender();
    try {
      if (!client) { st.apv = []; st.apvDet = null; }
      else {
        var res = await Promise.all([
          client.rpc('vehicule_historique_v2', { p_vin: vin }).then(function (r) { return r.error ? client.rpc('vehicule_historique', { p_vin: vin }) : r; }),
          client.rpc('apv_vehicule_detail', { p_vin: vin }).then(function (r) { return r; }, function () { return { error: true }; })
        ]);
        var h = res[0], d = res[1];
        if (h.error) {
          var v = await client.from('APV').select('DT_FAC,NUM_FACT_DMS,NUM_OR,SITE,MT_TOT_MO,MT_TOT_PIECE_INT,MT_TOT_FACT_HT').eq('VIN', vin);
          st.apv = (v.data || []).map(function (x) {
            return { type_doc: 'APV', num_or: x.NUM_OR, num_fact: x.NUM_FACT_DMS, date_fac: x.DT_FAC, site: x.SITE, titre: 'Intervention atelier',
                     nb_lignes: 0, montant_ht: x.MT_TOT_FACT_HT };
          });
          st.apvDet = null;
        } else {
          st.apv = h.data || [];
          st.achat = (st.row && st.row.D_ACHAT) || null;
          st.paAchat = vfPaTtc(st.row);
          if (!st.achat) {
            try { var sa = await client.from('v_liste_vo').select('D_ACHAT,PA_HT_TTC,TVA,CODETVA').eq('VIN', vin).limit(1); st.achat = (sa.data && sa.data[0] && sa.data[0].D_ACHAT) || null; st.paAchat = vfPaTtc(sa.data && sa.data[0]) || st.paAchat; } catch (e2) { st.achat = null; }
          }
          st.apvDet = null;
          if (!d.error && Array.isArray(d.data)) {
            st.apvDet = {};
            d.data.forEach(function (l) { if (!l.description) return; var k = String(l.num_or || ''); (st.apvDet[k] = st.apvDet[k] || []).push(l); });
          }
        }
      }
    } catch (e) { console.error('[historique véhicule]', e); st.apv = []; st.apvDet = null; }
    st.apvLoading = false; rerender();
  }




  // ── Routeur clic ─────────────────────────────────────────────────────────
  window.__kanRoute = function (e) {
    if (e.__kanDone) return;
    if (!(e.target.closest && e.target.closest('#kanban-root'))) return;
    e.__kanDone = true;

    const more = e.target.closest('[data-kmore]');
    if (more) { const k = more.getAttribute('data-kmore'); state.colLimit = state.colLimit || {}; state.colLimit[k] = ((state.colLimit[k]) || KAN_PAGE) + KAN_PAGE; render(); return; }

    const f = e.target.closest('[data-filter]');
    if (f) { const [g, v] = f.getAttribute('data-filter').split(':'); if (g === 'type') state.fType = v; else if (g === 'client') state.fClient = v; else if (g === 'fin') state.fFin = v; else if (g === 'opp') { state.fOpp = v; try { localStorage.setItem('od.kanban.fOpp', v); } catch (x) {} } render(); return; }

    const menuBtn = e.target.closest('[data-menu]');
    if (menuBtn) { const id = Number(menuBtn.getAttribute('data-menu')); state.menuFor = (state.menuFor === id) ? null : id; render(); return; }

    const go = e.target.closest('[data-go]');
    if (go) { const [id, to] = go.getAttribute('data-go').split(':'); doMove(Number(id), to); return; }

    const arch = e.target.closest('[data-archive]');
    if (arch) {
      const idA = Number(arch.getAttribute('data-archive'));
      const cA = findCard(idA);
      // Une commande s'abandonne seule : l'affaire lui survit, et BACS n'aurait
      // de toute facon pas accepte l'abandon de l'affaire qui la porte.
      if (cA && cA.nature === 'commande' && cA.bacs_sf_id && /^801/.test(String(cA.bacs_sf_id))) {
        abandonnerProposition(idA, cA.bacs_sf_id, cA.vehicule); return;
      }
      // Affaire venue de BACS : l'archivage vaut abandon et doit etre repercute
      // chez le constructeur. Les autres affaires gardent l'archivage simple.
      if (cA && cA.id_affaire_bacs) { ouvrirAbandon(idA); return; }
      doMove(idA, 'archived'); return;
    }

    const pdf = e.target.closest('[data-pdf]');
    if (pdf) { const [id, kind] = pdf.getAttribute('data-pdf').split(':'); pdfDoc(Number(id), kind, pdf.getAttribute('data-maj') || null); return; }

    const bacs = e.target.closest('[data-bacs]');
    if (bacs) {
      const rid = bacs.getAttribute('data-bacs') || '';
      const seg = rid.slice(0, 3) === '006' ? 'opportunity' : (rid.slice(0, 3) === '801' ? 'order' : 'quote');
      try { (wwLib.getFrontWindow ? wwLib.getFrontWindow() : window).open('https://toyota-france.my.site.com/bacs2/s/' + seg + '/' + rid, '_blank', 'noopener'); } catch (err) {}
      return;
    }
    const vnch = e.target.closest('[data-vnchoose]');
    if (vnch) { choisirQuoteVN(Number(vnch.getAttribute('data-vnchoose'))); return; }
    const mod = e.target.closest('[data-modif]');
    if (mod) { modifPropale(Number(mod.getAttribute('data-modif'))); return; }

    // Fiche client
    const fiche = e.target.closest('[data-fiche]');
    if (fiche) { openClientFichePcom(Number(fiche.getAttribute('data-fiche')), fiche); return; }

    // Fiche VO (véhicule cliquable)
    const vehLink = e.target.closest('[data-vin]');
    if (vehLink) { kanOpenFicheVO(vehLink.getAttribute('data-vin')); return; }

    const kr = e.target.closest('[data-krange]');
    if (kr) { openRangePickerKan(kr); return; }

    // v80 : retour au mois en cours
    if (e.target.closest('[data-kmois]')) { const m = moisCourantKan(); applyPeriodKan(m.from, m.to); return; }

    const so = e.target.closest('[data-selopen]');
    if (so) { state.selOpen = !state.selOpen; if (state.selOpen) loadVendeurs(); render(); return; }

    const ve = e.target.closest('[data-vend]');
    if (ve) {
      state.vendeurId = Number(ve.getAttribute('data-vend')); state.vendeurName = ve.getAttribute('data-vname') || ''; state.selOpen = false; state.cards = null; state.versionsData = {}; state.openVersions = null;
      // v54 : marketing, personne d'un autre site -> la top nav suit (les affaires sont lues par site).
      const vs = ve.getAttribute('data-vsite');
      if (estMarque() && vs != null && String(vs) !== String(state.busSite)) {
        state.busSite = Number(vs);
        try { const b = siteBus(); if (b && b.setSiteId) b.setSiteId(Number(vs)); } catch (x) { }
      }
      loadData(); return;
    }

    const vb = e.target.closest('[data-versions]');
    if (vb) { const id = Number(vb.getAttribute('data-versions')); state.openVersions = (state.openVersions === id) ? null : id; if (state.openVersions === id && state.versionsData[id] === undefined) loadVersions(id); render(); return; }

    const sp = e.target.closest('[data-setprop]');
    if (sp) { setAsPropale(Number(sp.getAttribute('data-setprop'))); return; }

    let dirty = false;
    if (state.menuFor != null && !e.target.closest('.kc-menu') && !e.target.closest('[data-menu]')) { state.menuFor = null; dirty = true; }
    if (state.selOpen && !e.target.closest('.k-vpanel') && !e.target.closest('[data-selopen]')) { state.selOpen = false; dirty = true; }
    if (dirty) render();
  };
  if (!window.__kanDocClickBound) {
    doc.addEventListener('click', function (e) { if (window.__kanRoute) window.__kanRoute(e); }, true);
    window.__kanDocClickBound = true;
  }

  window.__kanVendSearch = function (val) {
    state.vendeurSearch = val; render();
    const inp = doc.querySelector('#kanban-root .k-vsearch');
    if (inp) { inp.focus(); try { inp.setSelectionRange(val.length, val.length); } catch (e) { } }
  };

  doc.addEventListener('change', function (e) {
    const d = e.target.closest && e.target.closest('[data-period]');
    if (!d || !e.target.closest('#kanban-root')) return;
    const which = d.getAttribute('data-period'), val = d.value;
    if (!val) return;
    state.period[which] = val;
    if (state.period.from && state.period.to && state.period.from <= state.period.to) { memoPeriodKan(); state.cards = null; loadData(); }
  }, true);

  function bindDnD() {
    if (window.__kanDnDBound) return;
    window.__kanDnDBound = true;
    doc.addEventListener('dragstart', function (e) {
      const card = e.target.closest && e.target.closest('[data-card]');
      if (!card || !e.target.closest('#kanban-root')) return;
      try { e.dataTransfer.setData('text/plain', card.getAttribute('data-card') + '|' + card.getAttribute('data-from')); e.dataTransfer.effectAllowed = 'move'; } catch (x) { }
      card.classList.add('dragging');
    }, true);
    doc.addEventListener('dragend', function (e) {
      const card = e.target.closest && e.target.closest('[data-card]');
      if (card) card.classList.remove('dragging');
      doc.querySelectorAll('#kanban-root .kan-col.over').forEach(el => el.classList.remove('over'));
    }, true);
    doc.addEventListener('dragover', function (e) {
      const col = e.target.closest && e.target.closest('[data-col]');
      if (!col || !e.target.closest('#kanban-root')) return;
      const dragging = doc.querySelector('#kanban-root .kc-card.dragging');
      if (!dragging) return;
      if (canMove(dragging.getAttribute('data-from'), col.getAttribute('data-col'), dragging.getAttribute('data-kbacs') === '1', dragging.getAttribute('data-kforce') === '1')) { e.preventDefault(); col.classList.add('over'); }
    }, true);
    doc.addEventListener('dragleave', function (e) { const col = e.target.closest && e.target.closest('[data-col]'); if (col) col.classList.remove('over'); }, true);
    doc.addEventListener('drop', function (e) {
      const col = e.target.closest && e.target.closest('[data-col]');
      if (!col || !e.target.closest('#kanban-root')) return;
      e.preventDefault(); col.classList.remove('over');
      let raw = ''; try { raw = e.dataTransfer.getData('text/plain'); } catch (x) { }
      if (!raw) return;
      const [id, from] = raw.split('|'), to = col.getAttribute('data-col');
      // v82 : les écouteurs sont posés UNE fois par fenêtre ; après un retour
      // sur la page, ils appartenaient à l'instance précédente du module, qui
      // rechargeait et dessinait un tableau détaché — la carte restait dans sa
      // colonne jusqu'au clic suivant. On passe par l'instance montée.
      const K = window.__kanCourant || {};
      const cd = K.findCard ? K.findCard(Number(id)) : null;
      if (cd && K.canMoveCard(cd, to)) K.doMove(Number(id), to);
    }, true);
  }
  window.__kanCourant = { findCard: findCard, canMoveCard: canMoveCard, doMove: doMove };
  bindDnD();

  const ICON_PDF = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>';
  const ICON_EDIT = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';
  const ICON_CART = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2.2l2.4 11.4a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.55L21 8H6"/></svg>';
  const ICON_X = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  const ICON_SEARCH_VN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  const ICON_TRASH = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
  const ICON_MOVE = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>';

  function MOCK_CARDS() {
    return normalizeCards([
      { id_propale_bdc: 1, status: 'draft', id_client: 101, client: 'M. Fabre', client_type: 'particulier', vehicule: 'Peugeot 3008 GT', vin: 'VF3A001', vn_vo: 'VO', montant: 28900, financement: 'comptant', maj: ymdAgo(2), nb_versions: 2 },
      { id_propale_bdc: 2, status: 'draft', id_client: 102, client: 'SARL Tournier', client_type: 'societe', vehicule: 'Peugeot Partner', vin: 'VF3B002', vn_vo: 'VN', montant: 21500, financement: 'financement', maj: ymdAgo(9), nb_versions: 1 },
      { id_propale_bdc: 3, status: 'propale', id_client: 103, client: 'Mme Roussel', client_type: 'particulier', vehicule: 'Renault Clio V', vin: 'VF1C003', vn_vo: 'VN', montant: 23100, financement: 'financement', maj: ymdAgo(4), nb_versions: 3 },
      { id_propale_bdc: 4, status: 'propale', id_client: 104, client: 'M. Lemoine', client_type: 'particulier', vehicule: 'Citroën C5 Aircross', vin: 'VF7D004', vn_vo: 'VO', montant: 34100, financement: 'comptant', maj: ymdAgo(26), nb_versions: 1 },
      { id_propale_bdc: 5, status: 'bdc', id_client: 105, client: 'M. Aubert', client_type: 'particulier', vehicule: 'Peugeot 5008 Allure', vin: 'VF3E005', vn_vo: 'VN', montant: 31800, financement: 'financement', maj: ymdAgo(1), nb_versions: 1 },
      { id_propale_bdc: 6, status: 'win', id_client: 106, client: 'Mme Garnier', client_type: 'particulier', vehicule: 'Renault Captur', vin: 'VF1F006', vn_vo: 'VO', montant: 26400, financement: 'comptant', maj: ymdAgo(3), nb_versions: 1 },
      { id_propale_bdc: 7, status: 'lose', id_client: 107, client: 'Transports Béziers', client_type: 'societe', vehicule: 'VW T-Roc', vin: 'WVGG007', vn_vo: 'VN', montant: 19900, financement: 'financement', maj: ymdAgo(12), nb_versions: 1 }
    ]);
  }
  function ymdAgo(d) { const x = new Date(); x.setDate(x.getDate() - d); return ymd(x); }

  const STYLE = '<style>' +
    '#kanban-root .kan{font-family:"Nunito Sans",sans-serif;color:#1c2b45}' +
    '#kanban-root .kan-load,#kanban-root .kan-err{padding:24px;text-align:center;color:#888780;font-size:14px}' +
    '#kanban-root .kan-err{color:#a32d2d}' +
    '#kanban-root .kan-hint{background:#eef3fb;border:1px solid #d9e4f5;color:#2a5ea9;border-radius:10px;padding:10px 14px;font-size:13px;font-weight:600;margin-bottom:12px}' +
    '#kanban-root .k-vend-nosite .k-vend-n{color:#888780;font-weight:700}' +
    '#kanban-root .kan-toolbar{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}' +
    '#kanban-root .k-vend{display:flex;flex-direction:column;line-height:1.1}' +
    '#kanban-root .k-vend-l{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#888780}' +
    '#kanban-root .k-vend-n{font-size:15px;font-weight:800;color:#2a5ea9}' +
    '#kanban-root .k-vend-sel{position:relative}' +
    '#kanban-root .k-vend-btn{background:#fff;border:1px solid #ece9e1;border-radius:10px;padding:5px 12px;cursor:pointer;text-align:left;font-family:inherit}' +
    '#kanban-root .k-vend-btn:hover{border-color:#2a5ea9}' +
    '#kanban-root .k-caret{font-size:10px;color:#888780}' +
    '#kanban-root .k-vpanel{position:absolute;top:calc(100% + 6px);left:0;z-index:30;width:300px;max-height:380px;overflow-y:auto;background:#fff;border:1px solid #ece9e1;border-radius:12px;box-shadow:0 12px 32px rgba(42,94,169,.16);padding:8px}' +
    '#kanban-root .k-vsearch{width:100%;border:1px solid #ece9e1;border-radius:8px;padding:8px 11px;font-family:inherit;font-size:13px;color:#1c2b45;box-sizing:border-box;margin-bottom:6px}' +
    '#kanban-root .k-vsearch:focus{outline:none;border-color:#2a5ea9}' +
    '#kanban-root .k-vempty{font-size:12px;color:#b4b2a9;padding:10px;text-align:center}' +
    '#kanban-root .k-vgroup{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#888780;padding:8px 8px 4px}' +
    '#kanban-root .k-vitem{display:flex;align-items:center;gap:6px;width:100%;text-align:left;background:none;border:none;border-radius:8px;padding:8px 10px;font-family:inherit;font-size:13px;font-weight:700;color:#1c2b45;cursor:pointer}' +
    '#kanban-root .k-vitem:hover{background:rgba(172,197,228,.18)}' +
    '#kanban-root .k-vitem.on{background:#2a5ea9;color:#fff}' +
    '#kanban-root .k-dates{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
    '#kanban-root .k-range.k-range-autre{border-color:#B25E00;color:#B25E00;background:#FFF6EA}' +
    '#kanban-root .k-autre{display:inline-flex;align-items:center;gap:8px;font-size:11.5px;font-weight:700;color:#B25E00;background:#FFF6EA;border:1px solid #F2D3A8;border-radius:10px;padding:4px 6px 4px 10px}' +
    '#kanban-root .k-mois{font-family:inherit;font-size:11.5px;font-weight:800;color:#fff;background:#2a5ea9;border:0;border-radius:8px;padding:5px 10px;cursor:pointer}' +
    '#kanban-root .k-mois:hover{background:#1F4A85}' +
    '#kanban-root .k-date{border:1px solid #ece9e1;border-radius:8px;padding:6px 9px;font-family:inherit;font-size:12px;color:#1c2b45;background:#fff}' +
    '#kanban-root .k-date:focus{outline:none;border-color:#2a5ea9}' +
    '#kanban-root .k-date-sep{color:#b4b2a9}' +
    '#kanban-root .k-range{background:#fff;border:1px solid #ece9e1;border-radius:10px;padding:7px 12px;font-family:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer;display:inline-flex;align-items:center;gap:6px}' +
    '#kanban-root .k-range:hover{border-color:#2a5ea9}' +
    '#kanban-root .k-perim{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}' +
    '#kanban-root .k-perim-row{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}' +
    '#kanban-root .k-perim-lvl{display:flex;flex-direction:column;gap:3px}' +
    '#kanban-root .k-perim-lbl{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#888780}' +
    '#kanban-root .k-perim-sel{border:1px solid #ece9e1;border-radius:9px;padding:6px 10px;font-family:inherit;font-size:13px;font-weight:700;color:#2a5ea9;background:#fff;cursor:pointer}' +
    '#kanban-root .k-perim-sel:focus{outline:none;border-color:#2a5ea9}' +
    '#kanban-root .k-perim-load{font-size:12px;color:#9bb3d1}' +
    '#kanban-root .k-filters{display:flex;gap:10px;flex-wrap:wrap;margin-left:auto}' +
    '#kanban-root .k-fgroup{display:flex;gap:4px;background:#f7f6f2;border-radius:10px;padding:3px}' +
    '#kanban-root .k-chip{font-size:12px;font-weight:700;color:#2a5ea9;border-radius:8px;padding:5px 11px;cursor:pointer;user-select:none}' +
    '#kanban-root .k-chip:hover{background:rgba(172,197,228,.20)}' +
    '#kanban-root .k-chip.on{background:#2a5ea9;color:#fff}' +
    '#kanban-root .kan-board{display:flex;gap:12px;overflow-x:auto;padding-bottom:6px;align-items:flex-start}' +
    '#kanban-root .kan-col{flex:1;min-width:200px;background:#f7f6f2;border-radius:14px;padding:8px;transition:background .12s}' +
    '#kanban-root .kan-col.over{background:rgba(42,94,169,.10);outline:2px dashed #acc5e4}' +
    '#kanban-root .kc-head{padding:8px 10px 10px}' +
    '#kanban-root .kc-title{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:800;color:#1c2b45}' +
    '#kanban-root .kc-dot{width:9px;height:9px;border-radius:50%;background:#b4b2a9}' +
    '#kanban-root .kc-draft .kc-dot{background:#acc5e4}' +
    '#kanban-root .kc-propale .kc-dot{background:#fac055}' +
    '#kanban-root .kc-bdc .kc-dot{background:#2a5ea9}' +
    '#kanban-root .kc-win .kc-dot{background:#53bda7}' +
    '#kanban-root .kc-lose .kc-dot{background:#d97070}' +
    '#kanban-root .kc-n{margin-left:auto;font-size:12px;font-weight:700;color:#888780;background:#fff;border-radius:20px;padding:1px 9px}' +
    // Nombre de documents (simulations / commandes) quand il depasse le nombre
    // d'affaires : une carte peut en regrouper plusieurs.
    '#kanban-root .kc-n-docs{font-weight:600;color:#b4b1a9;margin-left:1px}' +
    '#kanban-root .kc-sum{font-size:12px;color:#888780;margin-top:3px;display:flex;align-items:center;gap:8px}' +
    '#kanban-root .kc-conv{color:#2c7a68;font-weight:700}' +
    '#kanban-root .kc-body{display:flex;flex-direction:column;gap:8px;min-height:40px}' +
    '#kanban-root .kc-empty{text-align:center;color:#cfcdc5;font-size:13px;padding:10px}' +
    '#kanban-root .kc-more{display:block;width:100%;margin:6px 0 2px;padding:8px 10px;border:1px dashed #b5c7e3;border-radius:10px;background:#eaf0f9;color:#1f4a87;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}' +
    '#kanban-root .kc-more:hover{background:#dde7f5}' +
    '#kanban-root .kc-more-n{font-weight:500;opacity:.8}' +
    '#kanban-root .kc-card{position:relative;background:#fff;border:0.5px solid #ece9e1;border-left:3px solid #cfcdc5;border-radius:10px;padding:10px 12px;cursor:grab;transition:box-shadow .12s}' +
    '#kanban-root .kc-card:hover{box-shadow:0 4px 14px rgba(42,94,169,.10)}' +
    '#kanban-root .kc-card.dragging{opacity:.45}' +
    '#kanban-root .kc-card.vt-vn{border-left-color:#53bda7}' +
    '#kanban-root .kc-card.vt-vo{border-left-color:#fac055}' +
    '#kanban-root .kc-card.moving{pointer-events:none}' +
    '#kanban-root .kc-spin{position:absolute;inset:0;background:rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;border-radius:10px;z-index:3}' +
    '#kanban-root .kc-spinner{width:18px;height:18px;border:2px solid #acc5e4;border-top-color:#2a5ea9;border-radius:50%;animation:kanspin .7s linear infinite}' +
    '@keyframes kanspin{to{transform:rotate(360deg)}}' +
    '#kanban-root .kc-cli{font-size:14px;font-weight:800;color:#1c2b45;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.kc-cree{position:absolute;top:6px;right:9px;font-size:10px;font-weight:700;color:#9c9a93;line-height:1;letter-spacing:.02em}' +
    '#kanban-root .kc-cli-link{background:none;border:none;padding:0;font:inherit;font-weight:800;color:#1c2b45;cursor:pointer;text-align:left;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#kanban-root .kc-cli-link:hover{color:#2a5ea9;text-decoration:underline}' +
    '#kanban-root .kc-cli-loading{opacity:.5;pointer-events:none}' +
    '#kanban-root .kc-veh-link{background:none;border:none;padding:0;font:inherit;font-size:12px;color:#888780;cursor:pointer;text-align:left}' +
    '#kanban-root .kc-veh-link:hover{color:#fac055;text-decoration:underline}' +
    '#kanban-root .kc-ctype{font-size:10px;font-weight:700;color:#888780;background:#f7f6f2;border-radius:5px;padding:1px 6px}' +
    '#kanban-root .kc-photo{position:relative;margin:8px 0 2px;border-radius:9px;overflow:hidden;background:#eef4fb;line-height:0}' +
    '#kanban-root .kc-photo img{width:100%;height:92px;object-fit:contain;display:block}' +
    '#kanban-root .kc-photo-c{position:absolute;left:6px;bottom:6px;font-size:10.5px;font-weight:800;color:#1f4a87;background:rgba(255,255,255,.92);border-radius:5px;padding:2px 7px;line-height:1.4;max-width:calc(100% - 12px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#kanban-root .kc-veh{font-size:12px;color:#888780;margin:3px 0 8px;display:flex;align-items:center;gap:6px}' +
    '#kanban-root .kc-vdot{width:7px;height:7px;border-radius:50%;background:#cfcdc5;flex-shrink:0}' +
    '#kanban-root .vt-vn .kc-vdot{background:#53bda7}#kanban-root .vt-vo .kc-vdot{background:#fac055}' +
    '#kanban-root .kc-vt{font-size:10px;font-weight:800;color:#888780}' +
    '#kanban-root .kc-row{display:flex;align-items:center;justify-content:space-between;gap:8px}' +
    '#kanban-root .kc-eur{font-size:14px;font-weight:800;color:#1c2b45}' +
    '#kanban-root .k-age{font-size:10px;font-weight:700;border-radius:6px;padding:2px 7px}' +
    '#kanban-root .k-age.ok{background:rgba(83,189,167,.16);color:#2c7a68}' +
    '#kanban-root .k-age.warn{background:rgba(250,192,85,.22);color:#8a6410}' +
    '#kanban-root .k-age.late{background:rgba(217,112,112,.16);color:#b23433}' +
    '#kanban-root .kc-vers{font-size:11px;font-weight:700;color:#888780;margin-top:6px;background:#f7f6f2;border:none;border-radius:6px;padding:3px 9px;cursor:pointer;font-family:inherit}' +
    '#kanban-root .kc-vers:hover{background:rgba(172,197,228,.20);color:#2a5ea9}' +
    '#kanban-root .kc-vlist{margin-top:7px;display:flex;flex-direction:column;gap:5px}' +
    '#kanban-root .kc-vload{font-size:11px;color:#b4b2a9;padding:4px 2px}' +
    '#kanban-root .kc-vrow{display:flex;align-items:center;gap:8px;background:#f7f6f2;border-radius:8px;padding:6px 9px}' +
    '#kanban-root .kc-vrow.off{background:rgba(250,192,85,.14)}' +
    '#kanban-root .kc-vinfo{display:flex;align-items:center;gap:8px;min-width:0;flex:1}' +
    '#kanban-root .kc-vst{font-size:10px;font-weight:800;border-radius:5px;padding:1px 7px;text-transform:uppercase;letter-spacing:.02em}' +
    '#kanban-root .kc-vst-draft{background:#e7ebf0;color:#5a6b80}' +
    '#kanban-root .kc-vst-propale{background:rgba(250,192,85,.28);color:#8a6410}' +
    '#kanban-root .kc-vst-bdc{background:rgba(42,94,169,.14);color:#2a5ea9}' +
    '#kanban-root .kc-vst-win{background:rgba(83,189,167,.20);color:#2c7a68}' +
    '#kanban-root .kc-vst-lose{background:rgba(217,112,112,.18);color:#b23433}' +
    '#kanban-root .kc-vmt{font-size:12px;font-weight:700;color:#1c2b45}' +
    '#kanban-root .kc-vset{font-size:11px;font-weight:700;color:#fff;background:#2a5ea9;border:none;border-radius:7px;padding:5px 9px;cursor:pointer;white-space:nowrap}' +
    '#kanban-root .kc-vset:hover{background:#1f4a87}' +
    '#kanban-root .kc-vactive{font-size:10px;font-weight:800;color:#8a6410;text-transform:uppercase;letter-spacing:.03em}' +
    '#kanban-root .kc-actions{display:flex;align-items:center;gap:6px;margin-top:9px;padding-top:8px;border-top:1px solid #f1efe8}' +
    '#kanban-root .kc-ic{width:28px;height:28px;border-radius:7px;border:1px solid #ece9e1;background:#fff;color:#2a5ea9;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;transition:.12s}' +
    '#kanban-root .kc-ic:hover{background:rgba(42,94,169,.08);border-color:#2a5ea9}' +
    '#kanban-root .kc-ic[data-pdf]{color:#d97070}#kanban-root .kc-ic[data-pdf]:hover{background:rgba(217,112,112,.10);border-color:#d97070}' +
    '#kanban-root .kc-plural{display:inline-flex;align-items:center;gap:7px;border:1px solid #cfe0f4;background:#eef3fa;color:#1f4a87;border-radius:20px;padding:3px 4px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;transition:.12s}' +
    '#kanban-root .kc-plural:hover{background:#e2ecfa;border-color:#2a5ea9}' +
    '#kanban-root .kc-plural-n{min-width:20px;height:20px;border-radius:50%;background:#2a5ea9;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11.5px}' +
    '#kanban-root .kc-plural-go{color:#7a98c5;font-size:15px;line-height:1;padding-right:6px}' +
    '#kanban-root .kc-bacs{background:#fff;border-color:#cfe0f4;color:#2a5ea9;font-weight:800;font-size:13px;line-height:1}' +
    '#kanban-root .kc-bacs:hover{background:#eef3fa;border-color:#2a5ea9;color:#1f4a87}' +
    '#kanban-root .kc-ic[data-archive]{color:#888780}' +
    '#kanban-root .kc-move{margin-left:auto}' +
    '#kanban-root .kc-menu{margin-top:8px;background:#fff;border:1px solid #ece9e1;border-radius:9px;padding:5px;display:flex;flex-direction:column;gap:3px;box-shadow:0 6px 18px rgba(42,94,169,.12)}' +
    '#kanban-root .kc-menu-b{font-size:12px;font-weight:700;color:#2a5ea9;background:#f7f6f2;border:none;border-radius:7px;padding:7px 10px;text-align:left;cursor:pointer}' +
    '#kanban-root .kc-menu-b:hover{background:rgba(42,94,169,.10)}' +
    '#kanban-root .kc-menu-empty{font-size:11px;color:#b4b2a9;padding:6px 8px}' +
    '#kanban-root #kan-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:80;font-size:13px;font-weight:700;color:#fff;padding:10px 18px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.18);opacity:0;transition:opacity .25s;pointer-events:none}' +
    '#kanban-root #kan-toast.ok{background:#2c7a68}' +
    '#kanban-root #kan-toast.err{background:#b23433}' +
    '#kanban-root #kan-toast.sticky{pointer-events:auto;display:flex;align-items:center;gap:14px;max-width:min(560px,92vw);text-align:left;line-height:1.35}' +
    '#kanban-root #kan-toast .kan-toast-x{background:rgba(255,255,255,.18);border:none;color:#fff;font-size:12px;font-weight:800;line-height:1;padding:6px 8px;border-radius:6px;cursor:pointer;flex:0 0 auto}' +
    '#kanban-root #kan-toast .kan-toast-x:hover{background:rgba(255,255,255,.34)}' +
    '@media(max-width:767px){#kanban-root .kan-toolbar{flex-direction:column!important;align-items:stretch!important;gap:10px!important}#kanban-root .k-dates{width:100%!important}#kanban-root .k-date{flex:1!important}#kanban-root .k-filters{margin-left:0!important;width:100%!important}#kanban-root .kan-board{flex-direction:column!important;overflow-x:visible!important;gap:14px!important;align-items:stretch!important}#kanban-root .kan-col{width:100%!important;min-width:0!important;background:#fff!important;border:1px solid #e8edf5;border-radius:12px;padding:0!important}#kanban-root .kc-head{position:sticky;top:0;z-index:4;border-radius:12px 12px 0 0;padding:11px 14px 10px;border-bottom:1px solid #eef0f4}#kanban-root .kc-body{padding:10px 12px;gap:10px}}' +
    '#kanban-root.kan-narrow .kan-toolbar{flex-direction:column!important;align-items:stretch!important;gap:10px!important}#kanban-root.kan-narrow .k-dates{width:100%!important}#kanban-root.kan-narrow .k-date{flex:1!important}#kanban-root.kan-narrow .k-filters{margin-left:0!important;width:100%!important}#kanban-root.kan-narrow .kan-board{flex-direction:column!important;overflow-x:visible!important;gap:14px!important;align-items:stretch!important}#kanban-root.kan-narrow .kan-col{width:100%!important;min-width:0!important;background:#fff!important;border:1px solid #e8edf5;border-radius:12px;padding:0!important}#kanban-root.kan-narrow .kc-head{position:sticky;top:0;z-index:4;border-radius:12px 12px 0 0;padding:11px 14px 10px;border-bottom:1px solid #eef0f4}#kanban-root.kan-narrow .kc-body{padding:10px 12px;gap:10px}' +
    '</style>';

  // Démarrage : le loader fournit __anchor et possède le cycle de vie (re-montage
  // SPA compris) -> plus d'attente d'ancre ni de filets de re-render.
  {
    const w = wwLib.getFrontWindow();
    if (w.oropraLoadUser) { await w.oropraLoadUser(); }
    if (perimMode() === 'self' && state.vendeurId == null) { state.vendeurId = getViewerId(); state.vendeurName = getViewerName(); }
    render(); loadData();
  }

  (function bindKanNarrow() {
    const W = (doc.defaultView || window);
    function apply() {
      const root = getRoot(); if (!root) return;
      let w = 0; try { w = root.getBoundingClientRect().width || root.clientWidth || 0; } catch (e) { }
      if (!w) return;
      if (w <= 700) root.classList.add('kan-narrow'); else root.classList.remove('kan-narrow');
    }
    apply();[120, 400, 900, 1800, 3200].forEach(d => setTimeout(apply, d));
    try {
      const root = getRoot();
      if (root && 'ResizeObserver' in W) { if (window.__kanRO) { try { window.__kanRO.disconnect(); } catch (e) { } } window.__kanRO = new W.ResizeObserver(apply); window.__kanRO.observe(root); }
      else { if (window.__kanResize) W.removeEventListener('resize', window.__kanResize); window.__kanResize = apply; W.addEventListener('resize', window.__kanResize); }
    } catch (e) { }
  })();

  (function bindKanBus(tries) {
    tries = tries || 0;
    const b = siteBus();
    if (!b) { if (tries < 120) setTimeout(() => bindKanBus(tries + 1), 250); return; }
    // L'abonnement au sélecteur de site ne se prend qu'une fois, mais le module est
    // remonté à chaque navigation : on garde un pointeur vers l'instance COURANTE,
    // sinon l'abonnement continue d'alimenter une instance morte et le kanban ne
    // réagit plus au changement de site.
    window.__kanApplyBusSite = applyBusSite;
    if (!window.__kanBusBound) {
      window.__kanBusBound = true;
      try { b.onChange(({ siteId }) => { if (window.__kanApplyBusSite) window.__kanApplyBusSite(siteId); }); } catch (e) { }
    }
    // Le bus peut ne pas encore avoir de site au montage : on attend sa valeur
    // plutot que de charger sans filtre.
    (function attendreSite(essais) {
      essais = essais || 0;
      let id = null;
      try { id = b.getSiteId(); } catch (e) { }
      if (id != null) { applyBusSite(id); return; }
      if (essais < 120) setTimeout(function () { attendreSite(essais + 1); }, 250);
    })();
  })();

}
});
