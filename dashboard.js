// ============================================================================
//  DASHBOARD — module One Data (OD.define)   v69 — PROFIL TEAM COLIN
//
//  v71 (23/12/2026, ticket #84) : nouvel indicateur VN « Facturation VN hors
//    grands comptes » (encadrement) : factures VN du DMS du mois, VD compris,
//    sans les vendeurs grands comptes ni les cessions internes au groupe
//    (perf_facturation_vn_periode). Volet par site et par vendeur, détail des
//    factures et export Excel.
//
//  v70 (22/12/2026, ticket #82) : le périmètre choisi dans le menu est retenu
//    sur l'appareil et repris à l'ouverture suivante, au lieu d'être remplacé
//    par le site de la barre du haut. La barre impose encore son site quand
//    on y change réellement de site.
//
//  v69 (22/12/2026) : ménage de l'en-tête. Plus de bandeau « qui décroche, et
//    sur quoi » ni de sélecteur VN / VO / VN + VO : les lignes VN, VO et
//    transverse portent déjà cette lecture ; la page reste sur VN + VO.
//
//  v68 (22/12/2026) : la tuile « Rendez-vous du jour » devient « RDV business
//    (5 j) » : rendez-vous hors livraison, atelier, réunion et absence, de
//    maintenant à la fin du cinquième jour ouvré (lundi à samedi), dash_detail
//    bloc rdv_5j.
//
//  v67 (22/12/2026) : DÉTAIL RÉEL ET EXPORT EXCEL. Le volet d'un indicateur
//    montre les lignes elles-mêmes (commandes, factures VO, véhicules en stock,
//    leads, rendez-vous) lues par dash_detail et réduites aux vendeurs et sites
//    que la tuile additionne ; la synthèse par vendeur ou site reste à un clic.
//    Les deux s'exportent en Excel (ExcelJS). Nouvel indicateur « Rendez-vous
//    du jour ». Départ commun : commandes VN et à approuver VN, labels VO et à
//    approuver VO, leads jamais contactés et rendez-vous du jour. Tuiles à une
//    seule bordure. Rythme : tous les vendeurs qui ont commandé, et un total.
//
//  v66 (22/12/2026) : INDICATEURS DE TÊTE EN TROIS LIGNES, AU CHOIX DE CHAQUE
//    UTILISATEUR. Une ligne VN, une ligne VO, une ligne transverse (leads,
//    agenda, affaires), six tuiles au plus chacune, lues sur l'agrégat de leur
//    univers quel que soit le sélecteur VN / VO. « Personnaliser mes
//    indicateurs » passe la page en mode édition : tuiles à retirer ou à
//    déplacer (flèches ou glisser-déposer), catalogue par domaine (VN, VO,
//    transverse) avec l'aperçu de chaque indicateur, recherche et familles,
//    « Revenir aux indicateurs de mon rôle ». Nouveaux indicateurs : AMC VN
//    (cg_vn_suivi), Facturation VO et TIS VO (perf_facturation_vo_periode),
//    Labels VO (dash_labels_vo), VO sans photo (vo_photos_reporting), taux de
//    traitement et contact dans le délai (perf_leads). Choix enregistré par
//    utilisateur (dash_kpi_lire / dash_kpi_enregistrer) ; sans choix, les
//    lignes par défaut du rôle.
//
//  v65 (03/12/2026) : dans le périmètre, le nom d'un vendeur qui a des leads
//    jamais contactés devient cliquable : sa liste (client, véhicule,
//    ancienneté, téléphone, ouvrir le lead) se déplie sous sa ligne. Même
//    liste que la tuile « Jamais contactés » (dash2_liste), lue pour le site
//    puis filtrée sur le vendeur. Ticket #48.
//
//  v64 (25/11/2026) : sous un site, seuls les vendeurs qui ont une activité
//    dans l'univers affiché (VN, VO ou les deux) sont listés.
//
//  v63 (25/11/2026) : le périmètre se déplie jusqu'aux VENDEURS de chaque
//    site (mêmes colonnes ; stock « — », il n'appartient pas à un vendeur).
//    Commandes attendues arrondies au grain vendeur × site × univers puis
//    additionnées : chaque niveau est la somme exacte de ses enfants.
//
//  v62 (25/11/2026) : ordre des lignes du périmètre identique en VN, VO et
//    VN + VO (tri calculé sur VN + VO, égalités départagées par le nom).
//
//  v61 (25/11/2026) : le tableau des entités devient le PÉRIMÈTRE DÉPLIABLE,
//    pour tous les rôles : total du périmètre de l'utilisateur, puis marques,
//    affaires, sites, avec les mêmes colonnes (barre commandes / objectif,
//    écart au rythme, retards, à approuver, à livrer, stock, financement).
//    Une affaire se sélectionne désormais DANS sa marque (niveau 'ra') : TEAM
//    TOY 92 Toyota et TEAM TOY 92 Lexus ne sont plus confondues. L'ordre des
//    lignes se calcule sur VN + VO quel que soit l'univers affiché (stable).
//
//  v60 (25/11/2026) :
//    · « Carnet » renommé « Commandes à livrer » (signées et transmises,
//      voiture pas encore livrée).
//    · Sélecteur VN / VO / Tout (chef et direction). Il filtre en mémoire les
//      lignes de dash2_lire, qui portent chacune leur univers (règle de la
//      page Performances : VD/VK en VO si le vendeur est VO, sinon VN).
//      Leads, pipe et rendez-vous n'ont pas d'univers : ils ne bougent pas.
//    · Lecture sur dash2_lire / dash2_liste (teamcolin_dash2_vnvo_carnet.sql).
//    · Carnet recalculé sur la même base que les commandes (équipe visible,
//      grands comptes exclus), sans les commandes déjà facturées au DMS ni
//      celles de plus de 180 jours : 1 437 au lieu de 4 612 le 25/11/2026.
//      Le reste est compté à part, « à clôturer dans BACS ». La famille
//      « Carnet de commandes » rejoint « Livraisons ».
//    · « À approuver » sur la même base, sans les variantes d'une affaire dont
//      une commande a déjà été transmise (même VIN, ou sans VIN).
//
//  v59 (25/11/2026) : grands chiffres en unités, jamais en euros (carnet =
//    nombre de commandes, stock = véhicules de plus de 90 j) ; les montants
//    passent en sous-titre et en gris dans le tableau des entités.
//
//  v58 (25/11/2026) : refonte du haut de page, demandée par Antoine.
//    · Le périmètre quitte la colonne de droite (elle laissait un grand vide
//      sous les tuiles) : un bouton dans l'en-tête ouvre l'arbre marque ›
//      affaire › site en menu déroulant. Valable pour tous les rôles.
//    · Les titres de famille sont lisibles (13 px, gras, bleu foncé).
//    · Direction : le bandeau ne répète plus les chiffres des tuiles. Il dit
//      où le périmètre va atterrir — réalisé sur objectif, rythme attendu à
//      date (jours ouvrés lun-sam, comme Performances), atterrissage prévu —
//      et nomme l'entité la plus en retard sur le rythme.
//    · Direction : nouveau tableau des entités (affaires, ou sites quand une
//      affaire est choisie), triable, une ligne = commandes contre objectif,
//      écart au rythme, livraisons en retard, à approuver, carnet, stock
//      dormant, financement. Un clic recentre la page sur l'entité.
//    · Libellés : « Argent engagé / Transmis, non soldé » devient « Carnet de
//      commandes / Transmises, non clôturées » (BACS Transmitted to TFR +
//      Validated, pas encore Closed). « Bloqués en approbation » devient
//      « À approuver », rangé dans Production : c'est de la production pas
//      encore transmise. Seuls les dossiers créés depuis 30 jours y comptent ;
//      ceux de plus de 90 jours sont des dossiers morts à archiver dans BACS
//      (337 sur 471 le 25/11/2026). Le carnet signale de même les commandes de
//      plus d'un an, probablement livrées mais jamais clôturées (782).
//      Prérequis SQL : teamcolin_dash_carnet_anciennete.sql (colonnes
//      ent_appro_30_*, ent_appro_90_*, ent_trans_365_* de dash_site_mois).
//      Sans elles, la page affiche les totaux bruts et le dit en console.
//    · Grands chiffres en unités, jamais en euros : les montants passent en
//      sous-titre (carnet, stock dormant, tableau des entités).
//    · Seules les concessions comptent : sites sans réseau (Wissous) et sites
//      atelier / logistique (Sceaux CTT, APV…) sont écartés dès la lecture, de
//      l'arbre du périmètre comme de tous les chiffres (25/11/2026).
//
//  v57 (04/11/2026) : dans les listes dépliées, le téléphone appelle par le
//    3CX du vendeur (comme le bouton « Appeler » de la fiche) ; le lien tel:
//    ne servait à rien sur un poste sans application d'appel.
//
//  v56 (04/11/2026) : retour vendeurs — dans les listes dépliées (à relancer,
//    livraisons, sans financement…), le nom du client ouvre sa fiche client.
//    dashboard_tc_liste renvoie désormais id_client pour tous ses blocs.
//
//  v55 (02/11/2026) : design One Data aligné sur Activité et Performances :
//    textes en bleus (jamais de noir), aucun rouge (l'orange signale ce qui
//    demande de l'attention), tuiles sur fond bleu très pâle sans bordure ni
//    ombre, cartes blanches à bordure fine, titres de famille précédés d'un
//    trait bleu, plus de pavés beiges (encart « Ce qu'on trouve », avis).
//    Survol d'une tuile = liseré bleu à gauche (il suit la
//    souris de tuile en tuile), comme sur Activité ; la tuile ouverte garde
//    son liseré en bleu foncé. Plus de cadre bleu ni de tuile qui se soulève.
//    Le liseré ne vaut que pour une tuile cliquable (bouton) : jamais sur les
//    tuiles de chargement.
//
//  v53 (02/11/2026) : le compte « Préparateur » (rôle 12) n'a pas de tableau
//  de bord : un simple bandeau qui renvoie à son planning (l'agenda de la
//  page, en lecture seule) et à l'impression.
//
//  v51 (08/10/2026) : sans objectif du mois saisi, le bandeau ne dit plus
//  « toute l'équipe tient son objectif » : il dit que les objectifs ne sont
//  pas encore saisis (chef) / « objectifs du mois non saisis » (direction).
//
//  v50 : « Jamais contactés » suit la définition du lead management : leads
//  attribués, ouverts, sans premier contact, reçus depuis moins de 30 jours,
//  fiches anonymisées écartées (dash_refresh_vendeur_etat, dash_refresh_site,
//  dashboard_tc_liste). Chaque ligne a un bouton « Ouvrir » qui ouvre le lead
//  dans la page Lead management.
//
//  v49 : l'opérateur du plateau VROOM (rôle 10) a SA page — la piscine BACS,
//  sa journée, l'activité du plateau sur 14 et 30 jours, ce que deviennent
//  les transferts, les opérateurs — au lieu de celle d'un vendeur
//  (plateau_tableau, teamcolin_poste_site.sql). Chiffres en Nunito Sans
//  tabulaire, comme le veut la charte : plus de police à chasse fixe.
//
//  REFONTE : LA PAGE NE CALCULE PLUS RIEN, ELLE LIT
//
//  Les versions précédentes recalculaient tout à chaque ouverture : douze mois
//  de commandes, le stock, l'entonnoir, le pipe, les leads, agrégés à la volée
//  sur 160 000 lignes. Même ramené à un seul appel, cela coûtait une seconde à
//  chaud et près de trois à froid, et le message « chargement en cours »
//  s'installait. Sur la page d'accueil, c'est inacceptable.
//
//  Tout est désormais PRÉCALCULÉ en base, dans deux tables tenues à jour toutes
//  les deux minutes par un job :
//
//    dash_vendeur_mois   une ligne par vendeur, par site et par mois.
//                        Commandes, financements, objectifs, livraisons, pipe,
//                        leads attribués, rendez-vous. ~950 lignes.
//    dash_site_mois      une ligne par site : stock VN/VO, entonnoir des
//                        commandes, leads du site, délais par tranche, sources.
//
//  La page fait UN appel — dash_lire(annee, mois) — qui ne fait que filtrer ces
//  lignes au périmètre et à l'effectif visible de l'utilisateur. 58 ms pour un
//  directeur de groupe, 27 ms pour un chef des ventes, là où le socle mettait
//  1 100 ms. Le reste se passe en mémoire : changer de marque, d'affaire ou de
//  site ne déclenche plus aucune requête, puisque le détail par vendeur et par
//  site est déjà là. C'est la méthode du suivi d'activité, poussée d'un cran.
//
//  Règle de construction, héritée du socle et maintenue : les tables ne portent
//  AUCUN taux ni médiane, qui ne s'additionnent pas. Elles portent les
//  numérateurs et les dénominateurs, et les divisions se font ici, après la
//  somme.
//
//  QUATRE PAGES, PAS UNE PAGE FILTRÉE
//
//  La différence entre rôles ne tient pas au nombre de tuiles mais au NIVEAU
//  D'AGRÉGATION : le vendeur voit ses lignes, le chef voit ses vendeurs nommés,
//  la direction voit ses entités nommées.
//
//    VENDEUR    « qui j'appelle aujourd'hui ? »
//               Ses commandes contre son objectif, ses leads jamais contactés
//               le plus ancien en tête, ses affaires sorties de la fenêtre de
//               relance, ses livraisons, ses commandes sans financement.
//               Chaque dépli est une liste nominative avec le téléphone.
//
//    CHEF       « qui décroche, et sur quoi ? »
//               Les mêmes sujets, mais le dépli NOMME le vendeur en retard, et
//               le constat dit lequel aller voir. Plus le stock dormant de ses
//               sites, qui est son levier.
//
//    DIRECTION  « quelle entité décroche, et de combien ? »
//               Commandes contre objectif par affaire, argent engagé non soldé,
//               dossiers bloqués en approbation, stock dormant en millions,
//               pénétration du financement et écart entre affaires.
//
//    MARKETING  « d'où viennent les leads et pourquoi se perdent-ils ? »
//               Reçus, jamais contactés, tranche de délai de premier contact,
//               taux de perte par source, non attribués.
//
//  L'ORDRE D'AFFICHAGE
//  Le cadre, le titre et les tuiles sont posés AVANT le premier appel, vides.
//  La page ne reste jamais blanche en attendant la base ; elle se remplit.
//
//  Prérequis SQL : dash_vendeur_mois, dash_site_mois, dash_lire,
//  dash_refresh_tout + job pg_cron « dash_refresh » (toutes les 2 minutes).
//  Les listes nominatives du vendeur restent servies à la demande par
//  dashboard_tc_liste, et seulement au clic.
// ============================================================================

