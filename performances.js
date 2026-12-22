// ============================================================================
//  PERFORMANCES ÉQUIPE — module One Data (OD.define)  v1
//  v88 (21/12/2026) : Primes › Lexus — volet « Calcul One Data · politique Lexus 2026 » : One Data
//    recalcule les primes Lexus selon l'annexe 1 de la politique commerciale (VN : AMC et
//    financement lus dans le DWH DBS, paliers, plafond à 80 %, rattrapage trimestriel,
//    boosters KINTO et LIS ; VO et APV : règles appliquées aux volumes publiés par Lexus)
//    et les compare, concession par concession et mois par mois, au suivi Lexus reçu
//    (export du groupe). Trois montants : One Data (volumes DMS + BACS, accords nationaux
//    écartés), règles appliquées aux volumes Lexus, suivi Lexus ; « à réclamer ou vérifier »
//    = règles − Lexus, « écart de volumes » = One Data − règles. SQL : cg_primes_lexus.
//    Facturation VO › Détail et contrôle : le type de vente est celui de la facture (règle du
//    contrôle de gestion, 21/12) — VO et VD comptent en VO, une facture VN reste VN ; libellés
//    « VD/VK facturés en VN » remplacés par « Factures VD ». SQL : silver.facture_vo_prep_calcul.
//  v87 (15/12/2026) : Facturation VO › Contre l'objectif : RESTE À FAIRE par paliers — ce qui
//    manque pour 100 % de l'objectif, puis, une fois 100 % atteint, ce qui manque pour 120 %
//    (tuile, colonne mois et cumul annuel de chaque périmètre, export Excel).
//  v86 (15/12/2026) : « MARGES ET PORTAGE » enrichi (rôle Admin seul) : filtres multiples
//    (types, réseau, sites, vendeurs, modèles, marques, clients, durée de stock, tranche de
//    marge, mois, stock payé) avec puces actives ; graphiques cliquables qui filtrent :
//    évolution mensuelle N / N-1, pont de marge, classement, répartition des marges,
//    marge selon la durée de stock ; tableau par site / vendeur / modèle / marque / type /
//    client / durée / mois avec N-1 et export Excel. Stock : pyramide des âges, coût par
//    mois et par site par type. Simulateur de taux et de franchise avec application.
//    SQL : marge_lignes (nouvelle), marge_detail, portage_stock, marge_param_*.
//  v85 (15/12/2026) : Reporting › Contrôle de gestion : nouveau rapport « MARGES ET PORTAGE »
//    (cle marges, direction générale : rôles 1 et 8). Marge réelle de chaque vente VN, VD, VO :
//    marge du DMS + primes constructeur perçues (relevés Toyota AMC, labels, TIS) − coût de
//    portage ; pont de marge, par site / vendeur / mois avec N-1, liste des ventes (Excel).
//    « Coût du stock » : photo du stock archivée chaque jour, coût cumulé, coût par jour,
//    coût par mois. Paramètres de portage (taux, franchise, départ) modifiables à l'écran,
//    valeurs d'exemple à confirmer par la direction financière.
//    SQL : marge_synthese, marge_detail, portage_stock, marge_param_lire / marge_param_enregistrer.
//  v84 (15/12/2026) : Reporting — deux CLASSEMENTS DES VENDEURS : VO sur les factures du DMS
//    (class_vo), VN sur les commandes BACS hors grands comptes (class_vn). Rang, évolution
//    par rapport aux mêmes dates un an plus tôt, financement, filtres marque / site,
//    encadrement à part, Excel. SQL : perf_classement_vendeurs.
//  v83 (15/12/2026) : Facturation VO — UNE FACTURE = UNE VENTE dans les deux volets (une
//    voiture reprise puis revendue par le même vendeur, ou une facture sans VIN, n'était pas
//    comptée dans « Contre l'objectif ») ; « attendu à date » calculé mois par mois dans les
//    deux volets (objectifs saisonnalisés).
//  v82 (15/12/2026) : FUSION « Suivi facturation VoP » → « Facturation VO ». Un seul rapport,
//    deux volets : « Contre l'objectif » (tous les profils) et « Détail et contrôle »
//    (administrateurs et directeurs de groupe : factures, CA, catégories, clients à classer).
//    Même comptage et même objectif (facturation par site) dans les deux volets ; un filtre
//    isole les VD/VK facturés en VN. La période suit d'un volet à l'autre. L'adresse
//    #reporting-vop ouvre le volet « Détail et contrôle ». SQL : perf_facturation_vo_detail.
//  v81 (14/12/2026) : Reporting › Suivi facturation VoP — le filtre « Catégorie de facture »
//    devient à choix multiple (VoP, VoM, Casse, Inter-groupe, Toutes) et s'applique à tout
//    l'écran : suivi contre objectif, par mois, par périmètre et liste des factures (il ne
//    filtrait que la liste du bas, d'où l'impression qu'il ne marchait pas). Export Excel idem.
//    Catégorie d'une facture : type de client du DMS (règle du contrôle de gestion), via cg_categorie_vo().
//  v80 (14/12/2026) : Management › Reporting › VO : nouveau rapport « Photos VO » (Planet VO) —
//    stock photographié, véhicules sans photo depuis + de 7 j, annonces de moins de 10 photos,
//    délai entre l'entrée en stock et les photos, par site et par mois ; liste et export Excel.
//  v79 (14/12/2026) : Leads › « Quand arrivent les leads » : colonne « Nuit » (22 h – 7 h)
//    après 21 h ; La Centrale et La Centrale · favori regroupées (côté base, perf_leads).
//  v78 (14/12/2026) : chez Lexus, les VD/VK comptent en VO (règle rappelée dans
//    Reporting › Suivi VN) ; le calcul est fait côté base.
//  v77 (12/12/2026) : Reporting › Stock et portefeuille Toyota-Lexus — la liste de toutes
//    les commandes devient paginée (25, 50, 100 ou 200 lignes par page), avec une
//    recherche libre (n° de commande, client, VIN, modèle, vendeur) et un filtre sur
//    chaque colonne (concession, client, véhicule, étape, hub, âge, site, vendeur, DBS,
//    écarts) ; « Effacer les filtres » ; l'export Excel reprend la liste filtrée.
//  v76 (12/12/2026) : REPORTING « Stock et portefeuille Toyota-Lexus » (rapport
//    stock_cstr, univers VN). Lit stock_constructeur() : les commandes du portail Toyota
//    France (Toyota et Lexus, relu toutes les heures) rapprochées de DBS et de BACS.
//    Photo par concession et par étape (non affectée, en route, au hub, en stock),
//    vieillissement du stock facturé, arrivages au hub par semaine, écarts DBS / BACS et
//    blocages, flottes, mouvements ; chaque nombre filtre la liste détaillée (Excel).
//  v75 (12/12/2026) : Reporting › Commandes et livraisons VN — chargement en UN appel
//    cg_vn_suivi par année civile (plage de mois) au lieu d'un appel par mois : un
//    trimestre passe de 3 appels à 1, une année de 12 à 1 (~1 s). Chiffres identiques.
//  v74 (12/12/2026) : CHOIX DU PÉRIMÈTRE EN HAUT DE PAGE (Ventes). Une barre
//    « Périmètre » sous les filtres — Marque › Affaire › Concession › Vendeur, listes en
//    cascade — remplace le bandeau de sélection ; elle reste accrochée en haut de
//    l'écran au défilement. Le tableau du bas garde son clic de ligne (les deux restent
//    synchronisés) ; « Tableau ↓ » y descend, « ↑ » dans le tableau remonte.
//  v73 (12/12/2026) : ticket #65 — export Excel des commandes BACS (VN « Commandes et
//    livraisons » et VO) : colonne « N° commande BACS » (B-… / BO-…, ajoutée côté SQL),
//    et export d'un trimestre ou d'une année découpé en un appel par mois (3 en
//    parallèle) — fini le time-out ; le bouton affiche l'avancement (n/12 mois).
//  v72 (12/12/2026) : VITESSE et ERGONOMIE DE LA PÉRIODE.
//    • Chiffres : perf_lire_tout() rend toute la période en UN appel (jsonb), au lieu
//      de relancer le calcul pour chaque page de 1 000 lignes (repli : lireTout).
//      Côté base, bdc_attributs_tc(date,date) ROWS 20000 : 6,8 s → ~1 s sur un an.
//    • Exports Excel générés DANS LE NAVIGATEUR (ExcelJS chargé une fois, même mise en
//      forme que export-xslx) et téléchargés directement : plus d'aller-retour serveur
//      ni d'onglet ouvert. export-xslx reste le repli si la bibliothèque ne charge pas.
//    • Sélecteur de période (toutes les vues qui l'utilisent) : un 2e clic sur le seul
//      trimestre choisi le désélectionne (retour à « Toute l'année ») ; « Toute
//      l'année » n'allume plus aussi T1-T4 ; un clic sur « Toute l'année » déjà active
//      revient au mois en cours ; recalcul 0,35 s après le dernier clic (au lieu de 0,6 s).
//  v71 (11/12/2026) : CORRECTIF chiffres tronqués — l'API Supabase rend au plus 1 000
//    lignes par appel ; sur une année entière, perf_lire en rend ~1 950 (vendeur × site ×
//    mois × VN/VO). La page n'en recevait donc qu'une partie, différente d'un chargement
//    à l'autre (Villiers 2026 : 96 puis 194 affichées pour 332 réelles ; oct.-nov. quasi
//    vides dans la tendance, août absent). Les trois lectures (perf_equipe_tc, perf_lire,
//    vue de repli) passent par lireTout() : pages de 1 000 dans un ordre stable, jusqu'à
//    la dernière.
//  v70 (10/12/2026) : Primes constructeur SIMPLIFIÉ — deux filtres (Année, Périmètre :
//    groupe, marque ou concession dans une seule liste) ; quatre tuiles (Total, VN, VO,
//    APV) ; tableau par concession ouvert d'emblée, un clic sur un montant ouvre le
//    détail (mois par mois ou justificatifs) ; « Manque à gagner » réunit potentiel non
//    capté et AMC inéligibles ; barèmes derrière le bouton ⚙ ; plus de sommaire.
//  v69 (10/12/2026) : Primes constructeur — choix de la MARQUE (Toutes, Toyota, Lexus) :
//    tuiles, tableaux, mois, justificatifs et exports ne portent plus que sur la marque
//    choisie ; date de mise à jour du portail Lexus en vue Lexus ; libellés « groupe »
//    et mentions Toyota (CO2, potentiel) adaptés à la marque.
//  v68 (09/12/2026) : pendant un recalcul, les chiffres restent affichés (grisés) au lieu
//    de laisser place à « Chargement… » (rapports VN, VO, labels, primes, Leads, Process).
//  v67 (09/12/2026) : sélecteur de période réactif — boutons et dates repeints au clic,
//    calcul 0,6 s après le dernier geste, contenu grisé et « Mise à jour… » en attendant.
//  v66 (09/12/2026) : sélecteur de période commun — année, T1 à T4 multi-sélection
//    (semestres), « Toute l'année », ‹ calendrier › ; Q, S et « Depuis 2023 » retirés.
//  v65 (09/12/2026) : accès au Reporting lu en base (reporting_acces) : administrateurs
//    et ouvertures nominatives (reporting_ouverture).
//  v64 (09/12/2026) : Reporting réservé aux administrateurs (rôle 1) pour l'instant ;
//    les autres gardent Facturation, Process et Contrôle de gestion dans Performances.
//  v63 (09/12/2026) : Commandes et livraisons VN — retour à toutes les commandes,
//    grands comptes compris (« dont N grands comptes » sous la tuile).
//  v62 (09/12/2026) : Commandes et livraisons VN — commandes hors vendeurs grands
//    comptes, comme Performances (cg_vn_suivi) ; les grands comptes s'affichent à part.
//  v61 (09/12/2026) : PDF du Reporting refait : sans les commandes de l'écran, période,
//    périmètre et date d'édition en tête, coupures de page entre deux lignes ou deux
//    blocs, pied de page numéroté ; barres de jauge justes ; picto PDF en rouge.
//  v60 (09/12/2026) : correctif — le rapport ouvert restait masqué (page blanche).
//  v59 (09/12/2026) : page « Management › Reporting » (vue reporting, #reporting) :
//    catalogue des rapports (reporting_catalogue, favoris), cadre commun avec
//    export PDF de l'écran et Excel des données détaillées. Performances ne
//    garde que Commandes et Leads ; #facturation, #process et #controle
//    ouvrent le rapport correspondant. Export Excel ajouté à Process.
//  v58 (08/12/2026) : Facturation › « Suivi labels VO » entre VO et VN : le
//    reporting des primes VO Toyota (labels et TIS) du contrôle de gestion,
//    rubrique VO seule. Mêmes droits que les primes (cg_primes_autorise).
//  v56 (08/12/2026) : onglet Facturation (VO facturation, VN commandes et livraisons) :
//    même sélecteur ; plusieurs mois = mois additionnés (réalisé et objectifs),
//    carnet et cumuls d'année au dernier mois de la période.
//  v55 (08/12/2026) : sélecteur de période commun (ticket #56) dans Commandes, Leads,
//    Process et Contrôle de gestion : année, T1-T4, Q1-Q3, S1-S2, « Depuis 2023 »,
//    flèches de mois ‹ › autour du calendrier. Plus de 7 / 30 / 90 jours ni 12 mois.
//  v54 (07/12/2026) : flèches de mois centrées (icônes dessinées, plus de caractères ‹ ›).
//  v53 (07/12/2026) : Commandes — flèches ‹ › de part et d'autre de la période :
//    un clic passe au mois entier précédent ou suivant (mois en cours jusqu'à
//    aujourd'hui ; pas de mois futur).
//  v52 (07/12/2026) : Facturation — le choix VN / VO / Toutes à côté des exports
//    passait pour un filtre de l'écran : il disparaît. L'onglet VN exporte les
//    commandes VN, l'onglet VO a son propre export des commandes BACS VO du mois.
//  v51 (07/12/2026) : ORGANISATION VN / VO (demande de la direction VO).
//    - Correctif : l'onglet « Contrôle de gestion » (et « Facturation ») était
//      visible pour des rôles qui n'y ont pas droit, un style global annulant
//      l'attribut hidden. Il est maintenant réellement masqué.
//    - L'onglet « Ventes » devient « Commandes » (ce qui est signé dans BACS).
//    - Nouvel onglet « Facturation » (encadrement), entre Commandes et Leads :
//        VO : véhicules facturés (DMS) contre l'objectif saisonnalisé du site
//             (Objectifs › VO), mois et cumul de l'année, % Easy, % crédit,
//             pénétration financement, % TIS ; règle de comptage au choix
//             (VoP, + marchands, toutes) ; export Excel au format de la direction VO.
//        VN : commandes et livraisons (AMC Toyota), reste à faire et carnet
//             — déplacé depuis Contrôle de gestion.
//      L'onglet s'ouvre en VO pour un profil VO, en VN sinon.
//    - Commandes, filtre Type = VO : tuiles et colonnes propres au VO (FI
//      contre la cible TFS, Easy, Roole et TIS contre leurs cibles VO) ;
//      PHEV, VU, Kinto et Arval ne s'affichent plus en VO. SQL : perf_lire
//      (objectifs déduits des cibles), perf_facturation_vo.
//  v50 (07/12/2026) : Contrôle de gestion › « Commandes et livraisons VN »
//    (demande du contrôle de gestion). Par mois : commandes VN BACS (règle de
//    Performances) contre l'objectif VN, livraisons = AMC Toyota contre
//    l'objectif AMC de la concession, RESTE À FAIRE des deux, et carnet
//    transmis non livré (livrable dans le mois, en retard, total) pour
//    couvrir le reste à faire. Périmètre dépliable marque › affaire › site ›
//    vendeur. Export Excel des commandes BACS (VN, VO ou toutes) avec date
//    de livraison souhaitée, date limite, date et code AMC, ou du carnet non
//    livré. SQL : cg_vn_suivi, cg_commandes_export.
//  v49 (03/12/2026) : Contrôle de gestion — PÉRIMÈTRE DÉPLIABLE comme le
//    dashboard direction groupe. Suivi facturation VoP : groupe › marque ›
//    affaire › site › vendeur (vendeur DBS rapproché du compte One Data par
//    son nom, objectif VO individuel quand il existe ; un clic sur un vendeur
//    filtre les factures). Primes constructeur : concession › site › vendeur ;
//    les montants officiels Toyota (mois, ajustement trimestriel, CO2) sont
//    répartis au prorata des véhicules éligibles (AMC éligibles VN, labels et
//    TIS VO) selon le bon de commande du VIN ; APV et reliquats restent en
//    « non réparti » sous la concession. SQL : cg_primes_perimetre, cg_vop.
//    Onglet Primes ouvert au contrôle de gestion (visible_pour).
//  v48 (02/12/2026) : Primes constructeur — barèmes Toyota saisis par année
//    (od_bronze.prime_bareme, cg_primes_bareme_enregistrer / _copier), potentiel
//    et captation (palier maximum × volume réel), AMC VN inéligibles valorisés,
//    et page en VOLETS repliables : sommaire en tête, volet replié = une ligne
//    vivante (chiffres clés + mini-histogramme), état mémorisé par poste.
//  v47 (02/12/2026) : Primes constructeur — % de réalisation Toyota en pastille
//    vert (≥ 100 %), orange (seuil de déclenchement 87 % à 99 %) ou rouge
//    (< 87 %), aussi dans la vue « Toutes » (par concession et par mois).
//  v46 (02/12/2026) TEAM COLIN : Contrôle de gestion › « Primes constructeur »
//    (demande du contrôle de gestion). Primes Toyota VN, VO et APV par concession,
//    trimestre et mois, lues toutes les heures sur le portail Toyota « Suivi
//    Performance Commerciale » par le robot de la VM (one-data-ingest,
//    commande primes). Montants de Toyota tels quels, jamais recalculés ;
//    justificatifs Toyota (AMC, TIS, KINTO, TFS, labels) consultables et
//    exportables. SQL : cg_primes, cg_primes_detail. Sites Toyota seulement.
//    PHASE DE TEST : l'onglet n'apparaît qu'aux comptes listés dans
//    od_bronze.prime_source.visible_pour (cg_primes_autorise) ; il s'ouvre au
//    contrôle de gestion en passant cette colonne à NULL, sans republier.
//  v45 (27/11/2026) : suivi facturation VoP — objectifs de commandes VO des
//    sites (OBJECTIF, somme des objectifs individuels) contre les VoP
//    facturés : barre d'avancement + rythme attendu (jours lun-sam), par
//    groupe, site et mois (demande du contrôle de gestion).
//  v44 (27/11/2026) TEAM COLIN : Contrôle de gestion › « Suivi facturation
//    VoP » (demande du contrôle de gestion). Factures VO DBS hors ventes inter-groupe,
//    marchands (VoM) et casses, par mois, site et vendeur ; acheteurs pro à
//    classer, reclassement d'un client, export Excel. SQL : cg_vop,
//    cg_client_classer, cg_client_liste.
//  v43 (26/11/2026) : contrôle des financements borné aux commandes créées
//    depuis la synchronisation BACS ↔ EPOS (cg_config.financement_depuis,
//    18/11/2026) — avant, la vérité était dans DBS.
//  v42 (26/11/2026) TEAM COLIN : vue « Contrôle de gestion » (demande du
//    contrôle de gestion), réservée aux administrateurs et directeurs de groupe. Deux
//    contrôles BACS ↔ DBS : commandes transmises TFR / validées / clôturées
//    dont le véhicule est encore disponible dans DBS, et qualité de la saisie
//    des financements DBS (produit, organisme, montant) face à la commande
//    BACS. Suivi par site, export Excel, notification des vendeurs, chefs des
//    ventes et secrétaires commerciales. #controle ouvre la vue.
//  v41 (24/11/2026) : « Qui est en avance, qui est en retard » suit le niveau
//    du périmètre, comme « Atteinte par… » : tout le groupe → par marque
//    (réseau), une marque → par affaire, une affaire → par site, un site →
//    par vendeur. Un niveau à un seul élément est sauté.
//  v40 (24/11/2026) TEAM COLIN : objectifs Roole et Accessoires HT, posés
//    dans la page Objectifs (taux × commandes du vendeur). Roole passe en KPI
//    à objectif (volume / objectif, couleur au rythme, % des cdes conservé) ;
//    Accessoires HT affiche « réalisé / objectif » en euros quand un objectif
//    existe, et l'export Excel gagne sa colonne objectif. L'objectif FI vient
//    désormais de la saisie (repli : moitié des cdes hors loueurs) via la vue.
//  v39 (23/11/2026) : vue Process — filtre Univers VN + VO / VN / VO.
//  v38 (23/11/2026) : vue Process — note d'exclusions mise à jour (appels
//    entrants de sociétés, fiches de test, salariés du groupe).
//  v37 (19/11/2026) : vue Process — sélection de périmètre comme les ventes :
//    arbre réseau → affaire → site → vendeur, clic = filtre de toute la vue,
//    « clients › » sur un vendeur = sa liste de clients sans devis.
//  v36 (18/11/2026) : vue Process remise à plat sur des règles simples —
//    client croisé, avec devis / sans devis, taux = avec ÷ croisés, devis
//    sans relance. Plus de délai d'attente de 7 jours ni d'indicateurs
//    secondaires ; la règle est affichée en tête de vue.
//  v35 (18/11/2026) : colonne « Avec devis » = tous les clients qui ont un
//    devis (contacts récents compris) ; « sans devis » séparé entre contacts
//    de plus de 7 jours et contacts récents. Le taux reste jugé à 7 jours.
//  v34 (18/11/2026) : taux de devis jugé sur les seuls contacts de plus de
//    7 jours (un contact récent avec devis faisait monter le taux à 100 %
//    sur 7 jours) ; « jour même » rapporté à tous les clients avec devis.
//  v33 (18/11/2026) : vue PROCESS (Team Colin) — respect des process : taux de
//    devis BACS des clients croisés (leads contactés, appels entrants > 1 min,
//    rendez-vous en concession), devis le jour même, devis dormants, devis →
//    commande ; classement par vendeur et panneau des clients sans devis.
//    Une fonction SQL propre au tenant : perf_process_devis(). Bascule
//    « Ventes | Leads | Process » ; #process dans l'adresse ouvre la vue.
//  v32 (17/11/2026) : vue LEADS — filtre VN / VO (VN + VO, VN, VO) dans la
//    barre, à côté de la période et du périmètre. perf_leads(…, p_univers) ;
//    classement des leads identique au lead management (lead_univers).
//  v31 (02/11/2026) : tuiles au design One Data (fond bleu très pâle, sans
//    bordure ni ombre, coins 8 px, chiffres en bleu, aucun rouge ni beige).
//    Liseré bleu à gauche au survol, seulement sur une tuile cliquable ;
//    la tuile choisie garde son liseré en bleu foncé.
//  v30 (29/10/2026) : LEXUS SANS VU NI ARVAL. Les concessions Lexus ne
//  vendent pas de véhicules utilitaires et ne travaillent pas avec Arval :
//  quand tout le périmètre affiché est Lexus, les colonnes VU et Arval
//  disparaissent (tableau, cartes du haut, graphiques). Sur un périmètre
//  mixte, elles restent pour Toyota et les lignes Lexus affichent « — ».
//  v29 (29/10/2026) : sélecteur de dates identique à celui de la gestion des
//  ventes. Vue Leads : les raccourcis restent (7 jours… 90 jours) et, à droite,
//  le bouton « 📅 du → au » ouvre le calendrier (deux clics) à la place du
//  libellé « du … au … ». Vue Ventes : même dessin exact (bouton et calendrier).
//  v28 (27/10/2026) : la barre du haut (topnav v35, menu « Leads ») ouvre la
//  page directement sur la vue Leads ou Ventes (window.__odPerfVue).
//  v27 (27/10/2026) : onglet « Leads » (Team Colin). Les indicateurs du lead
//  management quittent l'écran de travail pour la page Performances : six
//  chiffres clés avec leur tendance, l'entonnoir lead → contact → RDV →
//  commande, les leads jour par jour, « la rapidité paie » (conversion par
//  délai de premier contact), la carte des arrivées jour × heure, puis les
//  tableaux par source, par vendeur, par site et le plateau VROOM. Une seule
//  fonction SQL : perf_leads(deb, fin, sites). Bascule « Ventes | Leads » en
//  tête de page ; #leads dans l'adresse ouvre directement l'onglet Leads.
//  v26 (26/10/2026) : le comparateur n'affiche plus les deux indicateurs
//  internes (commandes hors loueurs, financements) en lignes sans titre.
//  v25 (26/10/2026) : pastille « Clôturée » pour les commandes clôturées dans
//  BACS, comme dans le kanban.
//  v20 (07/10/2026) RECETTE TEAM COLIN — le site choisi dans la topnav est
//    suivi meme quand il n'a aucune ligne sur la periode (il etait ignore et
//    la page restait sur le site precedent). Voir adoptBusSelectionPerf.
//
//  v4.13 (30/09/2026) TEAM COLIN — LE VENDEUR VOIT SON ÉQUIPE
//    La vue des performances est bornée par propale_visible_user_ids() : un
//    vendeur n'y trouvait que sa propre ligne, sans pouvoir se situer. Pour lui
//    seul, le module lit maintenant perf_equipe_tc(), qui rend les chiffres de
//    TOUS les vendeurs de ses sites — et retire les identifiants de dossiers de
//    ses collègues : il voit leurs résultats, jamais leurs affaires.
//    Sa ou ses lignes portent un liseré, une pastille « vous », et l'arbre
//    s'ouvre déplié jusqu'à elles.
//
//  v4.12 (28/09/2026) TEAM COLIN — refonte de la lecture de la grille :
//   · deux vues au lieu de treize colonnes — « Pilotage » (ce qui porte un
//     objectif) et « Mix produit » (ce qui décrit la vente). Le défilement
//     horizontal emportait la colonne des noms : elle est désormais figée.
//   · une cellule = un chiffre et un fond. Le pourcentage et la barre
//     répétaient ce que la couleur dit déjà.
//   · le chiffre se compare à l'objectif du MOIS ENTIER ; seule la couleur
//     tient compte du rythme écoulé (orange en deçà de 80 % de ce rythme).
//   · colonne « Reste à faire » : le nombre de commandes à aller chercher.
//   · vendeurs classés par reste à faire, les sans-objectif en fin de liste.
//   · clic sur un chiffre : panneau à gauche, les commandes empilées en cartes
//     identiques à celles du kanban (mêmes pastilles BACS, mêmes gestes —
//     fiche client, consultation en surcouche, renvoi vers BACS).
//   · KPI Gravage renommé « Roole » : le gravage a été remplacé par le Pack
//     Roole courant 2025.
//  v4.13 (28/09/2026) TEAM COLIN :
//   · les commandes sont rattachées au mois de leur CRÉATION dans BACS et non
//     de leur passage en gagnée (bdc_attributs_tc_cache.jour_creation).
//   · colonnes de pilotage : Cde, Cde part., Cde pro, FI, LOA/Easy, Roole,
//     PHEV/EV, VU, Kinto, Arval, puis le reste à faire. Le mix ne garde que
//     VD/VK, Pack Premium, Reprises et les accessoires.
//   · FI : les loueurs sortent du calcul, l'objectif vaut la moitié des
//     commandes réalisées hors loueurs et n'est plus saisi.
//   · sans objectif, une cellule n'est plus jamais verte — un Kinto isolé
//     faisait passer Kinto ET Arval pour atteints.
//   · la consultation s'ouvre DEVANT le panneau (z-index 10050 contre 9999) :
//     à 2000, valeur reprise du kanban, elle passait derrière la pile de cartes.
//  Les autres tenants gardent strictement le comportement précédent.
//  v4.5 (22/09/2026) PROFIL TEAM COLIN : sur le tenant onedata-teamcolin
//  (ref ieztupavcdnubmpbjvuq), le module lit v_performances_tc et affiche les
//  KPI du reporting « COMMANDE 2026 » des chefs des ventes (Cde, Pro,
//  PHEV/EV, FI, VU, Kinto, Arval + dont VD/VK, LOA/Easy, Pack Premium,
//  Gravage, Reprises, Accessoires HT). Tous les autres tenants gardent
//  strictement le comportement v4.4 (v_performances_v2, 5 KPI).
//  Forçage manuel pour tester ailleurs : window.__OD_PERF_PROFILE__ = 'teamcolin'
//  v4.8 (25/09/2026) : sélecteur « Réseau / Grands comptes / Tous » sur le
//  profil Team Colin. Les ventes sociétés sont volontairement hors du suivi du
//  chef des ventes : elles sont désormais isolables au lieu d'être noyées dans
//  des totaux sans objectif en face. Le segment vient de la colonne `segment`
//  de v_performances_tc, alimentée par la table vendeur_segment.
//  v4.9 (25/09/2026) : le graphique d'atteinte juge chaque vendeur sur SON
//  objectif. Un vendeur société n'a pas d'objectif de commandes mais un
//  objectif Pro : il était affiché « sans objectif », il l'est désormais sur
//  Pro, avec l'indicateur retenu en suffixe de son nom.
//  v4.10 (25/09/2026) : en vue « Grands comptes », aucun objectif n'existe —
//  les deux graphiques du haut passent en volumes (« Volume par indicateur »
//  et « Commandes par vendeur ») au lieu d'afficher des barres vides.
//  v4.11 (25/09/2026) : correctif export Excel — `await` manquant sur
//  getUserJwt, l'appel à export-xslx partait avec un en-tête d'autorisation
//  invalide (HTTP 401). Bug présent sur tous les tenants.
//  (la vue v_performances_tc doit alors exister sur le tenant).
//  Rendu dans __anchor ; SUPABASE_URL/clé/JWT via ctx (tenant + session runtime) ;
//  gardes arguments.callee et ensureRenderedPerf retirés (le loader possède le
//  cycle de vie). User via socle oropraUser. VAR_SITES partagé avec objectifs.
// ============================================================================
// ============================================================================
// PERFORMANCES ÉQUIPE v4 — Arbre hiérarchique navigable (marque>affaire>site>vendeur)
//  v4.3 RESPONSIVE :
//   - tableau-arbre dans un conteneur à scroll horizontal interne (.pf-tree-wrap)
//     -> il ne pousse plus la page en largeur ; min-width sur l'arbre en étroit ;
//   - barre d'outils resserrée, résumé qui passe à la ligne ;
//   - popup détail scrollable sur les 2 axes (tableau à colonnes fixes) ;
//   - calendrier borné à la largeur de l'écran ;
//   - repli .perf-narrow : règles mobiles déclenchées par la largeur RÉELLE de
//     #perf-root (ResizeObserver), en plus des @media (l'aperçu WeWeb peut
//     évaluer @media en largeur desktop).
//   PRÉREQUIS : le conteneur de section de la page doit être en width:100%
//   (comme corrigé sur Pipe commercial), sinon #perf-root reste large et déborde.
// ============================================================================

OD.define('performances', {
  async mount(__anchor, ctx) {
  // v27 : deux vues, « Ventes » (le module historique) et « Leads ».
  const __estTC = window.__OD_PERF_PROFILE__ === 'teamcolin'
    || String((ctx.tenant || {}).supabase_url || '').indexOf('ieztupavcdnubmpbjvuq') !== -1;
  let __leadsHote = null, __bascule = null, __ventesHote = null, __processHote = null, __controleHote = null, __factHote = null;
  if (__estTC) {
    const d0 = __anchor.ownerDocument || document;
    __anchor.innerHTML = '';
    __bascule = d0.createElement('div'); __bascule.className = 'pl-bascule'; __bascule.setAttribute('role', 'tablist');
    // v59 : Facturation, Process et Contrôle de gestion sont passés dans Management › Reporting.
    __bascule.innerHTML = '<button type="button" role="tab" data-vue="ventes">Commandes</button><button type="button" role="tab" data-vue="leads">Leads</button>';
    __ventesHote = d0.createElement('div');
    __leadsHote = d0.createElement('div'); __leadsHote.className = 'pl-root';
    __processHote = d0.createElement('div'); __processHote.className = 'pl-root';
    __controleHote = d0.createElement('div'); __controleHote.className = 'pl-root';
    __factHote = d0.createElement('div'); __factHote.className = 'pl-root';
    __anchor.appendChild(__bascule); __anchor.appendChild(__ventesHote); __anchor.appendChild(__factHote); __anchor.appendChild(__leadsHote); __anchor.appendChild(__processHote); __anchor.appendChild(__controleHote);
    __anchor = __ventesHote;
  }
  __anchor.id = 'perf-root';

  const SUPABASE_URL = ctx.tenant.supabase_url;
  function getSupabaseKey() { return ctx.tenant.supabase_anon_key; }
  let SUPABASE_KEY = getSupabaseKey();

  const VAR_DATA = 'ee5d0c01-f520-403c-b8bd-ae471c0ac279';
  // PERIODE — remplace les variables WeWeb cf3d0b4f-… et 66b387eb-…, qui
  // n'existent plus dans le projet. Le socle les servait localement en
  // journalisant une erreur A CHAQUE ECRITURE (3 lignes rouges par
  // chargement de page). Verifie le 12/08/2026 : aucun autre module ne les
  // lit, elles ne servaient que de stockage d'etat interne a ce module.
  //
  // Le stockage vit sur window et non dans une variable de module : il doit
  // survivre au demontage/remontage de l'ancre, sinon la periode choisie
  // serait reinitialisee a chaque aller-retour sur la page.
  const PERIODE = (window.__OD_PERF_PERIODE__ =
    window.__OD_PERF_PERIODE__ || { deb: '', fin: '' });
  const getPeriode = (k) => PERIODE[k] ?? '';
  const setPeriode = (k, v) => { PERIODE[k] = v; };
  const WF_REFETCH = '8d167d39-be55-45de-940b-78657d7f400d';
  const VAR_SITES = '95f3e5dc-e760-4506-84d8-070c65b3cb07';
  const VAR_CLIENT = '55490583-c88b-4748-916e-4d203db07742';

  const doc = __anchor.ownerDocument || document;
  function getRoot() { return __anchor; }
  try { window.__perfVer = 'v45-teamcolin'; } catch (e) { }

  // --- PROFIL TENANT -----------------------------------------------------------
  // Team Colin est reconnu par la ref de son projet Supabase (source sûre), ou
  // par un slug si le loader en fournit un. Aucun autre tenant n'est concerné.
  const TC_REF = 'ieztupavcdnubmpbjvuq';
  const IS_TC = (function () {
    try {
      if (window.__OD_PERF_PROFILE__ === 'teamcolin') return true;
      const t = ctx.tenant || {};
      if (String(t.supabase_url || '').indexOf(TC_REF) !== -1) return true;
      const slug = String(t.slug || t.code || t.tenant_slug || t.name || '').toLowerCase().replace(/[^a-z]/g, '');
      return slug === 'teamcolin';
    } catch (e) { return false; }
  })();
  const PERF_VIEW = IS_TC ? 'v_performances_tc' : 'v_performances_v2';

  // --- Bus de site (oropra-site-bus.js) ----------------------------------------
  function siteBus() {
    try { const w = wwLib.getFrontWindow(); if (w && w.oropraSite) return w.oropraSite; } catch (e) { }
    return window.oropraSite || null;
  }

  // Données : relues dynamiquement (la collection peut se charger après ce script en prod).
  const sb = ctx.supabase;
  let allRawData = [];
  // Périmètre : dérivé directement de v_mon_perimetre (ne dépend plus de VAR_SITES,
  // qui n'est plus alimentée de façon fiable depuis la migration). Self-sufficient.
  let perimSites = [];
  // Le périmètre d'un utilisateur ne change pas pendant qu'il regarde la page.
  // Il était pourtant relu à chaque montage du module — trois fois au
  // démarrage, d'après le HAR du 05/10/2026. Une lecture en vol est partagée,
  // et le résultat est gardé pour la durée de la session de la page.
  // LE CACHE VIT SUR LA FENETRE, PAS DANS LE MODULE.
  // Mesure du 05/10/2026 : la page monte performances.js DEUX FOIS — le HAR
  // montre le module, les assets WeWeb de la page et jusqu'au favicon chargés
  // en double. Deux instances, donc deux jeux de variables : un cache local au
  // module ne voit pas l'autre instance et chacune repart en base. Le cache est
  // donc posé sur la fenêtre de front, que les deux instances partagent.
  function cache() {
    try {
      const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
      if (!w.__perfCache) w.__perfCache = { enVol: null, cle: '', dernier: { cle: '', t: 0 },
                                            perimEnVol: null, perimPour: null };
      return w.__perfCache;
    } catch (e) {
      if (!window.__perfCache) window.__perfCache = { enVol: null, cle: '', dernier: { cle: '', t: 0 },
                                                      perimEnVol: null, perimPour: null };
      return window.__perfCache;
    }
  }

  async function loadPerimeter() {
    const me = (((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser) || {};
    if (me.ID_User == null) return perimSites;
    const C = cache();
    // Une instance a déjà le périmètre : on le reprend tel quel.
    if (C.perimPour === me.ID_User && Array.isArray(C.perimSites) && C.perimSites.length) {
      perimSites = C.perimSites;
      return perimSites;
    }
    if (C.perimEnVol && C.perimPour === me.ID_User) {
      perimSites = await C.perimEnVol;
      return perimSites;
    }
    C.perimPour = me.ID_User;
    C.perimEnVol = (async () => {
      try {
        const { data, error } = await sb.from('v_mon_perimetre').select('id_site').eq('viewer_id_user', me.ID_User);
        if (error) { console.error('[perf] v_mon_perimetre', error); C.perimPour = null; return perimSites; }
        const arr = [...new Set((data || []).map(r => Number(r.id_site)).filter(n => !isNaN(n)))];
        if (arr.length) { perimSites = arr; C.perimSites = arr; } else { C.perimPour = null; }
        return perimSites;
      } finally { C.perimEnVol = null; }
    })();
    return C.perimEnVol;
  }
  // FOLD : requête directe v_performances_v2 (dates + sites du périmètre) au lieu
  // de fetcher col_performances_equipe via workflow puis lire une variable.
  // Le rôle de celui qui regarde : la lecture de la vue est bornée par
  // propale_visible_user_ids(), donc un VENDEUR ne verrait que sa propre ligne
  // et n'aurait aucun moyen de se situer. Pour lui seul, on passe par
  // perf_equipe_tc(), qui rend les chiffres de tous les vendeurs de ses sites
  // — et retire les identifiants de dossiers des collègues.
  function monIdUser() {
    try {
      const me = (((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser) || {};
      return me.ID_User == null ? null : Number(me.ID_User);
    } catch (e) { return null; }
  }
  function monRole() {
    try {
      const me = (((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser) || {};
      const r = me.ID_Role != null ? me.ID_Role : me.id_role;
      return r == null ? null : Number(r);
    } catch (e) { return null; }
  }
  // Vue personnelle pour tout rôle non manager (vendeur, opérateur plateau) :
  // miroir de public.role_est_manager(), 04/10/2026.
  const EST_VENDEUR = () => { const r = monRole(); return r != null && ![1, 2, 3, 5, 6, 7, 8, 9].includes(r); };

  // --- LE CHARGEMENT ----------------------------------------------------------
  // Mesuré le 05/10/2026 sur un HAR : la page lançait TROIS fois la même
  // requête, à la milliseconde et au corps près, pour 1,4 s cumulée. Le module
  // se remonte plusieurs fois au démarrage (bus de site, utilisateur connecté,
  // re-rendu WeWeb) et rien ne retenait les appels. Une requête en vol est
  // désormais partagée, et son résultat est gardé une seconde : les montages
  // en rafale se servent du même aller-retour.
  const TTL_MS = 1000;

  // v71 : l'API rend au plus 1 000 lignes par appel (réglage max-rows de
  // PostgREST). Sur une année, perf_lire en rend près de 2 000 : on lit donc
  // par pages, triées sur une clé stable (sans tri, deux pages peuvent se
  // chevaucher ou laisser des trous), jusqu'à une page incomplète.
  const PAGE_PERF = 1000;
  async function lireTout(fabrique) {
    const tout = [];
    for (let de = 0; ; de += PAGE_PERF) {
      const { data, error } = await fabrique()
        .order('date_mois', { ascending: true })
        .order('id_site', { ascending: true })
        .order('id_user', { ascending: true })
        .order('vn_vo', { ascending: true })
        .range(de, de + PAGE_PERF - 1);
      if (error) return { data: null, error };
      const lot = Array.isArray(data) ? data : [];
      tout.push.apply(tout, lot);
      if (lot.length < PAGE_PERF) return { data: tout, error: null };
      if (de > 200000) return { data: tout, error: null }; // garde-fou
    }
  }

  async function loadPerfData(deb, fin) {
    if (!perimSites.length) await loadPerimeter();
    const d = String(deb).slice(0, 10), f = String(fin).slice(0, 10);
    const cle = d + '|' + f + '|' + perimSites.slice().sort().join(',');

    const C = cache();
    if (C.enVol && C.cle === cle) { allRawData = await C.enVol; return allRawData; }
    if (C.dernier.cle === cle && (Date.now() - C.dernier.t) < TTL_MS && C.donnees) {
      allRawData = C.donnees;
      return allRawData;
    }

    C.cle = cle;
    C.enVol = (async () => {
      try {
        if (IS_TC && EST_VENDEUR()) {
          const { data, error } = await lireTout(() => sb.rpc('perf_equipe_tc', { p_deb: d, p_fin: f }));
          if (!error) { allRawData = data || []; return allRawData; }
          // La fonction peut manquer sur un tenant non migré : on retombe alors
          // sur la vue, c'est-à-dire sur l'ancien comportement, plutôt que sur
          // du vide.
          console.warn('[perf] perf_equipe_tc indisponible, repli sur la vue', error);
        }
        // perf_lire porte les bornes de date et les descend jusqu'au cache des
        // attributs, où un index les attend. La vue, elle, agrégeait tout
        // l'historique avant de jeter ce qui sortait de la période : 518 ms
        // pour six lignes, contre 244 ms maintenant. Le repli sur la vue reste
        // en place pour un tenant qui n'a pas encore la fonction.
        if (IS_TC) {
          // v72 : un seul appel (jsonb), puis repli paginé si la fonction manque.
          let { data, error } = await sb.rpc('perf_lire_tout', { p_deb: d, p_fin: f });
          if (error || !Array.isArray(data)) {
            if (error) console.warn('[perf] perf_lire_tout indisponible, repli paginé', error);
            ({ data, error } = await lireTout(() => sb.rpc('perf_lire', { p_deb: d, p_fin: f })));
          }
          if (!error) {
            allRawData = (perimSites.length && Array.isArray(data))
              ? data.filter(r => perimSites.indexOf(Number(r.id_site)) >= 0)
              : (data || []);
            return allRawData;
          }
          console.warn('[perf] perf_lire indisponible, repli sur la vue', error);
        }
        const { data, error } = await lireTout(() => {
          let q = sb.from(PERF_VIEW).select('*').gte('date_mois', d).lte('date_mois', f);
          if (perimSites.length) q = q.in('id_site', perimSites);
          return q;
        });
        if (error) { console.error('[perf] ' + PERF_VIEW, error); return allRawData; }
        allRawData = data || [];
        return allRawData;
      } finally {
        C.enVol = null;
        C.donnees = allRawData;
        C.dernier = { cle: cle, t: Date.now() };
      }
    })();
    return C.enVol;
  }
  function refreshRawData() { return allRawData; } // FOLD : data en mémoire

  // --- État -------------------------------------------------------------------
  const state = window.__perf || {};
  if (state.vnvo === undefined) state.vnvo = 'ALL';   // ALL | VN | VO
  if (state.segment === undefined) state.segment = 'reseau';  // reseau | grand_compte | ALL
  if (state.mois === undefined) state.mois = 'ALL';   // ALL | 'YYYY-MM'
  if (state.selection === undefined) state.selection = { level: 'all', key: null, label: 'Tout le périmètre' };
  // Un vendeur s'ouvre déplié sur son équipe : sans cela il arrive sur la vue
  // groupe et doit ouvrir trois niveaux avant de se voir.
  if (state.deplieMoi === undefined) state.deplieMoi = false;
  if (state.expanded === undefined) state.expanded = {};
  if (state.busSite === undefined) state.busSite = null;
  if (state.busSelPending === undefined) state.busSelPending = true;
  if (state.compare === undefined) state.compare = { active: false, items: [] };  // comparateur
  if (state.vueTC === undefined) state.vueTC = 'pilotage';   // Team Colin : pilotage | mix
  window.__perf = state;

  const viewerIdUser = allRawData[0]?.viewer_id_user || null;

  // Déplie l'arbre jusqu'à la ligne du vendeur connecté, une seule fois.
  function deplierJusquAMoi(rows) {
    if (state.deplieMoi || !EST_VENDEUR()) return;
    const id = monIdUser(); if (id == null) return;
    const r = (rows || []).find(x => String(vendeurId(x)) === String(id));
    if (!r) return;
    const rk = 'r:' + (r.RESEAU || '__sr');
    const ak = rk + '|a:' + (r.AFFAIRE || '__sa');
    const sk = ak + '|s:' + (r.id_site);
    state.expanded[rk] = true; state.expanded[ak] = true; state.expanded[sk] = true;
    state.deplieMoi = true;
  }
  // (périmètre : voir perimSites, dérivé de v_mon_perimetre)

  // --- Synchronisation avec le bus ---------------------------------------------
  function applyBusSitePerf(siteId) {
    const st = window.__perf; if (!st) return;
    const id = siteId != null ? String(siteId) : null;
    if (id == null) return;
    const changed = st.busSite !== id;
    st.busSite = id;
    if (changed) st.busSelPending = true;
    adoptBusSelectionPerf();
    if (window.__renderPerf) window.__renderPerf();
  }
  // Focalise la sélection sur le site du bus (niveau 'site'), ancêtres dépliés.
  function adoptBusSelectionPerf() {
    const st = window.__perf; if (!st || !st.busSelPending) return;
    if (st.busSite == null) return;
    let row = (allRawData || []).find(r => String(r.id_site) === String(st.busSite));
    // v20 (07/10/2026) : un site SANS LIGNE sur la periode (aucune commande ni
    // objectif, ex. MEAUX du 01 au 07/10) etait ignore : la topnav affichait
    // MEAUX, la page restait sur le site precedent sans le dire. Le libelle et
    // la branche viennent alors du bus ; les indicateurs tombent a zero, et
    // les lignes du site s'afficheront d'elles-memes si les donnees arrivent.
    if (!row) {
      const b = siteBus();
      const s = b && b.getSites ? (b.getSites() || []).find(x => String(x.id_site) === String(st.busSite)) : null;
      if (!s) return;                       // bus pas encore pret (retente au render)
      row = { id_site: s.id_site, SITE: s.site, RESEAU: s.reseau, AFFAIRE: s.affaire };
    }
    st.busSelPending = false;
    st.selection = { level: 'site', key: String(row.id_site), label: row.SITE || ('Site ' + row.id_site) };
    const rKey = 'r:' + (row.RESEAU || '__sr');
    const aKey = rKey + '|a:' + (row.AFFAIRE || '__sa');
    st.expanded[rKey] = true;
    st.expanded[aKey] = true;
  }
  (function bindPerfBus(tries) {
    tries = tries || 0;
    const b = siteBus();
    if (!b) { if (tries < 120) setTimeout(() => bindPerfBus(tries + 1), 250); return; }
    if (window.__perfBusBound) {
      const id = b.getSiteId();
      if (id != null) applyBusSitePerf(id);   // réexécution : simple recalage
      return;
    }
    window.__perfBusBound = true;
    b.onChange(({ siteId }) => applyBusSitePerf(siteId));
  })();

  // --- KPIs -------------------------------------------------------------------
  // mode 'obj'  : réalisé / objectif (comportement historique, inchangé)
  // mode 'taux' : volume sans objectif, affiché en % des commandes
  // mode 'euro' : montant cumulé (€ HT), avec moyenne par commande
  // pen        : sur un KPI à objectif, ajoute la pénétration « % des cdes »
  const KPIS_STD = [
    { r: 'commandes_realisees', o: 'objectif_commandes', label: 'Commandes', mode: 'obj' },
    { r: 'financements_realises', o: 'objectif_financements', label: 'Financement', mode: 'obj' },
    { r: 'waxoyls_realises', o: 'objectif_waxoyl', label: 'Waxoyl', mode: 'obj' },
    { r: 'contrats_service_realises', o: 'objectif_contrat_service', label: 'CS', mode: 'obj' },
    { r: 'gravages_realises', o: 'objectif_gravage', label: 'Gravage', mode: 'obj' }
  ];
  // Team Colin — ordre et libellés du reporting « COMMANDE 2026 » (onglet Total).
  // Objectifs Cde et FI : table OBJECTIF ; Pro, PHEV/EV, VU, Kinto, Arval : objectif_kpi.
  const KPIS_TC = [
    // L'objectif de commandes saisi dans Objectifs porte les PARTICULIERS ;
    // celui des PRO vit dans objectif_kpi. La colonne totale additionne les
    // deux — c'est la vue qui fait la somme, pas le module.
    { r: 'commandes_realisees', o: 'objectif_commandes', label: 'Cde', mode: 'obj', vue: 'pilotage' },
    { r: 'part_realises', o: 'objectif_part', label: 'Cde part.', mode: 'obj', pen: true, vue: 'pilotage' },
    { r: 'pro_realises', o: 'objectif_pro', label: 'Cde pro', mode: 'obj', pen: true, vue: 'pilotage' },
    // FI : les loueurs (Kinto, Arval) ne relèvent pas du financement vendu par
    // la concession. Ils sortent du numérateur comme du dénominateur, et
    // l'objectif vaut la moitié des commandes réalisées hors loueurs — il est
    // calculé par la vue, plus saisi.
    // « derive » : cet objectif n'est pas saisi, il vaut la moitie des
    // commandes hors loueurs. Il doit donc etre agrege sur le MEME perimetre
    // que le realise qu'on lui oppose — encadrement compris. Sans cela on
    // comparait 29 financements (vendeurs + encadrement) a 43 (vendeurs
    // seuls) : 67 % affiches pour 62 % reels, et un total de perimetre qui ne
    // valait plus la somme de ses sites.
    { r: 'financements_hors_loueur', o: 'objectif_financements', label: 'FI', mode: 'obj',
      pen: true, penDen: 'commandes_hors_loueur', derive: true, vue: 'pilotage' },
    { r: 'loa_realises', label: 'LOA / Easy', mode: 'taux', pen: true, vue: 'pilotage', univ: 'VN' },
    // v51 : en VO, Easy et TIS portent un objectif déduit des cibles VO de
    // l'année (Objectifs › VO › Cibles). easy_realises = loa_realises, sous un
    // autre nom pour ne pas compter deux fois la même colonne.
    { r: 'easy_realises', o: 'objectif_easy', label: 'Easy', mode: 'obj', pen: true, vue: 'pilotage', univ: 'VO' },
    { r: 'tis_realises', o: 'objectif_tis', label: 'TIS', mode: 'obj', pen: true, derive: true, vue: 'pilotage', univ: 'VO' },
    // Roole et accessoires : objectifs calculés dans la page Objectifs (taux ×
    // commandes du vendeur, 24/11/2026). Sans objectif saisi, la cellule
    // garde le volume et le % des commandes, comme avant.
    { r: 'gravages_realises', o: 'objectif_roole', label: 'Roole', mode: 'obj', pen: true, vue: 'pilotage' },
    { r: 'phev_ev_realises', o: 'objectif_phev_ev', label: 'PHEV / EV', mode: 'obj', vue: 'pilotage', univ: 'VN' },
    { r: 'vu_realises', o: 'objectif_vu', label: 'VU', mode: 'obj', vue: 'pilotage', univ: 'VN' },
    { r: 'kinto_realises', o: 'objectif_kinto', label: 'Kinto', mode: 'obj', vue: 'pilotage', univ: 'VN' },
    { r: 'arval_realises', o: 'objectif_arval', label: 'Arval', mode: 'obj', vue: 'pilotage', univ: 'VN' },
    { r: 'vdvk_realises', label: 'dont VD/VK', mode: 'taux', vue: 'mix' },
    { r: 'pack_premium_realises', label: 'Pack Premium', mode: 'taux', vue: 'mix' },
    { r: 'reprises_realises', label: 'Reprises', mode: 'taux', vue: 'mix' },
    { r: 'accessoires_ht', o: 'objectif_accessoires', label: 'Accessoires HT', mode: 'euro', vue: 'mix' },
    // Agrégés mais jamais affichés : ils servent de dénominateur au taux de
    // financement et au calcul de l'objectif.
    { r: 'commandes_hors_loueur', label: '', mode: 'interne', vue: 'aucune' },
    { r: 'financements_realises', label: '', mode: 'interne', vue: 'aucune' }
  ];
  const KPIS = IS_TC ? KPIS_TC : KPIS_STD;
  const KPIS_OBJ = KPIS.filter(k => k.mode === 'obj');
  // Treize colonnes dans une seule grille imposaient un défilement horizontal
  // qui emportait la colonne des noms : on ne savait plus de qui on parlait.
  // Chez Team Colin la grille se lit donc en deux temps — « Pilotage », ce qui
  // porte un objectif, et « Mix produit », ce qui décrit la vente.
  // --- LEXUS : NI VU NI ARVAL (29/10/2026) -------------------------------------
  // Ces deux indicateurs n'existent que chez Toyota. Un périmètre entièrement
  // Lexus ne les affiche pas ; dans un périmètre mixte, la cellule d'un nœud
  // Lexus (site, vendeur…) affiche « — » au lieu d'un zéro qui ressemblerait
  // à un retard.
  const KPI_TOYOTA_SEUL = IS_TC ? ['vu_realises', 'arval_realises'] : [];
  function estLexus(r) { return String((r && r.RESEAU) || '').trim().toUpperCase() === 'LEXUS'; }
  function lexusSeul(rows) { return KPI_TOYOTA_SEUL.length > 0 && Array.isArray(rows) && rows.length > 0 && rows.every(estLexus); }
  // v51 : un indicateur « VO » ne s'affiche qu'avec le filtre Type = VO ; un
  // indicateur « VN » (PHEV, VU, Kinto, Arval, LOA en taux) disparaît en VO.
  function selonUnivers(list) { const t = state.vnvo; return list.filter(k => !k.univ || (k.univ === 'VO' ? t === 'VO' : t !== 'VO')); }
  function sansToyotaSeul(list, rows) { const l = selonUnivers(list); return lexusSeul(rows) ? l.filter(k => KPI_TOYOTA_SEUL.indexOf(k.r) < 0) : l; }
  function aggLexus(agg) { return KPI_TOYOTA_SEUL.length > 0 && agg && agg._n > 0 && agg._lexN === agg._n; }
  // Lignes qui gouvernent les colonnes de l'arbre (posées par renderTree).
  let __rowsCols = null;
  function kpisObjAffiches() { return sansToyotaSeul(KPIS_OBJ, rowsForSelection()); }
  function kpisVue() { return IS_TC ? sansToyotaSeul(KPIS.filter(k => k.vue === state.vueTC), __rowsCols) : KPIS; }
  const KPI_CDE = KPIS[0];   // dénominateur des taux : toujours les commandes
  // --- VOLUME vs ATTEINTE -----------------------------------------------------
  // Arbitrage du 21/08/2026 : une commande signée par un chef des ventes EST
  // une commande de la concession, mais un chef n'a quasiment jamais
  // d'objectif. L'inclure au numérateur d'un taux dont il est absent au
  // dénominateur gonflait l'atteinte d'une quinzaine de points (63 % au lieu
  // de 51 % sur août 2026).
  //
  // Le taux d'atteinte exclut donc l'encadrement DES DEUX CÔTÉS. En pratique :
  //   agg[k.r]          → réalisé des VENDEURS, toujours apparié à agg[k.o]
  //   agg[k.r + '_enc'] → réalisé de l'ENCADREMENT, affiché à part
  // Tous les rendus existants utilisent le couple (k.r, k.o) : ils deviennent
  // justes sans modification. Ne PAS remettre l'encadrement dans k.r.
  //
  // Tolérant au décalage front/base : sur un tenant sans la migration
  // 20260821210000, ID_Role peut manquer — on retombe alors sur l'ancien
  // comportement plutôt que d'afficher des zéros partout.
  // 13/10/2026 : un chef ou un adjoint à qui l'on a fixé un objectif est suivi
  // comme un vendeur, sous son nom (ex. un adjoint qui vend à L'Haÿ). Seul
  // l'encadrement SANS objectif reste regroupé sur la ligne « Encadrement ».
  let __chefsObjSrc = null, __chefsObj = new Set();
  function chefsAvecObjectif() {
    if (__chefsObjSrc === allRawData) return __chefsObj;
    __chefsObjSrc = allRawData; __chefsObj = new Set();
    for (const row of allRawData) {
      if (row && row.ID_Role != null && Number(row.ID_Role) !== 4
          && KPIS.some(k => k.mode === 'obj' && !k.derive && k.o && num(row[k.o]) > 0))
        __chefsObj.add(String(vendeurId(row)));
    }
    return __chefsObj;
  }
  function estVendeurPerf(row) {
    const r = row && row.ID_Role;
    if (r == null || Number(r) === 4) return true;
    return chefsAvecObjectif().has(String(vendeurId(row)));
  }
  function emptyAgg() {
    const a = {};
    for (const k of KPIS) {
      a[k.r] = 0; if (k.o) a[k.o] = 0; a[k.r + '_enc'] = 0;
      // Volume realise par des vendeurs a qui PERSONNE n'a fixe d'objectif sur
      // ce KPI. Le total les compte au numerateur sans rien au denominateur :
      // 51 commandes pro sur un objectif de 16 donnait 319 %, et la page
      // paraissait fausse alors que c'est la saisie qui manque.
      if (k.o) a[k.r + '_sansobj'] = 0;
    }
    a._ids = [];
    a._n = 0; a._lexN = 0;
    return a;
  }
  function num(v) {
    if (v == null) return 0;
    if (typeof v === 'number') return isNaN(v) ? 0 : v;
    const n = parseFloat(String(v).replace(',', '.').trim());
    return isNaN(n) ? 0 : n;
  }
  function addAgg(t, row) {
    t._n++; if (estLexus(row)) t._lexN++;
    if (estVendeurPerf(row)) {
      for (const k of KPIS) {
        t[k.r] += num(row[k.r]);
        if (k.o) {
          t[k.o] += num(row[k.o]);
          if (num(row[k.r]) > 0 && num(row[k.o]) <= 0) t[k.r + '_sansobj'] += num(row[k.r]);
        }
      }
    } else {
      // Encadrement : le volume est conservé et affiché à part. Un objectif
      // SAISI n'entre nulle part — un chef n'en porte pas. Un objectif
      // DERIVE, lui, est calcule a partir des commandes : celles de
      // l'encadrement en appellent du financement comme les autres, et
      // l'exclure du denominateur seul fausse le taux.
      for (const k of KPIS) {
        t[k.r + '_enc'] += num(row[k.r]);
        if (k.o && k.derive) t[k.o] += num(row[k.o]);
      }
    }
    // Les identifiants restent complets : la popup de détail parle du VOLUME
    // de la concession, pas du sous-ensemble porteur d'objectifs.
    if (Array.isArray(row.ids_commandes)) t._ids.push(...row.ids_commandes);
  }
  // Variante brute : compte le réalisé quel que soit le rôle. Réservée à la
  // ligne « Encadrement » de l'arbre, qui doit afficher son propre volume.
  function addAggRaw(t, row) {
    t._n++; if (estLexus(row)) t._lexN++;
    for (const k of KPIS) { t[k.r] += num(row[k.r]); if (k.o) t[k.o] += num(row[k.o]); }
    if (Array.isArray(row.ids_commandes)) t._ids.push(...row.ids_commandes);
  }
  // Volume total d'un agrégat : vendeurs + encadrement.
  function volTotal(agg, k) { return num(agg[k.r]) + num(agg[k.r + '_enc']); }
  function pct(realise, objectif) { const o = num(objectif); return o > 0 ? Math.round(num(realise) / o * 100) : 0; }

  // --- KPI SANS OBJECTIF (profil Team Colin) ------------------------------------
  // Un taux se lit sur le VOLUME TOTAL (vendeurs + encadrement) rapporté aux
  // commandes totales du même périmètre : c'est le « FI / Cde » du reporting.
  const COL_NEUTRE = { bg: '#e6f1fb', text: '#0c447c', bar: '#acc5e4' };
  const COL_VIDE = { bg: '#f0f2f5', text: '#8a96a8', bar: '#dde2ea' };
  function fmtEur(v) { return Math.round(num(v)).toLocaleString('fr-FR') + ' €'; }
  function tauxCde(agg, k) {
    // Certains KPI se rapportent à un sous-ensemble des commandes : le taux de
    // financement se lit hors loueurs, au numérateur comme au dénominateur.
    const den = (k && k.penDen)
      ? num(agg[k.penDen]) + num(agg[k.penDen + '_enc'])
      : volTotal(agg, KPI_CDE);
    return den > 0 ? Math.round(volTotal(agg, k) / den * 100) : null;
  }
  // Vue unifiée d'un KPI non-objectif : texte principal, badge, couleurs, barre.
  function kpiLibre(agg, k) {
    const v = volTotal(agg, k), cde = volTotal(agg, KPI_CDE), enc = num(agg[k.r + '_enc']);
    if (k.mode === 'euro') {
      const oE = k.o ? num(agg[k.o]) : 0;
      if (oE > 0) {
        const pE = pct(v, oE);
        return {
          main: fmtEur(v), badge: pE + '%',
          col: kpiColorPro(v, oE), fill: Math.min(pE, 100), score: pE,
          enc: 'objectif ' + fmtEur(oE) + (enc > 0 ? ' · dont ' + fmtEur(enc) + ' encadrement' : '')
        };
      }
      return {
        main: fmtEur(v), badge: cde > 0 ? fmtEur(v / cde) + '/cde' : '—',
        col: v > 0 ? COL_NEUTRE : COL_VIDE, fill: v > 0 ? 100 : 0, score: v,
        enc: enc > 0 ? 'dont ' + fmtEur(enc) + ' encadrement' : ''
      };
    }
    const p = tauxCde(agg, k);
    return {
      main: String(v), badge: p == null ? '—' : p + '%',
      col: v > 0 ? COL_NEUTRE : COL_VIDE, fill: p == null ? 0 : Math.min(p, 100), score: p == null ? -1 : p,
      enc: enc > 0 ? 'dont ' + enc + ' encadrement' : ''
    };
  }
  function penLine(agg, k) {
    if (!k.pen) return '';
    const p = tauxCde(agg, k);
    if (p == null) return '';
    return p + '% ' + (k.penDen ? 'hors loueurs' : 'des cdes');
  }
  // Version courte pour la grille Team Colin : le pourcentage seul, sur la même
  // ligne que le chiffre. L'énoncé complet (« des commandes hors loueurs »)
  // passe dans l'infobulle — répété sur quatre colonnes et treize lignes, il
  // faisait doubler la hauteur des lignes sans rien apprendre.
  function penCourt(agg, k) {
    if (!k.pen) return null;
    const p = tauxCde(agg, k);
    if (p == null) return null;
    return { txt: p + '%', titre: p + ' % des commandes' + (k.penDen ? ' hors loueurs' : '') };
  }

  // --- PRORATA TEMPS (jours ouvrés lun-sam) ------------------------------------
  let __prorata = 1;   // recalculé à chaque render
  function joursOuvres(from, to) {
    let n = 0;
    const d = new Date(from + 'T12:00:00');
    const end = new Date(to + 'T12:00:00');
    while (d <= end) { if (d.getDay() !== 0) n++; d.setDate(d.getDate() + 1); }
    return n;
  }
  function prorataTemps() {
    let ym = null;
    if (state.mois !== 'ALL') ym = state.mois;
    else {
      const fin = String(getPeriode('fin') || '').slice(0, 10);
      if (/^\d{4}-\d{2}/.test(fin)) ym = fin.slice(0, 7);
    }
    if (!ym) return 1;
    const parts = ym.split('-').map(Number);
    const debM = new Date(parts[0], parts[1] - 1, 1);
    const finM = new Date(parts[0], parts[1], 0);
    let cap = finM;
    const today = new Date();
    if (today < cap) cap = today;
    const finP = String(getPeriode('fin') || '').slice(0, 10);
    if (finP) { const fp = new Date(finP + 'T12:00:00'); if (fp < cap) cap = fp; }
    if (cap < debM) return 0.01;                      // mois futur
    const total = joursOuvres(ymd(debM), ymd(finM));
    const ecoules = joursOuvres(ymd(debM), ymd(cap));
    return total > 0 ? Math.min(1, ecoules / total) : 1;
  }
  function kpiColorPro(realise, objectif) {
    const r = num(realise), o = num(objectif);
    if (o <= 0) {
      // Sans objectif, aucun jugement : le vert faisait passer pour exemplaire
      // un vendeur à qui personne n'avait rien demandé. Un Kinto isolé teintait
      // la case, et Arval avec — les deux paraissaient atteints.
      if (IS_TC) return { bg: '#f0f2f5', text: '#8a96a8', bar: '#dde2ea' };
      if (r > 0) return { bg: '#e1f5ee', text: '#085041', bar: '#53bda7' };
      return { bg: '#f0f2f5', text: '#8a96a8', bar: '#dde2ea' };
    }
    const at = r / o;
    if (at >= __prorata) return { bg: '#e1f5ee', text: '#085041', bar: '#53bda7' };
    // Seuil arrêté le 28/09 : orange en deçà de 80 % du rythme attendu, en
    // relatif — un écart absolu de 15 points ne voulait pas dire la même chose
    // en début et en fin de mois.
    if (at >= __prorata * 0.80) return { bg: '#faeeda', text: '#633806', bar: '#fac055' };
    return { bg: '#fcebeb', text: '#791f1f', bar: '#f09595' };
  }
  // --- KINTO ET ARVAL : UN SEUL OBJECTIF, FORMULE DEUX FOIS -------------------
  // On ne demande pas au vendeur de placer un Kinto ET un Arval : on lui
  // demande de placer UN LOUEUR. Celui qui en place un a tenu sa part, et les
  // deux cases doivent le dire — sinon il lit un reproche pour un objectif
  // qu'il a rempli, et c'est ainsi qu'on perd la confiance dans un tableau.
  // La regle vaut pour un VENDEUR. Au niveau d'un site ou du groupe, un
  // objectif de cinq Kinto reste un objectif de cinq Kinto.
  const LOUEURS = ['kinto_realises', 'arval_realises'];
  function estLoueur(k) { return LOUEURS.indexOf(k.r) >= 0; }
  function loueurPlace(agg) {
    return LOUEURS.reduce((n, r) => n + num(agg[r]) + num(agg[r + '_enc']), 0) >= 1;
  }
  const COL_OK = { bg: '#e1f5ee', text: '#085041', bar: '#53bda7' };
  function couleurKpi(agg, k, estVendeur) {
    const reel = volTotal(agg, k), obj = num(agg[k.o]);
    if (estVendeur && estLoueur(k) && obj > 0 && loueurPlace(agg)) return COL_OK;
    return kpiColorPro(reel, obj);
  }

  function pctLabel(realise, objectif) {
    const r = num(realise), o = num(objectif);
    if (o <= 0) return r > 0 ? '✓' : '—';
    return pct(r, o) + '%';
  }
  function fillWidth(realise, objectif) {
    const r = num(realise), o = num(objectif);
    if (o <= 0) return r > 0 ? 100 : 0;
    if (r <= 0) return 10;
    return Math.min(pct(r, o), 100);
  }

  // --- Helpers HTML / DOM -----------------------------------------------------
  function esc(s) { if (s == null) return ''; return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function el(tag, css, text) { const e = doc.createElement(tag); if (css) e.style.cssText = css; if (text != null) e.textContent = String(text); return e; }
  async function getUserJwt() { try { const s = await ctx.supabase.auth.getSession(); return s?.data?.session?.access_token || null; } catch (e) { return null; } }

  // --- Filtrage : VN/VO + mois + périmètre --------------------------------------
  function segOk(r) {
    if (!IS_TC || state.segment === 'ALL') return true;
    return (r.segment || 'reseau') === state.segment;
  }
  function baseRows() {
    let rows = allRawData;
    if (state.vnvo !== 'ALL') rows = rows.filter(r => r.vn_vo === state.vnvo);
    if (state.mois !== 'ALL') rows = rows.filter(r => r.periode_ym === state.mois);
    return rows.filter(segOk);
  }
  function moisDispos() {
    const set = new Set();
    for (const r of allRawData) if (r.periode_ym) set.add(r.periode_ym);
    return Array.from(set).sort();
  }
  function filterByEntity(rows, level, key) {
    if (level === 'all') return rows;
    if (level === 'reseau') return rows.filter(r => (r.RESEAU || '__sr') === key);
    if (level === 'affaire') return rows.filter(r => (r.AFFAIRE || '__sa') === key);
    if (level === 'site') return rows.filter(r => String(r.id_site) === String(key));
    if (level === 'vntype') {
      const parts = String(key).split('~~');
      if (parts.length === 2) {
        return rows.filter(r => String(r.id_site) === parts[0] && normType(r.vn_vo) === parts[1]);
      }
      return rows;
    }
    if (level === 'vendeur') return rows.filter(r => String(vendeurId(r)) === String(key));
    return rows;
  }
  function normType(v) {
    const s = (v == null ? '' : String(v)).trim().toUpperCase();
    return s || '—';
  }
  const TYPE_ORDER = { VN: 0, VO: 1, VNVO: 2 };
  function atteinteScore(agg) {
    const r = num(agg.commandes_realisees), o = num(agg.objectif_commandes);
    if (o > 0) return r / o;
    return r > 0 ? -0.5 : -1;
  }
  function byAtteinteDesc(a, b) {
    const d = atteinteScore(b.agg) - atteinteScore(a.agg);
    if (d !== 0) return d;
    return num(b.agg.commandes_realisees) - num(a.agg.commandes_realisees);
  }
  function rowsForSelection() { return filterByEntity(baseRows(), state.selection.level, state.selection.key); }
  function rowsScopeNoMois() {
    let rows = allRawData.filter(segOk);
    if (state.vnvo !== 'ALL') rows = rows.filter(r => r.vn_vo === state.vnvo);
    return filterByEntity(rows, state.selection.level, state.selection.key);
  }
  function vendeurId(r) { return r.id_user != null ? r.id_user : (r.nom_complet_affichage || r.nomComplet); }

  // --- Arbre marque>affaire>site>type(VN/VO/VNVO)>vendeur ----------------------
  function buildTree(rows) {
    const byR = {};
    for (const r of rows) {
      const rk = r.RESEAU || '__sr', rl = r.RESEAU || 'Sans réseau';
      if (!byR[rk]) byR[rk] = { key: rk, label: rl, agg: emptyAgg(), aff: {} };
      addAgg(byR[rk].agg, r);
      const ak = r.AFFAIRE || '__sa', al = r.AFFAIRE || 'Sans affaire';
      if (!byR[rk].aff[ak]) byR[rk].aff[ak] = { key: ak, label: al, agg: emptyAgg(), sites: {} };
      addAgg(byR[rk].aff[ak].agg, r);
      const sk = String(r.id_site), sl = r.SITE || ('Site ' + r.id_site);
      if (!byR[rk].aff[ak].sites[sk]) byR[rk].aff[ak].sites[sk] = { key: sk, label: sl, agg: emptyAgg(), types: {} };
      addAgg(byR[rk].aff[ak].sites[sk].agg, r);
      const S = byR[rk].aff[ak].sites[sk];
      const tk = normType(r.vn_vo);
      if (!S.types[tk]) S.types[tk] = { key: tk, label: tk, agg: emptyAgg(), vend: {} };
      addAgg(S.types[tk].agg, r);
      const T = S.types[tk];
      // L'encadrement ne se mêle pas au classement des vendeurs : tous les
      // chefs d'un site sont regroupés sur une ligne « Encadrement », qui
      // affiche son volume réel (addAggRaw) et aucun objectif.
      const encad = !estVendeurPerf(r);
      const vk = encad ? '__encadrement' : String(vendeurId(r));
      const vl = encad ? 'Encadrement' : (r.nom_complet_affichage || r.nomComplet || ('Vendeur ' + vk));
      if (!T.vend[vk]) T.vend[vk] = { key: vk, label: vl, fonction: encad ? 'Chefs des ventes' : (r.FONCTION || ''), encad: encad, agg: emptyAgg() };
      (encad ? addAggRaw : addAgg)(T.vend[vk].agg, r);
    }
    const reseaux = Object.values(byR).sort((a, b) => (a.label || '').localeCompare(b.label || ''));
    for (const R of reseaux) {
      R.aff = Object.values(R.aff).sort((a, b) => (a.label || '').localeCompare(b.label || ''));
      for (const A of R.aff) {
        A.sites = Object.values(A.sites).sort((a, b) => (a.label || '').localeCompare(b.label || ''));
        for (const S of A.sites) {
          S.types = Object.values(S.types).sort((a, b) => (TYPE_ORDER[a.key] ?? 9) - (TYPE_ORDER[b.key] ?? 9));
          for (const T of S.types) T.vend = Object.values(T.vend).sort((a, b) => {
            // L'encadrement est un total, pas un concurrent : toujours en fin
            // de liste, quel que soit son volume.
            if (a.encad !== b.encad) return a.encad ? 1 : -1;
            return byAtteinteDesc(a, b);
          });
        }
      }
    }
    return reseaux;
  }
  function sumAgg(rows) { const a = emptyAgg(); for (const r of rows) addAgg(a, r); return a; }

  // --- STYLE ------------------------------------------------------------------
  function injectStyle() {
    const ID = 'perf-style'; const ex = doc.getElementById(ID); if (ex) ex.remove();
    const st = doc.createElement('style'); st.id = ID;
    st.textContent = `
#perf-root { --green:#53bda7; --blue-lt:#acc5e4; --orange:#fac055; --blue-dk:#2a5ea9;
  --bg:#fafbfd; --card:#fff; --border:#eaf0f9; --text:#2a5ea9; --text-mut:#7a9cc4; --text-soft:#4a6a8a; --red:#c4554a;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; font-size:13px; color:var(--text); }
#perf-root *, #perf-root *::before, #perf-root *::after { box-sizing:border-box; }
#perf-root .pf-bar { background:var(--card); border:1px solid var(--border); border-radius:10px; padding:12px 15px; margin-bottom:16px; display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
#perf-root .pf-label { font-size:11px; color:var(--text-mut); font-weight:500; text-transform:uppercase; letter-spacing:.5px; }
#perf-root .pf-date { border:1px solid var(--blue-lt); border-radius:6px; padding:5px 10px; font-size:11px; color:var(--blue-dk); outline:none; font-family:inherit; }
#perf-root .pf-date:focus { border-color:var(--blue-dk); }
#perf-root .pf-btn { padding:6px 14px; border-radius:6px; font-size:11px; border:1px solid var(--blue-dk); background:var(--blue-dk); color:#fff; cursor:pointer; font-family:inherit; font-weight:600; }
#perf-root .pf-btn:hover { background:#1f4a87; }
#perf-root .pf-btn:disabled { opacity:.6; cursor:wait; }
#perf-root .pf-btn2 { padding:6px 12px; border-radius:6px; font-size:11px; border:1px solid var(--blue-lt); background:#fff; color:var(--blue-dk); cursor:pointer; font-family:inherit; font-weight:600; }
#perf-root .pf-btn2:hover { background:#f5f8fc; }
#perf-root .pf-btn2.on { background:var(--orange); border-color:var(--orange); color:#633806; }
#perf-root .pf-btn2:disabled { opacity:.6; cursor:wait; }
#perf-root .pf-sep { width:1px; height:20px; background:var(--border); }
#perf-root .pf-range { background:#fff; border:1px solid #ece9e1; border-radius:10px; padding:7px 12px; font-family:inherit; font-size:12px; font-weight:700; color:#2a5ea9; cursor:pointer; display:inline-flex; align-items:center; gap:6px; white-space:nowrap; }
#perf-root .pf-range:hover { border-color:#2a5ea9; }
#perf-root .pf-range:disabled { opacity:.6; cursor:default; }
#perf-root .pf-range-car { font-size:10px; color:#888780; }
#perf-root .pf-mois { background:#fff; border:1px solid #ece9e1; border-radius:10px; width:32px; height:32px; flex:0 0 32px; box-sizing:border-box; display:inline-flex; align-items:center; justify-content:center; color:#2a5ea9; cursor:pointer; padding:0; margin:0; }
#perf-root .pf-mois svg { display:block; }
#perf-root .pf-mois:hover { border-color:#2a5ea9; background:#f5f8fc; }
#perf-root .pf-toggle { display:flex; border:1px solid var(--blue-lt); border-radius:6px; overflow:hidden; }
#perf-root .pf-toggle button { padding:5px 12px; font-size:11px; border:none; cursor:pointer; background:#fff; color:var(--blue-dk); font-family:inherit; }
#perf-root .pf-toggle button.active { background:var(--blue-dk); color:#fff; }
#perf-root .pf-toggle button:not(:last-child) { border-right:1px solid var(--blue-lt); }
#perf-root .pf-chips { display:flex; gap:6px; flex-wrap:wrap; }
#perf-root .pf-chip { padding:4px 11px; border-radius:14px; font-size:11px; border:1px solid var(--border); background:#fff; color:var(--text-soft); cursor:pointer; font-weight:500; }
#perf-root .pf-chip.active { background:var(--blue-dk); color:#fff; border-color:var(--blue-dk); }
#perf-root .pf-resume { font-size:11px; color:var(--text-mut); font-style:italic; margin-left:auto; }
#perf-root .pf-sel-banner { display:inline-flex; align-items:center; gap:8px; background:var(--blue-dk); color:#fff; padding:6px 12px; border-radius:6px; font-size:12px; }
#perf-root .pf-sel-banner button { background:rgba(255,255,255,.18); color:#fff; border:none; padding:3px 9px; border-radius:4px; cursor:pointer; font-size:11px; font-weight:600; }
#perf-root .pf-per { position:sticky; top:0; z-index:20; background:var(--card); border:1px solid var(--border); border-radius:10px; padding:8px 15px; margin-bottom:16px; display:flex; align-items:center; gap:8px; flex-wrap:wrap; box-shadow:0 4px 12px rgba(42,94,169,.08); }
#perf-root .pf-per-f { display:inline-flex; }
#perf-root .pf-per-sel { height:30px; max-width:230px; border:1px solid var(--blue-lt); border-radius:8px; background:#fff; color:var(--blue-dk); font:inherit; font-size:12px; font-weight:600; padding:0 8px; cursor:pointer; }
#perf-root .pf-per-sel.on { background:var(--blue-dk); color:#fff; border-color:var(--blue-dk); }
#perf-root .pf-per-sel.on option { background:#fff; color:var(--blue-dk); }
#perf-root .pf-per-chev { color:var(--blue-lt); font-weight:700; }
#perf-root .pf-per-x { height:30px; padding:0 10px; border:1px solid var(--blue-lt); border-radius:8px; background:#fff; color:var(--blue-dk); font:inherit; font-size:11px; font-weight:700; cursor:pointer; }
#perf-root .pf-per-x:hover, #perf-root .pf-per-go:hover, #perf-root .pf-up:hover { background:#f5f8fc; }
#perf-root .pf-per-go { margin-left:auto; height:30px; padding:0 12px; border:1px solid var(--blue-lt); border-radius:8px; background:#fff; color:var(--blue-dk); font:inherit; font-size:11px; font-weight:700; cursor:pointer; }
#perf-root .pf-up { margin-left:8px; padding:2px 8px; border:1px solid var(--blue-lt); border-radius:6px; background:#fff; color:var(--blue-dk); font:inherit; font-size:10px; font-weight:700; cursor:pointer; }
#perf-root .pf-bus-chip { font-size:10px; color:#085041; background:#e1f5ee; border:1px solid #9ad9c5; border-radius:999px; padding:1px 8px; font-weight:600; }

#perf-root .pf-card { background:var(--card); border:1px solid var(--border); border-radius:10px; padding:15px; margin-bottom:16px; }
#perf-root .pf-shead { display:flex; align-items:center; gap:8px; margin-bottom:14px; }
#perf-root .pf-shead .bar { width:3px; height:17px; }
#perf-root .pf-shead .title { font-size:13px; font-weight:500; }
#perf-root .pf-shead .sub { margin-left:auto; font-size:10px; color:var(--blue-lt); }
#perf-root .pf-c4-note { font-size:11px; color:var(--text-mut); margin:-6px 0 10px; }
#perf-root .pf-cb-chips { display:flex; gap:6px; flex-wrap:wrap; margin:-4px 0 10px; }

#perf-root .pf-kpi-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:10px; }
#perf-root .pf-kpi { background:#f5f8fc; border-radius:8px; padding:12px; }
#perf-root .pf-kpi-label { font-size:10px; color:var(--text-mut); margin-bottom:6px; text-transform:uppercase; letter-spacing:.4px; }
#perf-root .pf-kpi-vals { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:6px; }
#perf-root .pf-kpi-ro { font-size:18px; font-weight:600; color:var(--blue-dk); font-variant-numeric:tabular-nums; }
#perf-root .pf-kpi-ro small { font-size:11px; color:var(--text-mut); font-weight:400; }
#perf-root .pf-kpi-pct { font-size:11px; font-weight:600; padding:2px 7px; border-radius:4px; }
#perf-root .pf-kpi-track { height:4px; background:#e3edf9; border-radius:3px; overflow:hidden; }
#perf-root .pf-kpi-enc { margin-top:6px; font-size:10px; color:var(--text-mut); font-style:italic; }
#perf-root .pf-kpi-fill { height:4px; border-radius:3px; }
@media (max-width:900px){ #perf-root .pf-kpi-grid{ grid-template-columns:repeat(2,1fr);} }
#perf-root .pf-kpi-grid.tc { grid-template-columns:repeat(auto-fill,minmax(140px,1fr)); }
#perf-root .pf-kpi-sub { font-size:10px; color:var(--text-mut); text-transform:uppercase; letter-spacing:.5px; font-weight:600; margin:14px 0 8px; }
#perf-root .pf-kpi-pen, #perf-root .pf-cell-pen { color:var(--text-soft); font-size:10px; margin-top:5px; font-variant-numeric:tabular-nums; }
#perf-root .pf-cell-pen { font-size:9.5px; margin-top:3px; white-space:nowrap; }
#perf-root .pf-tree th.th-libre { background:#f3f7fc; }
#perf-root .pf-tree td.td-libre { background:rgba(230,241,251,.25); }
#perf-root .pf-cell.libre { min-width:70px; }
#perf-root .pf-chart-wrap-tc { position:relative; height:320px; min-width:0; }

#perf-root .pf-charts { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px; }
#perf-root .pf-charts > * { min-width:0; }   /* sans ça, les cellules de grille ne rétrécissent pas -> le canvas déborde */
#perf-root .pf-chart-wrap { position:relative; height:200px; min-width:0; }
#perf-root .pf-chart-wrap-lg { position:relative; height:180px; min-width:0; }
#perf-root .pf-chart-wrap canvas, #perf-root .pf-chart-wrap-lg canvas { max-width:100% !important; }
@media (max-width:900px){ #perf-root .pf-charts{ grid-template-columns:1fr;} }

#perf-root .pf-tree-wrap { width:100%; overflow-x:auto; -webkit-overflow-scrolling:touch; }
/* v89 : le tableau Périmètre est en bas de page ; la page s'arrêtait sous lui, on ne pouvait
   pas le remonter en haut de l'écran pour lire le détail des vendeurs. La carte réserve
   désormais au moins la hauteur de l'écran : elle se remonte sous la barre du haut. */
#perf-root #pf-tree-card { min-height:calc(100vh - 140px); scroll-margin-top:72px; }
#perf-root .pf-tree { width:100%; border-collapse:collapse; }
#perf-root .pf-tree th { font-size:10px; font-weight:600; color:var(--text-mut); text-transform:uppercase; letter-spacing:.4px; padding:8px 10px; background:#f9fbfd; border-bottom:1px solid var(--border); text-align:center; }
#perf-root .pf-tree th:first-child { text-align:left; }
#perf-root .pf-tree td { padding:6px 8px; font-size:12px; border-bottom:.5px solid var(--border); vertical-align:middle; }
#perf-root .pf-tree td:first-child { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:300px; }
#perf-root .pf-tree tr { cursor:pointer; }

/* --- Team Colin : grille resserrée ------------------------------------------
   La colonne des noms reste visible quand on fait défiler : sans elle, on
   perdait de vue à qui appartenait la ligne qu'on lisait. */
#perf-root .pf-tree-wrap.tc { position:relative; }
#perf-root .pf-tree-wrap.tc .pf-tree th:first-child,
#perf-root .pf-tree-wrap.tc .pf-tree td:first-child {
  position:sticky; left:0; z-index:2; background:#fff; border-right:1px solid var(--border); }
#perf-root .pf-tree-wrap.tc .pf-tree thead th:first-child { z-index:3; background:#f9fbfd; }
#perf-root .pf-tree-wrap.tc .pf-tree tr.lv-reseau td:first-child,
#perf-root .pf-tree-wrap.tc .pf-tree tr.lv-affaire td:first-child,
#perf-root .pf-tree-wrap.tc .pf-tree tr.lv-site td:first-child,
#perf-root .pf-tree-wrap.tc .pf-tree tr.lv-type td:first-child { background:inherit; }
#perf-root .pf-tree-wrap.tc .pf-tree th { white-space:nowrap; }
#perf-root .pf-tree-wrap.tc .pf-tree td { padding:3px 5px; }

/* Une cellule = un chiffre et un fond. */
/* Une seule ligne par cellule, hauteur identique partout : le chiffre, son
   objectif et son pourcentage se lisent d'un seul balayage horizontal, et les
   lignes du tableau cessent de respirer différemment selon la colonne. */
#perf-root .pf-c { border-radius:7px; padding:6px 9px; text-align:right; font-variant-numeric:tabular-nums;
                   white-space:nowrap; line-height:19px; }
#perf-root .pf-c[data-kpi-click] { cursor:pointer; }
#perf-root .pf-c[data-kpi-click] { transition:box-shadow .15s ease; }
#perf-root .pf-c[data-kpi-click]:hover { box-shadow:inset 3px 0 0 0 var(--blue-dk); }
#perf-root .pf-c .v { font-size:14px; font-weight:700; }
#perf-root .pf-c .o { font-size:11.5px; font-weight:400; color:#97a4ba; }
#perf-root .pf-c .pen { font-size:10.5px; font-weight:600; color:#97a4ba; margin-left:5px; letter-spacing:.01em; }
#perf-root .pf-c.bien   { background:#e1f5ee; } #perf-root .pf-c.bien .v   { color:#1c7a66; }
#perf-root .pf-c.alerte { background:#fdf3e0; } #perf-root .pf-c.alerte .v { color:#8a5c0a; }
#perf-root .pf-c.retard { background:#fbeded; } #perf-root .pf-c.retard .v { color:#a63f3f; }
#perf-root .pf-c.sans .v { color:#aab6c8; font-weight:600; }
#perf-root .pf-tree th.th-reste, #perf-root .pf-tree td.td-reste { border-left:1px solid var(--border); }
#perf-root .pf-c .v.ok { color:#53bda7; font-size:12px; font-weight:800; }
#perf-root .pf-c .v.du { color:#d97070; font-weight:800; }

/* --- Panneau de détail Team Colin : une pile de cartes du kanban ------------- */
#perf-drawer .pfd-voile { position:fixed; inset:0; background:rgba(28,43,69,.28); z-index:9998; }
#perf-drawer .pfd { position:fixed; top:0; left:0; bottom:0; width:min(470px,100%); z-index:9999;
  background:#fff; box-shadow:12px 0 40px -16px rgba(28,43,69,.32); display:flex; flex-direction:column;
  font-family:'Nunito Sans',sans-serif; color:#1c2b45; }
#perf-drawer .pfd header { padding:18px 20px 14px; border-bottom:1px solid #e2e9f3; }
#perf-drawer .pfd-x { float:right; background:none; border:0; cursor:pointer; color:#6b7a94; font-size:22px; line-height:1; padding:0 2px; }
#perf-drawer .pfd-kpi { font-size:12px; font-weight:800; color:#2a5ea9; letter-spacing:.02em; padding-right:26px; }
#perf-drawer .pfd-n { display:flex; gap:18px; flex-wrap:wrap; margin-top:9px; font-size:12px; color:#6b7a94; }
#perf-drawer .pfd-n b { font-size:15px; font-weight:800; color:#1c2b45; font-variant-numeric:tabular-nums; }
#perf-drawer .pfd-corps { overflow-y:auto; flex:1; }
#perf-drawer .pfd-pile { display:flex; flex-direction:column; gap:10px; padding:14px 18px 22px; }
#perf-drawer .pfd-vide { padding:26px 20px; color:#6b7a94; font-size:13px; }
#perf-drawer .pfk-card { position:relative; background:#fff; border:.5px solid #ece9e1;
  border-left:3px solid #cfcdc5; border-radius:10px; padding:10px 12px; transition:box-shadow .12s; }
#perf-drawer .pfk-card:hover { box-shadow:0 4px 14px rgba(42,94,169,.10); }
#perf-drawer .pfk-card.vt-vn { border-left-color:#53bda7; }
#perf-drawer .pfk-card.vt-vo { border-left-color:#fac055; }
#perf-drawer .pfk-past { display:inline-block; font-size:10.5px; font-weight:800; border-radius:999px; padding:2px 9px; margin:0 6px 6px 0; }
#perf-drawer .pfk-num { display:inline-block; font-size:10.5px; color:#888780; margin-bottom:6px; }
#perf-drawer .pfk-cli { font-size:14px; font-weight:800; display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
#perf-drawer .pfk-cli-l { background:none; border:0; padding:0; font:inherit; font-weight:800; color:#1c2b45; cursor:pointer; text-align:left; }
#perf-drawer .pfk-cli-l:hover { color:#2a5ea9; text-decoration:underline; }
#perf-drawer .pfk-ctype { font-size:10px; font-weight:700; color:#888780; background:#f7f6f2; border-radius:5px; padding:1px 6px; }
#perf-drawer .pfk-veh { font-size:12px; color:#888780; margin:3px 0 8px; display:flex; align-items:center; gap:6px; }
#perf-drawer .pfk-dot { width:7px; height:7px; border-radius:50%; background:#cfcdc5; flex:none; }
#perf-drawer .vt-vn .pfk-dot { background:#53bda7; } #perf-drawer .vt-vo .pfk-dot { background:#fac055; }
#perf-drawer .pfk-vt { font-size:10px; font-weight:800; color:#888780; }
#perf-drawer .pfk-row { display:flex; align-items:center; gap:8px; }
#perf-drawer .pfk-eur { font-size:14px; font-weight:800; font-variant-numeric:tabular-nums; margin-right:auto; }
#perf-drawer .pfk-date { font-size:11px; color:#97a4ba; font-variant-numeric:tabular-nums; }
#perf-drawer .pfk-age { font-size:10.5px; font-weight:800; border-radius:999px; padding:2px 8px; }
#perf-drawer .pfk-age.ok { background:rgba(83,189,167,.16); color:#2c7a68; }
#perf-drawer .pfk-age.warn { background:rgba(250,192,85,.22); color:#8a6410; }
#perf-drawer .pfk-age.late { background:rgba(217,112,112,.16); color:#b23433; }
#perf-drawer .pfk-tags { display:flex; gap:5px; flex-wrap:wrap; margin-top:8px; }
#perf-drawer .pfk-tag { font-size:10.5px; font-weight:700; padding:2px 6px; border-radius:4px; background:#f1f4f9; color:#6b7a94; }
#perf-drawer .pfk-tag.on { background:#acc5e4; color:#1c2b45; }
#perf-drawer .pfk-act { display:flex; align-items:center; gap:6px; margin-top:9px; padding-top:8px; border-top:1px solid #f1efe8; }
#perf-drawer .pfk-ic { width:28px; height:28px; border-radius:7px; border:1px solid #ece9e1; background:#fff;
  color:#2a5ea9; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; padding:0; }
#perf-drawer .pfk-ic:hover { background:rgba(42,94,169,.08); border-color:#2a5ea9; }
#perf-drawer .pfk-b { font-weight:800; font-size:12px; }
#perf-root .pf-tree tr.lv-reseau  { background:#f5f8fc; }
#perf-root .pf-tree tr.lv-affaire { background:#fafbfd; }
#perf-root .pf-tree tr.lv-site, #perf-root .pf-tree tr.lv-vendeur { background:#fff; }
#perf-root .pf-tree tr:hover { filter:brightness(.97); }
#perf-root .pf-tree tr.is-selected { background:var(--blue-lt) !important; }
#perf-root .pf-tree tr.is-selected td:first-child { font-weight:700; color:var(--blue-dk); }
#perf-root .pf-tree tr.is-compared { outline:2px solid var(--orange); outline-offset:-2px; }
#perf-root .pf-tree .lv-reseau  td:first-child { color:var(--blue-dk); font-weight:600; }
#perf-root .pf-tree .lv-affaire td:first-child { color:var(--blue-dk); font-weight:500; padding-left:24px; }
#perf-root .pf-tree .lv-site    td:first-child { color:var(--text-soft); font-weight:500; padding-left:44px; }
#perf-root .pf-tree .lv-vendeur td:first-child { color:var(--text-soft); padding-left:64px; }
#perf-root .pf-tree .lv-vendeur td:first-child .fct { color:var(--blue-lt); font-size:10px; font-weight:400; }
#perf-root .pf-exp { display:inline-flex; align-items:center; justify-content:center; width:16px; height:16px; border-radius:3px; background:#eaf0f9; font-size:9px; color:var(--text-mut); margin-right:6px; }
#perf-root .pf-cell { display:flex; flex-direction:column; gap:3px; min-width:78px; cursor:pointer; }
#perf-root .pf-cell-top { display:flex; align-items:center; justify-content:space-between; gap:6px; }
#perf-root .pf-cell-ro { font-size:11px; color:var(--blue-dk); font-weight:500; font-variant-numeric:tabular-nums; }
#perf-root .pf-cell-pct { font-size:9px; font-weight:600; padding:1px 5px; border-radius:3px; }
#perf-root .pf-cell-track { height:3px; background:#eaf0f9; border-radius:2px; overflow:hidden; }
/* Volume de l'encadrement dans l'ARBRE. Même intention que .pf-kpi-enc pour
   les cartes du haut, en plus compact : une ligne de tableau ne peut pas
   s'offrir 10px de plus par cellule. */
#perf-root .pf-cell-enc { margin-top:3px; font-size:9.5px; line-height:1.2; color:var(--text-mut); font-style:italic; white-space:nowrap; }
#perf-root .pf-cell-fill { height:3px; border-radius:2px; }
#perf-root .pf-empty { text-align:center; padding:30px; color:var(--text-mut); font-size:12px; font-style:italic; }
#perf-root .pf-ico-btn { border:1px solid var(--border); background:#fff; border-radius:6px; padding:4px 7px; cursor:pointer; display:inline-flex; align-items:center; line-height:0; }
#perf-root .pf-ico-btn:hover { background:#f0f7f3; border-color:#9ad9c5; }
#perf-root .pf-ico-btn.is-busy { opacity:.45; cursor:wait; pointer-events:none; }
#perf-root .pf-ico-btn.is-err { outline:2px solid #e24b4a; }
#perf-root .pf-tree tr.lv-type { background:#fff; }
#perf-root .pf-tree .lv-type td:first-child { padding-left:64px; }
#perf-root .pf-type-chip { font-size:10px; font-weight:700; border-radius:4px; padding:1px 8px; letter-spacing:.4px; }
#perf-root .pf-type-VN   { background:#e6f1fb; color:#0c447c; }
#perf-root .pf-type-VO   { background:#faeeda; color:#633806; }
#perf-root .pf-type-VNVO { background:#e1f5ee; color:#085041; }
#perf-root .pf-tree .lv-vendeur.deep td:first-child { padding-left:84px; }
/* « C'est moi » : un liseré et une pastille, pas une couleur de fond — la
   sélection en utilise déjà une, et les deux doivent pouvoir coexister. */
#perf-root .pf-tree tr.is-moi td { background:#f2f7fd; }
#perf-root .pf-tree tr.is-moi td:first-child { box-shadow:inset 3px 0 0 var(--blue-dk);
  color:var(--blue-dk); font-weight:700; }
#perf-root .pf-tree tr.is-moi .moi { display:inline-block; margin-left:6px; padding:1px 6px;
  border-radius:20px; background:var(--blue-dk); color:#fff; font-size:9.5px; font-weight:700;
  letter-spacing:.04em; text-transform:uppercase; vertical-align:middle; }

#perf-root .pf-cmp-chips { display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:12px; }
#perf-root .pf-cmp-chip { display:inline-flex; align-items:center; gap:7px; background:#faeeda; color:#633806; border:1px solid var(--orange); border-radius:14px; padding:4px 11px; font-size:11px; font-weight:600; }
#perf-root .pf-cmp-chip b { cursor:pointer; font-weight:700; }
#perf-root .pf-cmp-grid { display:grid; grid-template-columns:110px 1fr 1fr; gap:8px 14px; align-items:center; }
#perf-root .pf-cmp-head { font-size:12px; font-weight:700; color:var(--blue-dk); text-align:center; padding-bottom:4px; border-bottom:1px solid var(--border); }
#perf-root .pf-cmp-lbl { font-size:11px; color:var(--text-mut); text-transform:uppercase; letter-spacing:.4px; }
#perf-root .pf-cmp-cell { background:#f5f8fc; border-radius:8px; padding:9px 11px; }
#perf-root .pf-cmp-cell.is-win { background:#e1f5ee; box-shadow:inset 0 0 0 1.5px #53bda7; }
#perf-root .pf-cmp-cell .pf-cmp-ro { font-size:13px; font-weight:600; color:var(--blue-dk); margin-right:8px; font-variant-numeric:tabular-nums; }
@media (max-width:900px){ #perf-root .pf-cmp-grid{ grid-template-columns:84px 1fr 1fr; } }

/* ===== RESPONSIVE (ajout v4.3) ============================================= */
@media (max-width:900px){
  #perf-root .pf-bar { gap:8px; }
  #perf-root .pf-resume { margin-left:0; flex-basis:100%; }
  #perf-root .pf-tree { min-width:560px; }
}
/* Repli .perf-narrow : déclenché par la largeur RÉELLE de #perf-root (ResizeObserver),
   indépendant de la media query (l'aperçu WeWeb peut l'évaluer en largeur desktop). */
#perf-root.perf-narrow .pf-kpi-grid, #perf-root.perf-narrow .pf-kpi-grid.tc { grid-template-columns:repeat(2,1fr); }
#perf-root.perf-narrow .pf-charts   { grid-template-columns:1fr; }
#perf-root.perf-narrow .pf-cmp-grid { grid-template-columns:84px 1fr 1fr; }
#perf-root.perf-narrow .pf-bar      { gap:8px; }
#perf-root.perf-narrow .pf-resume   { margin-left:0; flex-basis:100%; }
#perf-root.perf-narrow .pf-tree     { min-width:560px; }
`;
    doc.head.appendChild(st);
  }

  // --- Cellule KPI dans l'arbre (réalisé/objectif + % + barre) -----------------
  // `enc` : volume de l'ENCADREMENT sur ce KPI, affiché à part.
  //
  // Ajouté le 25/08/2026. Les cartes KPI du haut montraient déjà « + N
  // encadrement · total X » (cf. pf-kpi-enc), mais PAS l'arbre : une ligne
  // de site affichait 21 alors qu'elle portait une ligne fille
  // « Encadrement » à 7. Le parent ne sommait pas ses enfants, et rien à
  // l'écran n'expliquait l'écart — c'est ce qu'Antoine a relevé.
  //
  // Le taux reste calculé sur les seuls vendeurs (arbitrage du 21/08 : un
  // chef n'a pas d'objectif, l'inclure au numérateur gonflait l'atteinte
  // d'une quinzaine de points). Seul le VOLUME est complété.
  function kpiCell(realise, objectif, kpiLabel, ids, enc) {
    const c = kpiColorPro(realise, objectif);
    const badge = pctLabel(realise, objectif);
    const fillW = fillWidth(realise, objectif);
    const clickable = Array.isArray(ids) && ids.length > 0;
    const idsAttr = clickable ? ' data-kpi-ids="' + esc(ids.join(',')) + '" data-kpi-label="' + esc(kpiLabel) + '"' : '';
    // `realise` porte DEJA le total (vendeurs + encadrement) : la mention
    // ne repete donc pas le total, elle en isole la part de l'encadrement.
    const e = num(enc);
    const encLine = e > 0
      ? '<div class="pf-cell-enc">dont ' + e + ' encadrement</div>'
      : '';
    return '<div class="pf-cell"' + (clickable ? ' data-kpi-click="1"' : '') + idsAttr + '>' +
      '<div class="pf-cell-top">' +
      '<span class="pf-cell-ro">' + realise + ' / ' + objectif + '</span>' +
      '<span class="pf-cell-pct" style="background:' + c.bg + ';color:' + c.text + '">' + badge + '</span>' +
      '</div>' +
      '<div class="pf-cell-track"><div class="pf-cell-fill" style="width:' + fillW + '%;background:' + c.bar + '"></div></div>' +
      encLine +
      '</div>';
  }
  // Cellule d'arbre d'un KPI sans objectif (taux ou montant).
  function kpiCellLibre(agg, k, kpiLabel) {
    const v = kpiLibre(agg, k);
    const ids = agg._ids;
    const clickable = Array.isArray(ids) && ids.length > 0;
    const idsAttr = clickable ? ' data-kpi-ids="' + esc(ids.join(',')) + '" data-kpi-label="' + esc(kpiLabel) + '"' : '';
    return '<div class="pf-cell libre"' + (clickable ? ' data-kpi-click="1"' : '') + idsAttr + '>' +
      '<div class="pf-cell-top">' +
      '<span class="pf-cell-ro">' + esc(v.main) + '</span>' +
      '<span class="pf-cell-pct" style="background:' + v.col.bg + ';color:' + v.col.text + '">' + esc(v.badge) + '</span>' +
      '</div>' +
      '<div class="pf-cell-track"><div class="pf-cell-fill" style="width:' + v.fill + '%;background:' + v.col.bar + '"></div></div>' +
      (v.enc ? '<div class="pf-cell-enc">' + esc(v.enc) + '</div>' : '') +
      '</div>';
  }
  // Cellule Team Colin : un chiffre et un fond, rien d'autre. Le pourcentage
  // et la barre de l'ancienne cellule répétaient ce que la couleur dit déjà ;
  // empilés sur treize colonnes, ils rendaient la grille illisible.
  // Le chiffre se compare à l'objectif du MOIS ENTIER ; seule la couleur tient
  // compte du rythme écoulé.
  function kpiCellTC(agg, k, kpiLabel, estVendeur) {
    if (KPI_TOYOTA_SEUL.indexOf(k.r) >= 0 && aggLexus(agg))
      return '<div class="pf-c sans" title="' + esc(kpiLabel + ' — sans objet chez Lexus') + '"><span class="v">—</span></div>';
    const ids = agg._ids;
    const clic = Array.isArray(ids) && ids.length > 0;
    const idsAttr = clic ? ' data-kpi-ids="' + esc(ids.join(',')) + '" data-kpi-label="' + esc(kpiLabel) + '" data-kpi-key="' + esc(k.r) + '"' : '';
    let corps, cls;
    if (k.mode === 'euro') {
      const oE = k.o ? num(agg[k.o]) : 0;
      if (oE > 0) {
        // Objectif d'accessoires fixé : même lecture que les KPI à objectif.
        const cE = kpiColorPro(volTotal(agg, k), oE);
        cls = cE.bar === '#53bda7' ? 'bien' : (cE.bar === '#fac055' ? 'alerte' : 'retard');
        corps = '<span class="v">' + esc(fmtEur(volTotal(agg, k))) + '</span><span class="o"> / ' + esc(fmtEur(oE)) + '</span>';
      } else {
        corps = '<span class="v">' + esc(fmtEur(agg[k.r])) + '</span>';
        cls = 'sans';
      }
    } else if (k.mode === 'obj') {
      const reel = volTotal(agg, k), obj = num(agg[k.o]);
      const c = couleurKpi(agg, k, estVendeur);
      cls = obj <= 0 ? 'sans' : (c.bar === '#53bda7' ? 'bien' : (c.bar === '#fac055' ? 'alerte' : 'retard'));
      corps = '<span class="v">' + reel + '</span>' + (obj > 0 ? '<span class="o"> / ' + obj + '</span>' : '');
    } else {
      corps = '<span class="v">' + num(agg[k.r]) + '</span>';
      cls = 'sans';
    }
    const pen = penCourt(agg, k);
    const titre = ' title="' + esc(kpiLabel + (pen ? ' — ' + pen.titre : '')) + '"';
    return '<div class="pf-c ' + cls + '"' + titre + (clic ? ' data-kpi-click="1"' : '') + idsAttr + '>'
      + corps + (pen ? '<span class="pen">' + esc(pen.txt) + '</span>' : '') + '</div>';
  }

  // Reste à faire : l'objectif du mois entier moins le réalisé — un nombre de
  // commandes à aller chercher, pas un pourcentage à interpréter. Le vendeur
  // est jugé sur son objectif de commandes ou, à défaut, sur le premier qui en
  // porte un : certains vendeurs sont suivis sur le Pro.
  // Le « reste à faire » se lit sur l'objectif de commandes ou, à défaut, sur
  // le premier objectif SAISI. L'objectif de financement étant déduit du
  // réalisé, il ne peut pas servir de pivot : il serait toujours à moitié
  // atteint par construction.
  const PIVOTS = KPIS_OBJ.filter(k => k.r !== 'financements_hors_loueur');
  function kpiPivot(agg) {
    for (const k of selonUnivers(PIVOTS)) if (num(agg[k.o]) > 0) return k;
    return null;
  }
  function celluleReste(agg) {
    const k = kpiPivot(agg);
    if (!k) return '<td class="td-reste"><div class="pf-c sans" title="pas d’objectif saisi"><span class="v">—</span>'
      + '</div></td>';
    const r = num(agg[k.o]) - volTotal(agg, k);
    const sur = 'Objectif ' + k.label + ' : ' + num(agg[k.o]) + ', r\u00e9alis\u00e9 ' + volTotal(agg, k);
    if (r <= 0) return '<td class="td-reste"><div class="pf-c" title="' + esc(sur) + '">'
      + '<span class="v ok">atteint</span><span class="pen">+' + (-r) + '</span></div></td>';
    return '<td class="td-reste"><div class="pf-c" title="' + esc(sur) + '">'
      + '<span class="v du">' + r + '</span><span class="pen">cde' + (r > 1 ? 's' : '') + '</span></div></td>';
  }

  function kpiCellsTree(agg, label, estVendeur) {
    let h = '';
    if (IS_TC) {
      for (const k of kpisVue()) h += '<td>' + kpiCellTC(agg, k, (label ? label + ' \u00b7 ' : '') + k.label, estVendeur) + '</td>';
      if (state.vueTC === 'pilotage') h += celluleReste(agg);
      return h;
    }
    // Le réalisé affiché est le VOLUME TOTAL de la concession : vendeurs +
    // encadrement. Demande d'Antoine du 25/08/2026 — « je veux total Lyon
    // Part-Dieu = 28 sur objectif 24 ». Une commande signée par un chef des
    // ventes EST une commande du site ; l'afficher 21 avec un « +7 » en
    // dessous obligeait à faire l'addition de tête.
    // L'objectif reste celui des VENDEURS : un chef n'en porte pas, il
    // n'ajoute donc rien au dénominateur. Le taux peut dépasser 100 %, c'est
    // assumé et c'est la réalité du site.
    for (const k of KPIS) {
      const lbl = (label ? label + ' · ' : '') + k.label;
      if (k.mode !== 'obj') { h += '<td class="td-libre">' + kpiCellLibre(agg, k, lbl) + '</td>'; continue; }
      let cell = kpiCell(volTotal(agg, k), agg[k.o], lbl, agg._ids, agg[k.r + '_enc']);
      const pen = penLine(agg, k);
      if (pen) cell = cell.replace(/<\/div>$/, '<div class="pf-cell-pen">' + esc(pen) + '</div></div>');
      h += '<td>' + cell + '</td>';
    }
    return h;
  }
  function expIcon(open) { return '<span class="pf-exp">' + (open ? '▼' : '▶') + '</span>'; }
  function shead(color, title, sub) { return '<div class="pf-shead"><div class="bar" style="background:' + color + '"></div><div class="title" style="color:' + color + '">' + esc(title) + '</div>' + (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') + '</div>'; }

  // --- COMPARATEUR ---------------------------------------------------------------
  function renderCompare() {
    const c = state.compare;
    let h = '<div class="pf-card">';
    h += shead('var(--orange)', 'Comparateur', c.items.length < 2 ? 'sélectionnez 2 lignes dans l\'arbre' : 'même période · mêmes filtres VN/VO et mois');
    h += '<div class="pf-cmp-chips">';
    c.items.forEach((it, i) => {
      h += '<span class="pf-cmp-chip">' + esc(it.label) + ' <b data-cmp-del="' + i + '">✕</b></span>';
    });
    if (!c.items.length) h += '<span style="color:var(--text-mut);font-size:11px;font-style:italic">Cliquez 2 lignes de l\'arbre (réseau, affaire, site ou vendeur) pour les mettre côte à côte.</span>';
    else if (c.items.length === 1) h += '<span style="color:var(--text-mut);font-size:11px;font-style:italic">… et une seconde ligne.</span>';
    h += '</div>';
    if (c.items.length === 2) {
      const aggs = c.items.map(it => sumAgg(filterByEntity(baseRows(), it.level, it.key)));
      h += '<div class="pf-cmp-grid">';
      h += '<div></div><div class="pf-cmp-head">' + esc(c.items[0].label) + '</div><div class="pf-cmp-head">' + esc(c.items[1].label) + '</div>';
      for (const k of KPIS) {
        // v26 : les indicateurs internes (dénominateurs, sans libellé) ne
        // s'affichent pas — ils produisaient deux lignes sans titre.
        if (k.mode === 'interne' || k.vue === 'aucune') continue;
        if (k.mode !== 'obj') {
          const v = [kpiLibre(aggs[0], k), kpiLibre(aggs[1], k)];
          const win = (v[0].score >= 0 && v[1].score >= 0 && v[0].score !== v[1].score) ? (v[0].score > v[1].score ? 0 : 1) : -1;
          h += '<div class="pf-cmp-lbl">' + esc(k.label) + '</div>';
          for (let i = 0; i < 2; i++) {
            h += '<div class="pf-cmp-cell' + (win === i ? ' is-win' : '') + '">' +
              '<span class="pf-cmp-ro">' + esc(v[i].main) + '</span>' +
              '<span class="pf-cell-pct" style="background:' + v[i].col.bg + ';color:' + v[i].col.text + '">' + esc(v[i].badge) + '</span>' +
              '<div class="pf-cell-track" style="margin-top:5px"><div class="pf-cell-fill" style="width:' + v[i].fill + '%;background:' + v[i].col.bar + '"></div></div>' +
              '</div>';
          }
          continue;
        }
        const p = [pct(aggs[0][k.r], aggs[0][k.o]), pct(aggs[1][k.r], aggs[1][k.o])];
        const hasO = [num(aggs[0][k.o]) > 0, num(aggs[1][k.o]) > 0];
        const win = (hasO[0] && hasO[1] && p[0] !== p[1]) ? (p[0] > p[1] ? 0 : 1) : -1;
        h += '<div class="pf-cmp-lbl">' + esc(k.label) + '</div>';
        for (let i = 0; i < 2; i++) {
          const cs = kpiColorPro(aggs[i][k.r], aggs[i][k.o]);
          h += '<div class="pf-cmp-cell' + (win === i ? ' is-win' : '') + '">' +
            '<span class="pf-cmp-ro">' + aggs[i][k.r] + ' / ' + aggs[i][k.o] + '</span>' +
            '<span class="pf-cell-pct" style="background:' + cs.bg + ';color:' + cs.text + '">' + pctLabel(aggs[i][k.r], aggs[i][k.o]) + '</span>' +
            '<div class="pf-cell-track" style="margin-top:5px"><div class="pf-cell-fill" style="width:' + fillWidth(aggs[i][k.r], aggs[i][k.o]) + '%;background:' + cs.bar + '"></div></div>' +
            '</div>';
        }
      }
      h += '</div>';
    }
    h += '</div>';
    return h;
  }

  // --- v72 : EXCEL GÉNÉRÉ DANS LE NAVIGATEUR ---------------------------------------
  // Même rendu que l'edge function export-xslx (en-tête bleu One Data, filtre,
  // largeurs ajustées, dates ISO en dates Excel) mais sans aller-retour serveur :
  // ExcelJS est chargé une fois depuis jsDelivr, le fichier est téléchargé
  // directement. Si la bibliothèque ne charge pas, on retombe sur export-xslx.
  const XLSX_DATE_KEYS = new Set(['D_1MEC', 'D_ACHAT']);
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
  async function xlsxLocal(rows, fileName, sheetName) {
    const ExcelJS = await chargerExcelJs();
    const cols = Object.keys(rows[0] || {}).filter(k => k !== 'full_count');
    const wb = new ExcelJS.Workbook(); wb.creator = 'One Data'; wb.created = new Date();
    const ws = wb.addWorksheet(String(sheetName || 'Export').slice(0, 31));
    ws.columns = cols.map(k => ({ header: k, key: k }));
    const bleu = 'FF2A5EA9', hr = ws.getRow(1); hr.height = 22;
    hr.eachCell({ includeEmpty: true }, c => {
      c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bleu } };
      c.alignment = { vertical: 'middle', horizontal: 'center', wrapText: false };
      const b = { style: 'thin', color: { argb: bleu } }; c.border = { top: b, left: b, bottom: b, right: b };
    });
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: cols.length || 1 } };
    const larg = cols.map(k => Math.max(10, String(k).length + 6));
    for (const r of rows) {
      const o = {};
      cols.forEach((k, i) => {
        let v = r[k];
        if (XLSX_DATE_KEYS.has(k) && typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) { const [y, m, d] = v.split('-').map(Number); v = new Date(Date.UTC(y, m - 1, d)); }
        else if (v != null && typeof v === 'object' && !(v instanceof Date)) { try { v = JSON.stringify(v); } catch (x) { v = String(v); } }
        o[k] = v == null ? null : v;
        const t = v instanceof Date ? 10 : (v == null ? 0 : String(v).length);
        if (t + 2 > larg[i]) larg[i] = t + 2;
      });
      ws.addRow(o);
    }
    cols.forEach((k, i) => { const c = ws.getColumn(i + 1); c.width = Math.min(larg[i], 120); if (XLSX_DATE_KEYS.has(k)) c.numFmt = 'yyyy-mm-dd'; });
    const buf = await wb.xlsx.writeBuffer();
    const w = doc.defaultView || window;
    const url = w.URL.createObjectURL(new w.Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    const a = doc.createElement('a'); a.href = url; a.download = String(fileName || 'export.xlsx').replace(/[\\/]/g, '-');
    doc.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => w.URL.revokeObjectURL(url), 30000);
  }
  async function xlsxServeur(rows, fileName, sheetName) {
    if (!SUPABASE_KEY) SUPABASE_KEY = getSupabaseKey();
    const jwt = await getUserJwt();
    const res = await fetch(SUPABASE_URL + '/functions/v1/export-xslx', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY) },
      body: JSON.stringify({ rows, fileName, sheetName: String(sheetName || 'Export').slice(0, 31), expiresIn: 300 })
    });
    const j = await res.json();
    if (!res.ok || !j.url) throw new Error(j.error || ('HTTP ' + res.status));
    const a = doc.createElement('a'); a.href = j.url; a.target = '_blank'; a.rel = 'noopener';
    doc.body.appendChild(a); a.click(); a.remove();
  }
  async function telechargerXlsx(rows, fileName, sheetName) {
    try { await xlsxLocal(rows, fileName, sheetName); }
    catch (e) { console.warn('[perf] Excel local impossible, repli serveur', e); await xlsxServeur(rows, fileName, sheetName); }
  }

  // --- EXPORT EXCEL (edge function export-xlsx-to-url) ----------------------------
  function exportRows() {
    const rows = rowsForSelection();
    const m = {};
    for (const r of rows) {
      const tk = normType(r.vn_vo);
      const k = String(vendeurId(r)) + '|' + String(r.id_site) + '|' + tk;
      if (!m[k]) m[k] = {
        reseau: r.RESEAU || '', affaire: r.AFFAIRE || '', site: r.SITE || ('Site ' + r.id_site),
        type: tk, vendeur: r.nom_complet_affichage || r.nomComplet || '', fonction: r.FONCTION || '',
        agg: emptyAgg()
      };
      addAgg(m[k].agg, r);
    }
    return Object.values(m)
      .sort((a, b) => {
        const s = a.site.localeCompare(b.site, 'fr'); if (s !== 0) return s;
        const t = (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9); if (t !== 0) return t;
        return byAtteinteDesc(a, b);
      })
      .map(x => {
        const o = { 'Réseau': x.reseau, 'Affaire': x.affaire, 'Site': x.site, 'Type': x.type, 'Vendeur': x.vendeur, 'Fonction': x.fonction };
        for (const k of KPIS) {
          if (k.mode === 'euro') {
            o[k.label + ' (€)'] = Math.round(volTotal(x.agg, k) * 100) / 100;
            o[k.label + ' encadrement (€)'] = Math.round(num(x.agg[k.r + '_enc']) * 100) / 100;
            if (k.o) o[k.label + ' objectif (€)'] = Math.round(num(x.agg[k.o]));
            continue;
          }
          if (k.mode === 'taux') {
            o[k.label] = volTotal(x.agg, k);
            o[k.label + ' % cdes'] = tauxCde(x.agg, k);
            o[k.label + ' encadrement'] = num(x.agg[k.r + '_enc']);
            continue;
          }
          o[k.label + ' réalisé'] = num(x.agg[k.r]);
          o[k.label + ' objectif'] = num(x.agg[k.o]);
          o[k.label + ' %'] = num(x.agg[k.o]) > 0 ? pct(x.agg[k.r], x.agg[k.o]) : null;
          o[k.label + ' encadrement'] = num(x.agg[k.r + '_enc']);
          o[k.label + ' total'] = volTotal(x.agg, k);
        }
        return o;
      });
  }
  async function exportExcel(btn) {
    const rows = exportRows();
    if (!rows.length) return;
    btn.disabled = true; btn.classList.add('is-busy'); btn.classList.remove('is-err');
    try {
      const deb = String(getPeriode('deb') || '').slice(0, 10);
      const fin = String(getPeriode('fin') || '').slice(0, 10);
      const scope = (state.selection.level === 'all' ? 'perimetre' : state.selection.label)
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
      await telechargerXlsx(rows, 'performances_' + scope + '_' + deb + '_' + fin + '.xlsx', 'Performances');
    } catch (e) {
      console.error('[perf] export xlsx', e);
      btn.classList.remove('is-busy'); btn.classList.add('is-err');
      btn.title = 'Erreur export — voir console';
      setTimeout(() => { btn.classList.remove('is-err'); btn.title = 'Exporter en Excel'; btn.disabled = false; }, 2500);
      return;
    }
    btn.classList.remove('is-busy'); btn.disabled = false;
  }

  // --- RENDER -----------------------------------------------------------------
  function render() {
    const root = getRoot();
    if (!root) return;
    refreshRawData();
    deplierJusquAMoi(allRawData);
    adoptBusSelectionPerf();
    __prorata = prorataTemps();
    injectStyle();
    let html = '';

    const curDeb = getPeriode('deb');
    const curFin = getPeriode('fin');
    html += '<div class="pf-bar">';
    html += '<span class="pf-label">Période</span>';
    // v53 : flèches mois précédent / suivant, comme dans Facturation.
    // v55 : sélecteur commun (année, T, Q, S, depuis 2023, ‹ calendrier ›).
    ODP.css(doc);
    html += ODP.barre(String(curDeb || '').slice(0, 10), String(curFin || '').slice(0, 10), 'pf',
      '<button type="button" class="pf-range" id="pf-range">📅 ' + esc(periodResume(curDeb, curFin)) + ' <span class="pf-range-car">▾</span></button>');
    html += '<span class="pf-sep"></span>';
    html += '<span class="pf-label">Type</span>';
    html += '<div class="pf-toggle">';
    for (const o of [{ k: 'ALL', l: 'Tous' }, { k: 'VN', l: 'VN' }, { k: 'VO', l: 'VO' }, { k: 'VNVO', l: 'VNVO' }])
      html += '<button type="button" class="' + (state.vnvo === o.k ? 'active' : '') + '" data-vnvo="' + o.k + '">' + o.l + '</button>';
    html += '</div>';
    if (IS_TC) {
      html += '<span class="pf-sep"></span>';
      html += '<span class="pf-label">Activité</span>';
      html += '<div class="pf-toggle">';
      for (const o of [{ k: 'reseau', l: 'Réseau' }, { k: 'grand_compte', l: 'Grands comptes' }, { k: 'ALL', l: 'Tous' }])
        html += '<button type="button" class="' + (state.segment === o.k ? 'active' : '') + '" data-seg="' + o.k + '" title="Les ventes sociétés sont suivies à part : elles n\'ont pas d\'objectif dans le fichier du chef des ventes">' + o.l + '</button>';
      html += '</div>';
    }
    if (IS_TC) {
      html += '<span class="pf-sep"></span>';
      html += '<div class="pf-toggle">';
      for (const o of [{ k: 'pilotage', l: 'Pilotage' }, { k: 'mix', l: 'Mix produit' }])
        html += '<button type="button" class="' + (state.vueTC === o.k ? 'active' : '') + '" data-vuetc="' + o.k + '" title="'
          + (o.k === 'pilotage' ? 'Ce qui porte un objectif' : 'Ce qui décrit la vente, sans objectif') + '">' + o.l + '</button>';
      html += '</div>';
    }
    html += '<span class="pf-sep"></span>';
    html += '<button type="button" class="pf-ico-btn" id="pf-export" title="Exporter en Excel">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="2" y="2" width="20" height="20" rx="3.5" fill="#217346"/>' +
      '<path d="M8 7.2l8 9.6M16 7.2l-8 9.6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
      '</svg></button>';
    html += '<button type="button" class="pf-btn2 ' + (state.compare.active ? 'on' : '') + '" id="pf-cmp-toggle">⇄ Comparer</button>';
    html += '<span class="pf-resume">mois écoulé ' + Math.round(__prorata * 100) + '% <span title="Jours ouvrés lun-sam écoulés sur le mois de référence ; les couleurs comparent l\'atteinte à ce prorata.">ⓘ</span></span>';
    html += '</div>';

    if (!allRawData.length) {
      html += '<div class="pf-card"><div class="pf-empty">Aucune donnée pour cette période.</div></div>';
      root.innerHTML = html; bind(); return;
    }

    const mois = moisDispos();
    if (mois.length > 1) {
      html += '<div class="pf-bar" style="padding:10px 15px">';
      html += '<span class="pf-label">Mois</span><div class="pf-chips">';
      html += '<span class="pf-chip ' + (state.mois === 'ALL' ? 'active' : '') + '" data-mois="ALL">Cumul période</span>';
      for (const m of mois) {
        const lbl = new Date(m + '-01T12:00:00').toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
        html += '<span class="pf-chip ' + (state.mois === m ? 'active' : '') + '" data-mois="' + esc(m) + '">' + esc(lbl) + '</span>';
      }
      html += '</div></div>';
    } else if (state.mois !== 'ALL') {
      state.mois = 'ALL';
    }

    const selRows = rowsForSelection();
    const agg = sumAgg(selRows);
    const scopeLabel = state.selection.level === 'all' ? 'Tout le périmètre' : state.selection.label;

    // v73 : le choix du périmètre est en haut (barre accrochée), plus seulement dans le tableau du bas.
    html += renderPerimBar();

    if (state.compare.active) html += renderCompare();

    html += '<div class="pf-card">';
    const segTxt = (IS_TC && state.segment !== 'ALL')
      ? ' · ' + (state.segment === 'grand_compte' ? 'grands comptes' : 'réseau (hors grands comptes)') : '';
    html += shead('var(--blue-dk)', 'Performance — ' + scopeLabel, periodResume(curDeb, curFin) + ' · vs ' + Math.round(__prorata * 100) + '% du mois' + segTxt);
    html += '<div class="pf-kpi-grid' + (IS_TC ? ' tc' : '') + '">';
    for (const k of sansToyotaSeul(KPIS_OBJ, selRows)) {
      // Meme regle que l'arbre : le realise est le VOLUME TOTAL du perimetre.
      const r = volTotal(agg, k), o = agg[k.o], c = kpiColorPro(r, o);
      const badge = pctLabel(r, o);
      const fillW = fillWidth(r, o);
      // Le volume de l'encadrement n'entre pas dans le taux, mais il ne doit
      // pas disparaître de l'écran : un directeur doit pouvoir raccorder le
      // total de sa concession à ce que montrent les vendeurs.
      const enc = num(agg[k.r + '_enc']);
      // Un objectif absent sur une partie du périmètre rendait la carte
      // incompréhensible : 51 commandes pro contre un objectif de 16, soit
      // 319 %, parce que L'Haÿ-les-Roses n'a aucun objectif pro saisi. Le
      // chiffre n'est pas faux — il est incomplet, et il faut le dire plutôt
      // que de laisser croire à une performance.
      const sansObj = num(agg[k.r + '_sansobj']);
      const encLine = (enc > 0
        ? '<div class="pf-kpi-enc">dont ' + enc + ' réalisées par l\'encadrement</div>'
        : '')
        + (sansObj > 0
        ? '<div class="pf-kpi-enc" title="Ces ventes comptent au numérateur, mais aucun objectif ne leur répond au dénominateur : le pourcentage est donc surévalué.">'
          + 'dont ' + sansObj + ' sans objectif fixé</div>'
        : '');
      html += '<div class="pf-kpi">' +
        '<div class="pf-kpi-label">' + esc(k.label) + '</div>' +
        '<div class="pf-kpi-vals"><span class="pf-kpi-ro">' + r + ' <small>/ ' + o + '</small></span>' +
        '<span class="pf-kpi-pct" style="background:' + c.bg + ';color:' + c.text + '">' + badge + '</span></div>' +
        '<div class="pf-kpi-track"><div class="pf-kpi-fill" style="width:' + fillW + '%;background:' + c.bar + '"></div></div>' +
        (penLine(agg, k) ? '<div class="pf-kpi-pen">' + esc(penLine(agg, k)) + '</div>' : '') +
        encLine +
        '</div>';
    }
    html += '</div>';
    const libres = KPIS.filter(k => k.mode !== 'obj' && k.mode !== 'interne');
    if (libres.length) {
      html += '<div class="pf-kpi-sub">Mix &amp; équipement · en % des commandes</div>';
      html += '<div class="pf-kpi-grid' + (IS_TC ? ' tc' : '') + '">';
      for (const k of libres) {
        const v = kpiLibre(agg, k);
        html += '<div class="pf-kpi">' +
          '<div class="pf-kpi-label">' + esc(k.label) + '</div>' +
          '<div class="pf-kpi-vals"><span class="pf-kpi-ro">' + esc(v.main) + '</span>' +
          '<span class="pf-kpi-pct" style="background:' + v.col.bg + ';color:' + v.col.text + '">' + esc(v.badge) + '</span></div>' +
          '<div class="pf-kpi-track"><div class="pf-kpi-fill" style="width:' + v.fill + '%;background:' + v.col.bar + '"></div></div>' +
          (v.enc ? '<div class="pf-kpi-enc">' + esc(v.enc) + '</div>' : '') +
          '</div>';
      }
      html += '</div>';
    }
    html += '</div>';

    if (modeVolume()) {
      // Grands comptes : pas d'objectif, on garde les volumes.
      html += '<div class="pf-charts">';
      html += '<div class="pf-card" style="margin-bottom:0">' + shead('var(--blue-dk)', 'Volume par indicateur') + '<div class="pf-chart-wrap"><canvas id="pf-c1"></canvas></div></div>';
      html += '<div class="pf-card" style="margin-bottom:0">' + shead('var(--green)', chart2Title()) + '<div class="pf-chart-wrap"><canvas id="pf-c2"></canvas></div></div>';
      html += '</div>';
    } else {
      // 13/10/2026 : deux questions, deux graphiques — « va-t-on y arriver ? »
      // et « qui fait décrocher l'équipe ? ». Le détail chiffré reste au tableau.
      const ksA = selonUnivers(KPIS_OBJ).filter(k => num(agg[k.o]) > 0);
      const ksB = ksA.filter(k => !k.derive);
      if (!ksB.some(k => k.r === state.cbKpi)) state.cbKpi = ksB.length ? ksB[0].r : null;
      const nVend = vendeursRythme(selRows, state.cbKpi).length;
      const hA = Math.max(220, ksA.length * 42 + 60), hB = Math.max(220, nVend * 34 + 50);
      const sub = scopeLabel + (state.vnvo !== 'ALL' ? ' · ' + state.vnvo : '');
      html += '<div class="pf-charts">';
      html += '<div class="pf-card" style="margin-bottom:0">' + shead('var(--blue-dk)', 'Où en est-on du mois ?', sub)
        + '<div class="pf-c4-note">Réalisé en % de l\'objectif · trait orange : rythme attendu à date (' + Math.round(__prorata * 100) + ' %) · barre claire : projection de fin de mois au rythme actuel.</div>'
        + (ksA.length ? '<div class="pf-chart-wrap-tc" style="height:' + Math.max(hA, hB) + 'px"><canvas id="pf-ca"></canvas></div>' : '<div class="pf-empty">Aucun objectif sur ce périmètre.</div>') + '</div>';
      const dB = effectiveChildDim(selRows);
      const parB = dB.dim === 'kpi' || dB.dim === 'vendeur' ? 'vendeur' : (dB.dim === 'reseau' ? 'marque' : dB.title);
      html += '<div class="pf-card" style="margin-bottom:0">' + shead('var(--green)', 'Qui est en avance, qui est en retard — par ' + parB, sub)
        + '<div class="pf-cb-chips">' + ksB.map(k => '<span class="pf-chip ' + (state.cbKpi === k.r ? 'active' : '') + '" data-cbkpi="' + esc(k.r) + '">' + esc(k.label) + '</span>').join('') + '</div>'
        + (nVend ? '<div class="pf-chart-wrap-tc" style="height:' + Math.max(hA, hB) + 'px"><canvas id="pf-cb"></canvas></div>' : '<div class="pf-empty">Aucun objectif sur cet indicateur dans ce périmètre.</div>') + '</div>';
      html += '</div>';
    }

    if (mois.length > 1) {
      html += '<div class="pf-card">';
      html += shead('var(--orange)', 'Tendance mensuelle — commandes', scopeLabel + (state.vnvo !== 'ALL' ? ' · ' + state.vnvo : ''));
      html += '<div class="pf-chart-wrap-lg"><canvas id="pf-c3"></canvas></div>';
      html += '</div>';
    }

    html += '<div class="pf-card" id="pf-tree-card">';
    html += shead('var(--blue-dk)', 'Périmètre',
      state.compare.active ? 'MODE COMPARAISON : cliquez 2 lignes' : 'Cliquez une ligne pour filtrer · un SITE devient le site global · un chiffre = détail')
      .replace('</div></div>', '</div><button type="button" class="pf-up" data-pf-haut title="Remonter en haut de la page">↑ Haut</button></div>');
    html += renderTree(selRows);
    html += '</div>';

    root.innerHTML = html;
    bind();
    bindPerimBar(root);
    setTimeout(drawCharts, 0);
  }

  // --- v73 : BARRE « PÉRIMÈTRE » EN HAUT DE PAGE -------------------------------------
  // Listes en cascade Marque › Affaire › Concession › Vendeur, bâties sur les lignes
  // chargées (filtres Type / Activité / Mois appliqués, pas la sélection elle-même).
  // Elles posent la même state.selection que le clic d'une ligne du tableau.
  function perimCtx() {
    const sel = state.selection || { level: 'all' };
    const ctx = Object.assign({ reseau: '', affaire: '', site: '', vendeur: '' }, state.perimCtx || {});
    const trouver = f => allRawData.find(f);
    if (sel.level === 'all') return { reseau: '', affaire: '', site: '', vendeur: '' };
    if (sel.level === 'reseau') return { reseau: sel.key, affaire: '', site: '', vendeur: '' };
    if (sel.level === 'affaire') {
      const r = trouver(x => (x.AFFAIRE || '__sa') === sel.key);
      return { reseau: r ? (r.RESEAU || '__sr') : ctx.reseau, affaire: sel.key, site: '', vendeur: '' };
    }
    if (sel.level === 'site' || sel.level === 'vntype') {
      const sid = String(sel.key).split('~~')[0];
      const r = trouver(x => String(x.id_site) === sid);
      return { reseau: r ? (r.RESEAU || '__sr') : '', affaire: r ? (r.AFFAIRE || '__sa') : '', site: sid, vendeur: '' };
    }
    if (sel.level === 'vendeur') {
      // Un vendeur multisite : on garde la concession d'où on l'a choisi, sinon la première.
      let r = ctx.site ? trouver(x => String(vendeurId(x)) === String(sel.key) && String(x.id_site) === String(ctx.site)) : null;
      if (!r) r = trouver(x => String(vendeurId(x)) === String(sel.key));
      return { reseau: r ? (r.RESEAU || '__sr') : '', affaire: r ? (r.AFFAIRE || '__sa') : '', site: r ? String(r.id_site) : '', vendeur: String(sel.key) };
    }
    return ctx;
  }
  function renderPerimBar() {
    const c = perimCtx();
    let rows = allRawData.filter(segOk);
    if (state.vnvo !== 'ALL') rows = rows.filter(r => r.vn_vo === state.vnvo);
    const opts = (list, cur, tous) => '<option value="">' + tous + '</option>' + list.map(o =>
      '<option value="' + esc(o.k) + '"' + (String(o.k) === String(cur) ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('');
    const uniq = (rs, kf, lf) => { const m = new Map(); rs.forEach(r => { const k = kf(r); if (!m.has(k)) m.set(k, lf(r)); }); return [...m].map(([k, l]) => ({ k, l })).sort((a, b) => String(a.l).localeCompare(String(b.l), 'fr')); };
    const lR = uniq(rows, r => r.RESEAU || '__sr', r => r.RESEAU || 'Sans réseau');
    const rA = c.reseau ? rows.filter(r => (r.RESEAU || '__sr') === c.reseau) : rows;
    const lA = uniq(rA, r => r.AFFAIRE || '__sa', r => r.AFFAIRE || 'Sans affaire');
    const rS = c.affaire ? rA.filter(r => (r.AFFAIRE || '__sa') === c.affaire) : rA;
    const lS = uniq(rS, r => String(r.id_site), r => r.SITE || ('Site ' + r.id_site));
    const rV = c.site ? rS.filter(r => String(r.id_site) === String(c.site)) : rS;
    const lV = uniq(rV.filter(r => r.id_user != null), r => String(vendeurId(r)),
      r => (r.nom_complet_affichage || r.nomComplet || ('Vendeur ' + vendeurId(r))) + (estVendeurPerf(r) ? '' : ' · encadrement'));
    const seule = list => list.length === 1;
    const sel = (attr, list, cur, tous, titre) => '<label class="pf-per-f" title="' + esc(titre) + '"><select class="pf-per-sel' + (cur ? ' on' : '') + '" ' + attr
      + (seule(list) && !cur ? '' : '') + '>' + opts(list, cur, tous) + '</select></label>';
    const isBus = state.selection.level === 'site' && String(state.selection.key) === String(state.busSite);
    let h = '<div class="pf-per" id="pf-per">';
    h += '<span class="pf-label">Périmètre</span>';
    h += sel('data-per="reseau"', lR, c.reseau, 'Toutes marques', 'Marque');
    h += '<span class="pf-per-chev">›</span>' + sel('data-per="affaire"', lA, c.affaire, 'Toutes affaires', 'Affaire');
    h += '<span class="pf-per-chev">›</span>' + sel('data-per="site"', lS, c.site, 'Toutes concessions', 'Concession');
    h += '<span class="pf-per-chev">›</span>' + sel('data-per="vendeur"', lV, c.vendeur, lV.length + ' vendeur' + (lV.length > 1 ? 's' : ''), 'Vendeur');
    if (state.selection.level === 'vntype') h += '<span class="pf-bus-chip">' + esc(String(state.selection.key).split('~~')[1] || '') + ' seulement</span>';
    if (isBus) h += '<span class="pf-bus-chip">📍 site global</span>';
    if (state.selection.level !== 'all') h += '<button type="button" class="pf-per-x" id="pf-clear" title="Revenir à tout le périmètre">✕ Tout</button>';
    h += '<button type="button" class="pf-per-go" data-pf-tableau title="Descendre au tableau détaillé">Tableau ↓</button>';
    h += '</div>';
    return h;
  }
  function bindPerimBar(root) {
    root.querySelectorAll('[data-per]').forEach(s => s.addEventListener('change', () => {
      const niv = s.getAttribute('data-per'), v = s.value, c = perimCtx();
      const lib = () => (s.options[s.selectedIndex] ? s.options[s.selectedIndex].text : '').replace(/ · encadrement$/, '');
      if (niv === 'reseau') {
        state.selection = v ? { level: 'reseau', key: v, label: lib() } : { level: 'all', key: null, label: 'Tout le périmètre' };
        state.perimCtx = { reseau: v };
      } else if (niv === 'affaire') {
        state.selection = v ? { level: 'affaire', key: v, label: lib() }
          : (c.reseau ? { level: 'reseau', key: c.reseau, label: (allRawData.find(r => (r.RESEAU || '__sr') === c.reseau) || {}).RESEAU || 'Sans réseau' } : { level: 'all', key: null, label: 'Tout le périmètre' });
        state.perimCtx = { reseau: c.reseau, affaire: v };
      } else if (niv === 'site') {
        if (v) {
          state.selection = { level: 'site', key: v, label: lib() };
          try { const b = siteBus(); if (b) b.setSiteId(Number(v)); } catch (x) { }
        } else if (c.affaire) state.selection = { level: 'affaire', key: c.affaire, label: (allRawData.find(r => (r.AFFAIRE || '__sa') === c.affaire) || {}).AFFAIRE || 'Sans affaire' };
        else if (c.reseau) state.selection = { level: 'reseau', key: c.reseau, label: (allRawData.find(r => (r.RESEAU || '__sr') === c.reseau) || {}).RESEAU || 'Sans réseau' };
        else state.selection = { level: 'all', key: null, label: 'Tout le périmètre' };
        state.perimCtx = { reseau: c.reseau, affaire: c.affaire, site: v };
      } else if (niv === 'vendeur') {
        if (v) state.selection = { level: 'vendeur', key: v, label: lib() };
        else if (c.site) state.selection = { level: 'site', key: c.site, label: (allRawData.find(r => String(r.id_site) === String(c.site)) || {}).SITE || ('Site ' + c.site) };
        else if (c.affaire) state.selection = { level: 'affaire', key: c.affaire, label: (allRawData.find(r => (r.AFFAIRE || '__sa') === c.affaire) || {}).AFFAIRE || 'Sans affaire' };
        else if (c.reseau) state.selection = { level: 'reseau', key: c.reseau, label: (allRawData.find(r => (r.RESEAU || '__sr') === c.reseau) || {}).RESEAU || 'Sans réseau' };
        else state.selection = { level: 'all', key: null, label: 'Tout le périmètre' };
        state.perimCtx = { reseau: c.reseau, affaire: c.affaire, site: c.site, vendeur: v };
      }
      render();
    }));
    const go = root.querySelector('[data-pf-tableau]');
    if (go) go.addEventListener('click', () => { const t = root.querySelector('#pf-tree-card'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    const up = root.querySelector('[data-pf-haut]');
    if (up) up.addEventListener('click', ev => { ev.stopPropagation(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }

  function periodResume(deb, fin) {
    const f = (s) => { if (!s) return '?'; const d = new Date(String(s).slice(0, 10) + 'T12:00:00'); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }); };
    return f(deb) + ' → ' + f(fin);
  }

  // --- SÉLECTEUR DE PLAGE : un calendrier, deux clics ---------------------------
  function closeRangePickerPf() {
    const e = doc.getElementById('pf-dp'); if (e) e.remove();
    if (window.__pfDpOutside) { doc.removeEventListener('mousedown', window.__pfDpOutside, true); window.__pfDpOutside = null; }
  }
  async function applyPeriodPf(from, to) {
    closeRangePickerPf();
    if (!from || !to) return;
    const curDeb = String(getPeriode('deb') || '').slice(0, 10);
    const curFin = String(getPeriode('fin') || '').slice(0, 10);
    if (from === curDeb && to === curFin) return;
    const btn = getRoot() && getRoot().querySelector('#pf-range');
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Chargement…'; }
    setPeriode('deb', from);
    setPeriode('fin', to);
    try { await loadPerfData(from, to); } catch (e) { console.error('[perf] refetch', e); }
    state.selection = { level: 'all', key: null, label: 'Tout le périmètre' };
    state.busSelPending = true;
    state.mois = 'ALL';
    render();
  }
  function openRangePickerPf(anchor) {
    closeRangePickerPf();
    const pk = { month: null, start: null, end: null, hover: null };
    const cur = String(getPeriode('deb') || '').slice(0, 10);
    const m0 = cur ? new Date(cur + 'T12:00:00') : new Date();
    pk.month = new Date(m0.getFullYear(), m0.getMonth(), 1);

    const pop = doc.createElement('div'); pop.id = 'pf-dp';
    const r = anchor.getBoundingClientRect();
    const winW = (doc.defaultView || window).innerWidth || 360;
    const left = Math.min(Math.max(8, r.left), Math.max(8, winW - 274));   // borné à l'écran
    pop.style.cssText = 'position:fixed;z-index:9999;top:' + (r.bottom + 6) + 'px;left:' + left + 'px';
    injectDpStylePf();
    doc.body.appendChild(pop);

    function calHtml() {
      const y = pk.month.getFullYear(), m = pk.month.getMonth();
      const first = new Date(y, m, 1);
      const startIdx = (first.getDay() + 6) % 7;
      const nbDays = new Date(y, m + 1, 0).getDate();
      const today = ymd(new Date());
      const selA = pk.start, selB = pk.end || pk.hover;
      const lo = selA && selB ? (selA < selB ? selA : selB) : null;
      const hi = selA && selB ? (selA < selB ? selB : selA) : null;
      let h = '<div class="pf-dp-box">';
      h += '<div class="pf-dp-head"><button type="button" data-nav="-1">‹</button>' +
        '<span>' + esc(first.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })) + '</span>' +
        '<button type="button" data-nav="1">›</button></div>';
      h += '<div class="pf-dp-grid">';
      for (const d of ['L', 'M', 'M', 'J', 'V', 'S', 'D']) h += '<span class="pf-dp-dow">' + d + '</span>';
      for (let i = 0; i < startIdx; i++) h += '<span></span>';
      for (let d = 1; d <= nbDays; d++) {
        const ds = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        let cls = 'pf-dp-day';
        if (ds === today) cls += ' today';
        if (pk.start === ds || pk.end === ds) cls += ' sel';
        else if (lo && hi && ds > lo && ds < hi) cls += ' inr';
        h += '<span class="' + cls + '" data-d="' + ds + '">' + d + '</span>';
      }
      h += '</div>';
      h += '<div class="pf-dp-foot">' + (pk.start ? 'Cliquez la date de fin' : 'Cliquez la date de début') + '</div>';
      h += '</div>';
      return h;
    }
    function wire() {
      pop.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation();
        pk.month = new Date(pk.month.getFullYear(), pk.month.getMonth() + Number(b.getAttribute('data-nav')), 1);
        paint();
      }));
      pop.querySelectorAll('.pf-dp-day').forEach(c => {
        c.addEventListener('click', () => {
          const ds = c.getAttribute('data-d');
          if (!pk.start || pk.end) { pk.start = ds; pk.end = null; pk.hover = null; paint(); return; }
          pk.end = ds;
          let a = pk.start, b = pk.end;
          if (b < a) { const t = a; a = b; b = t; }
          applyPeriodPf(a, b);
        });
        c.addEventListener('mouseenter', () => {
          if (pk.start && !pk.end && pk.hover !== c.getAttribute('data-d')) { pk.hover = c.getAttribute('data-d'); paint(); }
        });
      });
    }
    function paint() { pop.innerHTML = calHtml(); wire(); }
    paint();
    window.__pfDpOutside = (e) => {
      if (!pop.contains(e.target) && e.target !== anchor && !anchor.contains(e.target)) closeRangePickerPf();
    };
    setTimeout(() => doc.addEventListener('mousedown', window.__pfDpOutside, true), 0);
  }
  function injectDpStylePf() {
    if (doc.getElementById('pf-dp-style')) return;
    const st = doc.createElement('style'); st.id = 'pf-dp-style';
    st.textContent = `
#pf-dp .pf-dp-box { background:#fff; border:1.5px solid #e8eef7; border-radius:12px; box-shadow:0 8px 30px rgba(42,94,169,.18); padding:13px; width:262px; font-family:"Nunito Sans",system-ui,sans-serif; }
#pf-dp .pf-dp-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; }
#pf-dp .pf-dp-head span { font-size:12px; font-weight:700; color:#2a5ea9; text-transform:capitalize; }
#pf-dp .pf-dp-head button { width:26px; height:26px; border:1.5px solid #e8eef7; background:#fff; border-radius:8px; cursor:pointer; color:#2a5ea9; font-size:13px; line-height:1; padding:0; }
#pf-dp .pf-dp-head button:hover { background:#f5f8fc; }
#pf-dp .pf-dp-grid { display:grid; grid-template-columns:repeat(7,33px); gap:2px; }
#pf-dp .pf-dp-dow { font-size:9px; color:#acc5e4; text-align:center; font-weight:800; padding-bottom:3px; }
#pf-dp .pf-dp-day { height:29px; line-height:29px; text-align:center; font-size:11px; color:#2c2c2a; border-radius:7px; cursor:pointer; }
#pf-dp .pf-dp-day:hover { background:#eef4fc; }
#pf-dp .pf-dp-day.today { box-shadow:inset 0 0 0 1.5px #acc5e4; }
#pf-dp .pf-dp-day.sel { background:#2a5ea9; color:#fff; font-weight:800; }
#pf-dp .pf-dp-day.inr { background:#eef4fc; }
#pf-dp .pf-dp-foot { margin-top:8px; text-align:center; font-size:10px; color:#9bb3d1; font-style:italic; }
`;
    doc.head.appendChild(st);
  }

  function resteAFaire(agg) {
    const k = kpiPivot(agg);
    return k ? num(agg[k.o]) - volTotal(agg, k) : null;
  }
  function resteDesc(a, b) {
    const ra = resteAFaire(a.agg), rb = resteAFaire(b.agg);
    if (ra === null && rb === null) return volTotal(b.agg, KPI_CDE) - volTotal(a.agg, KPI_CDE);
    if (ra === null) return 1;
    if (rb === null) return -1;
    return rb - ra;
  }
  function renderTree(rows) {
    __rowsCols = rows;
    const tree = buildTree(rows);
    if (!tree.length) return '<div class="pf-empty">Aucune donnée pour ce filtre.</div>';
    const sel = state.selection;
    const isSel = (lvl, key) => sel.level === lvl && String(sel.key) === String(key);
    const isCmp = (lvl, key) => state.compare.active && state.compare.items.some(x => x.level === lvl && String(x.key) === String(key));
    const cls = (lvl, key) => (isSel(lvl, key) ? ' is-selected' : '') + (isCmp(lvl, key) ? ' is-compared' : '');
    const collapseR = tree.length === 1;
    let body = '';
    for (const R of tree) {
      const rKey = 'r:' + R.key, rOpen = !!state.expanded[rKey] || collapseR;
      if (!collapseR)
        body += '<tr class="lv-reseau' + cls('reseau', R.key) + '" data-exp="' + esc(rKey) + '" data-lvl="reseau" data-key="' + esc(R.key) + '" data-label="' + esc(R.label) + '"><td>' + expIcon(rOpen) + esc(R.label) + '</td>' + kpiCellsTree(R.agg, R.label) + '</tr>';
      if (!rOpen) continue;
      const collapseA = collapseR && R.aff.length === 1;
      for (const A of R.aff) {
        const aKey = rKey + '|a:' + A.key, aOpen = !!state.expanded[aKey] || collapseA;
        if (!collapseA)
          body += '<tr class="lv-affaire' + cls('affaire', A.key) + '" data-exp="' + esc(aKey) + '" data-lvl="affaire" data-key="' + esc(A.key) + '" data-label="' + esc(A.label) + '"><td>' + expIcon(aOpen) + esc(A.label) + '</td>' + kpiCellsTree(A.agg, A.label) + '</tr>';
        if (!aOpen) continue;
        for (const S of A.sites) {
          const sKey = aKey + '|s:' + S.key, sOpen = !!state.expanded[sKey];
          body += '<tr class="lv-site' + cls('site', S.key) + '" data-exp="' + esc(sKey) + '" data-lvl="site" data-key="' + esc(S.key) + '" data-label="' + esc(S.label) + '"><td>' + expIcon(sOpen) + esc(S.label) + '</td>' + kpiCellsTree(S.agg, S.label) + '</tr>';
          if (!sOpen) continue;
          const collapseT = S.types.length === 1;
          for (const T of S.types) {
            const tKey = sKey + '|t:' + T.key, tOpen = !!state.expanded[tKey] || collapseT;
            const tSelKey = S.key + '~~' + T.key;
            if (!collapseT)
              body += '<tr class="lv-type' + cls('vntype', tSelKey) + '" data-exp="' + esc(tKey) + '" data-lvl="vntype" data-key="' + esc(tSelKey) + '" data-label="' + esc(T.label + ' — ' + S.label) + '"><td>' + expIcon(tOpen) + '<span class="pf-type-chip pf-type-' + esc(T.key) + '">' + esc(T.label) + '</span></td>' + kpiCellsTree(T.agg, S.label + ' ' + T.label) + '</tr>';
            if (!tOpen) continue;
            // Le plus en retard en tête : ce qui appelle une décision se lit
            // en premier, et les vendeurs sans objectif ferment la marche.
            const vend = IS_TC ? T.vend.slice().sort(resteDesc) : T.vend;
            for (const V of vend) {
              // La ligne de celui qui regarde est mise en évidence : dans une
              // équipe de neuf, se retrouver doit être immédiat.
              const moi = String(V.key) === String(monIdUser());
              body += '<tr class="lv-vendeur' + (collapseT ? '' : ' deep') + (moi ? ' is-moi' : '') + cls('vendeur', V.key) + '" data-lvl="vendeur" data-key="' + esc(V.key) + '" data-label="' + esc(V.label) + '"><td>' + esc(V.label) + (moi ? ' <span class="moi">vous</span>' : '') + (V.fonction ? ' <span class="fct">· ' + esc(V.fonction) + '</span>' : '') + '</td>' + kpiCellsTree(V.agg, V.label, true) + '</tr>';
            }
          }
        }
      }
    }
    let h = '<div class="pf-tree-wrap' + (IS_TC ? ' tc' : '') + '"><table class="pf-tree"><thead><tr><th>Périmètre</th>';
    for (const k of kpisVue()) h += '<th' + (k.mode !== 'obj' ? ' class="th-libre" title="Sans objectif — en % des commandes"' : '') + '>' + esc(k.label) + '</th>';
    if (IS_TC && state.vueTC === 'pilotage') h += '<th class="th-reste">Reste à faire</th>';
    h += '</tr></thead><tbody>' + body + '</tbody></table></div>';
    return h;
  }

  // --- GRAPHES ----------------------------------------------------------------
  function effectiveChildDim(rows) {
    const lvl = state.selection.level;
    const uniq = (fn) => { const s = new Set(); for (const r of rows) { const v = fn(r); if (v != null && v !== '') s.add(v); } return s; };

    if (lvl === 'vendeur') return { dim: 'kpi' };

    let chain = [];
    if (lvl === 'all') chain = ['reseau', 'affaire', 'site', 'vendeur'];
    else if (lvl === 'reseau') chain = ['affaire', 'site', 'vendeur'];
    else if (lvl === 'affaire') chain = ['site', 'vendeur'];
    else /* site ou vntype */ chain = ['vendeur'];

    const dimDef = {
      reseau: { keyFn: r => r.RESEAU || 'Sans réseau', labelFn: r => r.RESEAU || 'Sans réseau', title: 'réseau' },
      affaire: { keyFn: r => r.AFFAIRE || 'Sans affaire', labelFn: r => r.AFFAIRE || 'Sans affaire', title: 'affaire' },
      site: { keyFn: r => String(r.id_site), labelFn: r => r.SITE || ('Site ' + r.id_site), title: 'site' },
      vendeur: { keyFn: r => String(vendeurId(r)), labelFn: r => r.nom_complet_affichage || r.nomComplet, title: 'vendeur' }
    };

    for (let i = 0; i < chain.length; i++) {
      const d = dimDef[chain[i]];
      const count = uniq(d.keyFn).size;
      if (count > 1 || i === chain.length - 1) return { dim: chain[i], ...d };
    }
    return { dim: chain[chain.length - 1], ...dimDef[chain[chain.length - 1]] };
  }

  // En vue « Grands comptes », aucun objectif n'existe : comparer à zéro ou
  // afficher des taux d'atteinte n'a aucun sens. On bascule les deux
  // graphiques sur des volumes.
  function modeVolume() { return IS_TC && state.segment === 'grand_compte'; }
  // Écart au rythme par vendeur, en unités (commandes…) : réalisé − objectif × prorata.
  // Seuls les vendeurs (et chefs) qui ont un objectif sur l'indicateur.
  function vendeursRythme(rows, kr) {
    const k = KPIS.find(x => x.r === kr); if (!k || !k.o) return [];
    // v41 : regroupement au niveau suivant du périmètre (marque, affaire, site, vendeur).
    const d = effectiveChildDim(rows);
    const cle = d.dim === 'kpi' ? (r => String(vendeurId(r))) : d.keyFn;
    const lib = d.dim === 'kpi' || d.dim === 'vendeur'
      ? (r => r.nom_complet_affichage || r.nomComplet || ('Vendeur ' + vendeurId(r)))
      : d.labelFn;
    const par = {};
    for (const r of rows) {
      if (!estVendeurPerf(r)) continue;
      const id = String(cle(r));
      if (!par[id]) par[id] = { nom: lib(r), r: 0, o: 0 };
      par[id].r += num(r[k.r]); par[id].o += num(r[k.o]);
    }
    return Object.values(par).filter(v => v.o > 0)
      .map(v => Object.assign(v, { ecart: Math.round(v.r - v.o * __prorata) }))
      .sort((a, b) => a.ecart - b.ecart || a.nom.localeCompare(b.nom, 'fr'));
  }
  function chart2Title() {
    const rows = rowsForSelection();
    const d = effectiveChildDim(rows);
    if (d.dim === 'kpi') return modeVolume() ? 'Volume par indicateur' : 'Atteinte par indicateur';
    if (modeVolume()) return 'Commandes par ' + d.title;
    return IS_TC ? ('Atteinte de l\'objectif par ' + d.title) : ('Atteinte commandes par ' + d.title);
  }
  function chart2Data(rows) {
    const d = effectiveChildDim(rows);
    if (d.dim === 'kpi') {
      const a = sumAgg(rows);
      const ks = sansToyotaSeul(KPIS_OBJ, rows);
      return {
        labels: ks.map(k => k.label),
        values: ks.map(k => pct(a[k.r], a[k.o])),
        rea: ks.map(k => num(a[k.r])),
        obj: ks.map(k => num(a[k.o]))
      };
    }
    // Chaque vendeur est jugé sur SON objectif : les commandes quand il en a
    // un, sinon l'indicateur sur lequel son objectif porte réellement — un
    // vendeur société n'a pas d'objectif de commandes mais un objectif Pro.
    const m = {};
    for (const r of rows) {
      const k = d.keyFn(r); if (k == null || k === '') continue;
      if (!m[k]) { m[k] = { label: d.labelFn(r) }; for (const kp of KPIS_OBJ) m[k][kp.r] = 0, m[k][kp.o] = 0; }
      for (const kp of KPIS_OBJ) { m[k][kp.r] += num(r[kp.r]); m[k][kp.o] += num(r[kp.o]); }
    }
    const arr = Object.values(m).map(x => {
      let kp = KPIS_OBJ[0];
      if (num(x[kp.o]) <= 0) kp = KPIS_OBJ.find(z => num(x[z.o]) > 0) || kp;
      const rea = num(x[kp.r]), obj = num(x[kp.o]);
      const suffixe = obj <= 0 ? ' · sans objectif' : (kp === KPIS_OBJ[0] ? '' : ' · ' + kp.label);
      return { label: x.label + suffixe, p: pct(rea, obj), rea: rea, obj: obj };
    }).sort((a, b) => modeVolume() ? (b.rea - a.rea) : ((b.obj > 0) - (a.obj > 0) || b.p - a.p || b.rea - a.rea)).slice(0, 15);
    return {
      labels: arr.map(x => x.label),
      values: arr.map(x => x.p),
      rea: arr.map(x => x.rea),
      obj: arr.map(x => x.obj)
    };
  }
  function chart3Data() {
    const rows = rowsScopeNoMois();
    const m = {};
    for (const r of rows) {
      const ym = r.periode_ym; if (!ym) continue;
      if (!m[ym]) m[ym] = { rea: 0, obj: 0 };
      m[ym].rea += num(r.commandes_realisees);
      m[ym].obj += num(r.objectif_commandes);
    }
    const months = Object.keys(m).sort();
    return {
      labels: months.map(ym => new Date(ym + '-01T12:00:00').toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' })),
      rea: months.map(ym => m[ym].rea),
      obj: months.map(ym => m[ym].obj)
    };
  }

  let __c1 = null, __c2 = null, __c3 = null, __c4 = null;
  function loadChartJs() {
    const win = doc.defaultView || window;
    if (win.Chart) return Promise.resolve(win.Chart);
    if (window.__chartjsPromise) return window.__chartjsPromise;
    window.__chartjsPromise = new Promise((resolve, reject) => {
      const s = doc.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js';
      s.onload = () => resolve((doc.defaultView || window).Chart);
      s.onerror = (e) => { window.__chartjsPromise = null; reject(e); };
      doc.head.appendChild(s);
    });
    return window.__chartjsPromise;
  }
  async function drawCharts() {
    let Chart; try { Chart = await loadChartJs(); } catch (e) { console.error('[perf] Chart.js', e); return; }
    if (!Chart) return;
    if (__c1) { try { __c1.destroy(); } catch (e) { } __c1 = null; }
    if (__c2) { try { __c2.destroy(); } catch (e) { } __c2 = null; }
    if (__c3) { try { __c3.destroy(); } catch (e) { } __c3 = null; }
    if (__c4) { try { __c4.destroy(); } catch (e) { } __c4 = null; }
    const rows = rowsForSelection();
    const agg = sumAgg(rows);

    const c1 = doc.getElementById('pf-c1');
    if (c1) {
      __c1 = new Chart(c1.getContext('2d'), {
        type: 'bar',
        data: {
          labels: kpisObjAffiches().map(k => k.label), datasets: modeVolume()
            ? [{ label: 'Réalisé', data: kpisObjAffiches().map(k => volTotal(agg, k)), backgroundColor: '#2a5ea9', borderRadius: 3, maxBarThickness: 28 }]
            : [
              { label: 'Réalisé', data: kpisObjAffiches().map(k => agg[k.r]), backgroundColor: '#2a5ea9', borderRadius: 3, maxBarThickness: 28 },
              { label: 'Objectif', data: kpisObjAffiches().map(k => agg[k.o]), backgroundColor: '#d4e3f5', borderRadius: 3, maxBarThickness: 28 }
            ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: !modeVolume(), position: 'top', labels: { font: { size: 10 }, color: '#4a6a8a', boxWidth: 10, usePointStyle: true } } },
          scales: {
            x: { ticks: { font: { size: 10 }, color: '#7a9cc4' }, grid: { display: false } },
            y: { beginAtZero: true, ticks: { font: { size: 9 }, color: '#7a9cc4', precision: 0 }, grid: { color: '#eaf0f9' } }
          }
        }
      });
    }

    const c2 = doc.getElementById('pf-c2');
    if (c2) {
      const d = chart2Data(rows);
      const vol = modeVolume();
      const colors = vol ? d.rea.map(() => '#2a5ea9')
        : d.values.map((v, i) => (num(d.obj[i]) <= 0 && num(d.rea[i]) > 0) ? '#cbd5e1' : kpiColorPro(d.rea[i], d.obj[i]).bar);
      const display = d.values.map((v, i) => {
        const o = num(d.obj[i]), r = num(d.rea[i]);
        if (o > 0 && r <= 0) return 4;
        // Sans objectif, l'atteinte n'a pas de sens : barre grise minimale,
        // le volume reste lisible dans l'infobulle.
        if (o <= 0) return r > 0 ? 4 : 0;
        return v;
      });
      __c2 = new Chart(c2.getContext('2d'), {
        type: 'bar',
        data: { labels: vol ? d.labels.map(l => l.replace(' · sans objectif', '')) : d.labels, datasets: [{ label: vol ? 'Commandes' : '% atteinte', data: vol ? d.rea : display, backgroundColor: colors, borderRadius: 3, maxBarThickness: 20 }] },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          plugins: {
            legend: { display: false }, tooltip: {
              callbacks: {
                label: i => {
                  const j = i.dataIndex;
                  if (vol) return d.rea[j] + ' commande(s)';
                  if (num(d.obj[j]) <= 0) return d.rea[j] + ' commande(s) · pas d\'objectif fixé';
                  return d.rea[j] + ' / ' + d.obj[j] + ' · ' + d.values[j] + '%';
                }
              }
            }
          },
          scales: {
            x: vol
              ? { beginAtZero: true, ticks: { font: { size: 9 }, color: '#7a9cc4', precision: 0 }, grid: { color: '#eaf0f9' } }
              : { beginAtZero: true, suggestedMax: 100, ticks: { font: { size: 9 }, color: '#7a9cc4', callback: v => v + '%' }, grid: { color: '#eaf0f9' } },
            y: { ticks: { font: { size: 10 }, color: '#4a6a8a' }, grid: { display: false } }
          }
        }
      });
    }

    const fmtE = v => { const n = Math.round(v); return (n > 0 ? '+' : (n < 0 ? '−' : '')) + Math.abs(n); };
    const pr = __prorata;
    const statut = (r, o) => {
      if (o <= 0) return '#7a9cc4';
      if (pr < 0.03) return '#2a5ea9';
      const x = (r / o) / pr;            // 1 = pile dans le rythme
      return x >= 1.1 ? '#53bda7' : (x >= 0.9 ? '#fac055' : '#e07a6e');
    };

    // A — Où en est-on du mois ?
    const ca = doc.getElementById('pf-ca');
    if (ca) {
      const ks = selonUnivers(KPIS_OBJ).filter(k => num(agg[k.o]) > 0);
      // Même chiffre que les cartes du haut : volume TOTAL du périmètre (encadrement compris)
      const rea = ks.map(k => volTotal(agg, k)), obj = ks.map(k => num(agg[k.o]));
      const pct = ks.map((k, i) => Math.round(100 * rea[i] / obj[i]));
      const proj = ks.map((k, i) => pr >= 0.03 ? Math.round(rea[i] / pr) : null);
      const projPct = ks.map((k, i) => proj[i] == null ? 0 : Math.round(100 * proj[i] / obj[i]));
      const theo = Math.round(pr * 100);
      const xmax = Math.min(150, Math.max(100, theo + 10, ...pct.map(v => v + 5), ...projPct));
      const pluginA = {
        id: 'pfMois',
        afterDatasetsDraw(ch) {
          const g = ch.ctx, xs = ch.scales.x, ys = ch.scales.y;
          g.save();
          ks.forEach((k, i) => {
            const y = ys.getPixelForValue(i);
            const xEnd = xs.getPixelForValue(Math.min(Math.max(pct[i], projPct[i]), xmax));
            const manque = Math.round(rea[i] - obj[i] * pr);
            const xc = ch.chartArea.right + 12;
            g.textAlign = 'left'; g.textBaseline = 'middle';
            g.fillStyle = '#1f4a87'; g.font = '800 12px "Nunito Sans", sans-serif';
            const t1 = rea[i] + ' / ' + obj[i];
            g.fillText(t1, xc, y - 7);
            let t2 = proj[i] != null ? 'proj. ' + proj[i] : '';
            if (pr >= 0.03) t2 += (t2 ? '  ·  ' : '') + fmtE(manque) + ' vs rythme';
            g.fillStyle = manque < 0 ? '#b23433' : (manque > 0 ? '#2c7a68' : '#8a6410'); g.font = '700 10.5px "Nunito Sans", sans-serif';
            g.fillText(t2, xc, y + 8);
          });
          const x = xs.getPixelForValue(theo);
          g.strokeStyle = '#e0a93a'; g.lineWidth = 2; g.setLineDash([5, 4]);
          g.beginPath(); g.moveTo(x, ys.top - 4); g.lineTo(x, ys.bottom); g.stroke(); g.setLineDash([]);
          g.fillStyle = '#c98a10'; g.font = '700 10px "Nunito Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'bottom';
          g.fillText('rythme ' + theo + ' %', x, ys.top - 6);
          g.restore();
        }
      };
      __c1 = new Chart(ca.getContext('2d'), {
        type: 'bar',
        data: {
          labels: ks.map(k => k.label),
          datasets: [
            { label: 'Réalisé', data: pct, backgroundColor: ks.map((k, i) => statut(rea[i], obj[i])), borderRadius: 3, barPercentage: 0.55, categoryPercentage: 1, grouped: false, order: 1 },
            { label: 'Projection fin de mois', data: projPct.map(v => Math.min(v, xmax)), backgroundColor: ks.map((k, i) => statut(rea[i], obj[i]) + '40'), borderRadius: 3, barPercentage: 0.55, categoryPercentage: 1, grouped: false, order: 2 }
          ]
        },
        plugins: [pluginA],
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { top: 18, right: 170 } },
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: i => i.datasetIndex === 0
              ? 'Réalisé ' + rea[i.dataIndex] + ' / ' + obj[i.dataIndex] + ' (' + pct[i.dataIndex] + ' %)'
              : 'Projection fin de mois ' + (proj[i.dataIndex] == null ? '—' : proj[i.dataIndex] + ' (' + projPct[i.dataIndex] + ' %)') } }
          },
          scales: {
            x: { beginAtZero: true, max: xmax, ticks: { font: { size: 9 }, color: '#7a9cc4', callback: v => v + '%' }, grid: { color: '#eaf0f9' } },
            y: { ticks: { font: { size: 12, weight: '700', family: 'Nunito Sans' }, color: '#1f4a87' }, grid: { display: false } }
          }
        }
      });
    }

    // B — Qui est en avance, qui est en retard (en unités, pas en %)
    const cb = doc.getElementById('pf-cb');
    if (cb) {
      const v = vendeursRythme(rows, state.cbKpi);
      const k = KPIS.find(x => x.r === state.cbKpi) || KPI_CDE;
      const unite = /^Cde/.test(k.label) ? 'cdes' : '';
      const ext = Math.max(2, ...v.map(x => Math.abs(x.ecart))) + 1;
      const pluginB = {
        id: 'pfRythme',
        afterDatasetsDraw(ch) {
          const g = ch.ctx, xs = ch.scales.x, ys = ch.scales.y;
          g.save();
          g.strokeStyle = '#7a9cc4'; g.lineWidth = 1;
          const x0 = xs.getPixelForValue(0);
          g.beginPath(); g.moveTo(x0, ys.top); g.lineTo(x0, ys.bottom); g.stroke();
          const xc = ch.chartArea.right + 12;
          v.forEach((x, i) => {
            const y = ys.getPixelForValue(i);
            g.textAlign = 'left'; g.textBaseline = 'middle';
            g.fillStyle = x.ecart < 0 ? '#b23433' : (x.ecart > 0 ? '#2c7a68' : '#8a6410');
            g.font = '800 12px "Nunito Sans", sans-serif';
            const t1 = fmtE(x.ecart) + (unite ? ' ' + unite : '');
            g.fillText(t1, xc, y);
            const w = g.measureText(t1).width;
            g.fillStyle = '#7a9cc4'; g.font = '600 10.5px "Nunito Sans", sans-serif';
            g.fillText('  ' + x.r + ' / ' + x.o, xc + w, y);
          });
          g.restore();
        }
      };
      __c2 = new Chart(cb.getContext('2d'), {
        type: 'bar',
        data: { labels: v.map(x => x.nom), datasets: [{ label: 'Écart au rythme', data: v.map(x => x.ecart),
          backgroundColor: v.map(x => x.ecart < 0 ? '#e07a6e' : (x.ecart > 0 ? '#53bda7' : '#fac055')), borderRadius: 3, barPercentage: 0.6, minBarLength: 3 }] },
        plugins: [pluginB],
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          layout: { padding: { right: 120 } },
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: i => {
            const x = v[i.dataIndex];
            return x.r + ' réalisé(s) · attendu à date ' + Math.round(x.o * pr) + ' · objectif du mois ' + x.o;
          } } } },
          scales: {
            x: { min: -ext, max: ext, ticks: { font: { size: 10 }, color: '#7a9cc4', precision: 0, stepSize: Math.max(1, Math.ceil(ext / 4)), callback: val => fmtE(val) }, grid: { color: '#eaf0f9' } },
            y: { ticks: { font: { size: 12, weight: '700', family: 'Nunito Sans' }, color: '#1f4a87' }, grid: { display: false } }
          }
        }
      });
    }

    const c3 = doc.getElementById('pf-c3');
    if (c3) {
      const d = chart3Data();
      __c3 = new Chart(c3.getContext('2d'), {
        data: {
          labels: d.labels, datasets: [
            { type: 'bar', label: 'Réalisé', data: d.rea, backgroundColor: '#53bda7', borderRadius: 3, maxBarThickness: 34 },
            {
              type: 'line', label: 'Objectif', data: d.obj, borderColor: '#fac055', backgroundColor: '#fac055',
              borderWidth: 2, borderDash: [6, 4], pointRadius: 3, pointBackgroundColor: '#fac055', tension: 0.2
            }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'top', labels: { font: { size: 10 }, color: '#4a6a8a', boxWidth: 10, usePointStyle: true } } },
          scales: {
            x: { ticks: { font: { size: 10 }, color: '#7a9cc4' }, grid: { display: false } },
            y: { beginAtZero: true, ticks: { font: { size: 9 }, color: '#7a9cc4', precision: 0 }, grid: { color: '#eaf0f9' } }
          }
        }
      });
    }
  }

  // --- POPUP DÉTAIL (avec synthèse panier moyen + taux d'équipement) -------------
  function closePopup() { const e = doc.getElementById('perf-popup-overlay'); if (e) e.remove(); }
  function canDownloadPdf(pdfDoc) {
    if (!pdfDoc) return false;
    if (viewerIdUser && String(pdfDoc.id_user_creation) === String(viewerIdUser)) return true;
    return perimSites.indexOf(Number(pdfDoc.id_site)) !== -1;
  }
  async function downloadPdf(storagePath, idPropaleBdc, pdfIcon) {
    const userJwt = await getUserJwt(); if (!userJwt) { console.error('Pas de JWT'); return; }
    pdfIcon.style.opacity = '0.4'; pdfIcon.style.pointerEvents = 'none';
    try {
      const res = await fetch(SUPABASE_URL + '/storage/v1/object/sign/commercial-documents/' + storagePath,
        { method: 'POST', headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + userJwt, 'Content-Type': 'application/json' }, body: JSON.stringify({ expiresIn: 60 }) });
      if (!res.ok) { console.error('Erreur signed URL'); return; }
      const data = await res.json(); if (!data.signedURL) { console.error('Pas de signedURL'); return; }
      const a = doc.createElement('a'); a.href = SUPABASE_URL + '/storage/v1' + data.signedURL; a.download = 'bdc_' + idPropaleBdc + '.pdf'; a.target = '_blank'; a.click();
    } catch (e) { console.error('Erreur PDF', e); }
    finally { pdfIcon.style.opacity = '1'; pdfIcon.style.pointerEvents = 'auto'; }
  }
  function normVnVo(v) {
    if (v == null) return '';
    const s = String(v).trim().toUpperCase();
    if (s === 'VN' || s === 'NEUF' || s === 'N') return 'VN';
    if (s === 'VO' || s === 'OCCASION' || s === 'O') return 'VO';
    return s;
  }
  // --- PANNEAU DE DÉTAIL TEAM COLIN ----------------------------------------------
  // Les commandes s'empilent sous forme de cartes identiques à celles du
  // kanban : mêmes couleurs, mêmes pastilles de statut BACS, mêmes gestes —
  // le nom du client ouvre sa fiche, la loupe la consultation, « B » BACS.
  // Les gestes de pilotage du kanban (déplacer, archiver) n'y sont pas : depuis
  // Performances on consulte une vente déjà faite.
  const PASTILLES_BACS_TC = {
    'Printed':            ['Éditée', '#8a5a00', '#fdf2dd'],
    'Awaiting Approval':  ['Approbation lancée', '#1f4a87', '#eaf0f9'],
    'Refused':            ['Refusée', '#a32d2d', '#fcebeb'],
    'Transmitted to TFR': ['Transmise à TFR', '#1d6e5f', '#e1f5ee'],
    'Validated':          ['Validée', '#1d6e5f', '#e1f5ee'],
    'Delivered':          ['Livrée', '#1d6e5f', '#e1f5ee'],
    'Closed':             ['Clôturée', '#5a6b86', '#eef2f8']
  };
  const DRAPEAUX_TC = [
    ['est_pro', 'Pro', 'pro_realises'], ['est_phev_ev', 'PHEV/EV', 'phev_ev_realises'],
    ['est_fi', 'FI', 'financements_realises'], ['est_vu', 'VU', 'vu_realises'],
    ['est_kinto', 'Kinto', 'kinto_realises'], ['est_arval', 'Arval', 'arval_realises'],
    ['est_vdvk', 'VD/VK', 'vdvk_realises'], ['est_loa', 'LOA', 'loa_realises'],
    ['est_pack_premium', 'Pack Premium', 'pack_premium_realises'],
    ['est_gravage', 'Roole', 'gravages_realises'], ['est_reprise', 'Reprise', 'reprises_realises']
  ];
  const ICO_LOUPE = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>';

  function ageJoursTC(jour) {
    if (!jour) return null;
    const d = new Date(jour + 'T12:00:00');
    return Math.max(0, Math.round((Date.now() - d.getTime()) / 86400000));
  }
  function carteTC(c, kpiKey) {
    const vt = String(c.vn_vo || '').toUpperCase() === 'VO' ? 'vo' : 'vn';
    const p = PASTILLES_BACS_TC[c.statut_bacs];
    const j = ageJoursTC(c.jour_win);
    let h = '<div class="pfk-card vt-' + vt + '">';
    let bandeau = '';
    if (p) bandeau += '<span class="pfk-past" style="color:' + p[1] + ';background:' + p[2] + '">' + esc(p[0]) + '</span>';
    if (c.num_commande) bandeau += '<span class="pfk-num">Cde ' + esc(c.num_commande) + '</span>';
    if (bandeau) h += '<div>' + bandeau + '</div>';
    h += '<div class="pfk-cli">'
      + (c.id_client_vu != null
          ? '<button type="button" class="pfk-cli-l" data-fiche="' + esc(c.id_client_vu) + '" title="Ouvrir la fiche client">' + esc(c.nom_client) + '</button>'
          : '<span>' + esc(c.nom_client) + '</span>')
      + '<span class="pfk-ctype">' + (c.est_pro ? 'Société' : 'Particulier') + '</span></div>';
    h += '<div class="pfk-veh"><span class="pfk-dot"></span>' + esc(c.libelle_vehicule || '—')
      + ' <span class="pfk-vt">' + esc(c.vn_vo || '') + '</span></div>';
    h += '<div class="pfk-row"><span class="pfk-eur">' + esc(fmtEur(c.montant)) + '</span>'
      + '<span class="pfk-date">' + (c.jour_win ? new Date(c.jour_win + 'T12:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) : '') + '</span>'
      + (j == null ? '' : '<span class="pfk-age ' + (j <= 7 ? 'ok' : (j <= 21 ? 'warn' : 'late')) + '">' + j + ' j</span>') + '</div>';
    const tags = DRAPEAUX_TC.map(d => c[d[0]]
      ? '<span class="pfk-tag' + (d[2] === kpiKey ? ' on' : '') + '">' + esc(d[1]) + '</span>' : '').join('');
    if (tags) h += '<div class="pfk-tags">' + tags + '</div>';
    h += '<div class="pfk-act">'
      + '<button type="button" class="pfk-ic" data-consulter="' + esc(c.id_propale_bdc) + '" title="Consulter la commande">' + ICO_LOUPE + '</button>'
      + (c.bacs_sf_id ? '<button type="button" class="pfk-ic pfk-b" data-bacs="' + esc(c.bacs_sf_id) + '" title="Ouvrir dans BACS">B</button>' : '')
      + '</div>';
    return h + '</div>';
  }

  function closeDrawerTC() { const e = doc.getElementById('perf-drawer'); if (e) e.remove(); }
  if (!window.__perfEscTC) {
    window.__perfEscTC = true;
    doc.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawerTC(); });
  }

  async function openDrawerTC(ids, titleLabel, kpiKey) {
    closeDrawerTC();
    if (!ids || !ids.length) return;
    if (!SUPABASE_KEY) SUPABASE_KEY = getSupabaseKey();
    const userJwt = await getUserJwt();
    if (!userJwt) { console.error('[perf] panneau : pas de jeton de session'); return; }

    const wrap = doc.createElement('div'); wrap.id = 'perf-drawer';
    wrap.innerHTML = '<div class="pfd-voile"></div><aside class="pfd" role="dialog" aria-modal="true" aria-label="Détail des commandes">'
      + '<header><button type="button" class="pfd-x" aria-label="Fermer">&times;</button>'
      + '<div class="pfd-kpi">' + esc(titleLabel) + '</div>'
      + '<div class="pfd-n">Chargement…</div></header>'
      + '<div class="pfd-corps"></div></aside>';
    doc.body.appendChild(wrap);
    wrap.querySelector('.pfd-voile').addEventListener('click', closeDrawerTC);
    wrap.querySelector('.pfd-x').addEventListener('click', closeDrawerTC);

    let cartes = [];
    try {
      const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/bdc_cartes_tc', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + userJwt, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_ids: [...new Set(ids)].map(Number) })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      cartes = await res.json();
    } catch (e) { console.error('[perf] bdc_cartes_tc', e); }
    if (!doc.getElementById('perf-drawer')) return;   // fermé entre-temps

    const nb = cartes.length;
    const total = cartes.reduce((a, c) => a + num(c.montant), 0);
    const acc = cartes.reduce((a, c) => a + num(c.accessoires_ht), 0);
    wrap.querySelector('.pfd-n').innerHTML =
      '<span><b>' + nb + '</b> commande' + (nb > 1 ? 's' : '') + '</span>'
      + '<span><b>' + esc(fmtEur(total)) + '</b></span>'
      + '<span><b>' + esc(fmtEur(acc)) + '</b> accessoires HT</span>';
    wrap.querySelector('.pfd-corps').innerHTML = nb
      ? '<div class="pfd-pile">' + cartes.map(c => carteTC(c, kpiKey)).join('') + '</div>'
      : '<p class="pfd-vide">Aucune commande sur ce critère.</p>';

    wrap.addEventListener('click', (e) => {
      const f = e.target.closest('[data-fiche]');
      if (f) { ouvrirFicheClient(f.getAttribute('data-fiche')); return; }
      const v = e.target.closest('[data-consulter]');
      if (v) { ouvrirConsultation(v.getAttribute('data-consulter')); return; }
      const b = e.target.closest('[data-bacs]');
      if (b) { window.open(BACS_BASE + 'detail/' + b.getAttribute('data-bacs'), '_blank', 'noopener'); return; }
    });
  }

  const BACS_BASE = 'https://toyota-france.my.site.com/bacs2/s/';

  // Navigation : exactement les chemins du kanban, repris de kanban.js v47 —
  // deux écrans qui ouvrent la même commande ne doivent pas diverger.
  const PAGE_FICHE_ID = '259f1951-a2d4-4b90-ac83-0b3febe1d4ec';
  const PATH_FICHE_CLIENT = '/fr/fiche-client';
  const TAB_PCOM = 5;                                        // onglet Propositions commerciales
  const VAR_ID_PROPALE = 'aac565e9-ad32-4f81-bf8d-adb611322e62';
  const PROPALE_VN_URL = 'https://cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@d9068ea41e5bf7964b640c6bd789fa6cdf489695/propale-vn.js';

  function inEditorPf() { try { return window.self !== window.top; } catch (e) { return true; } }
  function pfGoTo(pageId, path) {
    if (inEditorPf()) { try { if (pageId) { wwLib.wwApp.goTo(pageId); return; } } catch (e) { } }
    try { if (path) { wwLib.goTo(path); return; } } catch (e) { }
    try { if (pageId) { wwLib.wwApp.goTo(pageId); } } catch (e) { }
  }
  function ouvrirFicheClient(idClientVu) {
    if (!idClientVu) return;
    try {
      // fiche-shell lit l'IDVu dans SA variable et recharge le client lui-même ;
      // l'onglet voulu passe par un global.
      try { wwLib.wwVariable.updateValue(VAR_CLIENT, { IDVu: Number(idClientVu) }); } catch (e) { }
      try { const w = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; w.__odFicheTab = TAB_PCOM; } catch (e) { }
      pfGoTo(PAGE_FICHE_ID, PATH_FICHE_CLIENT);
    } catch (e) { console.error('[perf] fiche client', e); }
  }

  // L'adresse du module VN est celle que le socle résout pour ce tenant ;
  // l'adresse figée n'est qu'un repli (même précaution que le kanban, où une
  // version publiée n'était jamais chargée).
  function chargerPropaleVN() {
    if (window.oropraPropaleVN) return Promise.resolve();
    if (window.__oropraPropaleVNChargement) return window.__oropraPropaleVNChargement;
    window.__oropraPropaleVNChargement = new Promise((resolve, reject) => {
      const man = window.OD && window.OD.manifest && window.OD.manifest['propale-vn'];
      const url = (man && man.cdn_url) || PROPALE_VN_URL;
      const sc = doc.createElement('script'); sc.src = url; sc.async = true;
      sc.onload = () => resolve(); sc.onerror = () => reject(new Error('propale-vn.js introuvable'));
      doc.head.appendChild(sc);
    });
    return window.__oropraPropaleVNChargement;
  }
  // Consultation en surcouche, comme la loupe du kanban : on reste dans
  // Performances, le panneau et la grille sont retrouvés en fermant.
  async function ouvrirConsultation(idPropale) {
    const prev = doc.getElementById('vn-edit-overlay'); if (prev) prev.remove();
    const ov = doc.createElement('div');
    ov.id = 'vn-edit-overlay';
    // Le panneau des cartes est à 9999 : la consultation doit passer devant,
    // sinon elle s'ouvre derrière la pile et paraît ne rien faire.
    ov.style.cssText = 'position:fixed;inset:0;z-index:10050;display:flex;align-items:flex-start;justify-content:center;padding:20px;background:rgba(31,74,133,.45);overflow-y:auto';
    const modal = doc.createElement('div');
    modal.style.cssText = 'background:#fff;border-radius:18px;width:100%;max-width:1220px;box-shadow:0 30px 80px rgba(31,74,133,.35);margin:auto;position:relative;padding:20px';
    const close = doc.createElement('button');
    close.type = 'button'; close.textContent = '✕';
    close.style.cssText = 'position:absolute;top:-12px;right:-12px;width:34px;height:34px;border-radius:50%;border:1.5px solid #e2eaf5;background:#fff;cursor:pointer;color:#7a98c5;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 8px rgba(31,74,133,.25);z-index:20';
    const anchor = doc.createElement('div');
    const fermer = () => { try { ov.remove(); } catch (e) { } };
    close.addEventListener('click', fermer);
    ov.addEventListener('mousedown', e => { if (e.target === ov) fermer(); });
    modal.appendChild(close); modal.appendChild(anchor); ov.appendChild(modal); doc.body.appendChild(ov);
    anchor.innerHTML = '<div style="padding:36px;color:#7a98c5;text-align:center">Chargement de la proposition…</div>';
    try {
      try { wwLib.wwVariable.updateValue(VAR_ID_PROPALE, Number(idPropale)); } catch (e) { }
      await chargerPropaleVN();
      const m = window.oropraPropaleVN;
      if (!m || !m.mount) throw new Error('module VN indisponible');
      await m.mount(anchor, Object.assign({}, ctx, { onClose: fermer }));
      anchor.addEventListener('click', e => { const a = e.target.closest('a[target="_blank"]'); if (a) fermer(); });
    } catch (e) {
      anchor.innerHTML = '<div style="padding:24px;color:#e24b4a;font-weight:600">Impossible de charger la consultation : ' + esc((e && e.message) || String(e)) + '</div>';
    }
  }

  async function openPopup(ids, titleLabel) {
    closePopup();
    if (!ids || !ids.length) return;
    if (!SUPABASE_KEY) SUPABASE_KEY = getSupabaseKey();
    // Les 4 lectures ci-dessous portent sur des tables bornees au perimetre.
    // Elles doivent passer par le jeton de SESSION : avec la cle anon elles
    // tournaient sous le role anon, qui ne matche aucune policy (resultat
    // vide, sans erreur) et n'a plus aucun privilege de table depuis le
    // lot 29 (erreur explicite).
    const userJwt = await getUserJwt();
    if (!userJwt) { console.error('[perf] popup detail : pas de jeton de session'); return; }
    const idsStr = [...new Set(ids)].join(',');
    let propales = []; const stockMap = {}, clientMap = {}, pdfMap = {};
    try {
      const res = await fetch(SUPABASE_URL + '/rest/v1/PROPALE_BDC?id_propale_bdc=in.(' + idsStr + ')&select=id_propale_bdc,id_client_vu,VIN,"TotalProp","DateLivraison","TypeFinancement","Contrat_Service","GravageSimple","GravageFranchiseAccident","Waxoyl","VN_VO","LABEL","id_site","id_user_creation","RepriseVehicule"',
        { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + userJwt } });
      propales = await res.json();
    } catch (e) { console.error(e); }
    if (state.vnvo !== 'ALL') {
      propales = propales.filter(p => normVnVo(p.VN_VO) === state.vnvo);
    }
    const vins = [...new Set(propales.map(p => p.VIN).filter(Boolean))];
    if (vins.length) {
      try {
        const r2 = await fetch(SUPABASE_URL + '/rest/v1/STOCKVO?VIN=in.(' + vins.join(',') + ')&select=VIN,"MARQUE_DMS","MODELE_DMS","DESIGNATION_DMS","NO_IMMAT"', { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + userJwt } });
        for (const s of await r2.json()) stockMap[s.VIN] = s;
      } catch (e) { console.error(e); }
    }
    const clientIds = [...new Set(propales.map(p => p.id_client_vu).filter(Boolean))].join(',');
    if (clientIds) {
      try {
        const r3 = await fetch(SUPABASE_URL + '/rest/v1/CLIENT?IDVu=in.(' + clientIds + ')&select=*', { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + userJwt } });
        for (const c of await r3.json()) clientMap[c.IDVu] = c;
      } catch (e) { console.error(e); }
    }
    try {
      const r4 = await fetch(SUPABASE_URL + '/rest/v1/generated_documents?id_propale_bdc=in.(' + idsStr + ')&type=eq.bon_de_commande&status=eq.ready&order=created_at.desc&select=id,id_propale_bdc,storage_path,id_site,id_user_creation,created_at', { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + userJwt } });
      for (const d of await r4.json()) { const k = String(d.id_propale_bdc); if (!pdfMap[k]) pdfMap[k] = d; }
    } catch (e) { console.error(e); }

    const overlay = doc.createElement('div'); overlay.id = 'perf-popup-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(42,94,169,0.18);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px';
    overlay.addEventListener('click', e => { if (e.target === overlay) closePopup(); });
    const modal = doc.createElement('div'); modal.style.cssText = 'background:#fff;border-radius:12px;box-shadow:0 8px 40px rgba(42,94,169,0.18);width:90%;max-width:950px;max-height:80vh;display:flex;flex-direction:column;overflow:hidden';
    const header = doc.createElement('div'); header.style.cssText = 'background:#2a5ea9;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0';
    header.appendChild(el('div', 'color:#fff;font-size:13px;font-weight:500', titleLabel));
    const btnClose = doc.createElement('button'); btnClose.style.cssText = 'width:26px;height:26px;border-radius:50%;border:none;background:rgba(255,255,255,0.2);color:#fff;font-size:18px;cursor:pointer;line-height:1;padding:0'; btnClose.textContent = '×'; btnClose.addEventListener('click', closePopup);
    header.appendChild(btnClose); modal.appendChild(header);
    const bodyDiv = doc.createElement('div'); bodyDiv.style.cssText = 'overflow:auto;flex:1;padding:16px';

    const nb = propales.length;
    const total = propales.reduce((s, p) => s + (p.TotalProp ? parseFloat(p.TotalProp) : 0), 0);
    const nFin = propales.filter(p => p.TypeFinancement && p.TypeFinancement.trim()).length;
    const nCS = propales.filter(p => p.Contrat_Service && p.Contrat_Service.trim() && p.Contrat_Service.toLowerCase() !== 'aucun').length;
    const nGr = propales.filter(p => p.GravageSimple || p.GravageFranchiseAccident).length;
    const nWx = propales.filter(p => p.Waxoyl).length;
    const nRp = propales.filter(p => p.RepriseVehicule).length;
    const pe = (n) => nb > 0 ? Math.round(n / nb * 100) : 0;
    const peCol = (p) => p >= 60 ? '#085041' : p >= 30 ? '#633806' : '#791f1f';
    const synth = doc.createElement('div');
    synth.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px';
    const tag = (label, value, color) => '<span style="background:#f5f8fc;border:1px solid #eaf0f9;border-radius:8px;padding:6px 12px;font-size:11px;color:#4a6a8a;font-family:-apple-system,BlinkMacSystemFont,sans-serif">' + label + ' <b style="color:' + (color || '#2a5ea9') + ';font-size:12px">' + value + '</b></span>';
    synth.innerHTML =
      tag('Commandes', nb) +
      tag('Panier moyen', (nb > 0 ? Math.round(total / nb).toLocaleString('fr-FR') : 0) + ' €') +
      tag('Financement', pe(nFin) + '%', peCol(pe(nFin))) +
      (IS_TC
        ? tag('Gravage', pe(nGr) + '%', peCol(pe(nGr))) +
          tag('Reprise', pe(nRp) + '%', peCol(pe(nRp)))
        : tag('CS', pe(nCS) + '%', peCol(pe(nCS))) +
          tag('Gravage', pe(nGr) + '%', peCol(pe(nGr))) +
          tag('Waxoyl', pe(nWx) + '%', peCol(pe(nWx))));
    bodyDiv.appendChild(synth);

    const table = doc.createElement('table'); table.style.cssText = 'width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed;min-width:760px';
    const cg = doc.createElement('colgroup');(IS_TC ? ['150px', '170px', '90px', '80px', '110px', '60px', '60px', '40px'] : ['140px', '150px', '90px', '80px', '100px', '55px', '60px', '60px', '40px']).forEach(w => { const c = doc.createElement('col'); c.style.width = w; cg.appendChild(c); }); table.appendChild(cg);
    const thead = doc.createElement('thead'); const hr = doc.createElement('tr'); hr.style.cssText = 'background:#2a5ea9';
    (IS_TC ? ['Client', 'Véhicule', 'Montant TTC', 'Date', 'Financement', 'Gravage', 'Reprise', ''] : ['Client', 'Véhicule', 'Montant TTC', 'Date', 'Financement', 'CS', 'Gravage', 'Waxoyl', '']).forEach((h, i, arr) => { const th = doc.createElement('th'); th.style.cssText = 'color:#fff;font-weight:400;padding:7px 10px;text-align:left;font-size:10px'; if (i === 0) th.style.borderRadius = '5px 0 0 5px'; if (i === arr.length - 1) th.style.borderRadius = '0 5px 5px 0'; th.textContent = h; hr.appendChild(th); }); thead.appendChild(hr); table.appendChild(thead);
    const tbody = doc.createElement('tbody'); let totalMontant = 0;
    for (const p of propales) {
      const c = clientMap[p.id_client_vu] || {}, s = stockMap[p.VIN] || {}, pdfDoc = pdfMap[String(p.id_propale_bdc)]; const hasPdf = canDownloadPdf(pdfDoc);
      const tr = doc.createElement('tr'); tr.style.cssText = 'border-bottom:0.5px solid #eaf0f9'; tr.onmouseenter = () => tr.style.background = '#f5f8fc'; tr.onmouseleave = () => tr.style.background = '';
      const nomClient = ((c.NOM || '') + ' ' + (c.PRENOM || '')).trim() || '—';
      const vehicule = s.DESIGNATION_DMS || ((s.MARQUE_DMS || '') + ' ' + (s.MODELE_DMS || '')).trim() || p.LABEL || '—';
      const montant = p.TotalProp ? parseFloat(p.TotalProp) : 0; totalMontant += montant;
      const tdC = doc.createElement('td'); tdC.style.cssText = 'padding:8px 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
      const link = el('span', 'color:#2a5ea9;font-weight:500;cursor:pointer;text-decoration:underline;font-size:12px', nomClient);
      link.addEventListener('click', () => { closePopup(); wwLib.wwVariable.updateValue(VAR_CLIENT, c); wwLib.goTo({ name: 'Fiche Client' }); });
      tdC.appendChild(link); tr.appendChild(tdC);
      const tdV = doc.createElement('td'); tdV.style.cssText = 'padding:8px 10px';
      tdV.appendChild(el('div', 'color:#4a6a8a;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', vehicule));
      tdV.appendChild(el('div', 'color:#acc5e4;font-size:10px;margin-top:1px', s.NO_IMMAT || '—')); tr.appendChild(tdV);
      const cells = [
        { v: montant ? montant.toLocaleString('fr-FR', { minimumFractionDigits: 0 }) + ' €' : '—', css: 'color:#2a5ea9;font-weight:500;text-align:right' },
        { v: p.DateLivraison ? new Date(p.DateLivraison).toLocaleDateString('fr-FR') : '—', css: 'color:#7a9cc4' },
        { v: (p.TypeFinancement && p.TypeFinancement.trim()) ? p.TypeFinancement : '—', css: 'color:#4a6a8a;font-size:11px' }
      ].concat(IS_TC ? [
        { v: (p.GravageSimple || p.GravageFranchiseAccident) ? '✓' : '—', css: 'text-align:center' },
        { v: p.RepriseVehicule ? '✓' : '—', css: 'text-align:center' }
      ] : [
        { v: (p.Contrat_Service && p.Contrat_Service.trim() && p.Contrat_Service.toLowerCase() !== 'aucun') ? '✓' : '—', css: 'text-align:center' },
        { v: (p.GravageSimple || p.GravageFranchiseAccident) ? '✓' : '—', css: 'text-align:center' },
        { v: p.Waxoyl ? '✓' : '—', css: 'text-align:center' }
      ]);
      for (const cell of cells) { const td = doc.createElement('td'); td.style.cssText = 'padding:8px 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' + cell.css + (cell.v === '✓' ? ';color:#53bda7;font-weight:500' : (cell.v === '—' ? ';color:#acc5e4' : '')); td.textContent = cell.v; tr.appendChild(td); }
      const tdP = doc.createElement('td'); tdP.style.cssText = 'padding:8px 10px;text-align:center';
      if (hasPdf) {
        const ic = doc.createElement('span'); ic.style.cssText = 'cursor:pointer;color:#a32d2d;display:inline-flex'; ic.title = 'Télécharger le BDC';
        ic.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>';
        ic.addEventListener('click', e => { e.stopPropagation(); downloadPdf(pdfDoc.storage_path, p.id_propale_bdc, ic); }); tdP.appendChild(ic);
      } else tdP.appendChild(el('span', 'color:#d4e3f5', '—'));
      tr.appendChild(tdP); tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    const tfoot = doc.createElement('tfoot'); const totr = doc.createElement('tr'); totr.style.cssText = 'background:#f5f8fc;border-top:1px solid #eaf0f9';
    const tl = doc.createElement('td'); tl.setAttribute('colspan', '2'); tl.style.cssText = 'padding:8px 10px;color:#2a5ea9;font-weight:500'; tl.textContent = propales.length + ' commande' + (propales.length > 1 ? 's' : ''); totr.appendChild(tl);
    const tm = doc.createElement('td'); tm.style.cssText = 'padding:8px 10px;color:#2a5ea9;font-weight:500;text-align:right'; tm.textContent = totalMontant.toLocaleString('fr-FR', { minimumFractionDigits: 0 }) + ' €'; totr.appendChild(tm);
    const te = doc.createElement('td'); te.setAttribute('colspan', IS_TC ? '5' : '6'); totr.appendChild(te); tfoot.appendChild(totr); table.appendChild(tfoot);
    bodyDiv.appendChild(table); modal.appendChild(bodyDiv); overlay.appendChild(modal); doc.body.appendChild(overlay);
  }

  // --- BINDINGS ---------------------------------------------------------------
  function bind() {
    const root = getRoot();
    if (!root) return;
    const rangeBtn = root.querySelector('#pf-range');
    if (rangeBtn) rangeBtn.addEventListener('click', () => openRangePickerPf(rangeBtn));
    // v53 : un clic décale d'un mois entier (le mois en cours s'arrête à aujourd'hui).
    ODP.lier(root, 'pf', () => [String(getPeriode('deb') || '').slice(0, 10), String(getPeriode('fin') || '').slice(0, 10)], (a, z) => applyPeriodPf(a, z));
    root.querySelectorAll('[data-pf-mois]').forEach(b => b.addEventListener('click', () => {
      const cur = String(getPeriode('deb') || '').slice(0, 10);
      const base = cur ? new Date(cur + 'T12:00:00') : new Date();
      const d0 = new Date(base.getFullYear(), base.getMonth() + Number(b.getAttribute('data-pf-mois')), 1, 12);
      const auj = new Date(); auj.setHours(12, 0, 0, 0);
      if (d0 > auj) return;
      let d1 = new Date(d0.getFullYear(), d0.getMonth() + 1, 0, 12);
      if (d1 > auj) d1 = auj;
      applyPeriodPf(ymd(d0), ymd(d1));
    }));
    root.querySelectorAll('[data-vnvo]').forEach(b => b.addEventListener('click', () => { state.vnvo = b.getAttribute('data-vnvo'); render(); }));
    root.querySelectorAll('[data-vuetc]').forEach(b => b.addEventListener('click', () => { state.vueTC = b.getAttribute('data-vuetc'); render(); }));
    root.querySelectorAll('[data-seg]').forEach(b => b.addEventListener('click', () => { state.segment = b.getAttribute('data-seg'); render(); }));
    root.querySelectorAll('[data-mois]').forEach(b => b.addEventListener('click', () => { state.mois = b.getAttribute('data-mois'); render(); }));
    root.querySelectorAll('[data-cbkpi]').forEach(b => b.addEventListener('click', () => { state.cbKpi = b.getAttribute('data-cbkpi'); render(); }));
    const clear = root.querySelector('#pf-clear');
    if (clear) clear.addEventListener('click', () => { state.selection = { level: 'all', key: null, label: 'Tout le périmètre' }; render(); });

    const exp = root.querySelector('#pf-export');
    if (exp) exp.addEventListener('click', () => exportExcel(exp));
    const cmpT = root.querySelector('#pf-cmp-toggle');
    if (cmpT) cmpT.addEventListener('click', () => {
      state.compare.active = !state.compare.active;
      if (!state.compare.active) state.compare.items = [];
      render();
    });
    root.querySelectorAll('[data-cmp-del]').forEach(b => b.addEventListener('click', () => {
      state.compare.items.splice(Number(b.getAttribute('data-cmp-del')), 1);
      render();
    }));

    root.querySelectorAll('.pf-tree tr[data-lvl]').forEach(tr => {
      tr.addEventListener('click', (e) => {
        const cell = e.target.closest('[data-kpi-click]');
        if (cell) {
          e.stopPropagation();
          const idsAttr = cell.getAttribute('data-kpi-ids');
          const label = cell.getAttribute('data-kpi-label') || 'Détail';
          if (idsAttr) {
            const ids = idsAttr.split(',').map(x => x.trim()).filter(Boolean);
            const titre = label + (state.vnvo !== 'ALL' ? ' · ' + state.vnvo : '');
            if (IS_TC) openDrawerTC(ids, titre, cell.getAttribute('data-kpi-key'));
            else openPopup(ids, titre);
          }
          return;
        }
        const expKey = tr.getAttribute('data-exp');
        const onIcon = e.target.closest('.pf-exp');
        if (onIcon && expKey) { e.stopPropagation(); state.expanded[expKey] = !state.expanded[expKey]; render(); return; }
        const lvl = tr.getAttribute('data-lvl'), key = tr.getAttribute('data-key'), label = tr.getAttribute('data-label');
        if (state.compare.active) {
          const items = state.compare.items;
          const idx = items.findIndex(x => x.level === lvl && String(x.key) === String(key));
          if (idx >= 0) items.splice(idx, 1);
          else if (items.length < 2) items.push({ level: lvl, key, label });
          else items[1] = { level: lvl, key, label };
          render();
          return;
        }
        if (state.selection.level === lvl && String(state.selection.key) === String(key)) {
          state.selection = { level: 'all', key: null, label: 'Tout le périmètre' };
        } else {
          state.selection = { level: lvl, key, label };
          state.perimCtx = null; // v73 : la barre du haut se recale sur la ligne cliquée
          if (expKey) state.expanded[expKey] = true;
          if (lvl === 'site') {
            try { const b = siteBus(); if (b) b.setSiteId(Number(key)); } catch (x) { }
          }
        }
        render();
      });
    });
  }

  // --- GO ---------------------------------------------------------------------
  window.__renderPerf = render;

  function ymd(d) { const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), j = String(d.getDate()).padStart(2, '0'); return y + '-' + m + '-' + j; }

  // --- v55 : SÉLECTEUR DE PÉRIODE COMMUN (ticket #56) -----------------------------
  // Même barre dans Commandes, Leads, Process et Contrôle de gestion :
  // année (liste), trimestres T1-T4, quadrimestres Q1-Q3, semestres S1-S2,
  // « Depuis 2023 », puis ‹ [calendrier] › qui décale d'un mois entier.
  // Une période qui déborde sur l'avenir s'arrête à aujourd'hui.
  const ODP = (function () {
    // v66 (09/12/2026) : année, trimestres T1 à T4 multi-sélectionnables (contigus :
    // T1 + T2 = 1er semestre), « Toute l'année », puis ‹ calendrier ›.
    // Quadrimestres, semestres et « Depuis 2023 » retirés.
    const TITRES = { T1: '1er trimestre (janv.-mars)', T2: '2e trimestre (avr.-juin)', T3: '3e trimestre (juil.-sept.)', T4: '4e trimestre (oct.-déc.)' };
    const auj = () => { const n = new Date(); n.setHours(12, 0, 0, 0); return ymd(n); };
    const plafond = d => (d > auj() ? auj() : d);
    const debTrim = (an, q) => an + '-' + String((q - 1) * 3 + 1).padStart(2, '0') + '-01';
    const finTrim = (an, q) => plafond(ymd(new Date(an, q * 3, 0, 12)));
    function anDe(du) { const y = Number(String(du || '').slice(0, 4)); return y >= 2000 ? y : new Date().getFullYear(); }
    function bornes(code, an) {
      if (code === 'A') return [an + '-01-01', plafond(ymd(new Date(an, 12, 0, 12)))];
      const q = { T1: 1, T2: 2, T3: 3, T4: 4 }[code]; if (!q) return null;
      return [debTrim(an, q), finTrim(an, q)];
    }
    // Trimestres couverts exactement par [du, au] : [premier, dernier] ou null.
    function trims(du, au) {
      if (!du || !au) return null;
      const an = anDe(du); if (anDe(au) !== an) return null;
      let a = null, b = null;
      for (let q = 1; q <= 4; q++) { if (debTrim(an, q) === du) a = q; if (finTrim(an, q) === au && b == null) b = q; }
      return a && b && a <= b ? [a, b] : null;
    }
    function actif(du, au) {
      if (!du || !au) return null;
      const an = anDe(du), A = bornes('A', an);
      if (du === A[0] && au === A[1]) return 'A';
      const t = trims(du, au);
      return t ? 'T' + t[0] + (t[1] > t[0] ? '-T' + t[1] : '') : null;
    }
    function barre(du, au, pre, dateHtml) {
      const an = anDe(du), t = trims(du, au), k = actif(du, au), cur = new Date().getFullYear();
      let ans = ''; for (let y = cur; y >= 2023; y--) ans += '<option value="' + y + '"' + (y === an ? ' selected' : '') + '>' + y + '</option>';
      const b = q => { const c = 'T' + q, on = k !== 'A' && !!t && q >= t[0] && q <= t[1];
        return '<button type="button" class="' + (on ? 'on' : '') + '" data-' + pre + '-odp="' + c + '"' + (debTrim(an, q) > auj() ? ' disabled' : '')
          + ' aria-pressed="' + (on ? 'true' : 'false') + '" title="' + TITRES[c] + ' ' + an + ' — clic : choisir / retirer ; un trimestre voisin s\'ajoute">' + c + '</button>'; };
      return '<span class="odp">'
        + '<select class="odp-an" data-' + pre + '-odp-an aria-label="Année">' + ans + '</select>'
        + '<span class="odp-seg">' + [1, 2, 3, 4].map(b).join('') + '</span>'
        + '<span class="odp-seg"><button type="button" class="' + (k === 'A' ? 'on' : '') + '" data-' + pre + '-odp="A" title="Toute l\'année ' + an + '">Toute l\'année</button></span>'
        + '<span class="odp-nav"><button type="button" class="odp-m" data-' + pre + '-odp-mois="-1" aria-label="Mois précédent" title="Mois précédent"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
        + (dateHtml || '')
        + '<button type="button" class="odp-m" data-' + pre + '-odp-mois="1" aria-label="Mois suivant" title="Mois suivant"' + (String(au || du || '').slice(0, 7) >= auj().slice(0, 7) ? ' disabled' : '') + '><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></span>'
        + '</span>';
    }
    // lier(host, préfixe, () => [du, au] courant, (du, au) => appliquer)
    // v67 : réaction immédiate (boutons et dates repeints au clic), calcul lancé
    // 0,6 s après le dernier geste, contenu grisé et « Mise à jour… » en attendant.
    function lier(host, pre, courant, appliquer) {
      const cur = () => host.__odpPend || courant();
      const fmt = d => String(d || '').slice(0, 10).split('-').reverse().join('/');
      function peindre(du, au) {
        const t = trims(du, au), k = actif(du, au);
        host.querySelectorAll('[data-' + pre + '-odp]').forEach(btn => {
          const c = btn.getAttribute('data-' + pre + '-odp');
          const on = c === 'A' ? k === 'A' : (k !== 'A' && !!(t && Number(c.slice(1)) >= t[0] && Number(c.slice(1)) <= t[1]));
          btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        const lab = host.querySelector('.odp .od-range, .odp .pf-range, .odp .odp-lib');
        if (lab) lab.textContent = (lab.classList.contains('odp-lib') ? '' : '📅 ') + fmt(du) + ' → ' + fmt(au) + (lab.classList.contains('odp-lib') ? '' : ' ▾');
        const odp = host.querySelector('.odp');
        if (odp && !odp.parentNode.querySelector('.odp-maj')) {
          const m = (host.ownerDocument || document).createElement('span'); m.className = 'odp-maj'; m.textContent = 'Mise à jour…';
          odp.parentNode.insertBefore(m, odp.nextSibling);
        }
        let top = odp; while (top && top.parentElement && top.parentElement !== host) top = top.parentElement;
        Array.from(host.children).forEach(ch => { if (ch !== top) { ch.style.transition = 'opacity .15s'; ch.style.opacity = '.45'; } });
      }
      function planifier(du, au) {
        host.__odpPend = [du, au];
        peindre(du, au);
        clearTimeout(host.__odpT);
        host.__odpT = setTimeout(() => {
          const p = host.__odpPend; host.__odpPend = null; if (!p) return;
          const c = courant();
          if (c && p[0] === String(c[0] || '').slice(0, 10) && p[1] === String(c[1] || '').slice(0, 10)) {
            // Revenu à la période affichée : rien à recalculer, on rétablit l'écran.
            Array.from(host.children).forEach(ch => { ch.style.opacity = ''; });
            host.querySelectorAll('.odp-maj').forEach(m => m.remove());
            return;
          }
          appliquer(p[0], p[1]);
        }, 350);
      }
      host.querySelectorAll('[data-' + pre + '-odp]').forEach(x => x.addEventListener('click', () => {
        const code = x.getAttribute('data-' + pre + '-odp'), [du, au] = cur(), an = anDe(du);
        // v72 : tout bouton allumé se rééteint au 2e clic.
        const moisCourant = () => { const n = new Date(); const d0 = new Date(n.getFullYear(), n.getMonth(), 1, 12); return [ymd(d0), auj()]; };
        if (code === 'A') {
          if (actif(du, au) === 'A') { const M = moisCourant(); planifier(M[0], M[1]); return; }
          const A = bornes('A', an); planifier(A[0], A[1]); return;
        }
        const k = Number(code.slice(1)), t = actif(du, au) === 'A' ? null : trims(du, au);
        let a = k, b = k;
        if (t) {
          [a, b] = t;
          if (k >= a && k <= b) {
            if (a === b) { const A = bornes('A', an); planifier(A[0], A[1]); return; } // seul trimestre choisi : désélection
            else if (k === a) a = a + 1; else if (k === b) b = b - 1; else { a = b = k; }
          }
          else if (k === a - 1) a = k;
          else if (k === b + 1) b = k;
          else { a = b = k; }
        }
        planifier(debTrim(an, a), finTrim(an, b));
      }));
      const sel = host.querySelector('[data-' + pre + '-odp-an]');
      if (sel) sel.addEventListener('change', () => {
        const [du, au] = cur(), an = Number(sel.value), k = actif(du, au), t = trims(du, au);
        if (k !== 'A' && t && debTrim(an, t[0]) <= auj()) {
          let b = t[1]; while (b > t[0] && debTrim(an, b) > auj()) b--;
          planifier(debTrim(an, t[0]), finTrim(an, b)); return;
        }
        const A = bornes('A', an); planifier(A[0], A[1]);
      });
      host.querySelectorAll('[data-' + pre + '-odp-mois]').forEach(x => x.addEventListener('click', () => {
        // ‹ : le mois avant le début de la période ; › : le mois après sa fin.
        const [du, au] = cur(), sens = Number(x.getAttribute('data-' + pre + '-odp-mois'));
        const ref = sens > 0 ? (au || du) : du;
        const base = ref ? new Date(String(ref).slice(0, 10) + 'T12:00:00') : new Date();
        const d0 = new Date(base.getFullYear(), base.getMonth() + sens, 1, 12);
        if (ymd(d0) > auj()) return;
        planifier(ymd(d0), plafond(ymd(new Date(d0.getFullYear(), d0.getMonth() + 1, 0, 12))));
      }));
    }
    function css(d) {
      d = d || document;
      if (d.getElementById('odp-css')) return;
      const st = d.createElement('style'); st.id = 'odp-css';
      st.textContent = '.odp{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}'
        + '.odp-an{height:32px;border:1px solid #acc5e4;border-radius:8px;background:#fff;color:#2a5ea9;font:inherit;font-size:12px;font-weight:700;padding:0 6px;cursor:pointer}'
        + '.odp-an.on{background:#2a5ea9;color:#fff;border-color:#2a5ea9}'
        + '.odp-seg{display:inline-flex;border:1px solid #acc5e4;border-radius:8px;overflow:hidden}'
        + '.odp-seg button{border:0;background:#fff;padding:6px 9px;font:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer;line-height:18px}'
        + '.odp-seg button + button{border-left:1px solid #acc5e4}'
        + '.odp-seg button.on{background:#2a5ea9;color:#fff}'
        + '.odp-seg button:disabled{color:#b8c7dc;cursor:default}'
        + '.odp-nav{display:inline-flex;align-items:center;gap:4px}'
        + '.odp-m{width:32px;height:32px;flex:0 0 32px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;background:#fff;border:1px solid #acc5e4;border-radius:8px;color:#2a5ea9;cursor:pointer;padding:0;margin:0}'
        + '.odp-m:hover:not(:disabled){background:#eef4fb}.odp-m:disabled{color:#b8c7dc;cursor:default}'
        + '.odp-maj{font-size:12px;font-weight:700;color:#2a5ea9;margin-left:8px;animation:odpPulse 1s ease-in-out infinite}'
        + '@keyframes odpPulse{0%,100%{opacity:1}50%{opacity:.4}}';
      (d.head || d.documentElement).appendChild(st);
    }
    // Contenu existant grisé + « Mise à jour… » pendant un recalcul (la barre de période reste vive).
    function griser(host) {
      const odp = host.querySelector('.odp'); if (!odp) return;
      if (!odp.parentNode.querySelector('.odp-maj')) {
        const m = (host.ownerDocument || document).createElement('span'); m.className = 'odp-maj'; m.textContent = 'Mise à jour…';
        odp.parentNode.insertBefore(m, odp.nextSibling);
      }
      let top = odp; while (top && top.parentElement && top.parentElement !== host) top = top.parentElement;
      Array.from(host.children).forEach(ch => { if (ch !== top && !ch.classList.contains('cg-ctl')) { ch.style.transition = 'opacity .15s'; ch.style.opacity = '.45'; ch.style.pointerEvents = 'none'; } });
    }
    return { barre, lier, bornes, css, actif, griser };
  })();

  async function bootstrap() {
    // La periode est TOUJOURS recalculee au montage : du 1er du mois en cours
    // a aujourd'hui. Aucune persistance, ni d'une page a l'autre, ni d'une
    // session a l'autre.
    //
    // L'ancienne version ne posait la valeur par defaut que si le magasin
    // etait vide. Tant que ce magasin retombait sur WeWeb (qui ne connait
    // plus ces variables), il repondait undefined et la periode repartait a
    // zero a chaque fois. Depuis que le socle sert ces variables localement
    // avec persistance en sessionStorage, la periode choisie survivait au
    // rechargement ET a un changement de compte — un chef des ventes
    // heritait de la periode selectionnee par le vendeur precedent.
    const now = new Date();
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const deb = ymd(firstOfMonth);
    const fin = ymd(now);
    setPeriode('deb', deb);
    setPeriode('fin', fin);
    try { await loadPerimeter(); await loadPerfData(deb, fin); } catch (e) { console.error('[perf] chargement init', e); }
    render();
    setTimeout(drawCharts, 0);
  }

  bootstrap();

  // ==========================================================================
  //  v27 — ONGLET « LEADS » : les indicateurs du lead management
  //  Rapatriés du lead management (qui reste l'écran du travail à faire) :
  //  ici on MESURE. Une seule fonction SQL, perf_leads(deb, fin, sites).
  //  Graphiques en SVG maison, aux couleurs de la charte (jamais de noir).
  // ==========================================================================
  function montageLeads(host) {
    const C = { bleu: '#2a5ea9', bleuDk: '#1F4A85', bleuCl: '#acc5e4', bleuPale: '#eef4fc', vert: '#53bda7', vertDk: '#00997f',
                orange: '#fac055', orangeDk: '#d2941f', rouge: '#d97070', rougeDk: '#c0524f', ink: '#1c2b45', ink2: '#5a6b86', ink3: '#8b99b0', ligne: '#e3e9f3' };
    // ==========================================================================
    //  SÉLECTEUR DE PÉRIODE — même dessin que la gestion des ventes (kanban) :
    //  un bouton « 📅 01 oct. → 28 oct. ▾ », un calendrier d'un mois, deux clics
    //  (début puis fin). Copie conforme dans chaque module (aucun chargement
    //  externe) : odPeriodeKit(doc, FW) rend { bouton, ouvrir, fermer, moisEnCours }.
    // ==========================================================================
    function odPeriodeKit(doc, FW) {
      var dehors = null;
      var e = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
      var ymd = function (y, m, d) { return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); };
      function style() {
        if (doc.getElementById('od-dp-style')) return;
        var st = doc.createElement('style'); st.id = 'od-dp-style';
        st.textContent = '.od-range{background:#fff;border:1px solid #ece9e1;border-radius:10px;padding:7px 12px;font-family:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;line-height:1.2}'
          + '.od-range:hover{border-color:#2a5ea9}.od-range:disabled{opacity:.6;cursor:default}'
          + '.od-range .od-caret{font-size:10px;color:#888780}'
          + '#od-dp .kan-dp-box{background:#fff;border:1.5px solid #e8eef7;border-radius:12px;box-shadow:0 8px 30px rgba(42,94,169,.18);padding:13px;width:262px;font-family:"Nunito Sans",system-ui,sans-serif}'
          + '#od-dp .kan-dp-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}'
          + '#od-dp .kan-dp-head span{font-size:12px;font-weight:700;color:#2a5ea9;text-transform:capitalize}'
          + '#od-dp .kan-dp-head button{width:26px;height:26px;border:1.5px solid #e8eef7;background:#fff;border-radius:8px;cursor:pointer;color:#2a5ea9;font-size:13px;line-height:1;padding:0}'
          + '#od-dp .kan-dp-head button:hover{background:#f5f8fc}'
          + '#od-dp .kan-dp-grid{display:grid;grid-template-columns:repeat(7,33px);gap:2px}'
          + '#od-dp .kan-dp-dow{font-size:9px;color:#acc5e4;text-align:center;font-weight:800;padding-bottom:3px}'
          + '#od-dp .kan-dp-day{height:29px;line-height:29px;text-align:center;font-size:11px;color:#2c2c2a;border-radius:7px;cursor:pointer}'
          + '#od-dp .kan-dp-day:hover{background:#eef4fc}'
          + '#od-dp .kan-dp-day.today{box-shadow:inset 0 0 0 1.5px #acc5e4}'
          + '#od-dp .kan-dp-day.sel{background:#2a5ea9;color:#fff;font-weight:800}'
          + '#od-dp .kan-dp-day.inr{background:#eef4fc}'
          + '#od-dp .kan-dp-foot{margin-top:8px;text-align:center;font-size:10px;color:#9bb3d1;font-style:italic}';
        doc.head.appendChild(st);
      }
      function fmt(du, au) {
        var f = function (s) { if (!s) return '?'; var d = new Date(String(s).slice(0, 10) + 'T12:00:00'); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }); };
        return f(du) + ' → ' + f(au);
      }
      function bouton(du, au, attrs, titre) {
        style();
        return '<button type="button" class="od-range" ' + (attrs || '') + (titre ? ' title="' + e(titre) + '"' : '') + '>📅 <span class="od-range-t">' + e(fmt(du, au)) + '</span> <span class="od-caret">▾</span></button>';
      }
      function fermer() {
        var p = doc.getElementById('od-dp'); if (p) p.remove();
        if (dehors) { doc.removeEventListener('mousedown', dehors, true); dehors = null; }
      }
      function ouvrir(anchor, debut, surChoix) {
        if (doc.getElementById('od-dp')) { fermer(); return; }
        style();
        var pk = { mois: null, deb: null, fin: null, survol: null };
        var m0 = new Date(String(debut || '').slice(0, 10) + 'T12:00:00'); if (isNaN(m0)) m0 = new Date();
        pk.mois = new Date(m0.getFullYear(), m0.getMonth(), 1);
        var pop = doc.createElement('div'); pop.id = 'od-dp';
        var r = anchor.getBoundingClientRect();
        var largeur = ((FW && FW.innerWidth) || (doc.defaultView && doc.defaultView.innerWidth) || 1200);
        pop.style.cssText = 'position:fixed;z-index:99999;top:' + (r.bottom + 6) + 'px;left:' + Math.max(8, Math.min(r.left, largeur - 280)) + 'px';
        doc.body.appendChild(pop);
        function cal() {
          var y = pk.mois.getFullYear(), m = pk.mois.getMonth(), p1 = new Date(y, m, 1), dec = (p1.getDay() + 6) % 7, nb = new Date(y, m + 1, 0).getDate();
          var auj = new Date(), today = ymd(auj.getFullYear(), auj.getMonth(), auj.getDate()), a = pk.deb, b = pk.fin || pk.survol;
          var lo = a && b ? (a < b ? a : b) : null, hi = a && b ? (a < b ? b : a) : null;
          var h = '<div class="kan-dp-box"><div class="kan-dp-head"><button type="button" data-nav="-1">‹</button><span>' + e(p1.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })) + '</span><button type="button" data-nav="1">›</button></div><div class="kan-dp-grid">';
          ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function (x) { h += '<span class="kan-dp-dow">' + x + '</span>'; });
          for (var i = 0; i < dec; i++) h += '<span></span>';
          for (var d = 1; d <= nb; d++) {
            var ds = ymd(y, m, d), c = 'kan-dp-day';
            if (ds === today) c += ' today';
            if (pk.deb === ds || pk.fin === ds) c += ' sel'; else if (lo && hi && ds > lo && ds < hi) c += ' inr';
            h += '<span class="' + c + '" data-d="' + ds + '">' + d + '</span>';
          }
          return h + '</div><div class="kan-dp-foot">' + (pk.deb ? 'Cliquez la date de fin' : 'Cliquez la date de début') + '</div></div>';
        }
        function brancher() {
          pop.querySelectorAll('[data-nav]').forEach(function (b) { b.addEventListener('click', function (ev) { ev.stopPropagation(); pk.mois = new Date(pk.mois.getFullYear(), pk.mois.getMonth() + Number(b.getAttribute('data-nav')), 1); peindre(); }); });
          pop.querySelectorAll('.kan-dp-day').forEach(function (c) {
            c.addEventListener('click', function () {
              var ds = c.getAttribute('data-d');
              if (!pk.deb || pk.fin) { pk.deb = ds; pk.fin = null; pk.survol = null; peindre(); return; }
              pk.fin = ds; var a = pk.deb, b = pk.fin; if (b < a) { var t = a; a = b; b = t; }
              fermer(); surChoix(a, b);
            });
            c.addEventListener('mouseenter', function () { if (pk.deb && !pk.fin && pk.survol !== c.getAttribute('data-d')) { pk.survol = c.getAttribute('data-d'); peindre(); } });
          });
        }
        function peindre() { pop.innerHTML = cal(); brancher(); }
        peindre();
        dehors = function (ev) { if (!pop.contains(ev.target) && ev.target !== anchor && !anchor.contains(ev.target)) fermer(); };
        setTimeout(function () { doc.addEventListener('mousedown', dehors, true); }, 0);
      }
      function moisEnCours() { var a = new Date(); return { du: ymd(a.getFullYear(), a.getMonth(), 1), au: ymd(a.getFullYear(), a.getMonth(), a.getDate()) }; }
      return { bouton: bouton, ouvrir: ouvrir, fermer: fermer, fmt: fmt, moisEnCours: moisEnCours };
    }
    const DPL = odPeriodeKit(doc, doc.defaultView || window);
    const L = window.__OD_PERF_LEADS__ = window.__OD_PERF_LEADS__ || { preset: 'mois', site: null, univers: null };
    let data = null, charge = false, erreur = null, jeton = 0;
    injecterCssLeads();

    function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function propre(s) { s = String(s || '').trim(); if (!s || s !== s.toUpperCase()) return s; return s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase()); }
    function pct(a, b) { return b ? Math.round(100 * a / b) : null; }
    function fmtPct(v) { return v == null ? '—' : v + ' %'; }
    function duree(m) {
      if (m == null) return '—';
      m = Number(m);
      if (m < 1) return '< 1 min';
      if (m < 60) return Math.round(m) + ' min';
      if (m < 1440) { const h = Math.floor(m / 60), r = Math.round(m % 60); return h + ' h' + (r ? ' ' + String(r).padStart(2, '0') : ''); }
      const j = m / 1440; return (j < 10 ? (Math.round(j * 10) / 10).toString().replace('.', ',') : Math.round(j)) + ' j';
    }
    function ymdL(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
    function bornes(p) {
      const n = new Date(); n.setHours(12, 0, 0, 0);
      const moinsJ = k => { const d = new Date(n); d.setDate(d.getDate() - k); return d; };
      if (p === '7j') return [ymdL(moinsJ(6)), ymdL(n)];
      if (p === '30j') return [ymdL(moinsJ(29)), ymdL(n)];
      if (p === '90j') return [ymdL(moinsJ(89)), ymdL(n)];
      if (p === 'moisprec') { const a = new Date(n.getFullYear(), n.getMonth() - 1, 1, 12), b = new Date(n.getFullYear(), n.getMonth(), 0, 12); return [ymdL(a), ymdL(b)]; }
      return [ymdL(new Date(n.getFullYear(), n.getMonth(), 1, 12)), ymdL(n)];
    }
    const PRESETS = [['7j', '7 jours'], ['30j', '30 jours'], ['mois', 'Ce mois-ci'], ['moisprec', 'Mois dernier'], ['90j', '90 jours']];
    // v29 : dates choisies au calendrier (L.du / L.au), sinon le raccourci.
    function periodeL() { return (L.du && L.au) ? [L.du, L.au] : bornes(L.preset); }
    function niveauDelai(p) { return p == null ? 'n' : p >= 80 ? 'ok' : p >= 50 ? 'warn' : 'crit'; }

    async function charger() {
      const t = ++jeton; charge = false; erreur = null; rendre(); if (data) ODP.griser(host);
      const [d, f] = periodeL();
      try {
        const r = await sb.rpc('perf_leads', { p_deb: d, p_fin: f, p_sites: L.site ? [Number(L.site)] : null, p_univers: L.univers || null });
        if (t !== jeton) return;
        if (r.error) throw r.error;
        data = r.data || {}; charge = true;
      } catch (x) { if (t !== jeton) return; erreur = (x && x.message) || String(x); charge = true; }
      rendre();
    }

    // ── Briques graphiques ─────────────────────────────────────────────────
    function tendance(cur, prev, sens, unite) {
      // sens : +1 = plus c'est haut mieux c'est ; -1 = plus c'est bas mieux c'est
      if (cur == null || prev == null || !isFinite(cur) || !isFinite(prev)) return '<span class="pl-tr n">pas de comparaison</span>';
      const d = cur - prev;
      if (Math.abs(d) < (unite === 'pts' ? 1 : unite === 'min' ? Math.max(1, prev * 0.05) : 0.5)) return '<span class="pl-tr n">= période précédente</span>';
      const bon = d * sens > 0;
      const txt = unite === 'pts' ? (d > 0 ? '+' : '−') + Math.abs(Math.round(d)) + ' pts'
        : unite === 'min' ? (d > 0 ? '+' : '−') + duree(Math.abs(d))
        : (d > 0 ? '+' : '−') + Math.abs(Math.round(d));
      return '<span class="pl-tr ' + (bon ? 'ok' : 'crit') + '">' + (d > 0 ? '▲' : '▼') + ' ' + txt + ' <small>vs période précédente</small></span>';
    }
    function tuile(titre, valeur, sous, trend, niv, aide) {
      return '<div class="pl-tile ' + (niv || '') + '"' + (aide ? ' title="' + e(aide) + '"' : '') + '><span class="pl-tile-t">' + titre + '</span><b class="pl-tile-v">' + valeur + '</b>'
        + (sous ? '<span class="pl-tile-s">' + sous + '</span>' : '') + trend + '</div>';
    }
    function sparkJours(jours) {
      if (!jours || !jours.length) return '';
      const W = 640, H = 170, P = { g: 30, d: 8, h: 10, b: 22 };
      const max = Math.max(1, ...jours.map(j => j.recus));
      const n = jours.length, bw = (W - P.g - P.d) / n;
      const y = v => H - P.b - (H - P.b - P.h) * v / max;
      let s = '<svg class="pl-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Leads reçus par jour">';
      const pas = Math.max(1, Math.ceil(max / 4));
      for (let v = 0; v <= max; v += pas) s += '<line x1="' + P.g + '" x2="' + (W - P.d) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="' + C.ligne + '"/><text x="' + (P.g - 6) + '" y="' + (y(v) + 3) + '" text-anchor="end" class="pl-ax">' + v + '</text>';
      jours.forEach((j, i) => {
        const x = P.g + i * bw + bw * 0.14, w = Math.max(1, bw * 0.72);
        const ok = j.dans_delai, hors = j.contactes - j.dans_delai, non = j.recus - j.contactes;
        let base = H - P.b;
        [[ok, C.vert], [hors, C.orange], [non, C.bleuCl]].forEach(([v, col]) => {
          if (!v) return; const h = (H - P.b - P.h) * v / max; base -= h;
          s += '<rect x="' + x.toFixed(1) + '" y="' + base.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + col + '" rx="1.5"><title>' + e(j.j) + ' : ' + v + '</title></rect>';
        });
        const step = Math.ceil(n / 10);
        if (i % step === 0) { const d = new Date(j.j + 'T12:00:00'); s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" class="pl-ax">' + d.getDate() + '/' + (d.getMonth() + 1) + '</text>'; }
      });
      return s + '</svg><div class="pl-leg"><span><i style="background:' + C.vert + '"></i>Contactés dans le délai</span><span><i style="background:' + C.orange + '"></i>Contactés hors délai</span><span><i style="background:' + C.bleuCl + '"></i>Pas encore contactés</span></div>';
    }
    function entonnoir(k) {
      const et = [['Leads reçus', k.recus, C.bleuDk], ['Contactés', k.contactes, C.bleu], ['Rendez-vous', k.rdv, C.vert], ['Commandes', k.cde, C.vertDk]];
      const max = Math.max(1, k.recus || 0);
      return '<div class="pl-funnel">' + et.map((x, i) => {
        const w = Math.max(3, 100 * (x[1] || 0) / max);
        const tx = i === 0 ? '' : '<span class="pl-f-r">' + fmtPct(pct(x[1], et[i - 1][1])) + ' de l\'étape précédente</span>';
        return '<div class="pl-f-row"><span class="pl-f-l">' + x[0] + '</span><div class="pl-f-bar"><i style="width:' + w + '%;background:' + x[2] + '"></i><b' + (w < 14 ? ' class="out" style="padding-left:calc(' + w + '% + 8px)"' : '') + '>' + (x[1] || 0) + '</b></div>' + tx + '</div>';
      }).join('') + '</div>';
    }
    function paliers(ps) {
      if (!ps || !ps.length) return '';
      const vals = ps.map(p => ({ lib: p.lib, n: p.n, rdv: pct(p.rdv, p.n), cde: pct(p.cde, p.n) }));
      const max = Math.max(5, ...vals.map(v => Math.max(v.rdv || 0, v.cde || 0)));
      return '<div class="pl-pal">' + vals.map(v => {
        const h1 = v.n ? 100 * (v.rdv || 0) / max : 0, h2 = v.n ? 100 * (v.cde || 0) / max : 0;
        return '<div class="pl-pal-c"><div class="pl-pal-bars"><span class="b1" style="height:' + h1 + '%"><em>' + (v.n ? fmtPct(v.rdv) : '') + '</em></span><span class="b2" style="height:' + h2 + '%"><em>' + (v.n ? fmtPct(v.cde) : '') + '</em></span></div>'
          + '<b>' + e(v.lib === 'jamais' ? 'Jamais contactés' : v.lib) + '</b><small>' + v.n + ' lead' + (v.n > 1 ? 's' : '') + '</small></div>';
      }).join('') + '</div><div class="pl-leg"><span><i style="background:' + C.bleu + '"></i>% avec rendez-vous</span><span><i style="background:' + C.vert + '"></i>% avec commande</span></div>'
        + '<p class="pl-note">Délai entre l\'arrivée du lead et le premier contact. Un lead repris vite peut aussi être un client plus décidé au départ : l\'écart montre une tendance, pas une promesse.</p>';
    }
    function heatmap(cells) {
      // v79 (14/12/2026) : une colonne « Nuit » regroupe les leads reçus après 21 h
      // et avant 7 h (de 22 h à 6 h 59), après la colonne 21 h.
      const H0 = 7, H1 = 21, J = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
      const m = {}, nuit = {}; let max = 1;
      (cells || []).forEach(c => {
        if (c.h < H0 || c.h > H1) nuit[c.dow] = (nuit[c.dow] || 0) + c.n;
        else m[c.dow + '-' + c.h] = c.n;
      });
      Object.keys(m).forEach(k => { if (m[k] > max) max = m[k]; });
      Object.keys(nuit).forEach(k => { if (nuit[k] > max) max = nuit[k]; });
      const cell = (v, titre) => {
        const a = v ? 0.12 + 0.88 * v / max : 0;
        return '<span class="pl-hc" style="background:' + (v ? 'rgba(42,94,169,' + a.toFixed(2) + ')' : '#f4f7fb') + '" title="' + titre + ' : ' + v + ' lead' + (v > 1 ? 's' : '') + '">' + (v && a > 0.55 ? v : '') + '</span>';
      };
      let h = '<div class="pl-heat" style="grid-template-columns:38px repeat(' + (H1 - H0 + 1) + ',minmax(0,1fr)) minmax(0,1.3fr)"><span></span>';
      for (let x = H0; x <= H1; x++) h += '<span class="pl-hx">' + x + 'h</span>';
      h += '<span class="pl-hx" title="De 22 h à 7 h">Nuit</span>';
      J.forEach((j, i) => {
        h += '<span class="pl-hy">' + j + '</span>';
        for (let x = H0; x <= H1; x++) h += cell(m[(i + 1) + '-' + x] || 0, j + ' ' + x + 'h');
        h += cell(nuit[i + 1] || 0, j + ', nuit (22 h – 7 h)');
      });
      const tot = Object.keys(nuit).reduce((a, k) => a + nuit[k], 0);
      return h + '</div><p class="pl-note">Colonne « Nuit » : leads reçus entre 22 h et 7 h' + (tot ? ' (' + tot + ' sur la période)' : ', aucun sur la période') + '.</p>';
    }
    function tableau(rows, libCol, opts) {
      opts = opts || {};
      if (!rows || !rows.length) return '<div class="pl-vide">Aucun lead sur la période.</div>';
      const maxN = Math.max(1, ...rows.map(r => r.n));
      return '<div class="pl-tw"><table class="pl-t"><thead><tr><th>' + libCol + '</th><th>Leads</th><th>Contactés</th><th>Délai médian</th><th>Dans le délai</th><th>RDV</th><th>Commandes</th></tr></thead><tbody>'
        + rows.map(r => {
          const pc = pct(r.c, r.n), pd = pct(r.dd, r.n);
          return '<tr><td class="l">' + e(opts.nom ? opts.nom(r) : r.cle) + '</td>'
            + '<td><span class="pl-vol"><i style="width:' + Math.max(4, 100 * r.n / maxN) + '%"></i><b>' + r.n + '</b></span></td>'
            + '<td>' + fmtPct(pc) + '</td><td>' + duree(r.med) + '</td>'
            + '<td><span class="pl-pill ' + niveauDelai(pd) + '">' + fmtPct(pd) + '</span></td>'
            + '<td>' + (r.rdv || '<span class="pl-na">0</span>') + (r.rdv ? ' <small>' + pct(r.rdv, r.n) + ' %</small>' : '') + '</td>'
            + '<td>' + (r.cde || '<span class="pl-na">0</span>') + (r.cde ? ' <small>' + pct(r.cde, r.n) + ' %</small>' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    function carte(titre, sous, corps, large) {
      return '<section class="pl-card' + (large ? ' large' : '') + '"><header><h3>' + titre + '</h3>' + (sous ? '<p>' + sous + '</p>' : '') + '</header>' + corps + '</section>';
    }

    // ── Rendu ──────────────────────────────────────────────────────────────
    function rendre() {
      if (!host.isConnected) return;
      injecterCssLeads();
      const sites = (data && data.sites) || [];
      const [d0, f0] = periodeL();
      ODP.css(doc);
      let h = '<div class="pl-bar"><span class="pl-lbl">Période</span>' + ODP.barre(d0, f0, 'pl', DPL.bouton(d0, f0, 'data-pl-dp="1"', 'Choisir les dates'));
      if (sites.length > 1) {
        h += '<span class="pl-lbl">Périmètre</span><select class="pl-sel" data-pl-site><option value="">Tous mes sites</option>'
          + sites.map(s => '<option value="' + s.id_site + '"' + (String(L.site) === String(s.id_site) ? ' selected' : '') + '>' + e(propre(s.site)) + '</option>').join('') + '</select>';
      }
      // v32 : filtre VN / VO
      h += '<span class="pl-lbl">Univers</span><div class="pl-seg">'
        + [['', 'VN + VO'], ['VN', 'VN'], ['VO', 'VO']].map(u => '<button type="button" class="' + ((L.univers || '') === u[0] ? 'on' : '') + '" data-pl-univ="' + u[0] + '">' + u[1] + '</button>').join('') + '</div>';
      h += '</div>';
      if (!charge && !data) { host.innerHTML = h + '<div class="pl-vide">Chargement des indicateurs…</div>'; lier(); return; }
      if (erreur) { host.innerHTML = h + '<div class="pl-vide err">Les indicateurs n\'ont pas pu être chargés : ' + e(erreur) + '</div>'; lier(); return; }
      const k = data.kpi || {}, p = data.prec || {};
      if (!k.recus) { host.innerHTML = h + '<div class="pl-vide">Aucun lead ' + (L.univers ? L.univers + ' ' : '') + 'reçu sur cette période et ce périmètre.</div>'; lier(); return; }
      const tc = pct(k.contactes, k.recus), td = pct(k.dans_delai, k.recus), tr = pct(k.rdv, k.recus), tcd = pct(k.cde, k.recus);
      const pc = pct(p.contactes, p.recus), pdd = pct(p.dans_delai, p.recus), pr = pct(p.rdv, p.recus), pcd = pct(p.cde, p.recus);
      h += '<div class="pl-tiles">'
        + tuile('Leads reçus', k.recus, k.en_attente ? k.en_attente + ' encore sans contact' : 'tous contactés', tendance(k.recus, p.recus, 0, 'n').replace(' crit', ' n').replace(' ok', ' n'), '')
        + tuile('Contactés', fmtPct(tc), k.contactes + ' sur ' + k.recus, tendance(tc, pc, 1, 'pts'), tc >= 90 ? 'ok' : tc >= 70 ? 'warn' : 'crit')
        + tuile('Délai du 1er contact', duree(k.mediane), 'médiane, depuis l\'arrivée', tendance(k.mediane, p.mediane, -1, 'min'), '', 'La moitié des leads contactés l\'ont été en moins de ce délai.')
        + tuile('Dans le délai', fmtPct(td), k.dans_delai + ' leads contactés à temps', tendance(td, pdd, 1, 'pts'), niveauDelai(td), 'Part des leads reçus contactés dans le délai de leur source (2 h pour un lead du plateau). Un lead jamais contacté compte comme hors délai.')
        + tuile('Rendez-vous', fmtPct(tr), k.rdv + ' leads avec un RDV', tendance(tr, pr, 1, 'pts'), '', 'Un rendez-vous posé pour le client, sur le site, dans les 30 jours qui suivent le lead.')
        + tuile('Commandes', fmtPct(tcd), k.cde + ' leads devenus commande', tendance(tcd, pcd, 1, 'pts'), '', 'Un bon de commande du client, sur le site, dans les 90 jours qui suivent le lead. Les leads récents n\'ont pas encore eu le temps de se transformer.')
        + '</div>';
      h += '<div class="pl-grid">'
        + carte('Du lead à la commande', 'Chaque étape, et ce qu\'elle garde de la précédente.', entonnoir(k))
        + carte('Jour après jour', 'Leads reçus chaque jour, selon qu\'ils ont été contactés à temps, en retard, ou pas encore.', sparkJours(data.jours))
        + carte('La rapidité paie', 'Ce que deviennent les leads, selon le temps mis à les contacter.', paliers(data.paliers))
        + carte('Quand arrivent les leads', 'Par jour de la semaine et par heure : de quoi caler les présences.', heatmap(data.heat))
        + '</div>';
      h += carte('Par source', 'Les canaux qui apportent le plus, et la façon dont on leur répond.', tableau(data.sources, 'Source'), true);
      const vend = (data.vendeurs || []).filter(v => v.role !== 10);
      const vroom = (data.vendeurs || []).filter(v => v.role === 10);
      h += carte('Par vendeur', 'Classés par nombre de leads. La pastille « dans le délai » se lit d\'un coup d\'œil : vert au-delà de 80 %, orange de 50 à 80 %, rouge en dessous.', tableau(vend, 'Vendeur', { nom: r => propre(r.cle) }), true);
      if (!L.site && (data.parsite || []).length > 1) h += carte('Par site', '', tableau(data.parsite, 'Site', { nom: r => propre(r.cle) }), true);
      if (vroom.length) {
        const t = vroom.reduce((a, v) => ({ n: a.n + v.n, c: a.c + v.c, dd: a.dd + v.dd, rdv: a.rdv + v.rdv, cde: a.cde + v.cde }), { n: 0, c: 0, dd: 0, rdv: 0, cde: 0 });
        h += carte('Plateau VROOM', 'Les leads traités par les opérateurs du plateau.', '<div class="pl-tiles mini">'
          + tuile('Leads traités', t.n, '', '', '') + tuile('Contactés', fmtPct(pct(t.c, t.n)), '', '', '') + tuile('Dans le délai', fmtPct(pct(t.dd, t.n)), '', '', niveauDelai(pct(t.dd, t.n)))
          + tuile('Rendez-vous', t.rdv, '', '', '') + tuile('Commandes', t.cde, '', '', '') + '</div>' + tableau(vroom, 'Opérateur', { nom: r => propre(r.cle) }), true);
      }
      h += '<p class="pl-note pied">' + (L.univers ? 'Filtre ' + L.univers + ' : les leads dont l\'univers n\'a pas pu être déterminé ne sont comptés qu\'en « VN + VO ». ' : '') + 'Un lead compte dans la période où il est reçu. Exclus : doublons, fausses demandes, demandes hors périmètre et trafic atelier. Le suivi en temps réel (qui a la main, ce qui attend) reste dans le lead management.</p>';
      host.innerHTML = h;
      lier();
    }
    function lier() {
      ODP.lier(host, 'pl', periodeL, (a, z) => { L.du = a; L.au = z; charger(); });
      const bdp = host.querySelector('[data-pl-dp]');
      if (bdp) bdp.addEventListener('click', () => { const [d0] = periodeL(); DPL.ouvrir(bdp, d0, (a, z) => { L.du = a; L.au = z; charger(); }); });
      const s = host.querySelector('[data-pl-site]');
      if (s) s.addEventListener('change', () => { L.site = s.value || null; charger(); });
      host.querySelectorAll('[data-pl-univ]').forEach(b => b.addEventListener('click', () => { L.univers = b.getAttribute('data-pl-univ') || null; charger(); }));
    }
    function injecterCssLeads() {
      if (doc.getElementById('pl-css')) return;
      const st = doc.createElement('style'); st.id = 'pl-css';
      st.textContent = `
.pl-bascule{display:flex;gap:4px;background:#eef2f8;border-radius:12px;padding:4px;width:max-content;max-width:100%;margin:0 0 14px;font-family:inherit}
.pl-bascule button{border:0;background:none;padding:8px 18px;border-radius:9px;font:inherit;font-size:13px;font-weight:800;color:#5a6b86;cursor:pointer}
.pl-bascule button.on{background:#fff;color:#1F4A85;box-shadow:0 1px 3px rgba(28,43,69,.1)}
/* v51 : une feuille de style globale de l'appli remettait les boutons en display:block, l'attribut hidden ne masquait plus « Contrôle de gestion » aux chefs des ventes. */
.pl-bascule [hidden],.cg-ctl [hidden]{display:none!important}
.pl-root{font-size:13px;color:#1c2b45;line-height:1.45}
.pl-root *{box-sizing:border-box}
.pl-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;background:#fff;border:1px solid #e3e9f3;border-radius:12px;padding:10px 14px;margin-bottom:14px}
.pl-lbl{font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8b99b0}
.pl-seg{display:inline-flex;border:1px solid #acc5e4;border-radius:8px;overflow:hidden}
.pl-seg button{border:0;background:#fff;padding:6px 11px;font:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer}
.pl-seg button + button{border-left:1px solid #acc5e4}
.pl-seg button.on{background:#2a5ea9;color:#fff}
.pl-sel{border:1px solid #acc5e4;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;color:#1F4A85;background:#fff}
.pl-per{margin-left:auto;font-size:12px;color:#8b99b0;font-weight:600}
.pl-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px;margin-bottom:14px}
.pl-tiles.mini{grid-template-columns:repeat(auto-fit,minmax(120px,1fr));margin-bottom:10px}
.pl-tile{background:#f5f8fc;border:0;border-radius:8px;padding:14px 16px;display:grid;gap:3px}
.pl-tile-t{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#8b99b0}
.pl-tile-v{font-size:28px;font-weight:800;color:#1F4A85;line-height:1.1;font-variant-numeric:tabular-nums}
.pl-tile-v{color:#2a5ea9 !important}.pl-tile.ok .pl-tile-v{color:#53bda7 !important}.pl-tile.warn .pl-tile-v,.pl-tile.crit .pl-tile-v{color:#c7820a !important}
.pl-tile-t{color:#7a9cc4 !important;font-weight:700 !important}.pl-tile-s{color:#4a6a8a !important}
.pl-tiles.mini .pl-tile-v{font-size:21px}
.pl-tile-s{font-size:11.5px;color:#5a6b86;font-weight:600}
.pl-tr{font-size:11px;font-weight:800;margin-top:2px}
.pl-tr small{font-weight:600;color:#8b99b0}
.pl-tr.ok{color:#00997f}.pl-tr.crit{color:#c0524f}.pl-tr.n{color:#8b99b0;font-weight:600}
.pl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:14px}
@media (max-width:980px){.pl-grid{grid-template-columns:minmax(0,1fr)}}
.pl-card{background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:16px 18px;min-width:0}
.pl-card.large{margin-bottom:14px}
.pl-card header{margin-bottom:12px}
.pl-card h3{margin:0;font-size:14.5px;font-weight:800;color:#1F4A85}
.pl-card header p{margin:2px 0 0;font-size:12px;color:#7a98c5;font-weight:600}
.pl-svg{width:100%;height:auto;display:block}
.pl-ax{font-size:10px;fill:#8b99b0;font-family:inherit}
.pl-leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:8px;font-size:11.5px;color:#5a6b86;font-weight:600}
.pl-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.pl-funnel{display:grid;gap:12px}
.pl-f-row{display:grid;grid-template-columns:96px minmax(0,1fr);gap:4px 12px;align-items:center}
.pl-f-l{font-size:12px;font-weight:800;color:#5a6b86}
.pl-f-bar{position:relative;height:28px;background:#f4f7fb;border-radius:8px;overflow:hidden}
.pl-f-bar i{position:absolute;inset:0 auto 0 0;border-radius:8px}
.pl-f-bar b{position:relative;display:block;line-height:28px;padding-left:10px;color:#fff;font-weight:800;font-size:13px;text-shadow:0 0 3px rgba(28,43,69,.25)}
.pl-f-bar b.out{color:#1F4A85;text-shadow:none}
.pl-f-r{grid-column:2;font-size:11px;color:#8b99b0;font-weight:700;margin-top:-6px}
.pl-pal{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;align-items:end}
.pl-pal-c{display:grid;gap:3px;text-align:center}
.pl-pal-bars{height:150px;display:flex;align-items:flex-end;justify-content:center;gap:5px;border-bottom:1.5px solid #e3e9f3}
.pl-pal-bars span{width:38%;max-width:26px;border-radius:6px 6px 0 0;position:relative;min-height:2px}
.pl-pal-bars .b1{background:#2a5ea9}.pl-pal-bars .b2{background:#53bda7}
.pl-pal-bars em{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);font-style:normal;font-size:10.5px;font-weight:800;color:#1F4A85;white-space:nowrap;margin-bottom:2px}
.pl-pal-c b{font-size:11.5px;color:#1c2b45;margin-top:4px}
.pl-pal-c small{font-size:10.5px;color:#8b99b0;font-weight:600}
.pl-heat{display:grid;gap:3px}
.pl-hx,.pl-hy{font-size:10px;color:#8b99b0;font-weight:700;text-align:center;align-self:center}
.pl-hy{text-align:left}
.pl-hc{height:22px;border-radius:4px;font-size:10px;font-weight:800;color:#fff;display:grid;place-items:center}
.pl-tw{overflow-x:auto}
.pl-t{width:100%;border-collapse:separate;border-spacing:0;min-width:640px}
.pl-t th{font-size:10px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#8b99b0;text-align:center;padding:8px 6px;background:#f4f7fb}
.pl-t th:first-child{text-align:left;border-radius:8px 0 0 8px}.pl-t th:last-child{border-radius:0 8px 8px 0}
.pl-t td{border-top:1px solid #e3e9f3;padding:8px 6px;text-align:center;font-variant-numeric:tabular-nums;color:#1c2b45;font-weight:600}
.pl-t tbody tr:first-child td{border-top:0}
.pl-t td.l{text-align:left;font-weight:800;color:#1F4A85;min-width:170px}
.pl-t td small{color:#8b99b0;font-weight:700;font-size:10.5px}
.pl-vol{display:flex;align-items:center;gap:8px;min-width:120px}
.pl-vol i{display:block;height:8px;border-radius:4px;background:#acc5e4}
.pl-vol b{font-weight:800;color:#1F4A85}
.pl-pill{display:inline-block;min-width:54px;border-radius:999px;padding:3px 9px;font-size:12px;font-weight:800}
.pl-pill.ok{background:#e4f4f0;color:#00997f}.pl-pill.warn{background:#fdf3de;color:#d2941f}.pl-pill.crit{background:#fbeceb;color:#c0524f}.pl-pill.n{background:#eef2f8;color:#8b99b0}
.pl-na{color:#8b99b0}
.pl-note{font-size:11.5px;color:#7a98c5;font-weight:600;margin:10px 0 0}
.pl-note.pied{margin:6px 0 20px}
.pl-vide{background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:26px;text-align:center;color:#7a98c5;font-weight:700}
.pl-vide.err{color:#c0524f}
@media (max-width:640px){.pl-pal{grid-template-columns:repeat(5,minmax(52px,1fr));overflow-x:auto}.pl-per{margin-left:0;width:100%}.pl-tile-v{font-size:24px}}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }
    return { charger, rendre, DPL };
  }

  // ==========================================================================
  //  v33 (18/11/2026) — VUE « PROCESS » (Team Colin) : respect des process.
  //  Demande de la direction générale : chaque client croisé par un vendeur
  //  (lead contacté, appel entrant décroché de plus d'1 min, rendez-vous en
  //  concession) doit avoir un devis dans BACS. Une seule fonction SQL,
  //  perf_process_devis(deb, fin, sites, id_user) — propre au tenant.
  //  Clic sur un vendeur : panneau latéral avec ses clients sans devis, en
  //  attente, et ses devis dormants ; chaque client ouvre sa fiche sur
  //  l'onglet des propositions commerciales.
  // ==========================================================================
  function montageProcess(host, DPL) {
    const P = window.__OD_PERF_PROCESS__ = window.__OD_PERF_PROCESS__ || { preset: 'mois', site: null };
    let data = null, charge = false, erreur = null, jeton = 0;
    injecterCssProcess();

    function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function propre(s) { s = String(s || '').trim(); if (!s || s !== s.toUpperCase()) return s; return s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase()); }
    function pct(a, b) { return b ? Math.round(100 * a / b) : null; }
    function fmtPct(v) { return v == null ? '—' : v + ' %'; }
    function ymdP(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
    function bornes(p) {
      const n = new Date(); n.setHours(12, 0, 0, 0);
      const moinsJ = k => { const d = new Date(n); d.setDate(d.getDate() - k); return d; };
      if (p === '7j') return [ymdP(moinsJ(6)), ymdP(n)];
      if (p === '30j') return [ymdP(moinsJ(29)), ymdP(n)];
      if (p === '90j') return [ymdP(moinsJ(89)), ymdP(n)];
      if (p === 'moisprec') { const a = new Date(n.getFullYear(), n.getMonth() - 1, 1, 12), b = new Date(n.getFullYear(), n.getMonth(), 0, 12); return [ymdP(a), ymdP(b)]; }
      return [ymdP(new Date(n.getFullYear(), n.getMonth(), 1, 12)), ymdP(n)];
    }
    const PRESETS = [['7j', '7 jours'], ['30j', '30 jours'], ['mois', 'Ce mois-ci'], ['moisprec', 'Mois dernier'], ['90j', '90 jours']];
    function periodeP() { return (P.du && P.au) ? [P.du, P.au] : bornes(P.preset); }
    // Règle unique : taux de devis = clients avec devis / clients croisés.
    function taux(o) { return pct(o.avec_devis || 0, o.croises || 0); }
    function niveau(p) { return p == null ? 'n' : p >= 80 ? 'ok' : p >= 50 ? 'warn' : 'crit'; }
    function dateCourte(s) { if (!s) return ''; const d = new Date(String(s).length <= 10 ? s + 'T12:00:00' : s); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }); }
    const LIB_TYP = { lead: 'Lead', appel: 'Appel entrant', rdv: 'Rendez-vous' };
    const NA = '<span class="pl-na">0</span>';

    async function charger() {
      const t = ++jeton; charge = false; erreur = null; rendre(); if (data) ODP.griser(host);
      const [d, f] = periodeP();
      try {
        const r = await sb.rpc('perf_process_devis', { p_deb: d, p_fin: f, p_sites: null, p_id_user: null });
        if (t !== jeton) return;
        if (r.error) throw r.error;
        data = r.data || {}; charge = true;
      } catch (x) { if (t !== jeton) return; erreur = (x && x.message) || String(x); charge = true; }
      rendre();
    }

    function tendancePts(cur, prev) {
      if (cur == null || prev == null) return '';
      const d = cur - prev;
      if (Math.abs(d) < 1) return '<span class="pl-tr n">= période précédente</span>';
      return '<span class="pl-tr ' + (d > 0 ? 'ok' : 'crit') + '">' + (d > 0 ? '▲ +' : '▼ −') + Math.abs(Math.round(d)) + ' pts <small>vs période précédente</small></span>';
    }
    function tuile(titre, valeur, sous, trend, niv, aide) {
      return '<div class="pl-tile ' + (niv || '') + '"' + (aide ? ' title="' + e(aide) + '"' : '') + '><span class="pl-tile-t">' + titre + '</span><b class="pl-tile-v">' + valeur + '</b>'
        + (sous ? '<span class="pl-tile-s">' + sous + '</span>' : '') + (trend || '') + '</div>';
    }
    function carte(titre, sous, corps) {
      return '<section class="pl-card large"><header><h3>' + titre + '</h3>' + (sous ? '<p>' + sous + '</p>' : '') + '</header>' + corps + '</section>';
    }
    function pill(p) { return '<span class="pl-pill ' + niveau(p) + '">' + fmtPct(p) + '</span>'; }

    function tableSources(rows) {
      if (!rows || !rows.length) return '<div class="pl-vide">Aucun client croisé sur la période.</div>';
      const maxN = Math.max(1, ...rows.map(r => r.croises));
      return '<div class="pl-tw"><table class="pl-t"><thead><tr><th>Origine du contact</th><th>Clients croisés</th><th>Avec devis</th><th>Sans devis</th><th>Taux de devis</th></tr></thead><tbody>'
        + rows.map(r => '<tr><td class="l">' + e(r.src || LIB_TYP[r.typ] || r.typ) + '</td>'
          + '<td><span class="pl-vol"><i style="width:' + Math.max(4, 100 * r.croises / maxN) + '%"></i><b>' + r.croises + '</b></span></td>'
          + '<td>' + (r.avec_devis || NA) + '</td><td>' + (r.sans_devis ? '<b class="pp-manque">' + r.sans_devis + '</b>' : NA) + '</td>'
          + '<td>' + pill(taux(r)) + '</td></tr>').join('')
        + '</tbody></table></div>';
    }
    // --- v37 : arbre de périmètre (réseau → affaire → site → vendeur), comme
    // Performances ventes. Le SQL rend des cellules site × vendeur ; tout est
    // agrégé ici. Un clic sur une ligne filtre la vue (tuiles, origines) ;
    // re-cliquer la ligne sélectionnée revient à tout le périmètre.
    function idx() {
      const S = {}, U = {};
      ((data && data.sites) || []).forEach(s => { S[String(s.id_site)] = s; });
      ((data && data.users) || []).forEach(u => { U[String(u.id_user)] = u; });
      return { S, U };
    }
    function reseauDe(s) { return (s && s.reseau) || 'Sans réseau'; }
    function affaireDe(s) { return (s && s.affaire) || 'Sans affaire'; }
    // v39 : filtre VN / VO. Un client croisé est VN ou VO selon son lead, sinon
    // son devis, sinon la spécialité du vendeur ; indéterminé, il ne compte
    // qu'en « VN + VO ».
    function dansUnivers(c) { return !P.univers || c.uv === P.univers; }
    function dansSel(c, sel, S) {
      if (!dansUnivers(c)) return false;
      if (!sel || sel.level === 'all') return true;
      const s = S[String(c.id_site)];
      if (sel.level === 'reseau') return reseauDe(s) === sel.key;
      if (sel.level === 'affaire') return affaireDe(s) === sel.key;
      if (sel.level === 'site') return String(c.id_site) === String(sel.key);
      if (sel.level === 'vendeur') return String(c.id_site) + '|' + String(c.id_user) === String(sel.key);
      return true;
    }
    function somme(rows) {
      const a = { croises: 0, avec_devis: 0, sans_devis: 0, devis: 0, sans_relance: 0 };
      rows.forEach(r => { for (const k in a) a[k] += Number(r[k] || 0); });
      return a;
    }
    function sitesDeSel(sel, S) {
      if (!sel || sel.level === 'all') return null;
      if (sel.level === 'site') return [Number(sel.key)];
      if (sel.level === 'vendeur') return [Number(String(sel.key).split('|')[0])];
      return Object.values(S).filter(s => sel.level === 'reseau' ? reseauDe(s) === sel.key : affaireDe(s) === sel.key).map(s => Number(s.id_site));
    }
    function cellsTree(sel, exp) {
      const { S, U } = idx();
      const cel = (data.cellules || []).filter(dansUnivers);
      const R = {};
      cel.forEach(c => {
        const s = S[String(c.id_site)]; if (!s) return;
        const r = reseauDe(s), a = affaireDe(s);
        R[r] = R[r] || { label: r, rows: [], A: {} };
        R[r].rows.push(c);
        const A = R[r].A[a] = R[r].A[a] || { label: a, rows: [], S: {} };
        A.rows.push(c);
        const Sx = A.S[c.id_site] = A.S[c.id_site] || { label: propre(s.site), id: c.id_site, rows: [] };
        Sx.rows.push(c);
      });
      const tri = (x, y) => (somme(y.rows).sans_devis - somme(x.rows).sans_devis) || (somme(y.rows).croises - somme(x.rows).croises);
      const cls = (lvl, key) => (sel.level === lvl && String(sel.key) === String(key)) ? ' pp-sel' : '';
      const ico = open => '<span class="pp-exp">' + (open ? '▾' : '▸') + '</span>';
      const cells = a => '<td>' + (a.croises || NA) + '</td><td>' + (a.avec_devis || NA) + '</td>'
        + '<td>' + (a.sans_devis ? '<b class="pp-manque">' + a.sans_devis + '</b>' : NA) + '</td>'
        + '<td>' + (a.croises ? pill(taux(a)) : '<span class="pl-na">—</span>') + '</td>'
        + '<td>' + (a.devis || NA) + '</td><td>' + (a.sans_relance || NA) + '</td>';
      const reseaux = Object.values(R).sort(tri);
      let body = '';
      reseaux.forEach(Rx => {
        const kR = 'r:' + Rx.label, oR = reseaux.length === 1 || !!exp[kR];
        if (reseaux.length > 1)
          body += '<tr class="pp-lv0' + cls('reseau', Rx.label) + '" data-pp-lvl="reseau" data-pp-key="' + e(Rx.label) + '" data-pp-label="' + e(propre(Rx.label)) + '" data-pp-exp="' + e(kR) + '"><td class="l">' + ico(oR) + e(propre(Rx.label)) + '</td>' + cells(somme(Rx.rows)) + '</tr>';
        if (!oR) return;
        const affs = Object.values(Rx.A).sort(tri);
        affs.forEach(Ax => {
          const kA = kR + '|a:' + Ax.label, oA = affs.length === 1 || !!exp[kA];
          if (affs.length > 1)
            body += '<tr class="pp-lv1' + cls('affaire', Ax.label) + '" data-pp-lvl="affaire" data-pp-key="' + e(Ax.label) + '" data-pp-label="' + e(propre(Ax.label)) + '" data-pp-exp="' + e(kA) + '"><td class="l">' + ico(oA) + e(propre(Ax.label)) + '</td>' + cells(somme(Ax.rows)) + '</tr>';
          if (!oA) return;
          const sts = Object.values(Ax.S).sort(tri);
          sts.forEach(Sx => {
            const kS = kA + '|s:' + Sx.id, oS = !!exp[kS];
            body += '<tr class="pp-lv2' + cls('site', Sx.id) + '" data-pp-lvl="site" data-pp-key="' + Sx.id + '" data-pp-label="' + e(Sx.label) + '" data-pp-exp="' + e(kS) + '"><td class="l">' + ico(oS) + e(Sx.label) + '</td>' + cells(somme(Sx.rows)) + '</tr>';
            if (!oS) return;
            Sx.rows.slice().sort((x, y) => (y.sans_devis - x.sans_devis) || (y.croises - x.croises)).forEach(c => {
              const u = U[String(c.id_user)] || {}, key = c.id_site + '|' + c.id_user, nom = propre(u.nom || ('#' + c.id_user));
              body += '<tr class="pp-lv3' + cls('vendeur', key) + '" data-pp-lvl="vendeur" data-pp-key="' + e(key) + '" data-pp-label="' + e(nom + ' — ' + Sx.label) + '"><td class="l">' + e(nom)
                + (Number(u.role) === 3 ? ' <small class="pp-tag">chef des ventes</small>' : '')
                + ' <button type="button" class="pp-voir" data-pp-user="' + c.id_user + '" data-pp-site="' + c.id_site + '" title="Voir ses clients sans devis">clients ›</button></td>' + cells(c) + '</tr>';
            });
          });
        });
      });
      if (!body) return '<div class="pl-vide">Aucun vendeur sur la période.</div>';
      return '<div class="pl-tw"><table class="pl-t pp-t"><thead><tr><th>Périmètre</th><th>Clients croisés</th><th>Avec devis</th><th>Sans devis</th><th>Taux de devis</th><th>Devis faits</th><th>Devis sans relance</th></tr></thead><tbody>' + body + '</tbody></table></div>';
    }

    function rendre() {
      if (!host.isConnected) return;
      injecterCssProcess();
      P.sel = P.sel || { level: 'all', key: null, label: 'Tout le périmètre' };
      P.exp = P.exp || {};
      const [d0, f0] = periodeP();
      ODP.css(doc);
      let h = '<div class="pl-bar"><span class="pl-lbl">Période</span>' + ODP.barre(d0, f0, 'pp', DPL ? DPL.bouton(d0, f0, 'data-pp-dp="1"', 'Choisir les dates') : '');
      h += '<span class="pl-lbl">Univers</span><div class="pl-seg">'
        + [['', 'VN + VO'], ['VN', 'VN'], ['VO', 'VO']].map(u => '<button type="button" class="' + ((P.univers || '') === u[0] ? 'on' : '') + '" data-pp-univ="' + u[0] + '">' + u[1] + '</button>').join('') + '</div>';
      // v59 : export des données du rapport (repris par le bouton Excel du Reporting)
      h += '<button type="button" data-pp-xls title="Clients croisés, devis et relances par vendeur, sur la période et l\'univers choisis" style="display:none">⇩ Excel · par vendeur</button>';
      h += '</div>';
      h += '<div class="pp-regles"><b>La règle :</b> chaque client croisé par un vendeur — lead contacté, appel entrant de plus d\'1 minute, rendez-vous en concession — doit avoir un devis dans BACS. '
        + 'Un client sans devis est compté « sans devis » tant que le devis n\'est pas fait, même s\'il a été contacté hier : c\'est la liste à traiter.</div>';
      if (!charge && !data) { host.innerHTML = h + '<div class="pl-vide">Chargement des indicateurs…</div>'; lier(); return; }
      if (erreur) { host.innerHTML = h + '<div class="pl-vide err">Les indicateurs n\'ont pas pu être chargés : ' + e(erreur) + '</div>'; lier(); return; }
      const { S } = idx(), sel = P.sel;
      const k = somme((data.cellules || []).filter(c => dansSel(c, sel, S)));
      const p = somme((data.cellules_prec || []).filter(c => dansSel(c, sel, S)));
      if (sel.level !== 'all') h += '<div class="pp-banner"><span>' + e(sel.label) + '</span><button type="button" data-pp-tout>× Tout le périmètre</button></div>';
      if (!k.croises && !k.devis && sel.level === 'all') { host.innerHTML = h + '<div class="pl-vide">Aucun client croisé ni devis sur cette période.</div>'; lier(); return; }
      const tx = taux(k), txp = p.croises ? taux(p) : null;
      h += '<div class="pl-tiles">'
        + tuile('Clients croisés', k.croises || 0, 'leads contactés, appels entrants, rendez-vous', '', '')
        + tuile('Avec devis', k.avec_devis || 0, 'clients qui ont un devis dans BACS', '', '')
        + tuile('Sans devis', k.sans_devis || 0, 'clients à qui faire un devis', '', k.sans_devis ? 'warn' : '')
        + tuile('Taux de devis', fmtPct(tx), 'avec devis ÷ clients croisés', tendancePts(tx, txp), niveau(tx))
        + tuile('Devis sans relance', k.sans_relance || 0, 'sur ' + (k.devis || 0) + ' devis faits sur la période', '', '',
            'Devis BACS faits sur la période, toujours ouverts, de plus de 3 jours, sans aucun appel, message, compte-rendu ni rendez-vous avec le client depuis. Les échanges faits hors One Data ne sont pas vus.')
        + '</div>';
      h += carte('Périmètre', 'Cliquez une ligne pour filtrer la vue, recliquez-la pour revenir à tout le périmètre · ▸ pour déplier · « clients › » : la liste des clients d\'un vendeur.', cellsTree(sel, P.exp));
      const agg = {};
      (data.sources || []).filter(c => dansSel(c, sel, S)).forEach(r => {
        const kk = r.typ + '|' + r.src;
        agg[kk] = agg[kk] || { typ: r.typ, src: r.src, croises: 0, avec_devis: 0, sans_devis: 0 };
        agg[kk].croises += r.croises; agg[kk].avec_devis += r.avec_devis; agg[kk].sans_devis += r.sans_devis;
      });
      h += carte('Par origine du contact', '', tableSources(Object.values(agg).sort((a, b) => b.croises - a.croises)));
      h += '<p class="pl-note pied">Un client compte une fois par vendeur sur la période, sur le site du contact. Un devis compte s\'il a été fait dans BACS au plus tôt 30 jours avant le contact. Exclus : les clients qui ont passé commande dans les 120 derniers jours (suivi, livraison), les appels pris par l\'accueil, les appels entrants de sociétés (loueurs, partenaires, fournisseurs — les leads de sociétés restent comptés), les fiches de test et les salariés du groupe. La tendance compare à la période précédente de même durée. Filtre VN / VO : un client est classé selon son lead, sinon son devis, sinon la spécialité du vendeur ; s\'il reste indéterminé, il n\'apparaît qu\'en « VN + VO ».</p>';
      host.innerHTML = h;
      lier();
    }

    async function exporterP(btn) {
      if (!data) return;
      const { S, U } = idx();
      const rows = (data.cellules || []).filter(dansUnivers).map(c => {
        const s = S[String(c.id_site)] || {}, u = U[String(c.id_user)] || {};
        return { 'Réseau': propre(reseauDe(s)), 'Affaire': propre(affaireDe(s)), 'Site': propre(s.site || ''), 'Vendeur': propre(u.nom || ('#' + c.id_user)),
          'Univers': c.uv || '', 'Clients croisés': Number(c.croises || 0), 'Avec devis': Number(c.avec_devis || 0), 'Sans devis': Number(c.sans_devis || 0),
          'Taux de devis': c.croises ? Math.round(1000 * Number(c.avec_devis || 0) / Number(c.croises)) / 10 : null,
          'Devis faits': Number(c.devis || 0), 'Devis sans relance': Number(c.sans_relance || 0) };
      });
      if (!rows.length) return;
      const [d0, f0] = periodeP();
      btn.disabled = true;
      try {
        await telechargerXlsx(rows, 'respect_des_process_' + (P.univers || 'VN_VO') + '_' + d0 + '_' + f0 + '.xlsx', 'Process');
      } catch (x) { console.error('[perf] export process', x); }
      btn.disabled = false;
    }
    function lier() {
      const bx = host.querySelector('[data-pp-xls]'); if (bx) bx.addEventListener('click', () => exporterP(bx));
      ODP.lier(host, 'pp', periodeP, (a, z) => { P.du = a; P.au = z; charger(); });
      const bdp = host.querySelector('[data-pp-dp]');
      if (bdp && DPL) bdp.addEventListener('click', () => { const [d0] = periodeP(); DPL.ouvrir(bdp, d0, (a, z) => { P.du = a; P.au = z; charger(); }); });
      host.querySelectorAll('[data-pp-univ]').forEach(b => b.addEventListener('click', () => { P.univers = b.getAttribute('data-pp-univ') || null; rendre(); }));
      const tout = host.querySelector('[data-pp-tout]');
      if (tout) tout.addEventListener('click', () => { P.sel = { level: 'all', key: null, label: 'Tout le périmètre' }; rendre(); });
      host.querySelectorAll('tr[data-pp-lvl]').forEach(tr => tr.addEventListener('click', (ev) => {
        const voir = ev.target.closest('.pp-voir');
        if (voir) {
          ev.stopPropagation();
          const id = Number(voir.getAttribute('data-pp-user')), site = Number(voir.getAttribute('data-pp-site'));
          const u = (data.users || []).find(x => Number(x.id_user) === id);
          const s = (data.sites || []).find(x => Number(x.id_site) === site);
          ouvrirPanneau(id, (u ? propre(u.nom) : 'Vendeur') + (s ? ' — ' + propre(s.site) : ''), [site]);
          return;
        }
        const kExp = tr.getAttribute('data-pp-exp');
        if (kExp && ev.target.closest('.pp-exp')) { P.exp[kExp] = !P.exp[kExp]; rendre(); return; }
        const lvl = tr.getAttribute('data-pp-lvl'), key = tr.getAttribute('data-pp-key'), label = tr.getAttribute('data-pp-label');
        if (P.sel.level === lvl && String(P.sel.key) === String(key)) P.sel = { level: 'all', key: null, label: 'Tout le périmètre' };
        else { P.sel = { level: lvl, key, label }; if (kExp) P.exp[kExp] = true; }
        rendre();
      }));
    }

    function fermerPanneau() { const x = doc.getElementById('pp-drawer'); if (x) x.remove(); }
    async function ouvrirPanneau(idUser, nom, sitesPanneau) {
      fermerPanneau();
      const wrap = doc.createElement('div'); wrap.id = 'pp-drawer';
      wrap.innerHTML = '<div class="pp-voile"></div><aside class="pp-pan" role="dialog" aria-modal="true" aria-label="Clients du vendeur">'
        + '<header><button type="button" class="pp-x" aria-label="Fermer">&times;</button><div class="pp-nom">' + e(nom) + '</div><div class="pp-sous">Chargement…</div></header>'
        + '<div class="pp-corps"></div></aside>';
      doc.body.appendChild(wrap);
      wrap.querySelector('.pp-voile').addEventListener('click', fermerPanneau);
      wrap.querySelector('.pp-x').addEventListener('click', fermerPanneau);
      const onEsc = (ev) => { if (ev.key === 'Escape') { fermerPanneau(); doc.removeEventListener('keydown', onEsc); } };
      doc.addEventListener('keydown', onEsc);
      const [d, f] = periodeP();
      let r = null;
      try {
        const res = await sb.rpc('perf_process_devis', { p_deb: d, p_fin: f, p_sites: sitesPanneau || null, p_id_user: idUser });
        if (res.error) throw res.error;
        r = res.data || {};
      } catch (x) {
        if (!doc.getElementById('pp-drawer')) return;
        wrap.querySelector('.pp-sous').textContent = 'Le détail n\'a pas pu être chargé : ' + ((x && x.message) || x);
        return;
      }
      if (!doc.getElementById('pp-drawer')) return;
      const det = (r.detail || []).filter(x => !P.univers || x.uv === P.univers), relance = r.sans_relance || [];
      const sans = det.filter(x => !x.devis_le), avec = det.filter(x => x.devis_le);
      wrap.querySelector('.pp-sous').innerHTML = '<span><b>' + sans.length + '</b> sans devis</span><span><b>' + avec.length + '</b> avec devis</span><span><b>' + relance.length + '</b> devis sans relance</span>';
      const ligne = x => '<li><button type="button" class="pp-cli" data-pp-fiche="' + e(x.id_client) + '"><b>' + e(propre(x.client) || ('Client ' + x.id_client)) + '</b>'
        + '<span>' + e(x.src || LIB_TYP[x.typ] || x.typ) + ' le ' + e(dateCourte(x.le)) + (x.site ? ' · ' + e(propre(x.site)) : '') + (x.devis_le ? ' · devis du ' + e(dateCourte(x.devis_le)) : '') + '</span></button></li>';
      const liste = items => items.length ? '<ul>' + items.join('') + '</ul>' : '<p class="pp-vide">Aucun.</p>';
      wrap.querySelector('.pp-corps').innerHTML =
          '<section class="pp-bloc"><h4>Sans devis <small>' + sans.length + '</small></h4><p>Clients croisés qui n\'ont pas de devis dans BACS.</p>' + liste(sans.map(ligne)) + '</section>'
        + '<section class="pp-bloc"><h4>Devis sans relance <small>' + relance.length + '</small></h4><p>Devis ouverts depuis plus de 3 jours, sans échange avec le client depuis.</p>'
        + liste(relance.map(x => '<li><button type="button" class="pp-cli" data-pp-fiche="' + e(x.id_client) + '"><b>' + e(propre(x.client) || ('Client ' + x.id_client)) + '</b><span>devis du ' + e(dateCourte(x.devis_le)) + '</span></button></li>')) + '</section>'
        + (avec.length ? '<details class="pp-bloc"><summary>Avec devis <small>' + avec.length + '</small></summary>' + liste(avec.map(ligne)) + '</details>' : '');
      wrap.querySelector('.pp-corps').addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-pp-fiche]');
        if (b) { fermerPanneau(); ouvrirFicheClient(b.getAttribute('data-pp-fiche')); }
      });
    }

    function injecterCssProcess() {
      if (doc.getElementById('pp-css')) return;
      const st = doc.createElement('style'); st.id = 'pp-css';
      st.textContent = `
.pp-t tbody tr.pp-row{cursor:pointer}
.pp-t tbody tr.pp-row:hover td{background:#f5f8fc}
.pl-t th small{font-size:9.5px;font-weight:700;letter-spacing:0;text-transform:none;color:#a3b2c7}
.pp-t td.l small{color:#8b99b0;font-weight:600;font-size:11px}
.pp-t td.l small.pp-tag{background:#eef4fc;color:#2a5ea9;border-radius:999px;padding:1px 7px;font-weight:700;font-size:10px}
.pp-manque{color:#c0524f}
.pp-t tbody tr[data-pp-lvl]{cursor:pointer}
.pp-t tbody tr[data-pp-lvl]:hover td{background:#f5f8fc}
.pp-t tr.pp-lv0 td{font-weight:800;color:#1F4A85;background:#f7f9fd}
.pp-t tr.pp-lv1 td.l{padding-left:22px;font-weight:700}
.pp-t tr.pp-lv2 td.l{padding-left:34px;font-weight:700;color:#2a5ea9}
.pp-t tr.pp-lv3 td.l{padding-left:58px;font-weight:600}
.pp-t tr.pp-sel td{background:#e6effa !important}
.pp-exp{display:inline-block;width:16px;color:#7a98c5;cursor:pointer}
.pp-voir{margin-left:6px;border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:999px;padding:1px 8px;font-size:10.5px;font-weight:700;cursor:pointer}
.pp-voir:hover{background:#eef4fc}
.pp-banner{display:flex;align-items:center;gap:10px;margin:0 0 12px}
.pp-banner span{background:#2a5ea9;color:#fff;border-radius:999px;padding:4px 12px;font-size:12px;font-weight:700}
.pp-banner button{border:0;background:none;color:#2a5ea9;font-weight:700;font-size:12px;cursor:pointer}
.pp-regles{background:#eef4fc;border-radius:8px;padding:10px 14px;margin:0 0 14px;font-size:12.5px;color:#1F4A85;line-height:1.5}
.pp-regles b{color:#2a5ea9}
#pp-drawer{position:fixed;inset:0;z-index:9999;font-family:inherit}
#pp-drawer .pp-voile{position:absolute;inset:0;background:rgba(28,43,69,.28)}
#pp-drawer .pp-pan{position:absolute;top:0;right:0;bottom:0;width:min(480px,100%);background:#fff;box-shadow:-8px 0 24px rgba(28,43,69,.14);display:flex;flex-direction:column;color:#1c2b45;font-size:13px}
#pp-drawer header{padding:18px 20px 14px;border-bottom:1px solid #e3e9f3;position:relative}
#pp-drawer .pp-x{position:absolute;top:12px;right:14px;border:0;background:none;font-size:24px;line-height:1;color:#7a98c5;cursor:pointer}
#pp-drawer .pp-nom{font-size:16px;font-weight:800;color:#1F4A85;padding-right:30px}
#pp-drawer .pp-sous{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font-size:12px;color:#5a6b86;font-weight:600}
#pp-drawer .pp-sous b{color:#2a5ea9}
#pp-drawer .pp-corps{overflow-y:auto;padding:8px 20px 24px;flex:1}
#pp-drawer .pp-bloc{margin-top:14px}
#pp-drawer .pp-bloc h4,#pp-drawer summary{margin:0 0 4px;font-size:13px;font-weight:800;color:#1F4A85;cursor:default}
#pp-drawer summary{cursor:pointer}
#pp-drawer .pp-bloc h4 small,#pp-drawer summary small{background:#eef4fc;color:#2a5ea9;border-radius:999px;padding:1px 8px;font-size:11px;margin-left:4px}
#pp-drawer .pp-bloc p{margin:0 0 6px;font-size:11.5px;color:#7a98c5;font-weight:600}
#pp-drawer ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
#pp-drawer .pp-cli{width:100%;text-align:left;border:1px solid #e3e9f3;background:#fff;border-radius:8px;padding:8px 10px;cursor:pointer;font:inherit;display:grid;gap:2px}
#pp-drawer .pp-cli:hover{border-color:#acc5e4;background:#f5f8fc}
#pp-drawer .pp-cli b{color:#1F4A85;font-size:13px}
#pp-drawer .pp-cli span{color:#5a6b86;font-size:11.5px;font-weight:600}
#pp-drawer .pp-vide{color:#8b99b0}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }
    return { charger, rendre };
  }

  // ==========================================================================
  //  v42 (26/11/2026) — VUE « CONTRÔLE DE GESTION » (Team Colin)
  //  Demande du contrôle de gestion, réservée aux
  //  administrateurs (rôle 1) et directeurs de groupe (rôle 8). Deux contrôles
  //  BACS ↔ DBS recalculés chaque jour par cg_calculer() :
  //   · « Non saisies dans DBS » : commande BACS transmise TFR, validée ou
  //     clôturée, dont le véhicule est toujours disponible (ou en commande
  //     stock) dans DBS et n'y a pas été facturé ;
  //   · « Financements » : le financement saisi dans DBS (facture, sinon fiche
  //     stock réservée) doit refléter la commande BACS — produit, organisme,
  //     montant.
  //  Suivi, export Excel, notification des vendeurs / chefs des ventes /
  //  secrétaires commerciales (alerte One Data). SQL : cg_lire, cg_notifier,
  //  cg_destinataires, cg_recalculer — propres au tenant.
  // ==========================================================================
  // ==========================================================================
  //  v76 (12/12/2026) — RAPPORT « STOCK ET PORTEFEUILLE TOYOTA-LEXUS »
  //  Source : stock_constructeur() — les commandes chez Toyota France (portail
  //  « Suivi Performance Commerciale », relu toutes les heures), rapprochées du
  //  DMS (DWH E04) et de BACS. Une seule lecture, tout est calculé ici : photo
  //  par concession, vieillissement du stock facturé, arrivages au hub,
  //  commandes bloquées, flottes, écarts DMS / BACS, entrées et sorties.
  //  Chaque nombre cliquable filtre la liste détaillée en bas de page.
  //  v77 : liste détaillée paginée (25 à 200 lignes), recherche libre et filtres par
  //  colonne ; l'export Excel suit les filtres.
  // ==========================================================================
  function montageStock(host) {
    const S = window.__OD_PERF_STOCK__ = window.__OD_PERF_STOCK__ || {
      marque: '', ce: '', dest: '', f: null, flib: '', pg: 0, taille: 50, cf: {}, tri: 'age', sens: -1
    };
    if (!S.cf) S.cf = {}; if (!S.taille) S.taille = 50; if (S.pg == null) S.pg = 0;
    let data = null, err = null, enCours = false, jeton = 0, tSaisie = null;
    const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const nf = n => Number(n || 0).toLocaleString('fr-FR');
    const dFr = d => d ? String(d).slice(8, 10) + '/' + String(d).slice(5, 7) + '/' + String(d).slice(0, 4) : '';
    const hFr = t => { if (!t) return ''; const d = new Date(t); return d.toLocaleDateString('fr-FR') + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };
    const ETAPES = [
      ['non_affecte', 'Non affectées', 'commande sans véhicule chez le constructeur', '#acc5e4'],
      ['route', 'En route', 'en fabrication ou en transport', '#7a9cc4'],
      ['hub', 'Au hub', 'arrivées au hub, pas encore facturées', '#2a5ea9'],
      ['stock', 'En stock', 'facturées à la concession', '#1F4A85']
    ];
    const LIB_ETAPE = Object.fromEntries(ETAPES.map(x => [x[0], x[1]]));
    const CODES = {
      livraison_depassee: ['Livraison promise dépassée', 'Commande gagnée dans BACS dont la date de livraison souhaitée est passée.'],
      bacs_abandon: ['Commande BACS abandonnée', 'La commande client liée est perdue ou abandonnée dans BACS : véhicule à réaffecter.'],
      hors_dms: ['Inconnue du DMS', 'Commande constructeur sans véhicule correspondant dans DBS (n° de commande fournisseur).'],
      dms_sorti: ['Sortie dans le DMS', 'Véhicule « Parc client » ou « Ferraillage » dans DBS mais toujours au portefeuille Toyota.']
    };
    const AGES = [[0, 30, '0-30 j'], [31, 60, '31-60 j'], [61, 90, '61-90 j'], [91, 180, '91-180 j'], [181, 1e9, '+ de 180 j']];

    async function charger() {
      const t = ++jeton; enCours = true; err = null; rendre();
      try {
        const r = await sb.rpc('stock_constructeur');
        if (t !== jeton) return;
        if (r.error) throw r.error;
        data = r.data || { lignes: [] };
      } catch (x) {
        if (t !== jeton) return;
        err = (x && x.message) || String(x);
      }
      enCours = false; rendre();
    }

    const nomSite = id => { const s = ((data && data.sites) || []).find(x => String(x.id_site) === String(id)); return s ? s.site : ''; };
    const nomVendeur = id => { const v = ((data && data.vendeurs) || []).find(x => String(x.id_user) === String(id)); return v ? v.nom : ''; };
    const base = () => ((data && data.lignes) || []).filter(l => !l.sorti
      && (!S.marque || l.marque === S.marque) && (!S.ce || l.ce === S.ce) && (!S.dest || l.dest === S.dest));
    const tranche = a => AGES.findIndex(x => a >= x[0] && a <= x[1]);
    function filtre(l) {
      const f = S.f; if (!f) return true;
      if (f.etape && l.etape !== f.etape) return false;
      if (f.ce && l.ce !== f.ce) return false;
      if (f.dest && l.dest !== f.dest) return false;
      if (f.tranche != null && !(l.etape === 'stock' && l.age != null && tranche(l.age) === f.tranche)) return false;
      if (f.vieux && !(l.etape === 'stock' && l.age != null && l.age > f.vieux)) return false;
      if (f.semaine && !(l.hub && semaine(l.hub) === f.semaine && (l.etape === 'route' || l.etape === 'hub') && l.hub >= aujourdHui())) return false;
      if (f.bloque && !l.bloque) return false;
      if (f.code && !(l.codes || []).includes(f.code)) return false;
      if (f.client && (l.client || '') !== f.client) return false;
      if (f.modele && (l.modele || '') !== f.modele) return false;
      return true;
    }
    const aujourdHui = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    function lundi(iso) { const d = new Date(iso + 'T12:00:00'); const j = (d.getDay() + 6) % 7; d.setDate(d.getDate() - j); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
    const semaine = iso => lundi(iso);
    const lien = (n, f, lib, cls) => n ? '<button type="button" class="st-n' + (cls ? ' ' + cls : '') + '" data-st-f=\'' + e(JSON.stringify(f)) + '\' data-st-flib="' + e(lib) + '">' + nf(n) + '</button>' : '<span class="st-0">–</span>';

    // Sélection venue d'un clic sur un nombre (S.f), puis filtres de colonnes (S.cf).
    const selection = l => S.f && S.f.ecart ? (l.codes || []).length && (!S.f.ce || l.ce === S.f.ce) : filtre(l);
    function filtreColonnes(l) {
      const c = S.cf;
      if (c.q) {
        const q = c.q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
        const t = [l.cde, l.client, l.vin, l.modele, l.version, nomVendeur(l.id_vendeur)].join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
        if (!q.split(/\s+/).filter(Boolean).every(m => t.indexOf(m) >= 0)) return false;
      }
      if (c.client && (l.client || '').toLowerCase().indexOf(c.client.toLowerCase()) < 0) return false;
      if (c.ce && l.ce !== c.ce) return false;
      if (c.modele && (l.modele || '') !== c.modele) return false;
      if (c.etape && l.etape !== c.etape) return false;
      if (c.hub && (!l.hub ? 'sans' : l.hub < aujourdHui() ? 'passe' : 'avenir') !== c.hub) return false;
      if (c.age && !(l.etape === 'stock' && l.age != null && String(tranche(l.age)) === c.age)) return false;
      if (c.site && String(l.id_site) !== c.site) return false;
      if (c.vendeur && String(l.id_vendeur) !== c.vendeur) return false;
      if (c.dms && (l.dms || 'absent') !== c.dms) return false;
      if (c.ecart === 'aucun' && (l.codes || []).length) return false;
      if (c.ecart && c.ecart !== 'aucun' && !(l.codes || []).includes(c.ecart)) return false;
      return true;
    }
    function pagination(total, nbPages) {
      if (!total) return '';
      const p = S.pg, d = p * S.taille + 1, f = Math.min(total, (p + 1) * S.taille);
      const nums = [];
      for (let i = 0; i < nbPages; i++) if (i === 0 || i === nbPages - 1 || Math.abs(i - p) <= 2) nums.push(i); else if (nums[nums.length - 1] !== -1) nums.push(-1);
      const b = (i, lib, dis, on) => '<button type="button" class="st-pg' + (on ? ' on' : '') + '"' + (dis ? ' disabled' : ' data-st-pg="' + i + '"') + '>' + lib + '</button>';
      return '<div class="st-pag"><span class="st-pag-i">' + nf(d) + '–' + nf(f) + ' sur ' + nf(total) + '</span>'
        + (nbPages > 1 ? '<div class="st-pag-b">' + b(p - 1, '‹', p === 0) + nums.map(i => i < 0 ? '<span class="st-pag-e">…</span>' : b(i, i + 1, false, i === p)).join('') + b(p + 1, '›', p >= nbPages - 1) + '</div>' : '')
        + '<label class="st-pag-t">Lignes par page <select data-st-taille>' + [25, 50, 100, 200].map(n => '<option' + (S.taille === n ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label></div>';
    }

    function rendre() {
      if (!host) return;
      injecterCss();
      if (enCours && !data) { host.innerHTML = '<div class="st-root"><div class="st-vide">Lecture du stock constructeur…</div></div>'; return; }
      if (err && !data) { host.innerHTML = '<div class="st-root"><div class="st-vide">Le stock constructeur n’a pas pu être lu : ' + e(err) + '<br><button type="button" class="st-btn" data-st-relire>Réessayer</button></div></div>'; lier(); return; }
      if (!data) { host.innerHTML = '<div class="st-root"></div>'; return; }
      const L = base();
      const conc = (data.concessions || []).filter(c => (!S.marque || c.marque === S.marque));
      let h = '<div class="st-root">';

      // ---- Filtres
      h += '<div class="st-bar"><span class="st-lbl">Marque</span><div class="st-seg">'
        + [['', 'Toutes'], ['TOYOTA', 'Toyota'], ['LEXUS', 'Lexus']].map(([v, l]) => '<button type="button" class="' + (S.marque === v ? 'on' : '') + '" data-st-marque="' + v + '">' + l + '</button>').join('') + '</div>'
        + '<span class="st-lbl">Concession</span><select class="st-sel" data-st-ce><option value="">Toutes</option>'
        + conc.map(c => '<option value="' + e(c.code_ce) + '"' + (S.ce === c.code_ce ? ' selected' : '') + '>' + e(c.libelle) + ' (' + e(c.code_ce) + ')</option>').join('') + '</select>'
        + '<span class="st-lbl">Destination</span><div class="st-seg">'
        + [['', 'Toutes'], ['client', 'Commandes client'], ['libre', 'Libres à la vente']].map(([v, l]) => '<button type="button" class="' + (S.dest === v ? 'on' : '') + '" data-st-dest="' + v + '">' + l + '</button>').join('') + '</div>'
        + '<span class="st-maj">Portail Toyota relu le ' + e(hFr(data.maj_toyota)) + (data.maj_lexus ? ' · Lexus le ' + e(hFr(data.maj_lexus)) : '') + '</span></div>';

      // ---- Tuiles
      const n = k => L.filter(l => l.etape === k).length;
      const stock = L.filter(l => l.etape === 'stock');
      const stockLibre = stock.filter(l => l.dest === 'libre');
      const vieux = stock.filter(l => l.age != null && l.age > 90);
      const ages = stock.filter(l => l.age != null).map(l => l.age);
      const ageMoy = ages.length ? Math.round(ages.reduce((a, b) => a + b, 0) / ages.length) : null;
      const bloq = L.filter(l => l.bloque);
      const ecarts = L.filter(l => (l.codes || []).length);
      const tuile = (t, v, s, f, flib, cls) => '<div class="st-tile' + (cls ? ' ' + cls : '') + '"><span class="st-tile-t">' + t + '</span><span class="st-tile-v">' + (f ? lien(v, f, flib, 'gros') : nf(v)) + '</span><span class="st-tile-s">' + s + '</span></div>';
      h += '<div class="st-tiles">'
        + tuile('Commandes', L.length, nf(L.filter(l => l.dest === 'libre').length) + ' libres à la vente', null)
        + ETAPES.map(x => tuile(x[1], n(x[0]), x[2], { etape: x[0] }, x[1])).join('')
        + tuile('Stock facturé libre', stockLibre.length, ageMoy == null ? 'sans client affecté' : 'âge moyen du stock : ' + ageMoy + ' j', { etape: 'stock', dest: 'libre' }, 'Stock facturé libre à la vente', stockLibre.length ? 'warn' : '')
        + tuile('Facturé depuis + de 90 j', vieux.length, 'frais de portage', { vieux: 90 }, 'Stock facturé depuis plus de 90 jours', vieux.length ? 'crit' : 'ok')
        + tuile('Bloquées', bloq.length, 'chez le constructeur', { bloque: true }, 'Commandes bloquées', bloq.length ? 'warn' : 'ok')
        + '</div>';

      // ---- 1. Photo par concession
      const parCe = {};
      L.forEach(l => { (parCe[l.ce] = parCe[l.ce] || []).push(l); });
      const lignesCe = conc.filter(c => parCe[c.code_ce]).map(c => ({ c, l: parCe[c.code_ce] }));
      h += '<section class="st-card"><header><h3>Photo par concession</h3><p>Commandes en cours chez le constructeur, par étape. Les commandes « libres » n’ont pas de client affecté.</p></header>'
        + '<div class="st-tw"><table class="st-t"><thead><tr><th>Concession</th>' + ETAPES.map(x => '<th class="n">' + x[1] + '</th>').join('')
        + '<th class="n">dont stock libre</th><th class="n">Total</th><th class="n">Âge moyen stock</th><th class="n">+ de 90 j</th><th class="n">Bloquées</th><th class="n">Écarts</th></tr></thead><tbody>';
      const tot = { stock_libre: 0, total: 0, vieux: 0, bloq: 0, ecarts: 0 }; ETAPES.forEach(x => tot[x[0]] = 0);
      lignesCe.forEach(({ c, l }) => {
        const st = l.filter(x => x.etape === 'stock'), ag = st.filter(x => x.age != null).map(x => x.age);
        const v = { stock_libre: st.filter(x => x.dest === 'libre').length, total: l.length, vieux: st.filter(x => x.age > 90).length, bloq: l.filter(x => x.bloque).length, ecarts: l.filter(x => (x.codes || []).length).length };
        ETAPES.forEach(x => { v[x[0]] = l.filter(y => y.etape === x[0]).length; tot[x[0]] += v[x[0]]; });
        Object.keys(tot).forEach(k => { if (!ETAPES.find(x => x[0] === k)) tot[k] += v[k]; });
        const lib = c.libelle;
        h += '<tr><th><span class="st-m ' + (c.marque === 'LEXUS' ? 'lx' : 'ty') + '">' + (c.marque === 'LEXUS' ? 'LX' : 'TY') + '</span>' + e(lib) + '</th>'
          + ETAPES.map(x => '<td class="n">' + lien(v[x[0]], { ce: c.code_ce, etape: x[0] }, lib + ' · ' + x[1]) + '</td>').join('')
          + '<td class="n">' + lien(v.stock_libre, { ce: c.code_ce, etape: 'stock', dest: 'libre' }, lib + ' · stock libre', v.stock_libre ? 'warn' : '') + '</td>'
          + '<td class="n b">' + lien(v.total, { ce: c.code_ce }, lib) + '</td>'
          + '<td class="n">' + (ag.length ? Math.round(ag.reduce((a, b) => a + b, 0) / ag.length) + ' j' : '–') + '</td>'
          + '<td class="n">' + lien(v.vieux, { ce: c.code_ce, vieux: 90 }, lib + ' · facturé depuis + de 90 j', v.vieux ? 'crit' : '') + '</td>'
          + '<td class="n">' + lien(v.bloq, { ce: c.code_ce, bloque: true }, lib + ' · bloquées') + '</td>'
          + '<td class="n">' + lien(v.ecarts, { ce: c.code_ce, code: null, ecart: true }, lib + ' · écarts') + '</td></tr>';
      });
      h += '</tbody><tfoot><tr><th>Total</th>' + ETAPES.map(x => '<td class="n">' + nf(tot[x[0]]) + '</td>').join('')
        + '<td class="n">' + nf(tot.stock_libre) + '</td><td class="n b">' + nf(tot.total) + '</td><td class="n">' + (ageMoy == null ? '–' : ageMoy + ' j') + '</td><td class="n">' + nf(tot.vieux) + '</td><td class="n">' + nf(tot.bloq) + '</td><td class="n">' + nf(tot.ecarts) + '</td></tr></tfoot></table></div></section>';

      h += '<div class="st-grid">';
      // ---- 2. Vieillissement
      const parT = AGES.map(() => ({ client: 0, libre: 0 }));
      stock.forEach(l => { if (l.age == null) return; const i = tranche(l.age); if (i >= 0) parT[i][l.dest === 'libre' ? 'libre' : 'client']++; });
      const maxT = Math.max(1, ...parT.map(x => x.client + x.libre));
      h += '<section class="st-card"><header><h3>Vieillissement du stock facturé</h3><p>Jours depuis la facture du constructeur (Toyota : portail ; Lexus : facture fournisseur dans DBS).</p></header><div class="st-barres">'
        + AGES.map((a, i) => { const x = parT[i], t = x.client + x.libre; return '<div class="st-br"><span class="st-br-l">' + a[2] + '</span><div class="st-br-b"><i class="c" style="width:' + (100 * x.client / maxT) + '%"></i><i class="l" style="width:' + (100 * x.libre / maxT) + '%"></i></div><span class="st-br-v">' + lien(t, { tranche: i }, 'Stock facturé ' + a[2]) + (x.libre ? '<small> dont ' + x.libre + ' libres</small>' : '') + '</span></div>'; }).join('')
        + '</div><div class="st-leg"><span><i style="background:#2a5ea9"></i>Avec client</span><span><i style="background:#fac055"></i>Libre à la vente</span>'
        + (stock.filter(l => l.age == null).length ? '<span>' + stock.filter(l => l.age == null).length + ' sans date de facture</span>' : '') + '</div></section>';

      // ---- 3. Arrivages au hub
      const auj = aujourdHui();
      const arr = {};
      L.filter(l => (l.etape === 'route' || l.etape === 'hub') && l.hub && l.hub >= auj).forEach(l => { const s = semaine(l.hub); (arr[s] = arr[s] || []).push(l); });
      const sems = Object.keys(arr).sort().slice(0, 8);
      const maxS = Math.max(1, ...sems.map(s => arr[s].length));
      h += '<section class="st-card"><header><h3>Arrivages au hub</h3><p>Date d’arrivée au hub annoncée par Toyota, sur les 8 prochaines semaines' + (S.marque === 'LEXUS' ? ' (le portail Lexus ne donne pas cette date)' : ' (Toyota seulement : le portail Lexus ne la donne pas)') + '.</p></header>'
        + (sems.length ? '<div class="st-barres">' + sems.map(s => { const l = arr[s], lb = l.filter(x => x.dest === 'libre').length; const d = new Date(s + 'T12:00:00'); const lib = 'Sem. du ' + d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
          const mods = {}; l.forEach(x => mods[x.modele || '?'] = (mods[x.modele || '?'] || 0) + 1);
          const top = Object.entries(mods).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([m, c]) => e(m) + ' ' + c).join(' · ');
          return '<div class="st-br"><span class="st-br-l">' + lib + '</span><div class="st-br-b"><i class="c" style="width:' + (100 * (l.length - lb) / maxS) + '%"></i><i class="l" style="width:' + (100 * lb / maxS) + '%"></i></div><span class="st-br-v">' + lien(l.length, { semaine: s }, 'Arrivages ' + lib) + '<small> ' + top + '</small></span></div>'; }).join('') + '</div>'
          + '<div class="st-leg"><span><i style="background:#2a5ea9"></i>Avec client</span><span><i style="background:#fac055"></i>Libre à la vente</span></div>'
          : '<div class="st-vide">Aucun arrivage daté sur la sélection.</div>')
        + '</section>';
      h += '</div><div class="st-grid">';

      // ---- 4. Écarts DMS / BACS
      h += '<section class="st-card"><header><h3>Écarts avec DBS et BACS</h3><p>Commandes constructeur rapprochées du DMS (n° de commande fournisseur) et de BACS (n° de commande constructeur).</p></header><div class="st-codes">'
        + Object.entries(CODES).map(([k, [t, d]]) => { const c = L.filter(l => (l.codes || []).includes(k)).length; return '<div class="st-code"><div><b>' + t + '</b><small>' + d + '</small></div><span>' + lien(c, { code: k }, t, c ? 'warn' : '') + '</span></div>'; }).join('')
        + '<div class="st-code"><div><b>Bloquées chez le constructeur</b><small>' + (() => { const r = {}; bloq.forEach(l => { const k = l.raison || 'sans motif'; r[k] = (r[k] || 0) + 1; }); return Object.entries(r).sort((a, b) => b[1] - a[1]).map(([k, v]) => e(k) + ' : ' + v).join(' · ') || 'aucune'; })() + '</small></div><span>' + lien(bloq.length, { bloque: true }, 'Commandes bloquées', bloq.length ? 'warn' : '') + '</span></div>'
        + '</div></section>';

      // ---- 5. Flottes et grands comptes
      const cl = {};
      L.forEach(l => { if (!l.client) return; (cl[l.client] = cl[l.client] || []).push(l); });
      const top = Object.entries(cl).filter(([, l]) => l.length >= 5).sort((a, b) => b[1].length - a[1].length).slice(0, 12);
      const poids = top.reduce((a, [, l]) => a + l.length, 0);
      h += '<section class="st-card"><header><h3>Flottes et grands comptes</h3><p>Clients du portail avec au moins 5 commandes en cours : ' + nf(poids) + ' commandes, ' + (L.length ? Math.round(100 * poids / L.length) : 0) + ' % du portefeuille.</p></header>'
        + (top.length ? '<table class="st-t compact"><thead><tr><th>Client</th>' + ETAPES.map(x => '<th class="n">' + x[1] + '</th>').join('') + '<th class="n">Total</th></tr></thead><tbody>'
          + top.map(([c, l]) => '<tr><th>' + e(c) + '</th>' + ETAPES.map(x => '<td class="n">' + lien(l.filter(y => y.etape === x[0]).length, { client: c, etape: x[0] }, c + ' · ' + x[1]) + '</td>').join('') + '<td class="n b">' + lien(l.length, { client: c }, c) + '</td></tr>').join('')
          + '</tbody></table>' : '<div class="st-vide">Aucun client avec 5 commandes ou plus.</div>')
        + '</section></div>';

      // ---- 6. Mouvements
      const debut = data.debut_suivi ? String(data.debut_suivi).slice(0, 10) : null;
      const tous = ((data && data.lignes) || []).filter(l => (!S.marque || l.marque === S.marque) && (!S.ce || l.ce === S.ce) && (!S.dest || l.dest === S.dest));
      const il7 = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
      const entrees = tous.filter(l => l.entre && debut && l.entre > debut && l.entre >= il7);
      const sorties = tous.filter(l => l.sorti && l.sorti >= il7);
      h += '<section class="st-card"><header><h3>Mouvements des 7 derniers jours</h3><p>' + (debut ? 'Suivi depuis le ' + dFr(debut) + '. ' : '') + 'Entrée : nouvelle commande au portefeuille Toyota. Sortie : commande disparue du portail (livrée, annulée ou transférée).</p></header>'
        + '<div class="st-mvt"><div><span class="st-tile-t">Entrées</span><b>' + nf(entrees.length) + '</b></div><div><span class="st-tile-t">Sorties</span><b>' + nf(sorties.length) + '</b></div></div>'
        + (debut && debut >= il7 ? '<p class="st-note">Le suivi a commencé le ' + dFr(debut) + ' : les mouvements se lisent à partir du lendemain.</p>' : '')
        + '</section>';

      // ---- Liste détaillée : recherche, filtres par colonne, tri, pagination
      const F0 = L.filter(selection);
      const F = F0.filter(filtreColonnes);
      const cle = {
        age: l => l.age == null ? -1 : l.age, cde: l => l.cde, conc: l => l.conc || '', client: l => (l.client || '').toLowerCase(),
        modele: l => (l.modele || '') + (l.version || ''), etape: l => ETAPES.findIndex(x => x[0] === l.etape), hub: l => l.hub || '',
        site: l => nomSite(l.id_site), vendeur: l => nomVendeur(l.id_vendeur), dms: l => l.dms || '', ecarts: l => (l.codes || []).length
      }[S.tri] || (l => l.age);
      F.sort((a, b) => { const x = cle(a), y = cle(b); return (x < y ? -1 : x > y ? 1 : 0) * S.sens; });
      const nbPages = Math.max(1, Math.ceil(F.length / S.taille));
      if (S.pg >= nbPages) S.pg = nbPages - 1;
      const debutP = S.pg * S.taille, page = F.slice(debutP, debutP + S.taille);
      const th = (k, l) => '<th class="tri' + (S.tri === k ? ' on' : '') + '" data-st-tri="' + k + '">' + l + (S.tri === k ? (S.sens > 0 ? ' ▲' : ' ▼') : '') + '</th>';
      // Listes de choix : valeurs présentes dans la sélection, avec leur nombre.
      const choix = (cleF, val, lib, tri) => {
        const m = new Map();
        F0.forEach(l => { const v = val(l); if (v == null || v === '') return; const k = String(v); m.set(k, { n: ((m.get(k) || {}).n || 0) + 1, lib: lib ? lib(l) : k }); });
        let o = [...m.entries()];
        o.sort(tri || ((x, y) => x[1].lib.localeCompare(y[1].lib, 'fr')));
        const cur = S.cf[cleF] || '';
        return '<select class="st-cf' + (cur ? ' on' : '') + '" data-st-cf="' + cleF + '"><option value="">Tous</option>'
          + o.map(([k, x]) => '<option value="' + e(k) + '"' + (cur === k ? ' selected' : '') + '>' + e(x.lib) + ' (' + x.n + ')</option>').join('') + '</select>';
      };
      const saisie = (cleF, ph) => '<input type="search" class="st-cf' + (S.cf[cleF] ? ' on' : '') + '" data-st-cft="' + cleF + '" placeholder="' + ph + '" value="' + e(S.cf[cleF] || '') + '">';
      const ordreEtape = (x, y) => ETAPES.findIndex(z => z[0] === x[0]) - ETAPES.findIndex(z => z[0] === y[0]);
      const nbFiltres = Object.values(S.cf).filter(Boolean).length;
      h += '<section class="st-card"><header class="st-lh"><div><h3>' + (S.f ? e(S.flib || 'Sélection') : 'Toutes les commandes') + ' <small>' + nf(F.length) + (F.length !== F0.length ? ' sur ' + nf(F0.length) : '') + '</small></h3>'
        + (S.f ? '<button type="button" class="st-raz" data-st-raz>× Toutes les commandes</button>' : '<p>Cliquez un nombre ci-dessus, ou filtrez les colonnes.</p>') + '</div>'
        + '<div class="st-lh-d"><input type="search" class="st-q" data-st-cft="q" placeholder="Rechercher : n° de commande, client, VIN…" value="' + e(S.cf.q || '') + '">'
        + (nbFiltres ? '<button type="button" class="st-raz" data-st-razcf>× Effacer les filtres (' + nbFiltres + ')</button>' : '')
        + '<button type="button" class="st-btn" data-st-xls title="Les commandes de cette liste (filtres compris), avec leurs rapprochements DBS et BACS">⇩ Excel · commandes</button></div></header>'
        + '<div class="st-tw"><table class="st-t"><thead><tr>' + th('cde', 'Commande') + th('conc', 'Concession') + th('client', 'Client constructeur') + th('modele', 'Véhicule') + th('etape', 'Étape') + th('hub', 'Hub') + th('age', 'Âge stock')
        + th('site', 'Site') + th('vendeur', 'Vendeur BACS') + th('dms', 'DBS') + th('ecarts', 'Écarts') + '</tr>'
        + '<tr class="st-fl"><th></th>'
        + '<th>' + choix('ce', l => l.ce, l => l.conc) + '</th>'
        + '<th>' + saisie('client', 'Client…') + '</th>'
        + '<th>' + choix('modele', l => l.modele) + '</th>'
        + '<th>' + choix('etape', l => l.etape, l => LIB_ETAPE[l.etape] || l.etape, ordreEtape) + '</th>'
        + '<th>' + choix('hub', l => !l.hub ? 'sans' : l.hub < aujourdHui() ? 'passe' : 'avenir', l => !l.hub ? 'Sans date' : l.hub < aujourdHui() ? 'Date passée' : 'À venir') + '</th>'
        + '<th>' + choix('age', l => l.etape === 'stock' && l.age != null ? String(tranche(l.age)) : null, l => AGES[tranche(l.age)][2], (x, y) => Number(x[0]) - Number(y[0])) + '</th>'
        + '<th>' + choix('site', l => l.id_site, l => nomSite(l.id_site) || ('site ' + l.id_site)) + '</th>'
        + '<th>' + choix('vendeur', l => l.id_vendeur, l => nomVendeur(l.id_vendeur) || ('vendeur ' + l.id_vendeur)) + '</th>'
        + '<th>' + choix('dms', l => l.dms || 'absent', l => l.dms || 'Inconnue de DBS') + '</th>'
        + '<th><select class="st-cf' + (S.cf.ecart ? ' on' : '') + '" data-st-cf="ecart"><option value="">Tous</option><option value="aucun"' + (S.cf.ecart === 'aucun' ? ' selected' : '') + '>Sans écart</option>'
        + Object.entries(CODES).map(([k, [t]]) => { const c = F0.filter(l => (l.codes || []).includes(k)).length; return c ? '<option value="' + k + '"' + (S.cf.ecart === k ? ' selected' : '') + '>' + e(t) + ' (' + c + ')</option>' : ''; }).join('')
        + '</select></th></tr></thead><tbody>'
        + (page.length ? page.map(l => '<tr><td><b>' + e(l.cde) + '</b>' + (l.bloque ? ' <span class="st-pill r" title="' + e(l.raison || '') + '">bloquée</span>' : '') + '</td>'
          + '<td>' + e(l.conc) + '</td><td>' + e(l.client || '') + (l.dest === 'libre' ? ' <span class="st-pill o">libre</span>' : '') + '</td>'
          + '<td>' + e([l.modele, l.version, l.moto].filter(Boolean).join(' · ')) + (l.coul ? '<small> ' + e(l.coul) + '</small>' : '') + '</td>'
          + '<td>' + e(l.marque === 'LEXUS' && l.cat ? l.cat : LIB_ETAPE[l.etape] || l.etape) + '</td><td>' + dFr(l.hub) + '</td>'
          + '<td class="n">' + (l.age == null ? '' : l.age + ' j') + '</td><td>' + e(nomSite(l.id_site)) + '</td><td>' + e(nomVendeur(l.id_vendeur)) + '</td>'
          + '<td>' + e(l.dms || '') + '</td><td>' + (l.codes || []).map(c => '<span class="st-pill" title="' + e((CODES[c] || [])[1] || '') + '">' + e((CODES[c] || [c])[0]) + '</span>').join(' ') + '</td></tr>').join('')
          : '<tr><td colspan="11" class="st-vide">Aucune commande ne correspond à ces filtres.</td></tr>')
        + '</tbody></table></div>'
        + pagination(F.length, nbPages)
        + '</section></div>';
      host.innerHTML = h;
      lier();
    }

    function lignesExport() {
      const L = base().filter(selection).filter(filtreColonnes);
      return L.map(l => ({
        'N° commande': l.cde, 'Marque': l.marque, 'Code concession': l.ce, 'Concession': l.conc,
        'Client constructeur': l.client || '', 'Destination': l.dest === 'libre' ? 'Libre à la vente' : 'Client',
        'Modèle': l.modele || '', 'Version': l.version || '', 'Motorisation': l.moto || '', 'Carrosserie': l.carr || '', 'Couleur': l.coul || '',
        'Étape': LIB_ETAPE[l.etape] || l.etape, 'Catégorie Lexus': l.cat || '',
        'Date hub': l.hub || '', 'Date facture constructeur': l.fact || '', 'Âge stock (j)': l.age == null ? '' : l.age,
        'Bloquée': l.bloque ? 'oui' : '', 'Motif blocage': l.raison || '',
        'Site': nomSite(l.id_site), 'Vendeur BACS': nomVendeur(l.id_vendeur), 'Statut BACS': l.bacs || '', 'Livraison promise': l.promise || '',
        'Statut DBS': l.dms || '', 'VIN': l.vin || '',
        'Écarts': (l.codes || []).map(c => (CODES[c] || [c])[0]).join(' ; '),
        'Entrée au suivi': l.entre || ''
      }));
    }

    function lier() {
      host.querySelectorAll('[data-st-relire]').forEach(b => b.addEventListener('click', charger));
      host.querySelectorAll('[data-st-marque]').forEach(b => b.addEventListener('click', () => { S.marque = b.getAttribute('data-st-marque'); if (S.ce && !(data.concessions || []).find(c => c.code_ce === S.ce && (!S.marque || c.marque === S.marque))) S.ce = ''; S.pg = 0; rendre(); }));
      host.querySelectorAll('[data-st-dest]').forEach(b => b.addEventListener('click', () => { S.dest = b.getAttribute('data-st-dest'); S.pg = 0; rendre(); }));
      const sc = host.querySelector('[data-st-ce]'); if (sc) sc.addEventListener('change', () => { S.ce = sc.value; S.pg = 0; rendre(); });
      host.querySelectorAll('[data-st-f]').forEach(b => b.addEventListener('click', () => {
        try { S.f = JSON.parse(b.getAttribute('data-st-f')); } catch (x) { S.f = null; }
        S.flib = b.getAttribute('data-st-flib') || ''; S.pg = 0; rendre();
        const lst = host.querySelector('.st-lh'); if (lst && lst.scrollIntoView) lst.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }));
      const rz = host.querySelector('[data-st-raz]'); if (rz) rz.addEventListener('click', () => { S.f = null; S.flib = ''; S.pg = 0; rendre(); });
      host.querySelectorAll('[data-st-tri]').forEach(t => t.addEventListener('click', () => { const k = t.getAttribute('data-st-tri'); if (S.tri === k) S.sens = -S.sens; else { S.tri = k; S.sens = k === 'age' ? -1 : 1; } rendre(); }));
      host.querySelectorAll('[data-st-pg]').forEach(b => b.addEventListener('click', () => {
        S.pg = Number(b.getAttribute('data-st-pg')) || 0; rendre();
        const lst = host.querySelector('.st-lh'); if (lst && lst.scrollIntoView) lst.scrollIntoView({ block: 'start' });
      }));
      const tl = host.querySelector('[data-st-taille]'); if (tl) tl.addEventListener('change', () => { S.taille = Number(tl.value) || 50; S.pg = 0; rendre(); });
      host.querySelectorAll('[data-st-cf]').forEach(sl => sl.addEventListener('change', () => { S.cf[sl.getAttribute('data-st-cf')] = sl.value; S.pg = 0; rendre(); }));
      host.querySelectorAll('[data-st-cft]').forEach(inp => inp.addEventListener('input', () => {
        const k = inp.getAttribute('data-st-cft'); S.cf[k] = inp.value; S.pg = 0;
        clearTimeout(tSaisie);
        tSaisie = setTimeout(() => {
          rendre();
          const i2 = host.querySelector('[data-st-cft="' + k + '"]');
          if (i2) { i2.focus(); const n = i2.value.length; try { i2.setSelectionRange(n, n); } catch (x) { } }
        }, 250);
      }));
      const rc = host.querySelector('[data-st-razcf]'); if (rc) rc.addEventListener('click', () => { S.cf = {}; S.pg = 0; rendre(); });
      const bx = host.querySelector('[data-st-xls]');
      if (bx) bx.addEventListener('click', async () => {
        const rows = lignesExport();
        if (!rows.length) return;
        const lib = bx.textContent; bx.disabled = true; bx.textContent = '⇩ Export…';
        const nom = 'stock_constructeur_' + (S.marque || 'toyota_lexus').toLowerCase() + '_' + (S.f ? String(S.flib || 'selection').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40) + '_' : '') + aujourdHui() + '.xlsx';
        try { await telechargerXlsx(rows, nom, 'Stock constructeur'); }
        catch (x) { console.error('[perf] export stock constructeur', x); }
        finally { bx.disabled = false; bx.textContent = lib; }
      });
    }

    function injecterCss() {
      if (doc.getElementById('st-css')) return;
      const st = doc.createElement('style'); st.id = 'st-css';
      st.textContent = `
.st-root{font-size:13px;color:#1c2b45;line-height:1.45}
.st-root *{box-sizing:border-box}
.st-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;background:#fff;border:1px solid #e3e9f3;border-radius:12px;padding:10px 14px;margin-bottom:14px}
.st-lbl{font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8b99b0}
.st-seg{display:inline-flex;border:1px solid #acc5e4;border-radius:8px;overflow:hidden}
.st-seg button{border:0;background:#fff;padding:6px 11px;font:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer}
.st-seg button+button{border-left:1px solid #acc5e4}
.st-seg button.on{background:#2a5ea9;color:#fff}
.st-sel{border:1px solid #acc5e4;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;color:#1F4A85;background:#fff;max-width:260px}
.st-maj{margin-left:auto;font-size:11.5px;color:#8b99b0;font-weight:600}
.st-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:14px}
.st-tile{background:#f5f8fc;border-radius:8px;padding:12px 14px;display:grid;gap:3px}
.st-tile-t{font-size:10.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#7a9cc4}
.st-tile-v{font-size:26px;font-weight:800;color:#2a5ea9;line-height:1.1;font-variant-numeric:tabular-nums}
.st-tile.ok .st-tile-v,.st-tile.ok .st-n{color:#00997f}.st-tile.warn .st-tile-v,.st-tile.warn .st-n{color:#c7820a}.st-tile.crit .st-tile-v,.st-tile.crit .st-n{color:#c0524f}
.st-tile-s{font-size:11.5px;color:#4a6a8a;font-weight:600}
.st-card{background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:16px 18px;margin-bottom:14px;min-width:0}
.st-card header{margin-bottom:12px}
.st-card h3{margin:0;font-size:14.5px;font-weight:800;color:#1F4A85}
.st-card h3 small{font-size:12px;color:#7a9cc4;font-weight:700;margin-left:6px}
.st-card header p{margin:2px 0 0;font-size:12px;color:#7a98c5;font-weight:600}
.st-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.st-grid>.st-card{margin-bottom:14px}
@media (max-width:980px){.st-grid{grid-template-columns:minmax(0,1fr)}}
.st-tw{overflow-x:auto}
.st-t{width:100%;border-collapse:collapse;font-size:12.5px}
.st-t th,.st-t td{padding:7px 9px;border-bottom:1px solid #eef2f8;text-align:left;vertical-align:middle;white-space:nowrap}
.st-t thead th{font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#7a9cc4;background:#f7f9fc;position:sticky;top:0}
.st-t tbody th{font-weight:700;color:#1F4A85}
.st-t tfoot th,.st-t tfoot td{font-weight:800;color:#1F4A85;background:#f5f8fc;border-bottom:0}
.st-t .n{text-align:right;font-variant-numeric:tabular-nums}
.st-t .b{font-weight:800}
.st-t td small{color:#8b99b0;font-weight:600}
.st-t.compact th,.st-t.compact td{padding:5px 8px}
.st-t th.tri{cursor:pointer;user-select:none}.st-t th.tri.on{color:#2a5ea9}
.st-n{border:0;background:none;padding:0;font:inherit;font-weight:800;color:#2a5ea9;cursor:pointer;text-decoration:underline dotted #acc5e4;text-underline-offset:3px}
.st-n:hover{color:#1F4A85;text-decoration-color:#2a5ea9}
.st-n.gros{font-size:inherit;text-decoration:none}
.st-n.warn{color:#c7820a}.st-n.crit{color:#c0524f}
.st-0{color:#c4cfdd}
.st-m{display:inline-block;font-size:9px;font-weight:800;border-radius:4px;padding:1px 4px;margin-right:7px;vertical-align:1px}
.st-m.ty{background:#e8f6f2;color:#0a3d33}.st-m.lx{background:#eef1f7;color:#1F4A85}
.st-barres{display:grid;gap:9px}
.st-br{display:grid;grid-template-columns:96px minmax(0,1fr) auto;gap:10px;align-items:center}
.st-br-l{font-size:12px;font-weight:700;color:#4a6a8a}
.st-br-b{display:flex;height:16px;background:#f4f7fb;border-radius:6px;overflow:hidden}
.st-br-b i.c{background:#2a5ea9}.st-br-b i.l{background:#fac055}
.st-br-v{font-size:12.5px;min-width:70px}.st-br-v small{color:#8b99b0;font-weight:600}
.st-leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:11.5px;color:#4a6a8a;font-weight:600}
.st-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.st-codes{display:grid;gap:8px}
.st-code{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:9px 12px;background:#f7f9fc;border-radius:10px}
.st-code b{display:block;color:#1F4A85;font-size:12.5px}.st-code small{display:block;color:#7a98c5;font-weight:600;font-size:11.5px}
.st-code>span{font-size:17px}
.st-mvt{display:flex;gap:28px}.st-mvt b{display:block;font-size:24px;color:#2a5ea9}
.st-note{margin:10px 0 0;font-size:11.5px;color:#7a98c5;font-weight:600}
.st-lh{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.st-lh p{margin:2px 0 0;font-size:12px;color:#7a98c5;font-weight:600}
.st-raz{border:0;background:#eef4fc;color:#2a5ea9;font:inherit;font-size:11.5px;font-weight:700;border-radius:6px;padding:3px 9px;margin-top:4px;cursor:pointer}
.st-btn{border:1px solid #1F4A85;background:#1F4A85;color:#fff;font:inherit;font-size:12px;font-weight:700;border-radius:8px;padding:7px 12px;cursor:pointer;white-space:nowrap}
.st-btn:disabled{opacity:.6;cursor:wait}
.st-btn2{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;font:inherit;font-size:12px;font-weight:700;border-radius:8px;padding:7px 12px;cursor:pointer}
.st-lh-d{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end}
.st-q{border:1px solid #acc5e4;border-radius:8px;padding:7px 10px;font:inherit;font-size:12.5px;color:#1F4A85;width:280px;max-width:100%;background:#fff}
.st-q:focus,.st-cf:focus{outline:2px solid #acc5e4;outline-offset:0}
.st-t tr.st-fl th{background:#fff;padding:5px 6px;position:sticky;top:31px;text-transform:none;letter-spacing:0}
.st-cf{width:100%;min-width:90px;border:1px solid #dbe5f2;border-radius:6px;padding:4px 6px;font:inherit;font-size:11.5px;font-weight:600;color:#4a6a8a;background:#fff}
.st-cf.on{border-color:#2a5ea9;color:#1F4A85;background:#eef4fc}
.st-pag{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between;padding-top:12px}
.st-pag-i{font-size:12px;color:#4a6a8a;font-weight:700}
.st-pag-b{display:flex;gap:4px;align-items:center}
.st-pg{min-width:30px;height:30px;border:1px solid #dbe5f2;background:#fff;color:#2a5ea9;font:inherit;font-size:12px;font-weight:700;border-radius:7px;cursor:pointer;padding:0 8px}
.st-pg.on{background:#2a5ea9;border-color:#2a5ea9;color:#fff}
.st-pg:disabled{color:#c4cfdd;cursor:default}
.st-pag-e{color:#8b99b0;padding:0 2px}
.st-pag-t{font-size:12px;color:#4a6a8a;font-weight:600;display:flex;gap:6px;align-items:center}
.st-pag-t select{border:1px solid #acc5e4;border-radius:6px;padding:3px 6px;font:inherit;font-size:12px;color:#1F4A85;background:#fff}
.st-pill{display:inline-block;font-size:10.5px;font-weight:700;border-radius:999px;padding:1px 8px;background:#eef4fc;color:#2a5ea9;margin:1px 0}
.st-pill.o{background:#fff3dc;color:#6b4500}.st-pill.r{background:#fbeaea;color:#a03b38}
.st-vide{padding:22px;text-align:center;color:#7a98c5;font-weight:600}
@media (max-width:700px){.st-maj{margin-left:0}.st-br{grid-template-columns:72px minmax(0,1fr) auto}}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }
    return { charger, rendre };
  }

  // ==========================================================================
  //  v80 (14/12/2026) — RAPPORT « PHOTOS VO » (Management › Reporting, univers VO)
  //  Source Planet VO (vo_photos_reporting) : stock VO en vente, photos de chaque
  //  véhicule (la photo générique du site d'annonces ne compte pas), date des
  //  premières photos, délai depuis l'entrée en stock. Seuils : 7 jours pour
  //  photographier, 10 photos pour une annonce complète.
  // ==========================================================================
  function montagePhotos(host) {
    const S = window.__OD_PERF_PHOTOS__ = window.__OD_PERF_PHOTOS__ || { marque: '', site: '', f: '', q: '', tri: 'jours', sens: -1, pg: 0, taille: 50 };
    let data = null, err = null, enCours = false, jeton = 0, tSaisie = null;
    const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const nf = n => Number(n || 0).toLocaleString('fr-FR');
    const dFr = d => d ? String(d).slice(8, 10) + '/' + String(d).slice(5, 7) + '/' + String(d).slice(0, 4) : '';
    const hFr = t => { if (!t) return ''; const d = new Date(t); return d.toLocaleDateString('fr-FR') + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };
    const pc = (a, b) => b ? Math.round(100 * a / b) : null;
    const med = arr => { const a = arr.filter(x => x != null).slice().sort((x, y) => x - y); if (!a.length) return null; const m = Math.floor(a.length / 2); return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
    const jr = v => v == null ? '–' : (Math.round(v * 10) / 10).toLocaleString('fr-FR') + ' j';
    const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    const libMois = m => MOIS[Number(m.slice(5, 7)) - 1] + ' ' + m.slice(0, 4);
    const SJ = () => (data && data.seuil_jours) || 7, SP = () => (data && data.seuil_photos) || 10;
    const ETATS = {
      retard: ['À photographier · en retard', 'r'], attente: ['À photographier', 'o'],
      incomplet: ['Photos incomplètes', 'o'], complet: ['Complet', 'v']
    };
    const etat = l => l.nb === 0 ? (l.jours > SJ() ? 'retard' : 'attente') : (l.nb < SP() ? 'incomplet' : 'complet');

    async function charger() {
      const t = ++jeton; enCours = true; err = null; rendre();
      try {
        const r = await sb.rpc('vo_photos_reporting');
        if (t !== jeton) return;
        if (r.error) throw r.error;
        data = r.data || { lignes: [], histo: [], sites: [] };
      } catch (x) { if (t !== jeton) return; err = (x && x.message) || String(x); }
      enCours = false; rendre();
    }
    const site = id => ((data && data.sites) || []).find(s => String(s.id_site) === String(id)) || null;
    const nomSite = id => { const s = site(id); return s ? s.site : ''; };
    const reseau = id => { const s = site(id); return s ? String(s.reseau || '').toUpperCase() : ''; };
    const garde = id => (!S.marque || reseau(id) === S.marque) && (!S.site || String(id) === String(S.site));
    const base = () => ((data && data.lignes) || []).filter(l => garde(l.id_site));

    function rendre() {
      if (!host) return;
      injecterCss();
      if (enCours && !data) { host.innerHTML = '<div class="ph-root"><div class="ph-vide">Lecture de Planet VO…</div></div>'; return; }
      if (err && !data) { host.innerHTML = '<div class="ph-root"><div class="ph-vide">Les photos VO n’ont pas pu être lues : ' + e(err) + '<br><button type="button" class="ph-btn" data-ph-relire>Réessayer</button></div></div>'; lier(); return; }
      if (!data) { host.innerHTML = '<div class="ph-root"></div>'; return; }
      const L = base();
      const sites = (data.sites || []).filter(s => !S.marque || String(s.reseau || '').toUpperCase() === S.marque);
      let h = '<div class="ph-root">';

      // ---- Filtres
      h += '<div class="ph-bar"><span class="ph-lbl">Marque</span><div class="ph-seg">'
        + [['', 'Toutes'], ['TOYOTA', 'Toyota'], ['LEXUS', 'Lexus']].map(([v, l]) => '<button type="button" class="' + (S.marque === v ? 'on' : '') + '" data-ph-marque="' + v + '">' + l + '</button>').join('') + '</div>'
        + '<span class="ph-lbl">Site</span><select class="ph-sel" data-ph-site><option value="">Tous</option>'
        + sites.map(s => '<option value="' + e(s.id_site) + '"' + (String(S.site) === String(s.id_site) ? ' selected' : '') + '>' + e(s.site) + '</option>').join('') + '</select>'
        + '<span class="ph-maj">Planet VO relu le ' + e(hFr(data.maj)) + ' · seuils : ' + SJ() + ' jours, ' + SP() + ' photos</span></div>';

      // ---- Chiffres clés
      const n = L.length, ph = L.filter(l => l.nb > 0).length;
      const ret = L.filter(l => etat(l) === 'retard').length, inc = L.filter(l => etat(l) === 'incomplet').length;
      const H = (data.histo || []).filter(x => garde(x.s));
      const moisC = new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0');
      const mois = [...new Set(H.map(x => x.m))].sort();
      const moisP = mois.filter(m => m < moisC).pop();
      const mC = med(H.filter(x => x.m === moisC).map(x => x.d)), mP = moisP ? med(H.filter(x => x.m === moisP).map(x => x.d)) : null;
      const tuile = (t, v, s, cls, f) => '<div class="ph-tile' + (cls ? ' ' + cls : '') + '"' + (f ? ' data-ph-f="' + f + '" role="button" tabindex="0"' : '') + '><span class="ph-tile-t">' + t + '</span><span class="ph-tile-v">' + v + '</span><span class="ph-tile-s">' + s + '</span></div>';
      h += '<div class="ph-tiles">'
        + tuile('Stock VO en vente', nf(n), 'en stock dans Planet VO, hors VO destinés aux marchands ; un véhicule transféré ne compte qu\'une fois (fiche avec canal de vente)', '', '')
        + tuile('Photographiés', (pc(ph, n) == null ? '–' : pc(ph, n) + ' %'), nf(ph) + ' véhicules avec au moins une photo', pc(ph, n) >= 90 ? 'ok' : 'warn', 'photo')
        + tuile('Sans photo depuis + de ' + SJ() + ' j', nf(ret), 'à photographier en priorité', ret ? 'crit' : 'ok', 'retard')
        + tuile('Moins de ' + SP() + ' photos', nf(inc), 'annonces à compléter', inc ? 'warn' : 'ok', 'incomplet')
        + tuile('Délai médian ce mois-ci', jr(mC), 'entre l’entrée en stock et les photos' + (mP != null ? ' · ' + jr(mP) + ' en ' + libMois(moisP) : ''), mC == null ? '' : mC <= SJ() ? 'ok' : 'warn', '')
        + '</div>';

      // ---- Par site
      const parS = {};
      L.forEach(l => { (parS[l.id_site] = parS[l.id_site] || []).push(l); });
      const hS = {}; H.filter(x => x.m >= (moisP || moisC)).forEach(x => { (hS[x.s] = hS[x.s] || []).push(x.d); });
      const lien = (v, f, s, cls) => v ? '<button type="button" class="ph-n' + (cls ? ' ' + cls : '') + '" data-ph-f="' + f + '" data-ph-s="' + e(s) + '">' + nf(v) + '</button>' : '<span class="ph-0">–</span>';
      h += '<section class="ph-card"><header><h3>Par site</h3><p>Stock VO en vente. Le délai médian porte sur les véhicules entrés depuis le début du mois précédent (vendus compris).</p></header>'
        + '<div class="ph-tw"><table class="ph-t"><thead><tr><th>Site</th><th class="n">Stock</th><th class="n">Photographiés</th><th class="n">Sans photo</th><th class="n">dont + de ' + SJ() + ' j</th><th class="n">Moins de ' + SP() + ' photos</th><th class="n">Délai médian</th></tr></thead><tbody>';
      const tot = { n: 0, ph: 0, sans: 0, ret: 0, inc: 0 };
      sites.filter(s => parS[s.id_site]).forEach(s => {
        const l = parS[s.id_site];
        const v = { n: l.length, ph: l.filter(x => x.nb > 0).length, sans: l.filter(x => x.nb === 0).length, ret: l.filter(x => etat(x) === 'retard').length, inc: l.filter(x => etat(x) === 'incomplet').length };
        Object.keys(tot).forEach(k => tot[k] += v[k]);
        const m = med(hS[s.id_site] || []);
        h += '<tr><th><span class="ph-m ' + (String(s.reseau).toUpperCase() === 'LEXUS' ? 'lx' : 'ty') + '">' + (String(s.reseau).toUpperCase() === 'LEXUS' ? 'LX' : 'TY') + '</span>' + e(s.site) + '</th>'
          + '<td class="n b">' + lien(v.n, 'tous', s.id_site) + '</td>'
          + '<td class="n">' + nf(v.ph) + ' <small>' + (pc(v.ph, v.n) == null ? '' : pc(v.ph, v.n) + ' %') + '</small></td>'
          + '<td class="n">' + lien(v.sans, 'sans', s.id_site) + '</td>'
          + '<td class="n">' + lien(v.ret, 'retard', s.id_site, v.ret ? 'crit' : '') + '</td>'
          + '<td class="n">' + lien(v.inc, 'incomplet', s.id_site, v.inc ? 'warn' : '') + '</td>'
          + '<td class="n"><span class="ph-pill ' + (m == null ? '' : m <= SJ() ? 'v' : 'o') + '">' + jr(m) + '</span></td></tr>';
      });
      h += '</tbody><tfoot><tr><th>Total</th><td class="n b">' + nf(tot.n) + '</td><td class="n">' + nf(tot.ph) + ' <small>' + (pc(tot.ph, tot.n) == null ? '' : pc(tot.ph, tot.n) + ' %') + '</small></td><td class="n">' + nf(tot.sans) + '</td><td class="n">' + nf(tot.ret) + '</td><td class="n">' + nf(tot.inc) + '</td>'
        + '<td class="n">' + jr(med(H.filter(x => x.m >= (moisP || moisC)).map(x => x.d))) + '</td></tr></tfoot></table></div></section>';

      // ---- Évolution mensuelle
      const maxE = Math.max(1, ...mois.map(m => H.filter(x => x.m === m).length));
      h += '<section class="ph-card"><header><h3>Évolution par mois d’entrée en stock</h3><p>Véhicules entrés chaque mois (vendus compris), part photographiée, délai médian et part photographiée dans les ' + SJ() + ' jours. Suivi depuis ' + libMois(String(data.histo_depuis || '2026-09-01').slice(0, 7)) + ' : avant, Planet VO ne donne pas tous les véhicules déjà vendus.</p></header>'
        + (mois.length ? '<div class="ph-tw"><table class="ph-t"><thead><tr><th>Mois</th><th>Entrées</th><th class="n">Photographiés</th><th class="n">Délai médian</th><th class="n">Dans les ' + SJ() + ' j</th><th class="n">Délai connu</th></tr></thead><tbody>'
          + mois.map(m => {
            const x = H.filter(y => y.m === m), p = x.filter(y => y.p).length, d = x.filter(y => y.d != null), dd = d.filter(y => y.d <= SJ()).length, md = med(d.map(y => y.d));
            return '<tr><th>' + libMois(m) + (m === moisC ? ' <small>en cours</small>' : '') + '</th>'
              + '<td><span class="ph-vol"><i style="width:' + Math.max(3, 100 * x.length / maxE) + '%"></i><i class="p" style="width:' + (100 * p / maxE) + '%"></i><b>' + nf(x.length) + '</b></span></td>'
              + '<td class="n">' + nf(p) + ' <small>' + (pc(p, x.length) == null ? '' : pc(p, x.length) + ' %') + '</small></td>'
              + '<td class="n"><span class="ph-pill ' + (md == null ? '' : md <= SJ() ? 'v' : 'o') + '">' + jr(md) + '</span></td>'
              + '<td class="n">' + (d.length ? pc(dd, d.length) + ' %' : '–') + '</td>'
              + '<td class="n"><small>' + nf(d.length) + ' sur ' + nf(p) + '</small></td></tr>';
          }).join('') + '</tbody></table></div>'
          + '<div class="ph-leg"><span><i style="background:#acc5e4"></i>Entrés en stock</span><span><i style="background:#2a5ea9"></i>dont photographiés</span><span>« Délai connu » : véhicules dont Planet VO date l’ajout des photos.</span></div>'
          : '<div class="ph-vide">Aucune entrée en stock sur la période.</div>')
        + '</section>';

      // ---- Liste
      const LIB_F = { tous: 'Tout le stock', sans: 'Sans photo', retard: 'Sans photo depuis + de ' + SJ() + ' jours', incomplet: 'Moins de ' + SP() + ' photos', photo: 'Photographiés' };
      const F = L.filter(l => {
        if (!S.f && etat(l) === 'complet') return false;
        if (S.f === 'sans' && l.nb !== 0) return false;
        if (S.f === 'retard' && etat(l) !== 'retard') return false;
        if (S.f === 'incomplet' && etat(l) !== 'incomplet') return false;
        if (S.f === 'photo' && !(l.nb > 0)) return false;
        if (S.q) {
          const q = S.q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
          const t = [l.immat, l.vin, l.modele, nomSite(l.id_site), l.etape].join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
          if (!q.split(/\s+/).filter(Boolean).every(m => t.indexOf(m) >= 0)) return false;
        }
        return true;
      });
      const cle = { jours: l => l.jours, nb: l => l.nb, site: l => nomSite(l.id_site), modele: l => l.modele || '', immat: l => l.immat || '', delai: l => l.delai == null ? -1 : l.delai, etat: l => ['retard', 'attente', 'incomplet', 'complet'].indexOf(etat(l)), etape: l => l.etape || '' }[S.tri] || (l => l.jours);
      F.sort((a, b) => { const x = cle(a), y = cle(b); return (x < y ? -1 : x > y ? 1 : 0) * S.sens; });
      const nbP = Math.max(1, Math.ceil(F.length / S.taille)); if (S.pg >= nbP) S.pg = nbP - 1;
      const page = F.slice(S.pg * S.taille, (S.pg + 1) * S.taille);
      const th = (k, l, n2) => '<th class="tri' + (n2 ? ' n' : '') + (S.tri === k ? ' on' : '') + '" data-ph-tri="' + k + '">' + l + (S.tri === k ? (S.sens > 0 ? ' ▲' : ' ▼') : '') + '</th>';
      h += '<section class="ph-card"><header class="ph-lh"><div><h3>' + e(S.f ? LIB_F[S.f] : 'Véhicules à traiter') + (S.site ? ' · ' + e(nomSite(S.site)) : '') + ' <small>' + nf(F.length) + '</small></h3>'
        + '<div class="ph-seg petit">' + [['', 'À traiter'], ['retard', 'En retard'], ['incomplet', 'Incomplets'], ['tous', 'Tout le stock']].map(([v, l]) => '<button type="button" class="' + ((S.f || '') === v ? 'on' : '') + '" data-ph-fl="' + v + '">' + l + '</button>').join('') + '</div></div>'
        + '<div class="ph-lh-d"><input type="search" class="ph-q" data-ph-q placeholder="Rechercher : immatriculation, VIN, modèle…" value="' + e(S.q) + '">'
        + '<button type="button" class="ph-btn" data-ph-xls title="Les véhicules de cette liste">⇩ Excel · véhicules</button></div></header>'
        + '<div class="ph-tw"><table class="ph-t"><thead><tr>' + th('immat', 'Immat.') + th('modele', 'Véhicule') + th('site', 'Site') + th('jours', 'Jours en stock', 1) + th('nb', 'Photos', 1) + th('delai', 'Délai photos', 1) + th('etape', 'Étape Planet VO') + th('etat', 'État') + '</tr></thead><tbody>'
        + (page.length ? page.map(l => { const et = ETATS[etat(l)];
          return '<tr><td><b>' + e(l.immat || '') + '</b><small class="ph-vin">' + e(l.vin || '') + '</small></td><td>' + e(l.modele || '') + '</td><td>' + e(nomSite(l.id_site)) + '</td>'
            + '<td class="n">' + nf(l.jours) + ' j<small> depuis le ' + dFr(l.depart) + '</small></td><td class="n">' + nf(l.nb) + '</td>'
            + '<td class="n">' + (l.delai != null ? nf(l.delai) + ' j<small> le ' + dFr(l.p1) + '</small>' : l.nb > 0 ? '<small>date inconnue</small>' : '') + '</td>'
            + '<td>' + e(l.etape || '') + '</td><td><span class="ph-pill ' + et[1] + '">' + et[0] + '</span></td></tr>'; }).join('')
          : '<tr><td colspan="8" class="ph-vide">Aucun véhicule dans cette sélection.</td></tr>')
        + '</tbody></table></div>';
      if (F.length > S.taille || S.taille !== 50) {
        const b = (i, lib, dis, on) => '<button type="button" class="ph-pg' + (on ? ' on' : '') + '"' + (dis ? ' disabled' : ' data-ph-pg="' + i + '"') + '>' + lib + '</button>';
        const nums = []; for (let i = 0; i < nbP; i++) if (i === 0 || i === nbP - 1 || Math.abs(i - S.pg) <= 2) nums.push(i); else if (nums[nums.length - 1] !== -1) nums.push(-1);
        h += '<div class="ph-pag"><span>' + nf(S.pg * S.taille + 1) + '–' + nf(Math.min(F.length, (S.pg + 1) * S.taille)) + ' sur ' + nf(F.length) + '</span>'
          + '<div>' + b(S.pg - 1, '‹', S.pg === 0) + nums.map(i => i < 0 ? '<span>…</span>' : b(i, i + 1, false, i === S.pg)).join('') + b(S.pg + 1, '›', S.pg >= nbP - 1) + '</div>'
          + '<label>Lignes par page <select data-ph-taille>' + [25, 50, 100, 200].map(x => '<option' + (S.taille === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></label></div>';
      }
      h += '</section></div>';
      host.innerHTML = h;
      lier();
    }

    function lignesExport() {
      const L = base().filter(l => {
        if (!S.f) return etat(l) !== 'complet';
        if (S.f === 'sans') return l.nb === 0; if (S.f === 'retard') return etat(l) === 'retard';
        if (S.f === 'incomplet') return etat(l) === 'incomplet'; if (S.f === 'photo') return l.nb > 0; return true;
      });
      return L.map(l => ({
        'Immatriculation': l.immat || '', 'VIN': l.vin || '', 'Marque': l.marque || '', 'Véhicule': l.modele || '', 'Site': nomSite(l.id_site),
        'Entrée en stock': l.depart || '', 'Jours en stock': l.jours, 'Photos': l.nb, 'Premières photos': l.p1 || '',
        'Délai photos (j)': l.delai == null ? '' : l.delai, 'Étape Planet VO': l.etape || '', 'État': ETATS[etat(l)][0]
      }));
    }

    function lier() {
      host.querySelectorAll('[data-ph-relire]').forEach(b => b.addEventListener('click', charger));
      host.querySelectorAll('[data-ph-marque]').forEach(b => b.addEventListener('click', () => { S.marque = b.getAttribute('data-ph-marque'); if (S.site && S.marque && reseau(S.site) !== S.marque) S.site = ''; S.pg = 0; rendre(); }));
      const ss = host.querySelector('[data-ph-site]'); if (ss) ss.addEventListener('change', () => { S.site = ss.value; S.pg = 0; rendre(); });
      const versListe = () => { const x = host.querySelector('.ph-lh'); if (x && x.scrollIntoView) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      host.querySelectorAll('[data-ph-f]').forEach(b => {
        const go = () => { const f = b.getAttribute('data-ph-f'); S.f = f === 'tous' ? 'tous' : f; const s = b.getAttribute('data-ph-s'); if (s != null) S.site = s; S.pg = 0; rendre(); versListe(); };
        b.addEventListener('click', go); b.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
      });
      host.querySelectorAll('[data-ph-fl]').forEach(b => b.addEventListener('click', () => { S.f = b.getAttribute('data-ph-fl'); S.pg = 0; rendre(); }));
      host.querySelectorAll('[data-ph-tri]').forEach(t => t.addEventListener('click', () => { const k = t.getAttribute('data-ph-tri'); if (S.tri === k) S.sens = -S.sens; else { S.tri = k; S.sens = (k === 'jours' || k === 'delai') ? -1 : 1; } rendre(); }));
      host.querySelectorAll('[data-ph-pg]').forEach(b => b.addEventListener('click', () => { S.pg = Number(b.getAttribute('data-ph-pg')) || 0; rendre(); versListe(); }));
      const tl = host.querySelector('[data-ph-taille]'); if (tl) tl.addEventListener('change', () => { S.taille = Number(tl.value) || 50; S.pg = 0; rendre(); });
      const q = host.querySelector('[data-ph-q]');
      if (q) q.addEventListener('input', () => {
        S.q = q.value; S.pg = 0; clearTimeout(tSaisie);
        tSaisie = setTimeout(() => { rendre(); const i2 = host.querySelector('[data-ph-q]'); if (i2) { i2.focus(); const n = i2.value.length; try { i2.setSelectionRange(n, n); } catch (x) { } } }, 250);
      });
      const bx = host.querySelector('[data-ph-xls]');
      if (bx) bx.addEventListener('click', async () => {
        const rows = lignesExport(); if (!rows.length) return;
        const lib = bx.textContent; bx.disabled = true; bx.textContent = '⇩ Export…';
        const d = new Date(), j = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        try { await telechargerXlsx(rows, 'photos_vo_' + (S.marque || 'toyota_lexus').toLowerCase() + (S.site ? '_site' + S.site : '') + '_' + j + '.xlsx', 'Photos VO'); }
        catch (x) { console.error('[perf] export photos VO', x); }
        finally { bx.disabled = false; bx.textContent = lib; }
      });
    }

    function injecterCss() {
      if (doc.getElementById('ph-css')) return;
      const st = doc.createElement('style'); st.id = 'ph-css';
      st.textContent = `
.ph-root{font-size:13px;color:#1c2b45;line-height:1.45}
.ph-root *{box-sizing:border-box}
.ph-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;background:#fff;border:1px solid #e3e9f3;border-radius:12px;padding:10px 14px;margin-bottom:14px}
.ph-lbl{font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8b99b0}
.ph-seg{display:inline-flex;border:1px solid #acc5e4;border-radius:8px;overflow:hidden}
.ph-seg button{border:0;background:#fff;padding:6px 11px;font:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer}
.ph-seg button+button{border-left:1px solid #acc5e4}
.ph-seg button.on{background:#2a5ea9;color:#fff}
.ph-seg.petit{margin-top:6px}
.ph-seg.petit button{padding:4px 10px;font-size:11.5px}
.ph-sel{border:1px solid #acc5e4;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;color:#1F4A85;background:#fff}
.ph-maj{margin-left:auto;font-size:11.5px;color:#7a8aa3}
.ph-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:14px}
.ph-tile{background:#fff;border:1px solid #e3e9f3;border-left:4px solid #acc5e4;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:2px}
.ph-tile[data-ph-f]{cursor:pointer}
.ph-tile[data-ph-f]:hover{border-color:#2a5ea9}
.ph-tile.ok{border-left-color:#53bda7}.ph-tile.warn{border-left-color:#fac055}.ph-tile.crit{border-left-color:#c0524f}
.ph-tile-t{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a8aa3}
.ph-tile-v{font-size:26px;font-weight:800;color:#1F4A85;line-height:1.15}
.ph-tile-s{font-size:11.5px;color:#7a8aa3}
.ph-card{background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:14px 16px;margin-bottom:14px}
.ph-card header h3{margin:0;font-size:15px;color:#1F4A85}
.ph-card header h3 small{font-size:12px;color:#7a8aa3;font-weight:700;margin-left:4px}
.ph-card header p{margin:3px 0 10px;font-size:12px;color:#7a8aa3}
.ph-lh{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:flex-start;margin-bottom:10px}
.ph-lh-d{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ph-q{border:1px solid #acc5e4;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;min-width:240px;color:#1c2b45}
.ph-btn{border:1px solid #2a5ea9;background:#fff;color:#2a5ea9;border-radius:8px;padding:6px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.ph-btn:hover{background:#eef4fb}
.ph-tw{overflow-x:auto}
.ph-t{width:100%;border-collapse:collapse;font-size:12.5px}
.ph-t th,.ph-t td{padding:7px 9px;border-bottom:1px solid #eef2f8;text-align:left;vertical-align:top}
.ph-t thead th{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a8aa3;background:#f7f9fc;white-space:nowrap}
.ph-t th.tri{cursor:pointer}.ph-t th.tri.on{color:#2a5ea9}
.ph-t tbody th{font-weight:700;color:#1F4A85;white-space:nowrap}
.ph-t .n{text-align:right;white-space:nowrap}
.ph-t .b{font-weight:800}
.ph-t small{color:#7a8aa3;font-weight:600}
.ph-t tfoot th,.ph-t tfoot td{font-weight:800;color:#1F4A85;border-top:2px solid #e3e9f3;border-bottom:0}
.ph-vin{display:block;font-size:10.5px}
.ph-m{display:inline-block;font-size:9.5px;font-weight:800;border-radius:4px;padding:1px 4px;margin-right:6px;vertical-align:1px}
.ph-m.ty{background:#e8eff8;color:#2a5ea9}.ph-m.lx{background:#1F4A85;color:#fff}
.ph-n{border:0;background:none;font:inherit;font-weight:800;color:#2a5ea9;cursor:pointer;padding:0;text-decoration:underline;text-underline-offset:2px}
.ph-n.crit{color:#c0524f}.ph-n.warn{color:#9a6a00}
.ph-0{color:#b7c3d4}
.ph-pill{display:inline-block;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;background:#eef2f8;color:#4a6a8a;white-space:nowrap}
.ph-pill.v{background:#e3f5f0;color:#0a3d33}.ph-pill.o{background:#fdf1d8;color:#6b4500}.ph-pill.r{background:#f8e3e2;color:#8a2f2c}
.ph-vol{position:relative;display:block;height:20px;min-width:160px;background:#f4f7fb;border-radius:6px;overflow:hidden}
.ph-vol i{position:absolute;left:0;top:0;bottom:0;background:#acc5e4}
.ph-vol i.p{background:#2a5ea9}
.ph-vol b{position:relative;padding-left:8px;line-height:20px;font-size:11.5px;color:#fff;text-shadow:0 0 2px #1F4A85}
.ph-leg{display:flex;flex-wrap:wrap;gap:14px;margin-top:8px;font-size:11.5px;color:#7a8aa3}
.ph-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.ph-vide{padding:18px;text-align:center;color:#7a8aa3}
.ph-pag{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;color:#7a8aa3}
.ph-pag div{display:flex;gap:4px;align-items:center}
.ph-pg{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:6px;min-width:28px;padding:3px 7px;font:inherit;font-weight:700;cursor:pointer}
.ph-pg.on{background:#2a5ea9;color:#fff}.ph-pg:disabled{opacity:.4;cursor:default}
.ph-pag select{border:1px solid #acc5e4;border-radius:6px;padding:2px 6px;font:inherit}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }
    return { charger, rendre };
  }

  // ========================================================================
  //  v86 : MARGES ET PORTAGE (Reporting · Contrôle de gestion, rôle Admin)
  //   Toutes les ventes de la période et de la même période N-1 sont chargées
  //   en une fois (marge_lignes) : filtres multiples (type, réseau, sites,
  //   vendeurs, modèles, marques, clients, durée de stock, tranche de marge,
  //   mois), graphiques cliquables qui filtrent, comparaison N-1 partout.
  //   Le portage est recalculé à l'écran avec les paramètres : simulateur de
  //   taux et de franchise dans l'onglet Paramètres.
  //   Onglet « Coût du stock » : photo du stock archivée chaque jour.
  //   SQL : marge_lignes, marge_detail, portage_stock, marge_param_lire/enregistrer.
  // ========================================================================
  function montageMarges(host) {
    const now = new Date();
    const S = window.__OD_PERF_MARGES_V86__ = window.__OD_PERF_MARGES_V86__ || {
      onglet: 'ventes', per: 'annee', deb: '', fin: '',
      tvs: ['VO'], res: '', sites: [], vds: [], mos: [], mqs: [], cats: ['VoP'], susp: false, duree: '', mt: '', mois: '', paye: '',
      plus: false, pop: '', popQ: '',
      metr: 'mr', mode: 'veh', dim: 'site', cdim: 'site', triS: 'mr_v', sensS: -1, tout: false,
      f: '', q: '', tri: 'df', sens: -1, pg: 0, taille: 50,
      stTvs: [], stSts: [], stAge: '', stPaye: '', stTri: 'cout', stSens: -1, stPg: 0, stQ: '',
      edit: '', sim: null
    };
    let D = null, det = null, stk = null, err = null, errD = null, errS = null, enCours = false, enCoursD = false, enCoursS = false;
    let jeton = 0, jetonD = 0, tSaisie = null, msgParam = '', msgSim = '';
    const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const nf = n => Math.round(Number(n || 0)).toLocaleString('fr-FR');
    const eu = n => n == null || isNaN(n) ? '–' : (Math.round(Number(n)).toLocaleString('fr-FR') + ' €');
    const keu = n => n == null || isNaN(n) ? '–' : Math.abs(n) >= 1e6 ? ((Math.round(Number(n) / 1e5) / 10).toLocaleString('fr-FR') + ' M€') : Math.abs(n) >= 1e5 ? (Math.round(Number(n) / 1000).toLocaleString('fr-FR') + ' k€') : eu(n);
    const sg = n => (n > 0 ? '+' : n < 0 ? '−' : '') + eu(Math.abs(n));
    const pc = (a, b) => b ? Math.round(1000 * a / b) / 10 : null;
    const pcT = v => v == null ? '–' : v.toLocaleString('fr-FR') + ' %';
    const dFr = d => d ? String(d).slice(8, 10) + '/' + String(d).slice(5, 7) + '/' + String(d).slice(0, 4) : '';
    const hFr = t => { if (!t) return ''; const d = new Date(t); return d.toLocaleDateString('fr-FR') + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };
    const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const J0 = Date.UTC(2020, 0, 1), isoJ = n => new Date(J0 + n * 864e5).toISOString().slice(0, 10);
    const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    const MOISC = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    const libMois = m => MOIS[Number(m.slice(5, 7)) - 1] + ' ' + m.slice(0, 4);
    const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const CAT = { VoP: 'Particuliers et pros', VoM: 'Marchands', CASSE: 'Casse', GROUPE: 'Ventes au groupe', '?': 'Non classés' };
    const TV = { VO: 'VO', VD: 'VD (démo)', VN: 'VN' };
    const CTV = { VN: '#2a5ea9', VD: '#53bda7', VO: '#fac055' };
    const BASE = { facture_fournisseur: 'Date de facture fournisseur', entree_stock: 'Date d’entrée en stock' };
    const T_DUREE = [['0-30', 0, 30, '0 à 30 j'], ['31-60', 31, 60, '31 à 60 j'], ['61-90', 61, 90, '61 à 90 j'], ['91-120', 91, 120, '91 à 120 j'],
      ['121-180', 121, 180, '121 à 180 j'], ['181-365', 181, 365, '181 j à 1 an'], ['366+', 366, 1e9, 'plus d’un an']];
    const trDuree = j => j == null ? '?' : ((T_DUREE.find(t => j >= t[1] && j <= t[2]) || ['?'])[0]);
    const libDuree = k => k === '?' ? 'durée inconnue' : ((T_DUREE.find(t => t[0] === k) || [])[3] || k);
    const T_MARGE = [['m2000', -1e12, -2000, '< −2 000 €'], ['m1000', -2000, -1000, '−2 000 à −1 000'], ['m500', -1000, -500, '−1 000 à −500'], ['m0', -500, 0, '−500 à 0'],
      ['p0', 0, 500, '0 à 500'], ['p500', 500, 1000, '500 à 1 000'], ['p1000', 1000, 1500, '1 000 à 1 500'], ['p1500', 1500, 2000, '1 500 à 2 000'],
      ['p2000', 2000, 3000, '2 000 à 3 000'], ['p3000', 3000, 5000, '3 000 à 5 000'], ['p5000', 5000, 1e12, '> 5 000 €']];
    const trMarge = v => (T_MARGE.find(t => v >= t[1] && v < t[2]) || T_MARGE[T_MARGE.length - 1])[0];
    const libMarge = k => { const t = T_MARGE.find(x => x[0] === k); return t ? 'marge réelle ' + t[3] + (/€$/.test(t[3]) ? '' : ' €') : k; };
    const ST_ACTIFS = ['Stock disponible', 'Stock reservé', 'Stock démo', 'Véhicule de courtoisie', 'Consignation'];

    // ------------------------------------------------------------ Période et chargements
    function periode() {
      const y = now.getFullYear(), m = now.getMonth();
      if (S.per === 'mois') return [iso(new Date(y, m, 1)), iso(now)];
      if (S.per === 'mois_prec') return [iso(new Date(y, m - 1, 1)), iso(new Date(y, m, 0))];
      if (S.per === 'trim') { const t = Math.floor(m / 3) * 3; return [iso(new Date(y, t, 1)), iso(now)]; }
      if (S.per === '12m') return [iso(new Date(y, m - 11, 1)), iso(now)];
      if (S.per === 'annee_prec') return [iso(new Date(y - 1, 0, 1)), iso(new Date(y - 1, 11, 31))];
      if (S.per === 'libre' && S.deb && S.fin) return [S.deb, S.fin];
      return [iso(new Date(y, 0, 1)), iso(now)];
    }
    function prmDe(params, sim) {
      const o = {};
      (params || []).forEach(p => { o[p.type] = { taux: Number(p.taux) || 0, fr: Number(p.franchise) || 0 }; });
      if (sim) Object.keys(sim).forEach(t => { if (o[t]) o[t] = { taux: sim[t].taux, fr: sim[t].fr }; });
      return o;
    }
    const portage = (pr, j, p) => !p || j == null || !(pr > 0) ? 0 : pr * p.taux * Math.max(j - p.fr, 0) / 365;
    function calculer() {
      if (!D) return;
      const P = prmDe(D.params);
      D.L.forEach(x => { x.por = portage(x.pr, x.j, P[x.tv]); x.mr = x.md + x.pri - x.por; });
      if (det) det.forEach(x => { x.por = portage(x.pr, x.j, P[x.tv]); x.mr = x.md + x.pri - x.por; });
    }
    async function charger() {
      const t = ++jeton; enCours = true; err = null; det = null; errD = null; rendre();
      const [d0, d1] = periode();
      try {
        const r = await sb.rpc('marge_lignes', { p_deb: d0, p_fin: d1 });
        if (t !== jeton) return;
        if (r.error) throw r.error;
        const d = r.data || {};
        const vd = d.vendeurs || [], mo = d.modeles || [], mq = d.marques || [];
        D = { deb: d.deb, fin: d.fin, deb1: d.deb1, fin1: d.fin1, maj: d.maj, dv: d.derniere_vente, params: d.params || [], sites: d.sites || [],
          L: (d.l || []).map(a => { const df = isoJ(a[1]); return { p: a[0], df, m: df.slice(0, 7), tv: a[2], s: String(a[3]), vn: vd[a[4]] || '(sans vendeur)', cat: a[5], su: a[6] === 1,
            ca: +a[7] || 0, pr: +a[8] || 0, ci: +a[9] || 0, md: +a[10] || 0, pri: +a[11] || 0, j: a[12] == null ? null : +a[12], prod: +a[13] || 0,
            mon: mo[a[14]] || '(modèle inconnu)', mqn: mq[a[15]] || '(marque inconnue)', pa: a[16] == null ? null : a[16] === 1 }; }) };
        D.L.forEach(x => { x.mk = x.p === 1 ? x.m : (Number(x.m.slice(0, 4)) + 1) + x.m.slice(4); });
        calculer();
        if (D.L.filter(x => x.p === 1).length <= 6000) { enCours = false; chargerDetail(); return; }
      } catch (x) { if (t !== jeton) return; err = (x && x.message) || String(x); }
      enCours = false; rendre();
    }
    async function chargerDetail() {
      const t = ++jetonD; enCoursD = true; errD = null; rendre();
      const [d0, d1] = periode();
      try {
        const r = await sb.rpc('marge_detail', { p_deb: d0, p_fin: d1 });
        if (t !== jetonD) return;
        if (r.error) throw r.error;
        det = (r.data || []).map(a => ({ doc: a[0], df: a[1], m: String(a[1]).slice(0, 7), mk: String(a[1]).slice(0, 7), p: 1, tv: a[2], s: String(a[3]), vn: a[4] || '(sans vendeur)', immat: a[5], vin: a[6], modele: a[7], client: a[8], cat: a[9] || '?',
          ca: +a[10] || 0, pr: +a[11] || 0, ci: +a[12] || 0, md: +a[13] || 0, pri: +a[14] || 0, priLib: a[15], j: a[17] == null ? null : +a[17], debut: a[18],
          prod: +a[19] || 0, deb: +a[20] || 0, suLib: a[21], su: !!a[21], pa: a[22], mon: a[23] || '(modèle inconnu)', mqn: a[24] || '(marque inconnue)' }));
        calculer();
      } catch (x) { if (t !== jetonD) return; errD = (x && x.message) || String(x); }
      enCoursD = false; rendre();
    }
    async function chargerStock() {
      enCoursS = true; errS = null; rendre();
      try {
        const r = await sb.rpc('portage_stock');
        if (r.error) throw r.error;
        const d = r.data || {};
        stk = { jour: d.jour, source: d.source, params: d.params, sansDate: d.sans_date || 0, sites: d.sites || [],
          v: (d.v || []).map(a => ({ id: a[0], tv: a[1], st: a[2], s: String(a[3]), immat: a[4], vin: a[5], modele: a[6], debut: a[7], j: +a[8] || 0, val: +a[9] || 0, paye: a[12], lieu: a[13] })),
          histo: (d.histo || []).map(a => ({ m: a[0], tv: a[1], cout: +a[2] || 0, val: +a[3] || 0, nb: +a[4] || 0, jours: +a[5] || 0, s: String(a[6]) })) };
        calculerStock();
      } catch (x) { errS = (x && x.message) || String(x); }
      enCoursS = false; rendre();
    }
    function calculerStock() {
      if (!stk) return;
      const P = prmDe(params());
      stk.v.forEach(x => { const p = P[x.tv]; x.cout = portage(x.val, x.j, p); x.cj = p && x.j > p.fr ? x.val * p.taux / 365 : 0; });
    }
    async function enregistrerParam(type, base, fr, taux, com) {
      const r = await sb.rpc('marge_param_enregistrer', { p_type: type, p_base: base, p_franchise: fr, p_taux: taux, p_commentaire: com });
      if (r.error) throw r.error;
      if (D) D.params = r.data; if (stk) stk.params = r.data;
    }
    async function enregistrerLigne(type) {
      const f = host.querySelector('[data-mg-form="' + type + '"]'); if (!f) return;
      const base = f.querySelector('[name=base]').value, fr = parseInt(f.querySelector('[name=franchise]').value, 10);
      const taux = parseFloat(String(f.querySelector('[name=taux]').value).replace(',', '.')) / 100, com = f.querySelector('[name=commentaire]').value;
      if (!(fr >= 0 && fr <= 730) || !(taux >= 0 && taux < 0.5)) { msgParam = 'Franchise entre 0 et 730 jours, taux entre 0 et 50 %.'; rendre(); return; }
      try {
        await enregistrerParam(type, base, fr, taux, com);
        S.edit = ''; msgParam = 'Paramètres ' + type + ' enregistrés : marges et stock recalculés.';
        calculer(); calculerStock(); rendre();
      } catch (x) { msgParam = 'Enregistrement impossible : ' + ((x && x.message) || String(x)); rendre(); }
    }

    // ------------------------------------------------------------ Référentiels et filtres
    const params = () => (D && D.params) || (stk && stk.params) || [];
    const exemple = () => params().some(p => p.exemple);
    const sitesRef = () => { const m = {}; ((D && D.sites) || []).concat((stk && stk.sites) || []).forEach(s => { m[String(s.id_site)] = s; }); return m; };
    let SR = {};
    const nomSite = id => SR[String(id)] ? SR[String(id)].site : (id == null || id === 'null' ? '(site inconnu)' : String(id));
    const reseau = id => SR[String(id)] ? String(SR[String(id)].reseau || '').toUpperCase() : '';
    const badge = id => '<span class="mg-m ' + (reseau(id) === 'LEXUS' ? 'lx' : 'ty') + '">' + (reseau(id) === 'LEXUS' ? 'LX' : 'TY') + '</span>';

    function passe(x, sauf) {
      if (S.tvs.length && sauf !== 'tv' && S.tvs.indexOf(x.tv) < 0) return false;
      if (S.res && sauf !== 'res' && reseau(x.s) !== S.res) return false;
      if (S.sites.length && sauf !== 'site' && S.sites.indexOf(x.s) < 0) return false;
      if (S.vds.length && sauf !== 'vd' && S.vds.indexOf(x.vn) < 0) return false;
      if (S.mos.length && sauf !== 'mo' && S.mos.indexOf(x.mon) < 0) return false;
      if (S.mqs.length && sauf !== 'mq' && S.mqs.indexOf(x.mqn) < 0) return false;
      if (S.cats.length && sauf !== 'cat' && S.cats.indexOf(x.cat) < 0) return false;
      if (!S.susp && x.su) return false;
      if (S.duree && sauf !== 'duree' && trDuree(x.j) !== S.duree) return false;
      if (S.mt && sauf !== 'mt' && trMarge(x.mr) !== S.mt) return false;
      if (S.mois && sauf !== 'mois' && x.mk !== S.mois) return false;
      if (S.paye && sauf !== 'paye' && String(x.pa) !== S.paye) return false;
      return true;
    }
    const courant = sauf => D ? D.L.filter(x => x.p === 1 && passe(x, sauf)) : [];
    const precedent = sauf => D ? D.L.filter(x => x.p === 0 && passe(x, sauf)) : [];
    function agr(rs) {
      const a = { n: 0, ca: 0, pr: 0, ci: 0, md: 0, pri: 0, por: 0, mr: 0, prod: 0, neg: 0, nj: 0, sj: 0, npri: 0 };
      rs.forEach(x => { a.n++; a.ca += x.ca; a.pr += x.pr; a.ci += x.ci; a.md += x.md; a.pri += x.pri; a.por += x.por; a.mr += x.mr; a.prod += x.prod;
        if (x.mr < 0) a.neg++; if (x.pri > 0) a.npri++; if (x.j != null) { a.nj++; a.sj += x.j; } });
      a.v = k => a.n ? a[k] / a.n : null; a.jm = a.nj ? a.sj / a.nj : null; a.tx = a.ca ? a.mr / a.ca : null; return a;
    }
    const grp = (rs, f) => { const g = {}; rs.forEach(x => { const k = f(x); (g[k] = g[k] || []).push(x); }); return g; };
    const DIMS = {
      site: { l: 'Site', p: 'sites', f: x => x.s, lib: k => nomSite(k), filtre: 'sites' },
      vendeur: { l: 'Vendeur', p: 'vendeurs', f: x => x.vn, lib: k => k, filtre: 'vds' },
      modele: { l: 'Modèle', p: 'modèles', f: x => x.mon, lib: k => k, filtre: 'mos' },
      marque: { l: 'Marque', p: 'marques', f: x => x.mqn, lib: k => k, filtre: 'mqs' },
      type: { l: 'Type', p: 'types', f: x => x.tv, lib: k => TV[k] || k, filtre: 'tvs' },
      cat: { l: 'Client', p: 'catégories de clients', f: x => x.cat, lib: k => CAT[k] || k, filtre: 'cats' },
      duree: { l: 'Durée de stock', p: 'durées de stock', f: x => trDuree(x.j), lib: k => libDuree(k), filtre: 'duree' },
      mois: { l: 'Mois', p: 'mois', f: x => x.mk, lib: k => libMois(k), filtre: 'mois' }
    };
    function basculer(cle, v) {
      v = String(v);
      if (cle === 'duree' || cle === 'mt' || cle === 'mois' || cle === 'paye' || cle === 'stAge') { S[cle] = S[cle] === v ? '' : v; }
      else { const a = S[cle]; const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); }
      S.pg = 0; S.stPg = 0;
    }
    function puces() {
      const P = [];
      const add = (cle, v, lib) => P.push('<button type="button" class="mg-chip" data-mg-chip="' + e(cle) + '" data-mg-chipv="' + e(v) + '">' + lib + ' <span>×</span></button>');
      if (S.res) add('res', S.res, 'Réseau ' + (S.res === 'LEXUS' ? 'Lexus' : 'Toyota'));
      S.sites.forEach(v => add('sites', v, e(nomSite(v))));
      S.vds.forEach(v => add('vds', v, e(v)));
      S.mos.forEach(v => add('mos', v, e(v)));
      S.mqs.forEach(v => add('mqs', v, 'Marque ' + e(v)));
      if (S.duree) add('duree', S.duree, 'Stock ' + e(libDuree(S.duree)));
      if (S.mt) add('mt', S.mt, e(libMarge(S.mt)));
      if (S.mois) add('mois', S.mois, e(libMois(S.mois)));
      if (S.paye) add('paye', S.paye, S.paye === 'true' ? 'Stock payé' : 'Stock non payé');
      if (!P.length) return '';
      return '<div class="mg-chips"><span class="mg-lbl">Filtres actifs</span>' + P.join('') + '<button type="button" class="mg-lien" data-mg-raz>Tout effacer</button></div>';
    }
    function multi(id, label, options, sel) {
      const nb = sel.length, ouvert = S.pop === id;
      let h = '<div class="mg-dd' + (ouvert ? ' open' : '') + '"><button type="button" class="mg-ddb' + (nb ? ' act' : '') + '" data-mg-pop="' + id + '">' + label + (nb ? ' <b>' + nb + '</b>' : '') + ' <i>▾</i></button>';
      if (ouvert) {
        const q = norm(S.popQ);
        const list = options.filter(o => !q || norm(o.l).indexOf(q) >= 0);
        h += '<div class="mg-ddp">' + (options.length > 8 ? '<input type="search" class="mg-ddq" data-mg-popq placeholder="Rechercher…" value="' + e(S.popQ) + '">' : '')
          + '<div class="mg-dda"><button type="button" data-mg-popall="' + id + '">Tout cocher' + (q ? ' (résultats)' : '') + '</button><button type="button" data-mg-popnone="' + id + '">Effacer</button></div><div class="mg-ddl">'
          + list.slice(0, 250).map(o => '<label class="mg-ddi"><input type="checkbox" data-mg-popv="' + id + '" value="' + e(o.v) + '"' + (sel.indexOf(String(o.v)) >= 0 ? ' checked' : '') + '><span>' + (o.h || e(o.l)) + '</span><small>' + nf(o.n) + '</small></label>').join('')
          + (list.length > 250 ? '<div class="mg-ddm">' + nf(list.length - 250) + ' autres : affinez la recherche</div>' : '')
          + (list.length ? '' : '<div class="mg-ddm">Aucun résultat</div>') + '</div></div>';
      }
      return h + '</div>';
    }
    const POPS = { sites: 'sites', vds: 'vds', mos: 'mos', mqs: 'mqs', stSites: 'sites', stSts: 'stSts' };
    function options(id) {
      if (id === 'stSites' || id === 'stSts') {
        const base = stk ? stk.v.filter(x => passeStock(x, id === 'stSites' ? 'site' : 'st')) : [];
        if (id === 'stSts') { const g = grp(base, x => x.st); return Object.keys(g).sort().map(k => ({ v: k, l: k, n: g[k].length })); }
        const g = grp(base, x => x.s); return Object.keys(g).sort((a, b) => nomSite(a).localeCompare(nomSite(b))).map(k => ({ v: k, l: nomSite(k), h: badge(k) + e(nomSite(k)), n: g[k].length }));
      }
      const cle = { sites: 'site', vds: 'vd', mos: 'mo', mqs: 'mq' }[id], f = { sites: x => x.s, vds: x => x.vn, mos: x => x.mon, mqs: x => x.mqn }[id];
      const g = grp(courant(cle), f);
      (S[POPS[id]] || []).forEach(v => { if (!g[v]) g[v] = []; });
      const ks = Object.keys(g);
      if (id === 'sites') return ks.sort((a, b) => nomSite(a).localeCompare(nomSite(b))).map(k => ({ v: k, l: nomSite(k), h: badge(k) + e(nomSite(k)), n: g[k].length }));
      return ks.sort((a, b) => g[b].length - g[a].length || a.localeCompare(b)).map(k => ({ v: k, l: k, n: g[k].length }));
    }

    // ------------------------------------------------------------ Rendu général
    function rendre() {
      if (!host) return;
      injecterCss();
      SR = sitesRef();
      const yAvant = host.querySelector('.mg-ddl') ? host.querySelector('.mg-ddl').scrollTop : 0;
      let h = '<div class="mg-root">';
      h += '<div class="mg-head"><div class="mg-tabs">' + [['ventes', 'Marge par vente'], ['stock', 'Coût du stock'], ['params', 'Paramètres et simulation']].map(([k, l]) =>
        '<button type="button" class="' + (S.onglet === k ? 'on' : '') + '" data-mg-onglet="' + k + '">' + l + (k === 'params' && exemple() ? ' <span class="mg-ex">exemple</span>' : '') + '</button>').join('') + '</div>'
        + (S.onglet === 'ventes' && D ? '<span class="mg-maj">Calcul du ' + e(hFr(D.maj)) + ' · dernière facture : ' + e(dFr(D.dv)) + '</span>' : '')
        + (S.onglet === 'stock' && stk ? '<span class="mg-maj">Photo du stock du ' + e(dFr(stk.jour)) + ' (' + (stk.source === 'export_dbs' ? 'export DBS' : 'DWH') + ')</span>' : '') + '</div>';
      if (exemple() && S.onglet !== 'params') h += '<div class="mg-alerte">Coût de portage calculé avec des <b>paramètres d’exemple</b> (taux et franchise) : la direction financière les remplace dans l’onglet « Paramètres et simulation ».</div>';
      if (S.onglet === 'stock') h += rendreStock();
      else if (S.onglet === 'params') h += rendreParams();
      else h += rendreVentes();
      h += '<div class="mg-tip" data-mg-tip></div></div>';
      host.innerHTML = h;
      const l2 = host.querySelector('.mg-ddl'); if (l2 && yAvant) l2.scrollTop = yAvant;
      lier();
    }
    const tuile = (t, v, s, cls, spark) => '<div class="mg-tile' + (cls ? ' ' + cls : '') + '"><span class="mg-tile-t">' + t + '</span><span class="mg-tile-v">' + v + '</span><span class="mg-tile-s">' + s + '</span>' + (spark || '') + '</div>';
    const evo = (a, b, suf, inv) => {
      if (a == null || b == null || isNaN(a) || isNaN(b)) return '<small class="nt">pas de comparaison N-1</small>';
      const d = a - b, bon = inv ? d <= 0 : d >= 0;
      return '<small class="' + (bon ? 'up' : 'dn') + '">' + (d >= 0 ? '▲ ' : '▼ ') + suf(Math.abs(d)) + ' vs N-1</small>';
    };
    const seg = (data, cur, attr, cls) => '<div class="mg-seg' + (cls ? ' ' + cls : '') + '">' + data.map(([v, l]) => '<button type="button" class="' + (cur === v ? 'on' : '') + '" data-' + attr + '="' + e(v) + '">' + l + '</button>').join('') + '</div>';
    const toggles = (data, arr, attr) => '<div class="mg-tg">' + data.map(([v, l]) => '<button type="button" class="' + (arr.indexOf(v) >= 0 ? 'on' : '') + '" data-' + attr + '="' + e(v) + '">' + l + '</button>').join('') + '</div>';

    // ------------------------------------------------------------ VENTES
    function barreFiltres() {
      const [d0, d1] = periode();
      let h = '<div class="mg-filtres"><div class="mg-fl1">'
        + '<label class="mg-f"><span class="mg-lbl">Période</span><select class="mg-sel" data-mg-per>'
        + [['mois', 'Mois en cours'], ['mois_prec', 'Mois précédent'], ['trim', 'Trimestre en cours'], ['annee', 'Année en cours'], ['12m', '12 derniers mois'], ['annee_prec', 'Année précédente'], ['libre', 'Dates choisies']]
          .map(([v, l]) => '<option value="' + v + '"' + (S.per === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></label>'
        + (S.per === 'libre' ? '<input type="date" class="mg-sel" data-mg-deb value="' + e(S.deb || d0) + '"><input type="date" class="mg-sel" data-mg-fin value="' + e(S.fin || d1) + '">' : '<span class="mg-dates">' + dFr(d0) + ' → ' + dFr(d1) + '</span>')
        + '<span class="mg-sep"></span><span class="mg-lbl">Type</span>' + toggles([['VO', 'VO'], ['VD', 'VD'], ['VN', 'VN']], S.tvs, 'mg-tv')
        + '<span class="mg-lbl">Réseau</span>' + seg([['', 'Tous'], ['TOYOTA', 'Toyota'], ['LEXUS', 'Lexus']], S.res, 'mg-res')
        + '</div><div class="mg-fl2">'
        + multi('sites', 'Sites', D ? options('sites') : [], S.sites)
        + multi('vds', 'Vendeurs', D ? options('vds') : [], S.vds)
        + multi('mos', 'Modèles', D ? options('mos') : [], S.mos)
        + multi('mqs', 'Marques', D ? options('mqs') : [], S.mqs)
        + '<span class="mg-sep"></span><span class="mg-lbl">Clients</span>' + toggles(Object.keys(CAT).filter(k => k !== '?').map(k => [k, CAT[k]]), S.cats, 'mg-cat')
        + '<button type="button" class="mg-lien" data-mg-plus>' + (S.plus ? 'Moins de filtres ▴' : 'Plus de filtres ▾') + '</button></div>';
      if (S.plus) {
        h += '<div class="mg-fl3"><label class="mg-f"><span class="mg-lbl">Durée de stock</span><select class="mg-sel" data-mg-duree><option value="">Toutes</option>'
          + T_DUREE.concat([['?', 0, 0, 'durée inconnue']]).map(t => '<option value="' + t[0] + '"' + (S.duree === t[0] ? ' selected' : '') + '>' + t[3] + '</option>').join('') + '</select></label>'
          + '<label class="mg-f"><span class="mg-lbl">Marge réelle</span><select class="mg-sel" data-mg-mt><option value="">Toutes</option>'
          + T_MARGE.map(t => '<option value="' + t[0] + '"' + (S.mt === t[0] ? ' selected' : '') + '>' + t[3] + '</option>').join('') + '</select></label>'
          + '<label class="mg-f"><span class="mg-lbl">Stock payé</span><select class="mg-sel" data-mg-paye><option value="">Indifférent</option><option value="true"' + (S.paye === 'true' ? ' selected' : '') + '>Payé</option><option value="false"' + (S.paye === 'false' ? ' selected' : '') + '>Non payé</option></select></label>'
          + '<label class="mg-ck"><input type="checkbox" data-mg-susp' + (S.susp ? ' checked' : '') + '>Inclure les ventes à vérifier</label></div>';
      }
      return h + puces() + '</div>';
    }
    function rendreVentes() {
      let h = barreFiltres();
      if (enCours && !D) return h + '<div class="mg-vide"><span class="mg-spin"></span>Calcul des marges…</div>';
      if (err && !D) return h + '<div class="mg-vide">Les marges n’ont pas pu être lues : ' + e(err) + '<br><button type="button" class="mg-btn" data-mg-relire>Réessayer</button></div>';
      if (!D) return h;
      const C = courant(), Pr = precedent(), A = agr(C), P = agr(Pr);
      const parMois = grp(C, x => x.m), ms = moisDe(D.deb, D.fin);
      const spark = k => sparkline(ms.map(m => { const a = agr(parMois[m] || []); return a.n ? (k === 'n' ? a.n : a.v(k)) : null; }));
      h += '<div class="mg-tiles' + (enCours ? ' mg-gris' : '') + '">'
        + tuile('Ventes', nf(A.n), P.n ? evo(A.n, P.n, v => nf(v)) + '<small class="nt">' + nf(P.n) + ' sur la période N-1</small>' : '<small class="nt">pas de vente N-1</small>', '', spark('n'))
        + tuile('Marge du DMS / véh.', eu(A.v('md')), 'total ' + keu(A.md) + evo(A.v('md'), P.v('md'), eu), '', spark('md'))
        + tuile('Primes perçues / véh.', eu(A.v('pri')), 'total ' + keu(A.pri) + ' · ' + nf(A.npri) + ' ventes primées' + evo(A.v('pri'), P.v('pri'), eu), '', spark('pri'))
        + tuile('Portage / véh.', eu(A.v('por')), 'total ' + keu(A.por) + ' · ' + (A.jm == null ? '–' : Math.round(A.jm) + ' j de stock') + evo(A.v('por'), P.v('por'), eu, true), exemple() ? 'warn' : '', spark('por'))
        + tuile('Marge réelle / véh.', eu(A.v('mr')), 'total ' + keu(A.mr) + ' · ' + pcT(A.tx == null ? null : Math.round(A.tx * 1000) / 10) + ' du CA' + evo(A.v('mr'), P.v('mr'), eu), A.mr >= 0 ? 'ok' : 'crit', spark('mr'))
        + tuile('Ventes à perte', pcT(pc(A.neg, A.n)), nf(A.neg) + ' ventes à marge réelle négative' + evo(pc(A.neg, A.n), pc(P.neg, P.n), v => (Math.round(v * 10) / 10).toLocaleString('fr-FR') + ' pt', true), A.n && A.neg / A.n > 0.1 ? 'crit' : 'warn', '')
        + '</div>';
      if (!A.n) return h + '<div class="mg-card mg-vide">Aucune vente ne correspond à ces filtres.</div>';
      // Ligne 1 : évolution + pont
      h += '<div class="mg-g2"><section class="mg-card"><header class="mg-lh"><div><h3>Évolution mensuelle</h3><p>Barres pleines : période choisie ; barres claires : même mois N-1. Un clic sur un mois le filtre.</p></div><div class="mg-lh-d">'
        + seg([['mr', 'Marge réelle'], ['md', 'Marge DMS'], ['pri', 'Primes'], ['por', 'Portage'], ['ca', 'CA'], ['n', 'Ventes']], S.metr, 'mg-metr', 'petit')
        + (S.metr !== 'n' ? seg([['veh', '/ véh.'], ['tot', 'Total']], S.mode, 'mg-mode', 'petit') : '') + '</div></header>'
        + graphMois(ms, C, Pr) + '</section>'
        + '<section class="mg-card"><header><h3>De la marge du DMS à la marge réelle</h3><p>Par véhicule, moyenne des ' + nf(A.n) + ' ventes. Losanges : même valeur N-1.</p></header>' + graphPont(A, P)
        + '<div class="mg-kv"><span>Prix de vente moyen <b>' + eu(A.v('ca')) + '</b></span><span>Prix de revient <b>' + eu(A.v('pr')) + '</b></span><span>dont remise en état <b>' + eu(A.v('ci')) + '</b></span><span>Produits additionnels (CA, hors marge) <b>' + eu(A.v('prod')) + '</b></span></div></section></div>';
      // Ligne 2 : classement + distribution
      const cd = DIMS[S.cdim] ? S.cdim : 'site';
      h += '<div class="mg-g2"><section class="mg-card"><header class="mg-lh"><div><h3>Marge réelle par véhicule, par ' + DIMS[cd].l.toLowerCase() + '</h3><p>Un clic ajoute ou retire le filtre. Entre parenthèses : nombre de ventes.</p></div>'
        + '<div class="mg-lh-d">' + seg([['site', 'Sites'], ['vendeur', 'Vendeurs'], ['modele', 'Modèles'], ['marque', 'Marques'], ['type', 'Types'], ['cat', 'Clients']], cd, 'mg-cdim', 'petit') + '</div></header>'
        + graphClassement(cd, C) + '</section>'
        + '<section class="mg-card"><header><h3>Répartition des ventes par marge réelle</h3><p>Nombre de ventes par tranche de marge réelle. Un clic sur une barre filtre la tranche.</p></header>' + graphDistrib(C) + '</section></div>';
      // Ligne 3 : durée de stock
      h += '<section class="mg-card"><header><h3>Ce que coûte la durée de stock</h3><p>Marge du DMS et marge réelle par véhicule selon le nombre de jours entre l’entrée en stock (ou la facture fournisseur pour les VN) et la vente. Un clic sur une tranche la filtre.</p></header>' + graphDuree(C) + '</section>';
      // Tableau
      h += rendreTableau(C, Pr, A, P);
      h += rendreListe();
      return h;
    }
    function moisDe(d0, d1) {
      const r = []; let y = Number(d0.slice(0, 4)), m = Number(d0.slice(5, 7));
      const yf = Number(d1.slice(0, 4)), mf = Number(d1.slice(5, 7));
      while (y < yf || (y === yf && m <= mf)) { r.push(y + '-' + String(m).padStart(2, '0')); m++; if (m > 12) { m = 1; y++; } if (r.length > 60) break; }
      return r;
    }
    function sparkline(vals) {
      const v = vals.filter(x => x != null);
      if (v.length < 2) return '';
      const mn = Math.min(...v), mx = Math.max(...v), w = 120, hh = 26, st = w / (vals.length - 1);
      const pts = vals.map((x, i) => x == null ? null : [i * st, hh - 3 - (mx === mn ? 10 : (x - mn) / (mx - mn) * (hh - 6))]).filter(Boolean);
      return '<svg class="mg-spark" viewBox="0 0 ' + w + ' ' + hh + '" preserveAspectRatio="none"><polyline points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="none" stroke="#2a5ea9" stroke-width="1.6" vector-effect="non-scaling-stroke"/>'
        + '<circle cx="' + pts[pts.length - 1][0].toFixed(1) + '" cy="' + pts[pts.length - 1][1].toFixed(1) + '" r="2.4" fill="#1F4A85"/></svg>';
    }
    const echelle = (mn, mx) => {
      const span = mx - mn || 1, brut = span / 4, p = Math.pow(10, Math.floor(Math.log10(brut))), pas = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= brut) || brut;
      const a = Math.floor(mn / pas) * pas, b = Math.ceil(mx / pas) * pas, t = []; for (let v = a; v <= b + pas / 2; v += pas) t.push(Math.round(v * 100) / 100);
      return { a, b, t };
    };
    const court = v => Math.abs(v) >= 1e6 ? (Math.round(v / 1e5) / 10).toLocaleString('fr-FR') + ' M' : Math.abs(v) >= 1e4 ? Math.round(v / 1000).toLocaleString('fr-FR') + ' k' : Math.round(v).toLocaleString('fr-FR');
    function graphMois(ms, C, Pr) {
      const gN = grp(C, x => x.m), gP = grp(Pr, x => x.mk);
      const met = S.metr, veh = S.mode === 'veh' && met !== 'n';
      const val = rs => { const a = agr(rs || []); if (!a.n) return null; return met === 'n' ? a.n : veh ? a.v(met) : a[met]; };
      const fmt = v => v == null ? '–' : met === 'n' ? nf(v) + ' ventes' : eu(v);
      const N = ms.map(m => val(gN[m])), P1 = ms.map(m => val(gP[m]));
      const tous = N.concat(P1).filter(v => v != null);
      if (!tous.length) return '<div class="mg-vide">Pas de données.</div>';
      const sc = echelle(Math.min(0, ...tous), Math.max(0, ...tous));
      const W = 760, H = 250, L = 54, R = 8, T = 12, B = 30, iw = W - L - R, ih = H - T - B;
      const y = v => T + ih * (sc.b - v) / (sc.b - sc.a || 1), y0 = y(0);
      const gw = iw / ms.length, bw = Math.min(26, gw * 0.36);
      let s = '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Évolution mensuelle">';
      sc.t.forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t).toFixed(1) + '" y2="' + y(t).toFixed(1) + '" stroke="' + (t === 0 ? '#acc5e4' : '#eef2f8') + '"/><text x="' + (L - 6) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" class="ax">' + court(t) + '</text>'; });
      ms.forEach((m, i) => {
        const cx = L + gw * i + gw / 2, a = N[i], b = P1[i], on = S.mois === m;
        if (b != null) s += '<rect x="' + (cx - bw - 1).toFixed(1) + '" y="' + Math.min(y(b), y0).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, Math.abs(y(b) - y0)).toFixed(1) + '" rx="2" fill="#d5e2f3"/>';
        if (a != null) s += '<rect x="' + (cx + 1).toFixed(1) + '" y="' + Math.min(y(a), y0).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, Math.abs(y(a) - y0)).toFixed(1) + '" rx="2" fill="' + (a < 0 ? '#c0524f' : on || !S.mois ? '#1F4A85' : '#7d9cc8') + '"/>';
        const lab = ms.length > 14 ? MOISC[Number(m.slice(5, 7)) - 1] : MOIS[Number(m.slice(5, 7)) - 1];
        s += '<text x="' + cx.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" class="ax' + (on ? ' on' : '') + '">' + lab + '</text>';
        const d = a != null && b != null ? a - b : null;
        s += '<rect class="hit" x="' + (L + gw * i).toFixed(1) + '" y="' + T + '" width="' + gw.toFixed(1) + '" height="' + ih + '" data-mg-mois="' + m + '" data-tt="' + e(libMois(m) + '\n' + fmt(a) + (b != null ? '\nN-1 : ' + fmt(b) + (d != null ? ' (' + (met === 'n' ? (d >= 0 ? '+' : '−') + nf(Math.abs(d)) : sg(d)) + ')' : '') : '') + '\n' + (on ? 'Clic : retirer le filtre' : 'Clic : filtrer ce mois')) + '"/>';
      });
      s += '</svg><div class="mg-leg"><span><i style="background:#1F4A85"></i>' + e(libMois(ms[0]).slice(-4)) + (ms.length > 1 && ms[0].slice(0, 4) !== ms[ms.length - 1].slice(0, 4) ? '–' + ms[ms.length - 1].slice(0, 4) : '') + '</span><span><i style="background:#d5e2f3"></i>N-1</span><span><i style="background:#c0524f"></i>négatif</span></div>';
      return s;
    }
    function graphPont(A, P) {
      const md = A.v('md'), pri = A.v('pri'), por = A.v('por'), mr = A.v('mr');
      const st = [['Marge du DMS', 0, md, '#2a5ea9', P.v('md')], ['Primes perçues', md, md + pri, '#53bda7', P.v('pri')], ['Portage', md + pri, mr, '#c0524f', P.v('por')], ['Marge réelle', 0, mr, mr < 0 ? '#c0524f' : '#1F4A85', P.v('mr')]];
      const vals = st.flatMap(x => [x[1], x[2]]).concat([0]);
      const sc = echelle(Math.min(...vals), Math.max(...vals));
      const W = 420, H = 250, L = 50, R = 10, T = 22, B = 34, iw = W - L - R, ih = H - T - B;
      const y = v => T + ih * (sc.b - v) / (sc.b - sc.a || 1);
      const gw = iw / st.length, bw = gw * 0.56;
      let s = '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pont de marge">';
      sc.t.forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t).toFixed(1) + '" y2="' + y(t).toFixed(1) + '" stroke="' + (t === 0 ? '#acc5e4' : '#eef2f8') + '"/><text x="' + (L - 6) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" class="ax">' + court(t) + '</text>'; });
      st.forEach(([l, a, b, c, n1], i) => {
        const x = L + gw * i + (gw - bw) / 2, top = Math.min(y(a), y(b)), hh = Math.max(1.5, Math.abs(y(a) - y(b)));
        const v = i === 2 ? -(a - b) : b - a, aff = i === 2 ? -por : i === 1 ? pri : b;
        s += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="3" fill="' + c + '"/>';
        if (i < 3) s += '<line x1="' + (x + bw).toFixed(1) + '" x2="' + (x + gw).toFixed(1) + '" y1="' + y(b).toFixed(1) + '" y2="' + y(b).toFixed(1) + '" stroke="#acc5e4" stroke-dasharray="3 3"/>';
        s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (top - 6).toFixed(1) + '" text-anchor="middle" class="val' + (aff < 0 ? ' neg' : '') + '">' + (i === 1 ? '+' : '') + court(aff) + ' €</text>';
        if (n1 != null) { const ref = i === 0 ? n1 : i === 1 ? md + n1 : i === 2 ? md + pri - n1 : n1; const yy = y(ref); s += '<path d="M' + (x + bw / 2) + ' ' + (yy - 5).toFixed(1) + ' l5 5 l-5 5 l-5 -5z" fill="#fff" stroke="#1c2b45" stroke-width="1.2"/>'; }
        s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" class="ax">' + l + '</text>';
        s += '<rect class="hit" x="' + (L + gw * i).toFixed(1) + '" y="' + T + '" width="' + gw.toFixed(1) + '" height="' + ih + '" data-tt="' + e(l + ' : ' + (i === 2 ? '−' + eu(por) : eu(aff)) + ' par véhicule' + (n1 != null ? '\nN-1 : ' + (i === 2 ? '−' : '') + eu(n1) : '') + (i === 2 ? '\nAvec les paramètres de portage en vigueur' : '')) + '"/>';
        void v;
      });
      return s + '</svg>';
    }
    function graphClassement(dim, C) {
      const D0 = DIMS[dim], g = grp(courant(D0.filtre === 'tvs' ? 'tv' : D0.filtre === 'cats' ? 'cat' : { sites: 'site', vds: 'vd', mos: 'mo', mqs: 'mq' }[D0.filtre]), D0.f);
      let rows = Object.keys(g).map(k => ({ k, a: agr(g[k]) })).filter(x => x.a.n >= (dim === 'vendeur' || dim === 'modele' ? 3 : 1));
      rows.sort((a, b) => b.a.v('mr') - a.a.v('mr'));
      const total = rows.length, lim = S.tout ? 200 : 12;
      if (rows.length > lim) { const haut = rows.slice(0, Math.ceil(lim / 2)), bas = rows.slice(-Math.floor(lim / 2)); rows = haut.concat([null], bas); }
      const vs = rows.filter(Boolean).map(x => x.a.v('mr')), mx = Math.max(1, ...vs.map(Math.abs)), neg = vs.some(v => v < 0);
      const sel = Array.isArray(S[D0.filtre]) ? S[D0.filtre] : [S[D0.filtre]];
      let h = '<div class="mg-rk' + (neg ? ' bi' : '') + '">';
      rows.forEach(x => {
        if (!x) { h += '<div class="mg-rk-sep">· · · ' + nf(total - lim) + ' autres · · ·</div>'; return; }
        const v = x.a.v('mr'), w = Math.max(1, 100 * Math.abs(v) / mx) * (neg ? 0.5 : 1), on = sel.indexOf(String(x.k)) >= 0;
        h += '<div class="mg-rk-l' + (on ? ' on' : '') + '" data-mg-filtre="' + D0.filtre + '" data-mg-filtrev="' + e(x.k) + '" data-tt="' + e(D0.lib(x.k) + '\n' + nf(x.a.n) + ' ventes\nMarge DMS ' + eu(x.a.v('md')) + ' · primes ' + eu(x.a.v('pri')) + ' · portage −' + eu(x.a.v('por')) + '\nMarge réelle ' + eu(v) + ' par véhicule, ' + keu(x.a.mr) + ' au total') + '">'
          + '<span class="lb">' + (dim === 'site' ? badge(x.k) : '') + e(D0.lib(x.k)) + ' <small>(' + nf(x.a.n) + ')</small></span>'
          + '<span class="br"><i class="' + (v < 0 ? 'n' : '') + '" style="width:' + w.toFixed(1) + '%;' + (neg ? (v < 0 ? 'right:50%' : 'left:50%') : 'left:0') + '"></i>' + (neg ? '<i class="z"></i>' : '') + '</span>'
          + '<b class="' + (v < 0 ? 'neg' : '') + '">' + eu(v) + '</b></div>';
      });
      h += '</div>';
      if (total > 12) h += '<button type="button" class="mg-lien" data-mg-tout>' + (S.tout ? 'Afficher les 6 premiers et les 6 derniers' : 'Afficher les ' + nf(total) + ' ' + D0.p) + '</button>';
      return h;
    }
    function graphDistrib(C) {
      const base = courant('mt'), g = grp(base, x => trMarge(x.mr)), n = base.length;
      const W = 420, H = 250, L = 40, R = 8, T = 18, B = 46, iw = W - L - R, ih = H - T - B;
      const vals = T_MARGE.map(t => (g[t[0]] || []).length), mx = Math.max(1, ...vals), sc = echelle(0, mx);
      const y = v => T + ih * (sc.b - v) / (sc.b || 1), gw = iw / T_MARGE.length;
      let s = '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Répartition des marges">';
      sc.t.forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t).toFixed(1) + '" y2="' + y(t).toFixed(1) + '" stroke="#eef2f8"/><text x="' + (L - 5) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" class="ax">' + court(t) + '</text>'; });
      T_MARGE.forEach((t, i) => {
        const v = vals[i], x = L + gw * i + gw * 0.12, w = gw * 0.76, on = S.mt === t[0];
        const c = t[2] <= 0 ? (on || !S.mt ? '#c0524f' : '#e3a9a7') : (on || !S.mt ? '#53bda7' : '#a9ddd2');
        s += '<rect x="' + x.toFixed(1) + '" y="' + y(v).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(0, y(0) - y(v)).toFixed(1) + '" rx="2" fill="' + c + '"/>';
        if (v) s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y(v) - 4).toFixed(1) + '" text-anchor="middle" class="val sm">' + court(v) + '</text>';
        s += '<text transform="translate(' + (x + w / 2).toFixed(1) + ',' + (H - B + 12) + ') rotate(-35)" text-anchor="end" class="ax sm">' + e(t[3].replace(' €', '')) + '</text>';
        s += '<rect class="hit" x="' + (L + gw * i).toFixed(1) + '" y="' + T + '" width="' + gw.toFixed(1) + '" height="' + (ih + 10) + '" data-mg-mt="' + t[0] + '" data-tt="' + e(libMarge(t[0]) + '\n' + nf(v) + ' ventes (' + pcT(pc(v, n)) + ')\n' + (on ? 'Clic : retirer le filtre' : 'Clic : filtrer')) + '"/>';
      });
      return s + '</svg><div class="mg-leg"><span><i style="background:#c0524f"></i>à perte : ' + pcT(pc(base.filter(x => x.mr < 0).length, n)) + '</span><span><i style="background:#53bda7"></i>positive</span><span>médiane ' + eu(mediane(base.map(x => x.mr))) + '</span></div>';
    }
    const mediane = a => { if (!a.length) return null; const b = a.slice().sort((x, y) => x - y), m = Math.floor(b.length / 2); return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
    function graphDuree(C) {
      const base = courant('duree'), g = grp(base, x => trDuree(x.j));
      const ks = T_DUREE.map(t => t[0]).concat(g['?'] ? ['?'] : []);
      const rows = ks.map(k => ({ k, a: agr(g[k] || []) }));
      const vals = rows.filter(r => r.a.n).flatMap(r => [r.a.v('md'), r.a.v('mr')]).concat([0]);
      const sc = echelle(Math.min(...vals), Math.max(...vals));
      const W = 980, H = 230, L = 54, R = 10, T = 22, B = 44, iw = W - L - R, ih = H - T - B;
      const y = v => T + ih * (sc.b - v) / (sc.b - sc.a || 1), y0 = y(0), gw = iw / ks.length, bw = Math.min(34, gw * 0.3);
      const nmax = Math.max(1, ...rows.map(r => r.a.n));
      let s = '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Marge et durée de stock">';
      sc.t.forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t).toFixed(1) + '" y2="' + y(t).toFixed(1) + '" stroke="' + (t === 0 ? '#acc5e4' : '#eef2f8') + '"/><text x="' + (L - 6) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" class="ax">' + court(t) + '</text>'; });
      rows.forEach((r, i) => {
        const cx = L + gw * i + gw / 2, on = S.duree === r.k, dim = S.duree && !on;
        s += '<rect x="' + (L + gw * i + 6).toFixed(1) + '" y="' + (H - B + 6) + '" width="' + ((gw - 12) * r.a.n / nmax).toFixed(1) + '" height="5" rx="2" fill="#acc5e4"/>';
        if (r.a.n) {
          const md = r.a.v('md'), mr = r.a.v('mr');
          s += '<rect x="' + (cx - bw - 1).toFixed(1) + '" y="' + Math.min(y(md), y0).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, Math.abs(y(md) - y0)).toFixed(1) + '" rx="2" fill="' + (dim ? '#b9cde6' : '#2a5ea9') + '"/>';
          s += '<rect x="' + (cx + 1).toFixed(1) + '" y="' + Math.min(y(mr), y0).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, Math.abs(y(mr) - y0)).toFixed(1) + '" rx="2" fill="' + (mr < 0 ? (dim ? '#e3a9a7' : '#c0524f') : (dim ? '#8fa6c6' : '#1F4A85')) + '"/>';
          s += '<text x="' + (cx + 1 + bw / 2).toFixed(1) + '" y="' + (mr < 0 ? y(mr) + 12 : y(mr) - 5).toFixed(1) + '" text-anchor="middle" class="val sm' + (mr < 0 ? ' neg' : '') + '">' + court(mr) + '</text>';
        }
        s += '<text x="' + cx.toFixed(1) + '" y="' + (H - 18) + '" text-anchor="middle" class="ax' + (on ? ' on' : '') + '">' + e(libDuree(r.k)) + '</text>';
        s += '<text x="' + cx.toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle" class="ax sm">' + nf(r.a.n) + ' ventes · ' + pcT(pc(r.a.n, base.length)) + '</text>';
        s += '<rect class="hit" x="' + (L + gw * i).toFixed(1) + '" y="' + T + '" width="' + gw.toFixed(1) + '" height="' + (H - T) + '" data-mg-duree-c="' + r.k + '" data-tt="' + e('Stock ' + libDuree(r.k) + '\n' + nf(r.a.n) + ' ventes\nMarge DMS ' + eu(r.a.v('md')) + ' · primes ' + eu(r.a.v('pri')) + '\nPortage −' + eu(r.a.v('por')) + ' · marge réelle ' + eu(r.a.v('mr')) + ' par véhicule') + '"/>';
      });
      return s + '</svg><div class="mg-leg"><span><i style="background:#2a5ea9"></i>Marge du DMS / véh.</span><span><i style="background:#1F4A85"></i>Marge réelle / véh.</span><span><i style="background:#acc5e4"></i>volume de ventes</span></div>';
    }
    function rendreTableau(C, Pr, A, P) {
      const dim = DIMS[S.dim] ? S.dim : 'site', D0 = DIMS[dim];
      const G = grp(C, D0.f), GP = grp(Pr, D0.f);
      let rows = Object.keys(G).map(k => ({ k, a: agr(G[k]), p: agr(GP[k] || []) }));
      const val = { lib: x => dim === 'mois' ? x.k : String(D0.lib(x.k)).toLowerCase(), n: x => x.a.n, part: x => x.a.n, ca_v: x => x.a.v('ca'), md_v: x => x.a.v('md'), pri_v: x => x.a.v('pri'), por_v: x => x.a.v('por'),
        mr_v: x => x.a.v('mr'), tx: x => x.a.tx == null ? -1e9 : x.a.tx, evo: x => x.p.n ? x.a.v('mr') - x.p.v('mr') : -1e12, mr: x => x.a.mr, neg: x => pc(x.a.neg, x.a.n), j: x => x.a.jm == null ? -1 : x.a.jm };
      const chrono = dim === 'mois' && S.triS === 'mr_v', kt = chrono ? 'lib' : (val[S.triS] ? S.triS : 'mr_v'), sens = chrono ? 1 : S.sensS;
      rows.sort((x, y) => { const a = val[kt](x), b = val[kt](y); return (a < b ? -1 : a > b ? 1 : 0) * sens; });
      const mx = Math.max(1, ...rows.map(x => Math.abs(x.a.v('mr'))));
      const th = (k, l, t) => '<th class="tri n' + (kt === k ? ' on' : '') + '" data-mg-tris="' + k + '"' + (t ? ' title="' + e(t) + '"' : '') + '>' + l + (kt === k ? (sens > 0 ? ' ▲' : ' ▼') : '') + '</th>';
      const sel = Array.isArray(S[D0.filtre]) ? S[D0.filtre] : [S[D0.filtre]];
      let h = '<section class="mg-card"><header class="mg-lh"><div><h3>Détail par ' + D0.l.toLowerCase() + '</h3><p>Montants par véhicule. « vs N-1 » : écart de marge réelle par véhicule avec la même période un an plus tôt. Un clic sur une ligne ajoute le filtre.</p></div>'
        + '<div class="mg-lh-d">' + seg([['site', 'Site'], ['vendeur', 'Vendeur'], ['modele', 'Modèle'], ['marque', 'Marque'], ['type', 'Type'], ['cat', 'Client'], ['duree', 'Durée de stock'], ['mois', 'Mois']], dim, 'mg-dim', 'petit')
        + '<button type="button" class="mg-btn" data-mg-xls-t>⇩ Excel</button></div></header>'
        + '<div class="mg-tw mg-tw-h"><table class="mg-t"><thead><tr><th class="tri' + (kt === 'lib' ? ' on' : '') + '" data-mg-tris="lib">' + D0.l + '</th>'
        + th('n', 'Ventes') + th('part', 'Part') + th('ca_v', 'Prix de vente') + th('md_v', 'Marge DMS') + th('pri_v', 'Primes') + th('por_v', 'Portage') + th('mr_v', 'Marge réelle')
        + th('tx', 'Taux', 'Marge réelle / prix de vente') + th('evo', 'vs N-1') + th('mr', 'Total') + th('neg', 'À perte') + th('j', 'Jours') + '</tr></thead><tbody>';
      rows.forEach(x => {
        const d = x.p.n ? x.a.v('mr') - x.p.v('mr') : null, v = x.a.v('mr'), on = sel.indexOf(String(x.k)) >= 0;
        h += '<tr class="mg-cl' + (on ? ' on' : '') + '" data-mg-filtre="' + D0.filtre + '" data-mg-filtrev="' + e(x.k) + '"><th>' + (dim === 'site' ? badge(x.k) : '') + e(D0.lib(x.k)) + '</th>'
          + '<td class="n">' + nf(x.a.n) + '</td><td class="n">' + pcT(pc(x.a.n, A.n)) + '</td><td class="n">' + eu(x.a.v('ca')) + '</td><td class="n' + (x.a.md < 0 ? ' neg' : '') + '">' + eu(x.a.v('md')) + '</td><td class="n">' + eu(x.a.v('pri')) + '</td><td class="n">' + eu(-x.a.v('por')) + '</td>'
          + '<td class="n b"><span class="mg-cb"><i class="' + (v < 0 ? 'n' : '') + '" style="width:' + Math.max(2, 100 * Math.abs(v) / mx).toFixed(0) + '%"></i><b class="' + (v < 0 ? 'neg' : '') + '">' + eu(v) + '</b></span></td>'
          + '<td class="n">' + pcT(x.a.tx == null ? null : Math.round(x.a.tx * 1000) / 10) + '</td>'
          + '<td class="n">' + (d == null ? '<small>–</small>' : '<span class="mg-pill ' + (d >= 0 ? 'v' : 'r') + '">' + sg(d) + '</span>') + '</td>'
          + '<td class="n">' + keu(x.a.mr) + '</td><td class="n">' + pcT(pc(x.a.neg, x.a.n)) + '</td><td class="n">' + (x.a.jm == null ? '–' : Math.round(x.a.jm) + ' j') + '</td></tr>';
      });
      const dT = P.n ? A.v('mr') - P.v('mr') : null;
      h += '</tbody><tfoot><tr><th>Total</th><td class="n">' + nf(A.n) + '</td><td class="n">100 %</td><td class="n">' + eu(A.v('ca')) + '</td><td class="n">' + eu(A.v('md')) + '</td><td class="n">' + eu(A.v('pri')) + '</td><td class="n">' + eu(-A.v('por')) + '</td><td class="n">' + eu(A.v('mr')) + '</td>'
        + '<td class="n">' + pcT(A.tx == null ? null : Math.round(A.tx * 1000) / 10) + '</td><td class="n">' + (dT == null ? '–' : sg(dT)) + '</td><td class="n">' + keu(A.mr) + '</td><td class="n">' + pcT(pc(A.neg, A.n)) + '</td><td class="n">' + (A.jm == null ? '–' : Math.round(A.jm) + ' j') + '</td></tr></tfoot></table></div></section>';
      return h;
    }
    function rendreListe() {
      let h = '<section class="mg-card mg-liste"><header class="mg-lh"><div><h3>Les ventes' + (det ? ' <small>' + nf(filtrees().length) + '</small>' : '') + '</h3><p>Une ligne par facture, avec tous les filtres ci-dessus. Les ventes « à vérifier » (prix de revient absent, montant anormal, marge supérieure à 50 % du prix) sont exclues sauf si « Plus de filtres › Inclure les ventes à vérifier » est coché.</p></div>';
      if (!det) {
        return h + '</header>' + (enCoursD ? '<div class="mg-vide"><span class="mg-spin"></span>Lecture des ventes…</div>' : errD ? '<div class="mg-vide">Les ventes n’ont pas pu être lues : ' + e(errD) + '</div>' : '<div class="mg-vide"><button type="button" class="mg-btn plein" data-mg-voir>Afficher les ventes de la période</button></div>') + '</section>';
      }
      const F = filtrees();
      h += '<div class="mg-lh-d">' + seg([['', 'Toutes'], ['perte', 'À perte'], ['portage', 'Portage > 500 €'], ['primes', 'Avec primes'], ['verif', 'À vérifier']], S.f || '', 'mg-fl', 'petit')
        + '<input type="search" class="mg-q" data-mg-q placeholder="Immat, VIN, client, vendeur, modèle, n° de facture…" value="' + e(S.q) + '">'
        + '<button type="button" class="mg-btn" data-mg-xls>⇩ Excel</button></div></header>';
      const cle = { df: x => x.df, mr: x => x.mr, md: x => x.md, por: x => x.por, pri: x => x.pri, j: x => x.j == null ? -1 : x.j, ca: x => x.ca, site: x => nomSite(x.s), vd: x => x.vn || '' }[S.tri] || (x => x.df);
      F.sort((a, b) => { const x = cle(a), y = cle(b); return (x < y ? -1 : x > y ? 1 : 0) * S.sens; });
      const nbP = Math.max(1, Math.ceil(F.length / S.taille)); if (S.pg >= nbP) S.pg = nbP - 1;
      const page = F.slice(S.pg * S.taille, (S.pg + 1) * S.taille);
      const th = (k, l, n2) => '<th class="tri' + (n2 ? ' n' : '') + (S.tri === k ? ' on' : '') + '" data-mg-tri="' + k + '">' + l + (S.tri === k ? (S.sens > 0 ? ' ▲' : ' ▼') : '') + '</th>';
      h += '<div class="mg-tw mg-tw-h"><table class="mg-t"><thead><tr>' + th('df', 'Facture') + '<th>Véhicule</th>' + th('site', 'Site') + th('vd', 'Vendeur') + '<th>Client</th>'
        + th('ca', 'Prix de vente', 1) + '<th class="n">Revient</th>' + th('md', 'Marge DMS', 1) + th('pri', 'Primes', 1) + th('j', 'Jours', 1) + th('por', 'Portage', 1) + th('mr', 'Marge réelle', 1) + '</tr></thead><tbody>'
        + (page.length ? page.map(x => '<tr' + (x.su ? ' class="mg-susp"' : '') + '><td><b>' + dFr(x.df) + '</b><small class="mg-sub">n° ' + e(x.doc) + ' · ' + e(x.tv) + '</small></td>'
            + '<td><b>' + e(x.immat || '') + '</b><small class="mg-sub">' + e(x.modele || x.mon || '') + '</small></td><td>' + badge(x.s) + e(nomSite(x.s)) + '</td><td>' + e(x.vn || '') + '</td>'
            + '<td>' + e(x.client || '') + '<small class="mg-sub">' + e(CAT[x.cat] || x.cat || '') + (x.su ? ' · <span class="mg-w">' + e(x.suLib) + '</span>' : '') + '</small></td>'
            + '<td class="n">' + eu(x.ca) + '</td><td class="n">' + eu(x.pr) + (x.ci ? '<small class="mg-sub">dont remise en état ' + eu(x.ci) + '</small>' : '') + '</td>'
            + '<td class="n' + (x.md < 0 ? ' neg' : '') + '">' + eu(x.md) + '</td><td class="n">' + (x.pri ? eu(x.pri) + '<small class="mg-sub">' + e(x.priLib || '') + '</small>' : '<small>–</small>') + '</td>'
            + '<td class="n">' + (x.j == null ? '<small>?</small>' : nf(x.j) + '<small class="mg-sub">depuis le ' + dFr(x.debut) + '</small>') + '</td>'
            + '<td class="n">' + (x.por ? eu(-x.por) : '<small>–</small>') + '</td><td class="n b' + (x.mr < 0 ? ' neg' : '') + '">' + eu(x.mr) + '</td></tr>').join('')
          : '<tr><td colspan="12" class="mg-vide">Aucune vente dans cette sélection.</td></tr>')
        + '</tbody></table></div>';
      if (F.length > S.taille || S.taille !== 50) h += pagination(F.length, nbP, S.pg, S.taille, 'mg-pg', 'mg-taille');
      return h + '</section>';
    }
    function filtrees() {
      const q = norm(S.q);
      return (det || []).filter(x => {
        const ok = passe(x) || (S.f === 'verif' && x.su && passe(Object.assign({}, x, { su: false })));
        if (!ok) return false;
        if (S.f === 'perte' && !(x.mr < 0)) return false;
        if (S.f === 'portage' && !(x.por > 500)) return false;
        if (S.f === 'primes' && !(x.pri > 0)) return false;
        if (S.f === 'verif' && !x.su) return false;
        if (q) { const t = norm([x.immat, x.vin, x.client, x.vn, x.modele, x.doc, nomSite(x.s)].join(' ')); if (!q.split(/\s+/).filter(Boolean).every(m => t.indexOf(m) >= 0)) return false; }
        return true;
      });
    }
    function pagination(n, nbP, pg, taille, cPg, cT) {
      const b = (i, lib, dis, on) => '<button type="button" class="mg-pg' + (on ? ' on' : '') + '"' + (dis ? ' disabled' : ' data-' + cPg + '="' + i + '"') + '>' + lib + '</button>';
      const nums = []; for (let i = 0; i < nbP; i++) if (i === 0 || i === nbP - 1 || Math.abs(i - pg) <= 2) nums.push(i); else if (nums[nums.length - 1] !== -1) nums.push(-1);
      return '<div class="mg-pag"><span>' + nf(pg * taille + 1) + '–' + nf(Math.min(n, (pg + 1) * taille)) + ' sur ' + nf(n) + '</span>'
        + '<div>' + b(pg - 1, '‹', pg === 0) + nums.map(i => i < 0 ? '<span>…</span>' : b(i, i + 1, false, i === pg)).join('') + b(pg + 1, '›', pg >= nbP - 1) + '</div>'
        + '<label>Lignes par page <select data-' + cT + '>' + [25, 50, 100, 200].map(x => '<option' + (taille === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></label></div>';
    }

    // ------------------------------------------------------------ STOCK
    const trAge = j => (T_DUREE.find(t => j >= t[1] && j <= t[2]) || T_DUREE[T_DUREE.length - 1])[0];
    function passeStock(x, sauf) {
      if (S.stTvs.length && sauf !== 'tv' && S.stTvs.indexOf(x.tv) < 0) return false;
      if (S.res && sauf !== 'res' && reseau(x.s) !== S.res) return false;
      if (S.sites.length && sauf !== 'site' && S.sites.indexOf(x.s) < 0) return false;
      if (S.stSts.length && sauf !== 'st' && S.stSts.indexOf(x.st) < 0) return false;
      if (S.stAge && sauf !== 'age' && trAge(x.j) !== S.stAge) return false;
      if (S.stPaye && sauf !== 'paye' && String(x.paye) !== S.stPaye) return false;
      return true;
    }
    function rendreStock() {
      if (enCoursS && !stk) return '<div class="mg-vide"><span class="mg-spin"></span>Lecture du stock archivé…</div>';
      if (errS && !stk) return '<div class="mg-vide">Le stock n’a pas pu être lu : ' + e(errS) + '<br><button type="button" class="mg-btn" data-mg-relire-s>Réessayer</button></div>';
      if (!stk) return '';
      const V = stk.v.filter(x => passeStock(x));
      const som = (a, k) => a.reduce((t, x) => t + x[k], 0);
      const audela = V.filter(x => x.cj > 0);
      const P = [];
      const add = (cle, v, lib) => P.push('<button type="button" class="mg-chip" data-mg-chip="' + e(cle) + '" data-mg-chipv="' + e(v) + '">' + lib + ' <span>×</span></button>');
      if (S.res) add('res', S.res, 'Réseau ' + (S.res === 'LEXUS' ? 'Lexus' : 'Toyota'));
      S.sites.forEach(v => add('sites', v, e(nomSite(v))));
      S.stSts.forEach(v => add('stSts', v, e(v)));
      if (S.stAge) add('stAge', S.stAge, 'Âge ' + e(libDuree(S.stAge)));
      if (S.stPaye) add('stPaye', S.stPaye, S.stPaye === 'true' ? 'Payé' : 'Non payé');
      let h = '<div class="mg-filtres"><div class="mg-fl1"><span class="mg-lbl">Type</span>' + toggles([['VN', 'VN'], ['VD', 'VD'], ['VO', 'VO']], S.stTvs, 'mg-sttv')
        + '<span class="mg-lbl">Réseau</span>' + seg([['', 'Tous'], ['TOYOTA', 'Toyota'], ['LEXUS', 'Lexus']], S.res, 'mg-res')
        + multi('stSites', 'Sites', options('stSites'), S.sites) + multi('stSts', 'Statuts', options('stSts'), S.stSts)
        + '<label class="mg-f"><span class="mg-lbl">Âge</span><select class="mg-sel" data-mg-stage><option value="">Tous</option>' + T_DUREE.map(t => '<option value="' + t[0] + '"' + (S.stAge === t[0] ? ' selected' : '') + '>' + t[3] + '</option>').join('') + '</select></label>'
        + '<label class="mg-f"><span class="mg-lbl">Payé</span><select class="mg-sel" data-mg-stpaye><option value="">Indifférent</option><option value="true"' + (S.stPaye === 'true' ? ' selected' : '') + '>Oui</option><option value="false"' + (S.stPaye === 'false' ? ' selected' : '') + '>Non</option></select></label>'
        + '</div>' + (P.length ? '<div class="mg-chips"><span class="mg-lbl">Filtres actifs</span>' + P.join('') + '<button type="button" class="mg-lien" data-mg-raz-s>Tout effacer</button></div>' : '') + '</div>';
      h += '<div class="mg-tiles">'
        + tuile('Véhicules en stock', nf(V.length), ['VN', 'VD', 'VO'].map(t => nf(V.filter(x => x.tv === t).length) + ' ' + t).join(' · '), '', '')
        + tuile('Valeur au prix de revient', keu(som(V, 'val')), 'âge moyen ' + (V.length ? Math.round(som(V, 'j') / V.length) : 0) + ' jours', '', '')
        + tuile('Portage cumulé', keu(som(V, 'cout')), 'depuis l’entrée de chaque véhicule, franchise déduite', exemple() ? 'warn' : '', '')
        + tuile('Coût par jour', eu(som(V, 'cj')), nf(audela.length) + ' véhicules au-delà de la franchise', audela.length ? 'crit' : 'ok', '')
        + tuile('Coût par mois', keu(som(V, 'cj') * 30), 'au rythme actuel, si rien n’est vendu', '', '')
        + tuile('Plus de 180 jours', nf(V.filter(x => x.j > 180).length), keu(som(V.filter(x => x.j > 180), 'val')) + ' immobilisés', V.some(x => x.j > 180) ? 'crit' : 'ok', '')
        + '</div>';
      h += '<div class="mg-g2 eq"><section class="mg-card"><header><h3>Pyramide des âges du stock</h3><p>Nombre de véhicules par ancienneté, par type. Un clic sur une tranche la filtre.</p></header>' + graphAges(stk.v.filter(x => passeStock(x, 'age'))) + '</section>'
        + '<section class="mg-card"><header><h3>Coût de portage par mois</h3><p>Sur la photo du stock archivée chaque jour depuis le 14/09/2026, avec les paramètres actuels ; mois incomplets ramenés au mois entier. Suit les filtres type, réseau et sites.</p></header>' + graphHisto() + '</section></div>';
      // Coût par jour par site (barres empilées)
      const parS = grp(V, x => x.s), ks = Object.keys(parS).sort((a, b) => som(parS[b], 'cj') - som(parS[a], 'cj'));
      const mx = Math.max(1, ...ks.map(k => som(parS[k], 'cj')));
      h += '<section class="mg-card"><header class="mg-lh"><div><h3>Par site</h3><p>Barre : coût de portage par jour, par type. Un clic sur un site le filtre.</p></div><div class="mg-lh-d"><div class="mg-leg">' + ['VN', 'VD', 'VO'].map(t => '<span><i style="background:' + CTV[t] + '"></i>' + t + '</span>').join('') + '</div></div></header>'
        + '<div class="mg-tw"><table class="mg-t"><thead><tr><th>Site</th><th>Coût par jour</th><th class="n">VN</th><th class="n">VD</th><th class="n">VO</th><th class="n">Valeur</th><th class="n">Âge moyen</th><th class="n">> 180 j</th><th class="n">Au-delà franchise</th><th class="n">Portage cumulé</th></tr></thead><tbody>'
        + ks.map(k => { const a = parS[k], on = S.sites.indexOf(k) >= 0;
          return '<tr class="mg-cl' + (on ? ' on' : '') + '" data-mg-filtre="sites" data-mg-filtrev="' + e(k) + '"><th>' + badge(k) + e(nomSite(k)) + '</th>'
            + '<td><span class="mg-stk" title="' + e(eu(som(a, 'cj')) + ' par jour') + '">' + ['VN', 'VD', 'VO'].map(t => { const v = som(a.filter(x => x.tv === t), 'cj'); return v ? '<i style="width:' + (100 * v / mx).toFixed(1) + '%;background:' + CTV[t] + '"></i>' : ''; }).join('') + '<b>' + eu(som(a, 'cj')) + '</b></span></td>'
            + ['VN', 'VD', 'VO'].map(t => '<td class="n">' + (nf(a.filter(x => x.tv === t).length) || '–') + '</td>').join('')
            + '<td class="n">' + keu(som(a, 'val')) + '</td><td class="n">' + Math.round(som(a, 'j') / a.length) + ' j</td><td class="n">' + nf(a.filter(x => x.j > 180).length) + '</td><td class="n">' + nf(a.filter(x => x.cj > 0).length) + '</td>'
            + '<td class="n b">' + eu(som(a, 'cout')) + '</td></tr>'; }).join('')
        + '</tbody><tfoot><tr><th>Total</th><td>' + eu(som(V, 'cj')) + ' / jour</td>' + ['VN', 'VD', 'VO'].map(t => '<td class="n">' + nf(V.filter(x => x.tv === t).length) + '</td>').join('') + '<td class="n">' + keu(som(V, 'val')) + '</td><td class="n">' + (V.length ? Math.round(som(V, 'j') / V.length) : 0) + ' j</td><td class="n">' + nf(V.filter(x => x.j > 180).length) + '</td><td class="n">' + nf(audela.length) + '</td><td class="n">' + eu(som(V, 'cout')) + '</td></tr></tfoot></table></div></section>';
      // Liste
      const q = norm(S.stQ);
      const L = V.filter(x => !q || norm([x.immat, x.vin, x.modele, nomSite(x.s), x.lieu, x.st].join(' ')).indexOf(q) >= 0);
      const cle = { cout: x => x.cout, cj: x => x.cj, j: x => x.j, val: x => x.val, site: x => nomSite(x.s) }[S.stTri] || (x => x.cout);
      L.sort((a, b) => { const x = cle(a), y = cle(b); return (x < y ? -1 : x > y ? 1 : 0) * S.stSens; });
      const nbP = Math.max(1, Math.ceil(L.length / 50)); if (S.stPg >= nbP) S.stPg = nbP - 1;
      const page = L.slice(S.stPg * 50, (S.stPg + 1) * 50);
      const th = (k, l, n2) => '<th class="tri' + (n2 ? ' n' : '') + (S.stTri === k ? ' on' : '') + '" data-mg-sttri="' + k + '">' + l + (S.stTri === k ? (S.stSens > 0 ? ' ▲' : ' ▼') : '') + '</th>';
      h += '<section class="mg-card"><header class="mg-lh"><div><h3>Les véhicules <small>' + nf(L.length) + '</small></h3><p>Triés par coût de portage cumulé ; un clic sur un en-tête change le tri.</p></div>'
        + '<div class="mg-lh-d"><input type="search" class="mg-q" data-mg-stq placeholder="Immat, VIN, modèle, lieu, statut…" value="' + e(S.stQ) + '">'
        + '<button type="button" class="mg-btn" data-mg-xls-s>⇩ Excel</button></div></header>'
        + '<div class="mg-tw mg-tw-h"><table class="mg-t"><thead><tr><th>Véhicule</th>' + th('site', 'Site') + '<th>Statut</th>' + th('j', 'Jours', 1) + th('val', 'Prix de revient', 1) + '<th>Payé</th>' + th('cout', 'Portage cumulé', 1) + th('cj', 'Coût / jour', 1) + '</tr></thead><tbody>'
        + (page.length ? page.map(x => '<tr><td><b>' + e(x.immat || '(sans immat.)') + '</b> <span class="mg-tt" style="background:' + CTV[x.tv] + '">' + e(x.tv) + '</span><small class="mg-sub">' + e(x.modele || '') + ' · ' + e(x.vin || '') + '</small></td><td>' + badge(x.s) + e(nomSite(x.s)) + (x.lieu ? '<small class="mg-sub">' + e(x.lieu) + '</small>' : '') + '</td><td>' + e(x.st) + '</td>'
          + '<td class="n' + (x.j > 180 ? ' neg' : '') + '">' + nf(x.j) + '<small class="mg-sub">depuis le ' + dFr(x.debut) + '</small></td><td class="n">' + eu(x.val) + '</td><td>' + (x.paye === true ? 'Oui' : x.paye === false ? 'Non' : '–') + '</td>'
          + '<td class="n b">' + eu(x.cout) + '</td><td class="n">' + (x.cj ? eu(x.cj) : '<small>en franchise</small>') + '</td></tr>').join('') : '<tr><td colspan="8" class="mg-vide">Aucun véhicule.</td></tr>')
        + '</tbody></table></div>' + (L.length > 50 ? pagination(L.length, nbP, S.stPg, 50, 'mg-stpg', 'mg-sttaille') : '') + '</section>';
      return h;
    }
    function graphAges(V) {
      const g = grp(V, x => trAge(x.j)), ks = T_DUREE.map(t => t[0]);
      const tot = ks.map(k => (g[k] || []).length), mx = Math.max(1, ...tot), sc = echelle(0, mx);
      const W = 420, H = 250, L = 40, R = 8, T = 18, B = 40, iw = W - L - R, ih = H - T - B;
      const y = v => T + ih * (sc.b - v) / (sc.b || 1), gw = iw / ks.length, bw = gw * 0.66;
      let s = '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Âges du stock">';
      sc.t.forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t).toFixed(1) + '" y2="' + y(t).toFixed(1) + '" stroke="#eef2f8"/><text x="' + (L - 5) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" class="ax">' + court(t) + '</text>'; });
      ks.forEach((k, i) => {
        const a = g[k] || [], x = L + gw * i + (gw - bw) / 2, on = S.stAge === k, dim = S.stAge && !on; let cum = 0;
        ['VN', 'VD', 'VO'].forEach(t => { const n = a.filter(v => v.tv === t).length; if (!n) return; const y1 = y(cum + n), y2 = y(cum); s += '<rect x="' + x.toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (y2 - y1).toFixed(1) + '" fill="' + CTV[t] + '" opacity="' + (dim ? 0.35 : 1) + '"/>'; cum += n; });
        if (a.length) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y(a.length) - 4).toFixed(1) + '" text-anchor="middle" class="val sm">' + nf(a.length) + '</text>';
        s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - B + 14) + '" text-anchor="middle" class="ax sm' + (on ? ' on' : '') + '">' + e(T_DUREE[i][3].replace(' à ', '–').replace('plus d’un an', '> 1 an').replace('181 j–1 an', '181–365 j')) + '</text>';
        const cout = a.reduce((t, v) => t + v.cout, 0), val = a.reduce((t, v) => t + v.val, 0), cj = a.reduce((t, v) => t + v.cj, 0);
        s += '<rect class="hit" x="' + (L + gw * i).toFixed(1) + '" y="' + T + '" width="' + gw.toFixed(1) + '" height="' + (ih + 16) + '" data-mg-stage-c="' + k + '" data-tt="' + e('Stock ' + T_DUREE[i][3] + '\n' + nf(a.length) + ' véhicules · ' + ['VN', 'VD', 'VO'].map(t => nf(a.filter(v => v.tv === t).length) + ' ' + t).join(', ') + '\nValeur ' + keu(val) + '\nPortage cumulé ' + keu(cout) + ' · ' + eu(cj) + ' par jour') + '"/>';
      });
      return s + '</svg><div class="mg-leg">' + ['VN', 'VD', 'VO'].map(t => '<span><i style="background:' + CTV[t] + '"></i>' + t + '</span>').join('') + '</div>';
    }
    function graphHisto() {
      const H0 = stk.histo.filter(x => (!S.stTvs.length || S.stTvs.indexOf(x.tv) >= 0) && (!S.res || reseau(x.s) === S.res) && (!S.sites.length || S.sites.indexOf(x.s) >= 0));
      const ms = [...new Set(stk.histo.map(x => x.m))].sort();
      if (!ms.length) return '<div class="mg-vide">Archive vide.</div>';
      const g = grp(H0, x => x.m), tot = ms.map(m => (g[m] || []).reduce((t, x) => t + x.cout, 0)), sc = echelle(0, Math.max(1, ...tot));
      const W = 420, H = 250, L = 50, R = 8, T = 18, B = 30, iw = W - L - R, ih = H - T - B;
      const y = v => T + ih * (sc.b - v) / (sc.b || 1), gw = iw / ms.length, bw = Math.min(46, gw * 0.6);
      let s = '<svg class="mg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Coût de portage par mois">';
      sc.t.forEach(t => { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t).toFixed(1) + '" y2="' + y(t).toFixed(1) + '" stroke="#eef2f8"/><text x="' + (L - 5) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" class="ax">' + court(t) + '</text>'; });
      ms.forEach((m, i) => {
        const a = g[m] || [], x = L + gw * i + (gw - bw) / 2; let cum = 0;
        ['VN', 'VD', 'VO'].forEach(t => { const v = a.filter(z => z.tv === t).reduce((s2, z) => s2 + z.cout, 0); if (!v) return; const y1 = y(cum + v), y2 = y(cum); s += '<rect x="' + x.toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (y2 - y1).toFixed(1) + '" fill="' + CTV[t] + '"/>'; cum += v; });
        if (tot[i]) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y(tot[i]) - 4).toFixed(1) + '" text-anchor="middle" class="val sm">' + court(tot[i]) + ' €</text>';
        s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" class="ax">' + libMois(m) + '</text>';
        const jours = Math.max(0, ...a.map(z => z.jours)), nb = a.reduce((t, z) => t + z.nb, 0), val = a.reduce((t, z) => t + z.val, 0);
        s += '<rect class="hit" x="' + (L + gw * i).toFixed(1) + '" y="' + T + '" width="' + gw.toFixed(1) + '" height="' + ih + '" data-tt="' + e(libMois(m) + '\nPortage ' + eu(tot[i]) + '\n' + ['VN', 'VD', 'VO'].map(t => t + ' ' + eu(a.filter(z => z.tv === t).reduce((s2, z) => s2 + z.cout, 0))).join(' · ') + '\nStock moyen ' + nf(nb) + ' véhicules, ' + keu(val) + '\n' + jours + ' jours archivés') + '"/>';
      });
      return s + '</svg><div class="mg-leg">' + ['VN', 'VD', 'VO'].map(t => '<span><i style="background:' + CTV[t] + '"></i>' + t + '</span>').join('') + '</div>';
    }

    // ------------------------------------------------------------ PARAMÈTRES ET SIMULATION
    function rendreParams() {
      const P = params();
      let h = '<section class="mg-card"><header><h3>Paramètres du coût de portage</h3><p>Coût de portage d’un véhicule = prix de revient × taux annuel × (jours depuis la date de départ − jours de franchise) ÷ 365. '
        + 'Les valeurs « exemple » sont provisoires : la direction financière du groupe les remplace ici. Chaque modification est historisée et recalcule aussitôt tous les écrans.</p></header>';
      if (msgParam) h += '<div class="mg-msg">' + e(msgParam) + '</div>';
      h += '<div class="mg-tw"><table class="mg-t"><thead><tr><th>Type</th><th>Départ du portage</th><th class="n">Franchise</th><th class="n">Taux annuel</th><th>Commentaire</th><th>Mis à jour</th><th></th></tr></thead><tbody>';
      P.forEach(p => {
        if (S.edit === p.type) {
          h += '<tr data-mg-form="' + e(p.type) + '"><th>' + e(TV[p.type] || p.type) + '</th><td><select class="mg-sel" name="base">' + Object.keys(BASE).map(b => '<option value="' + b + '"' + (p.base === b ? ' selected' : '') + '>' + BASE[b] + '</option>').join('') + '</select></td>'
            + '<td class="n"><input class="mg-in" name="franchise" type="number" min="0" max="730" value="' + e(p.franchise) + '"> j</td>'
            + '<td class="n"><input class="mg-in" name="taux" type="text" inputmode="decimal" value="' + e(String(Math.round(Number(p.taux) * 10000) / 100).replace('.', ',')) + '"> %</td>'
            + '<td><input class="mg-in large" name="commentaire" type="text" value="' + e(p.exemple ? '' : (p.commentaire || '')) + '" placeholder="Source : contrat de financement, décision…"></td><td></td>'
            + '<td><button type="button" class="mg-btn plein" data-mg-save="' + e(p.type) + '">Enregistrer</button> <button type="button" class="mg-btn" data-mg-annuler>Annuler</button></td></tr>';
        } else {
          h += '<tr><th><span class="mg-tt" style="background:' + CTV[p.type] + '">' + e(p.type) + '</span> ' + e(TV[p.type] || p.type) + (p.exemple ? ' <span class="mg-ex">exemple</span>' : '') + '</th><td>' + e(BASE[p.base] || p.base) + '</td><td class="n">' + nf(p.franchise) + ' j</td>'
            + '<td class="n">' + (Math.round(Number(p.taux) * 10000) / 100).toLocaleString('fr-FR') + ' %</td><td>' + e(p.commentaire || '') + '</td>'
            + '<td>' + (p.exemple ? '<small>valeur d’exemple</small>' : e(hFr(p.le)) + (p.par ? '<small class="mg-sub">' + e(p.par) + '</small>' : '')) + '</td>'
            + '<td><button type="button" class="mg-btn" data-mg-edit="' + e(p.type) + '">Modifier</button></td></tr>';
        }
      });
      h += '</tbody></table></div></section>';
      h += rendreSimulation();
      h += '<section class="mg-card"><header><h3>Comment la marge réelle est calculée</h3></header><ul class="mg-ul">'
        + '<li><b>Marge du DMS</b> : marge nette de la facture dans DBS (prix de vente net − prix de revient − remise en état), plus la marge des options pour les VN et VD.</li>'
        + '<li><b>Primes perçues</b> : relevés Toyota rattachés à la vente par le VIN : AMC pour les VN, labels et TIS pour les VO. Les relevés Lexus ne donnent pas de montant par véhicule.</li>'
        + '<li><b>Portage</b> : depuis la date de facture fournisseur (VN) ou d’entrée en stock (VO, VD) jusqu’à la facture de vente, avec les paramètres ci-dessus.</li>'
        + '<li><b>Produits additionnels</b> (packs, accessoires, aménagements) : coût d’achat absent du DMS, montrés en chiffre d’affaires, hors marge. Débours (carte grise, taxes, frais d’envoi) exclus. Commissions de financement non disponibles par véhicule.</li>'
        + '<li><b>Ventes à vérifier</b> : prix de revient absent, montant de vente inférieur à 1 000 € ou marge supérieure à 50 % du prix ; exclues des totaux par défaut.</li></ul></section>';
      return h;
    }
    function rendreSimulation() {
      const P = params(); if (!P.length) return '';
      if (!S.sim) { S.sim = {}; P.forEach(p => { S.sim[p.type] = { taux: Number(p.taux), fr: Number(p.franchise) }; }); }
      const P0 = prmDe(P), P1 = prmDe(P, S.sim);
      let h = '<section class="mg-card"><header><h3>Simulateur</h3><p>Testez d’autres taux ou franchises : l’impact est calculé sur les ventes de la période et les filtres de l’onglet « Marge par vente », et sur le stock actuel. Rien n’est enregistré tant que vous ne cliquez pas sur « Appliquer ».</p></header>';
      if (msgSim) h += '<div class="mg-msg">' + e(msgSim) + '</div>';
      h += '<div class="mg-sim">';
      ['VN', 'VD', 'VO'].forEach(t => {
        if (!S.sim[t]) return;
        const s = S.sim[t], ch = Math.abs(s.taux - P0[t].taux) > 1e-9 || s.fr !== P0[t].fr;
        h += '<div class="mg-simc' + (ch ? ' ch' : '') + '"><div class="mg-simt"><span class="mg-tt" style="background:' + CTV[t] + '">' + t + '</span> ' + e(TV[t]) + (ch ? ' <small>modifié</small>' : '') + '</div>'
          + '<label>Taux annuel <b>' + (Math.round(s.taux * 10000) / 100).toLocaleString('fr-FR') + ' %</b><input type="range" min="0" max="12" step="0.25" value="' + (s.taux * 100) + '" data-mg-simtaux="' + t + '"></label>'
          + '<label>Franchise <b>' + nf(s.fr) + ' j</b><input type="range" min="0" max="365" step="5" value="' + s.fr + '" data-mg-simfr="' + t + '"></label>'
          + '<small>En vigueur : ' + (Math.round(P0[t].taux * 10000) / 100).toLocaleString('fr-FR') + ' %, ' + nf(P0[t].fr) + ' j</small></div>';
      });
      h += '</div>';
      if (D) {
        const C = courant();
        const rows = ['VN', 'VD', 'VO'].map(t => { const a = C.filter(x => x.tv === t); const p0 = a.reduce((s, x) => s + portage(x.pr, x.j, P0[t]), 0), p1 = a.reduce((s, x) => s + portage(x.pr, x.j, P1[t]), 0); const md = a.reduce((s, x) => s + x.md + x.pri, 0); return { t, n: a.length, p0, p1, m0: md - p0, m1: md - p1 }; }).filter(r => r.n);
        const T0 = rows.reduce((s, r) => s + r.p0, 0), T1 = rows.reduce((s, r) => s + r.p1, 0), M0 = rows.reduce((s, r) => s + r.m0, 0), M1 = rows.reduce((s, r) => s + r.m1, 0), N = rows.reduce((s, r) => s + r.n, 0);
        h += '<h4 class="mg-h4">Ventes de la période (' + nf(N) + ' ventes, filtres de l’onglet « Marge par vente »)</h4><div class="mg-tw"><table class="mg-t"><thead><tr><th>Type</th><th class="n">Ventes</th><th class="n">Portage actuel</th><th class="n">Portage simulé</th><th class="n">Écart</th><th class="n">Marge réelle / véh. actuelle</th><th class="n">simulée</th></tr></thead><tbody>'
          + rows.map(r => '<tr><th>' + e(TV[r.t]) + '</th><td class="n">' + nf(r.n) + '</td><td class="n">' + keu(r.p0) + '</td><td class="n">' + keu(r.p1) + '</td><td class="n"><span class="mg-pill ' + (r.p1 <= r.p0 ? 'v' : 'r') + '">' + sg(r.p1 - r.p0) + '</span></td><td class="n">' + eu(r.m0 / r.n) + '</td><td class="n b">' + eu(r.m1 / r.n) + '</td></tr>').join('')
          + '</tbody><tfoot><tr><th>Total</th><td class="n">' + nf(N) + '</td><td class="n">' + keu(T0) + '</td><td class="n">' + keu(T1) + '</td><td class="n">' + sg(T1 - T0) + '</td><td class="n">' + eu(N ? M0 / N : null) + '</td><td class="n">' + eu(N ? M1 / N : null) + '</td></tr></tfoot></table></div>';
      } else h += '<div class="mg-vide">Ouvrez l’onglet « Marge par vente » pour simuler l’impact sur les ventes.</div>';
      if (stk) {
        const V = stk.v;
        const cj = P => V.reduce((s, x) => { const p = P[x.tv]; return s + (p && x.j > p.fr ? x.val * p.taux / 365 : 0); }, 0);
        const c0 = cj(P0), c1 = cj(P1);
        h += '<h4 class="mg-h4">Stock actuel (' + nf(V.length) + ' véhicules)</h4><div class="mg-kv"><span>Coût par jour actuel <b>' + eu(c0) + '</b></span><span>simulé <b>' + eu(c1) + '</b></span><span>Écart sur un mois <b class="' + (c1 > c0 ? 'neg' : '') + '">' + sg((c1 - c0) * 30) + '</b></span><span>sur un an <b class="' + (c1 > c0 ? 'neg' : '') + '">' + sg((c1 - c0) * 365) + '</b></span></div>';
      }
      h += '<div class="mg-simb"><button type="button" class="mg-btn" data-mg-simraz>Revenir aux valeurs en vigueur</button><button type="button" class="mg-btn plein" data-mg-simok>Appliquer ces valeurs</button></div></section>';
      return h;
    }
    async function appliquerSim() {
      const P = params(); let n = 0;
      try {
        for (const p of P) {
          const s = S.sim && S.sim[p.type]; if (!s) continue;
          if (Math.abs(s.taux - Number(p.taux)) < 1e-9 && s.fr === Number(p.franchise)) continue;
          await enregistrerParam(p.type, p.base, s.fr, Math.round(s.taux * 10000) / 10000, 'Valeur fixée depuis le simulateur'); n++;
        }
        msgSim = n ? n + ' type(s) mis à jour : marges et stock recalculés.' : 'Aucune valeur modifiée.';
        calculer(); calculerStock(); S.sim = null; rendre();
      } catch (x) { msgSim = 'Enregistrement impossible : ' + ((x && x.message) || String(x)); rendre(); }
    }

    // ------------------------------------------------------------ Liens
    function lier() {
      const on = (sel, ev, fn) => host.querySelectorAll(sel).forEach(el => el.addEventListener(ev, x => fn(el, x)));
      const versListe = () => { const x = host.querySelector('.mg-liste'); if (x && x.scrollIntoView) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      on('[data-mg-onglet]', 'click', b => {
        S.onglet = b.getAttribute('data-mg-onglet'); msgParam = ''; msgSim = ''; S.pop = '';
        if (S.onglet === 'stock' && !stk && !enCoursS) chargerStock();
        if (S.onglet === 'params') { if (!D && !enCours) charger(); if (!stk && !enCoursS) chargerStock(); }
        rendre();
      });
      on('[data-mg-relire]', 'click', () => charger());
      on('[data-mg-relire-s]', 'click', () => chargerStock());
      on('[data-mg-per]', 'change', el => { S.per = el.value; if (S.per === 'libre' && !S.deb) { const [a, b] = periode(); S.deb = a; S.fin = b; } S.pg = 0; S.mois = ''; charger(); });
      const db = host.querySelector('[data-mg-deb]'), fi = host.querySelector('[data-mg-fin]');
      [db, fi].forEach(x => x && x.addEventListener('change', () => { S.deb = db.value; S.fin = fi.value; if (S.deb && S.fin && S.deb <= S.fin) { S.pg = 0; S.mois = ''; charger(); } }));
      on('[data-mg-tv]', 'click', b => { basculer('tvs', b.getAttribute('data-mg-tv')); rendre(); });
      on('[data-mg-sttv]', 'click', b => { basculer('stTvs', b.getAttribute('data-mg-sttv')); rendre(); });
      on('[data-mg-cat]', 'click', b => { basculer('cats', b.getAttribute('data-mg-cat')); rendre(); });
      on('[data-mg-res]', 'click', b => { S.res = b.getAttribute('data-mg-res'); if (S.res) S.sites = S.sites.filter(s => reseau(s) === S.res); S.pg = 0; S.stPg = 0; rendre(); });
      on('[data-mg-plus]', 'click', () => { S.plus = !S.plus; rendre(); });
      on('[data-mg-duree]', 'change', el => { S.duree = el.value; S.pg = 0; rendre(); });
      on('[data-mg-mt]', 'change', el => { S.mt = el.value; S.pg = 0; rendre(); });
      on('[data-mg-paye]', 'change', el => { S.paye = el.value; S.pg = 0; rendre(); });
      on('[data-mg-susp]', 'change', el => { S.susp = el.checked; S.pg = 0; rendre(); });
      on('[data-mg-stage]', 'change', el => { S.stAge = el.value; S.stPg = 0; rendre(); });
      on('[data-mg-stpaye]', 'change', el => { S.stPaye = el.value; S.stPg = 0; rendre(); });
      on('[data-mg-chip]', 'click', b => { const c = b.getAttribute('data-mg-chip'), v = b.getAttribute('data-mg-chipv'); if (Array.isArray(S[c])) S[c] = S[c].filter(x => x !== v); else S[c] = ''; S.pg = 0; S.stPg = 0; rendre(); });
      on('[data-mg-raz]', 'click', () => { S.res = ''; S.sites = []; S.vds = []; S.mos = []; S.mqs = []; S.duree = ''; S.mt = ''; S.mois = ''; S.paye = ''; S.pg = 0; rendre(); });
      on('[data-mg-raz-s]', 'click', () => { S.res = ''; S.sites = []; S.stSts = []; S.stAge = ''; S.stPaye = ''; S.stPg = 0; rendre(); });
      // Listes déroulantes à cases
      on('[data-mg-pop]', 'click', (b, ev) => { ev.stopPropagation(); const id = b.getAttribute('data-mg-pop'); S.pop = S.pop === id ? '' : id; S.popQ = ''; rendre(); const q = host.querySelector('[data-mg-popq]'); if (q) q.focus(); });
      on('.mg-ddp', 'click', (el, ev) => ev.stopPropagation());
      on('[data-mg-popq]', 'input', el => { S.popQ = el.value; clearTimeout(tSaisie); tSaisie = setTimeout(() => { rendre(); const i2 = host.querySelector('[data-mg-popq]'); if (i2) { i2.focus(); const n = i2.value.length; try { i2.setSelectionRange(n, n); } catch (x) { } } }, 180); });
      on('[data-mg-popv]', 'change', el => { const id = el.getAttribute('data-mg-popv'), k = POPS[id], v = el.value; S[k] = S[k].filter(x => x !== v); if (el.checked) S[k].push(v); S.pg = 0; S.stPg = 0; rendre(); });
      on('[data-mg-popall]', 'click', b => { const id = b.getAttribute('data-mg-popall'), k = POPS[id], q = norm(S.popQ); options(id).filter(o => !q || norm(o.l).indexOf(q) >= 0).forEach(o => { if (S[k].indexOf(String(o.v)) < 0) S[k].push(String(o.v)); }); S.pg = 0; rendre(); });
      on('[data-mg-popnone]', 'click', b => { S[POPS[b.getAttribute('data-mg-popnone')]] = []; S.pg = 0; rendre(); });
      // Graphiques et tableaux qui filtrent
      on('[data-mg-mois]', 'click', b => { basculer('mois', b.getAttribute('data-mg-mois')); rendre(); });
      on('[data-mg-mt]', 'click', b => { if (b.tagName === 'SELECT') return; basculer('mt', b.getAttribute('data-mg-mt')); rendre(); });
      on('[data-mg-duree-c]', 'click', b => { basculer('duree', b.getAttribute('data-mg-duree-c')); rendre(); });
      on('[data-mg-stage-c]', 'click', b => { basculer('stAge', b.getAttribute('data-mg-stage-c')); rendre(); });
      on('[data-mg-filtre]', 'click', b => { basculer(b.getAttribute('data-mg-filtre'), b.getAttribute('data-mg-filtrev')); rendre(); });
      on('[data-mg-metr]', 'click', b => { S.metr = b.getAttribute('data-mg-metr'); rendre(); });
      on('[data-mg-mode]', 'click', b => { S.mode = b.getAttribute('data-mg-mode'); rendre(); });
      on('[data-mg-cdim]', 'click', b => { S.cdim = b.getAttribute('data-mg-cdim'); S.tout = false; rendre(); });
      on('[data-mg-tout]', 'click', () => { S.tout = !S.tout; rendre(); });
      on('[data-mg-dim]', 'click', b => { S.dim = b.getAttribute('data-mg-dim'); rendre(); });
      on('[data-mg-tris]', 'click', t => { const k = t.getAttribute('data-mg-tris'); if (S.triS === k) S.sensS = -S.sensS; else { S.triS = k; S.sensS = k === 'lib' ? 1 : -1; } rendre(); });
      // Liste des ventes
      on('[data-mg-voir]', 'click', () => chargerDetail());
      on('[data-mg-fl]', 'click', b => { S.f = b.getAttribute('data-mg-fl'); S.pg = 0; rendre(); });
      on('[data-mg-tri]', 'click', t => { const k = t.getAttribute('data-mg-tri'); if (S.tri === k) S.sens = -S.sens; else { S.tri = k; S.sens = (k === 'site' || k === 'vd') ? 1 : -1; } rendre(); });
      on('[data-mg-pg]', 'click', b => { S.pg = Number(b.getAttribute('data-mg-pg')) || 0; rendre(); versListe(); });
      on('[data-mg-taille]', 'change', el => { S.taille = Number(el.value) || 50; S.pg = 0; rendre(); });
      on('[data-mg-q]', 'input', el => { S.q = el.value; S.pg = 0; clearTimeout(tSaisie); tSaisie = setTimeout(() => { rendre(); const i2 = host.querySelector('[data-mg-q]'); if (i2) { i2.focus(); const n = i2.value.length; try { i2.setSelectionRange(n, n); } catch (x) { } } }, 250); });
      // Stock
      on('[data-mg-sttri]', 'click', t => { const k = t.getAttribute('data-mg-sttri'); if (S.stTri === k) S.stSens = -S.stSens; else { S.stTri = k; S.stSens = k === 'site' ? 1 : -1; } rendre(); });
      on('[data-mg-stpg]', 'click', b => { S.stPg = Number(b.getAttribute('data-mg-stpg')) || 0; rendre(); });
      on('[data-mg-stq]', 'input', el => { S.stQ = el.value; S.stPg = 0; clearTimeout(tSaisie); tSaisie = setTimeout(() => { rendre(); const i2 = host.querySelector('[data-mg-stq]'); if (i2) { i2.focus(); const n = i2.value.length; try { i2.setSelectionRange(n, n); } catch (x) { } } }, 250); });
      // Paramètres et simulation
      on('[data-mg-edit]', 'click', b => { S.edit = b.getAttribute('data-mg-edit'); msgParam = ''; rendre(); });
      on('[data-mg-annuler]', 'click', () => { S.edit = ''; rendre(); });
      on('[data-mg-save]', 'click', b => enregistrerLigne(b.getAttribute('data-mg-save')));
      on('[data-mg-simtaux]', 'input', el => { const t = el.getAttribute('data-mg-simtaux'); S.sim[t].taux = Number(el.value) / 100; msgSim = ''; majSim(el); });
      on('[data-mg-simfr]', 'input', el => { const t = el.getAttribute('data-mg-simfr'); S.sim[t].fr = Number(el.value); msgSim = ''; majSim(el); });
      on('[data-mg-simraz]', 'click', () => { S.sim = null; msgSim = ''; rendre(); });
      on('[data-mg-simok]', 'click', () => appliquerSim());
      // Infobulle
      const tip = host.querySelector('[data-mg-tip]'), root = host.querySelector('.mg-root');
      if (tip && root) {
        root.addEventListener('mousemove', ev => {
          const t = ev.target && ev.target.closest ? ev.target.closest('[data-tt]') : null;
          if (!t) { tip.style.display = 'none'; return; }
          tip.innerHTML = e(t.getAttribute('data-tt')).replace(/\n/g, '<br>'); tip.style.display = 'block';
          const W = (doc.defaultView || window).innerWidth || 1200, x = ev.clientX + 14, w = tip.offsetWidth || 220;
          tip.style.left = (x + w > W - 8 ? ev.clientX - w - 14 : x) + 'px'; tip.style.top = (ev.clientY + 14) + 'px';
        });
        root.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
      }
      // Fermeture des listes déroulantes au clic ailleurs
      const w = doc.defaultView || window;
      w.__mgRendre = () => { if (S.pop) { S.pop = ''; rendre(); } };
      if (!w.__mgDocClic) { w.__mgDocClic = true; doc.addEventListener('click', ev => { if (ev.target && ev.target.closest && ev.target.closest('.mg-dd')) return; if (w.__mgRendre) w.__mgRendre(); }); }
      // Exports
      const exp = async (b, rows, nom, feuille) => {
        if (!rows.length) return;
        const lib = b.textContent; b.disabled = true; b.textContent = '⇩ Export…';
        try { await telechargerXlsx(rows, nom, feuille); } catch (x) { console.error('[perf] export marges', x); } finally { b.disabled = false; b.textContent = lib; }
      };
      on('[data-mg-xls]', 'click', b => exp(b, filtrees().map(x => ({
        'Date de facture': x.df, 'N° facture': x.doc, 'Type': x.tv, 'Site': nomSite(x.s), 'Vendeur': x.vn || '', 'Immatriculation': x.immat || '', 'VIN': x.vin || '', 'Marque': x.mqn, 'Modèle': x.mon, 'Version': x.modele || '',
        'Client': x.client || '', 'Catégorie client': CAT[x.cat] || x.cat || '', 'Prix de vente net HT': x.ca, 'Prix de revient': x.pr, 'dont remise en état': x.ci, 'Marge du DMS': x.md,
        'Primes perçues': x.pri, 'Détail des primes': x.priLib || '', 'Début du portage': x.debut || '', 'Jours de stock': x.j == null ? '' : x.j, 'Coût de portage': Math.round(x.por * 100) / 100,
        'Marge réelle': Math.round(x.mr * 100) / 100, 'CA produits additionnels': x.prod, 'Débours': x.deb, 'Stock payé': x.pa === true ? 'Oui' : x.pa === false ? 'Non' : '', 'À vérifier': x.suLib || ''
      })), 'marges_ventes_' + periode().join('_') + '.xlsx', 'Marges'));
      on('[data-mg-xls-t]', 'click', b => {
        const dim = DIMS[S.dim] ? S.dim : 'site', D0 = DIMS[dim], C = courant(), G = grp(C, D0.f), GP = grp(precedent(), D0.f);
        exp(b, Object.keys(G).map(k => { const a = agr(G[k]), p = agr(GP[k] || []); return { [D0.l]: D0.lib(k), 'Ventes': a.n, 'Prix de vente moyen': Math.round(a.v('ca')), 'Marge DMS / véh.': Math.round(a.v('md')), 'Primes / véh.': Math.round(a.v('pri')),
          'Portage / véh.': Math.round(a.v('por')), 'Marge réelle / véh.': Math.round(a.v('mr')), 'Taux de marge réelle': a.tx == null ? '' : Math.round(a.tx * 1000) / 1000, 'Marge réelle / véh. N-1': p.n ? Math.round(p.v('mr')) : '',
          'Marge réelle totale': Math.round(a.mr), 'Ventes à perte': a.neg, 'Jours de stock moyens': a.jm == null ? '' : Math.round(a.jm) }; }), 'marges_par_' + dim + '_' + periode().join('_') + '.xlsx', 'Marges');
      });
      on('[data-mg-xls-s]', 'click', b => exp(b, stk.v.filter(x => passeStock(x)).map(x => ({
        'Type': x.tv, 'Statut': x.st, 'Site': nomSite(x.s), 'Lieu de stockage': x.lieu || '', 'Immatriculation': x.immat || '', 'VIN': x.vin || '', 'Véhicule': x.modele || '',
        'Début du portage': x.debut, 'Jours': x.j, 'Prix de revient': x.val, 'Stock payé': x.paye === true ? 'Oui' : x.paye === false ? 'Non' : '', 'Portage cumulé': Math.round(x.cout * 100) / 100, 'Coût par jour': Math.round(x.cj * 100) / 100
      })), 'portage_stock_' + (stk.jour || iso(new Date())) + '.xlsx', 'Portage'));
    }
    let tSim = null;
    function majSim(el) {
      const lab = el.parentNode && el.parentNode.querySelector('b');
      if (lab) { const t = el.getAttribute('data-mg-simtaux'); lab.textContent = t ? (Number(el.value)).toLocaleString('fr-FR') + ' %' : nf(el.value) + ' j'; }
      clearTimeout(tSim); tSim = setTimeout(() => { const n = el.getAttribute('data-mg-simtaux') ? 'data-mg-simtaux' : 'data-mg-simfr', t = el.getAttribute(n); rendre(); const r = host.querySelector('[' + n + '="' + t + '"]'); if (r) r.focus(); }, 220);
    }

    function injecterCss() {
      if (doc.getElementById('mg-css-86')) return;
      const vieux = doc.getElementById('mg-css'); if (vieux) vieux.remove();
      const st = doc.createElement('style'); st.id = 'mg-css-86';
      st.textContent = `
.mg-root{font-size:13px;color:#1c2b45;line-height:1.45;position:relative}
.mg-root *{box-sizing:border-box}
.mg-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-bottom:10px}
.mg-tabs{display:flex;gap:6px;flex-wrap:wrap}
.mg-tabs button{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:999px;padding:7px 16px;font:inherit;font-weight:800;cursor:pointer}
.mg-tabs button.on{background:#1F4A85;border-color:#1F4A85;color:#fff}
.mg-maj{margin-left:auto;font-size:11.5px;color:#7a8aa3}
.mg-ex{display:inline-block;background:#fdf1d8;color:#6b4500;border-radius:999px;padding:0 7px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;vertical-align:1px}
.mg-alerte{background:#fdf1d8;border:1px solid #fac055;color:#6b4500;border-radius:10px;padding:8px 12px;margin-bottom:12px;font-size:12.5px}
.mg-msg{background:#e3f5f0;color:#0a3d33;border-radius:8px;padding:7px 12px;margin-bottom:10px;font-weight:700}
.mg-filtres{position:sticky;top:0;z-index:5;background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:10px 14px;margin-bottom:12px;box-shadow:0 4px 14px rgba(31,74,133,.07);display:flex;flex-direction:column;gap:8px}
.mg-fl1,.mg-fl2,.mg-fl3{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center}
.mg-fl3{padding-top:8px;border-top:1px dashed #e3e9f3}
.mg-f{display:inline-flex;gap:6px;align-items:center}
.mg-sep{width:1px;height:22px;background:#e3e9f3;margin:0 2px}
.mg-lbl{font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8b99b0}
.mg-seg{display:inline-flex;border:1px solid #acc5e4;border-radius:8px;overflow:hidden;flex-wrap:wrap}
.mg-seg button{border:0;background:#fff;padding:6px 11px;font:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer}
.mg-seg button+button{border-left:1px solid #acc5e4}
.mg-seg button.on{background:#2a5ea9;color:#fff}
.mg-seg.petit button{padding:4px 9px;font-size:11.5px}
.mg-tg{display:inline-flex;gap:4px;flex-wrap:wrap}
.mg-tg button{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:999px;padding:4px 11px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.mg-tg button.on{background:#e8eff8;border-color:#2a5ea9;color:#1F4A85;box-shadow:inset 0 0 0 1px #2a5ea9}
.mg-tg button.on::before{content:'✓ ';font-weight:800}
.mg-sel,.mg-in{border:1px solid #acc5e4;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;color:#1F4A85;background:#fff}
.mg-in{width:80px;text-align:right}.mg-in.large{width:100%;text-align:left;font-weight:500}
.mg-dates{font-size:12px;color:#4a6a8a;font-weight:700}
.mg-ck{display:inline-flex;gap:5px;align-items:center;font-size:12px;font-weight:700;color:#6b4500;cursor:pointer}
.mg-lien{border:0;background:none;color:#2a5ea9;font:inherit;font-size:12px;font-weight:800;cursor:pointer;padding:4px 6px;text-decoration:underline;text-underline-offset:2px}
.mg-dd{position:relative;display:inline-block}
.mg-ddb{border:1px solid #acc5e4;background:#fff;color:#1F4A85;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.mg-ddb i{font-style:normal;color:#7a8aa3;font-size:10px}
.mg-ddb b{display:inline-block;background:#2a5ea9;color:#fff;border-radius:999px;padding:0 6px;font-size:10.5px;margin-left:2px}
.mg-ddb.act{border-color:#2a5ea9;background:#f4f8fd}
.mg-ddp{position:absolute;z-index:30;top:calc(100% + 6px);left:0;width:300px;max-width:86vw;background:#fff;border:1px solid #acc5e4;border-radius:12px;box-shadow:0 12px 32px rgba(31,74,133,.18);padding:10px}
.mg-ddq{width:100%;border:1px solid #acc5e4;border-radius:8px;padding:6px 9px;font:inherit;font-size:12px;margin-bottom:6px;color:#1c2b45}
.mg-dda{display:flex;justify-content:space-between;margin-bottom:6px}
.mg-dda button{border:0;background:none;color:#2a5ea9;font:inherit;font-size:11.5px;font-weight:800;cursor:pointer;padding:2px}
.mg-ddl{max-height:280px;overflow:auto;display:flex;flex-direction:column}
.mg-ddi{display:flex;align-items:center;gap:7px;padding:5px 6px;border-radius:6px;cursor:pointer;font-size:12px}
.mg-ddi:hover{background:#f4f8fd}
.mg-ddi span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#1c2b45}
.mg-ddi small{color:#7a8aa3;font-weight:700}
.mg-ddm{font-size:11.5px;color:#7a8aa3;padding:6px}
.mg-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding-top:8px;border-top:1px dashed #e3e9f3}
.mg-chip{border:0;background:#e8eff8;color:#1F4A85;border-radius:999px;padding:4px 6px 4px 11px;font:inherit;font-size:11.5px;font-weight:700;cursor:pointer}
.mg-chip span{display:inline-block;margin-left:3px;width:16px;height:16px;line-height:16px;border-radius:50%;background:#fff;color:#2a5ea9;text-align:center}
.mg-chip:hover{background:#d5e2f3}
.mg-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(178px,1fr));gap:10px;margin-bottom:14px}
.mg-gris{opacity:.55}
.mg-tile{background:#fff;border:1px solid #e3e9f3;border-top:4px solid #acc5e4;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:2px;position:relative;overflow:hidden}
.mg-tile.ok{border-top-color:#53bda7}.mg-tile.warn{border-top-color:#fac055}.mg-tile.crit{border-top-color:#c0524f}
.mg-tile-t{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a8aa3}
.mg-tile-v{font-size:24px;font-weight:800;color:#1F4A85;line-height:1.15}
.mg-tile-s{font-size:11.5px;color:#7a8aa3}
.mg-tile-s small{display:block;font-weight:800}
.mg-tile-s small.up{color:#0a7a62}.mg-tile-s small.dn{color:#c0524f}.mg-tile-s small.nt{font-weight:600;color:#9aa8bd}
.mg-spark{width:100%;height:26px;margin-top:6px}
.mg-g2{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:14px}
.mg-card{background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:14px 16px;margin-bottom:14px;min-width:0}
.mg-card header h3{margin:0;font-size:15px;color:#1F4A85}
.mg-card header h3 small{font-size:12px;color:#7a8aa3;font-weight:700;margin-left:4px}
.mg-card header p{margin:3px 0 10px;font-size:12px;color:#7a8aa3;max-width:980px}
.mg-h4{margin:14px 0 6px;font-size:12.5px;color:#1F4A85}
.mg-lh{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:flex-start;margin-bottom:6px}
.mg-lh-d{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.mg-svg{width:100%;height:auto;max-height:340px;display:block;font-family:inherit}
.mg-g2.eq{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.mg-svg .ax{font-size:10.5px;fill:#7a8aa3;font-weight:600}
.mg-svg .ax.sm{font-size:9.5px}.mg-svg .ax.on{fill:#1F4A85;font-weight:800}
.mg-svg .val{font-size:11px;fill:#1F4A85;font-weight:800}.mg-svg .val.sm{font-size:9.5px}.mg-svg .val.neg{fill:#c0524f}
.mg-svg .hit{fill:transparent;cursor:pointer}.mg-svg .hit:hover{fill:rgba(42,94,169,.06)}
.mg-leg{display:flex;flex-wrap:wrap;gap:12px;font-size:11px;color:#7a8aa3;margin-top:4px}
.mg-leg span{display:inline-flex;align-items:center;gap:5px}
.mg-leg i{display:inline-block;width:10px;height:10px;border-radius:3px}
.mg-kv{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:11.5px;color:#7a8aa3;margin-top:8px;padding-top:8px;border-top:1px solid #eef2f8}
.mg-kv b{color:#1F4A85;margin-left:3px}.mg-kv b.neg{color:#c0524f}
.mg-rk{display:flex;flex-direction:column;gap:3px}
.mg-rk-l{display:grid;grid-template-columns:minmax(120px,38%) 1fr 84px;gap:8px;align-items:center;padding:3px 6px;border-radius:6px;cursor:pointer}
.mg-rk-l:hover{background:#f4f8fd}.mg-rk-l.on{background:#e8eff8;box-shadow:inset 3px 0 0 #2a5ea9}
.mg-rk-l .lb{font-size:12px;font-weight:700;color:#1F4A85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mg-rk-l .lb small{color:#9aa8bd;font-weight:600}
.mg-rk-l .br{position:relative;height:14px;background:#f4f7fb;border-radius:4px}
.mg-rk-l .br i{position:absolute;top:0;bottom:0;background:#1F4A85;border-radius:3px}
.mg-rk-l .br i.n{background:#c0524f}.mg-rk-l .br i.z{left:50%;width:1px;background:#acc5e4;border-radius:0}
.mg-rk-l b{text-align:right;font-size:12px;color:#1F4A85}.mg-rk-l b.neg{color:#c0524f}
.mg-rk-sep{text-align:center;font-size:11px;color:#9aa8bd;padding:2px}
.mg-tw{overflow-x:auto}.mg-tw-h{max-height:640px;overflow:auto}
.mg-t{width:100%;border-collapse:collapse;font-size:12.5px}
.mg-t th,.mg-t td{padding:7px 9px;border-bottom:1px solid #eef2f8;text-align:left;vertical-align:top}
.mg-t thead th{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a8aa3;background:#f7f9fc;white-space:nowrap;position:sticky;top:0;z-index:1}
.mg-t th.tri{cursor:pointer}.mg-t th.tri.on{color:#2a5ea9}
.mg-t tbody th{font-weight:700;color:#1F4A85;white-space:nowrap}
.mg-t .n{text-align:right;white-space:nowrap}
.mg-t .b{font-weight:800}
.mg-t .neg{color:#c0524f}
.mg-t small{color:#7a8aa3;font-weight:600}
.mg-sub{display:block;font-size:10.5px}
.mg-w{color:#9a6a00;font-weight:800}
.mg-t tfoot th,.mg-t tfoot td{font-weight:800;color:#1F4A85;border-top:2px solid #e3e9f3;border-bottom:0;background:#fbfcfe}
.mg-cl{cursor:pointer}.mg-cl:hover{background:#f4f8fd}.mg-cl.on{background:#e8eff8}
.mg-susp{background:#fffaf0}
.mg-cb{display:inline-flex;align-items:center;gap:6px;justify-content:flex-end;min-width:150px;width:100%}
.mg-cb i{display:block;height:8px;border-radius:4px;background:#1F4A85;max-width:70px;flex:none}
.mg-cb i.n{background:#c0524f}
.mg-cb b{min-width:70px;text-align:right}.mg-cb b.neg{color:#c0524f}
.mg-stk{position:relative;display:flex;align-items:center;height:18px;min-width:220px;background:#f4f7fb;border-radius:5px;overflow:hidden}
.mg-stk i{display:block;height:100%}
.mg-stk b{position:absolute;right:6px;font-size:11px;color:#1F4A85}
.mg-m{display:inline-block;font-size:9.5px;font-weight:800;border-radius:4px;padding:1px 4px;margin-right:6px;vertical-align:1px}
.mg-m.ty{background:#e8eff8;color:#2a5ea9}.mg-m.lx{background:#1F4A85;color:#fff}
.mg-tt{display:inline-block;font-size:9.5px;font-weight:800;border-radius:4px;padding:1px 5px;color:#fff;vertical-align:1px}
.mg-pill{display:inline-block;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;background:#eef2f8;color:#4a6a8a;white-space:nowrap}
.mg-pill.v{background:#e3f5f0;color:#0a3d33}.mg-pill.r{background:#f8e3e2;color:#8a2f2c}
.mg-q{border:1px solid #acc5e4;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;min-width:250px;color:#1c2b45}
.mg-btn{border:1px solid #2a5ea9;background:#fff;color:#2a5ea9;border-radius:8px;padding:6px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.mg-btn:hover{background:#eef4fb}.mg-btn.plein{background:#2a5ea9;color:#fff}
.mg-sim{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
.mg-simc{border:1px solid #e3e9f3;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.mg-simc.ch{border-color:#fac055;background:#fffcf4}
.mg-simt{font-weight:800;color:#1F4A85}.mg-simt small{color:#9a6a00;font-weight:800;margin-left:4px}
.mg-simc label{display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:#7a8aa3;font-weight:700}
.mg-simc label b{color:#1F4A85;font-size:13px}
.mg-simc input[type=range]{width:100%;accent-color:#2a5ea9}
.mg-simc>small{color:#9aa8bd}
.mg-simb{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}
.mg-ul{margin:4px 0 0;padding-left:18px;font-size:12.5px;color:#1c2b45}
.mg-ul li{margin-bottom:6px}
.mg-vide{padding:18px;text-align:center;color:#7a8aa3}
.mg-spin{display:inline-block;width:14px;height:14px;border:2px solid #acc5e4;border-top-color:#2a5ea9;border-radius:50%;margin-right:8px;vertical-align:-2px;animation:mgsp .8s linear infinite}
@keyframes mgsp{to{transform:rotate(360deg)}}
.mg-pag{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-top:10px;font-size:12px;color:#7a8aa3}
.mg-pag div{display:flex;gap:4px;align-items:center}
.mg-pg{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:6px;min-width:28px;padding:3px 7px;font:inherit;font-weight:700;cursor:pointer}
.mg-pg.on{background:#2a5ea9;color:#fff}.mg-pg:disabled{opacity:.4;cursor:default}
.mg-pag select{border:1px solid #acc5e4;border-radius:6px;padding:2px 6px;font:inherit}
.mg-tip{position:fixed;z-index:9999;display:none;pointer-events:none;background:#1F4A85;color:#fff;font-size:11.5px;line-height:1.45;padding:7px 10px;border-radius:8px;box-shadow:0 8px 22px rgba(31,74,133,.3);max-width:320px}
@media (max-width:1000px){.mg-g2{grid-template-columns:1fr}.mg-filtres{position:static}.mg-maj{margin-left:0}}
@media (max-width:640px){.mg-q{min-width:0;width:100%}.mg-rk-l{grid-template-columns:110px 1fr 70px}.mg-tile-v{font-size:20px}}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }
    return { charger: () => { charger(); if (S.onglet === 'stock' || S.onglet === 'params') chargerStock(); }, rendre };
  }

  // ========================================================================
  //  v84 : CLASSEMENTS DES VENDEURS (Reporting)
  //   VO : factures du DMS, mêmes règles que Facturation VO.
  //   VN : commandes BACS nettes, mêmes règles que Commandes et livraisons VN,
  //        hors vendeurs grands comptes.
  //  Par défaut les seuls vendeurs ; « + encadrement » ajoute chefs des ventes,
  //  adjoints et directeurs qui vendent en direct. Évolution : mêmes dates un an
  //  plus tôt, rang recalculé avec les mêmes filtres. SQL : perf_classement_vendeurs.
  // ========================================================================
  function montageClassement(host, univers, DPL) {
    const VO = univers === 'VO';
    const toutes = window.__OD_PERF_CLASS__ = window.__OD_PERF_CLASS__ || {};
    const jour = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const S = toutes[univers] = toutes[univers] || { du: null, au: null, regle: 'vop', marque: '', site: '', enc: false, q: '' };
    if (!S.du) { const n = new Date(); S.du = n.getFullYear() + '-01-01'; S.au = jour(n); }
    let data = null, err = null, jeton = 0, toast = '', enCours = false;
    const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const nf = n => Number(n || 0).toLocaleString('fr-FR');
    const casse = s => { s = String(s || '').trim(); return s && s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase()) : s; };
    const dFr = d => String(d || '').slice(0, 10).split('-').reverse().join('/');
    const pc = (a, b) => b ? Math.round(100 * a / b) + ' %' : '<span class="pl-na">—</span>';
    const MOT = VO ? ['facture', 'factures'] : ['commande', 'commandes'];
    const REGLES = [['vop', 'Particuliers et pros'], ['vop_vom', '+ marchands'], ['tout', 'Toutes les factures']];

    async function charger() {
      const t = ++jeton; enCours = true; err = null;
      if (data) ODP.griser(host); else rendre();
      try {
        const r = await sb.rpc('perf_classement_vendeurs', { p_univers: univers, p_deb: S.du, p_fin: S.au, p_regle: S.regle });
        if (t !== jeton) return;
        if (r.error) throw r.error;
        data = r.data || { lignes: [], sites: [] };
      } catch (x) { if (t !== jeton) return; err = (x && x.message) || String(x); }
      enCours = false; rendre();
    }
    const siteDe = id => ((data && data.sites) || []).find(s => String(s.id_site) === String(id)) || {};
    const garde = l => (!S.marque || String(siteDe(l.id_site).reseau || '').toUpperCase() === S.marque) && (!S.site || String(l.id_site) === String(S.site));
    const estVendeur = l => l.role == null || Number(l.role) === 4;
    const CHAMPS = ['n', 'n_p', 'easy', 'credit', 'tis', 'ca', 'pro', 'phev', 'reprise', 'hl', 'fi'];

    // Une ligne par vendeur, tous sites confondus, puis rang ; les ex æquo partagent le leur.
    function classement() {
      const M = new Map(), hors = { gc: 0, ngc: new Set(), enc: 0, nenc: new Set(), sv: 0 };
      ((data && data.lignes) || []).filter(garde).forEach(l => {
        const k = l.id_user != null ? 'u' + l.id_user : 'd' + l.nom_dms;
        if (l.gc) { hors.gc += l.n; if (l.n) hors.ngc.add(k); return; }
        if (l.nom === '(sans vendeur)') { hors.sv += l.n; return; }
        if (!S.enc && !estVendeur(l)) { hors.enc += l.n; if (l.n) hors.nenc.add(k); return; }
        if (!M.has(k)) M.set(k, { k, nom: casse(l.nom), fonction: l.fonction || '', compte: l.id_user != null, encadrement: !estVendeur(l), sites: [] });
        const o = M.get(k);
        CHAMPS.forEach(c => { if (l[c] != null) o[c] = (o[c] || 0) + Number(l[c]); });
        if (l.n) o.sites.push([l.id_site, l.n]);
      });
      const T = [...M.values()];
      const ranger = (c, r) => { let rg = 0, av = null; T.filter(o => o[c] > 0).sort((a, b) => b[c] - a[c] || a.nom.localeCompare(b.nom, 'fr')).forEach((o, i) => { if (o[c] !== av) { rg = i + 1; av = o[c]; } o[r] = rg; }); };
      ranger('n', 'rang'); ranger('n_p', 'rang_p');
      const L = T.filter(o => o.n > 0).sort((a, b) => a.rang - b.rang || a.nom.localeCompare(b.nom, 'fr'));
      L.forEach(o => { o.sites.sort((a, b) => b[1] - a[1]); });
      return { L, hors, total: L.reduce((a, o) => a + o.n, 0), total_p: T.reduce((a, o) => a + (o.n_p || 0), 0) };
    }
    const libSites = o => o.sites.map(x => casse(siteDe(x[0]).site)).slice(0, 2).join(', ') + (o.sites.length > 2 ? ' +' + (o.sites.length - 2) : '');
    function evol(o) {
      if (!o.rang_p) return '<span class="cl-ev n">nouveau</span>';
      const d = o.rang_p - o.rang;
      return d === 0 ? '<span class="cl-ev">=</span>' : '<span class="cl-ev ' + (d > 0 ? 'h' : 'b') + '">' + (d > 0 ? '▲ ' : '▼ ') + Math.abs(d) + '</span>';
    }
    function delta(a, b) {
      if (!b) return '<span class="pl-na">—</span>';
      const p = Math.round(100 * (a - b) / b);
      return '<span class="cl-ev ' + (p > 0 ? 'h' : p < 0 ? 'b' : '') + '">' + (p > 0 ? '+' : p < 0 ? '−' : '') + Math.abs(p) + ' %</span>';
    }

    function rendre() {
      if (!host) return;
      css(); ODP.css(doc);
      const lib = dFr(S.du).slice(0, 5) + ' → ' + dFr(S.au).slice(0, 5);
      const marques = [...new Set(((data && data.sites) || []).map(s => String(s.reseau || '').toUpperCase()).filter(Boolean))].sort().reverse();
      const sites = ((data && data.sites) || []).filter(s => !S.marque || String(s.reseau || '').toUpperCase() === S.marque);
      let h = '<div class="pl-bar"><span class="pl-lbl">Période</span>' + ODP.barre(S.du, S.au, 'cl', DPL ? DPL.bouton(S.du, S.au, 'data-cl-dp="1"', 'Choisir les dates') : '<b class="odp-lib">' + e(lib) + '</b>')
        + (VO ? '<span class="pl-lbl">Factures comptées</span><div class="pl-seg">' + REGLES.map(x => '<button type="button" class="' + (S.regle === x[0] ? 'on' : '') + '" data-cl-regle="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' : '')
        + (marques.length > 1 ? '<span class="pl-lbl">Marque</span><div class="pl-seg"><button type="button" class="' + (S.marque ? '' : 'on') + '" data-cl-marque="">Toutes</button>' + marques.map(m => '<button type="button" class="' + (S.marque === m ? 'on' : '') + '" data-cl-marque="' + e(m) + '">' + e(casse(m)) + '</button>').join('') + '</div>' : '')
        + '<span class="pl-lbl">Site</span><select class="pl-sel" data-cl-site aria-label="Site"><option value="">Tous</option>' + sites.map(s => '<option value="' + e(s.id_site) + '"' + (String(S.site) === String(s.id_site) ? ' selected' : '') + '>' + e(casse(s.site)) + '</option>').join('') + '</select>'
        + '<span class="pl-lbl">Qui</span><div class="pl-seg"><button type="button" class="' + (S.enc ? '' : 'on') + '" data-cl-enc="0">Vendeurs</button><button type="button" class="' + (S.enc ? 'on' : '') + '" data-cl-enc="1" title="Chefs des ventes, adjoints, directeurs et secrétaires qui ont vendu en direct">+ encadrement</button></div>'
        + '<input type="search" class="cg-q" data-cl-q placeholder="Chercher un vendeur…" value="' + e(S.q) + '">'
        + '<span class="cg-outils"><button type="button" class="cg-btn" data-cl-xls title="Le classement complet avec les filtres en cours">⇩ Excel · classement</button></span></div>';
      if (toast) h += '<div class="cg-toast">' + toast + '</div>';
      if (err) { host.innerHTML = h + '<div class="pl-vide err">Le classement n\'a pas pu être chargé : ' + e(err) + '</div>'; lier(); return; }
      if (!data) { host.innerHTML = h + '<div class="pl-vide">Chargement du classement…</div>'; lier(); return; }
      const C = classement(), L = C.L, max = L.length ? L[0].n : 1;
      const top10 = L.slice(0, 10).reduce((a, o) => a + o.n, 0);
      const tuile = (t, v, s) => '<div class="pl-tile"><span class="pl-tile-t">' + t + '</span><b class="pl-tile-v">' + v + '</b><span class="pl-tile-s">' + s + '</span></div>';
      h += '<div class="pl-tiles">'
        + tuile(VO ? 'Factures VO' : 'Commandes VN', nf(C.total), C.total_p ? nf(C.total_p) + ' l\'an dernier aux mêmes dates' : 'sur la période')
        + tuile(S.enc ? 'Vendeurs et encadrement' : 'Vendeurs classés', nf(L.length), 'au moins une ' + MOT[0] + ' sur la période')
        + tuile('Moyenne par vendeur', L.length ? (Math.round(10 * C.total / L.length) / 10).toLocaleString('fr-FR') : '—', MOT[1] + ' sur la période')
        + tuile('Part des 10 premiers', C.total ? Math.round(100 * top10 / C.total) + ' %' : '—', nf(top10) + ' ' + MOT[1]) + '</div>';
      const q = String(S.q || '').trim().toLowerCase();
      const vis = q ? L.filter(o => (o.nom + ' ' + libSites(o)).toLowerCase().indexOf(q) >= 0) : L;
      const ca = VO && vis.some(o => o.ca != null);
      let t;
      if (!vis.length) t = '<div class="pl-vide">' + (q ? 'Aucun vendeur ne correspond à « ' + e(S.q) + ' ».' : 'Aucune ' + MOT[0] + ' sur cette période avec ces filtres.') + '</div>';
      else t = '<div class="pl-tw"><table class="pl-t cl-t"><thead><tr><th>Rang</th><th class="l">Vendeur</th><th class="l">' + (VO ? 'Factures' : 'Commandes') + '</th><th>Rang N-1</th><th>N-1</th><th>Évolution</th>'
        + (VO ? '<th>% Easy</th><th>% crédit</th><th>Pénétr. fin.</th><th>% TIS</th>' + (ca ? '<th>CA HT</th>' : '') : '<th>% financement</th><th>% pro</th><th>% PHEV / EV</th><th>% reprise</th>') + '</tr></thead><tbody>'
        + vis.map(o => '<tr><td><span class="cl-rg' + (o.rang <= 3 ? ' r' + o.rang : '') + '">' + o.rang + '</span></td>'
            + '<td class="l">' + e(o.nom) + '<small>' + e(libSites(o)) + (o.encadrement ? ' · ' + e(o.fonction || 'encadrement') : '') + (o.compte ? '' : ' · nom DMS, non rattaché à un compte') + '</small></td>'
            + '<td class="l"><span class="pl-vol"><span class="cl-rail"><i style="width:' + Math.max(2, Math.round(100 * o.n / max)) + '%"></i></span><b>' + nf(o.n) + '</b></span></td>'
            + '<td>' + evol(o) + '</td><td>' + (o.n_p ? nf(o.n_p) : '<span class="pl-na">—</span>') + '</td><td>' + delta(o.n, o.n_p) + '</td>'
            + (VO ? '<td>' + pc(o.easy, o.n) + '</td><td>' + pc(o.credit, o.n) + '</td><td><b>' + pc(o.easy + o.credit, o.n) + '</b></td><td>' + pc(o.tis, o.n) + '</td>' + (ca ? '<td>' + (o.ca != null ? nf(Math.round(o.ca)) + ' €' : '') + '</td>' : '')
                  : '<td>' + pc(o.fi, o.hl) + '</td><td>' + pc(o.pro, o.n) + '</td><td>' + pc(o.phev, o.n) + '</td><td>' + pc(o.reprise, o.n) + '</td>') + '</tr>').join('')
        + '</tbody></table></div>';
      h += '<section class="pl-card large"><header class="cg-hd"><div><h3>Classement des vendeurs ' + univers + '</h3><p>Par nombre de ' + MOT[1] + (S.site ? ' sur ' + e(casse(siteDe(S.site).site)) : '') + '. Un vendeur présent sur plusieurs sites n\'apparaît qu\'une fois, avec la somme de ses ' + MOT[1] + '. Rang N-1 : places gagnées ou perdues par rapport au ' + dFr(data.deb_p) + ' → ' + dFr(data.fin_p) + '.</p></div></header>' + t + '</section>';
      const H = C.hors, notes = [];
      if (H.gc) notes.push(nf(H.gc) + ' commandes de ' + H.ngc.size + (H.ngc.size > 1 ? ' vendeurs' : ' vendeur') + ' grands comptes');
      if (H.enc) notes.push(nf(H.enc) + ' ' + MOT[1] + ' de ' + H.nenc.size + ' personne' + (H.nenc.size > 1 ? 's' : '') + ' de l\'encadrement ou du secrétariat (bouton « + encadrement »)');
      if (H.sv) notes.push(nf(H.sv) + ' ' + MOT[1] + ' sans vendeur');
      h += '<p class="pl-note pied">' + (notes.length ? 'Hors classement : ' + notes.join(' ; ') + '. ' : '')
        + (VO ? 'Source : factures VO du DMS, avoirs exclus, mêmes règles que le rapport Facturation VO ; dernière facture reçue le ' + dFr(data.maj) + '. Le vendeur est celui de la facture.'
              : 'Source : commandes BACS nettes d\'annulation, à la date de commande, mêmes règles que le rapport Commandes et livraisons VN. % financement : hors Kinto et Arval.') + '</p>';
      host.innerHTML = h; lier();
    }
    function exporter(b) {
      const L = data ? classement().L : [];
      if (!L.length) { toast = 'Rien à exporter avec ces filtres.'; rendre(); setTimeout(() => { toast = ''; rendre(); }, 4000); return; }
      const p = (x, y) => y ? Math.round(1000 * (x || 0) / y) / 1000 : null;
      const rows = L.map(o => Object.assign({ 'Rang': o.rang, 'Vendeur': o.nom, 'Fonction': o.fonction, 'Sites': o.sites.map(x => casse(siteDe(x[0]).site)).join(', '),
        [VO ? 'Factures' : 'Commandes']: o.n, 'N-1': o.n_p || 0, 'Rang N-1': o.rang_p || null, 'Évolution': o.n_p ? p(o.n - o.n_p, o.n_p) : null },
        VO ? Object.assign({ '% Easy': p(o.easy, o.n), '% crédit': p(o.credit, o.n), 'Pénétration fin.': p(o.easy + o.credit, o.n), '% TIS': p(o.tis, o.n) }, o.ca != null ? { 'CA HT': o.ca } : {})
           : { '% financement (hors loueurs)': p(o.fi, o.hl), '% pro': p(o.pro, o.n), '% PHEV / EV': p(o.phev, o.n), '% reprise': p(o.reprise, o.n) }));
      b.disabled = true;
      telechargerXlsx(rows, 'classement_vendeurs_' + univers + '_' + S.du + '_' + S.au + '.xlsx', 'Classement ' + univers)
        .then(() => { b.disabled = false; }, x => { console.error('[perf] export classement', x); toast = 'L\'export Excel a échoué : ' + e((x && x.message) || x); rendre(); setTimeout(() => { toast = ''; rendre(); }, 6000); });
    }
    function lier() {
      const on = (s, ev, f) => host.querySelectorAll(s).forEach(x => x.addEventListener(ev, f));
      const per = (a, z) => { S.du = a; S.au = z; charger(); };
      ODP.lier(host, 'cl', () => [S.du, S.au], per);
      const dp = host.querySelector('[data-cl-dp]'); if (dp && DPL) dp.addEventListener('click', () => DPL.ouvrir(dp, S.du, per));
      on('[data-cl-regle]', 'click', ev => { S.regle = ev.currentTarget.getAttribute('data-cl-regle'); charger(); });
      on('[data-cl-marque]', 'click', ev => { S.marque = ev.currentTarget.getAttribute('data-cl-marque'); if (S.site && S.marque && String(siteDe(S.site).reseau || '').toUpperCase() !== S.marque) S.site = ''; rendre(); });
      on('[data-cl-site]', 'change', ev => { S.site = ev.currentTarget.value; rendre(); });
      on('[data-cl-enc]', 'click', ev => { S.enc = ev.currentTarget.getAttribute('data-cl-enc') === '1'; rendre(); });
      on('[data-cl-xls]', 'click', ev => exporter(ev.currentTarget));
      const q = host.querySelector('[data-cl-q]'); let tq = null;
      if (q) q.addEventListener('input', () => { clearTimeout(tq); tq = setTimeout(() => { S.q = q.value; rendre(); const q2 = host.querySelector('[data-cl-q]'); if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); } }, 250); });
    }
    function css() {
      if (doc.getElementById('od-cl-css')) return;
      const st = doc.createElement('style'); st.id = 'od-cl-css';
      st.textContent = `
.cl-t td.l small{display:block;margin-top:1px}
.cl-t td:nth-child(3){min-width:200px}
.cl-rg{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:28px;border-radius:999px;font-weight:800;color:#1F4A85}
.cl-rg.r1{background:#fac055;color:#6b4500}.cl-rg.r2{background:#acc5e4;color:#1F4A85}.cl-rg.r3{background:#53bda7;color:#0a3d33}
.cl-rail{flex:1;height:8px;border-radius:4px;background:#eaf0f9;overflow:hidden}
.cl-rail i{background:#2a5ea9!important}
.cl-t .pl-vol b{min-width:34px;text-align:right}
.cl-ev{font-weight:800;color:#4a6a8a;white-space:nowrap}.cl-ev.h{color:#00997f}.cl-ev.b{color:#c0524f}.cl-ev.n{color:#2a5ea9;font-size:11.5px}
.rp-root:not(.rp-classique) .rp-rap [data-cl-xls]{display:none!important}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }
    return { charger, rendre };
  }

  function montageControle(host, DPL, mode) {
    // v51 : la même mécanique sert l'onglet Facturation (mode 'facturation'),
    // avec ses deux vues VO et VN et un état à part.
    const FACT = mode === 'facturation';
    const G0 = () => ({ ctl: FACT ? null : 'stock_dbs', preset: 'annee', du: null, au: null, etat: 'ouvertes', age: 0,
      univers: '', site: null, siteLabel: '', q: '', code: '', tri: { k: 'age_j', dir: -1 }, page: 200 });
    const G = FACT ? (window.__OD_PERF_FACT__ = window.__OD_PERF_FACT__ || G0()) : (window.__OD_PERF_CG__ = window.__OD_PERF_CG__ || G0());
    if (!FACT && (G.ctl === 'vn' || G.ctl === 'vo_fact' || G.ctl === 'vop')) G.ctl = 'stock_dbs';
    // Facturation s'ouvre sur l'univers du profil : VO pour un profil VO, VN sinon.
    const univProfil = () => { try { const me = (((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser) || {}; return String(me.VN_VO || me.vn_vo || '').toUpperCase(); } catch (x) { return ''; } };
    if (FACT && G.ctl !== 'vn' && G.ctl !== 'vo_fact') G.ctl = univProfil() === 'VO' ? 'vo_fact' : 'vn';
    G.sel = G.sel instanceof Set ? G.sel : new Set();
    let data = null, charge = false, erreur = null, jeton = 0, toast = '';
    const compteurs = { stock_dbs: null, financement: null, primes: null, vn: null };
    // v82 : le volet « Détail et contrôle » de Facturation VO suit le droit posé en base.
    let detailOk = null;
    if (FACT) sb.rpc('cg_autorise').then(r => {
      detailOk = !r.error && r.data === true;
      if (!detailOk && G.ctl === 'vop') { G.ctl = 'vo_fact'; charger(); return; }
      if (G.ctl === 'vo_fact' || G.ctl === 'vop') rendre();
    }, () => { detailOk = false; if (G.ctl === 'vop') { G.ctl = 'vo_fact'; charger(); } });
    if (G.vdvk == null) G.vdvk = true;
    // v81 : catégories de facture à choix multiple (VoP, VoM, Casse, Inter-groupe) ;
    // elles s'appliquent au suivi contre objectif, au mois, au périmètre et aux factures.
    const CATS = ['VoP', 'VoM', 'CASSE', 'GROUPE'];
    const CHAMP_CAT = { VoP: 'vop', VoM: 'vom', CASSE: 'casse', GROUPE: 'groupe' };
    if (!Array.isArray(G.cats) || !G.cats.length) G.cats = G.cat && G.cat !== 'tout' && CATS.indexOf(G.cat) >= 0 ? [G.cat] : (G.cat === 'tout' ? CATS.slice() : ['VoP']);
    const catSel = c => G.cats.indexOf(c) >= 0;
    const nbSel = x => G.cats.reduce((a, c) => a + Number((x || {})[CHAMP_CAT[c]] || 0), 0);
    const libSel = () => G.cats.length === CATS.length ? 'Tous VO' : G.cats.map(c => c === 'VoP' ? 'VoP' : c === 'VoM' ? 'VoM' : c === 'CASSE' ? 'Casse' : 'Inter-groupe').join(' + ');
    let listeClasses = null, listeOuverte = false;
    injecterCssControle();

    const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const propre = s => { s = String(s || '').trim(); if (!s || s !== s.toUpperCase()) return s; return s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase()).replace(/\b([IVXLC]{2,})\b/gi, m => /^[ivxlc]+$/i.test(m) && !/^(lil|cv|civ|vil)$/i.test(m) ? m.toUpperCase() : m); };
    const ymdC = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const dateFr = s => { if (!s) return ''; const d = new Date(String(s).length <= 10 ? s + 'T12:00:00' : s); return isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' }); };
    const eur = v => (v == null || v === '' || isNaN(Number(v))) ? '' : Math.round(Number(v)).toLocaleString('fr-FR') + ' €';
    const pctTxt = (a, b) => b ? Math.round(100 * a / b) + ' %' : '—';

    const PRESETS = [['30j', '30 jours'], ['90j', '90 jours'], ['12m', '12 mois'], ['annee', 'Cette année'], ['tout', 'Depuis 2023']];
    function bornes(p) {
      const n = new Date(); n.setHours(12, 0, 0, 0);
      const moinsJ = k => { const d = new Date(n); d.setDate(d.getDate() - k); return d; };
      if (p === '30j') return [ymdC(moinsJ(29)), ymdC(n)];
      if (p === '90j') return [ymdC(moinsJ(89)), ymdC(n)];
      if (p === 'annee') return [n.getFullYear() + '-01-01', ymdC(n)];
      if (p === 'tout') return ['2023-01-01', ymdC(n)];
      const d = new Date(n); d.setFullYear(d.getFullYear() - 1); d.setDate(d.getDate() + 1);
      return [ymdC(d), ymdC(n)];
    }
    const periode = () => (G.du && G.au) ? [G.du, G.au] : bornes(G.preset);

    const LIB_BACS = { 'Transmitted to TFR': 'Transmise TFR', 'Validated': 'Validée', 'Closed': 'Clôturée' };
    const LIB_DBS = { DISPONIBLE: 'Disponible', COMMANDE_STOCK: 'Commande stock', RESERVE: 'Réservé', COMMANDE_CLIENT: 'Commande client' };
    const LIB_CODE = {
      stock_disponible: 'Disponible dans DBS',
      stock_commande_stock: 'Commande stock dans DBS',
      fin_absent_dbs: 'Financement absent de DBS',
      fin_absent_bacs: 'Comptant dans BACS, financé dans DBS',
      fin_produit: 'Produit différent',
      fin_organisme: 'Organisme différent',
      fin_montant: 'Montant différent'
    };
    const CODES_FIN = ['fin_absent_dbs', 'fin_absent_bacs', 'fin_produit', 'fin_organisme', 'fin_montant'];
    const LIB_FAM = { COMPTANT: 'Comptant', EASY: 'Easy', LOA: 'LOA', CREDIT: 'Crédit', LLD: 'LLD', SERVICE: 'Service seul', AUTRE: 'Autre', INCONNU: 'Produit non précisé' };

    async function charger(silencieux) {
      const t = ++jeton; if (!silencieux) { charge = false; erreur = null; rendre();
        if ((G.ctl === 'vn' && !chargeVn && dataVn) || (G.ctl === 'vo_fact' && !chargeVf && dataVf) || ((G.ctl === 'labels' || G.ctl === 'primes') && !chargePr && dataPr)) ODP.griser(host); }
      if (G.ctl === 'primes' && primesOk === false) G.ctl = 'stock_dbs';
      if (G.ctl === 'primes' || G.ctl === 'labels') return chargerPrimes(t);
      if (G.ctl === 'vn') return chargerVn(t);
      if (G.ctl === 'vo_fact') return chargerVoFact(t);
      const [d, f] = periode();
      try {
        const r = G.ctl === 'vop'
          ? await sb.rpc('perf_facturation_vo_detail', { p_deb: d, p_fin: f, p_vdvk: G.vdvk !== false })
          : await sb.rpc('cg_lire', { p_controle: G.ctl, p_deb: d, p_fin: f, p_sites: null, p_etat: G.etat });
        if (t !== jeton) return;
        if (r.error) throw r.error;
        data = r.data || {}; charge = true;
        if (G.ctl !== 'vop') {
          compteurs[G.ctl] = (data.synthese || {}).anomalies;
          compterPrimes();
          ['stock_dbs', 'financement'].filter(c => c !== G.ctl && compteurs[c] == null).forEach(c => {
            sb.rpc('cg_lire', { p_controle: c, p_deb: d, p_fin: f, p_sites: null, p_etat: 'ouvertes' })
              .then(x => { if (!x.error && x.data) { compteurs[c] = (x.data.synthese || {}).anomalies; rendre(); } }).catch(() => {});
          });
        }
        const ids = new Set((data.lignes || []).map(l => String(l.id)));
        [...G.sel].forEach(k => { if (!ids.has(k)) G.sel.delete(k); });
      } catch (x) { if (t !== jeton) return; erreur = (x && x.message) || String(x); charge = true; }
      rendre();
    }

    // ---- filtres locaux (sans aller-retour) --------------------------------
    function univ(l) { const v = String(l.vn_vo || '').toUpperCase(); return v.indexOf('VD') >= 0 ? 'VD/VK' : (v === 'VO' ? 'VO' : 'VN'); }
    function filtrees() {
      const q = String(G.q || '').trim().toLowerCase();
      return (data && data.lignes || []).filter(l => {
        if (G.site != null && String(l.id_site) !== String(G.site)) return false;
        if (G.univers && univ(l) !== G.univers) return false;
        if (G.ctl === 'stock_dbs' && G.age && !(Number(l.age_j) > G.age)) return false;
        if (G.ctl === 'financement' && G.code && !(l.codes || []).includes(G.code)) return false;
        if (q) {
          const d = l.detail || {};
          const hay = [l.client, l.vin, l.vendeur, l.site, d.label, d.num_cde, l.vehicule, d.facture_dbs].join(' ').toLowerCase();
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      });
    }
    function cleTri(l, k) {
      const d = l.detail || {};
      switch (k) {
        case 'commande': return d.label || '';
        case 'client': return (l.client || '').toLowerCase();
        case 'site': return (l.site || '').toLowerCase();
        case 'vendeur': return (l.vendeur || '').toLowerCase();
        case 'statut_bacs': return d.statut_bacs || '';
        case 'jour_ref': return l.jour_ref || '';
        case 'statut_dbs': return d.statut_dbs || '';
        case 'ecarts': return (l.codes || []).length;
        case 'notif': return l.notif_der || '';
        default: return Number(l.age_j || 0);
      }
    }
    function triees(rows) {
      const { k, dir } = G.tri;
      return rows.slice().sort((a, b) => { const x = cleTri(a, k), y = cleTri(b, k); return (x < y ? -1 : x > y ? 1 : 0) * dir || (Number(b.age_j) - Number(a.age_j)); });
    }

    // ---- rendu -------------------------------------------------------------
    function tuile(t, v, s, niv) { return '<div class="pl-tile ' + (niv || '') + '"><span class="pl-tile-t">' + t + '</span><b class="pl-tile-v">' + v + '</b>' + (s ? '<span class="pl-tile-s">' + s + '</span>' : '') + '</div>'; }
    function carte(t, s, corps, extra) { return '<section class="pl-card large"><header class="cg-hd"><div><h3>' + t + '</h3>' + (s ? '<p>' + s + '</p>' : '') + '</div>' + (extra || '') + '</header>' + corps + '</section>'; }
    function age(l) {
      const a = Number(l.age_j || 0), niv = l.conforme ? 'n' : (a > 7 ? 'crit' : a > 3 ? 'warn' : 'ok');
      return '<span class="pl-pill ' + niv + '">' + a + ' j</span>';
    }
    function pillCodes(l) {
      if (l.conforme) return '<span class="cg-ok">Corrigé' + (l.motif_resolution ? ' · ' + e(l.motif_resolution) : '') + (l.resolue_le ? ' le ' + dateFr(l.resolue_le) : '') + '</span>';
      return (l.codes || []).map(c => '<span class="cg-code ' + (c === 'fin_absent_dbs' || c.indexOf('stock_') === 0 ? 'fort' : '') + '">' + e(LIB_CODE[c] || c) + '</span>').join('');
    }
    function notifCell(l) {
      if (!l.notif_nb) return '<span class="pl-na">—</span>';
      return '<span class="cg-notif" title="' + e(l.notif_cibles || '') + '">' + dateFr(l.notif_der) + (l.notif_nb > 1 ? ' <small>×' + l.notif_nb + '</small>' : '') + '</span>';
    }
    function cmdCell(l) {
      const d = l.detail || {};
      return '<b>' + e(d.label || ('#' + l.id)) + '</b>' + (d.num_cde ? '<small>Cde ' + e(d.num_cde) + '</small>' : '');
    }
    function clientCell(l) {
      return (l.id_client ? '<button type="button" class="cg-lien" data-cg-fiche="' + e(l.id_client) + '">' + e(propre(l.client) || 'Client') + '</button>' : e(propre(l.client) || '—'))
        + '<small>' + e(l.vehicule || '') + '</small><small class="cg-vin">' + e(l.vin || '') + '</small>';
    }
    function finBloc(prod, org, mt, fam) {
      if (!prod && !org) return '<span class="cg-cpt">Comptant</span>';
      return '<b>' + e(prod || LIB_FAM[fam] || '—') + '</b>' + (org ? '<small>' + e(propre(org)) + '</small>' : '') + (mt ? '<small>' + eur(mt) + '</small>' : '');
    }
    function th(k, lib, cls) {
      const on = G.tri.k === k;
      return '<th class="' + (cls || '') + (on ? ' on' : '') + '" data-cg-tri="' + k + '">' + lib + (on ? (G.tri.dir > 0 ? ' ▲' : ' ▼') : '') + '</th>';
    }

    function tableLignes(rows) {
      if (!rows.length) return '<div class="pl-vide">' + (G.etat === 'ouvertes' ? 'Aucune anomalie à traiter avec ces filtres.' : 'Aucune ligne avec ces filtres.') + '</div>';
      const vis = rows.slice(0, G.page);
      const tousCoches = vis.length && vis.every(l => G.sel.has(String(l.id)));
      let h = '<div class="pl-tw cg-tw"><table class="pl-t cg-t"><thead><tr><th class="cg-ck"><input type="checkbox" data-cg-tous' + (tousCoches ? ' checked' : '') + ' aria-label="Tout sélectionner"></th>'
        + th('commande', 'Commande', 'l') + th('client', 'Client · véhicule', 'l') + th('site', 'Site', 'l') + th('vendeur', 'Vendeur', 'l');
      if (G.ctl === 'stock_dbs') h += th('statut_bacs', 'BACS') + th('jour_ref', 'Transmise / validée') + th('statut_dbs', 'DBS');
      else h += '<th class="l">BACS</th><th class="l">DBS</th>' + th('ecarts', 'Écarts', 'l');
      h += th('age_j', 'Ancienneté') + th('notif', 'Notifié') + '<th></th></tr></thead><tbody>';
      vis.forEach(l => {
        const d = l.detail || {}, k = String(l.id);
        h += '<tr class="' + (G.sel.has(k) ? 'sel' : '') + (l.conforme ? ' ok' : '') + '"><td class="cg-ck"><input type="checkbox" data-cg-ck="' + e(k) + '"' + (G.sel.has(k) ? ' checked' : '') + '></td>'
          + '<td class="l">' + cmdCell(l) + '</td><td class="l">' + clientCell(l) + '</td>'
          + '<td class="l">' + e(propre(l.site) || '—') + '<small>' + e(propre(l.affaire) || '') + '</small></td>'
          + '<td class="l">' + e(propre(l.vendeur) || '—') + '</td>';
        if (G.ctl === 'stock_dbs') {
          const siteDiff = l.site_dbs && l.site && String(l.site_dbs).toUpperCase() !== String(l.site).toUpperCase();
          h += '<td><span class="cg-st">' + e(LIB_BACS[d.statut_bacs] || d.statut_bacs || '') + '</span></td>'
            + '<td>' + dateFr(l.jour_ref) + '</td>'
            + '<td><span class="cg-st dbs">' + e(LIB_DBS[d.statut_dbs] || d.statut_dbs || '') + '</span>'
            + (siteDiff ? '<small>en stock à ' + e(propre(l.site_dbs)) + '</small>' : '')
            + (d.entree_stock_dbs ? '<small>entré le ' + dateFr(d.entree_stock_dbs) + '</small>' : '') + '</td>';
        } else {
          h += '<td class="l cg-fin">' + finBloc(d.bacs_produit, d.bacs_organisme, d.bacs_montant, d.bacs_famille) + (d.bacs_via_epos ? '<small class="cg-src">simulation EPOS</small>' : '') + '</td>'
            + '<td class="l cg-fin">' + finBloc(d.dbs_produit, d.dbs_organisme, d.dbs_montant, d.dbs_famille)
            + '<small class="cg-src">' + (d.source_dbs === 'facture' ? 'facture ' + e(d.facture_dbs || '') + (d.facture_le ? ' du ' + dateFr(d.facture_le) : '') : 'fiche stock ' + e((LIB_DBS[d.statut_dbs] || d.statut_dbs || '').toLowerCase())) + '</small></td>'
            + '<td class="l">' + pillCodes(l) + '</td>';
        }
        h += '<td>' + (l.conforme && G.ctl === 'stock_dbs' ? pillCodes(l) : age(l)) + '</td><td>' + notifCell(l) + '</td>'
          + '<td class="cg-act">' + (d.bacs_sf_id ? '<button type="button" class="cg-b" data-cg-bacs="' + e(d.bacs_sf_id) + '" title="Ouvrir la commande dans BACS">B</button>' : '') + '</td></tr>';
      });
      h += '</tbody></table></div>';
      if (rows.length > vis.length) h += '<div class="cg-plus"><button type="button" data-cg-plus>Afficher ' + Math.min(200, rows.length - vis.length) + ' lignes de plus</button><span>' + vis.length + ' sur ' + rows.length + '</span></div>';
      return h;
    }

    function tableSites() {
      const sites = (data.sites || []).slice();
      if (!sites.length) return '<div class="pl-vide">Aucune commande sur la période.</div>';
      const fin = G.ctl === 'financement';
      let h = '<div class="pl-tw"><table class="pl-t cg-sites"><thead><tr><th>Site</th>'
        + (fin ? '<th>Commandes contrôlées</th><th>Conformes</th><th>Écarts</th><th>Taux de conformité</th>'
               : '<th>À saisir dans DBS</th><th>Depuis plus de 7 jours</th><th>Corrigées</th>')
        + '</tr></thead><tbody>';
      sites.sort((a, b) => (b.anomalies - a.anomalies) || String(a.site).localeCompare(String(b.site), 'fr')).forEach(s => {
        const on = G.site != null && String(G.site) === String(s.id_site);
        const tx = s.controlees ? Math.round(100 * (s.controlees - s.anomalies) / s.controlees) : null;
        h += '<tr class="cg-row' + (on ? ' on' : '') + '" data-cg-site="' + e(s.id_site) + '" data-cg-sitelib="' + e(propre(s.site)) + '"><td class="l">' + e(propre(s.site) || ('Site ' + s.id_site)) + ' <small>' + e(propre(s.affaire) || '') + '</small></td>';
        if (fin) h += '<td>' + s.controlees + '</td><td>' + (s.controlees - s.anomalies) + '</td><td>' + (s.anomalies ? '<b class="cg-rouge">' + s.anomalies + '</b>' : '<span class="pl-na">0</span>') + '</td>'
          + '<td><span class="pl-pill ' + (tx == null ? 'n' : tx >= 90 ? 'ok' : tx >= 75 ? 'warn' : 'crit') + '">' + (tx == null ? '—' : tx + ' %') + '</span></td>';
        else h += '<td>' + (s.anomalies ? '<b class="cg-rouge">' + s.anomalies + '</b>' : '<span class="pl-na">0</span>') + '</td><td>' + (s.plus_7j || '<span class="pl-na">0</span>') + '</td><td>' + (s.corrigees || '<span class="pl-na">0</span>') + '</td>';
        h += '</tr>';
      });
      return h + '</tbody></table></div>';
    }


    // ---- SUIVI FACTURATION VoP (v44) ---------------------------------------
    //  Factures VO DBS (avoirs et factures annulées exclus) classées :
    //  GROUPE (compte DBS « technique » ou affaire du groupe — vente
    //  inter-site), CASSE et VoM (liste du contrôle de gestion, enrichissable ici), sinon
    //  VoP. Rattachement au site par le code site DBS de la facture.
    const LIB_CAT = { VoP: 'VoP', VoM: 'VoM (marchand)', CASSE: 'Casse', GROUPE: 'Inter-groupe' };
    function filtreesVop() {
      const q = String(G.q || '').trim().toLowerCase();
      return (data && data.lignes || []).filter(l => {
        if (!catSel(l.cat)) return false;
        if (G.site != null && String(l.id_site) !== String(G.site)) return false;
        if (G.vend && String(l.vendeur || '(sans vendeur)') !== G.vend) return false;
        if (q && [l.client, l.utilisateur, l.vin, l.vendeur, l.site, l.num, l.desig].join(' ').toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
    }
    async function classer(libelle, cat) {
      if (!libelle) return;
      try {
        const r = await sb.rpc('cg_client_classer', { p_libelle: libelle, p_categorie: cat });
        if (r.error) throw r.error;
        toast = '« ' + e(propre(libelle)) + ' » est désormais classé ' + e(LIB_CAT[cat] || cat) + '.';
      } catch (x) { toast = 'Classement impossible : ' + e((x && x.message) || x); }
      listeClasses = null;
      setTimeout(() => { toast = ''; rendre(); }, 5000);
      charger(true);
    }
    // ---- v82 : objectifs de FACTURATION VO par site (les mêmes que le volet
    //  « Contre l'objectif » ; avant : objectifs de commandes), ramenés à la période au
    //  prorata des jours ouvrés lundi → samedi de chaque mois. Le repère orange
    //  marque le rythme attendu à date quand la période est en cours.
    function jOuvres(a, z) {               // jours lun-sam de a à z inclus (Date)
      let n = 0; const x = new Date(a); x.setHours(12, 0, 0, 0);
      const fin = new Date(z); fin.setHours(12, 0, 0, 0);
      while (x <= fin) { if (x.getDay() !== 0) n++; x.setDate(x.getDate() + 1); }
      return n;
    }
    function objectifVop(idSite, idUser) {
      const [d, f] = periode();
      const sitesOk = idSite == null ? null : (Array.isArray(idSite) ? idSite : [idSite]).map(String);
      const D = new Date(d + 'T12:00:00'); let F = new Date(f + 'T12:00:00');
      const auj = new Date(); auj.setHours(12, 0, 0, 0);
      // Une période qui s'arrête aujourd'hui court jusqu'à la fin du mois :
      // l'objectif du mois en cours compte en entier, avec le repère de rythme.
      if (F >= auj) F = new Date(auj.getFullYear(), auj.getMonth() + 1, 0, 12);
      let obj = 0, attendu = 0;
      ((idUser != null ? data.objectifs_vendeurs : data.objectifs) || []).forEach(o => {
        if (sitesOk && sitesOk.indexOf(String(o.id_site)) < 0) return;
        if (idUser != null && String(o.id_user) !== String(idUser)) return;
        const [y, m] = o.mois.split('-').map(Number);
        const m0 = new Date(y, m - 1, 1, 12), m1 = new Date(y, m, 0, 12);
        const a = m0 < D ? D : m0, z = m1 > F ? F : m1;
        if (a > z) return;
        const tot = jOuvres(m0, m1) || 1;
        const part = Number(o.obj) * jOuvres(a, z) / tot;
        obj += part;
        if (auj >= a) attendu += auj >= z ? part : Number(o.obj) * jOuvres(a, auj) / tot;
      });
      const enCours = auj >= D && auj < F;
      return { obj: Math.round(obj), attendu: Math.round(attendu), pr: obj > 0 && enCours ? Math.min(1, attendu / obj) : 1 };
    }
    function barreObj(v, o, pr, grand) {
      if (!(o > 0)) return '<span class="pl-na">pas d\'objectif</span>';
      const w = Math.min(100, Math.round(100 * v / o));
      return '<div class="cg-obj' + (grand ? ' grand' : '') + '"><div class="cg-bar"><div class="f' + (v >= o ? ' ok' : '') + '" style="width:' + w + '%"></div>'
        + (pr < 1 ? '<div class="ryt" style="left:' + Math.round(pr * 1000) / 10 + '%" title="Rythme attendu à date"></div>' : '') + '</div>'
        + '<span>' + v.toLocaleString('fr-FR') + ' <i>/ ' + o.toLocaleString('fr-FR') + '</i></span></div>';
    }
    // v89 : jauge compacte (anneau + « fait / objectif ») pour les tableaux larges, comme la
    // facturation VO : la barre de 220 px par colonne forçait un défilement horizontal.
    // Vert : objectif atteint ; bleu : au rythme attendu à date ; orange : en retard sur le rythme.
    function anneauObj(v, o, pr) {
      if (!(o > 0)) return '<span class="pl-na">pas d\'objectif</span>';
      const t = v / o, f = Math.min(1, t), att = o * (pr < 1 ? pr : 1);
      const cl = v >= o ? 'ok' : v >= att - 1e-9 ? 'ry' : 'ret', C = 2 * Math.PI * 8;
      const tip = v.toLocaleString('fr-FR') + ' sur ' + o.toLocaleString('fr-FR') + ' (' + Math.round(100 * t) + ' %)'
        + (pr < 1 ? ' · attendu à date ' + Math.round(att).toLocaleString('fr-FR') : '');
      return '<span class="cg-ann ' + cl + '" title="' + e(tip) + '"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" class="fd"/>'
        + '<circle cx="10" cy="10" r="8" class="av" stroke-dasharray="' + (C * f).toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(-90 10 10)"/></svg>'
        + '<span>' + v.toLocaleString('fr-FR') + ' <i>/ ' + o.toLocaleString('fr-FR') + '</i></span></span>';
    }
    function ecartRythme(v, O) {
      if (!(O.obj > 0)) return '<span class="pl-na">—</span>';
      const ref = O.pr < 1 ? O.attendu : O.obj, e0 = v - ref;
      return '<b class="' + (e0 < 0 ? 'cg-rouge' : 'cg-vert') + '">' + (e0 > 0 ? '+' : e0 < 0 ? '−' : '') + Math.abs(e0).toLocaleString('fr-FR') + '</b>';
    }

    // ---- v49 : PÉRIMÈTRE DÉPLIABLE du suivi VoP -----------------------------
    //  Même logique que le dashboard direction groupe : un échelon qui n'offre
    //  qu'un choix est sauté (une seule marque, une affaire d'un seul site). Le
    //  chevron déplie ; un clic sur un site ou un vendeur filtre la page.
    G.dep = G.dep || {};
    function arbreVop() {
      const sites = (data.sites || []).filter(x => x.total > 0);
      const vend = data.vendeurs || [];
      const R = new Map();
      sites.forEach(x => {
        const rk = x.reseau || '—', ak = x.id_affaire != null ? String(x.id_affaire) : (x.affaire || '—');
        if (!R.has(rk)) R.set(rk, { lv: 'reseau', k: 'r:' + rk, lab: rk === '—' ? 'Sans marque' : propre(rk), aff: new Map() });
        const M = R.get(rk);
        if (!M.aff.has(ak)) M.aff.set(ak, { lv: 'affaire', k: 'a:' + rk + '|' + ak, lab: propre(x.affaire) || 'Sans affaire', sites: [] });
        M.aff.get(ak).sites.push(x);
      });
      const feuille = (x, sub) => ({
        lv: 'site', k: 's:' + x.id_site, lab: propre(x.site) || 'Site non rattaché', sub: sub || '', site: x,
        ids: [x.id_site],
        enfants: vend.filter(v => String(v.id_site) === String(x.id_site) && v.total > 0)
          .map(v => ({ lv: 'vendeur', k: 'v:' + x.id_site + '|' + v.vendeur, lab: propre(v.vendeur), sub: '', v: v, ids: [x.id_site], enfants: [] }))
      });
      const marques = [...R.values()].map(M => {
        const aff = [...M.aff.values()].map(A => A.sites.length === 1
          ? feuille(A.sites[0], A.lab)
          : { lv: 'affaire', k: A.k, lab: A.lab, sub: A.sites.length + ' sites', ids: A.sites.map(x => x.id_site), enfants: A.sites.map(x => feuille(x, '')) });
        return { lv: 'reseau', k: M.k, lab: M.lab, sub: aff.length + (aff.length > 1 ? ' affaires' : ' affaire'), ids: [].concat(...aff.map(a => a.ids)), enfants: aff };
      });
      const enfants = marques.length === 1 ? marques[0].enfants : marques;
      return { lv: 'all', k: 'all', lab: 'Tout le groupe', sub: sites.length + ' sites', ids: null, enfants };
    }
    function statsVop(n) {
      const o = { vop: 0, ca: 0, vom: 0, casse: 0, groupe: 0, total: 0 };
      const ajout = x => { o.vop += nbSel(x); o.ca += Number(x.ca_vop || 0); o.vom += x.vom || 0; o.casse += x.casse || 0; o.groupe += x.groupe || 0; o.total += x.total || 0; };
      if (n.lv === 'vendeur') ajout(n.v);
      else (data.sites || []).filter(x => n.ids == null || n.ids.map(String).indexOf(String(x.id_site)) >= 0).forEach(ajout);
      o.O = n.lv === 'vendeur' ? (n.v.id_user != null ? objectifVop(n.v.id_site, n.v.id_user) : { obj: 0, attendu: 0, pr: 1 })
        : objectifVop(n.ids);
      return o;
    }
    function perimetreVop() {
      const racine = arbreVop();
      let h = '';
      const ligne = (n, prof) => {
        const st = statsVop(n), pli = n.enfants.length > 0;
        const ouv = pli && (n.lv === 'all' || n.lv === 'reseau' ? G.dep[n.k] !== false : G.dep[n.k] === true);
        const actif = (n.lv === 'site' && G.site != null && String(G.site) === String(n.site.id_site) && !G.vend)
          || (n.lv === 'vendeur' && G.vend === n.v.vendeur && String(G.site) === String(n.v.id_site));
        const attr = n.lv === 'site' && n.site.id_site != null ? ' data-cg-site="' + e(n.site.id_site) + '" data-cg-sitelib="' + e(n.lab) + '"'
          : n.lv === 'vendeur' && n.v.id_site != null ? ' data-cg-vend="' + e(n.v.vendeur) + '" data-cg-vsite="' + e(n.v.id_site) + '" data-cg-vsitelib="' + e(propre(n.v.site)) + '"' : '';
        h += '<tr class="cg-per p' + Math.min(prof, 4) + (attr ? ' cg-row' : '') + (actif ? ' on' : '') + (n.lv === 'all' ? ' pr-tot' : '') + '"' + attr + '>'
          + '<td class="l"><div class="cg-noeud" style="padding-left:' + (prof * 18) + 'px">'
          + (pli ? '<button type="button" class="cg-chev" data-cg-dep="' + e(n.k) + '" aria-expanded="' + ouv + '" aria-label="' + (ouv ? 'Replier ' : 'Déplier ') + e(n.lab) + '">' + (ouv ? '▾' : '▸') + '</button>' : '<span class="cg-chev vide"></span>')
          + '<span><b>' + e(n.lab) + '</b>' + (n.sub ? ' <small>' + e(n.sub) + '</small>' : '') + '</span></div></td>'
          + '<td class="l">' + (st.O.obj > 0 ? barreObj(st.vop, st.O.obj, st.O.pr) : '<b>' + st.vop.toLocaleString('fr-FR') + '</b> <span class="pl-na">' + (n.lv === 'vendeur' ? '' : '· pas d\'objectif') + '</span>') + '</td>'
          + '<td>' + ecartRythme(st.vop, st.O) + '</td><td>' + eur(st.ca) + '</td>'
          + '<td>' + (st.vom || '<span class="pl-na">0</span>') + '</td><td>' + (st.casse || '<span class="pl-na">0</span>') + '</td><td>' + (st.groupe || '<span class="pl-na">0</span>') + '</td>'
          + '<td>' + pctTxt(st.vop, st.total) + '</td></tr>';
        if (ouv) n.enfants.map(x => ({ x, v: statsVop(x).vop })).sort((a, b) => (b.v - a.v) || String(a.x.lab).localeCompare(String(b.x.lab), 'fr')).forEach(z => ligne(z.x, prof + 1));
      };
      ligne(racine, 0);
      return carte('Par périmètre', 'Le chevron déplie marques, affaires, sites puis vendeurs. Un clic sur un site ou un vendeur filtre les factures ; recliquez pour revenir au groupe. Les objectifs sont fixés par site (Objectifs › VO › Facturation par site).',
        '<div class="pl-tw"><table class="pl-t cg-sites cg-pert"><thead><tr><th class="l">Périmètre</th><th class="l">' + e(libSel()) + ' / objectif VO</th><th>Écart au rythme</th><th>CA VoP HT</th><th>VoM</th><th>Casse</th><th>Inter-groupe</th><th>Part VoP</th></tr></thead><tbody>'
        + h + '</tbody></table></div>');
    }
    function rendreVop() {
      const [d, f] = periode();
      ODP.css(doc);
      let h = voletsVf() + '<div class="pl-bar"><span class="pl-lbl">Factures du</span>' + ODP.barre(d, f, 'cg', DPL ? DPL.bouton(d, f, 'data-cg-dp="1"', 'Choisir les dates') : '')
        + '<span class="pl-lbl">Catégorie de facture</span><div class="pl-seg" title="Choix multiple : cliquez plusieurs catégories">'
        + [['VoP', 'VoP'], ['VoM', 'VoM'], ['CASSE', 'Casse'], ['GROUPE', 'Inter-groupe']].map(x => '<button type="button" class="' + (catSel(x[0]) ? 'on' : '') + '" aria-pressed="' + catSel(x[0]) + '" data-cg-cat="' + x[0] + '">' + (catSel(x[0]) ? '✓ ' : '') + x[1] + '</button>').join('')
        + '<button type="button" class="' + (G.cats.length === CATS.length ? 'on' : '') + '" data-cg-cat="tout">Toutes</button></div>'
        + '<span class="pl-lbl">Factures VD</span><div class="pl-seg">'
        + [['1', 'Inclus', 'Même comptage que le volet « Contre l\'objectif »'], ['0', 'Exclus', 'Factures de type VO seulement, comme l\'ancien Suivi facturation VoP']].map(x => '<button type="button" class="' + ((G.vdvk !== false) === (x[0] === '1') ? 'on' : '') + '" data-cg-vdvk="' + x[0] + '" title="' + e(x[2]) + '">' + x[1] + '</button>').join('') + '</div>'
        + '<input type="search" class="cg-q" data-cg-q placeholder="Client, VIN, n° de facture, vendeur…" value="' + e(G.q) + '">'
        + '<span class="cg-outils"><button type="button" class="cg-btn" data-cg-xls>⇩ Excel</button></span></div>';
      h += '<div class="pp-regles cg-regle"><b>La règle :</b> la catégorie suit le <b>type de client du DMS</b>, comme les tableaux du contrôle de gestion. <b>Inter-groupe</b> : compte DBS « technique », client de type Rétrocession ou CG, ou société du groupe. <b>VoM</b> : Marchand VO, MRA, Garage / carrosserie. <b>Casse</b> : Casse. Tout autre type est une <b>VoP</b>. Un reclassement saisi ici (colonne Catégorie) l\'emporte sur le DMS ; sans fiche client dans le DMS, la liste de classement s\'applique. Les factures annulées par un avoir sont exclues. <b>Type de vente</b> : celui porté par la facture dans le DMS. Une facture VO ou VD compte en VO (les factures VD sont comptées par défaut), une facture VN reste une vente VN, même si le véhicule est un VD ou un VK.</div>';
      if (toast) h += '<div class="cg-toast">' + toast + '</div>';
      if (!charge) return h + '<div class="pl-vide">Chargement des factures…</div>';
      if (erreur) return h + '<div class="pl-vide err">Le suivi n\'a pas pu être chargé : ' + e(erreur) + '</div>';
      const S = data.synthese || {};
      const part = (a) => S.total ? Math.round(100 * a / S.total) + ' % des VO facturés' : '';
      h += '<div class="pl-tiles">'
        + tuile('VO facturés', S.total || 0, 'factures DBS de la période', '')
        + tuile('VoP', S.vop || 0, eur(S.ca_vop) + ' HT · ' + part(S.vop || 0), 'ok')
        + tuile('VoM (marchands)', S.vom || 0, part(S.vom || 0), '')
        + tuile('Casse', S.casse || 0, part(S.casse || 0), '')
        + tuile('Inter-groupe', S.groupe || 0, part(S.groupe || 0), '')
        + '</div>';
      const OG = objectifVop(G.site);
      const vG = G.site == null ? nbSel(S) : nbSel((data.sites || []).find(x => String(x.id_site) === String(G.site)));
      if (OG.obj > 0) {
        const tx = Math.round(100 * vG / OG.obj);
        const proj = OG.pr < 1 && OG.pr > 0 ? Math.round(vG / OG.pr) : null;
        h += '<section class="pl-card large cg-hero"><div class="cg-hero-t"><div><span class="pl-tile-t">' + e(libSel()) + ' facturés contre objectif de facturation VO' + (G.site != null ? ' · ' + e(G.siteLabel) : ' · groupe') + '</span>'
          + '<div class="cg-hero-n"><b>' + vG.toLocaleString('fr-FR') + '</b><span>/ ' + OG.obj.toLocaleString('fr-FR') + '</span><em class="pl-pill ' + (tx >= 100 ? 'ok' : OG.pr < 1 && vG >= OG.attendu ? 'ok' : 'warn') + '">' + tx + ' % de l\'objectif</em></div></div>'
          + '<div class="cg-hero-leg">' + (OG.pr < 1
              ? '<span>Attendu à date : <b>' + OG.attendu.toLocaleString('fr-FR') + '</b></span><span>Écart au rythme : ' + ecartRythme(vG, OG) + '</span>' + (proj != null ? '<span>Au rythme actuel : <b>' + proj.toLocaleString('fr-FR') + '</b> en fin de période</span>' : '')
              : '<span>Écart à l\'objectif : ' + ecartRythme(vG, OG) + '</span>') + '</div></div>'
          + barreObj(vG, OG.obj, OG.pr, true)
          + '<p class="pl-note">Objectif = objectifs de facturation VO des sites (Objectifs › VO › Facturation par site), ramenés à la période au prorata des jours ouvrés (lundi-samedi)' + (OG.pr < 1 ? ' ; le repère orange marque le rythme attendu à date' : '') + '.</p></section>';
      }

      // Par mois
      const mois = data.mois || [];
      if (mois.length) {
        const maxV = Math.max(1, ...mois.map(m => nbSel(m)));
        const libMois = m => { const [y, mm] = m.split('-'); return new Date(Number(y), Number(mm) - 1, 15).toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' }); };
        const objMois = mm => (data.objectifs || []).filter(o => o.mois === mm && (G.site == null || String(o.id_site) === String(G.site))).reduce((a, o) => a + Number(o.obj || 0), 0);
        const auj = new Date();
        const prMois = mm => { const [y, m] = mm.split('-').map(Number); const m0 = new Date(y, m - 1, 1, 12), m1 = new Date(y, m, 0, 12);
          if (auj < m0 || auj > m1) return 1; return Math.min(1, jOuvres(m0, auj) / (jOuvres(m0, m1) || 1)); };
        h += carte('Par mois', e(libSel()) + ' du mois contre l\'objectif de facturation VO du mois' + (G.site != null ? ' · ' + e(G.siteLabel) : '') + '.',
          '<div class="pl-tw"><table class="pl-t"><thead><tr><th>Mois</th><th class="l">' + e(libSel()) + ' / objectif VO</th><th>Taux</th><th>CA VoP HT</th><th>VoM</th><th>Casse</th><th>Inter-groupe</th></tr></thead><tbody>'
          + mois.map(m => {
              const vm = G.site == null ? nbSel(m) : (data.lignes || []).filter(l => catSel(l.cat) && String(l.id_site) === String(G.site) && String(l.df || '').slice(0, 7) === m.mois).length;
              const om = objMois(m.mois);
              return '<tr><td class="l">' + e(libMois(m.mois)) + '</td><td class="l">' + (om > 0 ? barreObj(vm, om, prMois(m.mois)) : '<span class="pl-vol"><i style="width:' + Math.max(4, 100 * vm / maxV) + '%"></i><b>' + vm + '</b></span>') + '</td>'
                + '<td>' + (om > 0 ? '<span class="pl-pill ' + (vm >= om ? 'ok' : vm >= om * prMois(m.mois) ? 'ok' : 'warn') + '">' + Math.round(100 * vm / om) + ' %</span>' : '<span class="pl-na">—</span>') + '</td>'
                + '<td>' + eur(m.ca_vop) + '</td><td>' + (m.vom || '<span class="pl-na">0</span>') + '</td><td>' + (m.casse || '<span class="pl-na">0</span>') + '</td><td>' + (m.groupe || '<span class="pl-na">0</span>') + '</td></tr>';
            }).join('')
          + '</tbody></table></div>');
      }

      // v49 : périmètre dépliable (groupe › marque › affaire › site › vendeur)
      h += perimetreVop();

      // Acheteurs pro restés en VoP
      const ac = data.a_classer || [];
      if (ac.length) h += carte('Acheteurs professionnels comptés en VoP', 'Sociétés qui ont acheté au moins 2 VO sur la période et ne sont pas dans la liste : classez les marchands, casses ou sociétés du groupe d\'un clic. Les loueurs et organismes de financement (LOA) restent en VoP si vous ne les classez pas.',
        '<div class="pl-tw cg-tw" style="max-height:380px"><table class="pl-t"><thead><tr><th>Client</th><th>Factures</th><th>CA HT</th><th>Classer en</th></tr></thead><tbody>'
        + ac.map(a => '<tr><td class="l">' + e(a.client || a.cle) + '</td><td>' + a.n + '</td><td>' + eur(a.ca) + '</td><td class="cg-act">'
          + [['VoM', 'VoM'], ['CASSE', 'Casse'], ['GROUPE', 'Groupe']].map(x => '<button type="button" class="cg-btn mini" data-cg-classer="' + x[0] + '" data-cg-lib="' + e(a.client || a.cle) + '">' + x[1] + '</button>').join(' ')
          + '</td></tr>').join('') + '</tbody></table></div>');

      // Factures
      const rows = filtreesVop();
      const vis = rows.slice(0, G.page);
      const extra = '<div class="cg-selbar">' + (G.site != null ? '<span class="cg-chip">' + e(G.siteLabel || 'Site') + ' <button type="button" data-cg-sitex aria-label="Retirer le filtre">×</button></span>' : '')
        + (G.vend ? '<span class="cg-chip">' + e(propre(G.vend)) + ' <button type="button" data-cg-vendx aria-label="Retirer le filtre vendeur">×</button></span>' : '')
        + '<span class="cg-nsel">' + rows.length + ' facture' + (rows.length > 1 ? 's' : '') + '</span></div>';
      let t = '';
      if (!rows.length) t = '<div class="pl-vide">Aucune facture avec ces filtres.</div>';
      else {
        t = '<div class="pl-tw cg-tw"><table class="pl-t cg-t"><thead><tr><th>Date</th><th class="l">Facture</th><th class="l">Site · vendeur</th><th class="l">Client facturé</th><th class="l">Véhicule</th><th>CA HT</th><th>Catégorie</th></tr></thead><tbody>'
          + vis.map(l => {
              const peutClasser = l.client && l.type_compte !== 'technique';
              const sel = peutClasser ? '<select class="pl-sel cg-mini" data-cg-reclasse="' + e(l.client) + '" title="Reclasser ce client pour toutes ses factures"><option value="">' + e(LIB_CAT[l.cat] || l.cat) + '</option>'
                  + ['VoP', 'VoM', 'CASSE', 'GROUPE'].filter(c => c !== l.cat).map(c => '<option value="' + c + '">→ ' + e(LIB_CAT[c]) + '</option>').join('') + '</select>'
                : '<span class="cg-st">' + e(LIB_CAT[l.cat] || l.cat) + '</span>';
              return '<tr><td>' + dateFr(l.df) + '</td><td class="l"><b>' + e(l.num || l.numero_document) + '</b><small>' + e(l.dep || '') + '</small></td>'
                + '<td class="l">' + e(propre(l.site) || '—') + '<small>' + e(propre(l.vendeur) || '') + '</small></td>'
                + '<td class="l">' + e(l.client || 'Client non retrouvé') + (l.utilisateur && l.client && l.type_compte !== 'particulier' && l.utilisateur.toUpperCase() !== String(l.client).toUpperCase() ? '<small>utilisateur : ' + e(propre(l.utilisateur)) + '</small>' : '') + (l.fin ? '<small>' + e(l.fin) + '</small>' : '') + '</td>'
                + '<td class="l">' + e(l.desig || '') + '<small class="cg-vin">' + e(l.vin || '') + '</small></td>'
                + '<td>' + eur(l.ca_veh) + '</td><td>' + sel + '</td></tr>';
            }).join('') + '</tbody></table></div>';
        if (rows.length > vis.length) t += '<div class="cg-plus"><button type="button" data-cg-plus>Afficher ' + Math.min(200, rows.length - vis.length) + ' factures de plus</button><span>' + vis.length + ' sur ' + rows.length + '</span></div>';
      }
      h += carte('Factures', (data.total_lignes > (data.lignes || []).length ? 'Les ' + (data.lignes || []).length + ' plus récentes sur ' + data.total_lignes + ' — resserrez la période pour tout voir. ' : '') + 'Le menu de la colonne Catégorie reclasse le client pour toutes ses factures.', t, extra);

      // Liste de classement
      let lc = '<button type="button" class="cg-btn" data-cg-liste>' + (listeOuverte ? 'Masquer' : 'Afficher') + ' la liste (' + (data.liste || 0) + ' clients)</button>';
      if (listeOuverte) {
        const L = listeClasses || [];
        lc += L.length ? '<div class="pl-tw cg-tw" style="max-height:360px;margin-top:10px"><table class="pl-t"><thead><tr><th>Client</th><th>Catégorie</th><th>Origine</th><th></th></tr></thead><tbody>'
          + L.map(x => '<tr><td class="l">' + e(x.libelle) + '</td><td>' + e(LIB_CAT[x.categorie] || x.categorie) + '</td><td><small>' + e(x.source || '') + '</small></td><td><button type="button" class="cg-btn mini" data-cg-classer="VoP" data-cg-lib="' + e(x.libelle) + '">Remettre en VoP</button></td></tr>').join('')
          + '</tbody></table></div>' : '<p class="pl-note">Chargement…</p>';
      }
      h += carte('Liste de classement des clients', 'Marchands, casses et sociétés du groupe exclus des VoP. Rapprochement sur le nom, sans tenir compte de la civilité ni de la forme juridique (« Sté », « SAS », « GGE »…).', lc);
      h += '<p class="pl-note pied">Source : factures de vente VO du DMS DBS (dernière facture reçue le ' + e(dateFr(data.maj)) + '), préparées une fois par heure. Client facturé = propriétaire de la facture ; en LOA, c\'est l\'organisme de financement et l\'utilisateur est indiqué en dessous. CA HT = chiffre d\'affaires véhicule de la facture.</p>';
      return h;
    }


    // ---- v50 : COMMANDES ET LIVRAISONS VN ------------------------------------
    //  Commandes : BDC BACS nets de l'univers VN (règle de Performances).
    //  Livraisons : AMC Toyota (portail Suivi Performance Commerciale), objectif
    //  AMC de la concession ; sous la concession, AMC rattachées au bon de
    //  commande (site et vendeur). Reste à faire = objectif − réalisé.
    //  Carnet : transmis à Toyota, sans AMC, non facturé dans le DMS.
    // v56 : périodes de mois entiers (ticket #56) — l'onglet Facturation prend le
    // sélecteur commun ; une période de plusieurs mois additionne les mois
    // (réalisé et objectifs), le carnet et les cumuls d'année sont ceux du dernier mois.
    const ymdF = d => ymdC(d);
    function moisDe(du, au) {
      const L = []; let a = Number(String(du).slice(0, 4)), m = Number(String(du).slice(5, 7));
      const a1 = Number(String(au).slice(0, 4)), m1 = Number(String(au).slice(5, 7));
      while (a < a1 || (a === a1 && m <= m1)) { L.push([a, m]); m++; if (m > 12) { m = 1; a++; } if (L.length > 60) break; }
      return L;
    }
    function libPer(du, au) {
      const L = moisDe(du, au), [a0, m0] = L[0], [a1, m1] = L[L.length - 1];
      if (L.length === 1) return MOIS_L[m0 - 1] + ' ' + a0;
      return MOIS_L[m0 - 1] + (a0 !== a1 ? ' ' + a0 : '') + ' → ' + MOIS_L[m1 - 1] + ' ' + a1;
    }
    function prorataPer(du, au) {
      const L = moisDe(du, au), [a0, m0] = L[0], [a1, m1] = L[L.length - 1];
      const p0 = new Date(a0, m0 - 1, 1, 12), p1 = new Date(a1, m1, 0, 12), auj = new Date(); auj.setHours(12, 0, 0, 0);
      const tot = jOuvres(p0, p1);
      if (auj < p0) return { pr: 0, restants: tot, tot };
      if (auj > p1) return { pr: 1, restants: 0, tot };
      const ec = jOuvres(p0, auj), dem = new Date(auj); dem.setDate(dem.getDate() + 1);
      return { pr: tot ? ec / tot : 1, restants: dem <= p1 ? jOuvres(dem, p1) : 0, tot };
    }
    async function parMois(L, f) {
      const out = [];
      for (let i = 0; i < L.length; i += 6) out.push(...await Promise.all(L.slice(i, i + 6).map(f)));
      return out;
    }
    function barreFact(S, pre) {
      ODP.css(doc);
      return ODP.barre(S.du, S.au, pre, DPL ? DPL.bouton(S.du, S.au, 'data-' + pre + '-dp="1"', 'Choisir les dates') : '<b class="cg-vn-mois odp-lib">' + e(libPer(S.du, S.au)) + '</b>');
    }
    const V = G.vn = G.vn || { a: null, m: null, univ: 'VN', dep: {} };
    if (!V.du) { const n = new Date(); V.du = ymdF(new Date(n.getFullYear(), n.getMonth(), 1, 12)); V.au = ymdF(n); }
    let dataVn = null, chargeVn = false, erreurVn = null;
    const MOIS_L = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    function moisVn() { const L = moisDe(V.du, V.au); return L[L.length - 1]; }
    function fusionVn(list) {
      const der = list[list.length - 1] || {}, L = new Map(), C = new Map(), S = new Map(), U = new Map();
      list.forEach((d, i) => {
        (d.lignes || []).forEach(l => {
          const k = l.id_site + '|' + l.id_user;
          const o = L.get(k) || Object.assign({}, l, { cdes: 0, cdes_gc: 0, obj_cdes: 0, livr: 0, carnet_mois: 0, carnet_retard: 0, carnet: 0 });
          o.cdes += Number(l.cdes || 0); o.cdes_gc += Number(l.cdes_gc || 0); o.obj_cdes += Number(l.obj_cdes || 0); o.livr += Number(l.livr || 0);
          if (i === list.length - 1) { o.carnet_mois = Number(l.carnet_mois || 0); o.carnet_retard = Number(l.carnet_retard || 0); o.carnet = Number(l.carnet || 0); }
          L.set(k, o);
        });
        (d.concessions || []).forEach(c => {
          const o = C.get(String(c.id_affaire)) || Object.assign({}, c, { obj_amc: null, amc: null });
          if (c.obj_amc != null) o.obj_amc = Number(o.obj_amc || 0) + Number(c.obj_amc);
          if (c.amc != null) o.amc = Number(o.amc || 0) + Number(c.amc);
          C.set(String(c.id_affaire), o);
        });
        (d.sites || []).forEach(x => S.set(String(x.id_site), x));
        (d.vendeurs || []).forEach(x => U.set(String(x.id_user), x));
      });
      return Object.assign({}, der, { lignes: [...L.values()], concessions: [...C.values()], sites: [...S.values()], vendeurs: [...U.values()] });
    }
    async function chargerVn(t) {
      const [a, m] = moisVn();
      try {
        // v75 : un appel par ANNÉE civile (p_mois → p_mois_fin) au lieu d'un par mois :
        // la fonction rend directement les cumuls de la plage (vérifié identique au cumul
        // mois par mois) ; une année = 1 appel (~1 s) au lieu de 12 appels concurrents.
        const parAn = new Map();
        moisDe(V.du, V.au).forEach(([aa, mm]) => { const x = parAn.get(aa); if (x) x[1] = mm; else parAn.set(aa, [mm, mm]); });
        const res = await Promise.all([...parAn].map(([aa, [m1, m2]]) => sb.rpc('cg_vn_suivi', { p_annee: aa, p_mois: m1, p_mois_fin: m2 })));
        if (t !== jeton) return;
        const ko = res.find(r => r.error); if (ko) throw ko.error;
        dataVn = fusionVn(res.map(r => r.data || {})); chargeVn = true; erreurVn = null;
        const T = totVn(null);
        if (moisDe(V.du, V.au).length === 1 && a === new Date().getFullYear() && m === new Date().getMonth() + 1) compteurs.vn = T.cdes.toLocaleString('fr-FR') + ' cdes';
      } catch (x) { if (t !== jeton) return; erreurVn = (x && x.message) || String(x); chargeVn = true; }
      charge = true; rendre();
    }
    function compterVn() {
      if (!FACT || compteurs.vn != null) return;
      const n = new Date();
      sb.rpc('cg_vn_suivi', { p_annee: n.getFullYear(), p_mois: n.getMonth() + 1 }).then(x => {
        if (x.error || !x.data) return;
        const c = (x.data.lignes || []).reduce((s0, l) => s0 + Number(l.cdes || 0), 0);
        compteurs.vn = c.toLocaleString('fr-FR') + ' cdes'; rendre();
      }).catch(() => {});
    }
    // Prorata du mois en jours ouvrés (lundi-samedi) : 1 pour un mois terminé.
    function prorataVn() { return prorataPer(V.du, V.au); }
    const siteVn = id => ((dataVn && dataVn.sites) || []).find(x => String(x.id_site) === String(id)) || {};
    const vendVn = id => ((dataVn && dataVn.vendeurs) || []).find(x => String(x.id_user) === String(id)) || {};
    // Agrégat d'une liste de lignes (site × vendeur) ; ids = sites (null = tout), user = un vendeur.
    function totVn(ids, user) {
      const o = { cdes: 0, gc: 0, obj: 0, livr: 0, cm: 0, cr: 0, c: 0 };
      const ok = ids == null ? null : ids.map(String);
      ((dataVn && dataVn.lignes) || []).forEach(l => {
        if (ok && ok.indexOf(String(l.id_site)) < 0) return;
        if (user != null && String(l.id_user) !== String(user)) return;
        o.cdes += Number(l.cdes || 0); o.gc += Number(l.cdes_gc || 0); o.obj += Number(l.obj_cdes || 0); o.livr += Number(l.livr || 0);
        o.cm += Number(l.carnet_mois || 0); o.cr += Number(l.carnet_retard || 0); o.c += Number(l.carnet || 0);
      });
      return o;
    }
    // AMC officielles Toyota (objectif et réalisé) des affaires listées.
    function amcVn(affaires) {
      const C = ((dataVn && dataVn.concessions) || []).filter(c => affaires == null || affaires.map(String).indexOf(String(c.id_affaire)) >= 0);
      const avec = C.filter(c => c.obj_amc != null || c.amc != null);
      if (!avec.length) return null;
      return { obj: avec.reduce((s0, c) => s0 + Number(c.obj_amc || 0), 0), amc: avec.reduce((s0, c) => s0 + Number(c.amc || 0), 0) };
    }
    function barreVn(v, o, pr) {
      if (!(o > 0)) return '<b>' + v.toLocaleString('fr-FR') + '</b> <span class="pl-na">· pas d\'objectif</span>';
      return barreObj(v, Math.round(o), pr);
    }
    function rafVn(v, o, P0) {
      if (!(o > 0)) return '<span class="pl-na">—</span>';
      const raf = Math.max(0, Math.round(o) - v);
      if (!raf) return '<b class="cg-vert">atteint</b>';
      const attendu = Math.round(o * P0.pr);
      const cls = P0.pr >= 1 || v < attendu ? 'cg-rouge' : '';
      return '<b class="' + cls + '">' + raf.toLocaleString('fr-FR') + '</b>' + (P0.restants > 0 ? ' <small>' + (Math.ceil(10 * raf / P0.restants) / 10).toLocaleString('fr-FR') + ' / jour</small>' : '');
    }
    function arbreVn() {
      const L = (dataVn && dataVn.lignes) || [];
      const ids = [...new Set(L.map(l => String(l.id_site)))];
      const R = new Map();
      ids.forEach(id => {
        const x = siteVn(id), rk = x.reseau || '—', ak = x.id_affaire != null ? String(x.id_affaire) : '—';
        if (!R.has(rk)) R.set(rk, { lab: rk === '—' ? 'Sans marque' : propre(rk), aff: new Map() });
        const M = R.get(rk);
        if (!M.aff.has(ak)) M.aff.set(ak, { lab: propre(x.affaire) || 'Sans affaire', id_affaire: x.id_affaire, sites: [] });
        M.aff.get(ak).sites.push(id);
      });
      const feuille = (id, sub, affaireSeule) => ({
        lv: 'site', k: 's:' + id, lab: propre(siteVn(id).site) || 'Site ' + id, sub: sub || '', ids: [id],
        affaires: affaireSeule != null ? [affaireSeule] : null, lexus: String(siteVn(id).reseau || '').toUpperCase() === 'LEXUS',
        enfants: [...new Set(L.filter(l => String(l.id_site) === id).map(l => String(l.id_user)))]
          .map(u => ({ lv: 'vendeur', k: 'v:' + id + '|' + u, lab: propre(vendVn(u).nom) || 'Vendeur ' + u, sub: vendVn(u).actif === false ? 'compte inactif' : '', ids: [id], user: u, enfants: [] }))
      });
      const marques = [...R.entries()].map(([rk, M]) => {
        const lexus = String(rk).toUpperCase() === 'LEXUS';
        const aff = [...M.aff.values()].map(A => {
          if (A.sites.length === 1) { const f = feuille(A.sites[0], A.lab, A.id_affaire); f.lexus = lexus; return f; }
          return { lv: 'affaire', k: 'a:' + rk + '|' + A.id_affaire, lab: A.lab, sub: A.sites.length + ' sites', ids: A.sites, affaires: [A.id_affaire], lexus,
            enfants: A.sites.map(id => { const f = feuille(id, ''); f.lexus = lexus; return f; }) };
        });
        return { lv: 'reseau', k: 'r:' + rk, lab: M.lab, sub: aff.length + (aff.length > 1 ? ' affaires' : ' affaire'), lexus,
          ids: [].concat(...aff.map(a => a.ids)), affaires: [].concat(...aff.map(a => a.affaires || [])), enfants: aff };
      });
      const enfants = marques.length === 1 ? marques[0].enfants : marques;
      return { lv: 'all', k: 'all', lab: 'Tout le groupe', sub: ids.length + ' sites', ids: null, affaires: null, enfants };
    }
    function rendreVn() {
      const [a, m] = moisVn();
      const P0 = prorataVn();
      const unMoisVn = moisDe(V.du, V.au).length === 1;
      let h = '<div class="pl-bar"><span class="pl-lbl">Période</span>' + barreFact(V, 'vn')
        + '<span class="cg-outils"><button type="button" class="cg-btn" data-vn-xls="mois" title="Commandes BACS VN de la période, avec livraison souhaitée, date et code AMC">⇩ Excel · commandes VN ' + (unMoisVn ? 'du mois' : 'de la période') + '</button><button type="button" class="cg-btn" data-vn-xls="carnet" title="Commandes VN transmises à Toyota, sans AMC et non facturées">⇩ Excel · carnet non livré</button></span></div>';
      h += '<div class="pp-regles cg-regle"><b>Les règles :</b> <b>commandes</b> = bons de commande BACS validés, transmis ou clôturés de l\'univers VN (VD/VK compris, sauf ceux des vendeurs VO et ceux des concessions Lexus, comptés en VO), grands comptes compris (Performances les montre à part), contre l\'objectif VN de la page Objectifs (particuliers + pro). <b>Livraisons</b> = AMC Toyota du mois, contre l\'objectif AMC de la concession fixé par Toyota. <b>Reste à faire</b> = objectif − réalisé, et ce qu\'il faut faire par jour ouvré restant (lundi-samedi). <b>Carnet</b> = commandes transmises à Toyota, sans AMC et non facturées dans le DMS : « livrable » si la livraison souhaitée tombe au plus tard ce mois-ci.</div>';
      if (toast) h += '<div class="cg-toast">' + toast + '</div>';
      if (!chargeVn && !dataVn) return h + '<div class="pl-vide">Chargement des commandes et livraisons…</div>';
      if (erreurVn) return h + '<div class="pl-vide err">Le suivi n\'a pas pu être chargé : ' + e(erreurVn) + '</div>';
      const T = totVn(null), A = amcVn(null);
      const rafC = Math.max(0, Math.round(T.obj) - T.cdes), rafL = A ? Math.max(0, Math.round(A.obj) - A.amc) : null;
      const parJ = (r) => P0.restants > 0 && r > 0 ? (Math.ceil(10 * r / P0.restants) / 10).toLocaleString('fr-FR') + ' par jour ouvré restant' : (r > 0 ? 'mois terminé' : 'objectif atteint');
      h += '<div class="pl-tiles">'
        + tuile('Commandes VN', T.cdes.toLocaleString('fr-FR') + (T.obj > 0 ? ' <small>/ ' + Math.round(T.obj).toLocaleString('fr-FR') + '</small>' : ''), (T.obj > 0 ? Math.round(100 * T.cdes / T.obj) + ' % de l\'objectif · attendu à date ' + Math.round(T.obj * P0.pr).toLocaleString('fr-FR') : 'pas d\'objectif saisi pour ce mois') + (T.gc ? ' · dont ' + T.gc.toLocaleString('fr-FR') + ' grands comptes' : ''), T.obj > 0 ? (T.cdes >= T.obj * P0.pr ? 'ok' : 'warn') : '')
        + tuile('Reste à faire commandes', T.obj > 0 ? rafC.toLocaleString('fr-FR') : '—', T.obj > 0 ? parJ(rafC) : '', T.obj > 0 ? (rafC ? '' : 'ok') : '')
        + tuile('Livraisons (AMC Toyota)', A ? A.amc.toLocaleString('fr-FR') + ' <small>/ ' + Math.round(A.obj).toLocaleString('fr-FR') + '</small>' : '—', A && A.obj > 0 ? Math.round(100 * A.amc / A.obj) + ' % de l\'objectif Toyota · attendu à date ' + Math.round(A.obj * P0.pr).toLocaleString('fr-FR') : 'objectif AMC non publié', A && A.obj > 0 ? (A.amc >= A.obj * P0.pr ? 'ok' : 'warn') : '')
        + tuile('Reste à faire livraisons', rafL == null ? '—' : rafL.toLocaleString('fr-FR'), rafL == null ? '' : parJ(rafL), rafL === 0 ? 'ok' : '')
        + tuile('Carnet livrable ce mois', T.cm.toLocaleString('fr-FR'), rafL ? (T.cm >= rafL ? 'couvre le reste à faire livraisons' : 'manque ' + (rafL - T.cm).toLocaleString('fr-FR') + ' pour couvrir le reste à faire') : 'livraison souhaitée au plus tard ce mois-ci', rafL ? (T.cm >= rafL ? 'ok' : 'crit') : '')
        + tuile('Carnet total', T.c.toLocaleString('fr-FR'), T.cr ? T.cr.toLocaleString('fr-FR') + ' en retard sur la livraison souhaitée' : 'aucun retard', T.cr ? 'warn' : '')
        + '</div>';
      // Périmètre dépliable
      const racine = arbreVn();
      let t = '';
      const ligne = (n, prof) => {
        const S = totVn(n.ids, n.user), pli = n.enfants.length > 0;
        const ouv = pli && (n.lv === 'all' || n.lv === 'reseau' ? V.dep[n.k] !== false : V.dep[n.k] === true);
        // À la concession et au-dessus : AMC officielles Toyota ; dessous : AMC rattachées aux commandes.
        const off = (n.lv === 'all' || n.lv === 'reseau' || n.lv === 'affaire' || (n.lv === 'site' && n.affaires)) && !n.lexus ? amcVn(n.affaires) : null;
        const livr = n.lexus ? null : (off ? off.amc : S.livr);
        t += '<tr class="cg-per p' + Math.min(prof, 4) + (n.lv === 'all' ? ' pr-tot' : '') + '"><td class="l"><div class="cg-noeud" style="padding-left:' + (prof * 18) + 'px">'
          + (pli ? '<button type="button" class="cg-chev" data-vn-dep="' + e(n.k) + '" aria-expanded="' + ouv + '" aria-label="' + (ouv ? 'Replier ' : 'Déplier ') + e(n.lab) + '">' + (ouv ? '▾' : '▸') + '</button>' : '<span class="cg-chev vide"></span>')
          + '<span><b>' + e(n.lab) + '</b>' + (n.sub ? ' <small>' + e(n.sub) + '</small>' : '') + '</span></div></td>'
          + '<td class="l">' + barreVn(S.cdes, S.obj, P0.pr) + '</td><td>' + rafVn(S.cdes, S.obj, P0) + '</td>'
          + '<td class="l">' + (livr == null ? '<span class="pl-na">' + (n.lexus ? 'pas d\'AMC Lexus' : '—') + '</span>' : off && off.obj > 0 ? barreObj(livr, Math.round(off.obj), P0.pr) : '<b>' + livr.toLocaleString('fr-FR') + '</b>') + '</td>'
          + '<td>' + (off && off.obj > 0 ? rafVn(off.amc, off.obj, P0) : '<span class="pl-na">—</span>') + '</td>'
          + '<td>' + (S.cm || '<span class="pl-na">0</span>') + '</td><td>' + (S.cr ? '<b class="cg-rouge">' + S.cr + '</b>' : '<span class="pl-na">0</span>') + '</td><td>' + (S.c || '<span class="pl-na">0</span>') + '</td></tr>';
        if (ouv) n.enfants.map(x => ({ x, v: totVn(x.ids, x.user).cdes })).sort((p, q) => (q.v - p.v) || String(p.x.lab).localeCompare(String(q.x.lab), 'fr')).forEach(z => ligne(z.x, prof + 1));
      };
      ligne(racine, 0);
      h += carte('Par périmètre', 'Le chevron déplie marques, affaires, sites puis vendeurs. À la concession, les livraisons sont les AMC officielles de Toyota ; sous la concession, ce sont les AMC rattachées à un bon de commande BACS du site ou du vendeur (leur somme peut être un peu inférieure).',
        '<div class="pl-tw"><table class="pl-t cg-sites cg-pert"><thead><tr><th class="l">Périmètre</th><th class="l">Commandes / objectif</th><th>Reste à faire cdes</th><th class="l">Livraisons AMC / objectif</th><th>Reste à faire livr.</th><th>Carnet livrable ce mois</th><th>dont en retard</th><th>Carnet total</th></tr></thead><tbody>'
        + t + '</tbody></table></div>');
      h += '<p class="pl-note pied">Commandes : BACS. Livraisons et objectifs AMC : portail Toyota « Suivi Performance Commerciale », relevé toutes les heures (dernière mise à jour ' + e(dateFr(dataVn.amc_maj)) + ') ; Lexus n\'est pas couvert. Rythme attendu : ' + (P0.pr < 1 ? Math.round(100 * P0.pr) + ' % du mois écoulé en jours ouvrés' : 'mois terminé') + '.</p>';
      return h;
    }
    async function exporterVn(btn, quoi, univ, per) {
      // v52 : l'univers est celui de l'onglet (VN ici, VO depuis Facturation › VO).
      // v56 : toute la période choisie (mois entiers).
      univ = univ || 'VN';
      per = per || V;
      const Lm = moisDe(per.du, per.au), [a0, m0] = Lm[0], [a, m] = Lm[Lm.length - 1];
      const deb = a0 + '-' + String(m0).padStart(2, '0') + '-01';
      const fin = ymdC(new Date(a, m, 0, 12));
      const suf = Lm.length === 1 ? a + '-' + String(m).padStart(2, '0') : deb.slice(0, 7) + '_' + fin.slice(0, 7);
      btn.disabled = true; const lib = btn.textContent; btn.textContent = '⇩ Préparation…';
      try {
        // v73 (ticket #65) : un appel par mois (3 en parallèle), concaténés dans l'ordre,
        // pour qu'un export trimestriel ou annuel reste loin du délai de 8 s de l'API.
        let rows;
        if (quoi === 'carnet') {
          const r = await sb.rpc('cg_commandes_export', { p_deb: null, p_fin: null, p_univers: univ, p_carnet: true });
          if (r.error) throw r.error;
          rows = r.data || [];
        } else {
          const parts = new Array(Lm.length); let i = 0, faits = 0;
          const tranche = async () => {
            while (i < Lm.length) {
              const k = i++, [ak, mk] = Lm[k];
              const d0 = ak + '-' + String(mk).padStart(2, '0') + '-01', d1 = ymdC(new Date(ak, mk, 0, 12));
              const r = await sb.rpc('cg_commandes_export', { p_deb: d0, p_fin: d1, p_univers: univ, p_carnet: false });
              if (r.error) throw r.error;
              parts[k] = r.data || [];
              faits++; if (Lm.length > 1) btn.textContent = '⇩ Préparation… ' + faits + '/' + Lm.length + ' mois';
            }
          };
          await Promise.all([tranche(), tranche(), tranche()]);
          rows = [].concat(...parts);
        }
        btn.disabled = false; btn.textContent = lib;
        const u = univ === 'tout' ? 'VN_VO' : univ;
        await envoyerXls(btn, rows, quoi === 'carnet' ? 'carnet_non_livre_' + u + '_' + ymdC(new Date()) + '.xlsx' : 'commandes_BACS_' + u + '_' + suf + '.xlsx', quoi === 'carnet' ? 'Carnet non livré' : 'Commandes BACS');
      } catch (x) {
        btn.disabled = false; btn.textContent = lib;
        toast = 'L\'export a échoué : ' + e((x && x.message) || x); rendre(); setTimeout(() => { toast = ''; rendre(); }, 6000);
      }
    }
    function lierVn(on) {
      ODP.lier(host, 'vn', () => [V.du, V.au], (a, z) => { V.du = a; V.au = z; chargeVn = false; charger(); });
      { const bdp = host.querySelector('[data-vn-dp]'); if (bdp && DPL) bdp.addEventListener('click', () => DPL.ouvrir(bdp, V.du, (a, z) => { V.du = a; V.au = z; chargeVn = false; charger(); })); }
      on('[data-vn-xls]', 'click', ev => exporterVn(ev.currentTarget, ev.currentTarget.getAttribute('data-vn-xls')));
      on('[data-vn-dep]', 'click', ev => { ev.stopPropagation(); const k = ev.currentTarget.getAttribute('data-vn-dep'); V.dep[k] = ev.currentTarget.getAttribute('aria-expanded') !== 'true'; rendre(); });
    }


    // ---- v51 : FACTURATION VO -------------------------------------------------
    //  Véhicules VO facturés (DMS) contre l'objectif saisonnalisé du site
    //  (Objectifs › VO › Facturation par site), mois et cumul de l'année.
    //  Easy = factures en LOA, crédit = factures à crédit, pénétration = les
    //  deux ; TIS = VIN présent dans les justificatifs TIS VO de Toyota.
    const F = G.vf = G.vf || { a: null, m: null, regle: 'vop', dep: {} };
    let dataVf = null, chargeVf = false, erreurVf = null;
    // Par défaut le dernier mois clos les 5 premiers jours du mois, sinon le mois en cours.
    if (!F.du) {
      const n = new Date(), d = new Date(n.getFullYear(), n.getMonth() - (n.getDate() <= 5 ? 1 : 0), 1, 12);
      F.du = ymdF(d); const f = new Date(d.getFullYear(), d.getMonth() + 1, 0, 12); F.au = ymdF(f > n ? n : f);
    }
    function moisVf() { const L = moisDe(F.du, F.au); return L[L.length - 1]; }
    async function chargerVoFact(t) {
      try {
        // Un seul appel pour toute la période (perf_facturation_vo_periode).
        const r = await sb.rpc('perf_facturation_vo_periode', { p_deb: F.du.slice(0, 8) + '01', p_fin: F.au, p_regle: F.regle });
        if (t !== jeton) return;
        if (r.error) throw r.error;
        dataVf = r.data || {}; chargeVf = true; erreurVf = null;
        const T = totVf(null);
        compteurs.vo_fact = T.nb_m.toLocaleString('fr-FR') + ' VH en ' + libPer(F.du, F.au) + (T.obj_m ? ' · ' + Math.round(100 * T.nb_m / T.obj_m) + ' % de l\'objectif' : '');
      } catch (x) { if (t !== jeton) return; erreurVf = (x && x.message) || String(x); chargeVf = true; }
      charge = true; rendre();
    }
    const siteVf = id => ((dataVf && dataVf.sites) || []).find(x => String(x.id_site) === String(id)) || {};
    function totVf(ids, vendeur) {
      const o = { nb_m: 0, easy_m: 0, credit_m: 0, tis_m: 0, nb_a: 0, easy_a: 0, credit_a: 0, tis_a: 0, obj_m: 0, obj_a: 0, obj_an: 0, att_m: 0 };
      const ok = ids == null ? null : ids.map(String);
      ((dataVf && dataVf.lignes) || []).forEach(l => {
        if (ok && ok.indexOf(String(l.id_site)) < 0) return;
        if (vendeur != null && l.vendeur !== vendeur) return;
        ['nb_m', 'easy_m', 'credit_m', 'tis_m', 'nb_a', 'easy_a', 'credit_a', 'tis_a'].forEach(k => { o[k] += Number(l[k] || 0); });
      });
      if (vendeur == null) ((dataVf && dataVf.objectifs) || []).forEach(x => {
        if (ok && ok.indexOf(String(x.id_site)) < 0) return;
        o.obj_m += Number(x.obj_m || 0); o.obj_a += Number(x.obj_a || 0); o.obj_an += Number(x.obj_an || 0);
      });
      // v83 : attendu à date = somme des objectifs de chaque mois, au rythme des jours ouvrés du mois.
      if (vendeur == null) ((dataVf && dataVf.objectifs_mois) || []).forEach(x => {
        if (ok && ok.indexOf(String(x.id_site)) < 0) return;
        o.att_m += Number(x.obj || 0) * prorataPer(x.mois + '-01', x.mois + '-01').pr;
      });
      o.pr_m = o.obj_m > 0 ? Math.min(1, o.att_m / o.obj_m) : 1;
      return o;
    }
    const pctVf = (a, b) => b ? Math.round(100 * a / b) + ' %' : '<span class="pl-na">—</span>';
    function pillVf(v, o) {
      if (!(o > 0)) return '<span class="pl-na">—</span>';
      const t = Math.round(100 * v / o);
      return '<span class="pl-pill ' + (t >= 100 ? 'ok' : t >= 90 ? 'warn' : 'crit') + '">' + t + ' %</span>';
    }
    function arbreVf() {
      const L = (dataVf && dataVf.lignes) || [];
      const ids = [...new Set(((dataVf && dataVf.sites) || []).map(x => String(x.id_site)))];
      const R = new Map();
      ids.forEach(id => {
        const x = siteVf(id), rk = x.reseau || '—', ak = x.id_affaire != null ? String(x.id_affaire) : '—';
        if (!R.has(rk)) R.set(rk, { lab: rk === '—' ? 'Sans marque' : propre(rk), aff: new Map() });
        const M = R.get(rk);
        if (!M.aff.has(ak)) M.aff.set(ak, { lab: propre(x.affaire) || 'Sans affaire', sites: [] });
        M.aff.get(ak).sites.push(id);
      });
      const feuille = (id, sub) => ({
        lv: 'site', k: 's:' + id, lab: propre(siteVf(id).site) || 'Site ' + id, sub: sub || '', ids: [id],
        enfants: [...new Set(L.filter(l => String(l.id_site) === id).map(l => l.vendeur))]
          .map(v => ({ lv: 'vendeur', k: 'v:' + id + '|' + v, lab: propre(v), sub: '', ids: [id], vendeur: v, enfants: [] }))
      });
      const marques = [...R.entries()].map(([rk, M]) => {
        const aff = [...M.aff.values()].map(A => A.sites.length === 1 ? feuille(A.sites[0], A.lab)
          : { lv: 'affaire', k: 'a:' + rk + '|' + A.lab, lab: A.lab, sub: A.sites.length + ' sites', ids: A.sites, enfants: A.sites.map(id => feuille(id, '')) });
        return { lv: 'reseau', k: 'r:' + rk, lab: M.lab, sub: aff.length + (aff.length > 1 ? ' affaires' : ' affaire'), ids: [].concat(...aff.map(a => a.ids)), enfants: aff };
      });
      return { lv: 'all', k: 'all', lab: 'Tout le groupe', sub: ids.length + ' sites', ids: null, enfants: marques };
    }
    const REGLES_VF = [['vop', 'Particuliers et pros', 'Clients particuliers et professionnels (VoP).'],
      ['vop_vom', '+ marchands', 'VoP et ventes aux marchands (VoM).'],
      ['tout', 'Toutes les factures', 'Toutes les factures VO, inter-groupe et casse comprises.']];
    // v82 : les deux volets du rapport ; la période et les catégories suivent de l'un à l'autre.
    function voletsVf() {
      if (!FACT || detailOk !== true) return '';
      return '<div class="pl-bar"><div class="pl-seg" role="tablist" aria-label="Volets du rapport">'
        + [['vo_fact', 'Contre l\'objectif'], ['vop', 'Détail et contrôle']].map(x => '<button type="button" role="tab" aria-selected="' + (G.ctl === x[0]) + '" class="' + (G.ctl === x[0] ? 'on' : '') + '" data-vf-volet="' + x[0] + '">' + x[1] + '</button>').join('') + '</div></div>';
    }
    const CATS_REGLE = { vop: ['VoP'], vop_vom: ['VoP', 'VoM'], tout: CATS };
    function versDetail() { G.du = F.du.slice(0, 8) + '01'; G.au = F.au; G.cats = (CATS_REGLE[F.regle] || ['VoP']).slice(); G.page = 200; }
    function versObjectif() {
      const [d, f] = periode(); F.du = d; F.au = f;
      const k = Object.keys(CATS_REGLE).find(x => CATS_REGLE[x].join() === G.cats.join()); if (k) F.regle = k;
    }
    // v87 : reste à faire par paliers. Sous 100 % : ce qui manque pour 100 % de l'objectif ;
    // 100 % atteint : ce qui manque pour 120 % ; 120 % atteint : dépassement.
    function resteVf(nb, obj) {
      if (!(obj > 0)) return null;
      const c100 = Math.ceil(obj - 1e-9), c120 = Math.ceil(obj * 1.2 - 1e-9);
      if (nb < c100) return { palier: 100, reste: c100 - nb, cible: c100 };
      if (nb < c120) return { palier: 120, reste: c120 - nb, cible: c120 };
      return { palier: 0, reste: 0, cible: c120, au_dela: nb - c120 };
    }
    function celluleResteVf(nb, obj) {
      const r = resteVf(nb, obj);
      if (!r) return '<td class="cg-raf"><small>—</small></td>';
      if (r.palier === 100) return '<td class="cg-raf" title="' + e('Encore ' + r.reste + ' pour atteindre 100 % (' + r.cible + ' véhicules)') + '"><b>' + r.reste.toLocaleString('fr-FR') + '</b> <small>→ 100 %</small></td>';
      if (r.palier === 120) return '<td class="cg-raf p120" title="' + e('100 % atteint ; encore ' + r.reste + ' pour 120 % (' + r.cible + ' véhicules)') + '"><span class="cg-raf-ok">✓</span> <b>' + r.reste.toLocaleString('fr-FR') + '</b> <small>→ 120 %</small></td>';
      return '<td class="cg-raf p120" title="' + e('120 % atteint (' + r.cible + ' véhicules)' + (r.au_dela ? ', ' + r.au_dela + ' au-delà' : '')) + '"><span class="cg-raf-ok">✓ 120 %</span>' + (r.au_dela ? ' <small>+' + r.au_dela.toLocaleString('fr-FR') + '</small>' : '') + '</td>';
    }
    function rendreVoFact() {
      const [a, m] = moisVf();
      const lp = libPer(F.du, F.au), unMois = moisDe(F.du, F.au).length === 1;
      let h = voletsVf() + '<div class="pl-bar"><span class="pl-lbl">Période</span>' + barreFact(F, 'vf')
        + '<span class="pl-lbl">Véhicules comptés</span><div class="pl-seg">'
        + REGLES_VF.map(x => '<button type="button" class="' + (F.regle === x[0] ? 'on' : '') + '" data-vf-regle="' + x[0] + '" title="' + e(x[2]) + '">' + x[1] + '</button>').join('') + '</div>'
        + '<span class="cg-outils"><button type="button" class="cg-btn" data-vf-xls title="Le tableau ci-dessous, au format du suivi de facturation VO">⇩ Excel · facturation</button><button type="button" class="cg-btn" data-vf-cmd title="Commandes BACS VO de la période, avec livraison souhaitée">⇩ Excel · commandes VO ' + (unMois ? 'du mois' : 'de la période') + '</button></span></div>';
      if (toast) h += '<div class="cg-toast">' + toast + '</div>';
      if (!chargeVf && !dataVf) return h + '<div class="pl-vide">Chargement de la facturation VO…</div>';
      if (erreurVf) return h + '<div class="pl-vide err">La facturation VO n\'a pas pu être chargée : ' + e(erreurVf) + '</div>';
      const T = totVf(null), pr = T.pr_m;
      const cibleTis = Number(dataVf.cible_tis || 0);
      h += '<div class="pl-tiles">'
        + tuile('Facturés en ' + lp, T.nb_m.toLocaleString('fr-FR') + (T.obj_m ? ' <small>/ ' + T.obj_m.toLocaleString('fr-FR') + '</small>' : ''), T.obj_m ? Math.round(100 * T.nb_m / T.obj_m) + ' % de l\'objectif' + (pr < 1 ? ' · attendu à date ' + Math.round(T.att_m).toLocaleString('fr-FR') : '') : 'pas d\'objectif saisi', T.obj_m ? (T.nb_m >= T.obj_m * pr ? 'ok' : 'warn') : '')
        + (() => { const r = resteVf(T.nb_m, T.obj_m), q = unMois ? 'du mois' : 'de la période';
            if (!r) return tuile('Reste à facturer', '—', '', '');
            if (r.palier === 100) return tuile('Reste à facturer pour 100 %', r.reste.toLocaleString('fr-FR'), 'pour atteindre l\'objectif ' + q + ' (' + r.cible.toLocaleString('fr-FR') + ')', '');
            if (r.palier === 120) return tuile('Reste à facturer pour 120 %', r.reste.toLocaleString('fr-FR'), '100 % atteint ✓ · cible 120 % : ' + r.cible.toLocaleString('fr-FR'), 'ok');
            return tuile('Reste à facturer', '0', '120 % atteint ✓' + (r.au_dela ? ' · ' + r.au_dela.toLocaleString('fr-FR') + ' au-delà' : ''), 'ok'); })()
        + tuile('Cumul ' + a, T.nb_a.toLocaleString('fr-FR') + (T.obj_a ? ' <small>/ ' + T.obj_a.toLocaleString('fr-FR') + '</small>' : ''), T.obj_a ? Math.round(100 * T.nb_a / T.obj_a) + ' % de l\'objectif à fin ' + MOIS_L[m - 1] + ' · objectif de l\'année ' + T.obj_an.toLocaleString('fr-FR') : '', T.obj_a ? (T.nb_a >= T.obj_a ? 'ok' : 'warn') : '')
        + tuile('Pénétration financement', T.nb_m ? Math.round(100 * (T.easy_m + T.credit_m) / T.nb_m) + ' %' : '—', 'Easy ' + pctVf(T.easy_m, T.nb_m) + ' · crédit ' + pctVf(T.credit_m, T.nb_m) + ' · année ' + pctVf(T.easy_a + T.credit_a, T.nb_a), '')
        + tuile('TIS', T.nb_m ? Math.round(100 * T.tis_m / T.nb_m) + ' %' : '—', (cibleTis ? 'cible ' + cibleTis + ' % · ' : '') + 'année ' + pctVf(T.tis_a, T.nb_a), cibleTis && T.nb_m ? (100 * T.tis_m / T.nb_m >= cibleTis ? 'ok' : 'warn') : '')
        + '</div>';
      const racine = arbreVf();
      let t = '';
      const cellules = (S, suf, obj, prr) => '<td class="l">' + (obj > 0 ? anneauObj(S['nb_' + suf], obj, prr) + ' ' + pillVf(S['nb_' + suf], obj) : '<b>' + S['nb_' + suf].toLocaleString('fr-FR') + '</b>') + '</td>'
        + celluleResteVf(S['nb_' + suf], obj) + '<td>' + pctVf(S['easy_' + suf], S['nb_' + suf]) + '</td><td>' + pctVf(S['credit_' + suf], S['nb_' + suf]) + '</td>'
        + '<td><b>' + pctVf(S['easy_' + suf] + S['credit_' + suf], S['nb_' + suf]) + '</b></td><td>' + pctVf(S['tis_' + suf], S['nb_' + suf]) + '</td>';
      const ligne = (n, prof) => {
        const S = totVf(n.ids, n.vendeur), pli = n.enfants.length > 0;
        const ouv = pli && (n.lv === 'all' || n.lv === 'reseau' ? F.dep[n.k] !== false : F.dep[n.k] === true);
        if (n.lv === 'vendeur' && !S.nb_a) return;
        t += '<tr class="cg-per p' + Math.min(prof, 4) + (n.lv === 'all' ? ' pr-tot' : '') + '"><td class="l"><div class="cg-noeud" style="padding-left:' + (prof * 18) + 'px">'
          + (pli ? '<button type="button" class="cg-chev" data-vf-dep="' + e(n.k) + '" aria-expanded="' + ouv + '" aria-label="' + (ouv ? 'Replier ' : 'Déplier ') + e(n.lab) + '">' + (ouv ? '▾' : '▸') + '</button>' : '<span class="cg-chev vide"></span>')
          + '<span><b>' + e(n.lab) + '</b>' + (n.sub ? ' <small>' + e(n.sub) + '</small>' : '') + '</span></div></td>'
          + cellules(S, 'm', n.lv === 'vendeur' ? 0 : S.obj_m, S.pr_m) + cellules(S, 'a', n.lv === 'vendeur' ? 0 : S.obj_a, 1) + '</tr>';
        if (ouv) n.enfants.map(x => ({ x, v: totVf(x.ids, x.vendeur).nb_a })).sort((p, q) => (q.v - p.v) || String(p.x.lab).localeCompare(String(q.x.lab), 'fr')).forEach(z => ligne(z.x, prof + 1));
      };
      ligne(racine, 0);
      const th = '<th class="l" title="Véhicules facturés / objectif, et pourcentage de l\'objectif">VH / obj.</th><th title="Ce qui manque pour 100 % de l\'objectif ; une fois 100 % atteint, ce qui manque pour 120 %">Reste à faire</th><th>% Easy</th><th>% crédit</th><th title="Pénétration financement : Easy + crédit">% fin.</th><th>% TIS</th>';
      h += carte('Par plaque, concession et site', 'Le chevron déplie marques, affaires, sites puis vendeurs (vendeur DBS de la facture ; les objectifs sont fixés par site). Anneau : vert = objectif atteint, bleu = au rythme attendu à date, orange = en retard. Objectifs : Objectifs › VO › Facturation par site.',
        '<div class="pl-tw"><table class="pl-t cg-sites cg-pert cg-vf"><thead><tr><th></th><th colspan="6" class="cg-vf-g">' + (unMois ? 'Mois' : 'Période') + ' — ' + e(lp) + '</th><th colspan="6" class="cg-vf-g">Année — cumul à fin ' + MOIS_L[m - 1] + '</th></tr><tr><th class="l">Périmètre</th>' + th + th + '</tr></thead><tbody>' + t + '</tbody></table></div>');
      h += '<p class="pl-note pied">Factures VO du DMS (avoirs exclus), datées à la facture ; dernière facture reçue le ' + e(dateFr(dataVf.maj)) + '. Une facture = une vente. Attendu à date : objectif de chaque mois au prorata de ses jours ouvrés. Reste à faire : ce qui manque pour 100 % de l\'objectif ; une fois 100 % atteint, ce qui manque pour 120 % (arrondi au véhicule supérieur). Règle de comptage : ' + e((REGLES_VF.find(x => x[0] === F.regle) || REGLES_VF[0])[2]) + ' Easy = LOA ; pénétration financement = Easy + crédit. TIS : VIN présent dans les justificatifs TIS VO du portail Toyota.</p>';
      return h;
    }
    function exportVoFact(btn) {
      const [a, m] = moisVf();
      const rows = [];
      const sites = ((dataVf && dataVf.sites) || []).slice().sort((x, y) => String(x.reseau).localeCompare(String(y.reseau)) || String(x.affaire).localeCompare(String(y.affaire)) || String(x.site).localeCompare(String(y.site)));
      const p = (x, y) => y ? Math.round(100 * x / y) / 100 : null;
      const ligne = (lib, aff, S) => ({ 'Marque': lib[0], 'Affaire': aff, 'Site': lib[1],
        'Nb VH mois': S.nb_m, 'Objectif mois': S.obj_m || null, '% Obj mois': p(S.nb_m, S.obj_m), 'Reste à faire mois': (resteVf(S.nb_m, S.obj_m) || {}).reste ?? null, 'Palier visé mois': (r => r ? (r.palier ? r.palier + ' %' : '120 % atteint') : null)(resteVf(S.nb_m, S.obj_m)), '% Easy mois': p(S.easy_m, S.nb_m), '% crédit mois': p(S.credit_m, S.nb_m), 'Pénétration fin. mois': p(S.easy_m + S.credit_m, S.nb_m), '% TIS mois': p(S.tis_m, S.nb_m),
        'Nb VH année': S.nb_a, 'Objectif cumulé': S.obj_a || null, '% Obj année': p(S.nb_a, S.obj_a), 'Reste à faire année': (resteVf(S.nb_a, S.obj_a) || {}).reste ?? null, 'Palier visé année': (r => r ? (r.palier ? r.palier + ' %' : '120 % atteint') : null)(resteVf(S.nb_a, S.obj_a)), '% Easy année': p(S.easy_a, S.nb_a), '% crédit année': p(S.credit_a, S.nb_a), 'Pénétration fin. année': p(S.easy_a + S.credit_a, S.nb_a), '% TIS année': p(S.tis_a, S.nb_a) });
      const parAff = new Map();
      sites.forEach(x => { const k = (x.reseau || '') + '|' + (x.affaire || ''); if (!parAff.has(k)) parAff.set(k, []); parAff.get(k).push(x); });
      parAff.forEach(L => {
        L.forEach(x => rows.push(ligne([propre(x.reseau), propre(x.site)], propre(x.affaire), totVf([x.id_site]))));
        if (L.length > 1) rows.push(ligne([propre(L[0].reseau), ''], 'Total ' + propre(L[0].affaire), totVf(L.map(x => x.id_site))));
      });
      rows.push(ligne(['', ''], 'Total groupe', totVf(null)));
      const Lm = moisDe(F.du, F.au);
      envoyerXls(btn, rows, 'facturation_VO_' + (Lm.length === 1 ? a + '-' + String(m).padStart(2, '0') : F.du.slice(0, 7) + '_' + F.au.slice(0, 7)) + '.xlsx', 'Facturation VO');
    }
    function lierVoFact(on) {
      on('[data-vf-volet]', 'click', ev => {
        const v = ev.currentTarget.getAttribute('data-vf-volet'); if (v === G.ctl) return;
        if (v === 'vop') versDetail(); else versObjectif();
        G.ctl = v; chargeVf = false; charger();
      });
      on('[data-cg-vdvk]', 'click', ev => { const v = ev.currentTarget.getAttribute('data-cg-vdvk') === '1'; if (v !== (G.vdvk !== false)) { G.vdvk = v; G.page = 200; charger(); } });
      ODP.lier(host, 'vf', () => [F.du, F.au], (a, z) => { F.du = a; F.au = z; chargeVf = false; charger(); });
      { const bdp = host.querySelector('[data-vf-dp]'); if (bdp && DPL) bdp.addEventListener('click', () => DPL.ouvrir(bdp, F.du, (a, z) => { F.du = a; F.au = z; chargeVf = false; charger(); })); }
      on('[data-vf-regle]', 'click', ev => { F.regle = ev.currentTarget.getAttribute('data-vf-regle'); chargeVf = false; charger(); });
      on('[data-vf-xls]', 'click', ev => exportVoFact(ev.currentTarget));
      on('[data-vf-cmd]', 'click', ev => exporterVn(ev.currentTarget, 'mois', 'VO', F));
      on('[data-vf-dep]', 'click', ev => { ev.stopPropagation(); const k = ev.currentTarget.getAttribute('data-vf-dep'); F.dep[k] = ev.currentTarget.getAttribute('aria-expanded') !== 'true'; rendre(); });
    }

    // ---- v46-v48 : PRIMES CONSTRUCTEUR (Toyota VN / VO / APV) ----------------
    //  Lues toutes les heures sur le portail Toyota par le robot de la VM. Les
    //  montants sont ceux de Toyota : une ligne « trimestre » porte le total
    //  officiel du trimestre (mois + aménagement trimestriel + rattrapage) ;
    //  la VN a en plus un bonus/malus CO2 semestriel.
    // Phase de test : la base dit qui voit l'onglet (cg_primes_autorise).
    let primesOk = null;
    sb.rpc('cg_primes_autorise').then(r => {
      primesOk = !r.error && r.data === true;
      if (!primesOk && G.ctl === 'primes') { G.ctl = 'stock_dbs'; charger(); return; }
      if (!primesOk && G.ctl === 'labels') { G.ctl = 'vo_fact'; charger(); return; }
      if (primesOk) compterPrimes();
      rendre();
    }).catch(() => { primesOk = false; if (G.ctl === 'primes') { G.ctl = 'stock_dbs'; charger(); } if (G.ctl === 'labels') { G.ctl = 'vo_fact'; charger(); } });
    const P = G.pr = G.pr || { annee: null, marque: '', cat: '', ce: null, onglet: '', t: 0, inel: false, q: '', page: 200, ouvert: {} };
    let dataPer = null;   // v49 : répartition site / vendeur (cg_primes_perimetre)
    let dataLx = null;    // v88 : calcul One Data des primes Lexus (cg_primes_lexus)
    P.dep = P.dep || {};
    let dataPrBrut = null;   // v69 : données complètes ; dataPr = vue filtrée sur la marque
    if (P.marque == null) P.marque = '';
    let dataPr = null, chargePr = false, erreurPr = null, detPr = null, detCle = '', detErr = null, jetonDet = 0, detEnCours = false;
    const CATS_PR = ['VN', 'VO', 'APV'];
    const LIB_RUB = { VN: 'Prime VN', VO: 'Prime VO', APV: 'Prime APV' };
    const RESUMES = { VN: 'SYNTHESE', VO: 'Primes VO', APV: 'Réalisations' };
    const LIB_ONGLET = { 'AMC Détail': 'Véhicules AMC', 'TIS': 'Contrats TIS', 'KINTO': 'KINTO', 'TFS': 'TFS', 'Details Labels': 'Labels VO', 'Detail TIS': 'TIS VO',
      'Lexus DETAIL_AMC': 'Véhicules AMC Lexus', 'Lexus DETAIL_LIS_VN': 'Contrats LIS Lexus', 'Lexus DETAIL_KINTO': 'KINTO Lexus', 'Lexus DETAIL_LFS': 'LFS Lexus', 'Lexus BOOSTERS': 'Boosters Lexus', 'Lexus DETAIL_LABELS': 'Labels VO Lexus', 'Lexus DETAIL_LIS': 'LIS VO Lexus' };
    const COLS_PR = {   // colonnes du détail mensuel, par rubrique : [libellé, clé du détail]
      VN: [['AMC éligibles', 'AMC éligibles'], ['Prime AMC Global', 'Prime AMC Global'], ['Prime VU', 'Prime AMC VU'], ['Prime KINTO/TFS', 'Prime KINTO/TFS'], ['Prime TIS VN', 'Prime TIS VN'], ['Aménagements', '_amen'], ['Rattrapage / amén. trim.', '_trim']],
      VO: [['Prime labels', 'Prime Labels'], ['Amén. labels', 'Aménagement Labels'], ['TIS', 'TIS'], ['Prime TIS', 'Prime TIS'], ['Amén. TIS', 'Aménagement TIS'], ['Rattrapage / amén. trim.', '_trim']],
      APV: [['Palier', 'Palier'], ['Prime APV', 'Prime APV'], ['Booster carrosserie', 'Booster carrosserie'], ['Rattrapage / amén. trim.', '_trim']]
    };
    const LIB_OBJ = { VN: ['Objectif AMC', 'AMC', 'Réal.'], VO: ['Objectif labels', 'Labels', 'Réal.'], APV: ['Objectif CA', 'CA APV', 'Réal.'] };
    const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    const n0 = v => (v == null || v === '' || isNaN(Number(v))) ? 0 : Number(v);
    const kEur = v => { const x = Math.round(n0(v)); return Math.abs(x) >= 1e6 ? (x / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' M€' : Math.abs(x) >= 1e4 ? Math.round(x / 1000).toLocaleString('fr-FR') + ' k€' : x.toLocaleString('fr-FR') + ' €'; };
    const eurPr = v => (v == null || v === '' || isNaN(Number(v))) ? '<span class="pl-na">—</span>' : (Number(v) < 0 ? '<span class="cg-rouge">' : '<span>') + Math.round(Number(v)).toLocaleString('fr-FR') + ' €</span>';
    const nbPr = (v, dec) => (v == null || v === '' || isNaN(Number(v))) ? '<span class="pl-na">—</span>' : Number(v).toLocaleString('fr-FR', { maximumFractionDigits: dec == null ? 0 : dec });
    // Toyota déclenche la prime à partir de l'objectif « seuillé » (87 % de l'objectif).
    const pillPr = t => (t == null || t === '' || isNaN(Number(t))) ? '<span class="pl-na">—</span>'
      : '<span class="pl-pill ' + (Number(t) >= 100 ? 'ok' : Number(t) >= 87 ? 'warn' : 'crit') + '">' + Number(t).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' %</span>';
    const depuis = s => { if (!s) return 'jamais'; const m = Math.round((Date.now() - new Date(s).getTime()) / 60000); if (m < 1) return 'à l\'instant'; if (m < 60) return 'il y a ' + m + ' min'; const h = Math.round(m / 60); if (h < 48) return 'il y a ' + h + ' h'; return 'le ' + dateFr(s); };
    // v69 : marque (reseau de prime_concession : TOYOTA ou LEXUS).
    const MARQUES_PR = [['', 'Toutes'], ['TOYOTA', 'Toyota'], ['LEXUS', 'Lexus']];
    const lexusSeul = () => P.marque === 'LEXUS';
    const libGroupe = () => P.marque === 'LEXUS' ? 'groupe Lexus' : P.marque === 'TOYOTA' ? 'groupe Toyota' : 'tout le groupe';
    const estLexus = ce => { const c = ((dataPrBrut && dataPrBrut.concessions) || []).find(x => x.code_ce === ce); return !!c && String(c.reseau || '').toUpperCase() === 'LEXUS'; };
    function filtrerMarque(D) {
      if (!D || !P.marque) return D;
      const ok = new Set((D.concessions || []).filter(c => String(c.reseau || '').toUpperCase() === P.marque).map(c => c.code_ce));
      const f = k => (D[k] || []).filter(x => ok.has(x.ce));
      return Object.assign({}, D, { concessions: (D.concessions || []).filter(c => ok.has(c.code_ce)), lignes: f('lignes'), exports: f('exports'), inelig: f('inelig'),
        onglets: (D.onglets || []).filter(o => (P.marque === 'LEXUS') === /^Lexus/.test(String(o.onglet || ''))) });
    }
    function appliquerMarque() {
      dataPr = filtrerMarque(dataPrBrut);
      if (P.ce && !((dataPr && dataPr.concessions) || []).some(c => c.code_ce === P.ce)) P.ce = null;
    }
    const libCe = ce => { const c = ((dataPr && dataPr.concessions) || []).find(x => x.code_ce === ce); return c ? c.libelle : 'Concession ' + ce; };

    async function chargerPrimes(t) {
      try {
        const [r, rp, rl] = await Promise.all([sb.rpc('cg_primes', { p_annee: P.annee }), sb.rpc('cg_primes_perimetre', { p_annee: P.annee }),
          sb.rpc('cg_primes_lexus', { p_annee: P.annee }).then(x => x, x => ({ error: x }))]);
        if (t !== jeton) return;
        if (r.error) throw r.error;
        dataPer = rp && !rp.error ? (rp.data || null) : null;
        dataLx = rl && !rl.error ? (rl.data || null) : null;
        if (rl && rl.error) console.warn('[perf] calcul One Data des primes Lexus', rl.error);
        if (rp && rp.error) console.warn('[perf] répartition des primes', rp.error);
        dataPrBrut = r.data || {}; appliquerMarque(); chargePr = true; erreurPr = null;
        if (!P.annee) P.annee = dataPr.annee;
        if (dataPr.annee === new Date().getFullYear()) { compteurs.primes = kEur(totalAnnee(null, null)); compteurs.labels = kEur(totalCat('VO', null)) + ' de primes VO'; }
      } catch (x) { if (t !== jeton) return; erreurPr = (x && x.message) || String(x); chargePr = true; }
      charge = true; rendre();
    }
    function compterPrimes() {
      if (compteurs.primes != null || primesOk !== true) return;
      sb.rpc('cg_primes', { p_annee: null }).then(x => {
        if (x.error || !x.data) return;
        if (!dataPr) { dataPrBrut = x.data; appliquerMarque(); chargePr = true; if (!P.annee) P.annee = x.data.annee; }
        const sauf = dataPr; dataPr = x.data; compteurs.primes = kEur(totalAnnee(null, null)); compteurs.labels = kEur(totalCat('VO', null)) + ' de primes VO'; dataPr = sauf; rendre();
      }).catch(() => {});
    }

    // -- agrégats --------------------------------------------------------------
    function lignesPr(cat, ce) { return ((dataPr && dataPr.lignes) || []).filter(l => (!cat || l.cat === cat) && (ce == null || l.ce === ce)); }
    function primeTrim(cat, ce, t) {           // total officiel du trimestre (repli : somme des mois)
      const L = lignesPr(cat, ce).filter(l => l.t === t);
      const tri = L.filter(l => l.niveau === 'trimestre');
      if (tri.length) return tri.reduce((a, l) => a + n0(l.prime), 0);
      const mois = L.filter(l => l.niveau === 'mois');
      return mois.length ? mois.reduce((a, l) => a + n0(l.prime), 0) : null;
    }
    function co2(ce, sem) {                    // bonus/malus CO2 VN d'un semestre (dernier export du semestre)
      let tot = 0, vu = false;
      const ces = ce != null ? [ce] : [...new Set(lignesPr('VN', null).map(l => l.ce))];
      ces.forEach(c => {
        const S = lignesPr('VN', c).filter(l => l.niveau === 'semestre' && String(l.periode || '').toUpperCase() === 'S' + sem);
        if (!S.length) return;
        const der = S.reduce((a, l) => l.t > a.t ? l : a, S[0]);
        const v = (der.detail || {})['Bonus/Malus CO2'];
        if (v != null) { tot += n0(v); vu = true; }
      });
      return vu ? tot : null;
    }
    function totalCat(cat, ce) {
      let s = 0, vu = false;
      const ces = ce != null ? [ce] : [...new Set(lignesPr(cat, null).map(l => l.ce))];
      ces.forEach(c => [1, 2, 3, 4].forEach(t => { const v = primeTrim(cat, c, t); if (v != null) { s += v; vu = true; } }));
      if (cat === 'VN') [1, 2].forEach(k => { const v = co2(ce, k); if (v != null) { s += v; vu = true; } });
      return vu ? s : null;
    }
    function totalAnnee(cat, ce) { return (cat ? [cat] : CATS_PR).reduce((a, c) => a + n0(totalCat(c, ce)), 0); }
    function trimEnCours() { return dataPr && dataPr.annee === new Date().getFullYear() ? Math.floor(new Date().getMonth() / 3) + 1 : 4; }

    // Lignes d'une période (mois m ou trimestre t) cumulées sur le périmètre.
    function cumul(cat, ce, filtre) {
      const L = lignesPr(cat, ce).filter(filtre);
      if (!L.length) return null;
      const o = { prime: 0, objectif: 0, realise: 0, d: {}, n: L.length, taux: L.length === 1 ? L[0].taux : null };
      L.forEach(l => {
        o.prime += n0(l.prime); o.objectif += n0(l.objectif); o.realise += n0(l.realise);
        Object.entries(l.detail || {}).forEach(([k, v]) => { if (!/\(%\)$/.test(k)) o.d[k] = n0(o.d[k]) + n0(v); else if (L.length === 1) o.d[k] = v; });
      });
      if (o.taux == null && o.objectif) o.taux = Math.round(1000 * o.realise / o.objectif) / 10;
      o.d._amen = ['Aménagement Global', 'Aménagement VU', 'Aménagement KINTO/TFS', 'Aménagement TIS VN'].reduce((a, k) => a + n0(o.d[k]), 0);
      o.d._trim = n0(o.d['Rattrapage trimestriel']) + n0(o.d['Rattrapage']) + n0(o.d['Aménagement trimestriel']);
      return o;
    }

    // -- rendu -------------------------------------------------------------------
    function etatFraicheur() {
      const X = (dataPr && dataPr.exports) || [];
      const ko = X.filter(x => x.erreur);
      return { ko, maj: dataPr && (lexusSeul() ? dataPr.derniere_maj_lexus : dataPr.derniere_maj), run: dataPr && dataPr.dernier_run };
    }
    // -- volets repliables (v48) -------------------------------------------------
    //  Chaque bloc est un « volet » : replié, il reste une ligne vivante (titre,
    //  chiffres clés, mini-histogramme) ; déplié, il montre son tableau. Le
    //  sommaire en tête bascule les volets ; l'état est mémorisé par poste.
    const VOLETS = [['concessions', 'Par périmètre'], ['mois', 'Mois par mois'], ['potentiel', 'Potentiel et captation'],
                    ['inelig', 'AMC inéligibles'], ['justif', 'Justificatifs Toyota'], ['baremes', 'Barèmes']];
    const VOL_DEFAUT = { lexcalc: true, concessions: true, mois: true, potentiel: false, inelig: false, justif: false, baremes: false };
    if (!P.vol) { P.vol = Object.assign({}, VOL_DEFAUT); try { Object.assign(P.vol, JSON.parse(localStorage.getItem('od_primes_volets') || '{}')); } catch (x) {} }
    function memoVolets() { try { localStorage.setItem('od_primes_volets', JSON.stringify(P.vol)); } catch (x) {} }
    function barres(vals, cls) {               // mini-histogramme pour un volet replié
      const v = vals.map(n0), mx = Math.max(1, ...v.map(Math.abs));
      return '<span class="pr-spark ' + (cls || '') + '">' + v.map(x => '<i style="height:' + Math.max(2, Math.round(18 * Math.abs(x) / mx)) + 'px"' + (x < 0 ? ' class="neg"' : '') + '></i>').join('') + '</span>';
    }
    function volet(id, titre, resume, corps) {
      const ouvert = !!P.vol[id];
      return '<section class="pr-vol' + (ouvert ? ' ouvert' : '') + '" data-pr-volet="' + id + '">'
        + '<header class="pr-vol-h" data-pr-bascule="' + id + '" role="button" tabindex="0" aria-expanded="' + ouvert + '">'
        + '<span class="pr-vol-chev">' + (ouvert ? '▾' : '▸') + '</span><h3>' + titre + '</h3><div class="pr-vol-r">' + (resume || '') + '</div></header>'
        + (ouvert ? '<div class="pr-vol-c">' + corps() + '</div>' : '') + '</section>';
    }
    // Perçu (totaux trimestriels Toyota, hors CO2) et potentiel (barème au palier maximum).
    function capte(cat, ce) {
      let p = 0, pot = 0, vu = false;
      lignesPr(cat, ce).filter(l => l.niveau === 'trimestre').forEach(l => { p += n0(l.prime); if (l.potentiel != null) { pot += n0(l.potentiel); vu = true; } });
      return vu && pot > 0 ? { percu: p, potentiel: pot, taux: Math.round(1000 * p / pot) / 10 } : null;
    }
    function capteTous(ce) {
      const L = (P.cat ? [P.cat] : CATS_PR).map(c => capte(c, ce)).filter(Boolean);
      if (!L.length) return null;
      const p = L.reduce((a, x) => a + x.percu, 0), pot = L.reduce((a, x) => a + x.potentiel, 0);
      return { percu: p, potentiel: pot, taux: Math.round(1000 * p / pot) / 10 };
    }
    function ineligs() { return ((dataPr && dataPr.inelig) || []).filter(i => !P.ce || i.ce === P.ce); }

    function rendrePrimes() {
      if (!FACT) P.cat = '';   // v70 : plus de choix de rubrique en tête (le tableau a les colonnes)
      let h = '';
      const annees = ((dataPr && dataPr.annees) || []).slice();
      const an = P.annee || new Date().getFullYear();
      if (annees.indexOf(an) < 0) annees.unshift(an);
      // Périmètre : une seule liste — groupe, marque, concession.
      const CB = ((dataPrBrut || dataPr || {}).concessions) || [];
      const valPer = P.ce ? P.ce : (P.marque ? 'm:' + P.marque : '');
      const opt = (v, lib) => '<option value="' + e(v) + '"' + (valPer === v ? ' selected' : '') + '>' + lib + '</option>';
      let sel = opt('', 'Tout le groupe');
      [['TOYOTA', 'Toyota'], ['LEXUS', 'Lexus']].forEach(([m, lib]) => {
        const L = CB.filter(c => String(c.reseau || '').toUpperCase() === m);
        if (L.length) sel += '<optgroup label="' + lib + '">' + opt('m:' + m, 'Toutes les concessions ' + lib) + L.map(c => opt(c.code_ce, '  ' + e(c.libelle))).join('') + '</optgroup>';
      });
      h += '<div class="pl-bar"><span class="pl-lbl">Année</span><select class="pl-sel" data-pr-annee>'
        + annees.sort((a, b) => b - a).map(a => '<option value="' + a + '"' + (a === an ? ' selected' : '') + '>' + a + '</option>').join('') + '</select>'
        + '<span class="pl-lbl">Périmètre</span><select class="pl-sel pr-per-sel" data-pr-per>' + sel + '</select>'
        + '<span class="cg-outils"><button type="button" class="cg-btn" data-pr-info title="D\'où viennent ces chiffres">ⓘ</button>'
        + (FACT ? '' : '<button type="button" class="cg-btn' + (P.bar ? ' on' : '') + '" data-pr-bar title="Barèmes ' + an + ' : paliers qui servent au calcul du potentiel">⚙ Barèmes</button>')
        + '<button type="button" class="cg-btn" data-pr-xls>⇩ Excel</button></span></div>';
      if (P.info) h += '<div class="pp-regles cg-regle"><b>Toyota :</b> portail « Suivi Performance Commerciale », relevé <b>toutes les heures</b>. <b>Lexus :</b> fichiers du portail Lexus déposés par le groupe, relevés tous les quarts d\'heure. Les montants sont <b>ceux du constructeur</b>, sans recalcul : le total d\'un trimestre comprend les primes des mois, l\'aménagement et le rattrapage ; la VN Toyota y ajoute un bonus/malus CO2 par semestre. Pastilles : % de réalisation de l\'objectif — vert ≥ 100 %, orange entre le seuil de déclenchement (87 %) et 100 %, rouge dessous. L\'APV Lexus couvre aussi les <b>ateliers agréés Lexus</b> de Team Toy 75, 91, 92 et Garage Vallée, suivis sur des lignes à part. Le <b>manque à gagner</b> compare le perçu au palier maximum du barème (Toyota seulement) et valorise les AMC déclarés inéligibles.</div>';
      if (toast) h += '<div class="cg-toast">' + toast + '</div>';
      if (!chargePr && !dataPr) return h + '<div class="pl-vide">Chargement des primes…</div>';
      if (erreurPr) return h + '<div class="pl-vide err">Les primes n\'ont pas pu être chargées : ' + e(erreurPr) + '</div>';
      const vide = !(dataPr.lignes || []).length;
      const lex = lexusSeul() || !!(P.ce && estLexus(P.ce));
      const nomPer = P.ce ? e(libCe(P.ce)) : libGroupe();

      if (P.bar && !FACT) h += '<section class="pr-vol ouvert pr-fixe"><header class="pr-vol-h"><h3>Barèmes ' + an + '</h3><div class="pr-vol-r"><button type="button" class="cg-btn mini" data-pr-bar>Fermer</button></div></header><div class="pr-vol-c">' + corpsBaremes() + '</div></section>';

      // Quatre tuiles
      const tc = trimEnCours();
      const qui = P.ce ? ' · ' + e(libCe(P.ce)) : '';
      if (!vide) {
        const tuileCat = c => { const tot = totalCat(c, P.ce), tq = primeTrim(c, P.ce, tc); return tuile(LIB_RUB[c], tot == null ? '—' : kEur(tot), (tq != null ? 'dont ' + kEur(tq) + ' au T' + tc : 'T' + tc + ' non publié') + (c === 'VN' && !lex ? ' · CO2 inclus' : ''), ''); };
        const tuileT = t => { const v = primeTrim(P.cat, P.ce, t); return tuile('T' + t + (dataPr.annee === new Date().getFullYear() ? ' (en cours)' : ''), v == null ? '—' : kEur(v), 'total officiel du constructeur', ''); };
        h += '<div class="pl-tiles">'
          + (P.cat
            ? tuile(LIB_RUB[P.cat] + ' ' + an + qui, kEur(totalCat(P.cat, P.ce)), 'cumul des trimestres', '') + tuileT(tc)
            : tuile('Primes ' + an + qui, kEur(totalAnnee(null, P.ce)), 'VN + VO + APV', '') + CATS_PR.map(tuileCat).join(''))
          + '</div>';
      }
      if (vide) return h + '<div class="pl-vide">Aucune prime pour ' + an + ' sur ce périmètre : rien n\'a encore été déposé.</div>' + piedPrimes();

      // 1. Le tableau, ouvert d'emblée
      h += '<section class="pr-vol ouvert pr-fixe"><header class="pr-vol-h"><h3>' + (P.cat ? LIB_RUB[P.cat] + ' par concession' : 'Par concession') + '</h3><div class="pr-vol-r"><button type="button" class="cg-btn mini" data-pr-xlsper>⇩ Excel par site et vendeur</button></div></header><div class="pr-vol-c">'
        + '<p class="pr-aide"><b>Cliquez un montant</b> pour son détail mois par mois. Le chevron déplie les sites puis les vendeurs (montants répartis au prorata des véhicules primés ; l\'APV reste en « non réparti »). Le % porte sur les mois clos.</p>'
        + tableConcessions() + '</div></section>';

      // 2. Le détail
      const dcat = FACT ? 'VO' : (P.dcat || '');
      const vue = P.vue === 'justif' ? 'justif' : 'mois';
      let corps = '';
      const sauf = P.cat; P.cat = dcat;
      try { corps = vue === 'justif' ? corpsJustificatifs() : tableMois(); } finally { P.cat = sauf; }
      h += '<section class="pr-vol ouvert pr-fixe" data-pr-detail><header class="pr-vol-h"><h3>Détail · ' + nomPer + '</h3><div class="pr-vol-r">'
        + (FACT ? '' : '<div class="pl-seg">' + [['', 'Toutes'], ['VN', 'VN'], ['VO', 'VO'], ['APV', 'APV']].map(x => '<button type="button" class="' + (dcat === x[0] ? 'on' : '') + '" data-pr-dcat="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>')
        + '<div class="pl-seg">' + [['mois', 'Mois par mois'], ['justif', 'Justificatifs']].map(x => '<button type="button" class="' + (vue === x[0] ? 'on' : '') + '" data-pr-vue="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>'
        + '</div></header><div class="pr-vol-c">'
        + (vue === 'mois' ? '<p class="pr-aide">' + (dcat ? 'La ligne « Total T » est le total officiel du trimestre. Cliquez une ligne pour toutes ses composantes.' : 'Primes de chaque mois ; la ligne « Total T » est le total officiel du trimestre. Choisissez VN, VO ou APV pour le détail des composantes.') + '</p>' : '')
        + corps + '</div></section>';

      // 2 bis. v88 : primes Lexus calculées par One Data, comparées au suivi Lexus
      if (!FACT && P.marque !== 'TOYOTA') {
        const R = resumeLexus();
        if (R) h += volet('lexcalc', 'Primes Lexus · calcul One Data et suivi Lexus',
          '<span class="pr-chip">Suivi Lexus ' + kEur(R.lx) + '</span><span class="pr-chip">Règles ' + kEur(R.rg) + '</span>'
          + '<span class="pr-chip ' + (Math.abs(R.rg - R.lx) < 1 ? '' : 'warn') + '">à réclamer ou vérifier ' + (R.rg - R.lx > 0 ? '+' : '') + kEur(R.rg - R.lx) + '</span>',
          corpsLexus);
      }

      // 3. Manque à gagner (potentiel non capté + AMC inéligibles)
      const K = capteTous(P.ce);
      const I = FACT ? [] : ineligs();
      const nI = I.reduce((a, i) => a + n0(i.n), 0), pI = I.reduce((a, i) => a + n0(i.perte), 0);
      if (K || nI) h += volet('manque', 'Manque à gagner',
        (K ? '<span class="pr-chip warn">' + kEur(K.potentiel - K.percu) + ' sous le palier maximum</span>' + pillPot(K.taux) : '')
        + (nI ? '<span class="pr-chip warn">' + kEur(pI) + ' d\'AMC inéligibles (' + nI.toLocaleString('fr-FR') + ')</span>' : ''),
        () => (K ? '<h4 class="pr-sous-t">Potentiel non capté</h4>' + corpsPotentiel() : '') + (nI ? '<h4 class="pr-sous-t">AMC VN inéligibles</h4>' + corpsInelig() : ''));
      return h + piedPrimes();
    }
    // -- v88 : primes Lexus calculées par One Data ----------------------------------
    // Trois montants : One Data (volumes DMS + BACS), règles appliquées aux volumes Lexus, suivi Lexus.
    function lignesLx(ce) { return ((dataLx && dataLx.lignes) || []).filter(l => (!ce || l.code_ce === ce) && (!P.ce || l.code_ce === P.ce) && (!P.lxcat || l.cat === P.lxcat)); }
    const rgLx = l => l.prime_regles == null ? n0(l.prime_od) : n0(l.prime_regles);
    function sommeLx(L) {
      return { od: L.reduce((a, l) => a + n0(l.prime_od), 0), rg: L.reduce((a, l) => a + rgLx(l), 0), lx: L.reduce((a, l) => a + n0(l.prime_lexus), 0) };
    }
    function resumeLexus() { const L = lignesLx(null); return L.length ? sommeLx(L) : null; }
    const libCeLx = ce => { const c = ((dataPrBrut && dataPrBrut.concessions) || []).find(x => x.code_ce === ce); return c ? c.libelle : 'Concession ' + ce; };
    const ecartLx = v => { const x = Math.round(n0(v)); return x === 0 ? '<span class="pl-pill ok">=</span>' : '<span class="pl-pill ' + (x > 0 ? 'warn' : 'crit') + '">' + (x > 0 ? '+' : '') + x.toLocaleString('fr-FR') + ' €</span>'; };
    const deuxLx = (a, b) => { const na = a == null ? '—' : nbPr(a), nb = b == null ? '—' : nbPr(b); return a != null && b != null && Number(a) !== Number(b) ? '<b class="pr-lx-d">' + na + '</b> <i>' + nb + '</i>' : na + ' <i>' + nb + '</i>'; };
    const palLx = (v, vide) => v ? e(v) : '<span class="pl-na">' + (vide || '—') + '</span>';
    function corpsLexus() {
      const L = lignesLx(null);
      const ces = [...new Set(L.map(l => l.code_ce))].sort((a, b) => libCeLx(a).localeCompare(libCeLx(b), 'fr'));
      let h = '<p class="pr-aide">Trois montants par concession. <b>One Data</b> : les règles de la politique commerciale Lexus ' + n0(dataLx.annee) + ' (annexe 1) appliquées aux volumes VN du DMS, complétés par BACS (les AMC de clients sous accord national, comme les taxis, ne comptent pas en valeur). '
        + '<b>Règles sur volumes Lexus</b> : les mêmes règles appliquées aux volumes que Lexus publie. <b>Suivi Lexus</b> : ce que Lexus annonce dans l\'export du groupe.</p>'
        + '<p class="pr-aide"><b>« À réclamer ou vérifier »</b> = règles sur volumes Lexus − suivi Lexus : une règle que Lexus n\'a pas appliquée. <b>« Écart de volumes »</b> = One Data − règles sur volumes Lexus : le DMS et Lexus ne comptent pas les mêmes véhicules. '
        + 'VO et APV : One Data n\'a pas encore de source propre (labels Lexus Préférence, LIS, achats de pièces), les deux calculs partent des volumes Lexus.</p>';
      h += '<div class="pl-bar pr-bar"><div class="pl-seg">' + [['', 'Toutes'], ['VN', 'VN'], ['VO', 'VO'], ['APV', 'APV']].map(x => '<button type="button" class="' + ((P.lxcat || '') === x[0] ? 'on' : '') + '" data-pr-lxcat="' + x[0] + '">' + x[1] + '</button>').join('') + '</div></div>';
      h += '<div class="pl-tw"><table class="pl-t pr-t pr-lx"><thead><tr><th class="l">Concession</th><th>One Data<br><small>DMS + BACS</small></th><th>Règles sur<br>volumes Lexus</th><th>Suivi Lexus</th><th>À réclamer<br>ou vérifier</th><th>Écart de<br>volumes</th></tr></thead><tbody>';
      const T = { od: 0, rg: 0, lx: 0 };
      ces.forEach(ce => {
        const M = lignesLx(ce), x = sommeLx(M), ouvert = P.lxce === ce;
        T.od += x.od; T.rg += x.rg; T.lx += x.lx;
        h += '<tr class="pr-l" data-pr-lxce="' + e(ce) + '"><td class="l">' + (ouvert ? '▾ ' : '▸ ') + e(libCeLx(ce)) + '</td><td>' + eurPr(x.od) + '</td><td>' + eurPr(x.rg) + '</td><td>' + eurPr(x.lx) + '</td><td>' + ecartLx(x.rg - x.lx) + '</td><td>' + ecartLx(x.od - x.rg) + '</td></tr>';
        if (ouvert) h += '<tr class="pr-det"><td colspan="6">' + detailLexus(M) + '</td></tr>';
      });
      if (ces.length > 1) h += '<tr class="pr-tot"><td class="l">Total</td><td>' + eurPr(T.od) + '</td><td>' + eurPr(T.rg) + '</td><td>' + eurPr(T.lx) + '</td><td>' + ecartLx(T.rg - T.lx) + '</td><td>' + ecartLx(T.od - T.rg) + '</td></tr>';
      h += '</tbody></table></div>';
      h += '<p class="pr-aide">Pas encore calculés : booster EV (son objectif dépend du potentiel annuel, non publié), rattrapage annuel financement, rattrapage semestriel APV, plafond des AMC 14 (LCD), prime qualité SPQ (annexe 2). '
        + 'Données : DMS reçu le ' + e(dateFr(dataLx.maj_dwh)) + ' · suivi Lexus du ' + e(dateFr(dataLx.maj_lexus)) + '.</p>';
      return h;
    }
    function detailLexus(M) {
      let h = '';
      const vnm = M.filter(l => l.cat === 'VN' && l.niveau === 'mois'), vnt = M.filter(l => l.cat === 'VN' && l.niveau === 'trimestre');
      if (vnm.length) {
        h += '<h4 class="pr-sous-t">VN · prime de volume mensuelle <small>(volumes : One Data en gras, Lexus en italique)</small></h4><div class="pl-tw"><table class="pl-t pr-t pr-lx-m"><thead><tr><th class="l">Mois</th><th>Objectif</th><th>AMC</th><th>AMC éligibles</th><th>LFS + KINTO</th><th class="l">Palier One Data</th><th class="l">Palier selon les règles</th><th class="l">Palier Lexus</th><th>One Data</th><th>Règles</th><th>Lexus</th><th>À réclamer</th></tr></thead><tbody>';
        vnm.forEach(l => {
          const d = l.detail || {};
          const plaf = k => d[k] ? ' <span class="pl-pill warn" title="Mois précédent sous 80 % : la règle plafonne ce mois au palier 80 %">plafonné</span>' : '';
          h += '<tr><td class="l">' + MOIS[l.mois - 1] + '</td><td>' + nbPr(l.objectif) + '</td><td>' + deuxLx(l.realise_od, l.realise_lexus) + '</td><td>' + deuxLx(l.eligible_od, l.eligible_lexus)
            + (d['AMC sous accord national (BACS)'] ? ' <small title="AMC de clients sous accord national, repérés dans BACS">(' + nbPr(d['AMC sous accord national (BACS)']) + ' accord)</small>' : '') + '</td><td>' + deuxLx(l.financement_od, l.financement_lexus) + '</td>'
            + '<td class="l">' + palLx(l.palier_od, 'sous 80 %') + plaf('Plafonné à 80 % (One Data)') + '</td><td class="l">' + palLx(l.palier_regles, 'sous 80 %') + plaf('Plafonné à 80 % (volumes Lexus)') + '</td><td class="l">' + palLx(l.palier_lexus) + '</td>'
            + '<td>' + eurPr(l.prime_od) + '</td><td>' + eurPr(rgLx(l)) + '</td><td>' + eurPr(l.prime_lexus) + '</td><td>' + ecartLx(l.ecart_regles == null ? l.ecart : l.ecart_regles) + '</td></tr>';
        });
        vnt.forEach(l => {
          const d = l.detail || {};
          const qui = [['Rattrapage (volumes Lexus)', 'rattrapage'], ['Booster KINTO (volumes Lexus)', 'booster KINTO'], ['Booster LIS (volumes Lexus)', 'booster LIS']].filter(x => n0(d[x[0]])).map(x => x[1] + ' ' + kEur(d[x[0]])).join(' · ');
          h += '<tr class="pr-trim"><td class="l">' + e(l.periode) + '</td><td>' + nbPr(l.objectif) + '</td><td>' + deuxLx(l.realise_od, l.realise_lexus) + '</td><td>' + deuxLx(l.eligible_od, l.eligible_lexus) + '</td><td>' + deuxLx(l.financement_od, l.financement_lexus) + '</td>'
            + '<td class="l" colspan="3">Selon les règles : ' + (qui || 'ni rattrapage ni booster') + (d['Conditions de rattrapage (Lexus)'] ? ' <small>· rattrapage selon Lexus : ' + e(d['Conditions de rattrapage (Lexus)']) + '</small>' : '') + '</td>'
            + '<td>' + eurPr(l.prime_od) + '</td><td>' + eurPr(rgLx(l)) + '</td><td>' + eurPr(l.prime_lexus) + '</td><td>' + ecartLx(l.ecart_regles == null ? l.ecart : l.ecart_regles) + '</td></tr>';
        });
        h += '</tbody></table></div>';
      }
      const vo = M.filter(l => l.cat === 'VO');
      if (vo.length) {
        h += '<h4 class="pr-sous-t">VO · labels Lexus Préférence et LIS <small>(volumes Lexus)</small></h4><div class="pl-tw"><table class="pl-t pr-t"><thead><tr><th class="l">Mois</th><th>Objectif</th><th>Labels</th><th>Labels éligibles</th><th>LIS</th><th class="l">Palier selon les règles</th><th class="l">Palier Lexus</th><th>Règles</th><th>Lexus</th><th>À réclamer</th></tr></thead><tbody>';
        vo.forEach(l => { h += '<tr><td class="l">' + MOIS[l.mois - 1] + '</td><td>' + nbPr(l.objectif) + '</td><td>' + nbPr(l.realise_lexus) + '</td><td>' + nbPr(l.eligible_lexus) + '</td><td>' + nbPr((l.detail || {}).LIS) + '</td><td class="l">' + palLx(l.palier_od, 'sous 80 %') + '</td><td class="l">' + palLx(l.palier_lexus) + '</td><td>' + eurPr(rgLx(l)) + '</td><td>' + eurPr(l.prime_lexus) + '</td><td>' + ecartLx(rgLx(l) - n0(l.prime_lexus)) + '</td></tr>'; });
        h += '</tbody></table></div>';
      }
      const apv = M.filter(l => l.cat === 'APV');
      if (apv.length) {
        h += '<h4 class="pr-sous-t">APV · achats de pièces (trimestre) <small>(volumes Lexus)</small></h4><div class="pl-tw"><table class="pl-t pr-t"><thead><tr><th class="l">Trimestre</th><th>Objectif</th><th>Achats</th><th>Atteinte</th><th>Famille la plus basse</th><th>Trimestre précédent</th><th class="l">Palier selon les règles</th><th>Règles</th><th>Lexus</th><th>À réclamer</th></tr></thead><tbody>';
        apv.forEach(l => { const d = l.detail || {}; h += '<tr><td class="l">' + e(l.periode) + '</td><td>' + eurPr(l.objectif) + '</td><td>' + eurPr(l.realise_lexus) + '</td><td>' + nbPr(d['Atteinte globale %']) + ' %</td><td>' + (d['Plus faible famille %'] == null ? '—' : nbPr(d['Plus faible famille %']) + ' %') + '</td><td>' + (d['Trimestre précédent %'] == null ? '—' : nbPr(d['Trimestre précédent %']) + ' %') + '</td><td class="l">' + palLx(l.palier_od, 'non éligible') + '</td><td>' + eurPr(rgLx(l)) + '</td><td>' + eurPr(l.prime_lexus) + '</td><td>' + ecartLx(rgLx(l) - n0(l.prime_lexus)) + '</td></tr>'; });
        h += '</tbody></table><p class="pr-aide">Éligible si l\'atteinte du trimestre est d\'au moins 90 %, chaque famille au moins 70 % et le trimestre précédent au moins 70 %.</p></div>';
      }
      return h;
    }

    function pillPot(t) { return '<span class="pl-pill ' + (t >= 80 ? 'ok' : t >= 60 ? 'warn' : 'crit') + '">' + Number(t).toLocaleString('fr-FR') + ' % capté</span>'; }

    // -- volet Potentiel ---------------------------------------------------------
    function jauge(x) {
      if (!x) return '<span class="pl-na">—</span>';
      const w = Math.max(0, Math.min(100, x.taux));
      return '<div class="pr-jauge"><div class="pr-jauge-b"><div class="f ' + (x.taux >= 80 ? 'ok' : x.taux >= 60 ? 'warn' : 'crit') + '" style="width:' + w + '%"></div></div>'
        + '<span><b>' + x.taux.toLocaleString('fr-FR') + ' %</b> <i>' + kEur(x.percu) + ' / ' + kEur(x.potentiel) + '</i></span></div>';
    }
    function corpsPotentiel() {
      const cats = P.cat ? [P.cat] : CATS_PR;
      const C = ((dataPr && dataPr.concessions) || []).filter(c => lignesPr(P.cat || null, c.code_ce).length && (!P.ce || P.ce === c.code_ce) && cats.some(k => capte(k, c.code_ce)));
      let h = '<p class="pr-aide">Potentiel = volume réellement fait × prime du <b>palier le plus haut</b> du barème ' + (dataPr.annee || '') + ' (bouton ⚙ Barèmes). La captation mesure la part de ce maximum effectivement versée par Toyota (aménagements et rattrapages compris, hors bonus CO2).</p>'
        + '<div class="pl-tw"><table class="pl-t pr-t pr-pot"><thead><tr><th class="l">Concession</th>' + cats.map(c => '<th class="l">' + c + '</th>').join('') + (cats.length > 1 ? '<th class="l">Ensemble</th>' : '') + '</tr></thead><tbody>';
      const ligne = (ce, lib, cls) => '<tr class="' + (cls || '') + '"><td class="l">' + lib + '</td>' + cats.map(c => '<td class="l">' + jauge(capte(c, ce)) + '</td>').join('')
        + (cats.length > 1 ? '<td class="l">' + jauge((() => { const L = cats.map(c => capte(c, ce)).filter(Boolean); if (!L.length) return null; const p = L.reduce((a, x) => a + x.percu, 0), q = L.reduce((a, x) => a + x.potentiel, 0); return { percu: p, potentiel: q, taux: Math.round(1000 * p / q) / 10 }; })()) + '</td>' : '') + '</tr>';
      C.forEach(c => { h += ligne(c.code_ce, e(c.libelle)); });
      if (!P.ce) h += ligne(null, '<b>' + libGroupe().replace(/^./, x => x.toUpperCase()) + '</b>', 'pr-tot');
      return h + '</tbody></table></div>';
    }

    // -- volet AMC inéligibles ---------------------------------------------------
    function corpsInelig() {
      const I = ineligs();
      if (!I.length) return '<div class="pl-vide">Aucun AMC inéligible ' + (P.ce ? 'pour cette concession' : '') + ' sur ' + dataPr.annee + '.</div>';
      const parMotif = {}, parCe = {};
      I.forEach(i => {
        const m = parMotif[i.motif] = parMotif[i.motif] || { n: 0, p: 0 }; m.n += n0(i.n); m.p += n0(i.perte);
        const c = parCe[i.ce] = parCe[i.ce] || { n: 0, p: 0, m: {} }; c.n += n0(i.n); c.p += n0(i.perte); c.m[i.motif] = (c.m[i.motif] || 0) + n0(i.n);
      });
      const motifs = Object.entries(parMotif).sort((a, b) => b[1].n - a[1].n), mx = Math.max(...motifs.map(x => x[1].n));
      let h = '<p class="pr-aide">AMC que Toyota déclare non éligibles (liste « Véhicules AMC »), valorisés à la prime par AMC réellement versée à la concession le mois concerné : c\'est ce qu\'ils auraient rapporté. Un accord entreprise ou une remise hors politique commerciale relève d\'un choix commercial ; les autres motifs sont à examiner.</p>'
        + '<div class="pr-motifs">' + motifs.map(([m, v]) => '<div class="pr-motif"><span class="lib">' + e(m) + '</span><div class="pr-jauge-b"><div class="f crit" style="width:' + Math.round(100 * v.n / mx) + '%"></div></div><span class="val"><b>' + v.n.toLocaleString('fr-FR') + '</b> AMC · ' + kEur(v.p) + '</span></div>').join('') + '</div>';
      h += '<div class="pl-tw"><table class="pl-t pr-t"><thead><tr><th class="l">Concession</th><th>AMC inéligibles</th><th class="l">Motifs</th><th>Primes non perçues</th><th></th></tr></thead><tbody>'
        + Object.entries(parCe).sort((a, b) => b[1].p - a[1].p).map(([ce, v]) => '<tr><td class="l">' + e(libCe(ce)) + '</td><td>' + v.n.toLocaleString('fr-FR') + '</td><td class="l">'
          + Object.entries(v.m).sort((a, b) => b[1] - a[1]).map(([m, n]) => '<span class="pr-chip mini">' + e(m) + ' · ' + n + '</span>').join('') + '</td><td><b>' + eurPr(v.p) + '</b></td>'
          + '<td><button type="button" class="cg-btn mini" data-pr-voirinel="' + e(ce) + '">Voir la liste</button></td></tr>').join('')
        + '</tbody></table></div>';
      return h;
    }

    // -- volet Barèmes (saisie par année) ----------------------------------------
    function paliersDe(comp) {
      if (P.edit && P.edit[comp]) return P.edit[comp];
      return ((dataPr && dataPr.baremes) || []).filter(b => b.composante === comp).map(b => ({ seuil: b.seuil, valeur: b.valeur, source: b.source }));
    }
    function corpsBaremes() {
      const an = dataPr.annee, COMP = ((dataPr && dataPr.composantes) || []).filter(c => !P.cat || c.rubrique === P.cat);
      const B = (dataPr && dataPr.baremes) || [];
      let h = '<p class="pr-aide">Un palier = « à partir de X % de réalisation de l\'objectif, Toyota verse Y ». Le palier le plus haut sert à calculer le potentiel. '
        + (B.some(b => b.source === 'deduit') ? '<b class="cg-rouge">Les barèmes marqués « déduit » ont été reconstitués à partir des exports Toyota : remplacez-les par les conditions commerciales officielles.</b>' : '') + '</p>';
      if (!B.length) h += '<div class="pr-bar-copie">Aucun barème pour ' + an + '. <button type="button" class="cg-btn prim" data-pr-copier="' + (an - 1) + '">Reprendre ceux de ' + (an - 1) + '</button></div>';
      h += '<div class="pr-bars">' + COMP.map(c => {
        const L = paliersDe(c.composante), unite = c.unite === 'pct_ca' ? '% du CA' : '€ / véhicule', modif = P.edit && P.edit[c.composante];
        const src = L.some(x => x.source === 'deduit') ? '<span class="pr-chip warn mini">déduit</span>' : (L.length ? '<span class="pr-chip ok mini">saisi</span>' : '');
        return '<div class="pr-bareme' + (modif ? ' modif' : '') + '"><header><b>' + e(c.libelle) + '</b><span class="pr-chip mini">' + c.rubrique + '</span>' + src + '</header>'
          + '<table><thead><tr><th>À partir de</th><th>Prime</th><th></th></tr></thead><tbody>'
          + L.map((x, i) => '<tr><td><input type="number" step="0.1" min="0" value="' + e(x.seuil) + '" data-pr-b="' + c.composante + '" data-pr-bi="' + i + '" data-pr-bk="seuil"> %</td>'
            + '<td><input type="number" step="0.01" min="0" value="' + e(x.valeur) + '" data-pr-b="' + c.composante + '" data-pr-bi="' + i + '" data-pr-bk="valeur"> ' + unite + '</td>'
            + '<td><button type="button" class="pr-x" data-pr-bsuppr="' + c.composante + '" data-pr-bi="' + i + '" aria-label="Retirer ce palier">×</button></td></tr>').join('')
          + '</tbody></table><footer><button type="button" class="cg-btn mini" data-pr-bajout="' + c.composante + '">+ palier</button>'
          + (modif ? '<button type="button" class="cg-btn mini" data-pr-bannul="' + c.composante + '">Annuler</button><button type="button" class="cg-btn mini prim" data-pr-benr="' + c.composante + '">Enregistrer</button>' : '')
          + '</footer></div>';
      }).join('') + '</div>';
      return h;
    }
    async function enregistrerBareme(comp) {
      const L = (P.edit && P.edit[comp]) || [];
      try {
        const r = await sb.rpc('cg_primes_bareme_enregistrer', { p_annee: dataPr.annee, p_composante: comp, p_paliers: L.filter(x => x.seuil !== '' && x.valeur !== '').map(x => ({ seuil: Number(x.seuil), valeur: Number(x.valeur) })) });
        if (r.error) throw r.error;
        delete P.edit[comp]; toast = 'Barème enregistré : le potentiel est recalculé.';
      } catch (x) { toast = 'Enregistrement impossible : ' + e((x && x.message) || x); }
      setTimeout(() => { toast = ''; rendre(); }, 4000);
      charger(true);
    }

    // v49 : la répartition des primes sur les sites et les vendeurs.
    function lignesPer(f) { return ((dataPer && dataPer.lignes) || []).filter(f); }
    function somPer(L, cat, t, co2) {
      let v = 0, vu = false;
      L.forEach(l => {
        if (cat && l.cat !== cat) return;
        if (t != null && (l.t !== t || l.co2 != null)) return;
        if (co2 != null && l.co2 !== co2) return;
        v += n0(l.prime); vu = true;
      });
      return vu ? v : null;
    }
    function volPer(L, cat) { return L.filter(l => cat ? l.cat === cat : l.cat !== 'APV').reduce((a, l) => a + n0(l.vol), 0); }
    const libSitePr = id => { const x = ((dataPer && dataPer.sites) || []).find(z => String(z.id_site) === String(id)); return x ? propre(x.site) : 'Site ' + id; };
    const affSitePr = id => { const x = ((dataPer && dataPer.sites) || []).find(z => String(z.id_site) === String(id)); return x ? String(x.id_affaire) : null; };
    const libVendPr = id => { const x = ((dataPer && dataPer.vendeurs) || []).find(z => String(z.id_user) === String(id)); return x ? propre(x.nom) : 'Vendeur ' + id; };
    function enfantsCe(c) {
      const L = lignesPer(l => l.ce === c.code_ce && (!P.cat || l.cat === P.cat));
      const sites = [...new Set(L.filter(l => l.site != null).map(l => String(l.site)))];
      const nr = L.filter(l => l.site == null && l.user == null);
      const sansSite = L.filter(l => l.site == null && l.user != null);
      const out = sites.map(id => {
        const LS = L.filter(l => String(l.site) === id);
        const us = [...new Set(LS.map(l => l.user == null ? '' : String(l.user)))];
        return { lv: 'site', k: c.code_ce + '|' + id, lab: libSitePr(id),
          sub: affSitePr(id) != null && String(c.id_affaire) !== affSitePr(id) ? 'site d\'une autre affaire' : '', L: LS,
          enfants: us.map(u => ({ lv: 'vendeur', k: c.code_ce + '|' + id + '|' + u, lab: u ? libVendPr(u) : 'Vendeur non renseigné', sub: '', L: LS.filter(l => String(l.user == null ? '' : l.user) === u), enfants: [] })) };
      });
      if (sansSite.length) out.push({ lv: 'site', k: c.code_ce + '|-', lab: 'Site non renseigné', sub: '', L: sansSite, enfants: [] });
      out.sort((a, b) => n0(somPer(b.L, P.cat || null)) - n0(somPer(a.L, P.cat || null)));
      if (nr.length && nr.some(l => n0(l.prime))) out.push({ lv: 'nr', k: c.code_ce + '|nr', lab: 'Non réparti', sub: (!P.cat || P.cat === 'APV' ? 'APV, ' : '') + 'montants sans véhicule rattaché', L: nr, enfants: [] });
      return out;
    }
    function tableConcessions() {
      const C = ((dataPr && dataPr.concessions) || []).filter(c => lignesPr(P.cat || null, c.code_ce).length);
      const avecVol = P.cat !== 'APV';
      let h = '<div class="pl-tw"><table class="pl-t cg-sites pr-t pr-per"><thead><tr><th class="l">Concession · site · vendeur</th>';
      if (P.cat) h += '<th>T1</th><th>T2</th><th>T3</th><th>T4</th>' + (P.cat === 'VN' ? '<th>CO2 S1</th><th>CO2 S2</th>' : '') + '<th>Année</th>';
      else h += '<th>VN</th><th>VO</th><th>APV</th><th>Total</th>';
      if (avecVol) h += '<th title="' + (P.cat === 'VO' ? 'Labels et TIS VO' : P.cat === 'VN' ? 'AMC éligibles' : 'AMC éligibles VN + labels et TIS VO') + '">Véhicules primés</th>';
      h += '</tr></thead><tbody>';
      const okCe = new Set(C.map(c => c.code_ce));
      const volCe = ce => volPer(lignesPer(l => ce == null ? okCe.has(l.ce) : l.ce === ce), P.cat || null);
      const ligne = (ce, lib, sous, cls, pli) => {
        let r = '<tr class="' + cls + '"' + (ce != null ? ' data-pr-site="' + e(ce) + '"' : '') + '><td class="l"><div class="cg-noeud">'
          + (pli ? '<button type="button" class="cg-chev" data-pr-dep="' + e(ce) + '" aria-expanded="' + !!P.dep[ce] + '" aria-label="' + (P.dep[ce] ? 'Replier' : 'Déplier') + ' les sites">' + (P.dep[ce] ? '▾' : '▸') + '</button>' : (ce != null ? '<span class="cg-chev vide"></span>' : ''))
          + '<span>' + lib + (sous ? ' <small>' + sous + '</small>' : '') + '</span></div></td>';
        if (P.cat) {
          [1, 2, 3, 4].forEach(t => { const v = primeTrim(P.cat, ce, t); const o = cumul(P.cat, ce, l => l.niveau === 'trimestre' && l.t === t); r += '<td data-pr-cell="' + e((ce || '') + '|' + P.cat) + '" class="pr-clic' + (erreurExport(P.cat, ce, t) ? ' pr-ko" title="' + e(erreurExport(P.cat, ce, t)) : '') + '">' + (v == null ? '<span class="pl-na">—</span>' : eurPr(v) + (o ? ' ' + pillPr(o.taux) : '')) + '</td>'; });
          if (P.cat === 'VN') [1, 2].forEach(k => { r += '<td>' + eurPr(co2(ce, k)) + '</td>'; });
          r += '<td><b>' + eurPr(totalCat(P.cat, ce)) + '</b></td>';
        } else {
          // % de l'année sur les mois CLOS : le mois en cours, à peine entamé, fausserait le taux.
          const clos = l => l.niveau === 'mois' && (dataPr.annee < new Date().getFullYear() || l.mois < new Date().getMonth() + 1);
          CATS_PR.forEach(c => { const o = cumul(c, ce, clos); r += '<td class="pr-clic" data-pr-cell="' + e((ce || '') + '|' + c) + '" title="Détail ' + c + ' mois par mois">' + eurPr(totalCat(c, ce)) + (o ? ' ' + pillPr(o.taux) : '') + '</td>'; });
          r += '<td><b>' + eurPr(totalAnnee(null, ce)) + '</b></td>';
        }
        if (avecVol) r += '<td>' + (dataPer ? nbPr(volCe(ce)) : '<span class="pl-na">—</span>') + '</td>';
        return r + '</tr>';
      };
      // Lignes site / vendeur / non réparti : montants répartis (cg_primes_perimetre).
      const sousLigne = (n, prof, ce) => {
        const pli = n.enfants.length > 0, ouv = pli && !!P.dep[n.k];
        let r = '<tr class="pr-sous p' + prof + (n.lv === 'nr' ? ' pr-nr' : '') + '"><td class="l"><div class="cg-noeud" style="padding-left:' + (prof * 18) + 'px">'
          + (pli ? '<button type="button" class="cg-chev" data-pr-dep="' + e(n.k) + '" aria-expanded="' + ouv + '" aria-label="' + (ouv ? 'Replier ' : 'Déplier ') + e(n.lab) + '">' + (ouv ? '▾' : '▸') + '</button>' : '<span class="cg-chev vide"></span>')
          + '<span>' + (n.lv === 'site' ? '<b>' + e(n.lab) + '</b>' : e(n.lab)) + (n.sub ? ' <small>' + e(n.sub) + '</small>' : '') + '</span></div></td>';
        if (P.cat) {
          [1, 2, 3, 4].forEach(t => { r += '<td>' + eurPr(somPer(n.L, P.cat, t, null)) + '</td>'; });
          if (P.cat === 'VN') [1, 2].forEach(k => { r += '<td>' + eurPr(somPer(n.L, 'VN', null, k)) + '</td>'; });
          r += '<td><b>' + eurPr(somPer(n.L, P.cat, null, null)) + '</b></td>';
        } else {
          CATS_PR.forEach(c => { r += '<td>' + eurPr(somPer(n.L, c, null, null)) + '</td>'; });
          r += '<td><b>' + eurPr(somPer(n.L, null, null, null)) + '</b></td>';
        }
        if (avecVol) r += '<td>' + (n.lv === 'nr' ? '<span class="pl-na">—</span>' : nbPr(volPer(n.L, P.cat || null))) + '</td>';
        h += r + '</tr>';
        if (ouv) n.enfants.slice().sort((a, b) => n0(somPer(b.L, P.cat || null)) - n0(somPer(a.L, P.cat || null))).forEach(x => sousLigne(x, prof + 1, ce));
      };
      // v70 : Toyota puis Lexus (ateliers Lexus en fin de groupe), sous-total par marque.
      const resC = c => String(c.reseau || '').toUpperCase() === 'LEXUS' ? 'LEXUS' : 'TOYOTA';
      const groupes = [['TOYOTA', 'Toyota'], ['LEXUS', 'Lexus']].map(([m, lib]) => ({ m, lib, L: C.filter(c => resC(c) === m)
        .sort((x, y) => (/L$/.test(x.code_ce) - /L$/.test(y.code_ce)) || String(x.libelle).localeCompare(String(y.libelle), 'fr')) })).filter(g => g.L.length);
      const sousTotal = g => {
        let r = '<tr class="pr-stot" data-pr-marque-l="' + g.m + '" title="Ne voir que ' + g.lib + '"><td class="l"><div class="cg-noeud"><span class="cg-chev vide"></span><span><b>Total ' + g.lib + '</b> <small>' + g.L.length + ' ligne' + (g.L.length > 1 ? 's' : '') + '</small></span></div></td>';
        const som = f => g.L.reduce((a, c) => { const v = f(c.code_ce); return v == null ? a : (a == null ? 0 : a) + v; }, null);
        if (P.cat) { [1, 2, 3, 4].forEach(t => { r += '<td>' + eurPr(som(ce => primeTrim(P.cat, ce, t))) + '</td>'; }); if (P.cat === 'VN') [1, 2].forEach(k => { r += '<td>' + eurPr(som(ce => co2(ce, k))) + '</td>'; }); r += '<td><b>' + eurPr(som(ce => totalCat(P.cat, ce))) + '</b></td>'; }
        else { CATS_PR.forEach(c => { r += '<td>' + eurPr(som(ce => totalCat(c, ce))) + '</td>'; }); r += '<td><b>' + eurPr(som(ce => totalAnnee(null, ce))) + '</b></td>'; }
        if (avecVol) r += '<td>' + (dataPer ? nbPr(g.L.reduce((a, c) => a + n0(volCe(c.code_ce)), 0)) : '<span class="pl-na">—</span>') + '</td>';
        return r + '</tr>';
      };
      groupes.forEach(g => {
        g.L.forEach(c => {
          const enf = dataPer ? enfantsCe(c) : [];
          h += ligne(c.code_ce, e(c.libelle), e(c.code_ce), 'cg-row' + (P.ce === c.code_ce ? ' on' : ''), enf.length > 0);
          if (P.dep[c.code_ce]) enf.forEach(n => sousLigne(n, 1, c.code_ce));
        });
        if (groupes.length > 1) h += sousTotal(g);
      });
      h += ligne(null, '<b>' + libGroupe().replace(/^./, x => x.toUpperCase()) + '</b>', C.length + ' concession' + (C.length > 1 ? 's' : ''), 'pr-tot', false);
      return h + '</tbody></table></div>';
    }
    // Export de la répartition : une ligne par concession × site × vendeur × rubrique.
    function exportPerimetre() {
      const out = [];
      ((dataPr && dataPr.concessions) || []).forEach(c => {
        if (P.ce && P.ce !== c.code_ce) return;
        enfantsCe(c).forEach(n => {
          const lignes = n.enfants.length ? n.enfants.map(v => [n, v]) : [[n, null]];
          lignes.forEach(([si, ve]) => {
            const L = ve ? ve.L : si.L;
            (P.cat ? [P.cat] : CATS_PR).forEach(cat => {
              const tot = somPer(L, cat, null, null);
              if (tot == null) return;
              const o = { 'Année': dataPr.annee, 'Concession': c.libelle, 'Code CE': c.code_ce, 'Site': si.lv === 'nr' ? 'Non réparti' : si.lab, 'Vendeur': ve ? ve.lab : '', 'Rubrique': cat };
              [1, 2, 3, 4].forEach(t => { o['T' + t + ' (€)'] = Math.round(n0(somPer(L, cat, t, null))); });
              if (cat === 'VN') { o['CO2 S1 (€)'] = Math.round(n0(somPer(L, 'VN', null, 1))); o['CO2 S2 (€)'] = Math.round(n0(somPer(L, 'VN', null, 2))); }
              o['Année (€)'] = Math.round(n0(tot));
              o['Véhicules primés'] = cat === 'APV' ? null : volPer(L, cat);
              out.push(o);
            });
          });
        });
      });
      return out;
    }
    function erreurExport(cat, ce, t) {
      if (ce == null) return '';
      const x = ((dataPr && dataPr.exports) || []).find(z => z.cat === cat && z.ce === ce && z.t === t);
      return x && x.erreur ? 'Dernier export en échec (' + depuis(x.essai) + ') : ' + x.erreur + (x.succes ? ' — chiffres du ' + dateFr(x.succes) : '') : '';
    }
    function tableMois() {
      const tc = trimEnCours();
      if (!P.cat) {
        let h = '<div class="pl-tw"><table class="pl-t pr-t"><thead><tr><th class="l">Période</th><th>VN</th><th>VO</th><th>APV</th><th>Total</th></tr></thead><tbody>';
        [1, 2, 3, 4].forEach(t => {
          if (dataPr.annee === new Date().getFullYear() && t > tc) return;
          [0, 1, 2].forEach(i => {
            const m = (t - 1) * 3 + i + 1;
            const os = CATS_PR.map(c => cumul(c, P.ce, l => l.niveau === 'mois' && l.mois === m));
            if (os.every(x => x == null)) return;
            h += '<tr><td class="l">' + MOIS[m - 1] + '</td>' + os.map(o => '<td>' + (o ? eurPr(o.prime) + ' ' + pillPr(o.taux) : '<span class="pl-na">—</span>') + '</td>').join('') + '<td><b>' + eurPr(os.reduce((a, o) => a + n0(o && o.prime), 0)) + '</b></td></tr>';
          });
          const q = CATS_PR.map(c => primeTrim(c, P.ce, t));
          const qt = CATS_PR.map(c => { const o = cumul(c, P.ce, l => l.niveau === 'trimestre' && l.t === t); return o ? o.taux : null; });
          h += '<tr class="pr-trim"><td class="l">Total T' + t + '</td>' + q.map((x, i) => '<td>' + eurPr(x) + (x != null ? ' ' + pillPr(qt[i]) : '') + '</td>').join('') + '<td><b>' + eurPr(q.reduce((a, x) => a + n0(x), 0)) + '</b></td></tr>';
        });
        return h + '</tbody></table></div>';
      }
      const cols = COLS_PR[P.cat], lo = LIB_OBJ[P.cat];
      let h = '<div class="pl-tw"><table class="pl-t pr-t"><thead><tr><th class="l">Période</th><th>' + lo[0] + '</th><th>' + lo[1] + '</th><th>' + lo[2] + '</th>'
        + cols.map(c => '<th>' + c[0] + '</th>').join('') + '<th>Prime</th></tr></thead><tbody>';
      const unite = P.cat === 'APV' ? v => eurPr(v) : v => nbPr(v);
      const row = (lib, o, cls, cle) => {
        if (!o) return '';
        const ouvert = !!P.ouvert[cle];
        let r = '<tr class="pr-l ' + (cls || '') + '" data-pr-ouvrir="' + cle + '"><td class="l"><span class="pf-exp">' + (ouvert ? '▼' : '▶') + '</span> ' + lib + '</td><td>' + unite(o.objectif) + '</td><td>' + unite(o.realise) + '</td><td>' + pillPr(o.taux) + '</td>'
          + cols.map(c => '<td>' + (c[1] === 'Palier' || c[1] === 'TIS' || c[1] === 'AMC éligibles' ? nbPr(o.d[c[1]]) : eurPr(c[1] in o.d || c[1].charAt(0) === '_' ? o.d[c[1]] : null)) + '</td>').join('')
          + '<td><b>' + eurPr(o.prime) + '</b></td></tr>';
        if (ouvert) {
          const ks = Object.keys(o.d).filter(k => k.charAt(0) !== '_').sort();
          r += '<tr class="pr-det"><td colspan="' + (5 + cols.length) + '"><div class="pr-kv">' + (ks.length ? ks.map(k => '<span><i>' + e(k) + '</i><b>' + (/\(%\)$|^(EV\/PHEV|KINTO\/TFS|TIS VN|TIS|Palier|AMC éligibles)$|^Objectif/.test(k) ? nbPr(o.d[k], 2) : eurPr(o.d[k])) + '</b></span>').join('') : '<span class="pl-na">Aucune composante publiée.</span>') + '</div></td></tr>';
        }
        return r;
      };
      [1, 2, 3, 4].forEach(t => {
        for (let i = 0; i < 3; i++) { const m = (t - 1) * 3 + i + 1; h += row(MOIS[m - 1], cumul(P.cat, P.ce, l => l.niveau === 'mois' && l.mois === m), '', 'm' + m); }
        h += row('Total T' + t, cumul(P.cat, P.ce, l => l.niveau === 'trimestre' && l.t === t), 'pr-trim', 't' + t);
        if (P.cat === 'VN' && (t === 2 || t === 4)) {
          const k = t / 2, v = co2(P.ce, k);
          if (v != null) h += '<tr class="pr-trim pr-co2"><td class="l">Bonus/malus CO2 S' + k + '</td><td colspan="' + (3 + cols.length) + '"></td><td><b>' + eurPr(v) + '</b></td></tr>';
        }
      });
      return h + '</tbody></table></div>';
    }

    // -- justificatifs Toyota (lignes détaillées des onglets) --------------------
    function onglets() { const c = jcat(); return ((dataPr && dataPr.onglets) || []).filter(o => o.cat === c && o.onglet !== RESUMES[c] && !/^Lexus .*SYNTHESE/i.test(o.onglet)).map(o => o.onglet).sort(); }
    function colInel(cols) { return cols.find(c => /^(Éligibilité|Éligible Volume)$/i.test(c)); }
    function detailFiltre() {
      if (!detPr) return [];
      const q = String(P.q || '').trim().toLowerCase();
      const cols = colonnesDetail(), ci = colInel(cols);
      return (detPr.lignes || []).filter(l => {
        if (P.inel && !(ci && String(l[ci] || '').toUpperCase() === 'NON') && !l['Raison Inéligibilité']) return false;
        if (q && Object.values(l).join(' ').toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
    }
    function colonnesDetail() {
      const vus = new Set(), out = [];
      ((detPr && detPr.lignes) || []).slice(0, 400).forEach(l => Object.keys(l).forEach(k => { if (k.charAt(0) !== '_' && !vus.has(k) && k !== 'Raison Sociale') { vus.add(k); out.push(k); } }));
      return out;
    }
    function jcat() { return (P.cat === 'VN' || P.cat === 'VO') ? P.cat : (P.dcat === 'VN' || P.dcat === 'VO') ? P.dcat : (P.jcat || 'VN'); }
    function corpsJustificatifs() {
      let h = '';
      if (P.cat !== 'VN' && P.cat !== 'VO') h += '<div class="pl-seg pr-jseg">' + ['VN', 'VO'].map(c => '<button type="button" class="' + (jcat() === c ? 'on' : '') + '" data-pr-jcat="' + c + '">' + LIB_RUB[c] + '</button>').join('') + '</div>';
      const O = onglets();
      if (!O.length) return h + '<div class="pl-vide">Toyota ne publie pas de liste détaillée pour cette rubrique.</div>';
      if (!P.onglet || O.indexOf(P.onglet) < 0) P.onglet = '';
      h += '<div class="pr-ong">' + O.map(o => '<button type="button" class="' + (P.onglet === o ? 'on' : '') + '" data-pr-onglet="' + e(o) + '">' + e(LIB_ONGLET[o] || o) + '</button>').join('') + '</div>';
      if (!P.onglet) return h + '<p class="pr-aide">Choisissez une liste.</p>';
      h += '<div class="pl-bar pr-bar"><span class="pl-lbl">Trimestre</span><div class="pl-seg">'
        + [0, 1, 2, 3, 4].map(t => '<button type="button" class="' + (P.t === t ? 'on' : '') + '" data-pr-t="' + t + '">' + (t ? 'T' + t : 'Tous') + '</button>').join('') + '</div>'
        + '<label class="pr-chk"><input type="checkbox" data-pr-inel' + (P.inel ? ' checked' : '') + '> Inéligibles seulement</label>'
        + '<input type="search" class="cg-q" data-pr-q placeholder="VIN, n° de commande, modèle…" value="' + e(P.q) + '">'
        + '<span class="cg-outils"><button type="button" class="cg-btn" data-pr-xlsdet>⇩ Excel de la liste</button></span></div>';
      if (detErr) return h + '<div class="pl-vide err">' + e(detErr) + '</div>';
      if (!detPr) { setTimeout(chargerDetail, 0); return h + '<div class="pl-vide">Chargement de la liste…</div>'; }
      const cols = colonnesDetail(), rows = detailFiltre(), vis = rows.slice(0, P.page), ci = colInel(cols);
      const nInel = (detPr.lignes || []).filter(l => (ci && String(l[ci] || '').toUpperCase() === 'NON') || !!l['Raison Inéligibilité']).length;
      h += '<p class="pr-aide">' + rows.length + ' ligne' + (rows.length > 1 ? 's' : '') + (nInel ? ' · <b class="cg-rouge">' + nInel + ' inéligible' + (nInel > 1 ? 's' : '') + '</b> sur la sélection' : '') + (detPr.total > (detPr.lignes || []).length ? ' · les ' + (detPr.lignes || []).length + ' premières sur ' + detPr.total + ', choisissez une concession' : '') + '</p>';
      let t = '<div class="pl-tw cg-tw"><table class="pl-t cg-t pr-dt"><thead><tr>' + (P.ce ? '' : '<th class="l">Concession</th>') + '<th>T</th>' + cols.map(c => '<th class="l">' + e(c) + '</th>').join('') + '</tr></thead><tbody>';
      vis.forEach(l => {
        const ko = (ci && String(l[ci] || '').toUpperCase() === 'NON') || !!l['Raison Inéligibilité'];
        t += '<tr class="' + (ko ? 'pr-inel' : '') + '">' + (P.ce ? '' : '<td class="l">' + e(libCe(l._ce)) + '</td>') + '<td>T' + e(l._t) + '</td>'
          + cols.map(c => '<td class="l">' + e(l[c] == null ? '' : l[c]) + '</td>').join('') + '</tr>';
      });
      t += '</tbody></table></div>';
      if (!rows.length) t = '<div class="pl-vide">Aucune ligne avec ces filtres.</div>';
      if (rows.length > vis.length) t += '<div class="cg-plus"><button type="button" data-pr-plus>Afficher ' + Math.min(200, rows.length - vis.length) + ' lignes de plus</button><span>' + vis.length + ' sur ' + rows.length + '</span></div>';
      return h + t;
    }
    async function chargerDetail() {
      const cle = [jcat(), P.onglet, P.annee, P.ce, P.t].join('|');
      if (cle === detCle && (detPr || detErr || detEnCours)) return;
      detCle = cle; detPr = null; detErr = null; detEnCours = true; const j = ++jetonDet; rendre();
      try {
        const r = await sb.rpc('cg_primes_detail', { p_categorie: jcat(), p_onglet: P.onglet, p_annee: P.annee, p_code_ce: P.ce, p_trimestre: P.t || null });
        if (j !== jetonDet) return;
        if (r.error) throw r.error;
        detPr = r.data || { lignes: [] };
      } catch (x) { if (j !== jetonDet) return; detErr = 'La liste n\'a pas pu être chargée : ' + ((x && x.message) || x); }
      detEnCours = false; rendre();
    }
    function piedPrimes() {
      const F = etatFraicheur();
      const dt = d => depuis(d) + ' (' + new Date(d).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ')';
      const mt = dataPr && dataPr.derniere_maj, ml = dataPr && dataPr.derniere_maj_lexus;
      let h = '<p class="pl-note pied">'
        + (lexusSeul() ? '' : 'Primes Toyota : portail Toyota relevé toutes les heures' + (mt ? ', dernière mise à jour ' + dt(mt) : '') + ' ; quand Toyota refuse un export, les derniers chiffres obtenus restent affichés et l\'export est retenté au passage suivant. ')
        + (P.marque === 'TOYOTA' ? '' : 'Primes Lexus : fichiers du portail Lexus déposés par le groupe' + (ml ? ', dernier dépôt ' + dt(ml) : '') + '.') + '</p>';
      if (F.ko.length) {
        h += '<div class="pr-ko-l"><b>Exports en échec au dernier essai</b><ul>'
          + F.ko.slice(0, 12).map(x => '<li>' + e(libCe(x.ce)) + ' · ' + e(LIB_RUB[x.cat] || x.cat) + ' T' + x.t + ' — ' + e(x.erreur) + ' <small>(' + (x.succes ? 'chiffres du ' + dateFr(x.succes) : 'jamais obtenu') + ')</small></li>').join('')
          + (F.ko.length > 12 ? '<li>… et ' + (F.ko.length - 12) + ' autre(s)</li>' : '') + '</ul></div>';
      }
      return h;
    }

    // -- interactions ------------------------------------------------------------
    function lierPrimes(on) {
      on('[data-pr-annee]', 'change', ev => { P.annee = Number(ev.currentTarget.value); detPr = null; detCle = ''; charger(); });
      on('[data-pr-cat]', 'click', ev => { P.cat = ev.currentTarget.getAttribute('data-pr-cat'); P.onglet = ''; P.ouvert = {}; detPr = null; detCle = ''; rendre(); });
      on('[data-pr-marque]', 'click', ev => { P.marque = ev.currentTarget.getAttribute('data-pr-marque'); P.onglet = ''; P.ouvert = {}; detPr = null; detCle = ''; P.page = 200; appliquerMarque(); rendre(); });
      on('[data-pr-ce]', 'change', ev => { P.ce = ev.currentTarget.value || null; P.page = 200; if (P.onglet) chargerDetail(); else rendre(); });
      // v70 : périmètre (groupe, marque, concession), détail, barèmes
      const versDetail = () => setTimeout(() => { const x = host.querySelector('[data-pr-detail]'); if (x && x.scrollIntoView) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 40);
      const apresPer = () => { P.page = 200; detPr = null; detCle = ''; P.ouvert = {}; if (P.vue === 'justif' && P.onglet) chargerDetail(); else rendre(); };
      on('[data-pr-per]', 'change', ev => {
        const v = ev.currentTarget.value || '';
        if (!v) { P.marque = ''; P.ce = null; }
        else if (v.indexOf('m:') === 0) { P.marque = v.slice(2); P.ce = null; }
        else { P.marque = estLexus(v) ? 'LEXUS' : 'TOYOTA'; P.ce = v; }
        const ce = P.ce; appliquerMarque(); P.ce = ce; apresPer();
      });
      on('[data-pr-cell]', 'click', ev => {
        ev.stopPropagation();
        const [ce, c] = ev.currentTarget.getAttribute('data-pr-cell').split('|');
        P.ce = ce || null; if (!FACT) P.dcat = c; P.vue = 'mois'; P.ouvert = {}; P.onglet = ''; detPr = null; detCle = ''; rendre(); versDetail();
      });
      on('[data-pr-dcat]', 'click', ev => { P.dcat = ev.currentTarget.getAttribute('data-pr-dcat'); P.ouvert = {}; P.onglet = ''; detPr = null; detCle = ''; rendre(); });
      on('[data-pr-vue]', 'click', ev => { P.vue = ev.currentTarget.getAttribute('data-pr-vue'); if (P.vue === 'justif' && P.onglet) chargerDetail(); else rendre(); });
      on('[data-pr-bar]', 'click', () => { P.bar = !P.bar; rendre(); });
      on('tr[data-pr-marque-l]', 'click', ev => { P.marque = ev.currentTarget.getAttribute('data-pr-marque-l'); P.ce = null; appliquerMarque(); apresPer(); });
      on('[data-pr-dep]', 'click', ev => { ev.stopPropagation(); const k = ev.currentTarget.getAttribute('data-pr-dep'); P.dep[k] = !P.dep[k]; rendre(); });
      on('[data-pr-xlsper]', 'click', ev => { ev.stopPropagation(); envoyerXls(ev.currentTarget, exportPerimetre(), 'primes_toyota_par_site_vendeur_' + (P.cat || 'VN_VO_APV') + '_' + (P.annee || '') + (P.ce ? '_' + P.ce : '') + '.xlsx', 'Primes par site'); });
      on('tr[data-pr-site]', 'click', ev => { const c = ev.currentTarget.getAttribute('data-pr-site'); P.ce = P.ce === c ? null : c; P.page = 200; if (P.onglet) chargerDetail(); else rendre(); });
      on('tr[data-pr-lxce]', 'click', ev => { const c = ev.currentTarget.getAttribute('data-pr-lxce'); P.lxce = P.lxce === c ? null : c; rendre(); });
      on('[data-pr-lxcat]', 'click', ev => { P.lxcat = ev.currentTarget.getAttribute('data-pr-lxcat') || ''; rendre(); });
      on('tr[data-pr-ouvrir]', 'click', ev => { const k = ev.currentTarget.getAttribute('data-pr-ouvrir'); P.ouvert[k] = !P.ouvert[k]; rendre(); });
      on('[data-pr-onglet]', 'click', ev => { const o = ev.currentTarget.getAttribute('data-pr-onglet'); P.onglet = P.onglet === o ? '' : o; P.page = 200; P.inel = false; if (P.onglet) chargerDetail(); else rendre(); });
      on('[data-pr-t]', 'click', ev => { P.t = Number(ev.currentTarget.getAttribute('data-pr-t')); P.page = 200; chargerDetail(); });
      on('[data-pr-inel]', 'change', ev => { P.inel = ev.currentTarget.checked; P.page = 200; rendre(); });
      on('[data-pr-plus]', 'click', () => { P.page += 200; rendre(); });
      const q = host.querySelector('[data-pr-q]');
      if (q) { let tq = null; q.addEventListener('input', () => { clearTimeout(tq); tq = setTimeout(() => { P.q = q.value; P.page = 200; rendre(); const q2 = host.querySelector('[data-pr-q]'); if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); } }, 250); }); }
      // Volets : en-tête, sommaire, tout déplier / replier
      const basculer = id => { P.vol[id] = !P.vol[id]; memoVolets(); if (id === 'justif' && P.vol[id] && P.onglet) chargerDetail(); rendre(); };
      on('[data-pr-bascule]', 'click', ev => basculer(ev.currentTarget.getAttribute('data-pr-bascule')));
      on('[data-pr-bascule]', 'keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); basculer(ev.currentTarget.getAttribute('data-pr-bascule')); } });
      on('[data-pr-somm]', 'click', ev => {
        const id = ev.currentTarget.getAttribute('data-pr-somm');
        basculer(id);
        if (P.vol[id]) setTimeout(() => { const x = host.querySelector('[data-pr-volet="' + id + '"]'); if (x && x.scrollIntoView) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
      });
      on('[data-pr-tous]', 'click', ev => { const v = ev.currentTarget.getAttribute('data-pr-tous') === '1'; VOLETS.forEach(x => { P.vol[x[0]] = v; }); memoVolets(); rendre(); });
      on('[data-pr-info]', 'click', () => { P.info = !P.info; rendre(); });
      on('[data-pr-jcat]', 'click', ev => { P.jcat = ev.currentTarget.getAttribute('data-pr-jcat'); P.onglet = ''; detPr = null; detCle = ''; rendre(); });
      on('[data-pr-voirinel]', 'click', ev => {
        P.ce = ev.currentTarget.getAttribute('data-pr-voirinel'); P.jcat = 'VN'; P.dcat = 'VN'; P.vue = 'justif';
        P.onglet = 'AMC Détail'; P.inel = true; P.t = 0; P.page = 200;
        chargerDetail(); setTimeout(() => { const x = host.querySelector('[data-pr-detail]'); if (x && x.scrollIntoView) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      });
      // Barèmes : saisie locale, puis Enregistrer par composante
      const editer = comp => { P.edit = P.edit || {}; if (!P.edit[comp]) P.edit[comp] = paliersDe(comp).map(x => ({ seuil: x.seuil, valeur: x.valeur })); return P.edit[comp]; };
      on('input[data-pr-b]', 'change', ev => { const t = ev.currentTarget, L = editer(t.getAttribute('data-pr-b')); L[Number(t.getAttribute('data-pr-bi'))][t.getAttribute('data-pr-bk')] = t.value; rendre(); });
      on('[data-pr-bajout]', 'click', ev => { const L = editer(ev.currentTarget.getAttribute('data-pr-bajout')); const der = L[L.length - 1]; L.push({ seuil: der ? Number(der.seuil) + 10 : 100, valeur: '' }); rendre(); });
      on('[data-pr-bsuppr]', 'click', ev => { const L = editer(ev.currentTarget.getAttribute('data-pr-bsuppr')); L.splice(Number(ev.currentTarget.getAttribute('data-pr-bi')), 1); rendre(); });
      on('[data-pr-bannul]', 'click', ev => { delete P.edit[ev.currentTarget.getAttribute('data-pr-bannul')]; rendre(); });
      on('[data-pr-benr]', 'click', ev => { ev.currentTarget.disabled = true; enregistrerBareme(ev.currentTarget.getAttribute('data-pr-benr')); });
      on('[data-pr-copier]', 'click', async ev => {
        ev.currentTarget.disabled = true;
        const r = await sb.rpc('cg_primes_bareme_copier', { p_de: Number(ev.currentTarget.getAttribute('data-pr-copier')), p_vers: dataPr.annee });
        toast = r.error ? 'Copie impossible : ' + e(r.error.message) : (r.data && r.data.paliers ? r.data.paliers + ' paliers repris : vérifiez-les.' : 'Rien à reprendre pour cette année-là.');
        setTimeout(() => { toast = ''; rendre(); }, 5000); charger(true);
      });
      on('[data-pr-xls]', 'click', ev => envoyerXls(ev.currentTarget, exportSynthese(), 'primes_toyota_' + (P.cat || 'VN_VO_APV') + '_' + (P.annee || '') + (P.ce ? '_' + P.ce : '') + '.xlsx', 'Primes ' + (P.cat || 'Toyota')));
      on('[data-pr-xlsdet]', 'click', ev => {
        const cols = colonnesDetail();
        const rows = detailFiltre().map(l => { const o = { 'Concession': libCe(l._ce), 'Code CE': l._ce, 'Trimestre': 'T' + l._t }; cols.forEach(c => { o[c] = l[c] == null ? '' : l[c]; }); return o; });
        envoyerXls(ev.currentTarget, rows, 'primes_toyota_' + jcat() + '_' + String(P.onglet).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '_') + '_' + P.annee + (P.ce ? '_' + P.ce : '') + (P.t ? '_T' + P.t : '') + '.xlsx', LIB_ONGLET[P.onglet] || P.onglet);
      });
    }
    function exportSynthese() {
      // Une ligne par concession × rubrique × période, colonnes Toyota normalisées.
      const out = [];
      ((dataPr && dataPr.lignes) || []).filter(l => (!P.cat || l.cat === P.cat) && (!P.ce || l.ce === P.ce)).forEach(l => {
        const o = {
          'Année': dataPr.annee, 'Concession': libCe(l.ce), 'Code CE': l.ce, 'Rubrique': l.cat, 'Trimestre': 'T' + l.t,
          'Niveau': l.niveau === 'mois' ? 'Mois' : l.niveau === 'trimestre' ? 'Total trimestre' : 'Semestre',
          'Mois': l.mois ? MOIS[l.mois - 1] : (l.periode || ''),
          'Objectif': l.objectif == null ? null : Number(l.objectif), 'Réalisé': l.realise == null ? null : Number(l.realise),
          'Taux (%)': l.taux == null ? null : Number(l.taux), 'Prime (€)': l.prime == null ? null : Number(l.prime),
          'Potentiel (€)': l.potentiel == null ? null : Math.round(Number(l.potentiel)),
          'Captation (%)': l.potentiel ? Math.round(1000 * Number(l.prime || 0) / Number(l.potentiel)) / 10 : null
        };
        Object.entries(l.detail || {}).forEach(([k, v]) => { o[k] = v == null ? null : Number(v); });
        out.push(o);
      });
      return out;
    }

    function rendre() {
      if (!host.isConnected) return;
      injecterCssControle();
      const nS = compteurs.stock_dbs, nF = compteurs.financement;
      if (FACT) {
        let hf = '<div class="cg-ctl cg-ctl2" role="tablist">'
          + '<button type="button" class="' + (G.ctl === 'vo_fact' || G.ctl === 'vop' ? 'on' : '') + '" data-cg-ctl="vo_fact"><b>VO · facturation</b><span>' + (compteurs.vo_fact == null ? 'véhicules facturés contre l\'objectif' : compteurs.vo_fact) + '</span></button>'
          + (primesOk ? '<button type="button" class="' + (G.ctl === 'labels' ? 'on' : '') + '" data-cg-ctl="labels"><b>Suivi labels VO</b><span>' + (compteurs.labels == null ? 'primes VO Toyota : labels et TIS' : compteurs.labels) + '</span></button>' : '')
          + '<button type="button" class="' + (G.ctl === 'vn' ? 'on' : '') + '" data-cg-ctl="vn"><b>VN · commandes et livraisons</b><span>' + (compteurs.vn == null ? 'reste à faire et carnet' : compteurs.vn) + '</span></button></div>';
        if (G.ctl === 'labels') P.cat = 'VO';
        host.innerHTML = hf.replace('cg-ctl2', primesOk ? 'cg-ctl3' : 'cg-ctl2') + (G.ctl === 'vn' ? rendreVn() : G.ctl === 'labels' ? rendrePrimes() : G.ctl === 'vop' ? rendreVop() : rendreVoFact()); lier(); return;
      }
      let h = '<div class="cg-ctl" role="tablist">'
        + '<button type="button" class="' + (G.ctl === 'stock_dbs' ? 'on' : '') + '" data-cg-ctl="stock_dbs"><b>Commandes non saisies dans DBS</b><span>' + (nS == null ? '…' : nS) + '</span></button>'
        + '<button type="button" class="' + (G.ctl === 'financement' ? 'on' : '') + '" data-cg-ctl="financement"><b>Qualité des financements DBS</b><span>' + (nF == null ? '…' : nF) + '</span></button>'
        + (primesOk === true ? '<button type="button" class="' + (G.ctl === 'primes' ? 'on' : '') + '" data-cg-ctl="primes"><b>Primes constructeur</b><span>' + (compteurs.primes == null ? '…' : compteurs.primes) + '</span></button>' : '') + '</div>';
      // v59 : dans le Reporting, seul « Contrôles BACS et DMS » garde ses deux onglets.
      if (G.rep === 'controles') h = '<div class="cg-ctl rp-garde" role="tablist">'
        + '<button type="button" class="' + (G.ctl === 'stock_dbs' ? 'on' : '') + '" data-cg-ctl="stock_dbs"><b>Commandes non saisies dans DBS</b><span>' + (nS == null ? '…' : nS) + '</span></button>'
        + '<button type="button" class="' + (G.ctl === 'financement' ? 'on' : '') + '" data-cg-ctl="financement"><b>Qualité des financements DBS</b><span>' + (nF == null ? '…' : nF) + '</span></button></div>';
      if (G.ctl === 'primes') { host.innerHTML = h + rendrePrimes(); lier(); return; }
      const [d, f] = periode();
      ODP.css(doc);
      h += '<div class="pl-bar"><span class="pl-lbl">Commandes du</span>' + ODP.barre(d, f, 'cg', DPL ? DPL.bouton(d, f, 'data-cg-dp="1"', 'Choisir les dates') : '')
        + '<span class="pl-lbl">État</span><div class="pl-seg">'
        + [['ouvertes', 'À traiter'], ['resolues', 'Corrigées'], ['toutes', 'Tout']].map(x => '<button type="button" class="' + (G.etat === x[0] ? 'on' : '') + '" data-cg-etat="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>'
        + '<span class="pl-lbl">Univers</span><div class="pl-seg">'
        + [['', 'Tous'], ['VN', 'VN'], ['VO', 'VO'], ['VD/VK', 'VD/VK']].map(x => '<button type="button" class="' + (G.univers === x[0] ? 'on' : '') + '" data-cg-univ="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
      if (G.ctl === 'stock_dbs') h += '<span class="pl-lbl">Ancienneté</span><div class="pl-seg">'
        + [[0, 'Toutes'], [3, '> 3 j'], [7, '> 7 j'], [15, '> 15 j']].map(x => '<button type="button" class="' + (Number(G.age) === x[0] ? 'on' : '') + '" data-cg-age="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
      else h += '<span class="pl-lbl">Écart</span><select class="pl-sel" data-cg-code><option value="">Tous les écarts</option>'
        + CODES_FIN.map(c => '<option value="' + c + '"' + (G.code === c ? ' selected' : '') + '>' + e(LIB_CODE[c]) + '</option>').join('') + '</select>';
      h += '<input type="search" class="cg-q" data-cg-q placeholder="Client, VIN, n° de commande, vendeur…" value="' + e(G.q) + '">'
        + '<span class="cg-outils"><button type="button" class="cg-btn" data-cg-recalc title="Relancer le contrôle sur les données du moment">↻ Recalculer</button>'
        + '<button type="button" class="cg-btn" data-cg-xls>⇩ Excel</button></span></div>';

      h += '<div class="pp-regles cg-regle">' + (G.ctl === 'stock_dbs'
        ? '<b>La règle :</b> une commande BACS <b>transmise à TFR, validée ou clôturée</b> doit être saisie dans DBS. Elle est signalée tant que son véhicule (même VIN) reste <b>disponible</b> ou en <b>commande stock</b> dans DBS, sans facture de vente DBS depuis la date de la commande.'
        : '<b>La règle :</b> le financement saisi dans DBS doit être le reflet fidèle de la commande BACS — même produit (Easy, LOA, crédit, LLD ou comptant), même organisme, même montant financé. DBS est lu sur la <b>facture</b> si le véhicule est facturé, sinon sur la <b>fiche stock réservée</b> au client. '
          + '<b>BACS fait foi depuis le ' + e(dateFr((data && data.fin_depuis) || '2026-11-18')) + '</b> (synchronisation des financements BACS ↔ EPOS) : seules les commandes créées depuis cette date sont contrôlées.')
        + '</div>';
      if (toast) h += '<div class="cg-toast">' + toast + '</div>';

      if (!charge) { host.innerHTML = h + '<div class="pl-vide">Chargement du contrôle…</div>'; lier(); return; }
      if (erreur) { host.innerHTML = h + '<div class="pl-vide err">Le contrôle n\'a pas pu être chargé : ' + e(erreur) + '</div>'; lier(); return; }

      const S = data.synthese || {}, C = data.codes || {};
      if (G.ctl === 'stock_dbs') {
        h += '<div class="pl-tiles">'
          + tuile('À saisir dans DBS', S.anomalies || 0, 'commandes BACS non reportées', S.anomalies ? 'warn' : 'ok')
          + tuile('Depuis plus de 7 jours', S.plus_7j || 0, (S.plus_15j || 0) + ' depuis plus de 15 jours', S.plus_7j ? 'crit' : '')
          + tuile('Ancienneté moyenne', (S.age_moyen == null ? '—' : S.age_moyen + ' j'), 'depuis la transmission ou la validation', '')
          + tuile('Déjà notifiées', S.notifiees || 0, 'sur ' + (S.anomalies || 0) + ' à traiter', '')
          + tuile('Corrigées', S.corrigees || 0, (S.corrigees_30j || 0) + ' ces 30 derniers jours', 'ok')
          + '</div>';
      } else {
        const tx = S.controlees ? Math.round(100 * (S.conformes || 0) / S.controlees) : null;
        h += '<div class="pl-tiles">'
          + tuile('Commandes contrôlées', S.controlees || 0, 'créées depuis le ' + dateFr(data.fin_depuis || '2026-11-18') + ', présentes dans DBS', '')
          + tuile('Taux de conformité', tx == null ? '—' : tx + ' %', (S.conformes || 0) + ' commandes conformes', tx == null ? '' : tx >= 90 ? 'ok' : 'warn')
          + tuile('Écarts à corriger', S.anomalies || 0, (S.notifiees || 0) + ' déjà notifiés', S.anomalies ? 'warn' : 'ok')
          + tuile('Corrigés', S.corrigees || 0, (S.corrigees_30j || 0) + ' ces 30 derniers jours', 'ok')
          + '</div>'
          + '<div class="cg-codes">' + CODES_FIN.map(c => '<button type="button" class="cg-codebtn' + (G.code === c ? ' on' : '') + '" data-cg-codebtn="' + c + '"><b>' + (C[c] || 0) + '</b><span>' + e(LIB_CODE[c]) + '</span></button>').join('') + '</div>';
      }

      h += carte('Par site', 'Cliquez un site pour filtrer la liste, recliquez-le pour revenir à tout le groupe.', tableSites());

      const rows = triees(filtrees());
      const nSel = [...G.sel].length;
      const titre = G.ctl === 'stock_dbs' ? 'Commandes à saisir dans DBS' : 'Écarts de financement';
      const extra = '<div class="cg-selbar">' + (G.site != null ? '<span class="cg-chip">' + e(G.siteLabel || 'Site') + ' <button type="button" data-cg-sitex aria-label="Retirer le filtre">×</button></span>' : '')
        + '<span class="cg-nsel">' + (nSel ? nSel + ' sélectionnée' + (nSel > 1 ? 's' : '') : rows.length + ' ligne' + (rows.length > 1 ? 's' : '')) + '</span>'
        + (rows.length ? '<button type="button" class="cg-btn" data-cg-toutsel>' + (nSel && rows.every(l => G.sel.has(String(l.id))) ? 'Tout désélectionner' : 'Sélectionner les ' + rows.length) + '</button>' : '')
        + '<button type="button" class="cg-btn prim" data-cg-notifier' + (nSel ? '' : ' disabled') + '>✉ Notifier…</button></div>';
      h += carte(titre, (data.total_lignes > (data.lignes || []).length ? 'Les ' + data.limite + ' premières lignes sur ' + data.total_lignes + ' — resserrez la période. ' : '')
        + 'B : ouvrir la commande dans BACS · clic sur le client : sa fiche One Data.', tableLignes(rows), extra);

      h += '<p class="pl-note pied">Contrôle recalculé chaque jour vers 7 h 40 et 13 h 40, après la mise à jour DBS de la nuit'
        + (data.maj ? ' — dernier calcul le ' + new Date(data.maj).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '') + '. '
        + (G.ctl === 'financement' ? 'Périmètre : commandes BACS créées depuis le ' + e(dateFr(data.fin_depuis || '2026-11-18')) + ' — avant la synchronisation des financements dans BACS, la référence était DBS. ' : 'Périmètre : commandes BACS depuis le 1er janvier 2023 (DBS n\'est pas fiable avant). ') + 'Une commande « corrigée » est sortie du contrôle : véhicule réservé ou facturé dans DBS, saisie de financement rectifiée, ou commande abandonnée dans BACS. '
        + (G.ctl === 'financement' ? 'Sur la facture DBS, Easy et LOA sont tous deux saisis « LOA » : ils sont comparés ensemble à ce niveau. Kinto et Toyota France Financement comptent comme le même organisme. Écart de montant : plus de 100 € et plus de 1 %. Quand la commande BACS n\'a pas de financement renseigné, la simulation EPOS sert de référence.' : '')
        + '</p>';
      host.innerHTML = h;
      lier();
    }

    // ---- interactions ------------------------------------------------------
    function lier() {
      const on = (sel, ev, fn) => host.querySelectorAll(sel).forEach(x => x.addEventListener(ev, fn));
      on('[data-cg-ctl]', 'click', ev => { const v = ev.currentTarget.getAttribute('data-cg-ctl'); if (v !== G.ctl) { G.ctl = v; G.sel.clear(); G.code = ''; G.tri = { k: 'age_j', dir: -1 }; G.page = 200; charger(); } });
      ODP.lier(host, 'cg', periode, (a, z) => { G.du = a; G.au = z; compteurs.stock_dbs = compteurs.financement = null; charger(); });
      const bdp = host.querySelector('[data-cg-dp]');
      if (bdp && DPL) bdp.addEventListener('click', () => { const [d0] = periode(); DPL.ouvrir(bdp, d0, (a, z) => { G.du = a; G.au = z; compteurs.stock_dbs = compteurs.financement = null; charger(); }); });
      on('[data-cg-etat]', 'click', ev => { G.etat = ev.currentTarget.getAttribute('data-cg-etat'); G.sel.clear(); charger(); });
      on('[data-cg-univ]', 'click', ev => { G.univers = ev.currentTarget.getAttribute('data-cg-univ'); G.page = 200; rendre(); });
      on('[data-cg-age]', 'click', ev => { G.age = Number(ev.currentTarget.getAttribute('data-cg-age')); G.page = 200; rendre(); });
      on('[data-cg-code]', 'change', ev => { G.code = ev.currentTarget.value; G.page = 200; rendre(); });
      on('[data-cg-codebtn]', 'click', ev => { const c = ev.currentTarget.getAttribute('data-cg-codebtn'); G.code = G.code === c ? '' : c; G.page = 200; rendre(); });
      const q = host.querySelector('[data-cg-q]');
      if (q) {
        let tq = null;
        q.addEventListener('input', () => { clearTimeout(tq); tq = setTimeout(() => { G.q = q.value; G.page = 200; rendre(); const q2 = host.querySelector('[data-cg-q]'); if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); } }, 250); });
      }
      on('tr[data-cg-site]', 'click', ev => {
        const id = ev.currentTarget.getAttribute('data-cg-site');
        if (G.site != null && String(G.site) === id && !G.vend) { G.site = null; G.siteLabel = ''; }
        else { G.site = id; G.siteLabel = ev.currentTarget.getAttribute('data-cg-sitelib'); }
        G.vend = '';
        G.page = 200; rendre();
      });
      on('[data-cg-sitex]', 'click', () => { G.site = null; G.siteLabel = ''; G.vend = ''; rendre(); });
      on('[data-cg-vendx]', 'click', () => { G.vend = ''; rendre(); });
      on('[data-cg-dep]', 'click', ev => { ev.stopPropagation(); const k = ev.currentTarget.getAttribute('data-cg-dep'); const ouvert = ev.currentTarget.getAttribute('aria-expanded') === 'true'; G.dep[k] = !ouvert; rendre(); });
      on('tr[data-cg-vend]', 'click', ev => {
        const v = ev.currentTarget.getAttribute('data-cg-vend'), st = ev.currentTarget.getAttribute('data-cg-vsite');
        if (G.vend === v && String(G.site) === st) { G.vend = ''; }
        else { G.vend = v; G.site = st; G.siteLabel = ev.currentTarget.getAttribute('data-cg-vsitelib'); }
        G.page = 200; rendre();
      });
      on('[data-cg-tri]', 'click', ev => { const k = ev.currentTarget.getAttribute('data-cg-tri'); G.tri = G.tri.k === k ? { k, dir: -G.tri.dir } : { k, dir: k === 'age_j' || k === 'ecarts' || k === 'notif' ? -1 : 1 }; rendre(); });
      on('[data-cg-ck]', 'change', ev => { const k = ev.currentTarget.getAttribute('data-cg-ck'); if (ev.currentTarget.checked) G.sel.add(k); else G.sel.delete(k); rendre(); });
      on('[data-cg-tous]', 'change', ev => { const vis = triees(filtrees()).slice(0, G.page); vis.forEach(l => { if (ev.currentTarget.checked) G.sel.add(String(l.id)); else G.sel.delete(String(l.id)); }); rendre(); });
      on('[data-cg-toutsel]', 'click', () => { const rows = filtrees(); const tous = rows.every(l => G.sel.has(String(l.id))); rows.forEach(l => { if (tous) G.sel.delete(String(l.id)); else G.sel.add(String(l.id)); }); rendre(); });
      on('[data-cg-plus]', 'click', () => { G.page += 200; rendre(); });
      on('[data-cg-fiche]', 'click', ev => { ev.stopPropagation(); ouvrirFicheClient(ev.currentTarget.getAttribute('data-cg-fiche')); });
      on('[data-cg-bacs]', 'click', ev => {
        ev.stopPropagation();
        const rid = ev.currentTarget.getAttribute('data-cg-bacs');
        try { ((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).open(BACS_BASE + 'order/' + rid, '_blank', 'noopener'); } catch (x) { window.open(BACS_BASE + 'order/' + rid, '_blank', 'noopener'); }
      });
      on('[data-cg-xls]', 'click', ev => exporter(ev.currentTarget));
      on('[data-cg-cat]', 'click', ev => {
        const c = ev.currentTarget.getAttribute('data-cg-cat');
        if (c === 'tout') G.cats = G.cats.length === CATS.length ? ['VoP'] : CATS.slice();
        else if (catSel(c)) { if (G.cats.length > 1) G.cats = G.cats.filter(x => x !== c); }
        else G.cats = CATS.filter(x => x === c || catSel(x));
        G.page = 200; rendre();
      });
      on('[data-cg-classer]', 'click', ev => { ev.stopPropagation(); classer(ev.currentTarget.getAttribute('data-cg-lib'), ev.currentTarget.getAttribute('data-cg-classer')); });
      on('select[data-cg-reclasse]', 'change', ev => { const v = ev.currentTarget.value; if (v) classer(ev.currentTarget.getAttribute('data-cg-reclasse'), v); });
      on('[data-cg-liste]', 'click', async () => {
        listeOuverte = !listeOuverte;
        if (listeOuverte && !listeClasses) { const r = await sb.rpc('cg_client_liste'); listeClasses = r.error ? [] : (r.data || []); }
        rendre();
      });
      on('[data-cg-notifier]', 'click', () => ouvrirNotifier());
      lierPrimes(on);
      lierVn(on);
      lierVoFact(on);
      on('[data-cg-recalc]', 'click', async ev => {
        // Le calcul (~15 s) tourne côté base : on pose une demande, traitée
        // par pg_cron dans la minute, puis on guette sa fin.
        const b = ev.currentTarget; b.disabled = true; b.textContent = '↻ Calcul demandé…';
        try {
          const r = await sb.rpc('cg_recalculer');
          if (r.error) throw r.error;
          const id = r.data && r.data.id;
          toast = 'Recalcul lancé : les chiffres se mettent à jour d\'ici une à deux minutes.'; rendre();
          let n = 0;
          const guetter = async () => {
            n++;
            const s = await sb.rpc('cg_etat_demande', { p_id: id });
            if (!s.error && s.data && s.data.traitee) {
              toast = 'Contrôle recalculé.'; compteurs.stock_dbs = compteurs.financement = null;
              setTimeout(() => { toast = ''; rendre(); }, 5000);
              charger(true); return;
            }
            if (n < 24) setTimeout(guetter, 10000);
            else { toast = ''; rendre(); }
          };
          if (id) setTimeout(guetter, 15000);
        } catch (x) { toast = 'Le recalcul n\'a pas pu être lancé : ' + e((x && x.message) || x); rendre(); setTimeout(() => { toast = ''; rendre(); }, 6000); }
      });
    }

    // ---- export Excel (edge function export-xslx, comme la vue Ventes) -----
    function lignesExport() {
      if (G.ctl === 'vop') return filtreesVop().map(l => ({
        'Date facture': l.df || '', 'N° facture': l.num || '', 'Document DBS': l.numero_document || '',
        'Réseau': propre(l.reseau || ''), 'Affaire': propre(l.affaire || ''), 'Site': propre(l.site || ''),
        'Département': l.dep || '', 'Vendeur': propre(l.vendeur || ''),
        'Client facturé': l.client || '', 'Utilisateur': l.utilisateur || '', 'Type de compte DBS': l.type_compte || '',
        'Catégorie': LIB_CAT[l.cat] || l.cat, 'Facture VD': l.vdvk ? 'oui' : '', 'Financement': l.fin || '',
        'Véhicule': l.desig || '', 'VIN': l.vin || '',
        'CA véhicule HT': l.ca_veh != null ? Number(l.ca_veh) : null, 'Montant HT facture': l.mht != null ? Number(l.mht) : null
      }));
      return triees(filtrees()).map(l => {
        const d = l.detail || {};
        const o = {
          'Réseau': propre(l.reseau || ''), 'Affaire': propre(l.affaire || ''), 'Site': propre(l.site || ''),
          'Commande BACS': d.label || '', 'N° commande constructeur': d.num_cde || '', 'Statut BACS': LIB_BACS[d.statut_bacs] || d.statut_bacs || '',
          'Date commande': l.jour_cde || '', 'Transmise / validée le': l.jour_ref || '',
          'Client': propre(l.client || ''), 'Véhicule': l.vehicule || '', 'VIN': l.vin || '', 'Univers': univ(l), 'Vendeur': propre(l.vendeur || '')
        };
        if (G.ctl === 'stock_dbs') {
          o['Statut DBS'] = LIB_DBS[d.statut_dbs] || d.statut_dbs || '';
          o['Site du stock DBS'] = propre(l.site_dbs || '');
          o['Entrée en stock DBS'] = d.entree_stock_dbs || '';
        } else {
          o['BACS produit'] = d.bacs_produit || (d.bacs_famille === 'COMPTANT' ? 'Comptant' : '');
          o['BACS organisme'] = d.bacs_organisme || '';
          o['BACS montant financé'] = d.bacs_montant != null ? Number(d.bacs_montant) : null;
          o['DBS source'] = d.source_dbs === 'facture' ? 'Facture ' + (d.facture_dbs || '') : 'Fiche stock';
          o['DBS produit'] = d.dbs_produit || (d.dbs_famille === 'COMPTANT' ? 'Comptant' : '');
          o['DBS organisme'] = d.dbs_organisme || '';
          o['DBS montant financé'] = d.dbs_montant != null ? Number(d.dbs_montant) : null;
          o['Écarts'] = (l.codes || []).map(c => LIB_CODE[c] || c).join(' ; ');
        }
        o['Ancienneté (jours)'] = Number(l.age_j || 0);
        o['État'] = l.conforme ? 'Corrigé' + (l.motif_resolution ? ' — ' + l.motif_resolution : '') : 'À traiter';
        o['Corrigé le'] = l.resolue_le ? String(l.resolue_le).slice(0, 10) : '';
        o['Dernière notification'] = l.notif_der ? String(l.notif_der).slice(0, 10) : '';
        o['Notifiés'] = l.notif_cibles || '';
        return o;
      });
    }
    async function exporter(btn) {
      const [d, f] = periode();
      const nom = (G.ctl === 'stock_dbs' ? 'controle_cdes_non_saisies_DBS_' : G.ctl === 'vop' ? 'facturation_VO_' + (G.cats.length === CATS.length ? 'toutes' : G.cats.join('_')) + '_' : 'controle_financements_DBS_') + (G.site != null ? String(G.siteLabel || G.site).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '_') + '_' : '') + d + '_' + f + '.xlsx';
      return envoyerXls(btn, lignesExport(), nom, G.ctl === 'stock_dbs' ? 'Non saisies DBS' : G.ctl === 'vop' ? 'Facturation VO' : 'Financements');
    }
    async function envoyerXls(btn, rows, nom, feuille) {
      if (!rows.length) { toast = 'Rien à exporter avec ces filtres.'; rendre(); setTimeout(() => { toast = ''; rendre(); }, 4000); return; }
      btn.disabled = true; const lib = btn.textContent; btn.textContent = '⇩ Export…';
      try {
        await telechargerXlsx(rows, nom, feuille || 'Export');
      } catch (x) {
        console.error('[perf] export contrôle', x);
        toast = 'L\'export Excel a échoué : ' + e((x && x.message) || x);
        rendre(); setTimeout(() => { toast = ''; rendre(); }, 6000); return;
      }
      btn.disabled = false; btn.textContent = lib;
    }

    // ---- notification ------------------------------------------------------
    function fermerNotifier() { const x = doc.getElementById('cg-modal'); if (x) x.remove(); }
    function ouvrirNotifier() {
      const ids = [...G.sel].map(Number).filter(n => !isNaN(n));
      if (!ids.length) return;
      fermerNotifier();
      const defaut = G.ctl === 'stock_dbs'
        ? 'Contrôle de gestion : ces commandes BACS sont transmises ou validées, mais le véhicule est toujours en stock disponible dans DBS. Merci de saisir la commande dans DBS.'
        : 'Contrôle de gestion : le financement saisi dans DBS ne correspond pas à la commande BACS. Merci de corriger la saisie.';
      const cibles = new Set(window.__OD_PERF_CG_CIBLES__ || ['vendeur', 'secretaire']);
      const w = doc.createElement('div'); w.id = 'cg-modal';
      w.innerHTML = '<div class="cg-voile"></div><div class="cg-dlg" role="dialog" aria-modal="true" aria-label="Notifier">'
        + '<header><h3>Notifier ' + ids.length + ' commande' + (ids.length > 1 ? 's' : '') + '</h3><button type="button" class="cg-x" aria-label="Fermer">&times;</button></header>'
        + '<div class="cg-dlg-c"><p class="cg-aide">Chaque destinataire reçoit une alerte dans ses notifications One Data, avec la liste de SES commandes concernées.</p>'
        + '<div class="cg-cibles">'
        + [['vendeur', 'Le vendeur de la commande'], ['chef', 'Le chef des ventes du site'], ['secretaire', 'Les secrétaires commerciales du site']]
          .map(c => '<label><input type="checkbox" data-cg-cible="' + c[0] + '"' + (cibles.has(c[0]) ? ' checked' : '') + '> ' + c[1] + '</label>').join('')
        + '</div><label class="cg-lbl">Message</label><textarea data-cg-msg rows="4">' + e(defaut) + '</textarea>'
        + '<div class="cg-dest"><span class="cg-lbl">Destinataires</span><div data-cg-dest>Calcul…</div></div></div>'
        + '<footer><span data-cg-etatnotif></span><button type="button" class="cg-btn" data-cg-annuler>Annuler</button><button type="button" class="cg-btn prim" data-cg-envoyer>Envoyer</button></footer></div>';
      doc.body.appendChild(w);
      const lesCibles = () => [...w.querySelectorAll('[data-cg-cible]')].filter(x => x.checked).map(x => x.getAttribute('data-cg-cible'));
      let tok = 0;
      async function apercu() {
        const t = ++tok, cs = lesCibles(), box = w.querySelector('[data-cg-dest]');
        window.__OD_PERF_CG_CIBLES__ = cs;
        if (!cs.length) { box.innerHTML = '<span class="pl-na">Choisissez au moins un type de destinataire.</span>'; return; }
        box.textContent = 'Calcul…';
        const r = await sb.rpc('cg_destinataires', { p_controle: G.ctl, p_ids: ids, p_cibles: cs });
        if (t !== tok) return;
        if (r.error) { box.textContent = 'Erreur : ' + r.error.message; return; }
        const L = r.data || [];
        const lib = { vendeur: 'vendeur', chef: 'chef des ventes', secretaire: 'secrétaire' };
        box.innerHTML = L.length ? '<ul>' + L.map(x => '<li><b>' + e(propre(x.nom)) + '</b> <small>' + (x.roles || []).map(r0 => lib[r0] || r0).join(', ') + ' · ' + x.lignes + ' commande' + (x.lignes > 1 ? 's' : '') + '</small></li>').join('') + '</ul>'
          : '<span class="pl-na">Aucun utilisateur One Data actif pour ces commandes.</span>';
      }
      w.querySelectorAll('[data-cg-cible]').forEach(x => x.addEventListener('change', apercu));
      w.querySelector('.cg-voile').addEventListener('click', fermerNotifier);
      w.querySelector('.cg-x').addEventListener('click', fermerNotifier);
      w.querySelector('[data-cg-annuler]').addEventListener('click', fermerNotifier);
      w.querySelector('[data-cg-envoyer]').addEventListener('click', async ev => {
        const b = ev.currentTarget, et = w.querySelector('[data-cg-etatnotif]');
        const cs = lesCibles(); if (!cs.length) { et.textContent = 'Choisissez au moins un destinataire.'; return; }
        b.disabled = true; et.textContent = 'Envoi…';
        try {
          const msg = w.querySelector('[data-cg-msg]').value;
          const r = await sb.rpc('cg_notifier', { p_controle: G.ctl, p_ids: ids, p_cibles: cs, p_message: msg === defaut ? null : msg });
          if (r.error) throw r.error;
          if (!r.data || !r.data.ok) { et.textContent = (r.data && r.data.motif) || 'Aucune notification envoyée.'; b.disabled = false; return; }
          fermerNotifier();
          G.sel.clear();
          toast = 'Notification envoyée à ' + r.data.destinataires + ' personne' + (r.data.destinataires > 1 ? 's' : '') + '.';
          setTimeout(() => { toast = ''; rendre(); }, 6000);
          charger(true);
        } catch (x) { et.textContent = 'Échec : ' + ((x && x.message) || x); b.disabled = false; }
      });
      apercu();
    }

    function injecterCssControle() {
      if (doc.getElementById('cg-css')) return;
      const st = doc.createElement('style'); st.id = 'cg-css';
      st.textContent = `
.cg-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:0 0 12px}
.cg-ctl button{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid #e3e9f3;background:#fff;border-radius:12px;padding:12px 16px;font:inherit;cursor:pointer;text-align:left}
.cg-ctl button b{font-size:13.5px;font-weight:800;color:#5a6b86}
.cg-ctl button span{font-size:20px;font-weight:800;color:#2a5ea9;font-variant-numeric:tabular-nums}
.cg-ctl button.on{border-color:#2a5ea9;box-shadow:inset 3px 0 0 #2a5ea9;background:#f5f8fc}
.cg-ctl button.on b{color:#1F4A85}
@media (max-width:700px){.cg-ctl{grid-template-columns:minmax(0,1fr)}}
.cg-q{border:1px solid #acc5e4;border-radius:8px;padding:6px 10px;font:inherit;font-size:12px;color:#1F4A85;min-width:220px;flex:1 1 220px;background:#fff}
.cg-q:focus{outline:2px solid #acc5e4;outline-offset:0}
.cg-outils{display:flex;gap:6px;margin-left:auto}
.cg-btn{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:8px;padding:6px 12px;font:inherit;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap}
.cg-btn:hover{background:#eef4fc}
.cg-btn.mini{padding:3px 8px;font-size:11px}
.pl-sel.cg-mini{padding:3px 6px;font-size:11px}
.cg-btn:disabled{opacity:.5;cursor:default}
.cg-btn.prim{background:#2a5ea9;border-color:#2a5ea9;color:#fff}
.cg-btn.prim:hover{background:#1F4A85}
.cg-btn.prim:disabled{background:#acc5e4;border-color:#acc5e4}
.cg-regle{margin-bottom:12px}
.cg-toast{background:#e4f4f0;color:#00997f;border-radius:8px;padding:9px 14px;margin:0 0 12px;font-weight:700;font-size:12.5px}
.cg-codes{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:-4px 0 14px}
.cg-codebtn{border:1px solid #e3e9f3;background:#fff;border-radius:8px;padding:8px 12px;text-align:left;cursor:pointer;font:inherit;display:grid;gap:1px}
.cg-codebtn b{font-size:18px;color:#2a5ea9;font-variant-numeric:tabular-nums}
.cg-codebtn span{font-size:11.5px;color:#5a6b86;font-weight:700}
.cg-codebtn:hover{border-color:#acc5e4}
.cg-codebtn.on{border-color:#2a5ea9;background:#eef4fc}
.cg-hd{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:8px}
.cg-selbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.cg-nsel{font-size:12px;font-weight:700;color:#5a6b86}
.cg-chip{background:#2a5ea9;color:#fff;border-radius:999px;padding:3px 6px 3px 12px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:4px}
.cg-chip button{border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:999px;width:18px;height:18px;line-height:16px;cursor:pointer;font-size:13px;padding:0}
.cg-sites tbody tr.cg-row{cursor:pointer}
.cg-sites tbody tr.cg-row:hover td{background:#f5f8fc}
.cg-sites tbody tr.on td{background:#e6effa !important}
.cg-noeud{display:flex;align-items:center;gap:6px}
.cg-vn-mois{min-width:120px;text-align:center;color:#1F4A85;text-transform:capitalize}
.cg-ctl2{grid-template-columns:repeat(2,minmax(220px,1fr))}
.cg-ctl3{grid-template-columns:repeat(3,minmax(200px,1fr))}
.cg-vf th.cg-vf-g{text-align:center;color:#1F4A85;border-bottom:2px solid #acc5e4}
.cg-vf td,.cg-vf th{white-space:nowrap}
.cg-vf td.cg-raf{color:#1F4A85}.cg-vf td.cg-raf small{color:#7a8aa3;font-weight:700}
.cg-vf td.cg-raf.p120 b{color:#0a7a62}
.cg-raf-ok{display:inline-block;background:#e3f5f0;color:#0a3d33;border-radius:999px;padding:1px 7px;font-size:10.5px;font-weight:800}
.cg-chev{flex:0 0 22px;width:22px;height:22px;border:1px solid #acc5e4;border-radius:6px;background:#fff;color:#1F4A85;font-size:11px;line-height:1;cursor:pointer;padding:0}
.cg-chev:hover{background:#e3e9f3}
.cg-chev.vide{border:0;background:transparent;cursor:default}
.cg-pert tr.p0 td{background:#eef4fc;font-weight:700;color:#1F4A85}
.cg-pert tr.p2 td:first-child b,.cg-pert tr.p3 td:first-child b,.cg-pert tr.p4 td:first-child b{font-weight:600}
.cg-pert td small,.pr-per td small{color:#5b6f8c;font-weight:400}
.pr-per tr.pr-sous td{background:#fbfcfe;font-size:12.5px}
.pr-per tr.pr-sous.p2 td{background:#fff;color:#2a3f5f}
.pr-per tr.pr-nr td{color:#5b6f8c;font-style:italic}
.cg-rouge{color:#c0524f}
.cg-vert{color:#00997f}
.cg-obj{display:flex;align-items:center;gap:10px;min-width:220px}
.cg-ann{display:inline-flex;align-items:center;gap:6px;font-variant-numeric:tabular-nums}
.cg-ann svg{width:20px;height:20px;flex:0 0 20px}
.cg-ann .fd{fill:none;stroke:#eef4fc;stroke-width:3.5}
.cg-ann .av{fill:none;stroke:#2a5ea9;stroke-width:3.5;stroke-linecap:round}
.cg-ann.ok .av{stroke:#00997f}.cg-ann.ret .av{stroke:#d2941f}
.cg-ann span{font-weight:800;color:#1F4A85;white-space:nowrap}
.cg-ann span i{font-style:normal;font-weight:600;color:#8b99b0}
.cg-vf td,.cg-vf th{padding-left:6px;padding-right:6px}
.cg-vf td.l:not(:first-child),.cg-vf th.l:not(:first-child){min-width:0}
.cg-vf .pl-pill{margin-left:2px}
.cg-obj .cg-bar{flex:1;position:relative;height:8px;border-radius:5px;background:#eef4fc;min-width:110px}
.cg-obj .cg-bar .f{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:#2a5ea9}
.cg-obj .cg-bar .f.ok{background:#00997f}
.cg-obj .cg-bar .ryt{position:absolute;top:-3px;bottom:-3px;width:2px;border-radius:2px;background:#d2941f}
.cg-obj span{font-weight:800;color:#1F4A85;white-space:nowrap;font-variant-numeric:tabular-nums}
.cg-obj span i{font-style:normal;font-weight:600;color:#8b99b0}
.cg-obj.grand{margin:12px 0 6px}
.cg-obj.grand .cg-bar{height:14px;border-radius:7px}
.cg-obj.grand .cg-bar .f{border-radius:7px}
.cg-obj.grand .cg-bar .ryt{top:-5px;bottom:-5px;width:3px}
.cg-obj.grand span{font-size:14px}
.cg-hero{margin-bottom:14px}
.cg-hero-t{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px}
.cg-hero-n{display:flex;align-items:baseline;gap:8px;margin-top:4px}
.cg-hero-n b{font-size:30px;font-weight:800;color:#1F4A85;font-variant-numeric:tabular-nums}
.cg-hero-n span{font-size:16px;font-weight:700;color:#8b99b0}
.cg-hero-n em{font-style:normal;margin-left:6px}
.cg-hero-leg{display:flex;flex-wrap:wrap;gap:16px;font-size:12.5px;color:#5a6b86;font-weight:600}
.cg-hero-leg b{color:#1F4A85}
.cg-tw{max-height:70vh;overflow:auto}
.cg-t{min-width:1080px}
.cg-t thead th{position:sticky;top:0;z-index:1;cursor:pointer;user-select:none;white-space:nowrap}
.cg-t thead th.on{color:#2a5ea9}
.cg-t thead th.cg-ck{cursor:default}
.cg-t th.l,.cg-t td.l{text-align:left}
.cg-t td{vertical-align:top;font-size:12.5px}
.cg-t td.l{min-width:0;font-weight:600;color:#1c2b45}
.cg-t td b{color:#1F4A85;font-weight:800}
.cg-t td small{display:block;color:#8b99b0;font-weight:600;font-size:11px;margin-top:1px}
.cg-t td small.cg-vin{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:10.5px;color:#7a98c5}
.cg-t td small.cg-src{color:#7a98c5;font-style:italic}
.cg-t tr.sel td{background:#eef4fc}
.cg-t tr.ok td{opacity:.75}
.cg-ck{width:30px;text-align:center !important}
.cg-ck input{width:15px;height:15px;accent-color:#2a5ea9;cursor:pointer}
.cg-lien{border:0;background:none;padding:0;font:inherit;font-weight:800;color:#2a5ea9;cursor:pointer;text-align:left}
.cg-lien:hover{text-decoration:underline}
.cg-st{display:inline-block;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;background:#eef4fc;color:#2a5ea9;white-space:nowrap}
.cg-st.dbs{background:#fdf3de;color:#d2941f}
.cg-code{display:inline-block;border-radius:999px;padding:2px 8px;margin:0 4px 3px 0;font-size:10.5px;font-weight:800;background:#fdf3de;color:#d2941f;white-space:nowrap}
.cg-code.fort{background:#fbeceb;color:#c0524f}
.cg-ok{display:inline-block;border-radius:999px;padding:2px 8px;font-size:10.5px;font-weight:800;background:#e4f4f0;color:#00997f}
.cg-cpt{color:#5a6b86;font-weight:700}
.cg-fin{min-width:150px}
.cg-notif{font-size:11.5px;font-weight:700;color:#2a5ea9;white-space:nowrap}
.cg-notif small{display:inline !important}
.cg-act{white-space:nowrap}
.cg-b{width:26px;height:26px;border-radius:7px;border:1px solid #acc5e4;background:#fff;color:#2a5ea9;font-weight:800;font-size:12px;cursor:pointer}
.cg-b:hover{background:#eef4fc}
.cg-plus{display:flex;align-items:center;gap:12px;justify-content:center;margin-top:12px;font-size:12px;color:#8b99b0;font-weight:700}
.cg-plus button{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:8px;padding:6px 14px;font:inherit;font-weight:800;cursor:pointer}
#cg-modal{position:fixed;inset:0;z-index:10060;font-family:inherit}
#cg-modal .cg-voile{position:absolute;inset:0;background:rgba(28,43,69,.32)}
#cg-modal .cg-dlg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:90vh;background:#fff;border-radius:14px;box-shadow:0 12px 40px rgba(28,43,69,.22);display:flex;flex-direction:column;color:#1c2b45;font-size:13px}
#cg-modal header{display:flex;align-items:center;justify-content:space-between;padding:16px 20px 10px;border-bottom:1px solid #e3e9f3}
#cg-modal h3{margin:0;font-size:15px;font-weight:800;color:#1F4A85}
#cg-modal .cg-x{border:0;background:none;font-size:24px;line-height:1;color:#7a98c5;cursor:pointer}
#cg-modal .cg-dlg-c{padding:14px 20px;overflow-y:auto;display:grid;gap:10px}
#cg-modal .cg-aide{margin:0;color:#5a6b86;font-size:12px;font-weight:600}
#cg-modal .cg-cibles{display:grid;gap:6px}
#cg-modal .cg-cibles label{display:flex;align-items:center;gap:8px;font-weight:700;color:#1F4A85;cursor:pointer}
#cg-modal .cg-cibles input{accent-color:#2a5ea9;width:15px;height:15px}
#cg-modal .cg-lbl{font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#8b99b0}
#cg-modal textarea{width:100%;border:1px solid #acc5e4;border-radius:8px;padding:8px 10px;font:inherit;font-size:12.5px;color:#1c2b45;resize:vertical}
#cg-modal .cg-dest ul{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:4px;max-height:180px;overflow:auto}
#cg-modal .cg-dest li{background:#f5f8fc;border-radius:7px;padding:6px 10px}
#cg-modal .cg-dest li small{color:#7a98c5;font-weight:700}
#cg-modal footer{display:flex;align-items:center;gap:8px;justify-content:flex-end;padding:12px 20px 16px;border-top:1px solid #e3e9f3}
#cg-modal footer span{margin-right:auto;font-size:12px;color:#c0524f;font-weight:700}
.pr-t td{font-variant-numeric:tabular-nums;white-space:nowrap}
.pr-t td .pl-pill{min-width:0;margin-left:6px;padding:2px 7px;font-size:11px}
.pr-t th.l,.pr-t td.l{text-align:left}
.pr-t tr.pr-trim td{background:#f5f8fc;font-weight:800;color:#1F4A85}
.pr-t tr.pr-co2 td{background:#eef4fc}
.pr-t tr.pr-tot td{background:#eef4fc;font-weight:800;color:#1F4A85;border-top:2px solid #acc5e4}
.pr-t tr.pr-l{cursor:pointer}
.pr-lx td i,.pr-lx-m td i{font-style:italic;font-weight:400;color:#8b99b0}
.pr-lx-m b.pr-lx-d{color:#d2941f}
.pr-t tr.pr-l:hover td{background:#eef4fc}
.pr-t td.pr-ko{box-shadow:inset 0 -3px 0 #d2941f}
.pr-t tr.pr-det td{background:#fbfcfe;padding:10px 14px}
.pr-kv{display:flex;flex-wrap:wrap;gap:6px 18px}
.pr-kv span{display:grid;gap:1px;min-width:120px;text-align:left}
.pr-kv i{font-style:normal;font-size:10.5px;font-weight:700;color:#8b99b0}
.pr-kv b{font-size:12.5px;color:#1F4A85;font-variant-numeric:tabular-nums}
.pr-ong{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.pr-ong button{border:1px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:999px;padding:6px 14px;font:inherit;font-size:12px;font-weight:800;cursor:pointer}
.pr-ong button.on{background:#2a5ea9;border-color:#2a5ea9;color:#fff}
.pr-bar{margin-bottom:10px}
.pr-chk{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#5a6b86;cursor:pointer}
.pr-chk input{accent-color:#2a5ea9;width:15px;height:15px}
.pr-dt td{white-space:nowrap}
.pr-dt tr.pr-inel td{background:#fbeceb}
.pr-ko-l{background:#fdf3de;border-radius:10px;padding:10px 14px;margin-top:8px;font-size:12px;color:#5a6b86}
.pr-ko-l b{color:#d2941f}
.pr-ko-l ul{margin:6px 0 0;padding-left:18px;display:grid;gap:3px}
.pr-ko-l small{color:#8b99b0}
.pr-somm{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 12px;padding:6px;background:#fff;border:1px solid #e3e9f3;border-radius:12px}
.pr-somm>button{display:inline-flex;align-items:center;gap:7px;border:0;background:transparent;color:#5a6b86;border-radius:8px;padding:6px 11px;font:inherit;font-size:12px;font-weight:800;cursor:pointer}
.pr-somm>button::before{content:"";width:8px;height:8px;border-radius:50%;background:#d6e2f2;box-shadow:inset 0 0 0 1px #acc5e4;transition:all .2s}
.pr-somm>button:hover{background:#f5f8fc;color:#2a5ea9}
.pr-somm>button.on{background:#eef4fc;color:#1F4A85}
.pr-somm>button.on::before{background:#2a5ea9;box-shadow:0 0 0 3px rgba(42,94,169,.18)}
.pr-somm-a{margin-left:auto;display:flex;gap:4px}
.pr-somm-a button{border:0;background:none;color:#7a98c5;font:inherit;font-size:11.5px;font-weight:700;cursor:pointer;padding:6px 8px;border-radius:7px}
.pr-somm-a button:hover{background:#f5f8fc;color:#2a5ea9}
.pr-vol{background:#fff;border:1px solid #e3e9f3;border-radius:14px;margin:0 0 10px;overflow:hidden;transition:box-shadow .2s;scroll-margin-top:56px}
.pr-vol.ouvert{box-shadow:inset 4px 0 0 #2a5ea9}
.pr-fixe>.pr-vol-h{cursor:default}
.pr-fixe>.pr-vol-h:hover{background:transparent}
.pr-fixe .pr-vol-r .pl-seg{margin:0}
td.pr-clic{cursor:pointer}
td.pr-clic:hover{background:#eef4fc;box-shadow:inset 0 -2px 0 #2a5ea9}
.pr-per tr.pr-stot td{background:#f5f8fc;border-top:1px solid #d6e2f2;color:#1F4A85;font-weight:700;cursor:pointer}
.pr-per tr.pr-stot:hover td{background:#eef4fc}
.pr-sous-t{margin:14px 0 6px;font-size:13px;font-weight:800;color:#1F4A85}
.pr-per-sel{min-width:260px}
.pr-vol-h{display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;user-select:none;outline:none}
.pr-vol-h:hover,.pr-vol-h:focus-visible{background:#f5f8fc}
.pr-vol-h h3{margin:0;font-size:14px;font-weight:800;color:#1F4A85;white-space:nowrap}
.pr-vol-chev{width:18px;color:#7a98c5;font-size:13px;text-align:center}
.pr-vol-r{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-left:auto;justify-content:flex-end}
.pr-vol-c{padding:0 16px 16px 20px;animation:prOuvre .18s ease-out}
@keyframes prOuvre{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.pr-vol.ouvert .pr-vol-r .pr-spark{display:none}
.pr-spark{display:inline-flex;align-items:flex-end;gap:2px;height:20px;padding:0 4px}
.pr-spark i{display:block;width:5px;border-radius:2px 2px 0 0;background:#acc5e4}
.pr-spark i:last-child{background:#2a5ea9}
.pr-spark i.neg{background:#c0524f}
.pr-chip{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:700;background:#f5f8fc;color:#5a6b86;white-space:nowrap}
.pr-chip.warn{background:#fdf3de;color:#d2941f}
.pr-chip.ok{background:#e4f4f0;color:#00997f}
.pr-chip.mini{padding:1px 7px;font-size:10.5px;margin:0 3px 3px 0}
.pr-aide{margin:2px 0 10px;font-size:12px;color:#7a98c5;font-weight:600;line-height:1.45}
.pr-jauge{display:flex;align-items:center;gap:10px;min-width:220px}
.pr-jauge span{white-space:nowrap;font-size:12px;color:#1F4A85}
.pr-jauge span i{font-style:normal;color:#8b99b0;font-weight:600;margin-left:4px}
.pr-jauge-b{flex:1;min-width:90px;height:8px;border-radius:5px;background:#eef4fc;position:relative;overflow:hidden}
.pr-jauge-b .f{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:#2a5ea9}
.pr-jauge-b .f.ok{background:#00997f}.pr-jauge-b .f.warn{background:#d2941f}.pr-jauge-b .f.crit{background:#c0524f}
.pr-motifs{display:grid;gap:8px;margin:0 0 14px}
.pr-motif{display:grid;grid-template-columns:minmax(180px,300px) 1fr auto;align-items:center;gap:12px;font-size:12.5px}
.pr-motif .lib{font-weight:700;color:#1c2b45}
.pr-motif .val{white-space:nowrap;color:#5a6b86}
.pr-motif .val b{color:#c0524f}
.pr-jseg{margin:0 0 10px}
.pr-bar-copie{display:flex;align-items:center;gap:12px;background:#fdf3de;color:#5a6b86;border-radius:10px;padding:10px 14px;margin:0 0 12px;font-weight:700;font-size:12.5px}
.pr-bars{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.pr-bareme{border:1px solid #e3e9f3;border-radius:12px;padding:10px 12px;background:#fbfcfe}
.pr-bareme.modif{border-color:#d2941f;box-shadow:0 0 0 2px #fdf3de}
.pr-bareme header{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 6px}
.pr-bareme header b{font-size:12.5px;color:#1F4A85;margin-right:auto}
.pr-bareme table{width:100%;border-collapse:collapse;font-size:12px}
.pr-bareme th{font-size:10px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#8b99b0;text-align:left;padding:4px 2px}
.pr-bareme td{padding:3px 2px;color:#5a6b86;white-space:nowrap}
.pr-bareme input{width:68px;border:1px solid #acc5e4;border-radius:6px;padding:4px 6px;font:inherit;font-size:12px;color:#1F4A85;background:#fff;text-align:right}
.pr-bareme input:focus{outline:2px solid #acc5e4}
.pr-bareme footer{display:flex;gap:6px;justify-content:flex-end;margin-top:6px}
.pr-x{border:0;background:none;color:#c0524f;font-size:16px;line-height:1;cursor:pointer;padding:0 4px}
@media (max-width:700px){.pr-vol-r{display:none}.pr-motif{grid-template-columns:1fr}}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }
    return { charger, rendre };
  }

  if (__estTC) {
    const ctlLeads = montageLeads(__leadsHote);
    const ctlProcess = montageProcess(__processHote, ctlLeads.DPL);
    const ctlControle = montageControle(__controleHote, ctlLeads.DPL);
    const ctlFact = montageControle(__factHote, ctlLeads.DPL, 'facturation');
    let leadsCharge = false, processCharge = false, controleCharge = false, factCharge = false;
    // v51 : Facturation pour l'encadrement (le SQL refuse les autres rôles).
    const factAutorise = () => [1, 2, 3, 5, 6, 7, 8, 9].includes(monRole());
    const controleAutorise = () => [1, 8].includes(monRole());

    // ========================================================================
    //  v59 (09/12/2026) — PAGE « MANAGEMENT › REPORTING »
    //  Performances ne garde que Commandes et Leads. Facturation (VN, VO,
    //  labels VO), Process et Contrôle de gestion deviennent des RAPPORTS d'un
    //  catalogue : tuiles par univers (VN vert, VO orange, PRO, Process,
    //  Contrôle de gestion), favoris, recherche. Le catalogue et les droits
    //  viennent de la base (reporting_catalogue) : un nouveau rapport = une
    //  ligne de reporting_rapport + son écran ici, sans retoucher la page.
    //  Un rapport s'ouvre dans un CADRE COMMUN : retour au catalogue, titre,
    //  favori, PDF (l'écran du rapport) et Excel (les données détaillées : les
    //  exports du rapport, regroupés dans un menu quand il y en a plusieurs).
    //  Les écrans existants sont réutilisés tels quels, sans leurs onglets.
    // ========================================================================
    const UNIV = {
      VN: { lib: 'VN', titre: 'VN', sous: 'Véhicules neufs', fond: '#53bda7', encre: '#0a3d33' },
      VO: { lib: 'VO', titre: 'VO', sous: 'Véhicules d’occasion', fond: '#fac055', encre: '#6b4500' },
      PRO: { lib: 'PRO', titre: 'PRO', sous: 'Entreprises et flottes', fond: '#acc5e4', encre: '#1F4A85' },
      PROCESS: { lib: 'PRC', titre: 'PROCESS', sous: 'Respect des règles de vente', fond: '#2a5ea9', encre: '#ffffff' },
      CDG: { lib: 'CDG', titre: 'CONTRÔLE DE GESTION', sous: 'Finance et conformité', fond: '#1F4A85', encre: '#ffffff' }
    };
    const ORDRE_UNIV = ['VN', 'VO', 'PRO', 'PROCESS', 'CDG'];
    // Rapport → écran existant (hôte) et rubrique.
    const ECRANS = {
      vn: { h: 'fact', ctl: 'vn' }, vo_fact: { h: 'fact', ctl: 'vo_fact' }, labels: { h: 'fact', ctl: 'labels' },
      primes: { h: 'cg', ctl: 'primes' }, controles: { h: 'cg', ctl: 'stock_dbs' },
      process: { h: 'process' }, stock_cstr: { h: 'stock' }, vo_photos: { h: 'photos' },
      class_vo: { h: 'class_vo' }, class_vn: { h: 'class_vn' }, marges: { h: 'marges' }
    };
    const SEL_XLS = '[data-mg-xls],[data-mg-xls-s],[data-mg-xls-t],[data-cl-xls],[data-ph-xls],[data-st-xls],[data-cg-xls],[data-vn-xls],[data-vf-xls],[data-vf-cmd],[data-pr-xls],[data-pr-xlsper],[data-pr-xlsdet],[data-pp-xls]';
    const R = window.__OD_REP__ = window.__OD_REP__ || { cle: null, q: '' };
    let catalogue = null, catErreur = null, catJeton = 0;
    const eR = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const ICO = {
      etoile: (on) => '<svg width="20" height="20" viewBox="0 0 24 24" fill="' + (on ? '#fac055' : 'none') + '" stroke="' + (on ? '#6b4500' : '#7a9cc4') + '" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
      chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
      retour: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
      loupe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a6a8a" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
      pdf: '<span class="rp-doc"><svg width="22" height="26" viewBox="0 0 26 30" fill="none" stroke="#c0524f" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M4 2h12l6 6v20H4z"/><path d="M16 2v6h6"/></svg><i style="background:#c0524f">PDF</i></span>',
      xls: '<span class="rp-doc"><svg width="22" height="26" viewBox="0 0 26 30" fill="none" stroke="#085041" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M4 2h12l6 6v20H4z"/><path d="M16 2v6h6"/><path d="M8 13h10M8 17h10M8 21h10M13 13v8" stroke-linecap="round"/></svg><i style="background:#085041">XLS</i></span>',
      bas: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4a6a8a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
    };
    const __repHote = doc.createElement('div'); __repHote.className = 'rp-root';
    __repHote.style.display = 'none';
    __bascule.parentNode.appendChild(__repHote);
    const __repCat = doc.createElement('div'); __repCat.className = 'rp-cat';
    const __repRap = doc.createElement('div'); __repRap.className = 'rp-rap'; __repRap.style.display = 'none';
    const __repHd = doc.createElement('div'); __repHd.className = 'rp-hd';
    const __repCorps = doc.createElement('div'); __repCorps.className = 'rp-corps';
    __repRap.appendChild(__repHd); __repRap.appendChild(__repCorps);
    __repHote.appendChild(__repCat); __repHote.appendChild(__repRap);
    // Les écrans existants vivent désormais dans le cadre du rapport.
    [__factHote, __controleHote, __processHote].forEach(h => { h.style.display = 'none'; __repCorps.appendChild(h); });
    // v76 : écran du rapport « Stock et portefeuille Toyota-Lexus ».
    const __stockHote = doc.createElement('div'); __stockHote.style.display = 'none'; __repCorps.appendChild(__stockHote);
    const ctlStock = montageStock(__stockHote); let stockCharge = false;
    // v80 : écran du rapport « Photos VO ».
    const __photosHote = doc.createElement('div'); __photosHote.style.display = 'none'; __repCorps.appendChild(__photosHote);
    const ctlPhotos = montagePhotos(__photosHote); let photosCharge = false;
    // v85 : écran du rapport « Marges et portage ».
    const __margesHote = doc.createElement('div'); __margesHote.style.display = 'none'; __repCorps.appendChild(__margesHote);
    const ctlMarges = montageMarges(__margesHote); let margesCharge = false;
    // v84 : écrans des deux classements de vendeurs.
    const CLASS = {};
    ['VO', 'VN'].forEach(u => {
      const h = doc.createElement('div'); h.className = 'pl-root'; h.style.display = 'none'; __repCorps.appendChild(h);
      CLASS['class_' + u.toLowerCase()] = { hote: h, ctl: montageClassement(h, u, ctlLeads.DPL), charge: false };
    });
    injecterCssReporting();

    function hashRep(cle) {
      try {
        const W = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
        W.history.replaceState(W.history.state, '', W.location.pathname + W.location.search + '#reporting' + (cle ? '-' + cle : ''));
      } catch (x) { }
    }
    async function chargerCatalogue() {
      const t = ++catJeton;
      try {
        const r = await sb.rpc('reporting_catalogue');
        if (t !== catJeton) return;
        if (r.error) throw r.error;
        catalogue = (Array.isArray(r.data) ? r.data : []).filter(x => x.cle !== 'vop');  // v82 : fusionné dans vo_fact
        catErreur = null;
      } catch (x) { if (t !== catJeton) return; catalogue = catalogue || []; catErreur = (x && x.message) || String(x); }
      // Un rapport demandé par l'adresse mais hors du profil : retour au catalogue.
      if (R.cle && !catErreur && !rapport(R.cle)) { fermerRapport(); return; }
      if (R.cle) rendreEntete(); else rendreCatalogue();
    }
    const rapport = cle => (catalogue || []).find(r => r.cle === cle);
    async function basculerFavori(cle) {
      const r0 = rapport(cle); if (!r0) return;
      r0.favori = !r0.favori; if (R.cle) rendreEntete(); else rendreCatalogue();
      try { const r = await sb.rpc('reporting_favori_basculer', { p_cle: cle }); if (r.error) throw r.error; r0.favori = r.data === true; }
      catch (x) { r0.favori = !r0.favori; }
      if (R.cle) rendreEntete(); else rendreCatalogue();
    }

    function puce(u, grand) {
      const U = UNIV[u] || UNIV.CDG;
      return '<span class="rp-puce' + (grand ? ' g' : '') + '" style="background:' + U.fond + ';color:' + U.encre + '">' + U.lib + '</span>';
    }
    function rendreCatalogue() {
      if (!__repCat.isConnected && !__repHote.isConnected) return;
      const q = String(R.q || '').trim().toLowerCase();
      let h = '<div class="rp-tete"><div><div class="rp-sur">Management</div><h1>Reporting</h1>'
        + '<p>Les tableaux de pilotage du groupe, rangés par univers. Le périmètre est celui de la barre du haut ; la période se choisit dans chaque rapport.</p></div>'
        + '<label class="rp-cherche">' + ICO.loupe + '<span class="rp-sr">Chercher un rapport</span><input type="search" data-rp-q placeholder="Chercher un rapport" value="' + eR(R.q) + '"></label></div>';
      if (catalogue == null) { __repCat.innerHTML = h + '<div class="rp-vide">Chargement des rapports…</div>'; lierCatalogue(); return; }
      if (catErreur && !catalogue.length) { __repCat.innerHTML = h + '<div class="rp-vide">Les rapports n’ont pas pu être chargés : ' + eR(catErreur) + '</div>'; lierCatalogue(); return; }
      if (!catalogue.length) { __repCat.innerHTML = h + '<div class="rp-vide">Aucun rapport n’est ouvert à votre profil. Contact : support@one-data.fr</div>'; lierCatalogue(); return; }
      const vis = catalogue.filter(r => !q || (r.titre + ' ' + (r.description || '') + ' ' + (UNIV[r.univers] || {}).sous).toLowerCase().indexOf(q) >= 0);
      const fav = catalogue.filter(r => r.favori);
      if (fav.length && !q) {
        h += '<section class="rp-sec"><h2>' + ICO.etoile(true) + 'MES FAVORIS</h2><div class="rp-favs">'
          + fav.map(r => '<button type="button" class="rp-fav" data-rp-ouvrir="' + eR(r.cle) + '">' + puce(r.univers) + eR(r.titre) + '</button>').join('') + '</div></section>';
      }
      ORDRE_UNIV.forEach(u => {
        const rs = vis.filter(r => r.univers === u); if (!rs.length) return;
        const U = UNIV[u];
        h += '<section class="rp-sec"><h2><span class="rp-carre" style="background:' + U.fond + '"></span>' + U.titre + '<small>' + U.sous + '</small></h2><div class="rp-grille">';
        rs.forEach(r => {
          h += '<div class="rp-tuile" data-rp-ouvrir="' + eR(r.cle) + '" role="link" tabindex="0" aria-label="Ouvrir ' + eR(r.titre) + '">'
            + '<div class="rp-t1">' + puce(u, true) + '<b>' + eR(r.titre) + '</b>'
            + '<button type="button" class="rp-etoile" data-rp-fav="' + eR(r.cle) + '" aria-label="' + (r.favori ? 'Retirer des favoris' : 'Ajouter aux favoris') + '" title="' + (r.favori ? 'Retirer des favoris' : 'Ajouter aux favoris') + '">' + ICO.etoile(r.favori) + '</button></div>'
            + '<p>' + eR(r.description || '') + '</p>'
            + '<div class="rp-t3"><span>' + eR(r.public || '') + '</span><span class="rp-ouvrir">Ouvrir' + ICO.chev + '</span></div></div>';
        });
        h += '</div></section>';
      });
      if (!vis.length) h += '<div class="rp-vide">Aucun rapport ne correspond à « ' + eR(R.q) + ' ».</div>';
      __repCat.innerHTML = h;
      lierCatalogue();
    }
    function lierCatalogue() {
      const q = __repCat.querySelector('[data-rp-q]');
      if (q) {
        let tq = null;
        q.addEventListener('input', () => { clearTimeout(tq); tq = setTimeout(() => { R.q = q.value; rendreCatalogue(); const q2 = __repCat.querySelector('[data-rp-q]'); if (q2) { q2.focus(); q2.setSelectionRange(q2.value.length, q2.value.length); } }, 200); });
      }
      __repCat.querySelectorAll('[data-rp-fav]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); basculerFavori(b.getAttribute('data-rp-fav')); }));
      __repCat.querySelectorAll('[data-rp-ouvrir]').forEach(t => {
        t.addEventListener('click', () => ouvrirRapport(t.getAttribute('data-rp-ouvrir')));
        t.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ouvrirRapport(t.getAttribute('data-rp-ouvrir')); } });
      });
    }

    function exportsDuRapport() {
      return [...__repCorps.querySelectorAll(SEL_XLS)].filter(b => { let p = b.parentElement; while (p && p !== __repCorps) { if (p.style && p.style.display === 'none') return false; p = p.parentElement; } return true; });
    }
    function libExport(b) {
      let t = String(b.textContent || '').replace(/^[\s⇩]+/, '').replace(/^Excel\s*[·\-]?\s*/i, '').trim();
      if (!t) t = b.getAttribute('title') || 'Données du rapport';
      return t.charAt(0).toUpperCase() + t.slice(1);
    }
    function rendreEntete() {
      const r = rapport(R.cle) || { cle: R.cle, titre: '', univers: 'CDG' };
      const U = UNIV[r.univers] || UNIV.CDG;
      __repHd.innerHTML = '<div class="rp-hd-g"><button type="button" class="rp-retour" data-rp-retour>' + ICO.retour + 'Reporting · ' + eR(U.titre === 'CONTRÔLE DE GESTION' ? 'Contrôle de gestion' : U.titre === 'PROCESS' ? 'Process' : U.titre) + '</button>'
        + '<div class="rp-hd-t">' + puce(r.univers, true) + '<h1>' + eR(r.titre) + '</h1>'
        + (r.titre ? '<button type="button" class="rp-etoile" data-rp-fav="' + eR(r.cle) + '" aria-label="' + (r.favori ? 'Retirer des favoris' : 'Ajouter aux favoris') + '" title="' + (r.favori ? 'Retirer des favoris' : 'Ajouter aux favoris') + '">' + ICO.etoile(r.favori) + '</button>' : '') + '</div></div>'
        + '<div class="rp-hd-d" data-html2canvas-ignore="true"><button type="button" class="rp-exp" data-rp-pdf title="Exporter cet écran en PDF" aria-label="Exporter cet écran en PDF">' + ICO.pdf + 'PDF</button>'
        + '<span class="rp-xwrap"><button type="button" class="rp-exp" data-rp-xls title="Exporter sous Excel les données détaillées de ce rapport" aria-label="Exporter sous Excel les données détaillées de ce rapport">' + ICO.xls + 'Excel' + ICO.bas + '</button><div class="rp-menu" data-rp-menu hidden></div></span></div>';
      __repHd.querySelector('[data-rp-retour]').addEventListener('click', fermerRapport);
      const bf = __repHd.querySelector('[data-rp-fav]'); if (bf) bf.addEventListener('click', () => basculerFavori(r.cle));
      __repHd.querySelector('[data-rp-pdf]').addEventListener('click', ev => exporterPdf(ev.currentTarget, r));
      const bx = __repHd.querySelector('[data-rp-xls]'), menu = __repHd.querySelector('[data-rp-menu]');
      bx.addEventListener('click', ev => {
        ev.stopPropagation();
        const xs = exportsDuRapport();
        if (!xs.length) { menu.innerHTML = '<div class="rp-menu-vide">Pas encore d’export détaillé pour ce rapport.</div>'; menu.hidden = !menu.hidden; return; }
        if (xs.length === 1) { menu.hidden = true; xs[0].click(); return; }
        menu.innerHTML = xs.map((b, i) => '<button type="button" data-rp-xi="' + i + '">' + eR(libExport(b)) + (b.getAttribute('title') ? '<small>' + eR(b.getAttribute('title')) + '</small>' : '') + '</button>').join('');
        menu.querySelectorAll('[data-rp-xi]').forEach(m => m.addEventListener('click', e2 => { e2.stopPropagation(); menu.hidden = true; const b = exportsDuRapport()[Number(m.getAttribute('data-rp-xi'))]; if (b) b.click(); }));
        menu.hidden = !menu.hidden;
      });
      if (!__repHd.__rpDoc) { __repHd.__rpDoc = true; doc.addEventListener('click', () => { const m = __repHd.querySelector('[data-rp-menu]'); if (m) m.hidden = true; }); }
    }

    function ouvrirRapport(cle) {
      // v82 : « Suivi facturation VoP » est le volet « Détail et contrôle » de Facturation VO.
      const detail = cle === 'vop'; if (detail) cle = 'vo_fact';
      const ec = ECRANS[cle];
      if (!ec) { fermerRapport(); return; }
      R.cle = cle; hashRep(cle);
      __repHote.classList.remove('rp-classique'); __repHd.style.display = '';
      __repCat.style.display = 'none'; __repRap.style.display = 'block';
      __factHote.style.display = ec.h === 'fact' ? '' : 'none';
      __controleHote.style.display = ec.h === 'cg' ? '' : 'none';
      __processHote.style.display = ec.h === 'process' ? '' : 'none';
      __stockHote.style.display = ec.h === 'stock' ? '' : 'none';
      __photosHote.style.display = ec.h === 'photos' ? '' : 'none';
      __margesHote.style.display = ec.h === 'marges' ? '' : 'none';
      Object.keys(CLASS).forEach(k => { CLASS[k].hote.style.display = ec.h === k ? '' : 'none'; });
      rendreEntete();
      if (ec.h === 'fact' || ec.h === 'cg') {
        const G = ec.h === 'fact' ? window.__OD_PERF_FACT__ : window.__OD_PERF_CG__;
        if (G) { G.rep = cle; if (cle !== 'controles' || (G.ctl !== 'stock_dbs' && G.ctl !== 'financement')) G.ctl = detail ? 'vop' : ec.ctl; if (G.sel && G.sel.clear) G.sel.clear(); G.code = ''; G.page = 200; }
        if (ec.h === 'fact') { factCharge = true; ctlFact.charger(); } else { controleCharge = true; ctlControle.charger(); }
      } else if (ec.h === 'stock') { if (!stockCharge) { stockCharge = true; ctlStock.charger(); } else ctlStock.rendre(); }
      else if (CLASS[ec.h]) { const c = CLASS[ec.h]; if (!c.charge) { c.charge = true; c.ctl.charger(); } else c.ctl.rendre(); }
      else if (ec.h === 'photos') { if (!photosCharge) { photosCharge = true; ctlPhotos.charger(); } else ctlPhotos.rendre(); }
      else if (ec.h === 'marges') { if (!margesCharge) { margesCharge = true; ctlMarges.charger(); } else ctlMarges.rendre(); }
      else if (!processCharge) { processCharge = true; ctlProcess.charger(); }
      try { (doc.defaultView || window).scrollTo(0, 0); } catch (x) { }
    }
    function fermerRapport() {
      R.cle = null; hashRep(null);
      __repRap.style.display = 'none'; __repCat.style.display = '';
      rendreCatalogue();
    }

    // ---- PDF : l'écran du rapport, en A4 paysage, sur autant de pages qu'il faut.
    function chargerScript(src, test) {
      const W = doc.defaultView || window;
      if (test(W)) return Promise.resolve();
      return new Promise((ok, ko) => { const s = doc.createElement('script'); s.src = src; s.onload = () => ok(); s.onerror = () => ko(new Error('Chargement impossible : ' + src)); (doc.head || doc.documentElement).appendChild(s); });
    }
    async function exporterPdf(btn, r) {
      const lib = btn.innerHTML; btn.disabled = true; btn.innerHTML = ICO.pdf + 'PDF en cours…';
      const W = doc.defaultView || window;
      let tete = null;
      // html2canvas dessine mal les barres de jauge (remplissage en position absolue) : le temps
      // de la capture, chaque barre devient un dégradé net sur son rail.
      const barres = [];
      const nettoyer = () => {
        barres.forEach(([p, b, f]) => { p.style.background = b; f.style.visibility = ''; });
        __repRap.classList.remove('rp-impr'); __repRap.style.width = ''; if (tete) tete.remove();
      };
      try {
        await chargerScript('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js', W2 => !!W2.html2canvas);
        await chargerScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js', W2 => !!(W2.jspdf && W2.jspdf.jsPDF));
        // Ce que dit l'écran, en clair : période, périmètre, date d'édition.
        const t = s => String(s || '').replace(/\s+/g, ' ').trim();
        const odp = __repCorps.querySelector('.pl-root:not([style*="none"]) .odp .od-range, .pl-root:not([style*="none"]) .odp-lib');
        let periode = odp ? t(odp.textContent).replace(/[📅▾]/gu, '').trim() : ''; periode = periode.charAt(0).toUpperCase() + periode.slice(1);
        let perim = '';
        try { const s0 = (doc.querySelector('.od-site>button') || W.document.querySelector('.od-site>button')); perim = s0 ? t(s0.textContent) : ''; } catch (x) { }
        if (!perim || /^site$/i.test(perim)) perim = 'Tout le périmètre';
        const now = new Date();
        const edite = now.toLocaleDateString('fr-FR') + ' à ' + now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        tete = doc.createElement('div'); tete.className = 'rp-impr-l';
        tete.textContent = [periode ? 'Période : ' + periode : '', 'Périmètre : ' + perim, 'Édité le ' + edite].filter(Boolean).join('   ·   ');
        const g = __repHd.querySelector('.rp-hd-g'); if (g) g.appendChild(tete);
        __repRap.classList.add('rp-impr');
        __repRap.style.width = '1400px';
        __repRap.querySelectorAll('.cg-bar > .f, .pl-jauge-b > .f').forEach(f => {
          const p = f.parentElement, col = W.getComputedStyle(f).backgroundColor, w = f.style.width || '0%';
          barres.push([p, p.style.background, f]);
          p.style.background = 'linear-gradient(to right,' + col + ' ' + w + ',' + W.getComputedStyle(p).backgroundColor + ' ' + w + ')';
          f.style.visibility = 'hidden';
        });
        await new Promise(ok => setTimeout(ok, 60));
        // Coupures de page propres : entre deux lignes de tableau ou deux blocs, jamais au milieu.
        const top0 = __repRap.getBoundingClientRect().top;
        const coupes = [...__repRap.querySelectorAll('tr, .pl-tiles, .pl-card, section, .pp-regles, .cg-regle, .cg-codes, .rp-hd, .pl-note, h3')]
          .filter(el => el.offsetParent !== null).map(el => el.getBoundingClientRect().bottom - top0);
        const ECH = 2;
        const canvas = await W.html2canvas(__repRap, { scale: ECH, backgroundColor: '#ffffff', useCORS: true, logging: false, windowWidth: 1440 });
        const pdf = new W.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        const pw = 297, ph = 210, mx = 10, mh = 10, mb = 14, lw = pw - 2 * mx, lh = ph - mh - mb;
        const pxParMm = canvas.width / lw, hPage = Math.floor(lh * pxParMm);
        const cps = coupes.map(y => Math.round(y * ECH)).filter(y => y > 0 && y < canvas.height).sort((a, b) => a - b);
        const tranches = []; let y = 0;
        while (y < canvas.height - 4) {
          let fin = Math.min(canvas.height, y + hPage);
          if (fin < canvas.height) { const c = cps.filter(v => v > y + hPage * 0.35 && v <= fin).pop(); if (c) fin = c; }
          tranches.push([y, fin]); y = fin;
        }
        tranches.forEach(([a, z], i) => {
          const c = doc.createElement('canvas'); c.width = canvas.width; c.height = z - a;
          const cx = c.getContext('2d'); cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, c.width, c.height);
          cx.drawImage(canvas, 0, a, canvas.width, z - a, 0, 0, canvas.width, z - a);
          if (i) pdf.addPage();
          pdf.addImage(c.toDataURL('image/jpeg', 0.95), 'JPEG', mx, mh, lw, (z - a) / pxParMm);
          pdf.setDrawColor(214, 226, 242); pdf.setLineWidth(0.2); pdf.line(mx, ph - mb + 4, pw - mx, ph - mb + 4);
          pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(74, 106, 138);
          pdf.text('One Data · ' + String(r.titre || '') + ' · édité le ' + edite, mx, ph - mb + 8.5);
          pdf.text('Page ' + (i + 1) + ' / ' + tranches.length, pw - mx, ph - mb + 8.5, { align: 'right' });
        });
        nettoyer();
        const nom = String(r.titre || r.cle || 'rapport').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
        pdf.save(nom + '_' + now.toISOString().slice(0, 10) + '.pdf');
      } catch (x) {
        nettoyer();
        console.error('[perf] export PDF', x);
        btn.innerHTML = ICO.pdf + 'Échec du PDF'; setTimeout(() => { btn.innerHTML = lib; btn.disabled = false; }, 3000); return;
      }
      btn.innerHTML = lib; btn.disabled = false;
    }

    function injecterCssReporting() {
      if (doc.getElementById('rp-css')) return;
      const st = doc.createElement('style'); st.id = 'rp-css';
      st.textContent = `
.rp-root{font-family:"Nunito Sans",system-ui,sans-serif;color:#1F4A85}
.rp-root *{box-sizing:border-box}
.rp-sr{position:absolute;left:-9999px}
.rp-tete{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap;margin:4px 0 24px}
.rp-sur{font-size:12px;font-weight:700;color:#4a6a8a}
.rp-tete h1{margin:4px 0 6px;font-size:26px;line-height:32px;font-weight:800;color:#1F4A85}
.rp-tete p{margin:0;font-size:14px;line-height:20px;color:#4a6a8a;max-width:640px}
.rp-cherche{position:relative;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #6b8bb3;border-radius:6px;padding:0 12px;height:40px;width:320px;max-width:100%}
.rp-cherche input{border:0;outline:0;font:inherit;font-size:14px;color:#1F4A85;flex:1;background:transparent;min-width:0}
.rp-cherche:focus-within{outline:2px solid #2a5ea9;outline-offset:2px}
.rp-sec{margin:0 0 26px}
.rp-sec h2{margin:0 0 12px;font-size:12.5px;letter-spacing:.06em;font-weight:800;color:#1F4A85;display:flex;align-items:center;gap:8px}
.rp-sec h2 small{font-size:12px;letter-spacing:0;font-weight:700;color:#4a6a8a}
.rp-carre{width:12px;height:12px;border-radius:4px;display:inline-block}
.rp-favs{display:flex;gap:10px;flex-wrap:wrap}
.rp-fav{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaf0f9;border-radius:999px;padding:7px 16px 7px 7px;font:inherit;font-size:14px;font-weight:700;color:#1F4A85;cursor:pointer}
.rp-fav:hover{border-color:#acc5e4;background:#f5f8fc}
.rp-puce{min-width:34px;height:26px;padding:0 6px;border-radius:999px;font-size:11.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}
.rp-puce.g{min-width:40px;height:40px;border-radius:8px;font-size:13px}
.rp-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.rp-tuile{display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid #eaf0f9;border-radius:10px;padding:16px;min-height:132px;cursor:pointer;transition:border-color .15s,background .15s}
.rp-tuile:hover{border-color:#acc5e4;background:#f5f8fc}
.rp-tuile:focus-visible{outline:2px solid #2a5ea9;outline-offset:2px}
.rp-t1{display:flex;align-items:center;gap:10px}
.rp-t1 b{font-size:15px;line-height:20px;font-weight:800;flex:1}
.rp-tuile p{margin:0;font-size:13.5px;line-height:19px;color:#4a6a8a}
.rp-t3{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;font-weight:700;color:#4a6a8a}
.rp-ouvrir{color:#2a5ea9;display:inline-flex;align-items:center;gap:4px}
.rp-etoile{border:0;background:transparent;padding:6px;margin:-6px;border-radius:6px;cursor:pointer;display:inline-flex}
.rp-etoile:hover{background:#e8eff9}
.rp-vide{background:#fff;border:1px solid #eaf0f9;border-radius:10px;padding:22px;font-size:14px;color:#4a6a8a}
.rp-hd{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:4px 0 16px}
.rp-hd-g{display:flex;flex-direction:column;gap:6px;min-width:0}
.rp-retour{border:0;background:none;padding:0;font:inherit;font-size:13px;font-weight:700;color:#2a5ea9;display:inline-flex;align-items:center;gap:4px;cursor:pointer;width:max-content}
.rp-retour:hover{color:#1F4A85}
.rp-hd-t{display:flex;align-items:center;gap:12px;min-width:0}
.rp-hd-t h1{margin:0;font-size:24px;line-height:30px;font-weight:800;color:#1F4A85}
.rp-hd-d{display:flex;gap:8px;flex-wrap:wrap}
.rp-exp{font:inherit;font-size:13.5px;font-weight:700;color:#1F4A85;background:#fff;border:1px solid #6b8bb3;border-radius:6px;height:40px;padding:0 14px 0 8px;display:inline-flex;align-items:center;gap:8px;cursor:pointer}
.rp-exp:hover{background:#e8eff9}
.rp-exp:disabled{opacity:.6;cursor:wait}
.rp-doc{position:relative;width:22px;height:26px;display:inline-flex}
.rp-doc i{position:absolute;left:-2px;bottom:2px;color:#fff;font-style:normal;font-size:8px;font-weight:800;border-radius:3px;padding:1px 3px;letter-spacing:.02em;line-height:1.2}
.rp-xwrap{position:relative}
.rp-menu{position:absolute;right:0;top:calc(100% + 6px);min-width:300px;background:#fff;border:1px solid #eaf0f9;border-radius:10px;box-shadow:0 10px 28px rgba(31,74,133,.18);padding:6px;z-index:400}
.rp-menu[hidden]{display:none}
.rp-menu button{display:block;width:100%;text-align:left;border:0;background:none;font:inherit;font-size:13.5px;font-weight:700;color:#1F4A85;padding:9px 10px;border-radius:6px;cursor:pointer}
.rp-menu button:hover{background:#e8eff9}
.rp-menu button small{display:block;font-weight:400;font-size:12px;color:#4a6a8a;margin-top:2px}
.rp-menu-vide{padding:10px;font-size:13px;color:#4a6a8a}
.rp-root:not(.rp-classique) .rp-rap .cg-ctl,.rp-root:not(.rp-classique) .rp-rap .cg-ctl2,.rp-root:not(.rp-classique) .rp-rap .cg-ctl3{display:none}
.rp-root:not(.rp-classique) .rp-rap .cg-ctl.rp-garde{display:grid}
.rp-root:not(.rp-classique) .rp-rap [data-cg-xls],.rp-root:not(.rp-classique) .rp-rap [data-vn-xls],.rp-root:not(.rp-classique) .rp-rap [data-vf-xls],.rp-root:not(.rp-classique) .rp-rap [data-vf-cmd],.rp-root:not(.rp-classique) .rp-rap [data-pr-xls],.rp-root:not(.rp-classique) .rp-rap [data-pr-xlsper],.rp-root:not(.rp-classique) .rp-rap [data-pr-xlsdet],.rp-rap [data-pp-xls]{display:none!important}
.rp-impr{padding:16px 20px;background:#fff}
.rp-impr .rp-hd-d,.rp-impr .rp-retour,.rp-impr .rp-etoile,.rp-impr .pl-bar,.rp-impr .cg-outils,.rp-impr .cg-ctl,.rp-impr .cg-toast{display:none!important}
.rp-impr .cg-chev{visibility:hidden}
.rp-impr-l{font-size:13px;font-weight:700;color:#4a6a8a;margin-top:2px}
.rp-impr .pl-tw{overflow:visible!important;max-height:none!important}
@media (max-width:700px){.rp-cherche{width:100%}.rp-hd-t h1{font-size:20px;line-height:26px}}
`;
      (doc.head || doc.documentElement).appendChild(st);
    }

    // v64 (09/12/2026) : le Reporting est réservé aux administrateurs (rôle 1) le temps
    // de la mise au point. Les autres retrouvent leurs onglets d'avant dans
    // Performances (Facturation, Process, Contrôle de gestion), mêmes écrans.
    // v65 : ouverture lue en base (reporting_acces : administrateurs + ouvertures nominatives).
    R.ouvert = null;
    try { sb.rpc('reporting_acces').then(r => { R.ouvert = !r.error && r.data === true; }, () => { R.ouvert = false; }); } catch (x) { R.ouvert = false; }
    const estAdmin = () => R.ouvert === true || (R.ouvert == null && monRole() === 1);
    function majBascule() {
      const cl = !estAdmin();
      let h = '<button type="button" role="tab" data-vue="ventes">Commandes</button>';
      if (cl && factAutorise()) h += '<button type="button" role="tab" data-vue="facturation">Facturation</button>';
      h += '<button type="button" role="tab" data-vue="leads">Leads</button>';
      if (cl) h += '<button type="button" role="tab" data-vue="process">Process</button>';
      if (cl && controleAutorise()) h += '<button type="button" role="tab" data-vue="controle">Contrôle de gestion</button>';
      if (__bascule.__h !== h) { __bascule.innerHTML = h; __bascule.__h = h; }
    }
    function ouvrirClassique(v) {
      __repHote.classList.add('rp-classique');
      __repCat.style.display = 'none'; __repRap.style.display = 'block'; __repHd.style.display = 'none';
      const h = v === 'facturation' ? 'fact' : v === 'controle' ? 'cg' : 'process';
      __factHote.style.display = h === 'fact' ? '' : 'none';
      __controleHote.style.display = h === 'cg' ? '' : 'none';
      __processHote.style.display = h === 'process' ? '' : 'none';
      __stockHote.style.display = 'none';
      __photosHote.style.display = 'none';
      __margesHote.style.display = 'none';
      Object.keys(CLASS).forEach(k => { CLASS[k].hote.style.display = 'none'; });
      if (h === 'fact') {
        const G = window.__OD_PERF_FACT__;
        if (G) { G.rep = null; if (['vn', 'vo_fact', 'labels'].indexOf(G.ctl) < 0) G.ctl = (String(((((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser) || {}).VN_VO || '').toUpperCase() === 'VO') ? 'vo_fact' : 'vn'; }
        factCharge = true; ctlFact.charger();
      } else if (h === 'cg') {
        const G = window.__OD_PERF_CG__; if (G) G.rep = null;
        controleCharge = true; ctlControle.charger();
      } else if (!processCharge) { processCharge = true; ctlProcess.charger(); }
    }
    const vue = (v) => {
      const admin = estAdmin();
      majBascule();
      if (admin) {
        // Anciennes adresses (#facturation, #process, #controle) : le rapport correspondant.
        if (v === 'facturation') { v = 'reporting'; R.cle = (String(((((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser) || {}).VN_VO || '').toUpperCase() === 'VO') ? 'vo_fact' : 'vn'; }
        else if (v === 'process') { v = 'reporting'; R.cle = 'process'; }
        else if (v === 'controle') { v = 'reporting'; R.cle = 'controles'; }
        else if (v === 'reporting' && R.ouvrirAuDepart === undefined) { R.cle = null; }
      } else {
        // Adresse #reporting-xxx d'un non-administrateur : l'onglet d'avant correspondant.
        if (v === 'reporting') {
          const c = R.cle;
          v = (c === 'process') ? 'process' : (c === 'primes' || c === 'controles') ? 'controle' : (c ? 'facturation' : 'ventes');
          R.cle = null;
        }
        if (v === 'facturation' && !factAutorise()) v = 'ventes';
        if (v === 'controle' && !controleAutorise()) v = 'ventes';
      }
      const VUES = admin ? ['ventes', 'leads', 'reporting'] : ['ventes', 'leads', 'facturation', 'process', 'controle'];
      if (VUES.indexOf(v) < 0) v = 'ventes';
      window.__OD_PERF_VUE__ = v;
      const classique = !admin && (v === 'facturation' || v === 'process' || v === 'controle');
      __bascule.style.display = v === 'reporting' ? 'none' : '';
      __bascule.querySelectorAll('[data-vue]').forEach(b => { const on = b.getAttribute('data-vue') === v; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      __ventesHote.style.display = v === 'ventes' ? '' : 'none';
      __leadsHote.style.display = v === 'leads' ? '' : 'none';
      __repHote.style.display = (v === 'reporting' || classique) ? '' : 'none';
      if (v === 'leads' && !leadsCharge) { leadsCharge = true; ctlLeads.charger(); }
      if (classique) { ouvrirClassique(v); return; }
      if (v === 'reporting') {
        __repHote.classList.remove('rp-classique'); __repHd.style.display = '';
        R.ouvrirAuDepart = undefined;
        if (R.cle) ouvrirRapport(R.cle); else fermerRapport();
        chargerCatalogue();
      }
    };
    __bascule.addEventListener('click', (ev) => { const b = ev.target.closest('[data-vue]'); if (b) vue(b.getAttribute('data-vue')); });
    // La barre du haut (topnav) bascule la vue sans recharger la page.
    try { window.__odPerfVue = vue; const W2 = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; W2.__odPerfVue = vue; } catch (e) { window.__odPerfVue = vue; }
    let depart = window.__OD_PERF_VUE__ || 'ventes';
    try { const W3 = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; if (W3.__OD_PERF_VUE__) depart = W3.__OD_PERF_VUE__; } catch (e) {}
    let hs = '';
    try { const W = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; hs = W.location.hash || ''; } catch (e) { hs = location.hash || ''; }
    const mRep = /reporting(?:-([a-z0-9_]+))?/i.exec(hs);
    if (mRep) { depart = 'reporting'; R.cle = mRep[1] || null; R.ouvrirAuDepart = true; }
    else if (/leads/i.test(hs)) depart = 'leads';
    else if (/process/i.test(hs)) depart = 'process';
    else if (/controle/i.test(hs)) depart = 'controle';
    else if (/facturation/i.test(hs)) depart = 'facturation';
    // Le rôle arrive parfois juste après le montage : on l'attend un court instant.
    let essais = 0;
    (function partir() {
      if ((monRole() == null || R.ouvert == null) && essais++ < 40) { setTimeout(partir, 100); return; }
      vue(depart);
      // Profil arrivé plus tard (onglets réservés) : on redessine la barre.
      let n = 0; const t = setInterval(() => { majBascule(); __bascule.querySelectorAll('[data-vue]').forEach(b => { const on = b.getAttribute('data-vue') === window.__OD_PERF_VUE__; b.classList.toggle('on', on); }); if (++n > 20) clearInterval(t); }, 500);
    })();
  }

  // ensureRenderedPerf retiré : le loader possède le cycle de vie et re-monte
  // le module à chaque navigation SPA.

  (function bindPerfNarrow() {
    const W = doc.defaultView || window;
    function apply() {
      const root = getRoot();
      if (!root) return;
      let w = 0;
      try { w = root.getBoundingClientRect().width || root.clientWidth || 0; } catch (e) { }
      if (!w) return;
      if (w <= 900) root.classList.add('perf-narrow');
      else root.classList.remove('perf-narrow');
    }
    apply();
    [120, 400, 900, 1800, 3200].forEach(function (d) { setTimeout(apply, d); });
    try {
      const root = getRoot();
      if (root && 'ResizeObserver' in W) {
        if (window.__perfRO) { try { window.__perfRO.disconnect(); } catch (e) { } }
        window.__perfRO = new W.ResizeObserver(apply);
        window.__perfRO.observe(root);
      } else {
        if (window.__perfResize) W.removeEventListener('resize', window.__perfResize);
        window.__perfResize = apply;
        W.addEventListener('resize', window.__perfResize);
      }
    } catch (e) { }
  })();

}
});