OD.define('dashboard', {
  async mount(__anchor, ctx) {
    __anchor.id = 'dash-root';
    const doc = __anchor.ownerDocument || document;
    const getRoot = () => __anchor;

    // --- PROFIL TENANT -------------------------------------------------------
    const TC_REF = 'ieztupavcdnubmpbjvuq';
    const IS_TC = (function () {
      try {
        if (window.__OD_DASH_PROFILE__ === 'teamcolin') return true;
        const t = ctx.tenant || {};
        if (String(t.supabase_url || '').indexOf(TC_REF) !== -1) return true;
        const slug = String(t.slug || t.code || t.tenant_slug || t.name || '')
          .toLowerCase().replace(/[^a-z]/g, '');
        return slug === 'teamcolin';
      } catch (e) { return false; }
    })();
    if (!IS_TC) {
      getRoot().innerHTML = '<div style="padding:24px;font:14px/1.5 system-ui;color:#5a6b86">'
        + 'Cette version du tableau de bord est réservée à Team Colin. '
        + 'Le module standard est la version 25.</div>';
      return;
    }

    const SUPABASE_URL = ctx.tenant.supabase_url;
    const SUPABASE_KEY = ctx.tenant.supabase_anon_key;
    let JWT = { t: 0, v: null };
    async function getUserJwt() {
      const now = Date.now();
      if (JWT.v && now - JWT.t < 30000) return JWT.v;
      try {
        const s = await ctx.supabase.auth.getSession();
        JWT = { t: now, v: s?.data?.session?.access_token || null };
        return JWT.v;
      } catch (e) { return null; }
    }

    // =========================================================================
    //  CHARTE
    // =========================================================================
    const CSS = `
#dash-root{--bleu:#2a5ea9;--bleu-clair:#acc5e4;--vert:#53bda7;--orange:#fac055;--rouge:#fac055;--bleu-fonce:#1F4A85;
  --m-vert:#085041;--m-orange:#c7820a;--m-bleu:#2a5ea9;--m-rouge:#c7820a;
  --ground:#fafbfd;--card:#fff;--line:#eaf0f9;--line-2:#d6e2f2;
  --ink:#1F4A85;--ink-2:#4a6a8a;--ink-3:#7a9cc4;
  --ok-bg:#e1f5ee;--alerte-bg:#f5f8fc;--chaud-bg:#f5f8fc;--calme-bg:#eaf0f9;
  --ombre:none;
  --ui:"Nunito Sans",system-ui,-apple-system,sans-serif;
  --mono:"Nunito Sans",system-ui,-apple-system,sans-serif;
  font-family:var(--ui);color:var(--ink);background:var(--ground);font-variant-numeric:tabular-nums;
  display:block;width:100%;padding:18px 16px 40px;box-sizing:border-box}
#dash-root *{box-sizing:border-box}
#dash-root .dw{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:16px}
#dash-root .drail{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
#dash-root .drail h1{font-size:19px;font-weight:800;letter-spacing:-.015em;margin:0}
#dash-root .drail .dt{font-family:var(--mono);font-size:11.5px;color:var(--ink-3)}
#dash-root .drole{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;
  color:var(--ink-3);background:var(--calme-bg);border-radius:20px;padding:5px 11px}
#dash-root .dmois{display:inline-flex;gap:2px;background:var(--calme-bg);border-radius:9px;padding:2px;
  margin-left:auto}
#dash-root .dmois button{background:none;border:0;font:inherit;font-size:11.5px;font-weight:700;
  color:var(--ink-3);padding:4px 10px;border-radius:7px;cursor:pointer;text-transform:capitalize}
#dash-root .dmois button:hover{color:var(--ink)}
#dash-root .dmois button[aria-pressed="true"]{background:var(--card);color:var(--ink);
  box-shadow:0 1px 2px rgba(28,43,69,.08)}
#dash-root .dband{background:var(--card);border:1px solid var(--line);border-radius:14px;
  box-shadow:var(--ombre);padding:17px 20px;display:flex;flex-wrap:wrap;gap:16px 30px;align-items:center;
  min-height:86px}
#dash-root .dband .q{font-size:10.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--ink-3)}
#dash-root .dband .d{flex:1 1 320px;min-width:0}
#dash-root .dband p{margin:6px 0 0;font-size:16px;line-height:1.45;max-width:62ch}
#dash-root .dband b{font-weight:800}
#dash-root .dpouls{display:flex;gap:20px;flex-wrap:wrap}
#dash-root .dpouls div{min-width:66px}
#dash-root .dpouls .n{font-family:var(--mono);font-size:22px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums}
#dash-root .dpouls .l{font-size:10px;color:var(--ink-3);margin-top:5px;line-height:1.25}
#dash-root .dcorps{display:grid;grid-template-columns:minmax(0,1fr) 268px;gap:16px;align-items:start}
@media (max-width:900px){#dash-root .dcorps{grid-template-columns:minmax(0,1fr)}}
#dash-root .dfams{display:grid;grid-template-columns:repeat(auto-fill,minmax(164px,1fr));
  gap:18px 10px;align-items:start}
#dash-root .dfam{display:flex;flex-direction:column;gap:7px;min-width:0}
#dash-root .dfam > h2{font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;
  color:var(--ink-2);margin:0;height:16px;display:flex;align-items:center;gap:8px;
  white-space:nowrap;overflow:hidden}
#dash-root .dfam > h2 .tt{overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}
#dash-root .dgrille{display:grid;grid-template-columns:repeat(auto-fill,minmax(152px,1fr));gap:10px}
#dash-root .dtuile{position:relative;text-align:left;font:inherit;color:var(--ink);cursor:pointer;
  background:var(--card);border:1px solid var(--line);border-radius:13px;padding:11px 13px 9px;
  box-shadow:var(--ombre);display:flex;flex-direction:column;min-width:0;min-height:84px;
  transition:box-shadow .15s ease}
#dash-root button.dtuile:hover,#dash-root button.dtuile:focus-visible{box-shadow:inset 3px 0 0 0 var(--bleu);outline:none}
#dash-root .dtuile[aria-expanded="true"],#dash-root .dtuile[aria-expanded="true"]:hover{box-shadow:inset 3px 0 0 0 #1F4A85}
#dash-root .dtuile.muette{opacity:.62;border-style:dashed}
#dash-root .dtuile.muette .v{color:var(--ink-3)}
#dash-root .dtuile .lab{font-size:10.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;
  color:var(--ink-3);display:block;min-height:26px;padding-right:20px;line-height:1.25}
#dash-root .dtuile .v{font-family:var(--mono);font-size:23px;font-weight:600;letter-spacing:-.02em;
  line-height:1.1;margin-top:1px;font-variant-numeric:tabular-nums}
#dash-root .dtuile .v em{font-style:normal;font-size:13px;color:var(--ink-3);font-weight:400;margin-left:3px}
#dash-root .dtuile .c{font-size:11px;margin-top:2px;font-weight:600;line-height:1.3}
#dash-root .dtuile .pl{position:absolute;top:10px;right:10px;width:16px;height:16px;border-radius:50%;
  background:var(--calme-bg);color:var(--ink-3);font-size:11.5px;font-weight:800;line-height:16px;text-align:center}
#dash-root .dtuile[aria-expanded="true"] .pl{background:var(--bleu);color:#fff}
#dash-root .dtuile.sq .v,#dash-root .dtuile.sq .lab{color:transparent;background:var(--calme-bg);
  border-radius:5px;display:block}
#dash-root .dtuile.sq{pointer-events:none}
#dash-root .hausse{color:var(--m-vert)}#dash-root .baisse{color:var(--m-rouge)}#dash-root .plat{color:var(--ink-3)}
#dash-root #dash-tiroir{grid-column:1/-1}
#dash-root #dash-tiroir:empty{display:none}
#dash-root .dtiroir{position:relative;background:var(--card);border:1px solid var(--bleu);border-radius:14px;
  box-shadow:var(--ombre);padding:20px 22px;display:grid;
  grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px}
@media (max-width:820px){#dash-root .dtiroir{grid-template-columns:minmax(0,1fr)}}
#dash-root .dtiroir h3{font-size:16px;font-weight:800;margin:0 0 3px;letter-spacing:-.01em;padding-right:34px}
#dash-root .dtiroir .ctx{font-size:12.5px;color:var(--ink-2);margin:0 0 14px}
#dash-root .dtrouve{background:var(--alerte-bg);border-radius:11px;padding:14px 16px;font-size:13.5px;line-height:1.5}
#dash-root .dtrouve .t{font-size:10.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;
  color:var(--ink-3);margin-bottom:6px}
#dash-root .dtrouve b{font-weight:800}
#dash-root table.dmini{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:4px;min-width:330px}
#dash-root table.dmini th{font-size:9.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;
  color:var(--ink-3);text-align:right;padding:0 7px 6px;white-space:nowrap}
#dash-root table.dmini th:first-child{text-align:left}
#dash-root table.dmini td{padding:5px 7px;border-top:1px solid var(--line);text-align:right;
  font-variant-numeric:tabular-nums;white-space:nowrap}
#dash-root table.dmini td:first-child{text-align:left;white-space:normal}
#dash-root table.dmini .f{font-family:var(--mono);font-weight:600}
#dash-root table.dmini .pale{color:var(--ink-3)}
#dash-root table.dmini .mauvais{color:var(--m-rouge)}
#dash-root table.dmini td.coupe{max-width:230px;overflow:hidden;text-overflow:ellipsis;
  white-space:nowrap;text-align:left}
#dash-root .dscroll{overflow-x:auto;-webkit-overflow-scrolling:touch;position:relative;
  max-width:100%;max-height:336px;overflow-y:auto;overscroll-behavior-x:contain}
#dash-root .dscroll table.dmini th:first-child,
#dash-root .dscroll table.dmini td:first-child{position:sticky;left:0;z-index:2;
  background:var(--card);border-right:1px solid var(--line)}
#dash-root .dscroll table.dmini thead th:first-child{z-index:3}
#dash-root .dtel{font-family:var(--mono);font-weight:600;color:var(--m-bleu);
  text-decoration:none;border-bottom:1px solid transparent}
#dash-root .dtel:hover{border-bottom-color:currentColor}
#dash-root .dcli{font:inherit;color:var(--m-bleu);background:none;border:0;padding:0;cursor:pointer;text-align:left;
  font-weight:600;border-bottom:1px solid transparent}
#dash-root .dcli:hover{border-bottom-color:currentColor}
#dash-root .dnote{font-size:11.5px;color:var(--ink-3);margin-top:8px;line-height:1.5}
#dash-root .dtiroir .ddet{grid-column:1/-1;min-width:0}
#dash-root .ddet-barre{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 8px}
#dash-root .ddet-onglets{display:inline-flex;background:var(--calme-bg);border-radius:9px;padding:3px;gap:2px}
#dash-root .ddet-onglets button{font:inherit;font-size:12.5px;font-weight:700;border:0;background:none;color:var(--ink-2);padding:5px 12px;border-radius:7px;cursor:pointer}
#dash-root .ddet-onglets button[aria-pressed="true"]{background:var(--card);color:var(--bleu);box-shadow:0 1px 2px rgba(42,94,169,.15)}
#dash-root .ddet-n{font-size:12px;font-weight:700;color:var(--ink-3)}
#dash-root .dxls{margin-left:auto;display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:12.5px;font-weight:700;
  color:var(--m-vert);background:var(--card);border:1px solid var(--line-2);border-radius:8px;padding:6px 12px;cursor:pointer}
#dash-root .dxls:hover{border-color:var(--m-vert)}
#dash-root .dxls:disabled{opacity:.5;cursor:default}
#dash-root .ddet .dscroll{max-height:440px}
#dash-root .ddet td.txt{text-align:left;white-space:nowrap;max-width:260px;overflow:hidden;text-overflow:ellipsis}
#dash-root .ddet th.txt{text-align:left}
#dash-root .dlab{display:inline-block;font-size:11px;font-weight:800;border-radius:6px;padding:1px 7px}
#dash-root .dlab.oui{background:var(--m-vert-bg,#e3f4ee);color:var(--m-vert)}
#dash-root .dlab.non{background:var(--calme-bg);color:var(--ink-3)}
#dash-root table.dmini tr.dtot td{font-weight:800;border-top:2px solid var(--line-2)}
#dash-root .dperim{background:var(--card);border:1px solid var(--line);
  border-radius:11px;box-shadow:var(--ombre);overflow:hidden;position:sticky;top:12px}
#dash-root .dperim-h{display:flex;align-items:baseline;gap:10px;padding:10px 14px 6px;
  font-size:12px;font-weight:800;letter-spacing:.02em;color:var(--ink)}
#dash-root .dperim-h .cn{font-size:10.5px;font-weight:600;color:var(--ink-3);letter-spacing:0}
#dash-root .dperim .dscroll{max-height:420px;overflow-y:auto}
#dash-root table.dperimt{min-width:0}
#dash-root table.dperimt td{border-top:1px solid var(--line);padding:4px 14px;cursor:pointer}
#dash-root table.dperimt td:first-child{text-align:left;white-space:nowrap}
#dash-root table.dperimt tr:first-child td{border-top:0}
#dash-root table.dperimt tr:hover td{background:var(--calme-bg)}
#dash-root table.dperimt tr.actif td{background:var(--calme-bg);font-weight:800;color:var(--ink)}
#dash-root table.dperimt tr.actif td:first-child{box-shadow:inset 3px 0 0 var(--m-bleu)}
#dash-root table.dperimt tr.lv1 td:first-child{font-weight:700}
#dash-root table.dperimt tr.lv2 td:first-child{padding-left:30px;font-weight:600;color:var(--ink-2)}
#dash-root table.dperimt tr.lv3 td:first-child{padding-left:50px;font-weight:400;color:var(--ink-2)}
#dash-root table.dperimt .pli{display:inline-block;width:15px;color:var(--ink-3);font-size:10px}
#dash-root table.dperimt .pli[data-role="pli"]{cursor:pointer;border-radius:3px}
#dash-root table.dperimt .pli[data-role="pli"]:hover{background:var(--line)}
#dash-root table.dperimt em{font-style:normal;font-size:10.5px}
#dash-root .dent{display:flex;flex-direction:column;gap:13px;margin-top:6px}
#dash-root .dent-l{display:flex;flex-direction:column;gap:5px}
#dash-root .dent-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
#dash-root .dent-h b{font-size:12.5px;font-weight:800;color:var(--ink)}
#dash-root .dent-h span{font-family:var(--mono);font-size:11.5px;font-variant-numeric:tabular-nums;
  color:var(--ink-2);white-space:nowrap}
#dash-root .dent-p{height:10px;border-radius:5px;background:var(--calme-bg);overflow:hidden}
#dash-root .dent-b{height:100%;border-radius:5px}
#dash-root .dferme{background:none;border:0;font:inherit;font-size:12px;font-weight:600;color:var(--ink-3);
  cursor:pointer;padding:0;margin-top:14px;text-decoration:underline;text-underline-offset:3px}
#dash-root .dferme.dx{position:absolute;top:9px;right:11px;margin:0;text-decoration:none;
  width:26px;height:26px;border-radius:50%;font-size:18px;line-height:24px;text-align:center;
  color:var(--ink-3);background:var(--calme-bg)}
#dash-root .dferme.dx:hover{color:var(--ink);background:var(--line)}
#dash-root .dpied{font-size:11.5px;color:var(--ink-3);line-height:1.6;max-width:84ch}
#dash-root .davis{background:var(--alerte-bg);border-radius:10px;padding:10px 14px;
  font-size:12.5px;line-height:1.5;color:var(--ink-2)}
#dash-root .dvide{padding:22px;color:var(--ink-2);font-size:14px}
#dash-root .dlead{font:inherit;font-size:12px;font-weight:700;color:#fff;background:var(--bleu);border:0;border-radius:8px;padding:5px 11px;cursor:pointer;white-space:nowrap}
#dash-root .dlead:hover{background:#1F4A85}
/* v54 : design One Data */
#dash-root .drail{background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 15px}
#dash-root .drail h1{font-size:17px;color:var(--bleu-fonce)}
#dash-root .drole{background:#fff;border:1px solid var(--line);font-size:10px}
#dash-root .dmois{background:#fff;border:1px solid var(--bleu-clair);border-radius:6px;padding:0;gap:0;overflow:hidden}
#dash-root .dmois button{border-radius:0;color:var(--ink-2);font-weight:600;padding:6px 11px}
#dash-root .dmois button:hover{color:var(--bleu);background:#f5f8fc}
#dash-root .dmois button[aria-pressed="true"]{background:var(--bleu);color:#fff;box-shadow:none}
#dash-root .dband,#dash-root .dperim,#dash-root .pl-carte{border-radius:10px;box-shadow:none;border:1px solid var(--line)}
#dash-root .dband p{color:var(--bleu-fonce)}
#dash-root .dpouls .n{color:var(--bleu)}
#dash-root .dfam > h2{font-size:12px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--bleu)}
#dash-root .dfam > h2::before{content:"";width:3px;height:14px;background:var(--bleu);flex:0 0 auto}
#dash-root .dtuile,#dash-root .pl-t{background:#f5f8fc;border:0;border-radius:8px;box-shadow:none}
#dash-root .dtuile .lab{color:var(--ink-3);font-weight:600}
#dash-root .dtuile .v{color:var(--bleu)}
#dash-root .dtuile .pl{background:#fff}
#dash-root .dtuile.muette{border:0;opacity:.62}
#dash-root .dtiroir{border-radius:10px;box-shadow:none;border:1px solid var(--line)}
#dash-root .dtiroir h3{color:var(--bleu-fonce)}
#dash-root .dtrouve,#dash-root .davis{background:#f5f8fc;border-radius:8px;box-shadow:inset 3px 0 0 var(--bleu-clair);color:var(--bleu-fonce)}
#dash-root table.dmini td{color:var(--bleu)}
#dash-root table.dmini th{font-weight:600}
/* v58 : haut de page */
#dash-root .dcorps{grid-template-columns:minmax(0,1fr)}
#dash-root .dfams{gap:22px 12px}
#dash-root .dfam > h2{font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--bleu-fonce);height:auto;min-height:18px}
#dash-root .dfam > h2::before{height:16px;width:4px;border-radius:2px}
#dash-root .drail{position:relative}
#dash-root .dperim-w{position:relative;margin-left:auto}
#dash-root .dperim-w ~ .dmois,#dash-root .dmois + .dmois{margin-left:0}
#dash-root .duniv button{text-transform:none}
#dash-root .dperim-btn{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--bleu-clair);
  border-radius:6px;padding:6px 11px;font:inherit;font-size:12.5px;color:var(--bleu-fonce);cursor:pointer;min-height:30px;max-width:420px}
#dash-root .dperim-btn:hover,#dash-root .dperim-w.ouvert .dperim-btn{border-color:var(--bleu);background:#f5f8fc}
#dash-root .dperim-btn b{font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#dash-root .dperim-btn .cn{color:var(--ink-3);font-weight:600;white-space:nowrap}
#dash-root .dperim-btn svg{flex:0 0 auto}
#dash-root .dperim-pop{display:none;position:absolute;right:0;top:calc(100% + 6px);z-index:40;width:330px;max-width:calc(100vw - 40px);
  background:#fff;border:1px solid var(--line-2);border-radius:10px;box-shadow:0 10px 30px rgba(31,74,133,.16);overflow:hidden}
#dash-root .dperim-w.ouvert .dperim-pop{display:block}
#dash-root .dperim-pop .dperim{position:static;border:0;border-radius:0}
#dash-root .dperim-pop .dperim .dscroll{max-height:60vh}
#dash-root .dhero{background:#fff;border:1px solid var(--line);border-radius:10px;padding:18px 20px;display:flex;flex-wrap:wrap;gap:18px 28px;align-items:stretch}
#dash-root .dhero .g{flex:999 1 480px;min-width:0;display:flex;flex-direction:column;gap:10px}
#dash-root .dhero .q{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--bleu)}
#dash-root .dhero .big{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 12px}
#dash-root .dhero .big .n{font-size:38px;font-weight:800;line-height:1;color:var(--bleu-fonce)}
#dash-root .dhero .big .o{font-size:19px;font-weight:700;color:var(--ink-3)}
#dash-root .dhero .badge{font-size:12px;font-weight:800;border-radius:12px;padding:3px 10px;background:#eaf0f9;color:var(--bleu-fonce)}
#dash-root .dhero .badge.retard{background:#fdf1dc;color:#8a5a06}
#dash-root .dhero .badge.ok{background:var(--ok-bg);color:var(--m-vert)}
#dash-root .dbar{position:relative;height:12px;border-radius:6px;background:var(--calme-bg)}
#dash-root .dbar .f{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:var(--bleu)}
#dash-root .dbar .land{position:absolute;top:0;bottom:0;width:2px;background:var(--ink-3)}
#dash-root .dbar .ryt{position:absolute;top:-4px;bottom:-4px;width:3px;border-radius:2px;background:var(--m-orange)}
#dash-root .dhero .leg{display:flex;flex-wrap:wrap;gap:4px 22px;font-size:12.5px;color:var(--ink-2)}
#dash-root .dhero .leg b{color:var(--bleu-fonce);font-weight:800}
#dash-root .dhero .leg .or{color:#8a5a06}
#dash-root .dhero .pire{flex:1 1 280px;background:#f5f8fc;border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:6px;box-shadow:inset 3px 0 0 var(--m-orange)}
#dash-root .dhero .pire.ok{box-shadow:inset 3px 0 0 var(--vert)}
#dash-root .dhero .pire .t{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8a5a06}
#dash-root .dhero .pire.ok .t{color:var(--m-vert)}
#dash-root .dhero .pire .nm{font-size:17px;font-weight:800;color:var(--bleu-fonce)}
#dash-root .dhero .pire .nm em{font-style:normal;font-size:12px;font-weight:600;color:var(--ink-3)}
#dash-root .dhero .pire p{margin:0;font-size:13px;line-height:1.45;color:var(--ink-2)}
#dash-root .dlien{align-self:flex-start;background:none;border:0;padding:0;font:inherit;font-size:13px;font-weight:800;color:var(--bleu);cursor:pointer}
#dash-root .dlien:hover{color:var(--bleu-fonce);text-decoration:underline;text-underline-offset:3px}
#dash-root .dents{background:#fff;border:1px solid var(--line);border-radius:10px;padding:16px 18px;display:flex;flex-direction:column;gap:12px;margin-top:18px}
#dash-root .dents-h{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px 16px}
#dash-root .dents-h h2{margin:0;font-size:15px;font-weight:800;color:var(--bleu-fonce)}
#dash-root .dents-h .s{font-size:12px;color:var(--ink-3);margin-top:2px}
#dash-root .dtri{display:flex;flex-wrap:wrap;gap:6px;margin-left:auto}
#dash-root .dtri button{font:inherit;font-size:12px;font-weight:700;border:1px solid var(--bleu-clair);background:#fff;color:var(--bleu-fonce);border-radius:16px;padding:5px 12px;cursor:pointer}
#dash-root .dtri button[aria-pressed="true"]{background:var(--bleu);border-color:var(--bleu);color:#fff}
#dash-root table.dentt{width:100%;border-collapse:collapse;font-size:13px;min-width:900px}
#dash-root table.dentt th{font-size:10px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-3);text-align:right;padding:0 8px 8px;white-space:nowrap}
#dash-root table.dentt th:first-child,#dash-root table.dentt th.g{text-align:left}
#dash-root table.dentt td{border-top:1px solid var(--line);padding:9px 8px;text-align:right;color:var(--bleu);white-space:nowrap;font-variant-numeric:tabular-nums}
#dash-root table.dentt td:first-child{text-align:left;white-space:normal}
#dash-root table.dentt tbody tr{cursor:pointer}
#dash-root table.dentt tbody tr:hover td{background:#f5f8fc}
#dash-root table.dentt tbody tr:hover td:first-child{box-shadow:inset 3px 0 0 var(--bleu)}
#dash-root table.dentt .nm{font-weight:800;color:var(--bleu-fonce)}
#dash-root table.dentt .sub{display:block;font-size:11px;color:var(--ink-3);font-weight:600}
#dash-root table.dentt .mauvais{color:#8a5a06;font-weight:800}
#dash-root table.dentt .bon{color:var(--m-vert);font-weight:800}
#dash-root table.dentt .pale{color:var(--ink-3)}
#dash-root .dcb{display:flex;align-items:center;gap:10px;min-width:220px}
#dash-root .dnoeud{display:flex;align-items:center;gap:6px}
#dash-root .dchev{flex:0 0 auto;width:24px;height:24px;border:0;border-radius:5px;background:#eaf0f9;color:var(--bleu);
  font:inherit;font-size:12px;line-height:24px;text-align:center;cursor:pointer;padding:0}
#dash-root .dchev:hover{background:var(--bleu-clair)}
#dash-root .dchev.vide{background:none;cursor:default}
#dash-root table.dentt tr.pr0 td{background:#f5f8fc}
#dash-root table.dentt tr.pr0 .nm{font-size:14px}
#dash-root table.dentt tr.pr2 .nm,#dash-root table.dentt tr.pr3 .nm{font-weight:700}
#dash-root table.dentt tr.pr3 .nm{color:var(--bleu)}
#dash-root table.dentt tr.actif td:first-child{box-shadow:inset 3px 0 0 var(--bleu-fonce)}
#dash-root table.dentt tbody tr.vend{cursor:default}
#dash-root table.dentt tbody tr.vend:hover td{background:none}
#dash-root table.dentt tbody tr.vend:hover td:first-child{box-shadow:none}
#dash-root table.dentt tr.vend .nm{font-weight:600;color:var(--bleu)}
#dash-root table.dentt tr.actif .nm{text-decoration:underline;text-underline-offset:3px}
#dash-root table.dentt .dvl{border:0;background:none;padding:0;font:inherit;cursor:pointer;text-align:left;
  text-decoration:underline dotted;text-underline-offset:3px}
#dash-root table.dentt .dvl:hover{color:var(--bleu-fonce)}
#dash-root table.dentt tbody tr.vdet{cursor:default}
#dash-root table.dentt tbody tr.vdet:hover td{background:none}
#dash-root table.dentt tbody tr.vdet:hover td:first-child{box-shadow:none}
#dash-root table.dentt tr.vdet td{white-space:normal;text-align:left;padding-top:0}
#dash-root .dcb .dbar{flex:1;height:8px}
#dash-root .dcb .dbar .ryt{top:-3px;bottom:-3px;width:2px}
#dash-root .dcb span{font-weight:700;color:var(--bleu-fonce)}
#dash-root .dcb span i{font-style:normal;font-weight:600;color:var(--ink-3)}
/* v66 : trois lignes d'indicateurs (VN, VO, transverse) et leur catalogue */
#dash-root{--kvn-p:#e3f5f0;--kvn-e:#085041;--kvo-p:#fef3dc;--kvo-e:#6b4500;--ktr-p:#e8eff9;--ktr-e:#1F4A85;--kalerte:#c0524f}
#dash-root .kperso{display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:0 13px;border-radius:9px;border:1.5px solid var(--bleu);
  background:var(--card);color:var(--bleu);font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap}
#dash-root .kperso svg{width:16px;height:16px}
#dash-root .kperso[aria-pressed="true"]{background:var(--bleu);color:#fff}
#dash-root .klignes{display:flex;flex-direction:column;gap:12px}
#dash-root .kligne{display:grid;grid-template-columns:136px minmax(0,1fr);gap:12px;align-items:stretch;border-radius:14px;padding:12px;
  background:var(--card);border:1px solid var(--line);transition:box-shadow .2s,border-color .2s}
#dash-root .kligne[data-d="vn"],#dash-root [data-d="vn"]{--kc:var(--vert);--kp:var(--kvn-p);--ke:var(--kvn-e)}
#dash-root .kligne[data-d="vo"],#dash-root [data-d="vo"]{--kc:var(--orange);--kp:var(--kvo-p);--ke:var(--kvo-e)}
#dash-root .kligne[data-d="tr"],#dash-root [data-d="tr"]{--kc:var(--bleu);--kp:var(--ktr-p);--ke:var(--ktr-e)}
#dash-root .kligne.edit{border:1.5px dashed var(--line-2)}
#dash-root .kligne.active{border:2px solid var(--kc);box-shadow:0 0 0 4px var(--kp)}
#dash-root .kltete{display:flex;flex-direction:column;justify-content:center;gap:5px;padding:10px 13px;border-radius:11px;background:var(--kp);
  color:var(--ke);border:0;text-align:left;font:inherit;cursor:default}
#dash-root .kligne.edit .kltete{cursor:pointer}
#dash-root .kltete .code{font-size:22px;font-weight:800;line-height:1}
#dash-root .kltete .nom{font-size:12.5px;font-weight:700;line-height:1.2}
#dash-root .kltete .cpt{font-size:12px;font-weight:800;opacity:.85}
#dash-root .ktuiles{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9px}
@media (max-width:1180px){#dash-root .ktuiles{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:640px){#dash-root .kligne{grid-template-columns:minmax(0,1fr)}#dash-root .kltete{flex-direction:row;align-items:center;gap:10px}
  #dash-root .ktuiles{grid-template-columns:repeat(2,minmax(0,1fr))}}
#dash-root .ktuile{position:relative;display:flex;flex-direction:column;gap:3px;min-height:108px;padding:11px 12px 10px;border:1px solid var(--line);
  border-radius:11px;background:var(--card);box-shadow:none;text-align:left;color:var(--ink);min-width:0;transition:border-color .15s,box-shadow .15s}
#dash-root .ktuile.dtuile{cursor:pointer}
#dash-root .ktuile.dtuile:hover,#dash-root .ktuile.dtuile:focus-visible{border-color:var(--kc);outline:none}
#dash-root .ktuile.dtuile[aria-expanded="true"]{border-color:var(--kc);box-shadow:0 0 0 1px var(--kc)}
#dash-root .ktuile .lab{font-size:12px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--ink-2);line-height:1.25;padding-right:22px;min-height:0}
#dash-root .ktuile .val{display:flex;align-items:center;gap:7px;font-size:24px;font-weight:800;line-height:1.05;color:var(--ink);font-variant-numeric:tabular-nums}
#dash-root .ktuile .val small{font-size:13.5px;color:var(--ink-3);font-weight:700}
#dash-root .ktuile .c{font-size:11.5px;font-weight:600;line-height:1.3;margin-top:0}
#dash-root .ktuile .kviz{margin-top:auto;padding-top:4px}
#dash-root .ktuile .pl{position:absolute;top:9px;right:9px;width:18px;height:18px;border-radius:50%;background:var(--calme-bg);color:var(--ink-3);
  font-size:12px;font-weight:800;line-height:18px;text-align:center}
#dash-root .ktuile[aria-expanded="true"] .pl{background:var(--kc);color:#fff}
#dash-root .kligne.edit .ktuile{cursor:grab;padding-bottom:38px;animation:kfrem .32s ease-in-out infinite alternate}
#dash-root .kligne.edit .ktuile .lab{padding-right:28px}
#dash-root .kligne.edit .ktuile:nth-child(2n){animation-delay:.16s}
@keyframes kfrem{from{transform:rotate(-.35deg)}to{transform:rotate(.35deg)}}
#dash-root .ktuile.ksaisie{opacity:.4}
#dash-root .ktuile.kcible{outline:2px dashed var(--kc);outline-offset:3px}
#dash-root .kx{position:absolute;top:6px;right:6px;width:26px;height:26px;border-radius:50%;border:0;background:var(--line);color:var(--ink-2);
  font:inherit;font-weight:800;cursor:pointer;display:grid;place-items:center;line-height:1}
#dash-root .kx:hover{background:var(--kalerte);color:#fff}
#dash-root .kdep{position:absolute;bottom:6px;right:6px;display:flex;gap:2px}
#dash-root .kdep button{width:26px;height:26px;border:1px solid var(--line-2);background:var(--card);border-radius:7px;color:var(--bleu);font:inherit;font-weight:800;cursor:pointer;padding:0}
#dash-root .kdep button:disabled{opacity:.3;cursor:default}
#dash-root .kvide{border:2px dashed var(--line-2);border-radius:11px;min-height:108px;display:grid;place-items:center;color:var(--ink-3);font:inherit;
  font-weight:700;font-size:13px;background:none;cursor:pointer;text-align:center;padding:8px}
#dash-root .kvide:hover{border-color:var(--kc);color:var(--ke);background:var(--kp)}
#dash-root .kvide b{display:block;font-size:22px;line-height:1}
#dash-root .kring{width:28px;height:28px;flex:none}
#dash-root .kring .f{fill:none;stroke:var(--line);stroke-width:4}
#dash-root .kring .a{fill:none;stroke:var(--kc);stroke-width:4;stroke-linecap:round}
#dash-root .kring.ret .a{stroke:var(--kalerte)}
#dash-root .kjauge{height:6px;border-radius:4px;background:var(--line);overflow:hidden}
#dash-root .kjauge i{display:block;height:100%;border-radius:4px;background:var(--kc)}
#dash-root .kspark{display:flex;align-items:flex-end;gap:2px;height:22px}
#dash-root .kspark i{flex:1;border-radius:2px 2px 0 0;background:var(--kc);opacity:.5}
#dash-root .kspark i:last-child{opacity:1}
#dash-root .kcat{margin-top:16px;border-radius:16px;background:var(--card);border:1px solid var(--line);box-shadow:0 10px 28px rgba(31,74,133,.14);overflow:hidden}
#dash-root .kcat-t{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:16px 18px 12px;border-bottom:1px solid var(--line)}
#dash-root .kcat-t h2{margin:0;font-size:20px;font-weight:800;line-height:1.1;color:var(--bleu-fonce)}
#dash-root .kcat-t p{margin:2px 0 0;font-size:13px;color:var(--ink-2);font-weight:600}
#dash-root .kong{display:flex;gap:7px;flex-wrap:wrap;margin-left:auto}
#dash-root .kong button{display:inline-flex;align-items:center;gap:8px;min-height:42px;padding:0 15px;border-radius:11px;border:1.5px solid var(--line-2);
  background:var(--card);font:inherit;font-weight:800;font-size:14px;color:var(--ink-2);cursor:pointer}
#dash-root .kong button .pt{width:11px;height:11px;border-radius:3px;background:var(--kc)}
#dash-root .kong button .n{font-size:12px;padding:1px 8px;border-radius:999px;background:var(--line);color:var(--ink-2)}
#dash-root .kong button[aria-selected="true"]{background:var(--kp);border-color:var(--kc);color:var(--ke)}
#dash-root .kong button[aria-selected="true"] .n{background:var(--kc);color:#fff}
#dash-root .kong button[data-d="vo"][aria-selected="true"] .n{color:#4a3100}
#dash-root .koutils{display:flex;flex-wrap:wrap;gap:9px;align-items:center;padding:12px 18px}
#dash-root .koutils input{flex:1 1 220px;max-width:320px;min-height:42px;border:1.5px solid var(--line-2);border-radius:10px;padding:0 13px;background:var(--card);
  font:inherit;font-size:15px;color:var(--ink)}
#dash-root .kfam{display:flex;flex-wrap:wrap;gap:6px}
#dash-root .kfam button{min-height:34px;padding:0 12px;border-radius:999px;border:1.5px solid var(--line-2);background:var(--card);font:inherit;font-size:13px;font-weight:700;color:var(--ink-2);cursor:pointer}
#dash-root .kfam button[aria-pressed="true"]{background:var(--bleu-fonce);border-color:var(--bleu-fonce);color:#fff}
#dash-root .kinfo{margin:0 18px 4px;font-size:13px;font-weight:700;color:var(--ke);background:var(--kp);border-radius:9px;padding:8px 11px}
#dash-root .kgrille{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:11px;padding:10px 18px 20px}
#dash-root .kfiche{position:relative;display:flex;flex-direction:column;gap:7px;text-align:left;border:1.5px solid var(--line);border-radius:13px;background:var(--card);
  padding:13px;cursor:pointer;font:inherit;color:var(--ink);transition:border-color .15s,transform .15s}
#dash-root .kfiche:hover{border-color:var(--kc);transform:translateY(-1px)}
#dash-root .kfiche .kap{display:flex;align-items:center;gap:11px;border-radius:10px;background:var(--kp);padding:11px;min-height:64px}
#dash-root .kfiche .kap .v{font-size:23px;font-weight:800;color:var(--ke);line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}
#dash-root .kfiche .kap .v small{font-size:13px;opacity:.75}
#dash-root .kfiche .kap .kviz{flex:1;min-width:0}
#dash-root .kfiche h3{margin:2px 0 0;font-size:15px;font-weight:800;line-height:1.2}
#dash-root .kfiche p{margin:0;font-size:13px;color:var(--ink-2);line-height:1.4}
#dash-root .kpied{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:3px}
#dash-root .kpied .kf{font-size:12px;font-weight:700;color:var(--ink-3)}
#dash-root .ketat{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 12px;border-radius:999px;font-size:12.5px;font-weight:800;background:var(--kc);color:#fff}
#dash-root .kfiche[data-d="vo"] .ketat{color:#4a3100}
#dash-root .kfiche.pris{border-color:var(--kc);background:var(--kp)}
#dash-root .kfiche.pris .kap{background:var(--card)}
#dash-root .kfiche.pris .ketat{background:var(--card);color:var(--kalerte);border:1.5px solid var(--kalerte)}
#dash-root .kfiche.pris .ketat i{display:inline-grid;place-items:center;width:17px;height:17px;border-radius:50%;background:var(--kalerte);color:#fff;font-style:normal;font-size:12px;line-height:1}
#dash-root .kfiche.pris:hover .ketat{background:var(--kalerte);color:#fff}
#dash-root .kfiche.pris:hover .ketat i{background:#fff;color:var(--kalerte)}
#dash-root .kfiche.plein{opacity:.5;cursor:not-allowed}
#dash-root .knouv{position:absolute;top:9px;right:9px;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:var(--card);color:var(--ke);border:1px solid var(--kc)}
#dash-root .kaucun{grid-column:1/-1;color:var(--ink-3);font-weight:700;padding:18px 0;text-align:center}
#dash-root .kpied-ed{position:fixed;left:0;right:0;bottom:0;z-index:9000;background:var(--card);border-top:1px solid var(--line-2);
  box-shadow:0 -8px 24px rgba(31,74,133,.12);display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;
  padding:11px max(16px,4vw) calc(11px + env(safe-area-inset-bottom,0px))}
#dash-root .kpied-ed .kres{display:flex;gap:10px;flex-wrap:wrap;font-size:13.5px;font-weight:700;color:var(--ink-2)}
#dash-root .kpied-ed .kres span{display:inline-flex;align-items:center;gap:6px}
#dash-root .kpied-ed .kres i{width:10px;height:10px;border-radius:3px;display:inline-block;background:var(--kc)}
#dash-root .kpied-ed .esp{flex:1}
#dash-root .kmsg{color:var(--kalerte);font-size:13px;font-weight:700}
#dash-root .klien{border:0;background:none;color:var(--bleu);font:inherit;font-weight:700;font-size:13.5px;text-decoration:underline;text-underline-offset:3px;cursor:pointer;min-height:42px;padding:0 4px}
#dash-root .kb1,#dash-root .kb2{min-height:42px;padding:0 18px;border-radius:10px;font:inherit;font-weight:800;font-size:14.5px;cursor:pointer}
#dash-root .kb2{border:1.5px solid var(--bleu);background:var(--card);color:var(--bleu)}
#dash-root .kb1{border:0;background:var(--bleu);color:#fff}
#dash-root .kb1:hover{background:var(--bleu-fonce)}
#dash-root .kb1:disabled{opacity:.6;cursor:default}
#dash-root .ktoast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:var(--bleu-fonce);color:#fff;font-weight:700;font-size:13.5px;
  padding:10px 17px;border-radius:10px;z-index:9001;box-shadow:0 10px 28px rgba(31,74,133,.2)}
#dash-root .ktoast[hidden]{display:none}
#dash-root .dw.kedit{padding-bottom:84px}
@media (prefers-reduced-motion:reduce){#dash-root *{transition:none!important;animation:none!important}}
`;
    {
      const old = doc.getElementById('dash-tc-css'); if (old) old.remove();
      const st = doc.createElement('style'); st.id = 'dash-tc-css'; st.textContent = CSS;
      doc.head.appendChild(st);
    }

    // =========================================================================
    //  OUTILS
    // =========================================================================
    const esc = s => String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const num = v => { const n = Number(v); return isFinite(n) ? n : 0; };
    const FINE = ' ';
    function fmt(n) {
      const v = Math.round(num(n));
      return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, FINE);
    }
    function fmtEur(n) {
      const v = num(n);
      if (Math.abs(v) >= 1e6) return (v / 1e6).toFixed(1).replace('.', ',') + FINE + 'M€';
      if (Math.abs(v) >= 1e3) return fmt(v / 1e3) + FINE + 'k€';
      return fmt(v) + FINE + '€';
    }
    function pct(a, b) { return num(b) > 0 ? Math.round(num(a) / num(b) * 100) : null; }
    const MOIS_LONG = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet',
                       'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    const MOIS_COURT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin',
                        'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

    // =========================================================================
    //  ÉTAT
    // =========================================================================
    const today = new Date();
    const state = {
      annee: today.getFullYear(), mois: today.getMonth() + 1,
      j: null,          // la réponse brute de dash_lire
      A: null,          // l'agrégat du périmètre courant
      ouvert: null, plis: {}, busSiteVu: null, chargement: false,
      sel: { level: 'all', key: null, label: 'Tout mon périmètre' },
      erreur: null, listes: {}, avisRepli: null,
      perimOuvert: false, triEnt: 'ecart', vnvo: 'tout', depli: {}, vleads: null,
      // v66 : indicateurs de tête choisis (null = ceux du rôle), données des tuiles
      // supplémentaires, liste en cours d'édition.
      kpi: { choix: null, extra: {}, edit: null, msg: null, enCours: false, dom: 'vn', fam: '', q: '' },
      // v67 : détail ligne à ligne des indicateurs (dash_detail), par indicateur et périmètre ;
      // vueDet : onglet affiché dans le volet ('det' = détail, 'syn' = synthèse).
      det: {}, vueDet: 'det'
    };

    // v66 : appel RPC générique (même chemin que dash2_lire).
    async function rpcPost(nom, body) {
      const jwt = await getUserJwt();
      if (!jwt) throw new Error('session absente');
      const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/' + nom, {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + jwt,
                   'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const t = await res.text();
      return t ? JSON.parse(t) : null;
    }

    function estMoisEnCours() {
      const d = new Date();
      return state.annee === d.getFullYear() && state.mois === d.getMonth() + 1;
    }

    // Les sites couverts par la sélection. null = tout le périmètre.
    function sitesSelection() {
      const per = ((state.j || {}).perimetre || []);
      const s = state.sel;
      if (!s || s.level === 'all') return null;
      if (s.level === 'reseau')
        return per.filter(x => (x.reseau || '__sans') === s.key).map(x => Number(x.id_site));
      if (s.level === 'ra')       // v61 : une affaire DANS une marque
        return per.filter(x => (x.reseau || '__sans') + '|' + (x.affaire || '__sans') === s.key)
                  .map(x => Number(x.id_site));
      if (s.level === 'affaire')
        return per.filter(x => (x.affaire || '__sans') === s.key).map(x => Number(x.id_site));
      if (s.level === 'site') return [Number(s.key)];
      return null;
    }
    function siteSelection() {
      return (state.sel && state.sel.level === 'site') ? Number(state.sel.key) : null;
    }
    function poserSite(id) {
      const per = ((state.j || {}).perimetre || []);
      const s = per.find(x => Number(x.id_site) === Number(id));
      state.sel = { level: 'site', key: Number(id),
                    label: (s && s.nom) || ('Site ' + id) };
    }
    // v70 : le dernier périmètre choisi à la main, retenu sur l'appareil.
    const CLE_PERIM = 'od-dash-perimetre';
    function stockage() {
      try { return ((window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).localStorage; }
      catch (e) { return null; }
    }
    function memoriserSel() {
      try { const ls = stockage(); if (ls) ls.setItem(CLE_PERIM, JSON.stringify(state.sel)); } catch (e) { }
    }
    // Rend le choix retenu s'il désigne encore quelque chose du périmètre, sinon null.
    function selMemorisee() {
      let s = null;
      try { const ls = stockage(); s = ls ? JSON.parse(ls.getItem(CLE_PERIM) || 'null') : null; } catch (e) { return null; }
      if (!s || typeof s !== 'object' || !s.level) return null;
      if (s.level === 'all') return { level: 'all', key: null, label: 'Tout mon périmètre' };
      const per = ((state.j || {}).perimetre || []);
      const ok = per.some(x => {
        const m = x.reseau || '__sans', a = x.affaire || '__sans';
        if (s.level === 'site') return Number(x.id_site) === Number(s.key);
        if (s.level === 'reseau') return m === s.key;
        if (s.level === 'ra') return m + '|' + a === s.key;
        if (s.level === 'affaire') return a === s.key;
        return false;
      });
      if (!ok) return null;
      return { level: s.level, key: s.level === 'site' ? Number(s.key) : s.key, label: String(s.label || '') };
    }
    let selRestauree = false;

    // --- bus de site ---------------------------------------------------------
    function siteBus() {
      try { const w = wwLib.getFrontWindow(); if (w && w.oropraSite) return w.oropraSite; } catch (e) { }
      return window.oropraSite || null;
    }
    function siteDuBusMaintenant() {
      try {
        const b = siteBus();
        if (b && typeof b.getSiteId === 'function') {
          const id = b.getSiteId();
          if (id != null && !isNaN(Number(id))) return Number(id);
        }
      } catch (e) { }
      return null;
    }
    function brancherBus(essais) {
      essais = essais || 0;
      const b = siteBus();
      if (!b) { if (essais < 120) setTimeout(() => brancherBus(essais + 1), 250); return; }
      try {
        const id = b.getSiteId ? b.getSiteId() : null;
        if (id != null) {
          state.busSiteVu = Number(id);
          // v70 : un périmètre retenu l'emporte sur le site que la barre porte déjà.
          if (!selRestauree && String(id) !== String(siteSelection())) { poserSite(Number(id)); rendre(); }
        }
      } catch (e) { }
      if (window.__dashTcBusBound) return;
      window.__dashTcBusBound = true;
      // La barre du haut ne porte qu'un SITE : elle n'impose un périmètre que
      // lorsqu'elle change réellement de site. Sans cette mémoire, choisir
      // « Tout mon périmètre » ici était aussitôt annulé par le bus, qui
      // réémettait le site qu'il portait toujours.
      b.onChange(d => {
        const id = d && d.siteId != null ? Number(d.siteId) : null;
        if (id == null) return;
        if (state.busSiteVu != null && id === state.busSiteVu) return;
        state.busSiteVu = id;
        if (String(id) === String(siteSelection())) return;
        poserSite(id);
        rendre();
      });
    }
    function pousserAuBus(id) {
      try {
        const b = siteBus();
        if (b && typeof b.setSiteId === 'function' && id != null) {
          state.busSiteVu = Number(id);
          b.setSiteId(Number(id));
        }
      } catch (e) { }
    }

    // =========================================================================
    //  LA DONNÉE : UN SEUL APPEL, MIS EN CACHE PAR MOIS
    //
    //  dash_lire ne calcule rien : elle lit deux tables de précalcul et les
    //  borne au périmètre et à l'effectif visible. Tout le détail par vendeur
    //  et par site arrive d'un coup, et le filtrage par périmètre se fait
    //  ensuite ici, sans réseau.
    //
    //  Verrou anti-doublon repris du suivi d'activité : si un appel est déjà
    //  en vol pour le même mois, on rend sa promesse.
    // =========================================================================
    const CACHE = {};
    let EN_VOL = { cle: null, p: null };

    // v58 (demande d'Antoine, 25/11/2026) : le dashboard ne connaît que les
    // CONCESSIONS. Les sites sans réseau (Wissous, plateforme technique) et les
    // sites atelier ou logistique (Sceaux CTT, Paris XII APV, Vincennes APV,
    // Victor Hugo…) sortent du périmètre, de l'arbre, des compteurs et de toutes
    // les sommes : leurs lignes de production, d'état et de stock sont écartées
    // ici, une fois, à la lecture.
    function estConcession(p) {
      const t = String((p && p.type_site) || 'vente').toLowerCase();
      return !!(p && p.reseau) && t !== 'atelier' && t !== 'logistique';
    }
    function normaliser(j) {
      if (!j || !Array.isArray(j.perimetre)) return j;
      j.perimetre = j.perimetre.filter(estConcession);
      const ok = new Set(j.perimetre.map(p => String(p.id_site)));
      ['vendeurs', 'etat', 'sites', 'serie'].forEach(k => {
        if (Array.isArray(j[k])) j[k] = j[k].filter(l => ok.has(String(l.id_site)));
      });
      return j;
    }

    async function lireBase() {
      const cle = state.annee + '|' + state.mois;
      if (CACHE[cle]) return CACHE[cle];
      if (EN_VOL.p && EN_VOL.cle === cle) return EN_VOL.p;
      const p = (async () => {
        const jwt = await getUserJwt();
        if (!jwt) throw new Error('session absente');
        const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/dash2_lire', {
          method: 'POST',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + jwt,
                     'Content-Type': 'application/json' },
          body: JSON.stringify({ p_annee: state.annee, p_mois: state.mois })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = normaliser(await res.json());
        CACHE[cle] = j;
        return j;
      })();
      EN_VOL = { cle: cle, p: p };
      try { return await p; }
      finally { if (EN_VOL.cle === cle) EN_VOL = { cle: null, p: null }; }
    }

    // =========================================================================
    //  AGRÉGATION — en mémoire, selon le périmètre choisi
    //
    //  Aucun taux n'est sommé : on somme les numérateurs et les dénominateurs,
    //  puis on divise. Les vendeurs présents sur plusieurs sites du périmètre
    //  sont regroupés sur une seule ligne nominative.
    // =========================================================================
    // Deux horizons, et c'est voulu : la PRODUCTION suit le mois choisi, l'ÉTAT
    // DU JOUR — livraisons, pipe, leads, rendez-vous — reste celui
    // d'aujourd'hui. Un pipe « de septembre » n'existe pas : il n'y a que le
    // pipe de maintenant. Les deux jeux de colonnes sont disjoints, donc les
    // deux sources se somment sans jamais se recouvrir.
    const CH_PROD = ['cdes','loueurs','hors_loueurs','fi','loa','roole','reprise','phev','vu','acc',
      'obj_cdes','obj_fi'];
    const CH_ETAT = ['livr_attente','livr_montant','livr_retard','livr_semaine','livr_mois30',
      'livr_plus_tard','livr_a_cloturer','pipe_affaires','pipe_fraiches','pipe_a_relancer',
      'pipe_froides','pv_dossiers','pv_montant','pv_recents','leads_attribues','leads_jamais',
      'leads_jamais_48h','rdv_a_venir','rdv_tenus','rdv_soldes','rapports','cdes_jour','devis_jour',
      'appro_n','appro_m','appro_vieux_n'];
    const CH_V = CH_PROD.concat(CH_ETAT);
    const CH_S = ['vn_n','vn_valeur','vn_90','vn_180','vn_age_somme','vn_age_n','vn_dormant',
      'vn_reserve','vo_n','vo_valeur','vo_90','vo_180','vo_age_somme','vo_age_n','vo_dormant',
      'ent_prep_n','ent_prep_m','ent_appro_n','ent_appro_m','ent_trans_n','ent_trans_m',
      'ent_refus_n','ent_refus_m',
      'ent_appro_30_n','ent_appro_30_m','ent_appro_90_n','ent_appro_90_m','ent_trans_365_n','ent_trans_365_m','ent_cloturer_n','ent_cloturer_m',
      'leads_recus_30j','leads_non_attribues','leads_jamais',
      'leads_perdus','leads_resolus','leads_contactes','leads_total',
      'd_15min','d_30min','d_60min','d_4h','d_24h','d_plus','delai_n'];

    function vide(champs) { const o = {}; champs.forEach(c => o[c] = 0); return o; }
    function ajouter(o, l, champs) { champs.forEach(c => o[c] += num(l[c])); return o; }

    function agreger(j, ids, uForce) {
      const dans = ids ? new Set(ids.map(Number)) : null;
      // v60 : univers VN / VO. Une ligne '*' (leads, pipe, rendez-vous) reste
      // toujours ; une ligne typée ne reste que si elle est de l'univers choisi.
      // v66 : uForce ('VN', 'VO' ou null = tout) pour les lignes d'indicateurs ; sinon le sélecteur.
      const uv = uForce !== undefined ? uForce : (state.vnvo === 'VN' || state.vnvo === 'VO' ? state.vnvo : null);
      const okSite = (s, l) => (!dans || dans.has(Number(s)))
        && (!uv || !l || !l.vn_vo || l.vn_vo === '*' || l.vn_vo === uv);

      const A = { prod: vide(CH_V), stock: vide(CH_S), vendeurs: [], sites: [], serie: [],
                  lignes: [], etats: [], sources: {}, perimetre: (j.perimetre || []),
                  role: num(j.role), moi: num(j.moi), maj: j.maj };

      // --- vendeurs : somme et regroupement nominatif
      const parUser = new Map();
      const prendreUser = l => {
        const k = String(l.id_user);
        let v = parUser.get(k);
        if (!v) { v = vide(CH_V); v.id_user = l.id_user; v.nom = l.nom;
                  v.leads_plus_vieux_h = 0; parUser.set(k, v); }
        if (!v.nom && l.nom) v.nom = l.nom;
        return v;
      };
      // v63 : commandes attendues à date, arrondies au grain le plus fin
      // (vendeur × site × univers) puis additionnées : l'écart au rythme d'un
      // site est ainsi exactement la somme de ceux de ses vendeurs, celui d'une
      // affaire la somme de ses sites, et VN + VO la somme de VN et de VO.
      const PR = prorataMois();
      A.attenduSum = 0;
      (j.vendeurs || []).forEach(l => {           // production du mois choisi
        if (!okSite(l.id_site, l)) return;
        A.lignes.push(l);
        A.attenduSum += Math.round(num(l.obj_cdes) * PR);
        ajouter(A.prod, l, CH_PROD);
        ajouter(prendreUser(l), l, CH_PROD);
      });
      (j.etat || []).forEach(l => {               // état du jour
        if (!okSite(l.id_site, l)) return;
        A.etats.push(l);
        ajouter(A.prod, l, CH_ETAT);
        const v = prendreUser(l);
        ajouter(v, l, CH_ETAT);
        v.leads_plus_vieux_h = Math.max(v.leads_plus_vieux_h, num(l.leads_plus_vieux_h));
      });
      A.vendeurs = Array.from(parUser.values());

      // --- sites : stock, entonnoir, leads
      const nomSite = {};
      (j.perimetre || []).forEach(p => nomSite[String(p.id_site)] = p);
      (j.sites || []).forEach(l => {
        if (!okSite(l.id_site, l)) return;
        ajouter(A.stock, l, CH_S);
        const p = nomSite[String(l.id_site)] || {};
        const s = Object.assign({}, l);
        s.nom = p.nom || ('Site ' + l.id_site);
        s.affaire = p.affaire || ''; s.reseau = p.reseau || '';
        A.sites.push(s);
        (l.sources || []).forEach(x => {
          const k = x.source || '(inconnue)';
          const o = A.sources[k] || (A.sources[k] = { source: k, total: 0, perdus: 0, resolus: 0 });
          o.total += num(x.total); o.perdus += num(x.perdus); o.resolus += num(x.resolus);
        });
      });

      // --- série 12 mois
      const parMois = new Map();
      (j.serie || []).forEach(l => {
        if (!okSite(l.id_site, l)) return;
        let m = parMois.get(l.mois);
        if (!m) { m = { mois: l.mois, cdes: 0, hors_loueurs: 0, fi: 0, loa: 0, roole: 0,
                        reprise: 0, phev: 0, vu: 0, acc: 0, obj_cdes: 0, obj_fi: 0 };
                  parMois.set(l.mois, m); }
        ['cdes','hors_loueurs','fi','loa','roole','reprise','phev','vu','acc','obj_cdes','obj_fi']
          .forEach(c => m[c] += num(l[c]));
      });
      A.serie = Array.from(parMois.values()).sort((a, b) => a.mois < b.mois ? -1 : 1);

      // --- dérivés, calculés APRÈS la somme
      const p = A.prod, s = A.stock;
      A.taux_fi = pct(p.fi, p.hors_loueurs);
      A.taux_obj = pct(p.cdes, p.obj_cdes);
      A.stock_n = s.vn_n + s.vo_n;
      A.stock_valeur = s.vn_valeur + s.vo_valeur;
      A.stock_dormant = s.vn_dormant + s.vo_dormant;
      A.stock_90 = s.vn_90 + s.vo_90;
      A.vn_age = s.vn_age_n > 0 ? Math.round(s.vn_age_somme / s.vn_age_n) : null;
      A.vo_age = s.vo_age_n > 0 ? Math.round(s.vo_age_somme / s.vo_age_n) : null;
      A.engage = s.ent_trans_m;
      A.nb_sites = (ids ? ids.length : (j.perimetre || []).length);
      // v60 : « à approuver » vient de l'état du vendeur (même base que les
      // commandes), plus des sites.
      A.carnetOk = true;
      A.appro_n = p.appro_n;
      A.appro_m = p.appro_m;
      return A;
    }

    // La tranche médiane du premier contact, reconstruite à partir des
    // compteurs par tranche : on ne peut pas additionner des médianes entre
    // sites, mais on peut additionner des effectifs et retrouver où tombe le
    // milieu. La moyenne, elle, était inutilisable — des leads de 2016
    // recontactés cette année la portaient à 333 jours.
    const TRANCHES = [
      { k: 'd_15min', lab: 'moins de 15 min' },
      { k: 'd_30min', lab: 'moins de 30 min' },
      { k: 'd_60min', lab: 'moins d’une heure' },
      { k: 'd_4h',    lab: 'moins de 4 heures' },
      { k: 'd_24h',   lab: 'moins de 24 heures' },
      { k: 'd_plus',  lab: 'plus de 24 heures' }
    ];
    function delaiMedian(s) {
      const n = num(s.delai_n);
      if (!n) return null;
      let cumul = 0;
      for (const t of TRANCHES) {
        cumul += num(s[t.k]);
        if (cumul >= n / 2) return t.lab;
      }
      return null;
    }

    // L'arbre du périmètre : marque › affaire › site.
    function arbrePerimetre() {
      const per = ((state.j || {}).perimetre || []);
      const m = new Map();
      per.forEach(s => {
        const mk = s.reseau || '__sans', ak = s.affaire || '__sans';
        let M = m.get(mk);
        if (!M) { M = { k: mk, lab: s.reseau || 'Sans réseau', aff: new Map() }; m.set(mk, M); }
        let Af = M.aff.get(ak);
        if (!Af) { Af = { k: ak, lab: s.affaire || 'Sans affaire', sites: [] }; M.aff.set(ak, Af); }
        Af.sites.push(s);
      });
      return Array.from(m.values()).map(M => ({
        k: M.k, lab: M.lab,
        aff: Array.from(M.aff.values()).sort((a, b) => a.lab.localeCompare(b.lab, 'fr'))
      })).sort((a, b) => a.lab.localeCompare(b.lab, 'fr'));
    }

    function selecteurPerimetre() {
      const per = ((state.j || {}).perimetre || []);
      if (per.length < 2) return '';
      const sel = state.sel || { level: 'all', key: null };
      const estSel = (lv, k) =>
        sel.level === lv && String(sel.key == null ? '' : sel.key) === String(k == null ? '' : k);

      const ligne = (lv, k, lab, niveau, pliable, ouvert, suffixe) =>
        '<tr class="' + (niveau ? 'lv' + niveau + ' ' : '') + (estSel(lv, k) ? 'actif' : '') + '"'
        + ' data-lv="' + esc(lv) + '" data-k="' + esc(k == null ? '' : k) + '"'
        + ' data-lab="' + esc(lab) + '"'
        + (pliable ? ' data-pli="' + esc(lv + ':' + k) + '"' : '')
        + '><td>'
        + (pliable
            ? '<span class="pli" data-role="pli">' + (ouvert ? '▾' : '▸') + '</span>'
            : '<span class="pli"></span>')
        + esc(lab)
        + (suffixe ? ' <em class="pale">' + esc(suffixe) + '</em>' : '')
        + '</td></tr>';

      // Un échelon qui n'offre aucun choix n'est pas un échelon : sur un petit
      // périmètre, une marque unique ne ferait que répéter la ligne suivante.
      const compact = per.length < 7;
      const marques = arbrePerimetre();
      const plusieursMarques = marques.length > 1;
      const nb = n => n + (n > 1 ? ' sites' : ' site');
      let h = ligne('all', '', 'Tout mon périmètre', 0, false, false, nb(per.length));

      marques.forEach(m => {
        const nSites = m.aff.reduce((a, x) => a + x.sites.length, 0);
        const rendreM = compact ? (plusieursMarques && nSites > 1) : true;
        let d = 1;
        if (rendreM) {
          const pk = 'reseau:' + m.k, ouv = state.plis[pk] !== false;
          h += ligne('reseau', m.k, m.lab, 1, true, ouv, nb(nSites));
          if (!ouv) return;
          d = 2;
        }
        const plusieursAff = m.aff.length > 1;
        m.aff.forEach(a => {
          const rendreA = compact ? (plusieursAff && a.sites.length > 1) : true;
          let d2 = d;
          if (rendreA) {
            const ak = 'ra:' + m.k + '|' + a.k, aouv = state.plis[ak] === true;
            h += ligne('ra', m.k + '|' + a.k, a.lab, d, true, aouv, nb(a.sites.length));
            if (!aouv) return;
            d2 = d + 1;
          }
          a.sites.forEach(s2 => {
            h += ligne('site', s2.id_site, s2.nom || ('Site ' + s2.id_site),
                       Math.min(d2, 3), false, false, '');
          });
        });
      });

      return '<section class="dperim">'
        + '<div class="dperim-h">Périmètre <span class="cn">' + esc(sel.label || '')
        + '</span></div>'
        + '<div class="dscroll"><table class="dmini dperimt"><tbody>' + h
        + '</tbody></table></div></section>';
    }

    // v58 : le périmètre est un menu déroulant de l'en-tête, plus une colonne.
    function boutonPerimetre() {
      const per = ((state.j || {}).perimetre || []);
      if (per.length < 2) return '';
      const sel = state.sel || { level: 'all', label: 'Tout mon périmètre' };
      const ids = sitesSelection();
      const n = ids ? ids.length : per.length;
      const marques = Array.from(new Set(per.filter(x => !ids || ids.includes(Number(x.id_site)))
        .map(x => x.reseau || 'Sans réseau')));
      const detail = (sel.level === 'site' ? '' : (marques.length <= 3 ? marques.join(', ') + ' · ' : ''))
        + n + (n > 1 ? ' sites' : ' site');
      return '<div class="dperim-w' + (state.perimOuvert ? ' ouvert' : '') + '">'
        + '<button type="button" class="dperim-btn" data-role="perim" aria-haspopup="true" aria-expanded="'
        + (state.perimOuvert ? 'true' : 'false') + '">'
        + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/></svg>'
        + '<b>' + esc(sel.label || 'Tout mon périmètre') + '</b>'
        + '<span class="cn">· ' + esc(detail) + '</span>'
        + '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
        + '</button><div class="dperim-pop">' + selecteurPerimetre() + '</div></div>';
    }
    function basculerPerimetre(ouvrir) {
      state.perimOuvert = ouvrir == null ? !state.perimOuvert : !!ouvrir;
      const w = getRoot().querySelector('.dperim-w');
      if (!w) return;
      w.classList.toggle('ouvert', state.perimOuvert);
      const b = w.querySelector('.dperim-btn');
      if (b) b.setAttribute('aria-expanded', state.perimOuvert ? 'true' : 'false');
    }

    // --- prorata du mois : jours ouvrés lundi → samedi, dimanche exclu, comme
    // la page Performances. Un mois passé vaut 1.
    function prorataMois() {
      if (!estMoisEnCours()) return 1;
      const d = new Date(), a = d.getFullYear(), m = d.getMonth();
      const fin = new Date(a, m + 1, 0).getDate();
      let tot = 0, eco = 0;
      for (let j = 1; j <= fin; j++) {
        if (new Date(a, m, j).getDay() === 0) continue;
        tot++; if (j <= d.getDate()) eco++;
      }
      return tot > 0 ? Math.min(1, eco / tot) : 1;
    }
    function joursOuvresLib() {
      if (!estMoisEnCours()) return '';
      const d = new Date(), a = d.getFullYear(), m = d.getMonth();
      const fin = new Date(a, m + 1, 0).getDate();
      let tot = 0, eco = 0;
      for (let j = 1; j <= fin; j++) {
        if (new Date(a, m, j).getDay() === 0) continue;
        tot++; if (j <= d.getDate()) eco++;
      }
      return eco + ' jours ouvrés sur ' + tot;
    }

    // --- entités de la direction ---------------------------------------------
    // Le niveau suit la sélection : tout le périmètre ou une marque → les
    // affaires ; une affaire ou un site → les sites.
    function niveauEntites() {
      const lv = (state.sel || {}).level;
      return (lv === 'affaire' || lv === 'ra' || lv === 'site') ? 'site' : 'affaire';
    }
    function entites(A) {
      const niv = niveauEntites();
      const pr = prorataMois();
      const per = A.perimetre || [];
      const ids = sitesSelection();
      const dans = s => !ids || ids.includes(Number(s.id_site));
      return parEntite(A, niv).map(e => {
        const sitesE = per.filter(s => dans(s) && (niv === 'site'
          ? (s.nom || ('Site ' + s.id_site)) === e.nom
          : (s.affaire || 'Sans affaire') === e.nom));
        const obj = num(e.obj_cdes), cdes = num(e.cdes);
        e.niv = niv;
        e.cle = niv === 'site' ? (sitesE[0] ? Number(sitesE[0].id_site) : null) : e.nom;
        e.n_sites = sitesE.length;
        e.marques = Array.from(new Set(sitesE.map(s => s.reseau || 'Sans réseau')));
        e.attendu = obj > 0 ? e.attenduSum : null;
        e.ecart_r = obj > 0 ? cdes - e.attendu : null;
        e.taux_fi = pct(e.fi, e.hors_loueurs);
        e.dormant = num(e.vn_dormant) + num(e.vo_dormant);
        e.dormant_n = num(e.vn_90) + num(e.vo_90);
        e.appro = num(e.appro_n);
        return e;
      }).filter(e => e.niv === 'affaire' || e.cle != null);
    }
    function barreCdes(cdes, obj, pr, land) {
      if (!(num(obj) > 0)) return '';
      const w = Math.min(100, Math.round(num(cdes) / num(obj) * 100));
      return '<div class="dbar"><div class="f" style="width:' + w + '%"></div>'
        + (land != null ? '<div class="land" style="left:' + Math.min(99.5, Math.round(land / num(obj) * 1000) / 10) + '%"></div>' : '')
        + (pr < 1 ? '<div class="ryt" style="left:' + Math.round(pr * 1000) / 10 + '%"></div>' : '')
        + '</div>';
    }

    // Le haut de la page direction : où le périmètre va atterrir, et qui
    // décroche. Il ne répète aucun chiffre des tuiles.
    function heroDirection(A) {
      const p = A.prod, pr = prorataMois(), enCours = estMoisEnCours();
      const cdes = num(p.cdes), obj = num(p.obj_cdes);
      const sel = state.sel || { level: 'all' };
      const qui = sel.level === 'all' ? 'le groupe' : (sel.label || 'ce périmètre');
      const uvs = state.vnvo !== 'tout' ? ' · ' + state.vnvo : '';
      let g;
      if (!obj) {
        g = '<div class="q">' + (enCours ? 'Où ' + esc(qui) + ' va atterrir' : 'Le mois de ' + esc(MOIS_LONG[state.mois - 1])) + uvs + '</div>'
          + '<div class="big"><span class="n">' + fmt(cdes) + '</span><span class="o">commandes</span>'
          + '<span class="badge">objectifs du mois non saisis</span></div>'
          + (enCours ? '<div class="leg"><span>Au rythme actuel : <b>' + fmt(pr > 0 ? Math.round(cdes / pr) : cdes)
            + '</b> commandes en fin de mois</span><span>' + esc(joursOuvresLib()) + '</span></div>' : '');
      } else {
        const attendu = A.attenduSum;
        const ec = cdes - attendu;
        const land = pr > 0 ? Math.round(cdes / pr) : cdes;
        const taux = pct(cdes, obj);
        const cls = ec < 0 ? 'retard' : 'ok';
        g = '<div class="q">' + (enCours ? 'Où ' + esc(qui) + ' va atterrir' : 'Comment ' + esc(MOIS_LONG[state.mois - 1]) + ' s’est terminé') + uvs + '</div>'
          + '<div class="big"><span class="n">' + fmt(cdes) + '</span><span class="o">/ ' + fmt(obj) + ' commandes</span>'
          + '<span class="badge ' + cls + '">' + taux + ' % de l’objectif'
          + (enCours ? ' · rythme attendu ' + Math.round(pr * 100) + ' %' : '') + '</span></div>'
          + barreCdes(cdes, obj, pr, enCours ? land : null)
          + '<div class="leg">'
          + (enCours
              ? '<span>Atterrissage prévu : <b>' + fmt(land) + '</b> (trait gris)</span>'
                + '<span class="or">Il en faudrait <b class="or">' + fmt(attendu) + '</b> aujourd’hui pour tenir le rythme (trait orange)</span>'
                + '<span>Écart au rythme : <b class="' + (ec < 0 ? 'or' : '') + '">' + (ec > 0 ? '+' : ec < 0 ? '−' : '') + fmt(Math.abs(ec)) + '</b></span>'
                + '<span>' + esc(joursOuvresLib()) + '</span>'
              : '<span>Écart à l’objectif : <b class="' + (cdes < obj ? 'or' : '') + '">' + (cdes - obj > 0 ? '+' : cdes < obj ? '−' : '') + fmt(Math.abs(cdes - obj)) + '</b></span>')
          + '</div>';
      }
      // L'entité la plus en retard sur le rythme
      const r = entites(A).filter(e => e.ecart_r != null).sort((a, b) => a.ecart_r - b.ecart_r);
      let d = '';
      if (r.length && r[0].ecart_r < 0) {
        const e = r[0];
        const lib = e.niv === 'site' ? 'Site' : 'Affaire';
        d = '<div class="pire"><div class="t">Plus gros retard sur le rythme</div>'
          + '<div class="nm">' + esc(e.nom) + ' <em>· ' + lib.toLowerCase()
          + (e.niv === 'affaire' ? ' · ' + esc(e.marques.join(', ')) + ' · ' + e.n_sites + (e.n_sites > 1 ? ' sites' : ' site') : '') + '</em></div>'
          + '<p><b>' + fmt(e.cdes) + '</b> commandes sur ' + fmt(e.obj_cdes) + ' : il en manque <b>' + fmt(-e.ecart_r)
          + '</b> pour être dans le rythme'
          + (num(e.livr_retard) > 0 ? ', et ' + fmt(e.livr_retard) + ' livraison' + (e.livr_retard > 1 ? 's sont' : ' est') + ' en retard.' : '.') + '</p>'
          + '<button type="button" class="dlien" data-ent-lv="' + e.niv + '" data-ent-k="' + esc(e.cle) + '" data-ent-lab="' + esc(e.nom) + '">Recentrer la page sur ' + (e.niv === 'site' ? 'ce site' : 'cette affaire') + ' →</button></div>';
      } else if (r.length) {
        d = '<div class="pire ok"><div class="t">Dans le rythme</div>'
          + '<p>Toutes les ' + (niveauEntites() === 'site' ? 'sites' : 'affaires') + ' qui ont un objectif sont au rythme attendu ou au-dessus.</p></div>';
      }
      return '<section class="dhero"><div class="g">' + g + '</div>' + d + '</section>';
    }

    const TRIS_ENT = [
      { k: 'ecart', lab: 'Retard au rythme', f: (a, b) => (a.ecart_r == null ? 1e9 : a.ecart_r) - (b.ecart_r == null ? 1e9 : b.ecart_r) },
      { k: 'livr',  lab: 'Livraisons en retard', f: (a, b) => num(b.livr_retard) - num(a.livr_retard) },
      { k: 'appro', lab: 'À approuver', f: (a, b) => b.appro - a.appro },
      { k: 'stock', lab: 'Stock dormant', f: (a, b) => b.dormant_n - a.dormant_n },
      { k: 'fi',    lab: 'Financement', f: (a, b) => (a.taux_fi == null ? 999 : a.taux_fi) - (b.taux_fi == null ? 999 : b.taux_fi) }
    ];
    // =========================================================================
    //  v61 — LE PÉRIMÈTRE DÉPLIABLE
    //
    //  Un seul tableau pour tous les rôles. La première ligne est le total du
    //  périmètre de l'utilisateur ; elle se déplie en marques, les marques en
    //  affaires, les affaires en sites. Chaque ligne porte les mêmes colonnes :
    //  commandes contre objectif (barre + rythme attendu), écart au rythme,
    //  livraisons en retard, à approuver, à livrer, stock > 90 j, financement.
    //  Les chiffres d'une ligne sont ceux de ses sites, agrégés par la même
    //  fonction que le reste de la page : ils ne peuvent pas diverger.
    //  Le chevron déplie ; un clic sur le reste de la ligne recentre la page.
    //  Un échelon sans choix (une seule marque, une affaire d'un seul site) est
    //  sauté, comme dans le menu du périmètre.
    // =========================================================================
    function arbreNoeuds() {
      const per = ((state.j || {}).perimetre || []);
      const nb = n => n + (n > 1 ? ' sites' : ' site');
      const feuille = st => ({ lv: 'site', key: Number(st.id_site), lab: st.nom || ('Site ' + st.id_site),
        sub: st.affaire || '', ids: [Number(st.id_site)], enfants: vendeursDuSite(Number(st.id_site)) });
      const affNoeud = (m, a) => {
        if (a.sites.length === 1) {
          const f = feuille(a.sites[0]);
          f.sub = a.lab + (m.lab ? ' · ' + m.lab : '');
          return f;
        }
        return { lv: 'ra', key: m.k + '|' + a.k, lab: a.lab, sub: m.lab + ' · ' + nb(a.sites.length),
          ids: a.sites.map(x => Number(x.id_site)), enfants: a.sites.map(feuille) };
      };
      const marques = arbrePerimetre().map(m => ({
        lv: 'reseau', key: m.k, lab: m.lab,
        sub: m.aff.length + (m.aff.length > 1 ? ' affaires · ' : ' affaire · ')
          + nb(m.aff.reduce((x, a) => x + a.sites.length, 0)),
        ids: [].concat.apply([], m.aff.map(a => a.sites.map(x => Number(x.id_site)))),
        enfants: m.aff.map(a => affNoeud(m, a))
      }));
      let enfants = marques;
      if (marques.length === 1) enfants = marques[0].enfants;   // une seule marque : on la saute
      // un échelon qui n'offre qu'un seul choix n'apporte rien : on descend
      while (enfants.length === 1 && enfants[0].enfants.length > 0) enfants = enfants[0].enfants;
      if (per.length === 1) return feuille(per[0]);
      return { lv: 'all', key: '', lab: 'Tout mon périmètre',
        sub: (marques.length > 1 ? marques.map(m => m.lab).join(', ') + ' · ' : '') + nb(per.length),
        ids: null, enfants: enfants };
    }
    // v63 : dernier niveau du périmètre, les vendeurs d'un site. Ce sont ceux
    // que dash2_lire rend déjà (équipe visible, grands comptes exclus) : un
    // vendeur figure s'il a une ligne de production ou un dossier en cours.
    function vendeursDuSite(idSite) {
      const j = state.j || {};
      const m = new Map();
      const prendre = l => {
        if (String(l.id_site) !== String(idSite)) return;
        const k = String(l.id_user);
        if (!m.has(k)) m.set(k, { lv: 'vendeur', key: idSite + '|' + k, site: idSite, user: k,
          lab: l.nom || ('Vendeur ' + k), sub: '', ids: [idSite], enfants: [] });
      };
      (j.vendeurs || []).forEach(prendre);
      (j.etat || []).forEach(l => {
        if (num(l.livr_attente) + num(l.livr_retard) + num(l.appro_n) > 0) prendre(l);
      });
      // v64 : un vendeur ne figure que s'il a quelque chose DANS L'UNIVERS
      // AFFICHÉ (commandes, objectif, à livrer, à approuver, retard). En VN, les
      // vendeurs VO et les comptes sans aucune activité n'apparaissent plus.
      const pr = prorataMois();
      return Array.from(m.values()).filter(v => {
        const st = statsVendeur(v.site, v.user, pr);
        return st.cdes + st.obj + st.attente + st.appro + st.livr_retard > 0;
      });
    }
    function statsVendeur(site, user, pr, univ) {
      const j = state.j || {};
      const uv = univ || state.vnvo;
      const ok = l => String(l.id_site) === String(site) && String(l.id_user) === String(user)
        && (uv === 'tout' || !l.vn_vo || l.vn_vo === '*' || l.vn_vo === uv);
      const o = { cdes: 0, obj: 0, fi: 0, hl: 0, att: 0, r: 0, ap: 0, apm: 0, li: 0, lim: 0 };
      (j.vendeurs || []).filter(ok).forEach(l => {
        o.cdes += num(l.cdes); o.obj += num(l.obj_cdes); o.fi += num(l.fi); o.hl += num(l.hors_loueurs);
        o.att += Math.round(num(l.obj_cdes) * pr);
      });
      (j.etat || []).filter(ok).forEach(l => {
        o.r += num(l.livr_retard); o.ap += num(l.appro_n); o.apm += num(l.appro_m);
        o.li += num(l.livr_attente); o.lim += num(l.livr_montant);
      });
      const att = o.obj > 0 ? o.att : 0;
      return { cdes: o.cdes, obj: o.obj, ecart_r: (o.obj > 0 || o.cdes > 0) ? o.cdes - att : null,
        livr_retard: o.r, appro: o.ap, appro_m: o.apm, attente: o.li, attente_m: o.lim,
        dormant_n: null, dormant: 0, taux_fi: pct(o.fi, o.hl) };
    }
    // v65 : leads jamais contactés d'un vendeur sur un site (état du jour ;
    // ils sont portés par la ligne sans univers, on somme toutes les lignes).
    function leadsJamaisVendeur(site, user) {
      return ((state.j || {}).etat || []).reduce((s, l) =>
        s + (String(l.id_site) === String(site) && String(l.id_user) === String(user) ? num(l.leads_jamais) : 0), 0);
    }
    // La liste du site (dash2_liste, bloc leads_jamais) filtrée sur le vendeur.
    // Elle ne rend que le nom du vendeur (« nomComplet »), identique au
    // « prénom nom » de dash2_lire pour tous les vendeurs au 03/12/2026.
    function listeLeadsVendeur(lignes, nom) {
      const cle = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const l = lignes.filter(x => cle(x.vendeur) === cle(nom));
      if (!l.length) return '<p class="dnote">Aucun lead jamais contacté à ce jour pour ce vendeur.</p>';
      return tableau([
        { t: 'Client', v: x => esc(x.client || '—') },
        { t: 'Véhicule', v: x => x.vehicule ? '<span title="' + esc(x.vehicule) + '">' + esc(x.vehicule.length > 48 ? x.vehicule.slice(0, 46) + '…' : x.vehicule) + '</span>' : null },
        { t: 'Source', v: x => x.source ? esc(x.source) : null },
        { t: 'Ancienneté', v: x => x.age == null ? null : (num(x.age) < 1 ? fmt(x.heures) + ' h' : fmt(x.age) + ' j'),
          cl: x => num(x.heures) > 48 ? 'mauvais' : '' },
        { t: 'Téléphone', v: x => x.tel
          ? '<a class="dtel" href="tel:' + esc(String(x.tel).replace(/\s/g, '')) + '" data-tel="' + esc(x.tel) + '" data-nom="' + esc(x.client || '') + '" title="Appeler">' + esc(x.tel) + '</a>'
          : null },
        { t: '', v: x => x.id_lead ? '<button type="button" class="dlead" data-lead="' + esc(x.id_lead) + '">Ouvrir</button>' : null }
      ], l, '');
    }
    async function chargerLeadsVendeur() {
      const k = state.vleads;
      if (!k) return;
      const site = k.split('|')[0], cle = 'vl|' + site;
      if (state.listes[cle]) return;
      const zone = () => state.vleads === k ? getRoot().querySelector('[data-role="vleads"]') : null;
      try {
        const jwt = await getUserJwt();
        if (!jwt) throw new Error('session absente');
        const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/dash2_liste', {
          method: 'POST',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + jwt,
                     'Content-Type': 'application/json' },
          body: JSON.stringify({ p_bloc: 'leads_jamais', p_annee: state.annee, p_mois: state.mois,
                                 p_id_site: null, p_limite: 200, p_sites: [Number(site)] })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = await res.json();
        state.listes[cle] = (j && j.lignes) || [];
        if (zone()) rendre();
      } catch (e) {
        const z = zone();
        if (z) z.innerHTML = '<p class="dnote">La liste n’a pas pu être chargée.</p>';
      }
    }
    function statsNoeud(ids, pr) {
      const A = agreger(state.j, ids);
      const p = A.prod, obj = num(p.obj_cdes), cdes = num(p.cdes);
      // Sans objectif mais avec des commandes, l'attendu vaut 0 : l'écart est
      // positif, affiché en gris. C'est ce qui garde VN + VO = VN plus VO.
      const att = obj > 0 ? A.attenduSum : 0;
      return { cdes: cdes, obj: obj, ecart_r: (obj > 0 || cdes > 0) ? cdes - att : null,
        livr_retard: num(p.livr_retard), appro: num(p.appro_n), appro_m: num(p.appro_m),
        attente: num(p.livr_attente), attente_m: num(p.livr_montant),
        dormant_n: num(A.stock_90), dormant: num(A.stock_dormant), taux_fi: A.taux_fi };
    }
    // v61 : l'ordre des lignes se calcule TOUJOURS sur les chiffres VN + VO
    // (a.tri), jamais sur l'univers affiché : une affaire garde sa place quand
    // on passe de VN à VO. À égalité, l'ordre alphabétique départage, pour
    // qu'un rafraîchissement ne fasse jamais permuter deux lignes.
    const parNom = (a, b) => String(a.lab).localeCompare(String(b.lab), 'fr');
    const TRIS_ARBRE = {
      ecart: (a, b) => ((a.tri.ecart_r == null ? 1e9 : a.tri.ecart_r) - (b.tri.ecart_r == null ? 1e9 : b.tri.ecart_r)) || parNom(a, b),
      livr:  (a, b) => (b.tri.livr_retard - a.tri.livr_retard) || parNom(a, b),
      appro: (a, b) => (b.tri.appro - a.tri.appro) || parNom(a, b),
      stock: (a, b) => (b.tri.dormant_n - a.tri.dormant_n) || parNom(a, b),
      fi:    (a, b) => ((a.tri.taux_fi == null ? 999 : a.tri.taux_fi) - (b.tri.taux_fi == null ? 999 : b.tri.taux_fi)) || parNom(a, b)
    };
    function statsTout(ids, pr) {
      const u = state.vnvo;
      if (ids && ids.vendeur) return statsVendeur(ids.site, ids.user, pr, 'tout');
      if (u === 'tout') return statsNoeud(ids, pr);
      state.vnvo = 'tout';
      try { return statsNoeud(ids, pr); } finally { state.vnvo = u; }
    }
    function cleDepli(n) { return n.lv === 'all' ? 'all' : n.lv + ':' + n.key; }
    function estDeplie(n) {
      const k = cleDepli(n);
      return n.lv === 'all' ? state.depli[k] !== false : state.depli[k] === true;
    }
    function tableauPerimetre() {
      const racine = arbreNoeuds();
      if (!racine) return '';
      const pr = prorataMois();
      const tri = TRIS_ARBRE[state.triEnt] || TRIS_ARBRE.ecart;
      const sel = state.sel || { level: 'all', key: null };
      const estSel = n => (n.lv === 'all' && sel.level === 'all')
        || (n.lv === sel.level && String(n.key) === String(sel.key));
      let h = '';
      const ligne = (n, prof) => {
        const estV = n.lv === 'vendeur';
        n.st = estV ? statsVendeur(n.site, n.user, pr) : statsNoeud(n.ids, pr);
        const pliable = n.enfants.length > 0;
        const ouv = pliable && estDeplie(n);
        const st = n.st, ec = st.ecart_r;
        const lab = n.lv === 'ra' ? n.sub.split(' · ')[0] + ' · ' + n.lab : n.lab;
        const nj = estV ? leadsJamaisVendeur(n.site, n.user) : 0;
        const vOuv = estV && nj > 0 && state.vleads === n.key;
        h += '<tr class="pr' + Math.min(prof, 3) + (estV ? ' vend' : '') + (!estV && estSel(n) ? ' actif' : '') + '"'
          + (estV ? '' : ' data-ent-lv="' + n.lv + '" data-ent-k="' + esc(n.key) + '" data-ent-lab="' + esc(n.lv === 'all' ? 'Tout mon périmètre' : lab) + '"') + '>'
          + '<td><div class="dnoeud" style="padding-left:' + (prof * 20) + 'px">'
          + (pliable
              ? '<button type="button" class="dchev" data-depli="' + esc(cleDepli(n)) + '" aria-expanded="' + ouv + '" aria-label="' + (ouv ? 'Replier ' : 'Déplier ') + esc(n.lab) + '">' + (ouv ? '▾' : '▸') + '</button>'
              : '<span class="dchev vide" aria-hidden="true"></span>')
          + (estV && nj > 0
              ? '<span><button type="button" class="nm dvl" data-vl="' + esc(n.key) + '" aria-expanded="' + vOuv + '"'
                + ' title="Voir ses leads jamais contactés">' + esc(n.lab) + '</button>'
                + '<span class="sub">' + fmt(nj) + ' lead' + (nj > 1 ? 's' : '') + ' jamais contacté' + (nj > 1 ? 's' : '') + '</span></span></div></td>'
              : '<span><span class="nm">' + esc(n.lab) + '</span><span class="sub">' + esc(n.sub) + '</span></span></div></td>')
          + '<td><div class="dcb">' + (st.obj > 0 ? barreCdes(st.cdes, st.obj, pr, null) : '<div class="dbar"></div>')
          + '<span>' + fmt(st.cdes) + ' <i>/ ' + (st.obj > 0 ? fmt(st.obj) : '—') + '</i></span></div></td>'
          + '<td class="' + (ec == null || !(st.obj > 0) ? 'pale' : ec < 0 ? 'mauvais' : 'bon') + '"'
          + (!(st.obj > 0) && ec != null ? ' title="Pas d’objectif sur ce périmètre : commandes en plus"' : '') + '>'
          + (ec == null ? '—' : (ec > 0 ? '+' : ec < 0 ? '−' : '') + fmt(Math.abs(ec))) + '</td>'
          + '<td class="' + (st.livr_retard > 0 ? 'mauvais' : 'pale') + '">' + fmt(st.livr_retard) + '</td>'
          + '<td>' + fmt(st.appro) + (st.appro_m > 0 ? ' <span class="pale">· ' + fmtEur(st.appro_m) + '</span>' : '') + '</td>'
          + '<td>' + fmt(st.attente) + (st.attente_m > 0 ? ' <span class="pale">· ' + fmtEur(st.attente_m) + '</span>' : '') + '</td>'
          + (st.dormant_n == null ? '<td class="pale">—</td>'
              : '<td>' + fmt(st.dormant_n) + (st.dormant > 0 ? ' <span class="pale">· ' + fmtEur(st.dormant) + '</span>' : '') + '</td>')
          + '<td class="' + (st.taux_fi != null && st.taux_fi < 30 ? 'mauvais' : '') + '">' + pcts(st.taux_fi) + '</td></tr>';
        if (vOuv) {
          const lu = state.listes['vl|' + n.site];
          h += '<tr class="vdet"><td colspan="8"><div data-role="vleads" style="padding-left:' + (prof * 20 + 30) + 'px">'
            + (lu ? listeLeadsVendeur(lu, n.lab) : '<p class="dnote">Chargement de la liste…</p>')
            + '</div></td></tr>';
        }
        if (ouv) {
          n.enfants.forEach(e => {
            e.tri = e.lv === 'vendeur' ? statsVendeur(e.site, e.user, pr, 'tout') : statsTout(e.ids, pr);
          });
          n.enfants.slice().sort(tri).forEach(e => ligne(e, prof + 1));
        }
      };
      ligne(racine, 0);
      const tt = Object.keys(TRIS_ARBRE);
      const labs = { ecart: 'Retard au rythme', livr: 'Livraisons en retard', appro: 'À approuver', stock: 'Stock > 90 j', fi: 'Financement' };
      return '<section class="dents"><div class="dents-h"><div><h2>Mon périmètre'
        + (state.vnvo !== 'tout' ? ' · ' + state.vnvo : '') + '</h2>'
        + '<div class="s">Le chevron déplie marques, affaires, sites puis vendeurs ; un clic sur une ligne recentre toute la page.</div>'
        + '</div><div class="dtri" role="group" aria-label="Trier par">'
        + tt.map(k => '<button type="button" data-tri="' + k + '" aria-pressed="' + (k === (TRIS_ARBRE[state.triEnt] ? state.triEnt : 'ecart')) + '">' + labs[k] + '</button>').join('')
        + '</div></div>'
        + '<div class="dscroll" style="max-height:none"><table class="dentt"><thead><tr>'
        + '<th>Périmètre</th><th class="g">Commandes / objectif</th>'
        + '<th>Écart au rythme</th><th>Livraisons en retard</th><th>À approuver</th>'
        + '<th>À livrer</th><th>Stock &gt; 90 j</th><th>Financement</th></tr></thead><tbody>'
        + h + '</tbody></table></div>'
        + '<p class="dnote" style="margin:0">Écart au rythme : commandes du mois moins celles attendues à date ('
        + (pr < 1 ? Math.round(pr * 100) + ' % de l’objectif, jours ouvrés lun-sam' : 'objectif complet, mois terminé') + ').'
        + ' À approuver : commandes en attente d’approbation créées depuis 30 jours.'
        + ' À livrer : commandes signées et transmises, voiture pas encore livrée.'
        + ' Les tris s’appliquent à chaque niveau et se calculent toujours sur VN + VO : l’ordre ne change pas d’un univers à l’autre.</p></section>';
    }

    function tableauEntites(A) {
      const pr = prorataMois();
      const niv = niveauEntites();
      const tri = TRIS_ENT.find(t => t.k === state.triEnt) || TRIS_ENT[0];
      const l = entites(A).sort(tri.f);
      if (l.length < 2 && niv === 'affaire') return '';
      const sel = state.sel || { level: 'all' };
      const titre = niv === 'site'
        ? 'Les sites de ' + (sel.label || 'la sélection')
        : 'Les affaires' + (sel.level === 'reseau' ? ' ' + (sel.label || '') : '') + ', de la plus en retard à la plus en avance';
      let h = '<section class="dents"><div class="dents-h"><div><h2>' + esc(titre) + '</h2>'
        + '<div class="s">Un clic sur une ligne recentre toute la page sur ' + (niv === 'site' ? 'le site' : 'l’affaire') + '.'
        + (sel.level !== 'all' ? ' <button type="button" class="dlien" data-ent-lv="all" data-ent-k="" data-ent-lab="Tout mon périmètre">Revenir à tout mon périmètre</button>' : '')
        + '</div></div><div class="dtri" role="group" aria-label="Trier par">'
        + TRIS_ENT.map(t => '<button type="button" data-tri="' + t.k + '" aria-pressed="' + (t.k === tri.k) + '">' + esc(t.lab) + '</button>').join('')
        + '</div></div>'
        + '<div class="dscroll" style="max-height:none"><table class="dentt"><thead><tr>'
        + '<th>' + (niv === 'site' ? 'Site' : 'Affaire') + '</th><th class="g">Commandes / objectif</th>'
        + '<th>Écart au rythme</th><th>Livraisons en retard</th><th>À approuver</th>'
        + '<th>À livrer</th><th>Stock &gt; 90 j</th><th>Financement</th></tr></thead><tbody>';
      l.forEach(e => {
        const sub = e.niv === 'affaire'
          ? esc(e.marques.join(', ')) + ' · ' + e.n_sites + (e.n_sites > 1 ? ' sites' : ' site')
          : esc(e.marques.join(', '));
        const ec = e.ecart_r;
        h += '<tr data-ent-lv="' + e.niv + '" data-ent-k="' + esc(e.cle) + '" data-ent-lab="' + esc(e.nom) + '">'
          + '<td><span class="nm">' + esc(e.nom) + '</span><span class="sub">' + sub + '</span></td>'
          + '<td><div class="dcb">' + (num(e.obj_cdes) > 0 ? barreCdes(e.cdes, e.obj_cdes, pr, null) : '<div class="dbar"></div>')
          + '<span>' + fmt(e.cdes) + ' <i>/ ' + (num(e.obj_cdes) > 0 ? fmt(e.obj_cdes) : '—') + '</i></span></div></td>'
          + '<td class="' + (ec == null ? 'pale' : ec < 0 ? 'mauvais' : 'bon') + '">'
          + (ec == null ? '—' : (ec > 0 ? '+' : ec < 0 ? '−' : '') + fmt(Math.abs(ec))) + '</td>'
          + '<td class="' + (num(e.livr_retard) > 0 ? 'mauvais' : 'pale') + '">' + fmt(e.livr_retard) + '</td>'
          + '<td>' + fmt(e.appro) + (num(e.appro_m) > 0 ? ' <span class="pale">· ' + fmtEur(e.appro_m) + '</span>' : '') + '</td>'
          + '<td>' + fmt(e.livr_attente) + (num(e.livr_montant) > 0 ? ' <span class="pale">· ' + fmtEur(e.livr_montant) + '</span>' : '') + '</td>'
          + '<td>' + fmt(e.dormant_n) + (e.dormant > 0 ? ' <span class="pale">· ' + fmtEur(e.dormant) + '</span>' : '') + '</td>'
          + '<td class="' + (e.taux_fi != null && e.taux_fi < 30 ? 'mauvais' : '') + '">' + pcts(e.taux_fi) + '</td></tr>';
      });
      h += '</tbody></table></div>'
        + '<p class="dnote" style="margin:0">Écart au rythme : commandes du mois moins celles attendues à date ('
        + (pr < 1 ? Math.round(pr * 100) + ' % de l’objectif, jours ouvrés lun-sam' : 'objectif complet, mois terminé') + ').'
        + (state.vnvo !== 'tout' ? ' Univers : ' + state.vnvo + '.' : '')
        + ' À approuver : commandes BACS en attente d’approbation créées depuis 30 jours'
        + ', hors variantes d’une affaire déjà transmise.'
        + ' À livrer : commandes signées et transmises, voiture pas encore livrée (hors commandes déjà facturées au DMS et de plus de 180 jours).'
        + ' Stock &gt; 90 j : véhicules VN et VO en parc depuis plus de trois mois.</p></section>';
      return h;
    }

    // =========================================================================
    //  LES QUATRE PAGES
    //
    //  Ce n'est pas une page filtrée : le niveau d'agrégation change avec la
    //  fonction. Le vendeur voit SES lignes, le chef voit SES VENDEURS nommés,
    //  la direction voit SES ENTITÉS nommées, le marketing voit SES SOURCES.
    // =========================================================================
    function famille() {
      const r = num((state.j || {}).role);
      // Tout rôle connu hors des rôles manager (vendeur, opérateur plateau = 10)
      // reçoit la vue vendeur. Miroir de public.role_est_manager(), 05/10/2026 :
      // avant, un rôle inconnu tombait sur la vue direction.
      if (r === 4 || (r > 0 && ![1, 2, 3, 5, 6, 7, 8, 9].includes(r))) return 'vendeur';
      if (r === 3 || r === 9) return 'chef';
      if (r === 5) return 'marketing';
      return 'direction';
    }
    const TITRES = {
      vendeur:   'Votre journée',
      chef:      'Votre équipe aujourd’hui',
      direction: 'Le tableau du groupe',
      marketing: 'Ce qui entre, ce qui se perd'
    };
    const NOM_ROLE = { 1: 'Admin', 2: 'Direction', 3: 'Chef des ventes', 4: 'Vendeur',
                       5: 'Marketing', 6: 'Directeur plaque', 7: 'Directeur marque',
                       8: 'Directeur groupe', 9: 'Secrétariat commercial',
                       10: 'Opérateur plateau' };

    // Regroupement par entité : affaire, réseau ou site. Sert aux déplis de la
    // direction — « quelle entité décroche, et de combien ».
    function parEntite(A, niveau) {
      const info = {};
      (A.perimetre || []).forEach(p => info[String(p.id_site)] = p);
      const cle = s => niveau === 'reseau' ? (s.reseau || 'Sans réseau')
                     : niveau === 'site'   ? (s.nom || ('Site ' + s.id_site))
                     :                       (s.affaire || 'Sans affaire');
      const m = new Map();
      const prendre = k => {
        let o = m.get(k);
        if (!o) { o = Object.assign({ nom: k, attenduSum: 0 }, vide(CH_V), vide(CH_S)); m.set(k, o); }
        return o;
      };
      const PR = prorataMois();
      A.lignes.forEach(l => {
        const o = prendre(cle(info[String(l.id_site)] || {}));
        ajouter(o, l, CH_PROD);
        o.attenduSum += Math.round(num(l.obj_cdes) * PR);
      });
      A.etats.forEach(l => ajouter(prendre(cle(info[String(l.id_site)] || {})), l, CH_ETAT));
      A.sites.forEach(s => ajouter(prendre(cle(s)), s, CH_S));
      return Array.from(m.values());
    }

    // Les vendeurs triés sur un critère, les plus en retard d'abord.
    // Corrigé le 14/10/2026 : le signe était inversé. « asc » triait du plus
    // grand au plus petit, et le tri par défaut l'inverse. Le constat du chef
    // désignait donc comme « écart le plus important » le vendeur LE PLUS
    // PROCHE de son objectif (9 sur 16 au lieu d'un vendeur
    // à 0 sur 18), et les listes « leads en attente » ou « affaires
    // froides » commençaient par le vendeur qui en avait le moins.
    function classement(A, f, ordre) {
      const l = A.vendeurs.slice();
      l.sort((a, b) => (ordre === 'asc' ? 1 : -1) * (num(f(a)) - num(f(b))));
      return l;
    }

    // --- fabriques de tableaux ----------------------------------------------
    function tableau(cols, lignes, note) {
      if (!lignes.length) return '<p class="dnote">Rien à signaler sur ce périmètre.</p>';
      let h = '<div class="dscroll"><table class="dmini"><thead><tr>'
        + cols.map(c => '<th>' + esc(c.t) + '</th>').join('')
        + '</tr></thead><tbody>';
      lignes.forEach(l => {
        h += '<tr' + (l && l.tot ? ' class="dtot"' : '') + '>' + cols.map((c, i) => {
          const v = c.v(l);
          return '<td class="' + (i === 0 ? 'coupe' : 'f') + (c.cl && c.cl(l) ? ' ' + c.cl(l) : '') + '">'
            + (v == null ? '<span class="pale">—</span>' : v) + '</td>';
        }).join('') + '</tr>';
      });
      h += '</tbody></table></div>';
      if (note) h += '<p class="dnote">' + note + '</p>';
      return h;
    }
    function trouvaille(txt) {
      if (!txt) return '';
      return '<div class="dtrouve"><div class="t">Ce qu’il faut en faire</div>' + txt + '</div>';
    }
    const pcts = v => v == null ? '<span class="pale">—</span>' : v + ' %';
    function ecart(a, b) {
      const d = num(a) - num(b);
      if (d === 0) return '<span class="plat">à l’objectif</span>';
      return '<span class="' + (d > 0 ? 'hausse' : 'baisse') + '">'
        + (d > 0 ? '+' : '') + fmt(d) + '</span>';
    }

    // --- la série sur douze mois, en barres ----------------------------------
    function serieHtml(A, champ, lab) {
      const s = A.serie || [];
      if (s.length < 2) return '';
      const max = Math.max.apply(null, s.map(x => num(x[champ])).concat([1]));
      let h = '<div class="dent" style="gap:6px">';
      s.forEach(x => {
        const m = Number(String(x.mois).slice(5, 7));
        const v = num(x[champ]);
        h += '<div class="dent-l" style="gap:3px"><div class="dent-h">'
          + '<b style="font-weight:600;font-size:11.5px">' + esc(MOIS_COURT[m - 1]) + '</b>'
          + '<span>' + fmt(v) + '</span></div>'
          + '<div class="dent-p" style="height:7px"><div class="dent-b" style="width:'
          + Math.round(v / max * 100) + '%;background:var(--m-bleu)"></div></div></div>';
      });
      h += '</div>';
      return '<p class="dnote" style="margin:2px 0 8px">' + esc(lab) + ' sur douze mois</p>' + h;
    }

    // --- l'entonnoir des commandes -------------------------------------------
    function entonnoirHtml(s) {
      const et = [
        { lab: 'En préparation (brouillons, imprimées)', n: s.ent_prep_n,  m: s.ent_prep_m,  c: 'var(--m-bleu)' },
        { lab: 'En attente d’approbation',  n: s.ent_appro_n, m: s.ent_appro_m, c: 'var(--m-orange)' },
        { lab: 'Transmises ou validées, non clôturées', n: s.ent_trans_n, m: s.ent_trans_m, c: 'var(--m-vert)' },
        { lab: 'Refusées',          n: s.ent_refus_n, m: s.ent_refus_m, c: 'var(--m-rouge)' }
      ];
      const max = Math.max.apply(null, et.map(x => num(x.n)).concat([1]));
      return '<div class="dent">' + et.map(x =>
        '<div class="dent-l"><div class="dent-h"><b>' + x.lab + '</b>'
        + '<span>' + fmt(x.n) + ' · ' + fmtEur(x.m) + '</span></div>'
        + '<div class="dent-p"><div class="dent-b" style="width:'
        + Math.round(num(x.n) / max * 100) + '%;background:' + x.c + '"></div></div></div>'
      ).join('') + '</div>';
    }

    // =========================================================================
    //  LES TUILES
    // =========================================================================
    function tuiles() {
      const f = famille();
      if (f === 'vendeur')   return TUILES_VENDEUR;
      if (f === 'chef')      return TUILES_CHEF;
      if (f === 'marketing') return TUILES_MARKETING;
      return TUILES_DIRECTION;
    }

    // ---------------------------------------------------------------- VENDEUR
    const TUILES_VENDEUR = [
      { id: 'v_cdes', fam: 'Ma production', lab: 'Mes commandes',
        val: A => fmt(A.prod.cdes),
        sub: A => A.prod.obj_cdes > 0
               ? ('objectif ' + fmt(A.prod.obj_cdes) + ' · ' + ecart(A.prod.cdes, A.prod.obj_cdes))
               : 'pas d’objectif posé',
        ton: A => A.prod.obj_cdes > 0 && A.prod.cdes < A.prod.obj_cdes ? 'baisse' : 'hausse',
        titre: 'Vos commandes du mois',
        ctx: A => 'Commandes gagnées ce mois-ci, loueurs compris. L’objectif est le vôtre, pas celui du site.',
        vue: A => serieHtml(A, 'cdes', 'Vos commandes'),
        trouve: A => {
          const o = num(A.prod.obj_cdes), c = num(A.prod.cdes);
          if (!o) return 'Aucun objectif n’est posé pour vous ce mois-ci.';
          if (c >= o) return 'Objectif atteint : <b>' + fmt(c) + '</b> commandes pour ' + fmt(o) + '.';
          const j = new Date(state.annee, state.mois, 0).getDate() - new Date().getDate();
          return 'Il vous manque <b>' + fmt(o - c) + '</b> commande' + (o - c > 1 ? 's' : '')
            + (estMoisEnCours() ? ', et il reste <b>' + Math.max(j, 0) + '</b> jour' + (j > 1 ? 's' : '') + '.' : '.');
        } },
      { id: 'v_leads', fam: 'Mes leads', lab: 'Jamais contactés',
        val: A => fmt(A.prod.leads_jamais),
        sub: A => { const h = num((A.vendeurs[0] || {}).leads_plus_vieux_h);
                    return h > 0 ? ('le plus ancien depuis ' + (h < 48 ? h + ' h' : Math.round(h / 24) + ' j')) : 'rien en attente'; },
        ton: A => A.prod.leads_jamais > 0 ? 'baisse' : 'hausse',
        titre: 'Les leads que vous n’avez pas encore appelés',
        ctx: A => 'Attribués à votre nom, sans aucun premier contact enregistré. Les plus anciens d’abord.',
        liste: 'leads_jamais',
        trouve: A => num(A.prod.leads_jamais) === 0
          ? 'Aucun lead en attente : tout ce qui vous a été attribué a été appelé.'
          : 'Appelez d’abord les plus anciens : un lead rappelé au-delà de 24 heures se perd deux fois plus souvent.' },
      { id: 'v_relance', fam: 'Mes affaires', lab: 'À relancer',
        val: A => fmt(A.prod.pipe_a_relancer + A.prod.pipe_froides),
        sub: A => fmt(A.prod.pipe_affaires) + ' affaires ouvertes',
        ton: A => A.prod.pipe_froides > 0 ? 'baisse' : null,
        titre: 'Vos affaires sorties de la fenêtre',
        ctx: A => 'Affaires ouvertes depuis plus de sept jours sans commande. Au-delà de trente jours, elles sont froides.',
        liste: 'relance',
        trouve: A => num(A.prod.pipe_froides) > 0
          ? '<b>' + fmt(A.prod.pipe_froides) + '</b> affaires ont plus de trente jours : elles ne se rattrapent plus toutes seules.'
          : 'Votre portefeuille est à jour.' },
      { id: 'v_livr', fam: 'Mes livraisons', lab: 'En retard',
        val: A => fmt(A.prod.livr_retard),
        sub: A => fmt(A.prod.livr_semaine) + ' cette semaine',
        ton: A => A.prod.livr_retard > 0 ? 'baisse' : 'hausse',
        titre: 'Vos livraisons',
        ctx: A => 'Commandes transmises ou validées dont la date limite est passée, et celles de la semaine.',
        liste: 'livr_retard',
        trouve: A => num(A.prod.livr_a_cloturer) > 0
          ? '<b>' + fmt(A.prod.livr_a_cloturer) + '</b> dossiers sont à clôturer dans BACS : déjà facturés au DMS, créés il y a plus de six mois ou en retard de plus de trois mois.'
          : 'Rien d’anormal dans vos livraisons.' },
      { id: 'v_sansfi', fam: 'Mes leviers', lab: 'Sans financement',
        val: A => fmt(A.prod.hors_loueurs - A.prod.fi),
        sub: A => A.taux_fi == null ? 'aucune commande' : (A.taux_fi + ' % financé'),
        ton: A => (A.taux_fi != null && A.taux_fi < 30) ? 'baisse' : null,
        titre: 'Vos commandes sans financement',
        ctx: A => 'Hors loueurs. Chacune est une marge de financement non prise, et le client repartira la chercher ailleurs.',
        liste: 'sans_fi',
        trouve: A => A.taux_fi == null ? 'Pas encore de commande ce mois-ci.'
          : 'Vous financez <b>' + A.taux_fi + ' %</b> de vos commandes hors loueurs.' },
      { id: 'v_rdv', fam: 'Mon agenda', lab: 'Rendez-vous à venir',
        val: A => fmt(A.prod.rdv_a_venir),
        sub: A => fmt(A.prod.rdv_tenus) + ' tenus sur 30 j',
        titre: 'Vos rendez-vous',
        ctx: A => 'Rendez-vous programmés, et ceux des trente derniers jours, soldés ou non.',
        vue: A => tableau(
          [{ t: '', v: l => l.l }, { t: 'Nombre', v: l => fmt(l.n) }],
          [{ l: 'À venir', n: A.prod.rdv_a_venir },
           { l: 'Tenus sur 30 jours', n: A.prod.rdv_tenus },
           { l: 'Soldés', n: A.prod.rdv_soldes }]),
        trouve: A => num(A.prod.rdv_tenus) > 0
          ? 'Vous avez soldé <b>' + (pct(A.prod.rdv_soldes, A.prod.rdv_tenus) || 0) + ' %</b> de vos rendez-vous tenus.'
          : 'Aucun rendez-vous tenu sur les trente derniers jours.' }
    ];

    // ------------------------------------------------------------------- CHEF
    const COLS_V_BASE = { t: 'Vendeur', v: l => esc(l.nom) };
    const TUILES_CHEF = [
      { id: 'c_cdes', fam: 'Production', lab: 'Commandes de l’équipe',
        val: A => fmt(A.prod.cdes),
        sub: A => A.prod.obj_cdes > 0
               ? ('objectif ' + fmt(A.prod.obj_cdes) + ' · ' + ecart(A.prod.cdes, A.prod.obj_cdes))
               : 'pas d’objectif posé',
        ton: A => A.prod.obj_cdes > 0 && A.prod.cdes < A.prod.obj_cdes ? 'baisse' : 'hausse',
        titre: 'Qui décroche, et de combien',
        ctx: A => 'Vos vendeurs classés par écart à leur objectif individuel, du plus en retard au moins.',
        vue: A => tableau([
            COLS_V_BASE,
            { t: 'Cdes', v: l => fmt(l.cdes) },
            { t: 'Obj.', v: l => l.obj_cdes ? fmt(l.obj_cdes) : null },
            { t: 'Écart', v: l => l.obj_cdes ? ecart(l.cdes, l.obj_cdes) : null },
            { t: 'Financ.', v: l => pcts(pct(l.fi, l.hors_loueurs)) }
          ], classement(A, v => num(v.obj_cdes) ? num(v.cdes) - num(v.obj_cdes) : 9999, 'asc')),
        trouve: A => {
          const r = classement(A, v => num(v.obj_cdes) ? num(v.cdes) - num(v.obj_cdes) : 9999, 'asc')
            .filter(v => num(v.obj_cdes) > 0 && num(v.cdes) < num(v.obj_cdes));
          if (!r.length) return 'Tout le monde est à l’objectif ou au-dessus.';
          const p = r[0];
          return 'L\u2019\u00e9cart le plus important est celui de <b>' + esc(p.nom) + '</b> : '
            + fmt(p.cdes) + ' pour ' + fmt(p.obj_cdes) + ', soit ' + fmt(p.obj_cdes - p.cdes) + ' de retard'
            + (r.length > 1 ? '. ' + (r.length - 1) + ' autre' + (r.length > 2 ? 's sont' : ' est') + ' aussi en dessous.' : '.');
        } },
      { id: 'c_leads', fam: 'Leads', lab: 'Jamais contactés',
        val: A => fmt(A.prod.leads_jamais),
        sub: A => fmt(A.prod.leads_jamais_48h) + ' depuis plus de 48 h',
        ton: A => A.prod.leads_jamais_48h > 0 ? 'baisse' : 'hausse',
        titre: 'Les leads qui dorment, par vendeur',
        ctx: A => 'Leads attribués sans aucun premier contact. Au-delà de 48 heures, le client a déjà appelé ailleurs.',
        vue: A => tableau([
            COLS_V_BASE,
            { t: 'Jamais appelés', v: l => fmt(l.leads_jamais) },
            { t: '> 48 h', v: l => fmt(l.leads_jamais_48h), cl: l => l.leads_jamais_48h > 0 ? 'mauvais' : '' },
            { t: 'Plus ancien', v: l => l.leads_plus_vieux_h ? (l.leads_plus_vieux_h < 48 ? l.leads_plus_vieux_h + ' h' : Math.round(l.leads_plus_vieux_h / 24) + ' j') : null }
          ], classement(A, v => v.leads_jamais).filter(v => num(v.leads_jamais) > 0)),
        trouve: A => {
          const r = classement(A, v => v.leads_jamais_48h).filter(v => num(v.leads_jamais_48h) > 0);
          if (!r.length) return 'Aucun lead en souffrance : l’équipe suit.';
          return '<b>' + esc(r[0].nom) + '</b> a ' + fmt(r[0].leads_jamais_48h)
            + ' lead' + (r[0].leads_jamais_48h > 1 ? 's' : '') + ' de plus de 48 heures sans appel.';
        } },
      { id: 'c_relance', fam: 'Pipe', lab: 'Affaires à relancer',
        val: A => fmt(A.prod.pipe_a_relancer + A.prod.pipe_froides),
        sub: A => fmt(A.prod.pipe_froides) + ' froides (> 30 j)',
        ton: A => A.prod.pipe_froides > 0 ? 'baisse' : null,
        titre: 'Le portefeuille de chacun',
        ctx: A => 'Affaires ouvertes sans commande. Au-delà de sept jours elles sont à relancer, au-delà de trente elles sont froides.',
        vue: A => tableau([
            COLS_V_BASE,
            { t: 'Ouvertes', v: l => fmt(l.pipe_affaires) },
            { t: 'Fraîches', v: l => fmt(l.pipe_fraiches) },
            { t: 'À relancer', v: l => fmt(l.pipe_a_relancer) },
            { t: 'Froides', v: l => fmt(l.pipe_froides), cl: l => l.pipe_froides > 0 ? 'mauvais' : '' }
          ], classement(A, v => v.pipe_froides).filter(v => num(v.pipe_affaires) > 0)),
        trouve: A => {
          const r = classement(A, v => v.pipe_froides).filter(v => num(v.pipe_froides) > 0);
          if (!r.length) return 'Aucune affaire froide dans l’équipe.';
          return '<b>' + esc(r[0].nom) + '</b> porte ' + fmt(r[0].pipe_froides)
            + ' affaires de plus de trente jours.';
        } },
      { id: 'c_livr', fam: 'Livraisons', lab: 'En retard',
        val: A => fmt(A.prod.livr_retard),
        sub: A => fmt(A.prod.livr_attente) + ' en attente · ' + fmtEur(A.prod.livr_montant),
        ton: A => A.prod.livr_retard > 0 ? 'baisse' : 'hausse',
        titre: 'Les livraisons en retard',
        ctx: A => 'Commandes à livrer dont la date limite est passée. Les commandes déjà facturées au DMS ne sont plus comptées : elles sont à clôturer dans BACS.',
        liste: 'livr_retard',
        trouve: A => num(A.prod.livr_a_cloturer) > 0
          ? '<b>' + fmt(A.prod.livr_a_cloturer) + '</b> dossiers sont à clôturer dans BACS : déjà facturés au DMS, créés il y a plus de six mois ou en retard de plus de trois mois.'
          : 'Rien d’anormal.' },
      { id: 'c_stock', fam: 'Stock', lab: 'Dort depuis 90 j',
        val: A => fmt(A.stock_90),
        sub: A => fmtEur(A.stock_dormant) + ' immobilisés',
        ton: A => A.stock_90 > 0 ? 'baisse' : null,
        titre: 'Le stock de vos sites',
        ctx: A => 'Véhicules disponibles par site, et ce qui dort depuis plus de trois mois. L’âge du VO se compte depuis l’achat.',
        vue: A => tableau([
            { t: 'Site', v: l => esc(l.nom) },
            { t: 'VN', v: l => fmt(l.vn_n) },
            { t: 'VN > 90 j', v: l => fmt(l.vn_90), cl: l => l.vn_90 > 0 ? 'mauvais' : '' },
            { t: 'VO', v: l => fmt(l.vo_n) },
            { t: 'VO > 90 j', v: l => fmt(l.vo_90), cl: l => l.vo_90 > 0 ? 'mauvais' : '' },
            { t: 'Dormant', v: l => fmtEur(num(l.vn_dormant) + num(l.vo_dormant)) }
          ], A.sites.slice().sort((a, b) => (num(b.vn_dormant) + num(b.vo_dormant)) - (num(a.vn_dormant) + num(a.vo_dormant)))),
        trouve: A => A.stock_dormant > 0
          ? '<b>' + fmtEur(A.stock_dormant) + '</b> dorment depuis plus de trois mois. C’est là que se trouve votre marge de manœuvre commerciale.'
          : 'Aucun véhicule immobilisé depuis plus de trois mois.' },
      { id: 'c_fi', fam: 'Leviers', lab: 'Financement',
        val: A => A.taux_fi == null ? '—' : (A.taux_fi + ' %'),
        sub: A => fmt(A.prod.fi) + ' sur ' + fmt(A.prod.hors_loueurs) + ' hors loueurs',
        ton: A => (A.taux_fi != null && A.taux_fi < 30) ? 'baisse' : null,
        titre: 'La pénétration du financement, par vendeur',
        ctx: A => 'Part des commandes hors loueurs assorties d’un financement. Les loueurs sont exclus : ils ne se financent pas chez nous.',
        vue: A => tableau([
            COLS_V_BASE,
            { t: 'Hors loueurs', v: l => fmt(l.hors_loueurs) },
            { t: 'Financées', v: l => fmt(l.fi) },
            { t: 'Taux', v: l => pcts(pct(l.fi, l.hors_loueurs)),
              cl: l => { const p = pct(l.fi, l.hors_loueurs); return p != null && p < 30 ? 'mauvais' : ''; } }
          ], classement(A, v => pct(v.fi, v.hors_loueurs) == null ? 999 : pct(v.fi, v.hors_loueurs), 'asc')
               .filter(v => num(v.hors_loueurs) > 0)),
        trouve: A => {
          const r = classement(A, v => pct(v.fi, v.hors_loueurs) == null ? 999 : pct(v.fi, v.hors_loueurs), 'asc')
            .filter(v => num(v.hors_loueurs) >= 3);
          if (!r.length) return 'Pas assez de volume pour comparer.';
          return '<b>' + esc(r[0].nom) + '</b> finance ' + (pct(r[0].fi, r[0].hors_loueurs) || 0)
            + ' % de ses commandes, contre ' + (A.taux_fi || 0) + ' % pour l’équipe.';
        } }
    ];

    // -------------------------------------------------------------- DIRECTION
    const TUILES_DIRECTION = [
      { id: 'd_cdes', fam: 'Production', lab: 'Commandes',
        val: A => fmt(A.prod.cdes),
        sub: A => A.prod.obj_cdes > 0
               ? ('objectif ' + fmt(A.prod.obj_cdes) + ' · ' + ecart(A.prod.cdes, A.prod.obj_cdes))
               : 'pas d’objectif posé',
        ton: A => A.prod.obj_cdes > 0 && A.prod.cdes < A.prod.obj_cdes ? 'baisse' : 'hausse',
        titre: 'Quelle entité décroche',
        ctx: A => 'Vos affaires classées par écart à l’objectif. Les objectifs sont la somme des objectifs individuels.',
        vue: A => tableau([
            { t: 'Affaire', v: l => esc(l.nom) },
            { t: 'Cdes', v: l => fmt(l.cdes) },
            { t: 'Obj.', v: l => l.obj_cdes ? fmt(l.obj_cdes) : null },
            { t: 'Écart', v: l => l.obj_cdes ? ecart(l.cdes, l.obj_cdes) : null },
            { t: 'Financ.', v: l => pcts(pct(l.fi, l.hors_loueurs)) }
          ], parEntite(A, 'affaire').sort((a, b) =>
               (num(a.obj_cdes) ? a.cdes - a.obj_cdes : 9999) - (num(b.obj_cdes) ? b.cdes - b.obj_cdes : 9999)))
          + serieHtml(A, 'cdes', 'Commandes du périmètre'),
        trouve: A => {
          const r = parEntite(A, 'affaire').filter(x => num(x.obj_cdes) > 0 && x.cdes < x.obj_cdes)
            .sort((a, b) => (a.cdes - a.obj_cdes) - (b.cdes - b.obj_cdes));
          if (!r.length) return 'Toutes les affaires sont à l’objectif ou au-dessus.';
          return '<b>' + esc(r[0].nom) + '</b> accuse le plus gros retard : ' + fmt(r[0].cdes)
            + ' commandes pour ' + fmt(r[0].obj_cdes) + ' attendues.';
        } },
      { id: 'd_appro', fam: 'Production', lab: 'À approuver',
        val: A => fmt(A.appro_n),
        sub: A => fmtEur(A.appro_m) + ' · créées depuis 30 j',
        ton: A => A.appro_n > 0 ? 'baisse' : null,
        titre: 'Les commandes qui attendent une approbation',
        ctx: A => 'Commandes BACS en attente d’approbation, donc pas encore transmises : c’est de la production qui peut encore tomber. '
          + 'Seules celles créées depuis 30 jours sont comptées, hors variantes d’une affaire dont une commande est déjà transmise. '
          + 'Au-delà de 90 jours, le dossier est mort et doit être archivé dans BACS.',
        vue: A => tableau([
            { t: niveauEntites() === 'site' ? 'Site' : 'Affaire', v: l => esc(l.nom) },
            { t: '≤ 30 j', v: l => fmt(l.appro_n), cl: l => num(l.appro_n) > 0 ? 'mauvais' : '' },
            { t: 'Montant', v: l => fmtEur(l.appro_m) },
            { t: '> 90 j, à archiver', v: l => fmt(l.appro_vieux_n) }
          ], parEntite(A, niveauEntites()).filter(x => num(x.appro_n) + num(x.appro_vieux_n) > 0)
               .sort((a, b) => num(b.appro_n) - num(a.appro_n) || num(b.appro_vieux_n) - num(a.appro_vieux_n))),
        trouve: A => {
          const p = A.prod;
          let t = num(p.appro_n) > 0
            ? '<b>' + fmt(p.appro_n) + '</b> commande' + (p.appro_n > 1 ? 's' : '') + ' (' + fmtEur(p.appro_m)
              + ') attend' + (p.appro_n > 1 ? 'ent' : '') + ' une signature. Les approuver, c’est les transmettre : c’est la production la plus proche.'
            : 'Aucune commande récente n’attend d’approbation.';
          if (num(p.appro_vieux_n) > 0)
            t += ' <b>' + fmt(p.appro_vieux_n) + '</b> dossiers de plus de 90 jours sont à archiver dans BACS : ils ne sont plus des commandes.';
          return t;
        } },
      { id: 'd_engage', fam: 'Livraisons', lab: 'Commandes à livrer',
        val: A => fmt(A.prod.livr_attente),
        sub: A => 'signées et transmises, voiture pas encore livrée · ' + fmtEur(A.prod.livr_montant),
        ton: A => num(A.prod.livr_a_cloturer) > 0 ? 'baisse' : null,
        titre: 'Les commandes à livrer',
        ctx: A => 'Commandes signées et transmises à Toyota (statuts BACS Transmitted to TFR ou Validated), voiture pas encore livrée : ni facturées au DMS, ni créées il y a plus de six mois, ni en retard de plus de trois mois. Même base que les commandes : vendeurs de l’équipe, grands comptes exclus.',
        vue: A => tableau([
            { t: niveauEntites() === 'site' ? 'Site' : 'Affaire', v: l => esc(l.nom) },
            { t: 'À livrer', v: l => fmt(l.livr_attente) },
            { t: 'Cette semaine', v: l => fmt(l.livr_semaine) },
            { t: 'Sous 30 j', v: l => fmt(l.livr_mois30) },
            { t: 'En retard', v: l => fmt(l.livr_retard), cl: l => num(l.livr_retard) > 0 ? 'mauvais' : '' },
            { t: 'À clôturer', v: l => fmt(l.livr_a_cloturer) },
            { t: 'Montant', v: l => fmtEur(l.livr_montant) }
          ], parEntite(A, niveauEntites()).filter(x => num(x.livr_attente) + num(x.livr_a_cloturer) > 0)
               .sort((a, b) => num(b.livr_attente) - num(a.livr_attente)))
          + '<p class="dnote" style="margin:14px 0 4px">Toutes les commandes vivantes des sites, tous vendeurs confondus, par étape BACS :</p>'
          + entonnoirHtml(A.stock),
        trouve: A => {
          const p = A.prod;
          let t = '<b>' + fmt(p.livr_attente) + '</b> commandes à livrer, dont ' + fmt(p.livr_semaine)
            + ' cette semaine et ' + fmt(p.livr_retard) + ' en retard.';
          if (num(p.livr_a_cloturer) > 0)
            t += ' <b>' + fmt(p.livr_a_cloturer) + '</b> dossiers sont encore ouverts dans BACS alors que la voiture est déjà facturée au DMS, ou que la commande a plus de six mois ou plus de trois mois de retard : ils sont à clôturer dans BACS (statut Closed). Ils ne sont pas comptés ici.';
          return t;
        } },
      { id: 'd_livr', fam: 'Livraisons', lab: 'En retard',
        val: A => fmt(A.prod.livr_retard),
        sub: A => 'sur ' + fmt(A.prod.livr_attente) + ' à livrer',
        ton: A => A.prod.livr_retard > 0 ? 'baisse' : 'hausse',
        titre: 'Les livraisons en retard',
        ctx: A => 'Commandes à livrer dont la date limite est passée. Les commandes déjà facturées au DMS ne sont plus comptées : elles sont à clôturer dans BACS.',
        liste: 'livr_retard',
        trouve: A => num(A.prod.livr_retard) > 0
          ? '<b>' + fmt(A.prod.livr_retard) + '</b> clients attendent une voiture promise à une date dépassée : à appeler avant qu’ils ne le fassent.'
          : 'Aucune livraison en retard.' },
      { id: 'd_stock', fam: 'Stock', lab: 'Dort depuis 90 j',
        val: A => fmt(A.stock_90),
        sub: A => 'véhicules sur ' + fmt(A.stock_n) + ' · ' + fmtEur(A.stock_dormant),
        ton: A => A.stock_dormant > 0 ? 'baisse' : null,
        titre: 'Le stock immobilisé',
        ctx: A => 'Par affaire : ce qui est en parc, et ce qui y est depuis plus de trois mois. L’âge du VO se compte depuis l’achat.',
        vue: A => tableau([
            { t: 'Affaire', v: l => esc(l.nom) },
            { t: 'VN', v: l => fmt(l.vn_n) },
            { t: 'VO', v: l => fmt(l.vo_n) },
            { t: 'Valeur', v: l => fmtEur(num(l.vn_valeur) + num(l.vo_valeur)) },
            { t: '> 90 j', v: l => fmt(num(l.vn_90) + num(l.vo_90)), cl: l => (num(l.vn_90) + num(l.vo_90)) > 0 ? 'mauvais' : '' },
            { t: 'Dormant', v: l => fmtEur(num(l.vn_dormant) + num(l.vo_dormant)) }
          ], parEntite(A, 'affaire').sort((a, b) =>
               (num(b.vn_dormant) + num(b.vo_dormant)) - (num(a.vn_dormant) + num(a.vo_dormant))),
          'Âge moyen du parc : VN ' + (A.vn_age == null ? '—' : A.vn_age + ' j')
            + ' · VO ' + (A.vo_age == null ? '—' : A.vo_age + ' j') + '.'),
        trouve: A => {
          const r = parEntite(A, 'affaire').sort((a, b) =>
            (num(b.vn_dormant) + num(b.vo_dormant)) - (num(a.vn_dormant) + num(a.vo_dormant)));
          if (!r.length || (num(r[0].vn_dormant) + num(r[0].vo_dormant)) === 0)
            return 'Aucun véhicule immobilisé depuis plus de trois mois.';
          return '<b>' + esc(r[0].nom) + '</b> porte à elle seule '
            + fmtEur(num(r[0].vn_dormant) + num(r[0].vo_dormant)) + ' de stock dormant sur les '
            + fmtEur(A.stock_dormant) + ' du périmètre.';
        } },
      { id: 'd_fi', fam: 'Leviers', lab: 'Financement',
        val: A => A.taux_fi == null ? '—' : (A.taux_fi + ' %'),
        sub: A => fmt(A.prod.fi) + ' sur ' + fmt(A.prod.hors_loueurs) + ' hors loueurs',
        ton: A => (A.taux_fi != null && A.taux_fi < 30) ? 'baisse' : null,
        titre: 'L’écart de financement entre affaires',
        ctx: A => 'Part des commandes hors loueurs financées. L’écart entre la meilleure et la dernière affaire est la marge récupérable.',
        vue: A => tableau([
            { t: 'Affaire', v: l => esc(l.nom) },
            { t: 'Hors loueurs', v: l => fmt(l.hors_loueurs) },
            { t: 'Financées', v: l => fmt(l.fi) },
            { t: 'Taux', v: l => pcts(pct(l.fi, l.hors_loueurs)),
              cl: l => { const p = pct(l.fi, l.hors_loueurs); return p != null && p < 30 ? 'mauvais' : ''; } },
            { t: 'LOA', v: l => fmt(l.loa) }
          ], parEntite(A, 'affaire').filter(x => num(x.hors_loueurs) > 0)
               .sort((a, b) => (pct(a.fi, a.hors_loueurs) || 0) - (pct(b.fi, b.hors_loueurs) || 0))),
        trouve: A => {
          const r = parEntite(A, 'affaire').filter(x => num(x.hors_loueurs) >= 5)
            .sort((a, b) => (pct(a.fi, a.hors_loueurs) || 0) - (pct(b.fi, b.hors_loueurs) || 0));
          if (r.length < 2) return 'Pas assez d’affaires comparées pour mesurer un écart.';
          const bas = r[0], haut = r[r.length - 1];
          const pb = pct(bas.fi, bas.hors_loueurs), ph = pct(haut.fi, haut.hors_loueurs);
          const manque = Math.round(bas.hors_loueurs * (ph - pb) / 100);
          return '<b>' + esc(bas.nom) + '</b> finance ' + pb + ' % quand <b>' + esc(haut.nom)
            + '</b> finance ' + ph + ' %. Au niveau de la meilleure, ce serait '
            + fmt(manque) + ' financements de plus ce mois-ci.';
        } }

    ];

    // -------------------------------------------------------------- MARKETING
    function sourcesTriees(A) {
      return Object.values(A.sources).sort((a, b) => num(b.total) - num(a.total));
    }
    const TUILES_MARKETING = [
      { id: 'm_recus', fam: 'Flux', lab: 'Reçus sur 30 jours',
        val: A => fmt(A.stock.leads_recus_30j),
        sub: A => fmt(A.stock.leads_total) + ' depuis janvier',
        titre: 'Ce qui entre, par source',
        ctx: A => 'Leads reçus depuis le 1er janvier, par source, avec ce qui se résout et ce qui se perd.',
        vue: A => tableau([
            { t: 'Source', v: l => esc(l.source) },
            { t: 'Total', v: l => fmt(l.total) },
            { t: 'Résolus', v: l => fmt(l.resolus) },
            { t: 'Perdus', v: l => fmt(l.perdus) },
            { t: 'Perte', v: l => pcts(pct(l.perdus, l.total)),
              cl: l => { const p = pct(l.perdus, l.total); return p != null && p >= 25 ? 'mauvais' : ''; } }
          ], sourcesTriees(A)),
        trouve: A => {
          const s = sourcesTriees(A);
          if (!s.length) return 'Aucun lead sur ce périmètre.';
          return '<b>' + esc(s[0].source) + '</b> apporte ' + fmt(s[0].total) + ' leads, soit '
            + (pct(s[0].total, A.stock.leads_total) || 0) + ' % du flux.';
        } },
      { id: 'm_jamais', fam: 'Traitement', lab: 'Jamais contactés',
        val: A => fmt(A.stock.leads_jamais),
        sub: A => fmt(A.stock.leads_non_attribues) + ' pas encore attribués',
        ton: A => A.stock.leads_jamais > 0 ? 'baisse' : 'hausse',
        titre: 'Les leads qui n’ont jamais été appelés',
        ctx: A => 'Par site : ceux qui sont attribués sans premier contact, et ceux qui n’ont pas trouvé de vendeur.',
        vue: A => tableau([
            { t: 'Site', v: l => esc(l.nom) },
            { t: 'Reçus 30 j', v: l => fmt(l.leads_recus_30j) },
            { t: 'Jamais appelés', v: l => fmt(l.leads_jamais), cl: l => l.leads_jamais > 0 ? 'mauvais' : '' },
            { t: 'Non attribués', v: l => fmt(l.leads_non_attribues) },
            { t: 'Perdus', v: l => fmt(l.leads_perdus) }
          ], A.sites.slice().sort((a, b) => num(b.leads_jamais) - num(a.leads_jamais))),
        trouve: A => {
          const r = A.sites.slice().sort((a, b) => num(b.leads_jamais) - num(a.leads_jamais));
          if (!r.length || !num(r[0].leads_jamais)) return 'Tous les leads attribués ont été appelés.';
          return '<b>' + esc(r[0].nom) + '</b> laisse ' + fmt(r[0].leads_jamais)
            + ' leads sans premier appel.';
        } },
      { id: 'm_delai', fam: 'Traitement', lab: 'Délai de 1er contact',
        val: A => { const d = delaiMedian(A.stock); return d ? d.replace('moins de ', '< ').replace('moins d’une heure', '< 1 h') : '—'; },
        sub: A => fmt(A.stock.delai_n) + ' leads mesurés',
        titre: 'En combien de temps on rappelle',
        ctx: A => 'La distribution du délai entre réception et premier contact. La moyenne est inutilisable : des leads anciens recontactés la portaient à plus de 300 jours.',
        vue: A => tableau([
            { t: 'Délai', v: l => l.lab },
            { t: 'Leads', v: l => fmt(l.n) },
            { t: 'Part', v: l => pcts(pct(l.n, A.stock.delai_n)) }
          ], TRANCHES.map(t => ({ lab: t.lab, n: num(A.stock[t.k]) }))),
        trouve: A => {
          const tard = num(A.stock.d_24h) + num(A.stock.d_plus);
          const p = pct(tard, A.stock.delai_n);
          if (p == null) return 'Aucun délai mesurable sur ce périmètre.';
          return '<b>' + p + ' %</b> des leads sont rappelés au-delà de quatre heures. '
            + 'C’est le seuil où le client a déjà contacté un autre point de vente.';
        } },
      { id: 'm_perte', fam: 'Rendement', lab: 'Taux de perte',
        val: A => pcts(pct(A.stock.leads_perdus, A.stock.leads_total)),
        sub: A => fmt(A.stock.leads_perdus) + ' perdus sur ' + fmt(A.stock.leads_total),
        ton: A => { const p = pct(A.stock.leads_perdus, A.stock.leads_total); return p != null && p >= 25 ? 'baisse' : null; },
        titre: 'Où se perdent les leads',
        ctx: A => 'Taux de perte par source. Un écart entre deux sources tient rarement au canal : il tient à qui les traite.',
        vue: A => tableau([
            { t: 'Source', v: l => esc(l.source) },
            { t: 'Total', v: l => fmt(l.total) },
            { t: 'Perdus', v: l => fmt(l.perdus) },
            { t: 'Perte', v: l => pcts(pct(l.perdus, l.total)),
              cl: l => { const p = pct(l.perdus, l.total); return p != null && p >= 25 ? 'mauvais' : ''; } }
          ], sourcesTriees(A).filter(s => num(s.total) >= 5)
               .sort((a, b) => (pct(b.perdus, b.total) || 0) - (pct(a.perdus, a.total) || 0))),
        trouve: A => {
          const s = sourcesTriees(A).filter(x => num(x.total) >= 10)
            .sort((a, b) => (pct(b.perdus, b.total) || 0) - (pct(a.perdus, a.total) || 0));
          if (s.length < 2) return 'Pas assez de volume pour comparer les sources.';
          return '<b>' + esc(s[0].source) + '</b> perd ' + (pct(s[0].perdus, s[0].total) || 0)
            + ' % de ses leads, contre ' + (pct(s[s.length - 1].perdus, s[s.length - 1].total) || 0)
            + ' % pour <b>' + esc(s[s.length - 1].source) + '</b>.';
        } },
      { id: 'm_attrib', fam: 'Rendement', lab: 'Non attribués',
        val: A => fmt(A.stock.leads_non_attribues),
        sub: A => fmt(A.stock.leads_contactes) + ' en cours de traitement',
        ton: A => A.stock.leads_non_attribues > 0 ? 'baisse' : 'hausse',
        titre: 'Ce qui n’a trouvé personne',
        ctx: A => 'Leads sans vendeur attribué et non clos. Chacun est un client qui a laissé ses coordonnées et que personne n’a pris.',
        vue: A => tableau([
            { t: 'Site', v: l => esc(l.nom) },
            { t: 'Non attribués', v: l => fmt(l.leads_non_attribues), cl: l => l.leads_non_attribues > 0 ? 'mauvais' : '' },
            { t: 'Contactés', v: l => fmt(l.leads_contactes) },
            { t: 'Résolus', v: l => fmt(l.leads_resolus) }
          ], A.sites.slice().sort((a, b) => num(b.leads_non_attribues) - num(a.leads_non_attribues))),
        trouve: A => num(A.stock.leads_non_attribues) > 0
          ? '<b>' + fmt(A.stock.leads_non_attribues) + '</b> leads attendent un vendeur. C’est la file d’arbitrage qu’il faut vider en premier.'
          : 'Tous les leads ont trouvé un vendeur.' }
    ];

    // =========================================================================
    //  v66 — LES INDICATEURS DE TÊTE : TROIS LIGNES, TROIS CATALOGUES
    //
    //  Une ligne VN, une ligne VO, une ligne transverse (leads, agenda,
    //  affaires), six tuiles au plus chacune. Chaque utilisateur compose ses
    //  lignes dans le catalogue de chaque domaine ; sans choix enregistré, il
    //  voit les lignes par défaut de son rôle. Une tuile VN ou VO lit
    //  l'agrégat de son univers (agreger(..., 'VN' | 'VO')) quel que soit le
    //  sélecteur VN / VO de la page ; une tuile transverse lit tout.
    //  Les tuiles qui demandent d'autres données que dash2_lire les chargent
    //  seulement si elles sont affichées (extra), puis la page se redessine.
    // =========================================================================
    const DOMS = {
      vn: { code: 'VN', nom: 'Véhicules neufs', u: 'VN' },
      vo: { code: 'VO', nom: 'Véhicules d’occasion', u: 'VO' },
      tr: { code: 'Transverse', nom: 'Leads, agenda, affaires', u: null }
    };
    const MAXL = 6;
    let CACHE_A = {};
    function AD(d) {
      const k = d + '|' + (sitesSelection() || []).join(',');
      return CACHE_A[k] || (CACHE_A[k] = agreger(state.j, sitesSelection(), DOMS[d].u));
    }
    const estChef = () => famille() !== 'vendeur';
    const parEntiteOuVendeur = () => famille() === 'direction';

    // --- données complémentaires, chargées à la demande -----------------------
    function cleExtra(nom) {
      const s = sitesSelection();
      return nom + '|' + state.annee + '|' + state.mois + '|' + (s ? s.join(',') : 'all');
    }
    function extraEtat(nom) { return state.kpi.extra[cleExtra(nom)]; }
    function extra(nom) {
      const k = cleExtra(nom), e = state.kpi.extra[k];
      if (e === undefined) { state.kpi.extra[k] = 'charge'; chargerExtra(nom, k); return null; }
      return (e === 'charge' || e === 'err') ? null : e;
    }
    const ymdL = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    async function chargerExtra(nom, k) {
      const s = sitesSelection(), a = state.annee, m = state.mois;
      const d0 = new Date(a, m - 1, 1), fm = new Date(a, m, 0), auj = new Date();
      try {
        let r;
        if (nom === 'labels') r = await rpcPost('dash_labels_vo', { p_annee: a, p_mois: m, p_sites: s });
        else if (nom === 'leads') {
          const j = await rpcPost('perf_leads', { p_deb: ymdL(d0), p_fin: ymdL(fm > auj ? auj : fm), p_sites: s, p_univers: null });
          r = (j && j.kpi) || {};
        } else if (nom === 'fact') {
          const j = await rpcPost('perf_facturation_vo_periode', { p_deb: ymdL(d0), p_fin: ymdL(fm), p_regle: 'vop' });
          const ok = x => !s || s.indexOf(Number(x.id_site)) >= 0;
          const t = { nb: 0, obj: 0, att: 0, easy: 0, credit: 0, tis: 0, sites: {} };
          const site = id => t.sites[id] || (t.sites[id] = { id_site: id, nb: 0, obj: 0, tis: 0 });
          ((j && j.lignes) || []).filter(ok).forEach(l => {
            t.nb += num(l.nb_m); t.easy += num(l.easy_m); t.credit += num(l.credit_m); t.tis += num(l.tis_m);
            site(l.id_site).nb += num(l.nb_m); site(l.id_site).tis += num(l.tis_m);
          });
          ((j && j.objectifs) || []).filter(ok).forEach(o => { t.obj += num(o.obj_m); site(o.id_site).obj += num(o.obj_m); });
          t.cible_tis = num(j && j.cible_tis);
          t.noms = {}; ((j && j.sites) || []).forEach(x => { t.noms[x.id_site] = x.site; });
          r = t;
        } else if (nom === 'factvn') {
          const j = await rpcPost('perf_facturation_vn_periode', { p_deb: ymdL(d0), p_fin: ymdL(fm) });
          const ok = x => !s || s.indexOf(Number(x.id_site)) >= 0;
          const t = { nb: 0, loueurs: 0, gc: 0, internes: 0, sites: {}, vendeurs: {} };
          const site = id => t.sites[id] || (t.sites[id] = { id_site: id, nb: 0, loueurs: 0, gc: 0, internes: 0 });
          ((j && j.lignes) || []).filter(ok).forEach(l => {
            t.nb += num(l.nb); t.loueurs += num(l.loueurs);
            site(l.id_site).nb += num(l.nb); site(l.id_site).loueurs += num(l.loueurs);
            const v = t.vendeurs[l.vendeur] || (t.vendeurs[l.vendeur] = { vendeur: l.vendeur, nb: 0, loueurs: 0 });
            v.nb += num(l.nb); v.loueurs += num(l.loueurs);
          });
          ((j && j.exclus) || []).filter(ok).forEach(x => {
            t.gc += num(x.grands_comptes); t.internes += num(x.internes);
            site(x.id_site).gc += num(x.grands_comptes); site(x.id_site).internes += num(x.internes);
          });
          t.noms = {}; ((j && j.sites) || []).forEach(x => { t.noms[x.id_site] = x.site; });
          t.maj = j && j.maj;
          r = t;
        } else if (nom === 'photos') {
          const j = await rpcPost('vo_photos_reporting', {});
          const L = ((j && j.lignes) || []).filter(l => !s || s.indexOf(Number(l.id_site)) >= 0);
          const sj = num(j && j.seuil_jours) || 15;
          const t = { n: L.length, sans: 0, retard: 0, seuil: sj, sites: {} };
          L.forEach(l => {
            const x = t.sites[l.id_site] || (t.sites[l.id_site] = { id_site: l.id_site, n: 0, sans: 0, retard: 0 });
            x.n++;
            if (num(l.nb) === 0) { t.sans++; x.sans++; if (num(l.jours) > sj) { t.retard++; x.retard++; } }
          });
          t.noms = {}; ((j && j.sites) || []).forEach(x => { t.noms[x.id_site] = x.site; });
          r = t;
        } else if (nom === 'rdvj') {
          r = { lignes: await lireDetail('rdv_5j', null) };
        } else if (nom === 'amc') {
          const j = await rpcPost('cg_vn_suivi', { p_annee: a, p_mois: m });
          const aff = new Set(((state.j || {}).perimetre || []).filter(p => !s || s.indexOf(Number(p.id_site)) >= 0)
            .map(p => String(p.id_affaire)));
          const C = ((j && j.concessions) || []).filter(c => !s || aff.has(String(c.id_affaire)) || !aff.size);
          r = { amc: C.reduce((x, c) => x + num(c.amc), 0), obj: C.reduce((x, c) => x + num(c.obj_amc), 0), concessions: C, maj: j && j.amc_maj };
        }
        state.kpi.extra[k] = r || {};
      } catch (e) {
        state.kpi.extra[k] = 'err';
      }
      if (state.j && !state.erreur) rendre();
    }
    const lecture = nom => extraEtat(nom) === 'err' ? 'lecture impossible' : 'lecture…';
    const chargeVue = nom => '<p class="dnote">' + (extraEtat(nom) === 'err' ? 'Ces chiffres n’ont pas pu être lus.' : 'Chargement…') + '</p>';

    // =========================================================================
    //  v67 : DÉTAIL RÉEL DES INDICATEURS ET EXPORT EXCEL
    // =========================================================================
    // dash_detail rend les lignes elles-mêmes (commandes, factures, véhicules,
    // leads, rendez-vous). Chaque ligne porte id_user / id_site / vn_vo : on ne
    // garde que celles des vendeurs et sites que la tuile additionne, pour que
    // le nombre de lignes soit le chiffre de la tuile.
    function cleDet(k, u) {
      const s = sitesSelection();
      return k + '|' + (u || '') + '|' + state.annee + '|' + state.mois + '|' + (s ? s.join(',') : 'all');
    }
    function lireDetail(k, u) {
      const c = cleDet(k, u);
      if (!state.det[c] && k === 'fact_vn') {
        // v71 : les factures VN viennent de perf_facturation_vn_periode, réduites aux sites choisis.
        const s = sitesSelection(), d0 = new Date(state.annee, state.mois - 1, 1), fm = new Date(state.annee, state.mois, 0);
        state.det[c] = rpcPost('perf_facturation_vn_periode', { p_deb: ymdL(d0), p_fin: ymdL(fm) })
          .then(j => ((j && j.factures) || []).filter(l => !s || s.indexOf(Number(l.id_site)) >= 0));
        state.det[c].catch(() => { delete state.det[c]; });
      }
      if (!state.det[c]) {
        state.det[c] = rpcPost('dash_detail', { p_kpi: k, p_annee: state.annee, p_mois: state.mois,
                                                p_sites: sitesSelection(), p_univers: u || null })
          .then(j => { if (j && j.erreur) throw new Error(j.erreur); return (j && j.lignes) || []; });
        state.det[c].catch(() => { delete state.det[c]; });
      }
      return state.det[c];
    }
    const idk = v => String(Number(v));
    function filtrerDetail(det, lignes, A) {
      if (!det.f || det.f === 'site') return lignes;
      const src = det.f === 'prod' ? A.lignes : A.etats, ok = new Set();
      (src || []).forEach(l => ok.add(idk(l.id_user) + '|' + idk(l.id_site) + '|' + (l.vn_vo || '*')));
      return lignes.filter(l => ok.has(idk(l.id_user) + '|' + idk(l.id_site) + '|' + (l.vn_vo || '*')));
    }

    // Colonnes : t (en-tête), k (champ), ty (date, dt, nb, eur, bool, txt), h (rendu HTML particulier).
    const jjmmaa = v => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || '')); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; };
    const hhmm = v => { const m = /T?(\d{2}):(\d{2})/.exec(String(v || '').slice(10)); return m ? m[1] + 'h' + m[2] : ''; };
    const CLIENT = { t: 'Client', k: 'client', ty: 'txt', h: l => Number(l.id_client) > 0
      ? '<button type="button" class="dcli" data-client="' + esc(l.id_client) + '" title="Ouvrir la fiche client">' + esc(l.client || '—') + '</button>' : esc(l.client || '—') };
    const TEL = { t: 'Téléphone', k: 'tel', ty: 'txt', h: l => l.tel
      ? '<a class="dtel" href="tel:' + esc(String(l.tel).replace(/\s/g, '')) + '" data-tel="' + esc(l.tel) + '" data-nom="' + esc(l.client || '') + '" data-client="' + esc(l.id_client || '') + '">' + esc(l.tel) + '</a>' : null };
    const VEND = { t: 'Vendeur', k: 'vendeur', ty: 'txt' }, SITE = { t: 'Site', k: 'site', ty: 'txt' }, VEH = { t: 'Véhicule', k: 'vehicule', ty: 'txt' };
    const DETCOLS = {
      cdes:   [{ t: 'Date', k: 'date', ty: 'date' }, VEND, SITE, CLIENT, VEH, { t: 'Financement', k: 'financement', ty: 'txt' },
               { t: 'Reprise', k: 'reprise', ty: 'bool' }, { t: 'Access. HT', k: 'accessoires_ht', ty: 'eur' }, { t: 'Montant TTC', k: 'montant_ttc', ty: 'eur' },
               { t: 'Statut BACS', k: 'statut_bacs', ty: 'txt' }],
      appro:  [{ t: 'Créée le', k: 'date', ty: 'date' }, { t: 'Depuis (j)', k: 'jours', ty: 'nb' }, VEND, SITE, CLIENT, VEH, { t: 'Montant TTC', k: 'montant_ttc', ty: 'eur' }],
      livrer: [{ t: 'Promise le', k: 'date_promise', ty: 'date' }, { t: 'Retard (j)', k: 'jours_retard', ty: 'nb', h: l => num(l.jours_retard) > 0 ? '<span class="mauvais">' + fmt(l.jours_retard) + '</span>' : null },
               { t: 'Commandée le', k: 'date_commande', ty: 'date' }, VEND, SITE, CLIENT, TEL, VEH, { t: 'VIN', k: 'vin', ty: 'txt' }, { t: 'Montant TTC', k: 'montant_ttc', ty: 'eur' }],
      stockVN:[SITE, { t: 'N° ordre', k: 'no_ordre', ty: 'txt' }, VEH, { t: 'Couleur', k: 'couleur', ty: 'txt' }, { t: 'VIN', k: 'vin', ty: 'txt' },
               { t: 'Reçu le', k: 'date_reception', ty: 'date' }, { t: 'Âge (j)', k: 'jours', ty: 'nb' }, { t: 'Prix TTC', k: 'prix_ttc', ty: 'eur' }],
      stockVO:[SITE, { t: 'N° VO', k: 'no_vo', ty: 'txt' }, { t: 'Immat.', k: 'immat', ty: 'txt' }, VEH, { t: '1re MEC', k: 'mec', ty: 'date' }, { t: 'Km', k: 'km', ty: 'nb' },
               { t: 'Acheté le', k: 'date_achat', ty: 'date' }, { t: 'Âge (j)', k: 'jours', ty: 'nb' }, { t: 'Prix TTC', k: 'prix_ttc', ty: 'eur' }],
      fact_vo:[{ t: 'Facturé le', k: 'date', ty: 'date' }, { t: 'N° facture', k: 'no_facture', ty: 'txt' }, SITE, { t: 'Vendeur (DMS)', k: 'vendeur', ty: 'txt' },
               { t: 'Client', k: 'client', ty: 'txt' }, VEH, { t: 'VIN', k: 'vin', ty: 'txt' }, { t: '1re MEC', k: 'mec', ty: 'date' }, { t: 'Km', k: 'km', ty: 'nb' },
               { t: 'Label', k: 'label', ty: 'bool', h: l => l.label == null ? '<span class="pale">inconnu</span>' : '<span class="dlab ' + (l.label ? 'oui">label' : 'non">non') + '</span>' },
               { t: 'Financement', k: 'financement', ty: 'txt' }, { t: 'Montant HT', k: 'montant_ht', ty: 'eur' }],
      fact_vn:[{ t: 'Facturé le', k: 'date', ty: 'date' }, { t: 'N° facture', k: 'no_facture', ty: 'txt' }, SITE, { t: 'Vendeur (DMS)', k: 'vendeur', ty: 'txt' },
               { t: 'Client', k: 'client', ty: 'txt' }, { t: 'Loueur', k: 'loueur', ty: 'bool' }, VEH, { t: 'VIN', k: 'vin', ty: 'txt' },
               { t: 'Financement', k: 'financement', ty: 'txt' }, { t: 'Montant HT', k: 'montant_ht', ty: 'eur' }],
      leads:  [{ t: 'Reçu le', k: 'recu_le', ty: 'dt' }, { t: 'Attente', k: 'heures', ty: 'nb', h: l => { const hh = num(l.heures);
                 return '<span class="' + (hh > 48 ? 'mauvais' : '') + '">' + (hh < 48 ? fmt(hh) + ' h' : fmt(Math.round(hh / 24)) + ' j') + '</span>'; } },
               VEND, SITE, { t: 'Client', k: 'client', ty: 'txt' }, TEL, { t: 'Source', k: 'source', ty: 'txt' }, VEH,
               { t: '', k: null, h: l => l.id_lead ? '<button type="button" class="dlead" data-lead="' + esc(l.id_lead) + '">Ouvrir</button>' : null }],
      rdv:    [{ t: 'Rendez-vous', k: 'debut', ty: 'dt' }, VEND, SITE, CLIENT, TEL, { t: 'Type', k: 'type', ty: 'txt' },
               { t: 'Commentaire', k: 'commentaire', ty: 'txt' }, { t: 'Soldé', k: 'traite', ty: 'bool' },
               { t: 'Annulé', k: 'annule', ty: 'bool', h: l => l.annule ? '<span class="mauvais">annulé</span>' : null }]
    };
    // Indicateur du catalogue → détail. f : prod (production du mois), etat (état du jour), site.
    const DET = {
      vn_cdes: { k: 'cdes', u: 'VN', f: 'prod', c: 'cdes' }, vo_cdes: { k: 'cdes', u: 'VO', f: 'prod', c: 'cdes' },
      vn_rythme: { k: 'cdes', u: 'VN', f: 'prod', c: 'cdes', syn: true }, vo_rythme: { k: 'cdes', u: 'VO', f: 'prod', c: 'cdes', syn: true },
      vn_fi: { k: 'cdes', u: 'VN', f: 'prod', c: 'cdes', syn: true }, vo_fi: { k: 'cdes', u: 'VO', f: 'prod', c: 'cdes', syn: true },
      vn_loa: { k: 'cdes', u: 'VN', f: 'prod', c: 'cdes', syn: true },
      vn_reprise: { k: 'cdes', u: 'VN', f: 'prod', c: 'cdes', syn: true }, vo_reprise: { k: 'cdes', u: 'VO', f: 'prod', c: 'cdes', syn: true },
      vn_appro: { k: 'appro', u: 'VN', f: 'etat', c: 'appro' }, vo_appro: { k: 'appro', u: 'VO', f: 'etat', c: 'appro' },
      vn_livrer: { k: 'livrer', u: 'VN', f: 'etat', c: 'livrer', syn: true }, vo_livrer: { k: 'livrer', u: 'VO', f: 'etat', c: 'livrer', syn: true },
      vn_retard: { k: 'retard', u: 'VN', f: 'etat', c: 'livrer' }, vo_retard: { k: 'retard', u: 'VO', f: 'etat', c: 'livrer' },
      vn_stock: { k: 'stock90', u: 'VN', f: 'site', c: 'stockVN', syn: true }, vo_stock: { k: 'stock90', u: 'VO', f: 'site', c: 'stockVO', syn: true },
      vo_fact: { k: 'fact_vo', f: 'site', c: 'fact_vo', syn: true }, vo_labels: { k: 'fact_vo', f: 'site', c: 'fact_vo', syn: true },
      vo_tis: { k: 'fact_vo', f: 'site', c: 'fact_vo', syn: true }, vn_fact: { k: 'fact_vn', f: 'site', c: 'fact_vn', syn: true },
      tr_jamais: { k: 'leads_jamais', f: 'etat', c: 'leads', syn: true }, tr_rdv: { k: 'rdv_venir', f: 'etat', c: 'rdv', syn: true },
      tr_rdvj: { k: 'rdv_5j', f: 'etat', c: 'rdv' }
    };
    function celluleDet(c, l) {
      if (c.h) return c.h(l);
      const v = l[c.k];
      if (v == null || v === '') return null;
      if (c.ty === 'date') return jjmmaa(v);
      if (c.ty === 'dt') return jjmmaa(v) + ' ' + hhmm(v);
      if (c.ty === 'eur') return fmt(v) + FINE + '€';
      if (c.ty === 'nb') return fmt(v);
      if (c.ty === 'bool') return v === true ? 'oui' : v === false ? '' : esc(v);
      return '<span title="' + esc(v) + '">' + esc(v) + '</span>';
    }
    function tableDet(cols, lignes) {
      if (!lignes.length) return '<p class="dnote">Aucune ligne sur ce périmètre.</p>';
      let h = '<div class="dscroll"><table class="dmini"><thead><tr>'
        + cols.map(c => '<th class="' + (c.ty === 'txt' || c.ty === 'date' || c.ty === 'dt' ? 'txt' : '') + '">' + esc(c.t) + '</th>').join('') + '</tr></thead><tbody>';
      lignes.forEach(l => {
        h += '<tr>' + cols.map(c => { const v = celluleDet(c, l);
          return '<td class="' + (c.ty === 'txt' || c.ty === 'date' || c.ty === 'dt' ? 'txt' : 'f') + '">' + (v == null ? '<span class="pale">—</span>' : v) + '</td>'; }).join('') + '</tr>';
      });
      return h + '</tbody></table></div>';
    }
    // Les lignes du détail ouvert, gardées pour l'export.
    let DET_OUVERT = null;
    async function afficherDetail(t, A) {
      const det = t.det, zone = () => { const z = getRoot().querySelector('#dash-tiroir [data-role="det"]'); return state.ouvert === t.id ? z : null; };
      try {
        const L = filtrerDetail(det, await lireDetail(det.k, det.u), A);
        DET_OUVERT = { id: t.id, cols: DETCOLS[det.c], lignes: L, titre: t.lab };
        const z = zone(); if (!z) return;
        z.innerHTML = tableDet(DETCOLS[det.c], L);
        const n = getRoot().querySelector('#dash-tiroir .ddet-n');
        if (n) n.textContent = fmt(L.length) + ' ligne' + (L.length > 1 ? 's' : '');
        const b = getRoot().querySelector('#dash-tiroir .dxls'); if (b) b.disabled = !L.length;
      } catch (e) {
        const z = zone(); if (z) z.innerHTML = '<p class="dnote">Le détail n’a pas pu être lu.</p>';
      }
    }

    // Excel : ExcelJS chargé une fois depuis jsDelivr (même rendu que Performances).
    let __excelJs = null;
    function chargerExcelJs() {
      if (__excelJs) return __excelJs;
      const w = doc.defaultView || window;
      if (w.ExcelJS) return (__excelJs = Promise.resolve(w.ExcelJS));
      __excelJs = new Promise((ok, ko) => {
        const sc = doc.createElement('script');
        sc.src = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';
        sc.async = true;
        sc.onload = () => (w.ExcelJS ? ok(w.ExcelJS) : ko(new Error('ExcelJS absent')));
        sc.onerror = () => ko(new Error('ExcelJS non chargé'));
        (doc.head || doc.documentElement).appendChild(sc);
      }).catch(e => { __excelJs = null; throw e; });
      return __excelJs;
    }
    const nomFichier = s => String(s || 'export').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
    async function exporterExcel(titre, cols, lignes) {
      const ExcelJS = await chargerExcelJs();
      const C = cols.filter(c => c.k);
      const wb = new ExcelJS.Workbook(); wb.creator = 'One Data'; wb.created = new Date();
      const ws = wb.addWorksheet(String(titre || 'Détail').replace(/[\\/?*[\]:]/g, ' ').slice(0, 31));
      ws.columns = C.map(c => ({ header: c.t, key: c.k }));
      const bleu = 'FF2A5EA9', hr = ws.getRow(1); hr.height = 22;
      hr.eachCell({ includeEmpty: true }, c => {
        c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bleu } };
        c.alignment = { vertical: 'middle', horizontal: 'center' };
      });
      ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: C.length || 1 } };
      const larg = C.map(c => Math.max(10, c.t.length + 4));
      lignes.forEach(l => {
        const o = {};
        C.forEach((c, i) => {
          let v = l[c.k];
          if (v == null || v === '') v = null;
          else if (c.ty === 'date' || c.ty === 'dt') { const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec(String(v));
            v = m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0))) : String(v); }
          else if (c.ty === 'eur' || c.ty === 'nb') v = Number(v);
          else if (c.ty === 'bool') v = v === true ? 'oui' : v === false ? 'non' : String(v);
          else v = String(v);
          o[c.k] = v;
          const t = v instanceof Date ? 16 : String(v == null ? '' : v).length;
          if (t + 2 > larg[i]) larg[i] = Math.min(t + 2, 60);
        });
        ws.addRow(o);
      });
      C.forEach((c, i) => { const col = ws.getColumn(i + 1); col.width = larg[i];
        if (c.ty === 'date') col.numFmt = 'dd/mm/yyyy'; else if (c.ty === 'dt') col.numFmt = 'dd/mm/yyyy hh:mm';
        else if (c.ty === 'eur') col.numFmt = '#,##0 "€"'; else if (c.ty === 'nb') col.numFmt = '#,##0'; });
      ws.views = [{ state: 'frozen', ySplit: 1 }];
      const buf = await wb.xlsx.writeBuffer();
      const w = doc.defaultView || window;
      const url = w.URL.createObjectURL(new w.Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      const a = doc.createElement('a'); a.href = url;
      a.download = nomFichier(titre) + '_' + state.annee + '-' + String(state.mois).padStart(2, '0') + '.xlsx';
      doc.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => w.URL.revokeObjectURL(url), 30000);
    }
    // Synthèse (tableau HTML du volet) → Excel, colonne par colonne, texte lu à l'écran.
    function lignesDuTableau(table) {
      const th = Array.from(table.querySelectorAll('thead th')).map((x, i) => ({ t: x.textContent.trim() || ('Col. ' + (i + 1)), k: 'c' + i, ty: 'txt' }));
      const L = Array.from(table.querySelectorAll('tbody tr')).map(tr => {
        const o = {}; Array.from(tr.children).forEach((td, i) => {
          const s = td.textContent.replace(/[\u202f\u00a0 ]/g, '').trim();
          o['c' + i] = s === '—' ? null : (/^[+−-]?\d+([.,]\d+)?$/.test(s) ? Number(s.replace('−', '-').replace(',', '.')) : td.textContent.trim());
        }); return o; });
      th.forEach((c, i) => { if (L.every(l => l[c.k] == null || typeof l[c.k] === 'number')) c.ty = 'nb'; });
      return { cols: th, lignes: L };
    }
    async function actionExport(btn) {
      const t = kpi(state.ouvert); if (!t) return;
      btn.disabled = true; const lib = btn.innerHTML; btn.textContent = 'Préparation…';
      try {
        if (state.vueDet === 'det' && t.det && DET_OUVERT && DET_OUVERT.id === t.id) {
          await exporterExcel(t.lab, DET_OUVERT.cols, DET_OUVERT.lignes);
        } else {
          const tb = getRoot().querySelector('#dash-tiroir [data-role="corps"] table.dmini');
          if (tb) { const x = lignesDuTableau(tb); await exporterExcel(t.lab + ' synthese', x.cols, x.lignes); }
        }
      } catch (e) { console.warn('[dashboard] export Excel', e); }
      btn.disabled = false; btn.innerHTML = lib;
    }

    // --- petites visualisations des tuiles ---------------------------------------
    // r : anneau fait / objectif (orange si en retard sur le rythme attendu) ;
    // p : jauge en % ; s : douze mois en petites barres.
    function vizHtml(v) {
      if (!v) return '';
      if (v.r) {
        const f = num(v.r[0]), o = num(v.r[1]), pr = v.r[2] == null ? 1 : v.r[2];
        if (!(o > 0)) return '';
        const C = 2 * Math.PI * 12, t = Math.min(1, f / o), ret = f < o * pr - 1e-9;
        return '<svg class="kring' + (ret ? ' ret' : '') + '" viewBox="0 0 30 30" aria-hidden="true"><circle class="f" cx="15" cy="15" r="12"/>'
          + '<circle class="a" cx="15" cy="15" r="12" stroke-dasharray="' + (C * t).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 15 15)"/></svg>';
      }
      if (v.p != null) return '<div class="kjauge" aria-hidden="true"><i style="width:' + Math.max(0, Math.min(100, num(v.p))) + '%"></i></div>';
      if (v.s && v.s.length > 1) {
        const m = Math.max.apply(null, v.s.map(num).concat([1]));
        return '<div class="kspark" aria-hidden="true">' + v.s.map(x => '<i style="height:' + Math.max(10, Math.round(100 * num(x) / m)) + '%"></i>').join('') + '</div>';
      }
      return '';
    }
    const serie = (A, f) => (A.serie || []).map(f);
    const pctSerie = (A, a, b) => serie(A, x => pct(x[a], x[b]) || 0);

    // --- fabriques de tableaux réutilisées --------------------------------------
    // v67 : totA (l'agrégat) ajoute une dernière ligne « Total » (l.tot), égale à la tuile.
    const ligneTotal = totA => totA ? [Object.assign({}, totA.prod, { tot: true, nom: 'Total' })] : [];
    function tabVendeurs(A, cols, tri, filtre, totA) {
      return tableau([COLS_V_BASE].concat(cols), A.vendeurs.filter(filtre || (() => true)).sort(tri).concat(ligneTotal(totA)));
    }
    function tabEntites(A, cols, tri, filtre, totA) {
      const n = niveauEntites();
      return tableau([{ t: n === 'site' ? 'Site' : 'Affaire', v: l => esc(l.nom) }].concat(cols),
        parEntite(A, n).filter(filtre || (() => true)).sort(tri).concat(ligneTotal(totA)));
    }
    function tabParNiveau(A, cols, tri, filtre, totA) { return parEntiteOuVendeur() ? tabEntites(A, cols, tri, filtre, totA) : tabVendeurs(A, cols, tri, filtre, totA); }

    // --- le catalogue -------------------------------------------------------------
    // Chaque indicateur : d (domaine), fam, lab, desc (une phrase pour le catalogue),
    // val, u (« / objectif »), sub, ton, viz, et le volet (titre, ctx, vue ou liste, trouve).
    // chef : réservé à l'encadrement.
    function kCommandes(d) {
      const U = DOMS[d].code;
      return { id: d + '_cdes', d, fam: 'Production', lab: 'Commandes ' + U, desc: 'Commandes ' + U + ' du mois contre l’objectif.',
        val: A => fmt(A.prod.cdes), u: A => A.prod.obj_cdes > 0 ? '/ ' + fmt(A.prod.obj_cdes) : '',
        sub: A => { const o = num(A.prod.obj_cdes), c = num(A.prod.cdes);
          return o > 0 ? (c >= o ? 'objectif ' + fmt(o) + ' atteint' : 'reste ' + fmt(o - c) + ' pour l’objectif de ' + fmt(o)) : 'pas d’objectif posé'; },
        ton: A => A.prod.obj_cdes > 0 && A.prod.cdes < A.prod.obj_cdes ? 'baisse' : 'hausse',
        viz: A => A.prod.obj_cdes > 0 ? { r: [A.prod.cdes, A.prod.obj_cdes, estMoisEnCours() ? prorataMois() : 1] } : { s: serie(A, x => x.cdes) },
        titre: estChef() ? 'Commandes ' + U + ' : qui décroche, et de combien' : 'Vos commandes ' + U + ' du mois',
        ctx: A => 'Commandes ' + U + ' gagnées sur le mois choisi, loueurs compris'
          + (estChef() ? ', classées par écart à l’objectif.' : '. L’objectif est le vôtre.'),
        vue: A => !estChef() ? serieHtml(A, 'cdes', 'Vos commandes ' + U)
          : tabParNiveau(A, [{ t: 'Cdes', v: l => fmt(l.cdes) }, { t: 'Obj.', v: l => l.obj_cdes ? fmt(l.obj_cdes) : null },
              { t: 'Écart', v: l => l.obj_cdes ? ecart(l.cdes, l.obj_cdes) : null }, { t: 'Financ.', v: l => pcts(pct(l.fi, l.hors_loueurs)) }],
            (a, b) => (num(a.obj_cdes) ? a.cdes - a.obj_cdes : 9999) - (num(b.obj_cdes) ? b.cdes - b.obj_cdes : 9999),
            l => num(l.cdes) + num(l.obj_cdes) > 0) + serieHtml(A, 'cdes', 'Commandes ' + U),
        trouve: A => {
          const o = num(A.prod.obj_cdes), c = num(A.prod.cdes);
          if (!o) return 'Aucun objectif ' + U + ' n’est posé sur ce périmètre ce mois-ci.';
          return c >= o ? 'Objectif ' + U + ' atteint : <b>' + fmt(c) + '</b> commandes pour ' + fmt(o) + '.'
            : 'Il manque <b>' + fmt(o - c) + '</b> commande' + (o - c > 1 ? 's' : '') + ' ' + U + ' pour atteindre l’objectif.';
        } };
    }
    function kRythme(d) {
      const U = DOMS[d].code;
      return { id: d + '_rythme', d, fam: 'Production', lab: 'Écart au rythme ' + U, desc: 'Commandes du mois moins celles attendues à date.',
        val: A => { const e = num(A.prod.cdes) - num(A.attenduSum); return (e > 0 ? '+' : e < 0 ? '−' : '') + fmt(Math.abs(e)); },
        sub: A => fmt(A.attenduSum) + ' attendues à date',
        ton: A => num(A.prod.cdes) < num(A.attenduSum) ? 'baisse' : 'hausse',
        viz: A => ({ s: serie(A, x => x.cdes) }),
        titre: 'Le rythme ' + U + ' du mois',
        ctx: A => 'Commandes ' + U + ' du mois moins celles attendues à date (objectif au prorata des jours ouvrés, lundi à samedi).',
        // v67 : tous ceux qui ont commandé ou ont un objectif, et une ligne de total
        // égale à la tuile (avant, les commandes sans objectif n'apparaissaient pas).
        vue: A => tabParNiveau(A, [{ t: 'Cdes', v: l => fmt(l.cdes) }, { t: 'Objectif', v: l => num(l.obj_cdes) ? fmt(l.obj_cdes) : null },
            { t: 'Attendues', v: l => l.tot ? fmt(A.attenduSum) : fmt(Math.round(num(l.obj_cdes) * prorataMois())) },
            { t: 'Écart', v: l => l.tot ? ecart(A.prod.cdes, A.attenduSum) : ecart(l.cdes, Math.round(num(l.obj_cdes) * prorataMois())) }],
          (a, b) => a.tot ? 1 : b.tot ? -1 : (num(a.cdes) - num(a.obj_cdes) * prorataMois()) - (num(b.cdes) - num(b.obj_cdes) * prorataMois()),
          l => l.tot || num(l.obj_cdes) > 0 || num(l.cdes) > 0, A),
        trouve: A => { const e = num(A.prod.cdes) - num(A.attenduSum);
          return e >= 0 ? 'Le périmètre est au rythme, avec <b>' + fmt(e) + '</b> commande' + (e > 1 ? 's' : '') + ' d’avance.'
            : 'Il faut <b>' + fmt(-e) + '</b> commande' + (e < -1 ? 's' : '') + ' ' + U + ' de plus pour revenir au rythme.'; } };
    }
    function kAppro(d) {
      const U = DOMS[d].code;
      return { id: d + '_appro', d, fam: 'Production', lab: 'À approuver ' + U, desc: 'Commandes BACS ' + U + ' qui attendent une approbation.',
        val: A => fmt(A.prod.appro_n), sub: A => fmtEur(A.prod.appro_m) + ' · créées depuis 30 j',
        ton: A => num(A.prod.appro_n) > 0 ? 'baisse' : null,
        titre: 'Les commandes ' + U + ' qui attendent une approbation',
        ctx: A => 'Commandes BACS ' + U + ' en attente d’approbation, créées depuis 30 jours, hors variantes d’une affaire déjà transmise.',
        vue: A => tabParNiveau(A, [{ t: 'À approuver', v: l => fmt(l.appro_n), cl: l => num(l.appro_n) > 0 ? 'mauvais' : '' },
            { t: 'Montant', v: l => fmtEur(l.appro_m) }], (a, b) => num(b.appro_n) - num(a.appro_n), l => num(l.appro_n) > 0),
        trouve: A => num(A.prod.appro_n) > 0 ? '<b>' + fmt(A.prod.appro_n) + '</b> commande' + (A.prod.appro_n > 1 ? 's' : '') + ' ' + U
          + ' (' + fmtEur(A.prod.appro_m) + ') attend' + (A.prod.appro_n > 1 ? 'ent' : '') + ' une signature : c’est la production la plus proche.'
          : 'Aucune commande ' + U + ' récente n’attend d’approbation.' };
    }
    function kLivrer(d) {
      const U = DOMS[d].code;
      return { id: d + '_livrer', d, fam: 'Livraisons', lab: U + ' à livrer', desc: 'Commandes ' + U + ' signées et transmises, voiture pas encore livrée.',
        val: A => fmt(A.prod.livr_attente), sub: A => fmt(A.prod.livr_semaine) + ' cette semaine · ' + fmtEur(A.prod.livr_montant),
        titre: 'Les commandes ' + U + ' à livrer',
        ctx: A => 'Commandes ' + U + ' signées et transmises, voiture pas encore livrée (hors commandes déjà facturées au DMS ou de plus de six mois).',
        vue: A => tabParNiveau(A, [{ t: 'À livrer', v: l => fmt(l.livr_attente) }, { t: 'Cette semaine', v: l => fmt(l.livr_semaine) },
            { t: 'Sous 30 j', v: l => fmt(l.livr_mois30) }, { t: 'En retard', v: l => fmt(l.livr_retard), cl: l => num(l.livr_retard) > 0 ? 'mauvais' : '' },
            { t: 'À clôturer', v: l => fmt(l.livr_a_cloturer) }], (a, b) => num(b.livr_attente) - num(a.livr_attente),
          l => num(l.livr_attente) + num(l.livr_a_cloturer) > 0) + (estChef() ? entonnoirHtml(A.stock) : ''),
        trouve: A => num(A.prod.livr_a_cloturer) > 0 ? '<b>' + fmt(A.prod.livr_a_cloturer) + '</b> dossiers ' + U
          + ' sont à clôturer dans BACS : déjà facturés au DMS, créés il y a plus de six mois ou en retard de plus de trois mois.'
          : '<b>' + fmt(A.prod.livr_attente) + '</b> commandes ' + U + ' à livrer, dont ' + fmt(A.prod.livr_semaine) + ' cette semaine.' };
    }
    function kRetard(d) {
      const U = DOMS[d].code;
      return { id: d + '_retard', d, fam: 'Livraisons', lab: 'Livraisons ' + U + ' en retard', desc: 'Livraisons ' + U + ' dont la date promise est passée.',
        val: A => fmt(A.prod.livr_retard), sub: A => fmt(A.prod.livr_semaine) + ' prévues cette semaine',
        ton: A => num(A.prod.livr_retard) > 0 ? 'baisse' : 'hausse',
        titre: 'Les livraisons ' + U + ' en retard',
        ctx: A => 'Commandes ' + U + ' à livrer dont la date limite est passée.',
        vue: A => tabParNiveau(A, [{ t: 'En retard', v: l => fmt(l.livr_retard), cl: l => num(l.livr_retard) > 0 ? 'mauvais' : '' },
            { t: 'Cette semaine', v: l => fmt(l.livr_semaine) }, { t: 'À livrer', v: l => fmt(l.livr_attente) }],
          (a, b) => num(b.livr_retard) - num(a.livr_retard), l => num(l.livr_retard) + num(l.livr_semaine) > 0),
        trouve: A => num(A.prod.livr_retard) > 0 ? '<b>' + fmt(A.prod.livr_retard) + '</b> clients ' + U
          + ' attendent une voiture promise à une date dépassée : à appeler avant qu’ils ne le fassent.' : 'Aucune livraison ' + U + ' en retard.' };
    }
    function kStock(d) {
      const U = DOMS[d].code, p = d === 'vn' ? 'vn_' : 'vo_';
      return { id: d + '_stock', d, fam: 'Stock', lab: 'Stock ' + U + ' > 90 j', chef: true, desc: (d === 'vn' ? 'Véhicules neufs' : 'VO') + ' en parc depuis plus de trois mois.',
        val: A => fmt(A.stock[p + '90']), sub: A => 'sur ' + fmt(A.stock[p + 'n']) + ' en parc · ' + fmtEur(A.stock[p + 'dormant']),
        ton: A => num(A.stock[p + '90']) > 0 ? 'baisse' : null,
        viz: A => ({ p: pct(A.stock[p + '90'], A.stock[p + 'n']) || 0 }),
        titre: 'Le stock ' + U + ' immobilisé',
        ctx: A => 'Par site : le parc ' + U + ', ce qui y est depuis plus de trois mois, et la valeur qui dort.' + (d === 'vo' ? ' L’âge du VO se compte depuis l’achat.' : ''),
        vue: A => tableau([{ t: 'Site', v: l => esc(l.nom) }, { t: 'En parc', v: l => fmt(l[p + 'n']) },
            { t: '> 90 j', v: l => fmt(l[p + '90']), cl: l => num(l[p + '90']) > 0 ? 'mauvais' : '' }, { t: '> 180 j', v: l => fmt(l[p + '180']) },
            { t: 'Dormant', v: l => fmtEur(l[p + 'dormant']) }], A.sites.filter(s => num(s[p + 'n']) > 0).sort((a, b) => num(b[p + 'dormant']) - num(a[p + 'dormant'])),
          'Âge moyen du parc ' + U + ' : ' + ((d === 'vn' ? A.vn_age : A.vo_age) == null ? '—' : (d === 'vn' ? A.vn_age : A.vo_age) + ' j') + '.'),
        trouve: A => num(A.stock[p + 'dormant']) > 0 ? '<b>' + fmtEur(A.stock[p + 'dormant']) + '</b> de ' + U
          + ' dorment depuis plus de trois mois : c’est là que se trouve la marge de manœuvre commerciale.' : 'Aucun ' + U + ' immobilisé depuis plus de trois mois.' };
    }
    function kTaux(d, cle, lab, num_, den, desc, fam, seuil) {
      const U = DOMS[d].code;
      return { id: d + '_' + cle, d, fam: fam || 'Leviers', lab: lab + ' ' + U, desc,
        val: A => { const t = pct(A.prod[num_], A.prod[den]); return t == null ? '—' : t + ' %'; },
        sub: A => fmt(A.prod[num_]) + ' sur ' + fmt(A.prod[den]) + (den === 'hors_loueurs' ? ' hors loueurs' : ' commandes'),
        ton: A => { const t = pct(A.prod[num_], A.prod[den]); return seuil && t != null && t < seuil ? 'baisse' : null; },
        viz: A => ({ p: pct(A.prod[num_], A.prod[den]) || 0 }),
        titre: lab + ' ' + U + (estChef() ? ', par ' + (parEntiteOuVendeur() ? 'entité' : 'vendeur') : ''),
        ctx: A => desc,
        vue: A => estChef() ? tabParNiveau(A, [{ t: den === 'hors_loueurs' ? 'Hors loueurs' : 'Cdes', v: l => fmt(l[den]) }, { t: lab, v: l => fmt(l[num_]) },
            { t: 'Taux', v: l => pcts(pct(l[num_], l[den])), cl: l => { const t = pct(l[num_], l[den]); return seuil && t != null && t < seuil ? 'mauvais' : ''; } }],
            (a, b) => (pct(a[num_], a[den]) || 0) - (pct(b[num_], b[den]) || 0), l => num(l[den]) > 0)
          : tableau([{ t: '', v: l => l.l }, { t: 'Taux', v: l => l.n }], serie(A, x => ({ l: MOIS_COURT[Number(String(x.mois).slice(5, 7)) - 1], n: pcts(pct(x[num_], x[den])) }))),
        trouve: A => { const t = pct(A.prod[num_], A.prod[den]); return t == null ? 'Pas encore de commande ' + U + ' ce mois-ci.' : lab + ' ' + U + ' : <b>' + t + ' %</b> ce mois-ci.'; } };
    }

    let CAT = null;
    function construireCatalogue() { return [
      kCommandes('vn'), kRythme('vn'), kAppro('vn'), kLivrer('vn'), kRetard('vn'), kStock('vn'),
      kTaux('vn', 'fi', 'Financement', 'fi', 'hors_loueurs', 'Part des commandes VN hors loueurs assorties d’un financement.', 'Leviers', 30),
      kTaux('vn', 'loa', 'Part LOA', 'loa', 'hors_loueurs', 'Part des commandes VN hors loueurs en location avec option d’achat.'),
      kTaux('vn', 'reprise', 'Reprises', 'reprise', 'cdes', 'Part des commandes VN avec une reprise.'),
      { id: 'vn_amc', d: 'vn', fam: 'Production', lab: 'AMC VN', chef: true, nouveau: true, desc: 'Livraisons officielles du constructeur contre l’objectif AMC.',
        val: () => { const x = extra('amc'); return x ? fmt(x.amc) : '…'; },
        u: () => { const x = extra('amc'); return x && x.obj > 0 ? '/ ' + fmt(x.obj) : ''; },
        sub: () => { const x = extra('amc'); return x ? (x.obj > 0 ? pcts(pct(x.amc, x.obj)) + ' de l’objectif AMC' : 'pas d’objectif AMC') : lecture('amc'); },
        ton: () => { const x = extra('amc'); return x && x.obj > 0 && x.amc < x.obj ? 'baisse' : null; },
        viz: () => { const x = extra('amc'); return x && x.obj > 0 ? { r: [x.amc, x.obj, estMoisEnCours() ? prorataMois() : 1] } : null; },
        titre: 'Les AMC du mois, par concession',
        ctx: () => 'Livraisons officielles publiées par le constructeur (AMC), contre l’objectif AMC de la concession. Elles se comptent à la concession, pas au site.',
        vue: () => { const x = extra('amc'); if (!x) return chargeVue('amc');
          return tableau([{ t: 'Concession', v: l => esc(l.libelle || '—') }, { t: 'AMC', v: l => fmt(l.amc) }, { t: 'Objectif', v: l => fmt(l.obj_amc) },
            { t: '%', v: l => pcts(pct(l.amc, l.obj_amc)) }], x.concessions || []); },
        trouve: () => { const x = extra('amc'); if (!x || !x.obj) return '';
          return x.amc >= x.obj ? 'Objectif AMC atteint.' : 'Il manque <b>' + fmt(x.obj - x.amc) + '</b> AMC pour l’objectif du mois.'; } },
      // v71 (ticket #84) : facturation VN des vendeurs hall et PME.
      { id: 'vn_fact', d: 'vn', fam: 'Production', lab: 'Facturation VN hors grands comptes', chef: true, nouveau: true,
        desc: 'VN facturés du mois (VD compris), sans les vendeurs grands comptes.',
        val: () => { const x = extra('factvn'); return x ? fmt(x.nb) : '…'; },
        sub: () => { const x = extra('factvn'); return x ? 'dont ' + fmt(x.loueurs) + ' à des loueurs · ' + fmt(x.gc) + ' grands comptes à part' : lecture('factvn'); },
        titre: 'La facturation VN hors grands comptes, par site et par vendeur',
        ctx: () => { const x = extra('factvn');
          return 'Factures VN du DMS sur le mois choisi, VD compris, avoirs exclus. Ne comptent pas : les factures des vendeurs grands comptes'
            + (x ? ' (' + fmt(x.gc) + ')' : '') + ' et les cessions entre sites du groupe' + (x ? ' (' + fmt(x.internes) + ')' : '') + '.'
            + (x && x.maj ? ' Dernière facture reçue du DMS : ' + jjmmaa(x.maj) + '.' : ''); },
        vue: () => { const x = extra('factvn'); if (!x) return chargeVue('factvn');
          const S = Object.values(x.sites).filter(l => l.nb + l.gc + l.internes > 0).sort((a, b) => b.nb - a.nb);
          return tableau([{ t: 'Site', v: l => l.tot ? 'Total' : esc(x.noms[l.id_site] || ('Site ' + l.id_site)) }, { t: 'Facturés', v: l => fmt(l.nb) },
              { t: 'Dont loueurs', v: l => fmt(l.loueurs) }, { t: 'Grands comptes (exclus)', v: l => fmt(l.gc) }],
              S.concat(S.length > 1 ? [{ tot: true, nb: x.nb, loueurs: x.loueurs, gc: x.gc }] : []))
            + tableau([{ t: 'Vendeur (DMS)', v: l => esc(l.vendeur) }, { t: 'Facturés', v: l => fmt(l.nb) }, { t: 'Dont loueurs', v: l => fmt(l.loueurs) }],
              Object.values(x.vendeurs).sort((a, b) => b.nb - a.nb)); },
        trouve: () => { const x = extra('factvn'); return x && x.nb ? '<b>' + fmt(x.nb) + '</b> VN facturés ce mois-ci par les vendeurs hors grands comptes.' : ''; } },

      kCommandes('vo'), kRythme('vo'), kAppro('vo'), kLivrer('vo'), kRetard('vo'), kStock('vo'),
      kTaux('vo', 'fi', 'Financement', 'fi', 'hors_loueurs', 'Part des commandes VO assorties d’un financement.', 'Leviers', 30),
      kTaux('vo', 'reprise', 'Reprises', 'reprise', 'cdes', 'Part des commandes VO avec une reprise.'),
      { id: 'vo_fact', d: 'vo', fam: 'Production', lab: 'Facturation VO', chef: true, nouveau: true, desc: 'VO facturés aux particuliers et pros contre l’objectif.',
        val: () => { const x = extra('fact'); return x ? fmt(x.nb) : '…'; },
        u: () => { const x = extra('fact'); return x && x.obj > 0 ? '/ ' + fmt(x.obj) : ''; },
        sub: () => { const x = extra('fact'); if (!x) return lecture('fact'); if (!(x.obj > 0)) return 'pas d’objectif saisi';
          const r = Math.ceil(x.obj) - x.nb; return pcts(pct(x.nb, x.obj)) + (r > 0 ? ' · reste ' + fmt(r) + ' pour 100 %' : ' · objectif atteint'); },
        ton: () => { const x = extra('fact'); return x && x.obj > 0 ? (x.nb >= x.obj ? 'hausse' : 'baisse') : null; },
        viz: () => { const x = extra('fact'); return x && x.obj > 0 ? { r: [x.nb, x.obj, estMoisEnCours() ? prorataMois() : 1] } : null; },
        titre: 'La facturation VO du mois, par site',
        ctx: () => 'VO facturés aux particuliers et aux professionnels (VoP) contre l’objectif du site (Objectifs › VO › Facturation par site). Même calcul que Reporting › Facturation VO.',
        vue: () => { const x = extra('fact'); if (!x) return chargeVue('fact');
          return tableau([{ t: 'Site', v: l => esc(x.noms[l.id_site] || ('Site ' + l.id_site)) }, { t: 'Facturés', v: l => fmt(l.nb) },
            { t: 'Objectif', v: l => l.obj ? fmt(l.obj) : null }, { t: '%', v: l => l.obj ? pcts(pct(l.nb, l.obj)) : null }],
            Object.values(x.sites).sort((a, b) => b.nb - a.nb)); },
        trouve: () => { const x = extra('fact'); if (!x || !(x.obj > 0)) return '';
          const r = Math.ceil(x.obj) - x.nb; return r > 0 ? 'Encore <b>' + fmt(r) + '</b> VO à facturer pour atteindre l’objectif du mois.' : 'Objectif de facturation VO atteint.'; } },
      { id: 'vo_labels', d: 'vo', fam: 'Production', lab: 'Labels VO', chef: true, nouveau: true, desc: 'VoP de moins de 15 ans et de moins de 250 000 km.',
        val: () => { const x = extra('labels'); return x ? fmt(x.labels) : '…'; },
        sub: () => { const x = extra('labels'); return x ? 'sur ' + fmt(x.vop) + ' VO vendus aux particuliers et pros' : lecture('labels'); },
        viz: () => { const x = extra('labels'); return x && num(x.vop) ? { p: pct(x.labels, x.vop) } : null; },
        titre: 'Les labels VO du mois',
        ctx: () => 'VO facturés aux particuliers et aux professionnels (VoP), de moins de 15 ans et de moins de 250 000 km à la date de la facture. Factures VO et fichier véhicules du DMS.',
        vue: () => { const x = extra('labels'); if (!x) return chargeVue('labels');
          return tableau([{ t: 'Site', v: l => esc(l.site || '—') }, { t: 'Labels', v: l => fmt(l.labels) }, { t: 'VoP', v: l => fmt(l.vop) }], x.sites || [])
            + tableau([{ t: 'Vendeur (DMS)', v: l => esc(l.vendeur || '—') }, { t: 'Labels', v: l => fmt(l.labels) }, { t: 'VoP', v: l => fmt(l.vop) }], x.vendeurs || [],
              num(x.inconnus) ? fmt(x.inconnus) + ' facture(s) sans âge ou kilométrage connu ne sont pas comptées.' : ''); },
        trouve: () => { const x = extra('labels'); if (!x || !num(x.vop)) return '';
          const n = num(x.vop) - num(x.labels) - num(x.inconnus);
          return n > 0 ? '<b>' + fmt(n) + '</b> VO vendus aux particuliers et pros ne sont pas des labels : plus de 15 ans ou plus de 250 000 km.'
            : 'Tous les VO vendus aux particuliers et pros ce mois-ci sont des labels.'; } },
      { id: 'vo_tis', d: 'vo', fam: 'Leviers', lab: 'TIS VO', chef: true, nouveau: true, desc: 'Part des VO facturés avec le contrat TIS de Toyota.',
        val: () => { const x = extra('fact'); return x ? (x.nb ? pct(x.tis, x.nb) + ' %' : '—') : '…'; },
        sub: () => { const x = extra('fact'); return x ? (x.cible_tis ? 'cible ' + x.cible_tis + ' % · ' : '') + fmt(x.tis) + ' sur ' + fmt(x.nb) : lecture('fact'); },
        ton: () => { const x = extra('fact'); return x && x.nb && x.cible_tis ? (pct(x.tis, x.nb) >= x.cible_tis ? 'hausse' : 'baisse') : null; },
        viz: () => { const x = extra('fact'); return x && x.nb ? { p: pct(x.tis, x.nb) } : null; },
        titre: 'Le TIS VO du mois, par site',
        ctx: () => 'Part des VO facturés aux particuliers et pros dont le VIN figure dans les justificatifs TIS de Toyota.',
        vue: () => { const x = extra('fact'); if (!x) return chargeVue('fact');
          return tableau([{ t: 'Site', v: l => esc(x.noms[l.id_site] || ('Site ' + l.id_site)) }, { t: 'Facturés', v: l => fmt(l.nb) }, { t: 'TIS', v: l => fmt(l.tis) },
            { t: '%', v: l => pcts(pct(l.tis, l.nb)) }], Object.values(x.sites).filter(l => l.nb > 0).sort((a, b) => (pct(a.tis, a.nb) || 0) - (pct(b.tis, b.nb) || 0))); },
        trouve: () => '' },
      { id: 'vo_photos', d: 'vo', fam: 'Stock', lab: 'VO sans photo', chef: true, nouveau: true, desc: 'VO en vente sans photo dans Planet VO, hors marchands.',
        val: () => { const x = extra('photos'); return x ? fmt(x.sans) : '…'; },
        sub: () => { const x = extra('photos'); return x ? fmt(x.retard) + ' en retard (plus de ' + x.seuil + ' jours) · ' + fmt(x.n) + ' en vente' : lecture('photos'); },
        ton: () => { const x = extra('photos'); return x && x.retard > 0 ? 'baisse' : null; },
        viz: () => { const x = extra('photos'); return x && x.n ? { p: pct(x.sans, x.n) } : null; },
        titre: 'Les VO en vente sans photo',
        ctx: () => 'Stock VO en vente dans Planet VO, hors VO destinés aux marchands ; un véhicule transféré ne compte qu’une fois. Le détail est dans Reporting › Photos VO.',
        vue: () => { const x = extra('photos'); if (!x) return chargeVue('photos');
          return tableau([{ t: 'Site', v: l => esc(x.noms[l.id_site] || ('Site ' + l.id_site)) }, { t: 'En vente', v: l => fmt(l.n) }, { t: 'Sans photo', v: l => fmt(l.sans) },
            { t: 'En retard', v: l => fmt(l.retard), cl: l => l.retard > 0 ? 'mauvais' : '' }], Object.values(x.sites).sort((a, b) => b.sans - a.sans)); },
        trouve: () => { const x = extra('photos'); return x && x.retard ? '<b>' + fmt(x.retard) + '</b> VO attendent leurs photos depuis plus de ' + x.seuil + ' jours : sans photo, l’annonce ne vend pas.' : ''; } },

      { id: 'tr_trait', d: 'tr', fam: 'Leads', lab: 'Taux de traitement', chef: true, nouveau: true, desc: 'Leads reçus du mois qui ont eu un premier contact.',
        val: () => { const x = extra('leads'); return x ? (num(x.recus) ? pct(x.contactes, x.recus) + ' %' : '—') : '…'; },
        sub: () => { const x = extra('leads'); return x ? fmt(x.contactes) + ' contactés sur ' + fmt(x.recus) + ' reçus' : lecture('leads'); },
        ton: () => { const x = extra('leads'), t = x && num(x.recus) ? pct(x.contactes, x.recus) : null; return t == null ? null : t >= 90 ? 'hausse' : t < 70 ? 'baisse' : null; },
        viz: () => { const x = extra('leads'); return x && num(x.recus) ? { p: pct(x.contactes, x.recus) } : null; },
        titre: 'Le traitement des leads du mois',
        ctx: () => 'Part des leads reçus sur le mois choisi qui ont eu un premier contact (appel ou message). Même calcul que Performances › Leads.',
        vue: () => { const x = extra('leads'); if (!x) return chargeVue('leads');
          return tableau([{ t: '', v: l => l.l }, { t: 'Nombre', v: l => l.n }], [
            { l: 'Reçus', n: fmt(x.recus) }, { l: 'Contactés', n: fmt(x.contactes) + ' · ' + pcts(pct(x.contactes, x.recus)) },
            { l: 'Contactés dans le délai', n: fmt(x.dans_delai) + ' · ' + pcts(pct(x.dans_delai, x.recus)) },
            { l: 'Encore sans contact', n: fmt(x.en_attente) }, { l: 'Délai médian du 1er contact', n: x.mediane != null ? fmt(x.mediane) + ' min' : null }]); },
        trouve: () => { const x = extra('leads'); return x && num(x.en_attente) ? '<b>' + fmt(x.en_attente) + '</b> leads du mois attendent encore un premier contact.' : ''; } },
      { id: 'tr_dans', d: 'tr', fam: 'Leads', lab: 'Contactés dans le délai', chef: true, nouveau: true, desc: 'Leads contactés dans le délai de leur source.',
        val: () => { const x = extra('leads'); return x ? (num(x.recus) ? pct(x.dans_delai, x.recus) + ' %' : '—') : '…'; },
        sub: () => { const x = extra('leads'); return x ? fmt(x.dans_delai) + ' sur ' + fmt(x.recus) + ' reçus' : lecture('leads'); },
        ton: () => { const x = extra('leads'), t = x && num(x.recus) ? pct(x.dans_delai, x.recus) : null; return t == null ? null : t >= 80 ? 'hausse' : t < 50 ? 'baisse' : null; },
        viz: () => { const x = extra('leads'); return x && num(x.recus) ? { p: pct(x.dans_delai, x.recus) } : null; },
        titre: 'Les leads contactés à temps',
        ctx: () => 'Part des leads reçus du mois contactés dans le délai de leur source. Un lead jamais contacté compte comme hors délai.',
        vue: () => { const x = extra('leads'); if (!x) return chargeVue('leads');
          return tableau([{ t: '', v: l => l.l }, { t: 'Nombre', v: l => l.n }], [{ l: 'Reçus', n: fmt(x.recus) },
            { l: 'Dans le délai', n: fmt(x.dans_delai) }, { l: 'Hors délai ou sans contact', n: fmt(num(x.recus) - num(x.dans_delai)) }]); },
        trouve: () => '' },
      { id: 'tr_delai', d: 'tr', fam: 'Leads', lab: 'Délai du 1er contact', chef: true, desc: 'Temps médian entre l’arrivée du lead et le premier contact.',
        val: () => { const x = extra('leads'); return x ? (x.mediane != null ? fmt(x.mediane) + ' min' : '—') : '…'; },
        sub: () => { const x = extra('leads'); return x ? 'médiane du mois · ' + fmt(x.contactes) + ' contactés' : lecture('leads'); },
        titre: 'En combien de temps on rappelle',
        ctx: A => 'Médiane du mois (Performances › Leads), et la distribution du délai sur les leads mesurés.',
        vue: () => { const A = AD('tr'); return tableau([{ t: 'Délai', v: l => l.lab }, { t: 'Leads', v: l => fmt(l.n) }, { t: 'Part', v: l => pcts(pct(l.n, A.stock.delai_n)) }],
            TRANCHES.map(t => ({ lab: t.lab, n: num(A.stock[t.k]) }))); },
        trouve: () => { const A = AD('tr'), p = pct(num(A.stock.d_24h) + num(A.stock.d_plus), A.stock.delai_n);
          return p == null ? '' : '<b>' + p + ' %</b> des leads sont rappelés au-delà de quatre heures.'; } },
      { id: 'tr_jamais', d: 'tr', fam: 'Leads', lab: 'Jamais contactés', desc: 'Leads attribués sans aucun premier contact.',
        val: A => fmt(A.prod.leads_jamais), sub: A => fmt(A.prod.leads_jamais_48h) + ' depuis plus de 48 h',
        ton: A => num(A.prod.leads_jamais) > 0 ? 'baisse' : 'hausse',
        titre: estChef() ? 'Les leads qui dorment, par vendeur' : 'Les leads que vous n’avez pas encore appelés',
        ctx: A => 'Leads attribués sans aucun premier contact. Au-delà de 48 heures, le client a déjà appelé ailleurs.',
        liste: famille() === 'vendeur' ? 'leads_jamais' : null,
        vue: famille() === 'vendeur' ? null : A => tabVendeurs(A, [{ t: 'Jamais appelés', v: l => fmt(l.leads_jamais) },
            { t: '> 48 h', v: l => fmt(l.leads_jamais_48h), cl: l => l.leads_jamais_48h > 0 ? 'mauvais' : '' },
            { t: 'Plus ancien', v: l => l.leads_plus_vieux_h ? (l.leads_plus_vieux_h < 48 ? l.leads_plus_vieux_h + ' h' : Math.round(l.leads_plus_vieux_h / 24) + ' j') : null }],
          (a, b) => num(b.leads_jamais) - num(a.leads_jamais), l => num(l.leads_jamais) > 0),
        trouve: A => num(A.prod.leads_jamais) === 0 ? 'Aucun lead en attente de premier appel.'
          : 'Appelez d’abord les plus anciens : un lead rappelé au-delà de 24 heures se perd deux fois plus souvent.' },
      { id: 'tr_relance', d: 'tr', fam: 'Affaires', lab: 'Affaires à relancer', desc: 'Affaires ouvertes depuis plus de sept jours sans commande.',
        val: A => fmt(num(A.prod.pipe_a_relancer) + num(A.prod.pipe_froides)), sub: A => fmt(A.prod.pipe_froides) + ' froides (plus de 30 j)',
        ton: A => num(A.prod.pipe_froides) > 0 ? 'baisse' : null,
        titre: estChef() ? 'Le portefeuille de chacun' : 'Vos affaires sorties de la fenêtre',
        ctx: A => 'Affaires ouvertes sans commande. Au-delà de sept jours elles sont à relancer, au-delà de trente elles sont froides.',
        liste: famille() === 'vendeur' ? 'relance' : null,
        vue: famille() === 'vendeur' ? null : A => tabVendeurs(A, [{ t: 'Ouvertes', v: l => fmt(l.pipe_affaires) }, { t: 'À relancer', v: l => fmt(l.pipe_a_relancer) },
            { t: 'Froides', v: l => fmt(l.pipe_froides), cl: l => l.pipe_froides > 0 ? 'mauvais' : '' }],
          (a, b) => num(b.pipe_froides) - num(a.pipe_froides), l => num(l.pipe_affaires) > 0),
        trouve: A => num(A.prod.pipe_froides) > 0 ? '<b>' + fmt(A.prod.pipe_froides) + '</b> affaires ont plus de trente jours : elles ne se rattrapent plus toutes seules.' : 'Le portefeuille est à jour.' },
      { id: 'tr_rdv', d: 'tr', fam: 'Agenda', lab: 'Rendez-vous à venir', desc: 'Rendez-vous programmés, et ceux tenus sur 30 jours.',
        val: A => fmt(A.prod.rdv_a_venir), sub: A => fmt(A.prod.rdv_tenus) + ' tenus sur 30 j',
        titre: estChef() ? 'Les rendez-vous de l’équipe' : 'Vos rendez-vous',
        ctx: A => 'Rendez-vous programmés, et ceux des trente derniers jours, soldés ou non.',
        vue: A => estChef() ? tabVendeurs(A, [{ t: 'À venir', v: l => fmt(l.rdv_a_venir) }, { t: 'Tenus 30 j', v: l => fmt(l.rdv_tenus) }, { t: 'Soldés', v: l => fmt(l.rdv_soldes) }],
            (a, b) => num(b.rdv_a_venir) - num(a.rdv_a_venir), l => num(l.rdv_a_venir) + num(l.rdv_tenus) > 0)
          : tableau([{ t: '', v: l => l.l }, { t: 'Nombre', v: l => fmt(l.n) }], [{ l: 'À venir', n: A.prod.rdv_a_venir }, { l: 'Tenus sur 30 jours', n: A.prod.rdv_tenus }, { l: 'Soldés', n: A.prod.rdv_soldes }]),
        trouve: A => num(A.prod.rdv_tenus) > 0 ? '<b>' + (pct(A.prod.rdv_soldes, A.prod.rdv_tenus) || 0) + ' %</b> des rendez-vous tenus sont soldés.' : 'Aucun rendez-vous tenu sur les trente derniers jours.' },
      // v68 : rendez-vous business (ni livraison, ni atelier, ni réunion) des cinq prochains jours ouvrés.
      { id: 'tr_rdvj', d: 'tr', fam: 'Agenda', lab: 'RDV business (5 j)', nouveau: true,
        desc: 'Rendez-vous clients hors livraison des cinq prochains jours ouvrés (lundi à samedi).',
        val: A => { const x = extra('rdvj'); return x ? fmt(filtrerDetail(DET.tr_rdvj, x.lignes, A).length) : '…'; },
        sub: A => { const x = extra('rdvj'); if (!x) return lecture('rdvj');
          const L = filtrerDetail(DET.tr_rdvj, x.lignes, A), d = new Date(),
                auj = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
          if (!L.length) return 'aucun d’ici cinq jours ouvrés';
          const nj = L.filter(l => String(l.debut).slice(0, 10) === auj).length;
          return fmt(nj) + ' aujourd’hui · prochain ' + (String(L[0].debut).slice(0, 10) === auj ? 'à ' : 'le ' + jjmmaa(L[0].debut).slice(0, 5) + ' à ') + hhmm(L[0].debut); },
        titre: estChef() ? 'Les rendez-vous business de l’équipe' : 'Vos rendez-vous business',
        ctx: () => 'Rendez-vous clients des cinq prochains jours ouvrés, du lundi au samedi, aujourd’hui compris : RDV physiques et téléphoniques, prospection, relances, expositions, visites. Livraisons, atelier, réunions et absences exclus, comme les rendez-vous annulés.',
        trouve: A => { const x = extra('rdvj'); if (!x) return ''; const L = filtrerDetail(DET.tr_rdvj, x.lignes, A), n = L.filter(l => !l.tel).length;
          return L.length ? 'Confirmer chaque rendez-vous la veille par un appel ou un SMS réduit fortement les rendez-vous manqués.'
            + (n ? ' <b>' + fmt(n) + '</b> client' + (n > 1 ? 's n’ont' : ' n’a') + ' pas de téléphone en fiche.' : '') : ''; } },
      { id: 'tr_attrib', d: 'tr', fam: 'Leads', lab: 'Non attribués', chef: true, desc: 'Leads qui attendent un vendeur.',
        val: A => fmt(A.stock.leads_non_attribues), sub: A => fmt(A.stock.leads_contactes) + ' en cours de traitement',
        ton: A => num(A.stock.leads_non_attribues) > 0 ? 'baisse' : 'hausse',
        titre: TUILES_MARKETING[4].titre, ctx: TUILES_MARKETING[4].ctx, vue: TUILES_MARKETING[4].vue, trouve: TUILES_MARKETING[4].trouve },
      { id: 'tr_recus', d: 'tr', fam: 'Leads', lab: 'Leads reçus (30 j)', chef: true, desc: 'Leads reçus sur trente jours, par source.',
        val: A => fmt(A.stock.leads_recus_30j), sub: A => fmt(A.stock.leads_total) + ' depuis janvier',
        titre: TUILES_MARKETING[0].titre, ctx: TUILES_MARKETING[0].ctx, vue: TUILES_MARKETING[0].vue, trouve: TUILES_MARKETING[0].trouve },
      { id: 'tr_perte', d: 'tr', fam: 'Leads', lab: 'Taux de perte', chef: true, desc: 'Part des leads perdus, par source.',
        val: A => pcts(pct(A.stock.leads_perdus, A.stock.leads_total)), sub: A => fmt(A.stock.leads_perdus) + ' perdus sur ' + fmt(A.stock.leads_total),
        ton: A => { const p = pct(A.stock.leads_perdus, A.stock.leads_total); return p != null && p >= 25 ? 'baisse' : null; },
        viz: A => ({ p: pct(A.stock.leads_perdus, A.stock.leads_total) || 0 }),
        titre: TUILES_MARKETING[3].titre, ctx: TUILES_MARKETING[3].ctx, vue: TUILES_MARKETING[3].vue, trouve: TUILES_MARKETING[3].trouve }
    ]; }
    // Les lignes par défaut de chaque rôle (sans choix enregistré).
    // v67 : un départ court et identique pour tous ; chacun complète par le catalogue.
    // Les labels VO sont réservés à l'encadrement : le vendeur part de ses commandes VO.
    const DEFAUTS = {
      vendeur:   { vn: ['vn_cdes', 'vn_appro'], vo: ['vo_cdes', 'vo_appro'], tr: ['tr_jamais', 'tr_rdvj'] },
      chef:      { vn: ['vn_cdes', 'vn_appro'], vo: ['vo_labels', 'vo_appro'], tr: ['tr_jamais', 'tr_rdvj'] },
      direction: { vn: ['vn_cdes', 'vn_appro'], vo: ['vo_labels', 'vo_appro'], tr: ['tr_jamais', 'tr_rdvj'] },
      marketing: { vn: ['vn_cdes', 'vn_appro'], vo: ['vo_labels', 'vo_appro'], tr: ['tr_jamais', 'tr_rdvj'] }
    };
    function catalogue() {
      if (!CAT) { CAT = construireCatalogue(); CAT.forEach(k => { if (DET[k.id]) k.det = DET[k.id]; }); }
      return CAT.filter(k => !k.chef || estChef());
    }
    function kpi(id) { return catalogue().find(k => k.id === id) || null; }
    function lignesDefaut() { const D = DEFAUTS[famille()] || DEFAUTS.chef, c = catalogue();
      const r = {}; Object.keys(DOMS).forEach(d => { r[d] = (D[d] || []).filter(id => c.some(k => k.id === id)); }); return r; }
    function lignesDe(liste) {
      const r = { vn: [], vo: [], tr: [] };
      (liste || []).forEach(id => { const k = kpi(id); if (k && r[k.d].length < MAXL && r[k.d].indexOf(id) < 0) r[k.d].push(id); });
      return r;
    }
    function lignesActives() {
      if (state.kpi.edit) return state.kpi.edit;
      const c = state.kpi.choix;
      if (Array.isArray(c) && c.length) { const r = lignesDe(c); if (r.vn.length + r.vo.length + r.tr.length) return r; }
      return lignesDefaut();
    }
    const aplatir = L => [].concat(L.vn, L.vo, L.tr);
    const memeListe = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

    // --- rendu d'une tuile et des trois lignes -----------------------------------
    function tuileHtml(k, i, n) {
      const A = AD(k.d), ed = !!state.kpi.edit;
      const val = k.val(A), u = k.u ? k.u(A) : '', ton = k.ton ? k.ton(A) : null;
      const v = k.viz ? k.viz(A) : null, anneau = !!(v && v.r);
      const vz = vizHtml(v);
      return '<div class="ktuile' + (ed ? '' : ' dtuile') + '" data-id="' + esc(k.id) + '" data-d="' + k.d + '"'
        + (ed ? ' draggable="true"' : ' role="button" tabindex="0" aria-expanded="' + (state.ouvert === k.id) + '"') + '>'
        + '<span class="lab">' + esc(k.lab) + '</span>'
        + '<span class="val">' + (anneau ? vz : '') + val + (u ? ' <small>' + esc(u) + '</small>' : '') + '</span>'
        + (k.sub ? '<span class="c ' + (ton || 'plat') + '">' + k.sub(A) + '</span>' : '')
        + (!anneau && vz ? '<span class="kviz">' + vz + '</span>' : '')
        + (ed ? '<button type="button" class="kx" data-kpi="retirer" data-id="' + esc(k.id) + '" aria-label="Retirer ' + esc(k.lab) + '">×</button>'
            + '<span class="kdep"><button type="button" data-kpi="gauche" data-id="' + esc(k.id) + '"' + (i === 0 ? ' disabled' : '') + ' aria-label="Déplacer à gauche">‹</button>'
            + '<button type="button" data-kpi="droite" data-id="' + esc(k.id) + '"' + (i === n - 1 ? ' disabled' : '') + ' aria-label="Déplacer à droite">›</button></span>'
          : '<span class="pl" aria-hidden="true">' + (state.ouvert === k.id ? '−' : '+') + '</span>')
        + '</div>';
    }
    function grilleTuiles() {
      const L = lignesActives(), ed = !!state.kpi.edit;
      let h = '<section class="klignes" aria-label="Indicateurs de tête">';
      Object.keys(DOMS).forEach(d => {
        const ids = L[d];
        if (!ed && !ids.length) return;
        h += '<div class="kligne' + (ed ? ' edit' : '') + (ed && state.kpi.dom === d ? ' active' : '') + '" data-d="' + d + '">'
          + '<button type="button" class="kltete"' + (ed ? ' data-kpi="domaine" data-d="' + d + '"' : ' tabindex="-1"') + '>'
          + '<span class="code">' + DOMS[d].code + '</span><span class="nom">' + DOMS[d].nom + '</span>'
          + (ed ? '<span class="cpt">' + ids.length + ' / ' + MAXL + '</span>' : '') + '</button>'
          + '<div class="ktuiles" data-zone="' + d + '">'
          + ids.map((id, i) => tuileHtml(kpi(id), i, ids.length)).join('')
          + (ed ? Array.from({ length: MAXL - ids.length }, () => '<button type="button" class="kvide" data-kpi="domaine" data-d="' + d + '"><span><b>+</b>Ajouter</span></button>').join('') : '')
          + '</div></div>';
      });
      return h + '</section>' + (ed ? catalogueHtml() : '') + '<div id="dash-tiroir"></div>';
    }
    function catalogueHtml() {
      const K = state.kpi, d = K.dom, L = K.edit[d], plein = L.length >= MAXL;
      const tous = catalogue().filter(k => k.d === d);
      const fams = tous.map(k => k.fam).filter((f, i, a) => a.indexOf(f) === i);
      if (K.fam && fams.indexOf(K.fam) < 0) K.fam = '';
      const q = (K.q || '').trim().toLowerCase();
      const vus = tous.filter(k => (!K.fam || k.fam === K.fam) && (!q || (k.lab + ' ' + k.desc + ' ' + k.fam).toLowerCase().indexOf(q) >= 0));
      return '<section class="kcat" data-d="' + d + '" aria-label="Catalogue des indicateurs">'
        + '<div class="kcat-t"><div><h2>Catalogue</h2><p>Touchez un indicateur pour l’ajouter à la ligne, ou glissez-le à sa place. Six par ligne au plus.</p></div>'
        + '<div class="kong" role="tablist" aria-label="Domaines">' + Object.keys(DOMS).map(x =>
            '<button type="button" role="tab" data-kpi="domaine" data-d="' + x + '" aria-selected="' + (x === d) + '"><span class="pt"></span>'
            + DOMS[x].code + ' <span class="n">' + K.edit[x].length + '</span></button>').join('') + '</div></div>'
        + '<div class="koutils"><input id="kq" type="search" placeholder="Chercher un indicateur" aria-label="Chercher un indicateur" value="' + esc(K.q || '') + '">'
        + '<div class="kfam" role="group" aria-label="Familles">' + [''].concat(fams).map(f =>
            '<button type="button" data-kpi="famille" data-f="' + esc(f) + '" aria-pressed="' + ((K.fam || '') === f) + '">' + esc(f || 'Toutes') + '</button>').join('') + '</div></div>'
        + '<p class="kinfo">' + (plein ? 'La ligne ' + DOMS[d].code + ' est complète : retirez un indicateur pour en ajouter un autre.'
            : 'Ligne ' + DOMS[d].code + ' : ' + L.length + ' indicateur' + (L.length > 1 ? 's' : '') + ' sur ' + MAXL + '. Ajoutez, enlevez ou glissez pour ranger.') + '</p>'
        + '<div class="kgrille">' + (vus.length ? vus.map(k => {
            const pris = L.indexOf(k.id) >= 0, A = AD(d), v = k.viz ? k.viz(A) : null, u = k.u ? k.u(A) : '';
            return '<button type="button" class="kfiche' + (pris ? ' pris' : '') + (plein && !pris ? ' plein' : '') + '" data-kpi="basculer" data-id="' + esc(k.id) + '"'
              + ' draggable="' + !pris + '" aria-pressed="' + pris + '" aria-label="' + esc((pris ? 'Enlever ' : 'Ajouter ') + k.lab) + '">'
              + (k.nouveau ? '<span class="knouv">nouveau</span>' : '')
              + '<span class="kap"><span class="v">' + k.val(A) + (u ? '<small> ' + esc(u) + '</small>' : '') + '</span><span class="kviz">' + vizHtml(v) + '</span></span>'
              + '<h3>' + esc(k.lab) + '</h3><p>' + esc(k.desc) + '</p>'
              + '<span class="kpied"><span class="kf">' + esc(k.fam) + '</span><span class="ketat">' + (pris ? '<i aria-hidden="true">×</i>Enlever' : '+ Ajouter') + '</span></span></button>';
          }).join('') : '<p class="kaucun">Aucun indicateur ne correspond.</p>') + '</div></section>';
    }
    function piedEdition() {
      const K = state.kpi;
      if (!K.edit) return '';
      return '<div class="kpied-ed"><div class="kres">' + Object.keys(DOMS).map(d => '<span><i data-d="' + d + '"></i>' + DOMS[d].code + ' ' + K.edit[d].length + '</span>').join('') + '</div>'
        + (K.msg ? '<span class="kmsg">' + esc(K.msg) + '</span>' : '') + '<span class="esp"></span>'
        + '<button type="button" class="klien" data-kpi="defaut">Revenir aux indicateurs de mon rôle</button>'
        + '<button type="button" class="kb2" data-kpi="annuler">Annuler</button>'
        + '<button type="button" class="kb1" data-kpi="enregistrer"' + (K.enCours ? ' disabled' : '') + '>' + (K.enCours ? 'Enregistrement…' : 'Enregistrer') + '</button></div>';
    }
    function toastKpi(t) {
      const r = getRoot(); let el = r.querySelector('.ktoast');
      if (!el) { el = doc.createElement('div'); el.className = 'ktoast'; el.setAttribute('role', 'status'); r.appendChild(el); }
      el.textContent = t; el.hidden = false;
      clearTimeout(toastKpi.t); toastKpi.t = setTimeout(() => { el.hidden = true; }, 2800);
    }

    // --- édition -------------------------------------------------------------------
    async function enregistrerKpi(L) {
      const K = state.kpi, liste = L ? aplatir(L) : null;
      const ids = liste && !memeListe(liste, aplatir(lignesDefaut())) ? liste : null;
      K.enCours = true; K.msg = null; rendre();
      try {
        const r = await rpcPost('dash_kpi_enregistrer', { p_tuiles: ids });
        K.choix = Array.isArray(r) && r.length ? r : null;
        K.edit = null;
        if (state.ouvert && aplatir(lignesActives()).indexOf(state.ouvert) < 0) state.ouvert = null;
        K.enCours = false; rendre();
        toastKpi(ids ? 'Vos indicateurs sont enregistrés.' : 'Vous retrouvez les indicateurs de votre rôle.');
        return;
      } catch (e) {
        K.msg = 'Le choix n’a pas pu être enregistré. Réessayez dans un instant.';
      }
      K.enCours = false; rendre();
    }
    function placer(id, d, avantId) {
      const L = state.kpi.edit[d], i = L.indexOf(id);
      if (i >= 0) L.splice(i, 1);
      else if (L.length >= MAXL) { toastKpi('La ligne ' + DOMS[d].code + ' est complète.'); return false; }
      const j = avantId ? L.indexOf(avantId) : -1;
      if (j >= 0) L.splice(j, 0, id); else L.push(id);
      return true;
    }
    function actionKpi(a, b) {
      const K = state.kpi, id = b.getAttribute('data-id');
      if (a === 'ouvrir') {
        if (K.edit) { enregistrerKpi(K.edit); return; }
        const L = lignesActives(); K.edit = { vn: L.vn.slice(), vo: L.vo.slice(), tr: L.tr.slice() };
        K.dom = K.dom || 'vn'; K.fam = ''; K.q = ''; K.msg = null; state.ouvert = null; rendre(); return;
      }
      if (!K.edit) return;
      if (a === 'annuler') { if (!K.enCours) { K.edit = null; K.msg = null; rendre(); } return; }
      if (a === 'enregistrer') { if (!K.enCours) enregistrerKpi(K.edit); return; }
      if (a === 'defaut') { K.edit = lignesDefaut(); rendre(); toastKpi('Indicateurs de votre rôle rétablis : enregistrez pour confirmer.'); return; }
      if (a === 'domaine') {
        K.dom = b.getAttribute('data-d'); K.fam = ''; rendre();
        if (b.classList.contains('kvide') || b.classList.contains('kltete')) {
          const c = getRoot().querySelector('.kcat'); try { if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { }
        }
        return;
      }
      if (a === 'famille') { K.fam = b.getAttribute('data-f') || ''; rendre(); return; }
      const k = kpi(id); if (!k) return;
      const L = K.edit[k.d], i = L.indexOf(id);
      if (a === 'basculer') { if (i >= 0) L.splice(i, 1); else placer(id, k.d); }
      else if (a === 'retirer' && i >= 0) { L.splice(i, 1); K.dom = k.d; }
      else if (a === 'gauche' && i > 0) { L.splice(i, 1); L.splice(i - 1, 0, id); }
      else if (a === 'droite' && i >= 0 && i < L.length - 1) { L.splice(i, 1); L.splice(i + 1, 0, id); }
      rendre();
    }
    // Glisser-déposer : une tuile se range dans sa ligne ; une fiche du catalogue se dépose
    // dans la ligne de son domaine.
    let GLISSE = null;
    getRoot().addEventListener('dragstart', e => {
      const t = e.target.closest && e.target.closest('.ktuile[draggable="true"], .kfiche[draggable="true"]');
      if (!t || !state.kpi.edit) return;
      const k = kpi(t.getAttribute('data-id')); if (!k) return;
      GLISSE = k; t.classList.add('ksaisie');
      try { e.dataTransfer.setData('text/plain', k.id); e.dataTransfer.effectAllowed = 'move'; } catch (x) { }
    });
    getRoot().addEventListener('dragend', () => { GLISSE = null; getRoot().querySelectorAll('.ksaisie,.kcible').forEach(x => x.classList.remove('ksaisie', 'kcible')); });
    getRoot().addEventListener('dragover', e => {
      if (!GLISSE) return;
      const z = e.target.closest && e.target.closest('.ktuiles'); if (!z || z.getAttribute('data-zone') !== GLISSE.d) return;
      e.preventDefault();
      getRoot().querySelectorAll('.kcible').forEach(x => x.classList.remove('kcible'));
      const t = e.target.closest('.ktuile'); if (t && t.getAttribute('data-id') !== GLISSE.id) t.classList.add('kcible');
    });
    getRoot().addEventListener('drop', e => {
      if (!GLISSE) return;
      const z = e.target.closest && e.target.closest('.ktuiles'); if (!z || z.getAttribute('data-zone') !== GLISSE.d) return;
      e.preventDefault();
      const t = e.target.closest('.ktuile');
      placer(GLISSE.id, GLISSE.d, t ? t.getAttribute('data-id') : null);
      state.kpi.dom = GLISSE.d; GLISSE = null; rendre();
    });
    getRoot().addEventListener('input', e => {
      if (e.target && e.target.id === 'kq' && state.kpi.edit) {
        state.kpi.q = e.target.value;
        const pos = e.target.selectionStart; rendre();
        const n = getRoot().querySelector('#kq'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { } }
      }
    });
    getRoot().addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('dtuile') && e.target.getAttribute('data-id')) {
        e.preventDefault(); basculer(e.target.getAttribute('data-id'));
      }
    });

    // =========================================================================
    //  LE BANDEAU — une question par fonction, et le pouls qui va avec
    // =========================================================================
    function bandeau(A) {
      const f = famille(), p = A.prod, s = A.stock;
      if (f === 'direction') return heroDirection(A);
      let q, txt, pouls;
      if (f === 'vendeur') {
        q = 'Qui appeler aujourd’hui';
        const n = num(p.leads_jamais) + num(p.pipe_a_relancer);
        txt = n > 0
          ? 'Vous avez <b>' + fmt(n) + '</b> contact' + (n > 1 ? 's' : '') + ' à passer : '
            + fmt(p.leads_jamais) + ' lead' + (p.leads_jamais > 1 ? 's' : '') + ' jamais appelé'
            + (p.leads_jamais > 1 ? 's' : '') + ' et ' + fmt(p.pipe_a_relancer) + ' affaire'
            + (p.pipe_a_relancer > 1 ? 's' : '') + ' à relancer.'
          : 'Rien en attente : vos leads sont appelés et votre portefeuille est à jour.';
        pouls = [['Commandes', fmt(p.cdes)], ['À appeler', fmt(p.leads_jamais)],
                 ['À relancer', fmt(p.pipe_a_relancer)], ['Livr. en retard', fmt(p.livr_retard)]];
      } else if (f === 'chef') {
        q = 'Qui décroche, et sur quoi';
        const r = classement(A, v => num(v.obj_cdes) ? num(v.cdes) - num(v.obj_cdes) : 9999, 'asc')
          .filter(v => num(v.obj_cdes) > 0 && num(v.cdes) < num(v.obj_cdes));
        // Sans objectif saisi, « toute l'équipe tient son objectif » serait faux
        // (recette Team Colin 08/10/2026 : objectifs d'octobre à 0).
        txt = !num(p.obj_cdes)
          ? '<b>' + fmt(p.cdes) + '</b> commandes ce mois-ci. Les objectifs du mois ne sont pas encore saisis : impossible de dire qui décroche.'
          : r.length
          ? 'L’équipe est à <b>' + fmt(p.cdes) + '</b> commandes pour ' + fmt(p.obj_cdes)
            + '. L\u2019\u00e9cart le plus important est celui de <b>' + esc(r[0].nom) + '</b>.'
          : '<b>' + fmt(p.cdes) + '</b> commandes ce mois-ci : toute l’équipe tient son objectif.';
        pouls = [['Commandes', fmt(p.cdes)], ['Objectif', fmt(p.obj_cdes)],
                 ['Leads en attente', fmt(p.leads_jamais)], ['Stock > 90 j', fmt(A.stock_90)]];
      } else if (f === 'marketing') {
        q = 'Ce qui entre, ce qui se perd';
        const pp = pct(s.leads_perdus, s.leads_total);
        txt = '<b>' + fmt(s.leads_recus_30j) + '</b> leads reçus sur trente jours. '
          + (pp != null ? 'Le périmètre en perd <b>' + pp + ' %</b>, ' : '')
          + fmt(s.leads_jamais) + ' n’ont jamais été appelés.';
        pouls = [['Reçus 30 j', fmt(s.leads_recus_30j)], ['Jamais appelés', fmt(s.leads_jamais)],
                 ['Non attribués', fmt(s.leads_non_attribues)],
                 ['Perte', pct(s.leads_perdus, s.leads_total) == null ? '—' : (pct(s.leads_perdus, s.leads_total) + ' %')]];
      } else {
        q = 'Quelle entité décroche';
        const r = parEntite(A, 'affaire').filter(x => num(x.obj_cdes) > 0 && x.cdes < x.obj_cdes)
          .sort((a, b) => (a.cdes - a.obj_cdes) - (b.cdes - b.obj_cdes));
        txt = (num(p.obj_cdes)
            ? '<b>' + fmt(p.cdes) + '</b> commandes pour ' + fmt(p.obj_cdes) + ' attendues, '
            : '<b>' + fmt(p.cdes) + '</b> commandes (objectifs du mois non saisis), ')
          + '<b>' + fmtEur(A.engage) + '</b> engagés et non soldés'
          + (r.length ? ', et <b>' + esc(r[0].nom) + '</b> porte le plus gros retard.' : '.');
        pouls = [['Commandes', fmt(p.cdes)], ['Objectif', fmt(p.obj_cdes)],
                 ['Engagé', fmtEur(A.engage)], ['Stock dormant', fmtEur(A.stock_dormant)]];
      }
      return '<section class="dband"><div class="d"><div class="q">' + q + '</div>'
        + '<p>' + txt + '</p></div><div class="dpouls">'
        + pouls.map(x => '<div><div class="n">' + x[1] + '</div><div class="l">' + x[0] + '</div></div>').join('')
        + '</div></section>';
    }

    // =========================================================================
    //  LE RENDU
    //
    //  Le cadre est posé d'abord, vide, pour que la page ne reste jamais
    //  blanche en attendant la base ; il se remplit ensuite.
    // =========================================================================
    function dateLongue() {
      const j = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
      const d = new Date();
      return j[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS_LONG[d.getMonth()]
        + ' · ' + MOIS_LONG[state.mois - 1] + (estMoisEnCours() ? ' en cours' : ' ' + state.annee);
    }
    function selecteurMois() {
      const d = new Date();
      const choix = [];
      let a = d.getFullYear(), m = d.getMonth() + 1;
      for (let i = 0; i < 3; i++) {
        choix.push({ a: a, m: m, lab: MOIS_LONG[m - 1] });
        if (m > 1) { m -= 1; } else { m = 12; a -= 1; }
      }
      return '<div class="dmois" role="group" aria-label="Mois">'
        + choix.map(c => '<button type="button" data-a="' + c.a + '" data-m="' + c.m + '"'
            + ' aria-pressed="' + (c.a === state.annee && c.m === state.mois) + '">'
            + esc(c.lab) + '</button>').join('')
        + '</div>';
    }

    // v60 : VN / VO / Tout, pour le chef et la direction.
    function selecteurUnivers() {
      const f = state.j ? famille() : null;
      if (f !== 'chef' && f !== 'direction') return '';
      return '<div class="dmois duniv" role="group" aria-label="Univers">'
        + [['tout', 'VN + VO'], ['VN', 'VN'], ['VO', 'VO']].map(u =>
            '<button type="button" data-univ="' + u[0] + '" aria-pressed="' + (state.vnvo === u[0]) + '">'
            + u[1] + '</button>').join('')
        + '</div>';
    }

    function enTete(titre, roleLab) {
      return '<div class="drail"><h1>' + esc(titre) + '</h1>'
        + '<span class="dt">' + esc(dateLongue()) + '</span>'
        + (roleLab ? '<span class="drole">' + esc(roleLab) + '</span>' : '')
        + boutonPerimetre()
        + selecteurMois()
        + (state.j && !state.erreur ? '<button type="button" class="kperso" data-kpi="ouvrir" aria-pressed="' + !!state.kpi.edit + '">'
            + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>'
            + (state.kpi.edit ? 'Terminer' : 'Personnaliser mes indicateurs') + '</button>' : '')
        + '</div>';
    }

    function squelette() {
      const jeu = [1, 2, 3, 4, 5, 6];
      let h = '<div class="dw">' + enTete(TITRES[famille()] || 'Tableau de bord', '')
        + '<div class="dcorps"><div><div class="dfams">'
        + '<section class="dfam" style="grid-column:span 6"><h2><span class="tt">&nbsp;</span></h2>'
        + '<div class="dgrille">'
        + jeu.map(() => '<div class="dtuile sq"><span class="lab">&nbsp;</span>'
            + '<span class="v">&nbsp;</span></div>').join('')
        + '</div></section></div></div></div></div>';
      getRoot().innerHTML = h;
    }

    function pied(A) {
      const maj = A.maj ? new Date(A.maj) : null;
      const quand = maj ? (maj.getHours() + 'h' + String(maj.getMinutes()).padStart(2, '0')) : null;
      return '<p class="dpied">Chiffres précalculés et rafraîchis toutes les deux minutes'
        + (quand ? ', dernière mise à jour à ' + quand : '')
        + '. Le périmètre est le vôtre : vous ne voyez que les sites et les vendeurs '
        + 'que votre fonction couvre. Les grands comptes sont exclus partout, '
        + 'comme dans Performances. L’âge du stock VO se compte depuis la date d’achat.</p>';
    }

    function rendre() {
      if (state.erreur) {
        getRoot().innerHTML = '<div class="dw"><div class="dvide">'
          + 'Le tableau de bord n’a pas pu être chargé (' + esc(state.erreur) + ').'
          + '</div></div>';
        return;
      }
      if (!state.j) { squelette(); return; }
      CACHE_A = {};   // v66 : agrégats par domaine (VN, VO, transverse) recalculés à chaque rendu
      const A = agreger(state.j, sitesSelection());
      state.A = A;
      const roleLab = NOM_ROLE[num(state.j.role)] || '';
      const h = '<div class="dw' + (state.kpi.edit ? ' kedit' : '') + '">'
        + enTete(TITRES[famille()] || 'Tableau de bord', roleLab)
        + (state.avisRepli
            ? '<div class="davis">Aucune commande n’a encore été passée en '
              + esc(state.avisRepli) + ' sur ce périmètre : la production affichée est '
              + 'celle de ' + esc(MOIS_LONG[state.mois - 1]) + '. Les livraisons, le pipe, les '
              + 'leads et le stock restent, eux, ceux d’aujourd’hui.</div>'
            : '')
        // v69 : plus de bandeau « qui décroche » : les lignes d'indicateurs le remplacent.
        + '<div class="dcorps"><div>' + grilleTuiles()
        + tableauPerimetre() + '</div></div>'
        + pied(A) + piedEdition() + '</div>';
      getRoot().innerHTML = h;
      if (state.ouvert) ouvrir(state.ouvert, true);
      if (state.vleads) chargerLeadsVendeur();
    }

    // =========================================================================
    //  LE TIROIR
    // =========================================================================
    function fermer() {
      state.ouvert = null;
      const r = getRoot();
      const z = r.querySelector('#dash-tiroir');
      if (z) z.innerHTML = '';
      r.querySelectorAll('.dtuile').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        const pl = b.querySelector('.pl'); if (pl) pl.textContent = '+';
      });
    }

    // `auto` : réouverture faite par la page elle-même après un rendu. Elle ne
    // doit pas faire défiler : c'est ce qui renvoyait l'écran vers le bas à
    // chaque changement de périmètre.
    function ouvrir(id, auto) {
      const t = kpi(id);   // v66 : tuile du catalogue, lue sur l'agrégat de son domaine
      if (!t || !state.A || state.kpi.edit) return;
      const A = AD(t.d), r = getRoot();
      if (!auto && state.ouvert !== id) state.vueDet = 'det';
      state.ouvert = id;
      r.querySelectorAll('.dtuile').forEach(b => {
        const on = b.getAttribute('data-id') === id;
        b.setAttribute('aria-expanded', String(on));
        const pl = b.querySelector('.pl'); if (pl) pl.textContent = on ? '−' : '+';
      });
      const zone = r.querySelector('#dash-tiroir');
      const btn = r.querySelector('.dtuile[data-id="' + id + '"]');
      if (!zone || !btn) return;
      const hote = btn.closest('.kligne');
      if (hote && hote.parentNode) hote.parentNode.insertBefore(zone, hote.nextSibling);

      // v67 : le volet montre d'abord le détail réel (les lignes elles-mêmes) ; la
      // synthèse par vendeur ou site reste à un clic. Les deux s'exportent en Excel.
      if (!t.det || !t.vue) state.vueDet = t.det ? 'det' : 'syn';
      const enDet = t.det && state.vueDet === 'det';
      const liste = !t.det && t.liste;
      const corps = enDet ? '' : (t.vue ? t.vue(A) : (liste ? '<p class="dnote">Chargement de la liste…</p>' : ''));
      const XLS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';
      const barre = '<div class="ddet-barre">'
        + (t.det && t.vue ? '<div class="ddet-onglets" role="group" aria-label="Affichage">'
            + '<button type="button" data-vdet="det" aria-pressed="' + enDet + '">Détail</button>'
            + '<button type="button" data-vdet="syn" aria-pressed="' + !enDet + '">Synthèse</button></div>' : '')
        + (enDet ? '<span class="ddet-n">lecture…</span>' : '')
        + '<button type="button" class="dxls" data-role="xls"' + (enDet ? ' disabled' : '') + '>' + XLS + 'Exporter en Excel</button></div>';
      zone.innerHTML = '<div class="dtiroir">'
        + '<button type="button" class="dferme dx" data-role="fermer" aria-label="Refermer">×</button>'
        + '<div><h3>' + esc(t.titre) + '</h3>'
        + '<p class="ctx">' + esc(typeof t.ctx === 'function' ? t.ctx(A) : (t.ctx || '')) + '</p></div>'
        + '<div>' + trouvaille(t.trouve ? t.trouve(A) : '') + '</div>'
        + '<div class="ddet">' + barre
        + (enDet ? '<div data-role="det"><p class="dnote">Chargement du détail…</p></div>' : '<div data-role="corps">' + corps + '</div>')
        + '<button type="button" class="dferme" data-role="fermer">Refermer</button></div>'
        + '</div>';

      if (enDet) afficherDetail(t, A);
      else if (liste) chargerListe(t, zone);
      if (!auto) { try { zone.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { } }
    }

    function basculer(id) {
      if (state.ouvert === id) { fermer(); return; }
      ouvrir(id, false);
    }

    // Les listes nominatives restent servies à la demande, et seulement au
    // clic : les charger d'avance alourdirait la page pour des dépliés que
    // personne n'ouvrira. Elles sont mises en cache par bloc et périmètre.
    async function chargerListe(t, zone) {
      const sites = sitesSelection();
      const cle = t.liste + '|' + state.annee + '|' + state.mois + '|' + (sites ? sites.join(',') : 'all');
      const cible = () => {
        const z = getRoot().querySelector('#dash-tiroir [data-role="corps"]');
        return (state.ouvert === t.id) ? z : null;
      };
      if (state.listes[cle]) { const c = cible(); if (c) c.innerHTML = state.listes[cle]; return; }
      try {
        const jwt = await getUserJwt();
        if (!jwt) throw new Error('session absente');
        const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/dash2_liste', {
          method: 'POST',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + jwt,
                     'Content-Type': 'application/json' },
          body: JSON.stringify({ p_bloc: t.liste, p_annee: state.annee, p_mois: state.mois,
                                 p_id_site: null, p_limite: 60, p_sites: sites })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = await res.json();
        const lignes = (j && j.lignes) || [];
        const avecVendeur = famille() !== 'vendeur';
        const cols = [{ t: 'Client', v: l => (Number(l.id_client) > 0)
          ? '<button type="button" class="dcli" data-client="' + esc(l.id_client) + '" title="Ouvrir la fiche client">' + esc(l.client || '—') + '</button>'
          : esc(l.client || '—') }];
        if (avecVendeur) cols.push({ t: 'Vendeur', v: l => esc(l.vendeur || '—') });
        cols.push({ t: 'Véhicule', v: l => l.vehicule ? '<span title="' + esc(l.vehicule) + '">' + esc(l.vehicule.length > 48 ? l.vehicule.slice(0, 46) + '…' : l.vehicule) + '</span>' : null });
        cols.push({ t: 'Ancienneté', v: l => l.age == null ? null : (fmt(l.age) + ' j') });
        cols.push({ t: 'Téléphone', v: l => l.tel
          ? '<a class="dtel" href="tel:' + esc(String(l.tel).replace(/\s/g, '')) + '" data-tel="' + esc(l.tel) + '" data-nom="' + esc(l.client || '') + '" data-client="' + esc(l.id_client || '') + '" title="Appeler">' + esc(l.tel) + '</a>'
          : null });
        if (t.liste === 'leads_jamais') cols.push({ t: '', v: l => l.id_lead
          ? '<button type="button" class="dlead" data-lead="' + esc(l.id_lead) + '">Ouvrir</button>' : null });
        const h = tableau(cols, lignes,
          num(j && j.total) > lignes.length
            ? ('Les ' + lignes.length + ' premiers sur ' + fmt(j.total) + '.') : '');
        state.listes[cle] = h;
        const c = cible(); if (c) c.innerHTML = h;
      } catch (e) {
        const c = cible();
        if (c) c.innerHTML = '<p class="dnote">La liste n’a pas pu être chargée.</p>';
      }
    }

    // Fiche client : variable « client sélectionné » lue par toute la fiche,
    // puis navigation vers la page (même chemin que lead-mgmt).
    // Appel depuis un numéro affiché : par le 3CX du vendeur (OD3CX, module
    // phone3cx) quand il est là ; sinon le lien tel: classique.
    function appelerNumero(num, nom, idvu) {
      let to = String(num || '').replace(/[^0-9+]/g, '');
      if (!to) return false;
      if (to[0] === '0') to = '+33' + to.slice(1);
      const cands = [];
      try { cands.push(wwLib.getFrontWindow && wwLib.getFrontWindow()); } catch (e) {}
      cands.push(window);
      try { cands.push(window.parent); } catch (e) {}
      try { cands.push(window.top); } catch (e) {}
      for (const w of cands) {
        try {
          if (w && w.OD3CX && typeof w.OD3CX.appeler === 'function') {
            w.OD3CX.appeler(to, { nom: nom || num, idvu: Number(idvu) > 0 ? Number(idvu) : null });
            return true;
          }
        } catch (e) {}
      }
      return false;
    }

    function ouvrirFicheClient(id) {
      const n = Number(id); if (!(n > 0)) return;
      const FW = (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      try { wwLib.wwVariable.updateValue('55490583-c88b-4748-916e-4d203db07742', { IDVu: n }); } catch (e) { }
      try { FW.__odFicheTab = 0; } catch (e) { }
      let editeur = false;
      try { editeur = window.self !== window.top; } catch (e) { editeur = true; }
      if (editeur) { try { wwLib.wwApp.goTo('259f1951-a2d4-4b90-ac83-0b3febe1d4ec'); return; } catch (e) { } }
      try { wwLib.goTo('/fr/fiche-client'); return; } catch (e) { }
      try { FW.location.href = '/fr/fiche-client?idvu=' + n; } catch (e) { }
    }

    function ouvrirLead(id) {
      const FW = (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      try { FW.sessionStorage.setItem('od-lead-ouvrir', String(id)); } catch (e) { }
      let editeur = false;
      try { editeur = window.self !== window.top; } catch (e) { editeur = true; }
      if (editeur) { try { wwLib.wwApp.goTo('99519997-f935-471a-9147-b0118191b991'); return; } catch (e) { } return; }
      try { wwLib.goTo('/fr/marketing'); return; } catch (e) { }
      try { FW.location.href = '/fr/marketing#lead=' + encodeURIComponent(id); } catch (e) { }
    }

    // =========================================================================
    //  LES CLICS
    // =========================================================================
    getRoot().addEventListener('click', ev => {
      const r = getRoot();

      // v66 : choix des indicateurs de tête.
      const bk = ev.target.closest('[data-kpi]');
      if (bk && r.contains(bk)) {
        if (!bk.disabled) actionKpi(bk.getAttribute('data-kpi'), bk);
        return;
      }
      if (state.kpi.edit && ev.target.closest('.kcat, .klignes, .kpied-ed')) return;

      const fer = ev.target.closest('[data-role="fermer"]');
      if (fer && r.contains(fer)) { fermer(); return; }

      // v67 : volet de détail : onglet Détail / Synthèse, export Excel.
      const vd = ev.target.closest('[data-vdet]');
      if (vd && r.contains(vd)) { state.vueDet = vd.getAttribute('data-vdet'); if (state.ouvert) ouvrir(state.ouvert, true); return; }
      const xl = ev.target.closest('[data-role="xls"]');
      if (xl && r.contains(xl)) { if (!xl.disabled) actionExport(xl); return; }

      // v58 : le bouton du périmètre ouvre / ferme le menu déroulant.
      const bp = ev.target.closest('[data-role="perim"]');
      if (bp && r.contains(bp)) { basculerPerimetre(); return; }

      // v61 : chevron du périmètre dépliable.
      const dc = ev.target.closest('.dchev[data-depli]');
      if (dc && r.contains(dc)) {
        const k = dc.getAttribute('data-depli');
        const ouvert = k === 'all' ? state.depli[k] !== false : state.depli[k] === true;
        state.depli[k] = !ouvert;
        rendre();
        return;
      }

      // v65 : nom d'un vendeur du périmètre : ses leads jamais contactés.
      const vl = ev.target.closest('.dvl[data-vl]');
      if (vl && r.contains(vl)) {
        const k = vl.getAttribute('data-vl');
        state.vleads = state.vleads === k ? null : k;
        rendre();
        return;
      }

      // v58 : tri du tableau des entités.
      const bt = ev.target.closest('.dtri button[data-tri]');
      if (bt && r.contains(bt)) {
        const k = bt.getAttribute('data-tri');
        if (k && k !== state.triEnt) { state.triEnt = k; rendre(); }
        return;
      }

      // v58 : une entité (ligne du tableau, lien du bandeau) recentre la page.
      const en = ev.target.closest('[data-ent-lv]');
      if (en && r.contains(en)) {
        const lv = en.getAttribute('data-ent-lv'), k = en.getAttribute('data-ent-k'),
              lab = en.getAttribute('data-ent-lab');
        if (lv === 'all') state.sel = { level: 'all', key: null, label: 'Tout mon périmètre' };
        else state.sel = { level: lv, key: lv === 'site' ? Number(k) : k, label: lab };
        if (lv === 'site') pousserAuBus(Number(k));
        state.perimOuvert = false;
        rendre();
        try { r.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { }
        return;
      }

      // « Ouvrir » un lead : la page Lead management l'ouvre à son arrivée.
      const tl = ev.target.closest('a.dtel');
      if (tl && r.contains(tl)) {
        if (appelerNumero(tl.getAttribute('data-tel'), tl.getAttribute('data-nom'), tl.getAttribute('data-client'))) ev.preventDefault();
        return;
      }

      const oc = ev.target.closest('.dcli');
      if (oc && r.contains(oc)) { ouvrirFicheClient(oc.getAttribute('data-client')); return; }

      const ol = ev.target.closest('.dlead');
      if (ol && r.contains(ol)) { ouvrirLead(ol.getAttribute('data-lead')); return; }

      const tu = ev.target.closest('.dtuile');
      if (tu && r.contains(tu) && tu.getAttribute('data-id')) {
        basculer(tu.getAttribute('data-id')); return;
      }

      const bu = ev.target.closest('.duniv button[data-univ]');
      if (bu && r.contains(bu)) {
        const u = bu.getAttribute('data-univ');
        if (u && u !== state.vnvo) { state.vnvo = u; state.listes = {}; rendre(); }
        return;
      }

      const bm = ev.target.closest('.dmois:not(.duniv) button');
      if (bm && r.contains(bm)) {
        const a = Number(bm.getAttribute('data-a')), m = Number(bm.getAttribute('data-m'));
        if (a === state.annee && m === state.mois) return;
        state.annee = a; state.mois = m; state.listes = {}; state.avisRepli = null;
        const cle = a + '|' + m;
        if (CACHE[cle]) { state.j = CACHE[cle]; rendre(); return; }
        // Pas encore en cache : on redessine avec le mois choisi, puis on
        // remplit. Le cadre ne disparaît pas.
        rendre();
        lireBase().then(j => { state.j = j; rendre(); })
                  .catch(e => { state.erreur = e.message; rendre(); });
        return;
      }

      // Le périmètre : le chevron plie, le reste de la ligne choisit.
      const pli = ev.target.closest('.dperimt .pli[data-role="pli"]');
      if (pli && r.contains(pli)) {
        const tr = pli.closest('tr');
        const k = tr && tr.getAttribute('data-pli');
        if (k) {
          const defaut = k.indexOf('reseau:') === 0;
          const ouvert = defaut ? state.plis[k] !== false : state.plis[k] === true;
          state.plis[k] = !ouvert;
          rendre();
        }
        ev.stopPropagation();
        return;
      }
      const tr = ev.target.closest('.dperimt tr');
      if (tr && r.contains(tr)) {
        const lv = tr.getAttribute('data-lv'), k = tr.getAttribute('data-k'),
              lab = tr.getAttribute('data-lab');
        if (!lv) return;
        state.sel = { level: lv, key: lv === 'site' ? Number(k) : k, label: lab };
        memoriserSel();
        // La barre du haut ne sait porter qu'un site : on ne lui pousse que ça.
        if (lv === 'site') pousserAuBus(Number(k));
        state.perimOuvert = false;
        rendre();
        return;
      }
    });

    // v58 : un clic hors du menu du périmètre le referme, Échap aussi. Un seul
    // écouteur pour la page, qui appelle la fermeture du dernier montage.
    // v66 : Échap referme aussi le choix des indicateurs (sans enregistrer).
    window.__dashTcFermerKpi = function () {
      if (state.kpi.edit && !state.kpi.enCours) { state.kpi.edit = null; state.kpi.msg = null; rendre(); }
    };
    window.__dashTcFermerPerim = function (cible) {
      if (!state.perimOuvert) return;
      const w = getRoot().querySelector('.dperim-w');
      if (w && cible && w.contains(cible)) return;
      basculerPerimetre(false);
    };
    if (!window.__dashTcDocPerim) {
      window.__dashTcDocPerim = true;
      doc.addEventListener('click', ev => {
        try { if (window.__dashTcFermerPerim) window.__dashTcFermerPerim(ev.target); } catch (e) { }
      }, true);
      doc.addEventListener('keydown', ev => {
        if (ev.key !== 'Escape') return;
        try { if (window.__dashTcFermerPerim) window.__dashTcFermerPerim(null); } catch (e) { }
        try { if (window.__dashTcFermerKpi) window.__dashTcFermerKpi(); } catch (e) { }
      });
    }

    // =========================================================================
    //  LE TABLEAU DU PLATEAU VROOM (rôle 10)
    //
    //  Un opérateur plateau ne vend pas : ses commandes, son pipe et son stock
    //  ne veulent rien dire. Sa page répond à « où en est la piscine, qu'ai-je
    //  fait aujourd'hui, que deviennent nos transferts ? ».
    //  Une seule source : plateau_tableau (teamcolin_poste_site.sql), qui lit
    //  l'état de la piscine (plateau_kpis), les gestes faits dans One Data et
    //  l'historique BACS des comptes VROOM partagés.
    // =========================================================================
    async function roleConnu() {
      try {
        let u = ctx.user || (window.OD && OD.getUser && OD.getUser());
        if (!u) {
          const FW = (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
          if (typeof FW.oropraLoadUser === 'function') u = await FW.oropraLoadUser();
        }
        if (Array.isArray(u)) u = u[0];
        const r = u && Number(u.ID_Role);
        return isFinite(r) && r > 0 ? r : null;
      } catch (e) { return null; }
    }
    const CSS_PL = `
#dash-root .pl-band p{font-size:17px}
#dash-root .pl-sec{display:grid;gap:10px}
#dash-root .pl-sec > h2{font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--ink-2);margin:0}
#dash-root .pl-tuiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
#dash-root .pl-t{background:var(--card);border:1px solid var(--line);border-radius:13px;padding:11px 13px 10px;box-shadow:var(--ombre);min-height:84px;display:flex;flex-direction:column}
#dash-root .pl-t .lab{font-size:10.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-3);line-height:1.3}
#dash-root .pl-t .v{font-size:24px;font-weight:800;letter-spacing:-.01em;margin-top:auto;font-variant-numeric:tabular-nums;color:var(--ink)}
#dash-root .pl-t .v small{font-size:13px;font-weight:700;color:var(--ink-3);margin-left:3px}
#dash-root .pl-t .c{font-size:11px;font-weight:700;color:var(--ink-3);margin-top:2px}
#dash-root .pl-t.crit .v{color:var(--m-rouge)} #dash-root .pl-t.warn .v{color:var(--m-orange)}
#dash-root .pl-t.ok .v{color:var(--m-vert)} #dash-root .pl-t.bleu .v{color:var(--bleu)}
#dash-root .pl-carte .pl-tuiles{grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}
#dash-root .pl-deux{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:16px;align-items:start}
@media (max-width:900px){#dash-root .pl-deux{grid-template-columns:minmax(0,1fr)}}
#dash-root .pl-carte{background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--ombre);padding:16px 18px;display:grid;gap:12px;min-width:0}
#dash-root .pl-carte h3{font-size:14px;font-weight:800;color:#1F4A85;margin:0}
#dash-root .pl-carte .s{font-size:12px;color:#7a98c5;font-weight:600;margin:-6px 0 0}
#dash-root .pl-graph{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px;align-items:end;height:150px;padding-top:8px}
#dash-root .pl-col{display:flex;flex-direction:column-reverse;height:100%;gap:2px;position:relative}
#dash-root .pl-col i{display:block;border-radius:3px;min-height:0}
#dash-root .pl-col i.q{background:var(--vert)} #dash-root .pl-col i.r{background:var(--bleu-clair)} #dash-root .pl-col i.a{background:var(--rouge)}
#dash-root .pl-col b{position:absolute;left:0;right:0;border-top:2px solid var(--bleu);height:0}
#dash-root .pl-jours{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px;font-size:10px;color:var(--ink-3);font-weight:700;text-align:center;font-variant-numeric:tabular-nums}
#dash-root .pl-leg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:11.5px;color:var(--ink-2);font-weight:600}
#dash-root .pl-leg i{display:inline-block;width:12px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
#dash-root .pl-leg i.q{background:var(--vert)} #dash-root .pl-leg i.r{background:var(--bleu-clair)} #dash-root .pl-leg i.a{background:var(--rouge)}
#dash-root .pl-leg i.p{height:0;border-top:2px solid var(--bleu);vertical-align:3px}
#dash-root table.pl-tab{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
#dash-root table.pl-tab th{font-size:9.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);text-align:center;padding:8px 6px;background:var(--calme-bg)}
#dash-root table.pl-tab th:first-child{text-align:left;border-radius:9px 0 0 9px} #dash-root table.pl-tab th:last-child{border-radius:0 9px 9px 0}
#dash-root table.pl-tab td{border-top:1px solid var(--line);padding:8px 6px;text-align:center;font-variant-numeric:tabular-nums}
#dash-root table.pl-tab tbody tr:first-child td{border-top:0}
#dash-root table.pl-tab td:first-child{text-align:left;font-weight:700}
#dash-root table.pl-tab td small{display:block;font-weight:600;color:var(--ink-3);font-size:11px}
#dash-root table.pl-tab tr.moi td{background:#eef4fc}
#dash-root .pl-na{color:var(--ink-3)}
#dash-root .pl-barre{height:8px;border-radius:4px;background:var(--calme-bg);overflow:hidden}
#dash-root .pl-barre i{display:block;height:100%;background:var(--vert);border-radius:4px}
#dash-root .pl-ligne{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--ink-2);font-weight:600}
#dash-root .pl-ligne b{color:var(--ink);font-weight:800;font-variant-numeric:tabular-nums}
#dash-root .pl-lien{display:inline-flex;align-items:center;gap:6px;background:#2a5ea9;color:#fff;border:0;border-radius:9px;padding:7px 13px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;text-decoration:none;margin-left:auto}
#dash-root .pl-lien:hover{background:#1F4A85}
`;
    // v53 : préparateur — pas de chiffres, son planning est dans l'agenda.
    function pagePreparateur() {
      getRoot().innerHTML = '<div class="dw"><div class="drail"><h1>Bonjour</h1><span class="dt">' + esc(dateLongue()) + '</span><span class="drole">Préparateur</span></div>'
        + '<section class="dband"><div class="d"><div class="q">Mon planning</div>'
        + '<p>Les préparations demandées et les livraisons du site sont dans l’agenda ci-dessous. Le bouton « Planning » l’imprime, pour le jour, la semaine ou les dates de votre choix.</p></div></section></div>';
    }
    async function tableauPlateau() {
      if (!doc.getElementById('dash-tc-css-pl')) {
        const st = doc.createElement('style'); st.id = 'dash-tc-css-pl'; st.textContent = CSS_PL;
        doc.head.appendChild(st);
      }
      const root = getRoot();
      const duree = m => {
        if (m == null || !isFinite(Number(m))) return '—';
        m = Math.max(0, Number(m));
        if (m < 1) return '< 1 min';
        if (m < 60) return Math.round(m) + ' min';
        if (m < 1440) { const h = Math.floor(m / 60), r = Math.round(m % 60); return h + ' h ' + String(r).padStart(2, '0'); }
        return Math.floor(m / 1440) + ' j';
      };
      const propre = s => { s = String(s || '').trim(); return !s || s !== s.toUpperCase() ? s : s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (x, a, b) => a + b.toUpperCase()); };
      const siteNom = s => propre(String(s || '').replace(/\s+TT\d+$/i, ''));
      const tuile = (lab, v, c, cls) => '<div class="pl-t ' + (cls || '') + '"><span class="lab">' + esc(lab) + '</span><span class="v">' + v + '</span>' + (c ? '<span class="c">' + esc(c) + '</span>' : '') + '</div>';
      root.innerHTML = '<div class="dw"><div class="drail"><h1>Le plateau VROOM</h1><span class="dt">' + esc(dateLongue()) + '</span><span class="drole">Opérateur plateau</span></div>'
        + '<div class="dband pl-band"><div class="d"><div class="q">Chargement</div><p>Lecture de la piscine BACS…</p></div></div></div>';
      let j;
      try {
        const jwt = await getUserJwt();
        const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/plateau_tableau', {
          method: 'POST',
          headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + jwt, 'Content-Type': 'application/json' },
          body: JSON.stringify({ p_jours: 30 })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        j = await res.json();
      } catch (e) {
        root.innerHTML = '<div class="dw"><div class="dvide">Le tableau du plateau n’a pas pu être chargé (' + esc(e.message || e) + ').</div></div>';
        return;
      }
      const f = j.file || {}, moi = j.moi_aujourdhui || {}, eq = j.aujourdhui || {}, p = j.periode || {}, dp = j.delai_prise || {}, tr = j.transferts || {};
      const prenom = String(propre(j.nom || '')).split(' ')[0];
      const syncMin = f.derniere_synchro ? (Date.now() - new Date(f.derniere_synchro).getTime()) / 60000 : null;

      // La phrase
      let t = (prenom ? esc(prenom) + ', l' : 'L') + 'a piscine BACS compte <b>' + fmt(f.n_piscine || 0) + ' lead' + (num(f.n_piscine) > 1 ? 's' : '') + '</b> à traiter';
      t += num(f.n_rappels_dus) ? ' et <b style="color:#d2941f">' + fmt(f.n_rappels_dus) + ' rappel' + (num(f.n_rappels_dus) > 1 ? 's sont dus' : ' est dû') + '</b>.' : '.';
      t += ' Aujourd’hui, vous avez pris <b>' + fmt(moi.pris || 0) + '</b> lead' + (num(moi.pris) > 1 ? 's' : '') + ' et transmis <b>' + fmt(moi.qualifies || 0) + '</b> aux sites.';
      if (num(f.n_transferts_sans_contact)) t += ' <b style="color:#c7820a">' + fmt(f.n_transferts_sans_contact) + ' transfert' + (num(f.n_transferts_sans_contact) > 1 ? 's attendent' : ' attend') + '</b> encore un vendeur.';

      const qualifTaux = (num(p.qualifies) + num(p.abandons)) ? Math.round(100 * num(p.qualifies) / (num(p.qualifies) + num(p.abandons))) : null;
      const dans1h = num(dp.n) ? Math.round(100 * num(dp.dans_1h) / num(dp.n)) : null;
      const dans2h = num(tr.contactes) ? Math.round(100 * num(tr.dans_2h) / num(tr.contactes)) : null;

      let h = '<div class="dw"><div class="drail"><h1>Le plateau VROOM</h1><span class="dt">' + esc(dateLongue()) + '</span><span class="drole">Opérateur plateau</span></div>';
      h += '<div class="dband pl-band"><div class="d"><div class="q">Votre journée</div><p>' + t + '</p></div></div>';

      h += '<section class="pl-sec"><h2>La piscine, maintenant</h2><div class="pl-tuiles">'
        + tuile('Leads à traiter', fmt(f.n_piscine || 0), num(f.n_nouveaux) ? fmt(f.n_nouveaux) + ' jamais pris' : 'tous déjà acceptés', num(f.n_piscine) ? 'bleu' : '')
        + tuile('Rappels dus', fmt(f.n_rappels_dus || 0), num(f.n_rappels_retard) ? fmt(f.n_rappels_retard) + ' en retard de plus de 30 min' : 'à l’heure', num(f.n_rappels_retard) ? 'crit' : num(f.n_rappels_dus) ? 'warn' : 'ok')
        + tuile('Transferts non pris', fmt(f.n_transferts_sans_contact || 0), 'au-delà de 2 h sur le site', num(f.n_transferts_sans_contact) ? 'crit' : 'ok')
        + tuile('Stock accepté + 14 j', fmt(f.stock_acceptes_anciens || 0), 'acceptés sans suite', num(f.stock_acceptes_anciens) ? 'warn' : 'ok')
        + tuile('Trafic atelier', fmt(f.atelier_en_file || 0), 'hors piscine par défaut', '')
        + tuile('Copie BACS', syncMin == null ? '—' : syncMin < 1 ? 'à l’instant' : duree(syncMin), syncMin == null ? 'jamais synchronisée' : 'depuis la dernière lecture', syncMin == null || syncMin > 1440 ? 'crit' : syncMin > 120 ? 'warn' : 'ok')
        + '</div></section>';

      h += '<section class="pl-sec"><h2>Aujourd’hui</h2><div class="pl-tuiles">'
        + tuile('Vous · pris', fmt(moi.pris || 0), 'plateau : ' + fmt(eq.pris || 0), 'bleu')
        + tuile('Vous · transmis aux sites', fmt(moi.qualifies || 0), 'plateau : ' + fmt(eq.qualifies || 0), num(moi.qualifies) ? 'ok' : '')
        + tuile('Vous · rappels programmés', fmt(moi.rappels || 0), 'plateau : ' + fmt(eq.rappels || 0), '')
        + tuile('Vous · abandonnés', fmt(moi.abandons || 0), 'plateau : ' + fmt(eq.abandons || 0), '')
        + tuile('Votre délai de prise', duree(j.moi_delai_prise_min), 'médiane, 30 jours', '')
        + '</div></section>';

      // Série 14 jours
      const serie = j.serie || [];
      const max = Math.max(1, ...serie.map(d => Math.max(num(d.pris), num(d.qualifies) + num(d.rappels) + num(d.abandons))));
      let g = '<div class="pl-graph">';
      serie.forEach(d => {
        const hh = x => (100 * num(x) / max).toFixed(1) + '%';
        g += '<div class="pl-col" title="' + esc(d.jour) + ' : ' + num(d.pris) + ' pris, ' + num(d.qualifies) + ' qualifiés, ' + num(d.rappels) + ' en rappel, ' + num(d.abandons) + ' abandonnés">'
          + '<i class="q" style="height:' + hh(d.qualifies) + '"></i><i class="r" style="height:' + hh(d.rappels) + '"></i><i class="a" style="height:' + hh(d.abandons) + '"></i>'
          + (num(d.pris) ? '<b style="bottom:' + hh(d.pris) + '"></b>' : '') + '</div>';
      });
      g += '</div><div class="pl-jours">' + serie.map(d => { const x = new Date(d.jour + 'T12:00:00'); return '<span>' + ['di', 'lu', 'ma', 'me', 'je', 've', 'sa'][x.getDay()] + ' ' + x.getDate() + '</span>'; }).join('') + '</div>'
        + '<div class="pl-leg"><span><i class="q"></i>Qualifiés, transmis</span><span><i class="r"></i>Mis en rappel</span><span><i class="a"></i>Abandonnés</span><span><i class="p"></i>Pris</span></div>';

      h += '<div class="pl-deux"><div class="pl-carte"><h3>Le plateau sur 14 jours</h3><p class="s">Leads distincts par jour, tous opérateurs, gestes faits dans BACS ou dans One Data.</p>' + g + '</div>';
      h += '<div class="pl-carte"><h3>Sur 30 jours</h3>'
        + '<div class="pl-ligne"><span>Leads pris</span><b>' + fmt(p.pris || 0) + '</b></div>'
        + '<div class="pl-ligne"><span>Délai de prise, médiane</span><b>' + duree(dp.median_min) + '</b></div>'
        + '<div class="pl-ligne"><span>Pris en moins d’une heure</span><b>' + (dans1h == null ? '—' : dans1h + ' %') + '</b></div>'
        + '<div class="pl-barre"><i style="width:' + (dans1h || 0) + '%"></i></div>'
        + '<div class="pl-ligne"><span>Qualifiés et transmis</span><b>' + fmt(p.qualifies || 0) + '</b></div>'
        + '<div class="pl-ligne"><span>Abandonnés</span><b>' + fmt(p.abandons || 0) + '</b></div>'
        + '<div class="pl-ligne"><span>Taux de qualification</span><b>' + (qualifTaux == null ? '—' : qualifTaux + ' %') + '</b></div>'
        + '<div class="pl-barre"><i style="width:' + (qualifTaux || 0) + '%"></i></div>'
        + '<div class="pl-ligne"><span>Chefs des ventes relancés</span><b>' + fmt(p.relances || 0) + '</b></div>'
        + '<div class="pl-ligne"><span>Leads confiés par les sites</span><b>' + fmt(p.confies || 0) + '</b></div>'
        + '</div></div>';

      // Transferts
      const sites = (j.par_site || []);
      h += '<div class="pl-deux"><div class="pl-carte"><h3>Ce que deviennent les transferts</h3><p class="s">Leads qualifiés par le plateau ces 30 derniers jours, suivis sur le site.</p>'
        + '<div class="pl-tuiles">'
        + tuile('Transmis', fmt(tr.n || 0), '', 'bleu')
        + tuile('Contactés', fmt(tr.contactes || 0), dans2h == null ? '' : dans2h + ' % dans les 2 h', 'ok')
        + tuile('En attente', fmt(tr.en_attente || 0), fmt(tr.en_retard || 0) + ' au-delà de 2 h', num(tr.en_retard) ? 'crit' : '')
        + tuile('Délai du site', duree(tr.median_site_min), 'médiane, jusqu’au contact', '')
        + '</div>';
      if (sites.length) {
        h += '<table class="pl-tab"><thead><tr><th>Site</th><th>Transmis</th><th>Contactés</th><th>En retard</th><th>Délai médian</th></tr></thead><tbody>'
          + sites.map(s => '<tr><td>' + esc(siteNom(s.site)) + '</td><td>' + fmt(s.n) + '</td><td>' + fmt(s.contactes) + '</td><td>' + (num(s.en_retard) ? '<b style="color:#c7820a">' + fmt(s.en_retard) + '</b>' : '<span class="pl-na">0</span>') + '</td><td>' + duree(s.median_min) + '</td></tr>').join('')
          + '</tbody></table>';
      }
      h += '</div>';

      // Opérateurs
      const ops = j.operateurs || [], cb = j.comptes_bacs || {};
      h += '<div class="pl-carte"><h3>Les opérateurs, 30 jours</h3><p class="s">Gestes faits dans One Data, par personne. Les comptes VROOM partagés de BACS ne disent pas qui a agi : ils sont comptés à part.</p>'
        + '<table class="pl-tab"><thead><tr><th>Opérateur</th><th>Pris</th><th>Qualifiés</th><th>Rappels</th><th>Aban&shy;dons</th><th>Délai de prise</th></tr></thead><tbody>'
        + (ops.length ? ops.map(o => '<tr' + (o.moi ? ' class="moi"' : '') + '><td>' + esc(propre(o.nom)) + (o.dernier ? '<small>dernier geste ' + esc(new Date(o.dernier).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })) + '</small>' : '') + '</td><td>' + fmt(o.pris) + '</td><td>' + fmt(o.qualifies) + '</td><td>' + fmt(o.rappels) + '</td><td>' + fmt(o.abandons) + '</td><td>' + duree(o.delai_median_min) + '</td></tr>').join('')
          : '<tr><td colspan="6" class="pl-na">Aucun geste fait dans One Data sur la période.</td></tr>')
        + '<tr><td>Comptes VROOM (BACS)<small>gestes faits directement dans BACS</small></td><td>' + fmt(cb.pris || 0) + '</td><td>' + fmt(cb.qualifies || 0) + '</td><td>' + fmt(cb.rappels || 0) + '</td><td>' + fmt(cb.abandons || 0) + '</td><td class="pl-na">—</td></tr>'
        + '</tbody></table>';
      const motifs = j.motifs || [];
      if (motifs.length) h += '<div class="pl-ligne" style="flex-wrap:wrap;justify-content:flex-start;gap:6px 16px"><span>Motifs d’abandon :</span>' + motifs.slice(0, 6).map(m => '<span>' + esc(m.motif) + ' <b>' + fmt(m.n) + '</b></span>').join('') + '</div>';
      h += '</div></div>';

      h += '<p class="dpied">Piscine : état de la copie BACS synchronisée par l’extension, corrigé des gestes faits dans One Data. Activité : historique BACS des comptes VROOM et gestes du plateau dans One Data, un lead compté une fois par type de geste et par jour. Délai de prise : de la réception dans BACS à la première prise. Le travail se fait dans le poste du plateau (page Leads).</p></div>';
      root.innerHTML = h;
    }

    // =========================================================================
    //  MONTAGE
    //
    //  Le cadre d'abord, l'appel ensuite. On n'attend plus le bus avant de
    //  charger : dash_lire rend tout le périmètre d'un coup, et adopter le
    //  site de la barre du haut ne coûte plus qu'un nouveau rendu en mémoire.
    // =========================================================================
    // L'opérateur plateau a sa propre page : on le sait souvent avant tout appel.
    const roleUser = await roleConnu();
    if (roleUser === 10) { await tableauPlateau(); return; }
    if (roleUser === 12) { pagePreparateur(); return; }

    squelette();

    const siteInitial = siteDuBusMaintenant();
    if (siteInitial != null) state.busSiteVu = siteInitial;

    try {
      state.j = await lireBase();
    } catch (e) {
      state.erreur = e && e.message ? e.message : 'erreur inconnue';
    }
    // v66 : indicateurs de tête choisis par l'utilisateur (sans choix : ceux du rôle).
    if (!state.erreur) {
      try { const c = await rpcPost('dash_kpi_lire'); state.kpi.choix = Array.isArray(c) && c.length ? c : null; } catch (e) { }
    }
    // Rôle inconnu au montage : dash_lire le donne.
    if (!state.erreur && state.j && num(state.j.role) === 10) { await tableauPlateau(); return; }
    if (!state.erreur && state.j && num(state.j.role) === 12) { pagePreparateur(); return; }
    // v70 : le périmètre retenu d'abord ; à défaut, le site de la barre du haut.
    if (!state.erreur && state.j && (state.j.perimetre || []).length > 1) {
      const m = selMemorisee();
      if (m) { state.sel = m; selRestauree = true; }
    }
    if (!state.erreur && siteInitial != null && !selRestauree) {
      const per = (state.j.perimetre || []);
      if (per.length > 1 && per.some(x => Number(x.id_site) === siteInitial)) poserSite(siteInitial);
    }
    rendre();
    brancherBus();

    // LE REPLI. Le 1er octobre, la production est vide : aucune commande n'a
    // encore été passée, et la page entière paraît fausse alors qu'elle est
    // juste. Tant que le mois en cours n'a aucune commande sur le périmètre,
    // la production bascule sur le mois précédent, et la page le dit. L'état
    // du jour, lui, ne bascule pas : il n'a qu'un seul horizon.
    // Le repli ne joue qu'une fois — choisir un mois à la main le désarme.
    if (!state.erreur && state.A && estMoisEnCours() && num(state.A.prod.cdes) === 0) {
      state.avisRepli = MOIS_LONG[state.mois - 1];
      if (state.mois > 1) { state.mois -= 1; } else { state.mois = 12; state.annee -= 1; }
      try {
        state.j = await lireBase();
      } catch (e) { state.avisRepli = null; }
      rendre();
    }
  }
});
