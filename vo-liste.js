// ============================================================================
//  v52 (30/12/2026) : CONCESSION EN ACCÈS DIRECT (ticket #94) — liste
//    « Toutes les concessions » dans la barre de recherche, sans ouvrir
//    « Tous les filtres ». Choisir un site renseigne aussi son réseau et son
//    affaire (filtres cohérents) ; synchronisée avec la fenêtre et les
//    étiquettes de filtres actifs. Le sélecteur global n'est pas modifié.
//  v51 (30/12/2026) : MARQUE / MODÈLE EN ACCÈS DIRECT (ticket #93) — deux listes
//    « Toutes les marques » / « Tous les modèles » dans la barre de recherche,
//    sans ouvrir « Tous les filtres ». Mêmes filtres que la fenêtre (changer de
//    marque vide le modèle et la version) ; les deux restent synchronisés avec
//    la fenêtre et les étiquettes de filtres actifs.
//  v50 (30/12/2026) : CANAL PVO² (ticket #92) — les vendeurs ne voient plus que
//    les boutons Particuliers et Marchands ; Enchères, Destructions, Sans canal
//    et Hors PVO² sont réservés aux rôles qui voient le prix d'achat. Un filtre
//    sur un canal masqué est ignoré.
//  v49 (30/12/2026) : RECHERCHE « Désignation / VIN / N° ordre » (ticket #95) —
//    chaque mot tapé doit correspondre au DÉBUT d'un mot de la désignation, de
//    la marque ou du modèle : « UX » ne ramène plus les finitions « Luxe » (NX,
//    RX…) ni les Hilux. Plusieurs mots : tous doivent être trouvés, dans
//    n'importe quel ordre. N° VO, police et VIN restent cherchables en partiel
//    dès 3 caractères.
//  v48 (16/12/2026) : FICHE VO — le prix d'achat (chefs des ventes et hiérarchie)
//    est affiché en TTC, onglets « Fiche VO » et « Historique véhicule » : HT + 20 %
//    quand la TVA est récupérable, montant inchangé pour un VO sur marge.
//  v47 (04/12/2026) : FICHE VO SUR MOBILE — les onglets étaient inaccessibles
//    (leur style de défilement n'était chargé qu'avec les onglets Activité et
//    Documents, et l'en-tête occupait tout l'écran). Sur téléphone : la fiche
//    défile en entier, les onglets passent sur plusieurs lignes et restent
//    collés en haut de l'écran, la croix de fermeture reste visible.
//  v46 (03/12/2026) : FICHE VO — fenêtre de taille FIXE (elle ne change plus
//    de hauteur d'un onglet à l'autre : en-tête et onglets fixes, seul le
//    contenu défile) ; onglet Documents : toute la ligne ouvre le document,
//    et une icône de fichier reconnaissable par format (PDF, image, Word,
//    Excel, e-mail Outlook).
//  v45 (03/12/2026) : FICHE VO — deux onglets Planet VO², à la demande de
//    Romain Blinet (directeur VO Team Colin) :
//    * « Activité » : l'historique de l'onglet Activité de Planet VO² (statuts,
//      prix, étapes de préparation, offres et bons de commande, photos,
//      documents), filtrable par famille. public.vo_pvo_activite(vin) ; la base
//      ne rend le prix de reprise et la cote d'achat qu'aux chefs des ventes
//      et à leur hiérarchie, et jamais les coordonnées des clients.
//    * « Documents » : les documents associés du VO (carte grise, bons de
//      livraison, contrôle technique…), ouverts par un lien signé de 5 minutes
//      sur le bucket privé pvo-documents. public.vo_pvo_documents(vin) ; CNI,
//      RIB, passeport, feuille de marge et solde financement réservés aux
//      mêmes personnes que le prix d'achat.
//    Sur un tenant sans ces fonctions (pas de Planet VO²), les deux onglets
//    n'apparaissent pas.
//  v44 (26/11/2026) : FICHE VO — deux champs Planet VO² dans « Stock · Achat » :
//    « Ancien propriétaire » (vendeur du véhicule à la concession) et
//    « Repreneur » (utilisateur PVO² qui a repris le véhicule). Lus à
//    l'ouverture de la fiche par public.vo_pvo_personnes(vin).
//  v43 (06/11/2026) : module partagé oropra-bacs-client v7 — la création d'un
//    client ne propose plus d'envoyer la demande de consentement par SMS (les
//    vendeurs la recueillent à la commande). Aucun autre changement.
//  v42 (04/11/2026) : HISTORIQUE DU VÉHICULE — la barre « Achat du VO »
//    porte le prix d'achat en colonne Total, pour les chefs des ventes et leur
//    hiérarchie (la base ne le rend qu'à eux).
//  v41 (04/11/2026) : FICHE VO — le prix d'achat (et les frais de remise en
//    état réels quand ils sont connus) s'affiche dans « Stock · Achat » pour
//    les chefs des ventes et leur hiérarchie. La base ne le rend qu'à eux
//    (od_voit_prix_achat, migration du 04/11) : pour les autres, la ligne
//    n'apparaît pas.
//  v40 (03/11/2026) : BAISSES DE PRIX. Chaque baisse du prix public dans
//    Planet VO² est signalée pendant 15 jours (public.vo_baisses_prix, alimentée
//    par l'historique od_bronze.pvo_prix_historique) :
//    * ligne de la liste : liseré vert à gauche et fond vert très pâle (repérage
//      au défilement), ancien prix barré, bandeau « Baisse de prix · −x € TTC ·
//      depuis y jours » ;
//    * fiche VO : même bandeau sous le prix, ancien prix barré ;
//    * filtre « Prix en baisse » (avec compteur) à côté des types VO / VD, et
//      tri « Baisse de prix récente ».
//    Une nouvelle baisse relance les 15 jours ; une hausse efface le bandeau ;
//    au 15e jour tout disparaît. La liste n'attend pas ces données (chargées à
//    côté) ; base sans la fonction : rien ne s'affiche, aucune erreur.
//  v39 (03/11/2026) : charge le module partagé sous l'étiquette
//    oropra-bacs-client-v5 (l'étiquette v4 a été posée par erreur sur
//    l'ancien code v3). Aucun autre changement que v38.
//  v38 (03/11/2026) : création d'un client — DEMANDE DE CONSENTEMENT en fin
//    de création (SMS envoyé par BACS au client, qui répond lui-même) et
//    message clair quand l'extension BACS n'est pas à jour (module partagé
//    oropra-bacs-client v4). Aucun autre changement.
//  v37 (03/11/2026) : création d'un client — BACS D'ABORD, One Data ensuite
//    (module partagé oropra-bacs-client v3). BACS vérifie le portable et
//    l'e-mail ; s'il refuse, aucune fiche n'est créée dans One Data et la
//    fenêtre reste ouverte pour corriger. Aucun autre changement.
//  v36 (02/11/2026) : tuiles au design One Data (fond bleu très pâle, sans
//    bordure ni ombre, coins 8 px, chiffres en bleu, aucun rouge ni beige).
//    Liseré bleu à gauche au survol, seulement sur une tuile cliquable ;
//    la tuile choisie garde son liseré en bleu foncé.
//  v35 (02/11/2026) : UN SEUL BOUTON PDF, SPINNER, CLIC SUR LA LIGNE.
//    * barre de sélection : l'icône PDF génère la fiche vitrine ; le bouton
//      « Fiche vitrine » et l'affiche prix disparaissent de la barre ;
//    * pendant une génération (PDF, export Excel, fiche vitrine depuis la fiche
//      VO), l'icône du bouton est remplacée par un spinner ;
//    * un clic n'importe où sur la ligne d'un VO ouvre sa fiche, comme l'œil.
//      Case à cocher, photo (diaporama), pastille, pictos et liens gardent leur
//      action ; un texte sélectionné à la souris n'ouvre rien.
//  v34 (02/11/2026) : FICHE VITRINE PDF. Nouveau document, sur le modèle de
//    l'« affiche Label » imprimée par Planet VO² : page 1 vitrine (photos, prix,
//    n° VO, kilométrage, garantie, CO₂, Crit'Air, QR vers l'annonce), page 2
//    fiche technique et liste complète des équipements.
//    * barre de sélection : bouton « Fiche vitrine » à côté de l'affiche prix
//      (jusqu'à 50 véhicules, 2 pages chacun) ;
//    * fiche d'un VO : bouton « Fiche vitrine » dans l'en-tête, pour ce VO.
//    Même Edge Function (generate-vo-poster v41), gabarit TEMPLATE_FICHE ; les
//    données sont relues en base (public.vo_fiche_vitrine_donnees).
//  v33 (29/10/2026) : FILTRE MODÈLE PAR FAMILLE. Les libellés Planet VO² / DBS
//    d'un même modèle (« Yaris », « YARIS », « YARIS HYBRIDE », « YARISHYBRIDE »)
//    sont regroupés : v_liste_vo.MODELE_FAMILLE (table public.ref_modele_famille,
//    fonction public.modele_famille). Les filtres Modèle et Version travaillent
//    sur la famille ; repli sur MODELE_DMS si la vue ne l'a pas.
//  v32 (29/10/2026) : STATUT PLANET VO². Le robot suit désormais plusieurs statuts
//    Planet VO² (En stock, Prévision de rentrée, Immobilisé) ; v_liste_vo porte
//    STATUT_VO. Boutons « Statut » au-dessus de la liste, EN STOCK seul par
//    défaut (choix d'Antoine). Le filtre canal ne s'applique qu'aux VO en stock
//    (un VO en prévision de rentrée n'a pas encore de canal). Pastille de la
//    ligne : « Prévision de rentrée » / « Immobilisé » au lieu de « En stock ».
//    Colonne « Statut » dans l'export. Vue sans STATUT_VO : filtre absent.
//  v31 (28/10/2026) : bouton « Hors PVO² » masqué quand il ne compte aucun VO (stock VO
//    construit depuis Planet VO² : il est toujours vide chez Team Colin).
//  v30 (28/10/2026) : FILTRE VO / VD (le tag vo-liste-v29 existait deja, identique a la v28). Depuis le 28/10 le stock VO vient de
//  Planet VO², démos (VD) comprises (TYPE_VEH = VO ou VD dans v_liste_vo).
//  * boutons « VO » / « VD (démos) » à côté du canal PVO², avec compteurs ;
//    aucun sélectionné = tous. N'apparaissent que si le stock contient des VD.
//  * pastille « Démo » sur la ligne d'un VD ; colonne « Type » dans l'export.
//  v28 (27/10/2026) : onglet « Historique Autoviza » dans la fiche VO. Le rapport
//  Autoviza public (celui que La Centrale publie avec l'annonce) s'affiche dans
//  la fiche. Un vendeur colle UNE FOIS le lien du rapport (ou de l'annonce La
//  Centrale) ; il est ensuite visible de tous (table vo_autoviza). La Centrale
//  bloquant toute lecture automatique, le lien ne peut pas être retrouvé seul.
//  v27 (27/10/2026) : LISTE VO FAÇON PLANET VO² + COMMENTAIRE PVO² EN CONTINU.
//  * La liste reprend la présentation de la liste de stock Planet VO² : une
//    ligne par VO (photo, identité, statut / prix, lieu / emplacement, canal,
//    commentaire, actions). Responsive : 4 colonnes sous 1 180 px, une seule
//    sous 640 px. Le tableau large et le MODE PHOTO sont retirés.
//  * « Lieu de stockage » / « Détail stockage » deviennent « Lieu » /
//    « Emplacement », comme dans Planet VO².
//  * Canal de vente Planet VO² (Particuliers, Marchands, Enchères,
//    Destructions, Sans canal, Hors PVO²) : boutons au-dessus de la liste,
//    PARTICULIERS seuls par défaut. Sans données Planet VO² chez le tenant,
//    le filtre n'apparaît pas.
//  * COMMENTAIRE saisi sur la voiture dans Planet VO² (public.vo_pvo, relu par
//    le robot toutes les 15 min) : affiché sur chaque ligne avec son âge ;
//    surligné quand il annonce une vente / réservation, marqué « nouveau »
//    moins de 48 h après sa modification. La liste se met à jour seule toutes
//    les 2 minutes, sans recharger le stock.
//  * Pagination en haut ET en bas, nombre de VO par page au choix
//    (10 à 200, retenu sur le poste) ; tri par menu.
// ============================================================================
//  v26 (23/10/2026) : la liste identifie les VO par leur N° DE POLICE et non
//    plus par le numero de vehicule DBS (NO_VO) : colonne « N° police »
//    (triable, numerique), vignette du mode photo, export Excel. Un VO sans
//    n° de police affiche son numero DBS en grise, avec une infobulle. Le
//    numero DBS reste dans la fiche VO et dans la recherche libre.
//  v25 (23/10/2026) : liste VO, reprise sur la v24 (BACS) des deux corrections
//    preparees le 21/10 sur la v22 :
//  * colonnes figees recalees. La v22 placait la colonne Infos a 64 px,
//    largeur supposee de la case a cocher : la largeur reelle differe, d'ou un
//    chevauchement au depart (colonne VO masquee) et un interstice en defilant
//    (le contenu apparaissait entre les deux colonnes). Les decalages sont
//    desormais MESURES sur l'en-tete apres chaque affichage (figerColonnes).
//  * la liste n'attend plus l'historique vehicule. vo_historique_nb (picto
//    cle) prenait jusqu'a 3,7 s a froid et bloquait l'affichage de toute la
//    liste. Elle s'affiche des que le stock est charge ; les pictos cle se
//    mettent a jour sur place a l'arrivee de l'historique (majPictosHisto).
//  v24 (22/10/2026) : bouton « Enregistrer » verrouillé en rouge (« Bacs doit être
//  ouvert pour pouvoir valider ») tant que BACS n'est pas ouvert ; il redevient
//  normal dès que BACS répond (module partagé oropra-bacs-client v2).
//  v23 (22/10/2026) : création de client SUIVIE — panneau d'avancement One Data
//  puis BACS (spinners), bouton « B » vers le compte BACS ; erreur si BACS n'est
//  pas ouvert chez le vendeur (module partagé oropra-bacs-client v1).
//  v22 (21/10/2026) : liste VO.
//  * colonnes figees : la case a cocher et la colonne Infos (pictos + photo)
//    restent visibles quand on fait defiler le tableau horizontalement.
//  * chargement allege : plus de comptage exact (count: 'exact' faisait
//    recalculer toute la vue v_liste_vo une fois de plus, rien que pour
//    compter). Les deux premieres pages partent en parallele ; on continue
//    tant qu'une page revient pleine.
//  v21 (21/10/2026) : fiche VO — deux informations ajoutees.
//  * N° de police DBS (colonne NUMERO_POLICE de v_liste_vo) : bloc Identite,
//    et cherchable dans la recherche libre de la liste.
//  * Lieu de stockage NORMALISE (LIEU_STOCKAGE_Codifie, calcule en base par
//    lieu_stockage_normalise) : bloc Stock · Achat, au-dessus du detail brut.
//    Le filtre « Lieu de stockage » existant porte desormais sur ces valeurs
//    propres (VSD, BARBEREY, LEXUS MEAUX…) et non plus sur la saisie libre.
//  * Tenant dont la base n'a pas encore la colonne NUMERO_POLICE : la liste
//    se recharge sans elle au lieu d'echouer (champ affiche « - »).
//  v20 (13/10/2026) : vignette de la liste VO vide alors que le vehicule a des
//  photos (filtre Photos = Oui). La 1re photo de l'annonce ne se chargeait pas
//  (echec passager du CDN, ou lien mort : 11 VO sur 652). Nouvel essai, puis
//  photos suivantes du vehicule ; l'icone voiture seulement si aucune ne charge.
//  v19 (13/10/2026) : chargement de la liste VO accelere (recette : tres long
//  depuis l'ouverture du stock a tout le groupe, 1 485 VO).
//  * le stock etait charge 3 fois a l'ouverture (ancien boot() d'une copie
//    anterieure du module + demarrage final + abonnement au site) : 7,3 Mo ;
//    un seul chargement partage, reutilise 5 min (changement de site compris).
//  * la liste ne lit plus les 20 URL de photos de chaque VO : 1re photo et
//    nombre (PHOTO_1, NB_PHOTOS) ; liste complete a l'ouverture de la fiche.
//  * pages triees sur le VIN (sans tri, recouvrements possibles) et lues en
//    parallele, avec l'historique.
//  v18 (13/10/2026) : historique du vehicule, la barre « Achat du VO » se
//  placait sous le bandeau de l'annee de la facture suivante (achat 18/03/2026
//  affiche sous « 2025 »). Elle se place a sa date, sous le bandeau de son
//  annee, cree s'il n'existe pas.
//  v17 (13/10/2026) : fiche VO ouverte par la cle (onglet Historique) : la croix
//  ne fermait pas et il fallait cliquer deux fois dehors. Le chargement de
//  l'historique, lance pendant la construction de la popup, la redessinait de
//  l'interieur : deux popups empilees. Chargement differe ; toute popup restante
//  est retiree avant d'en dessiner une.
//  v16 (13/10/2026) : pictos de la liste VO (tableau et cartes).
//  * cle a molette = historique vehicule : ouvre la fiche sur l'onglet
//    « Historique vehicule » ; bleue si au moins une facture, grise et inerte
//    sinon (RPC vo_historique_nb, une requete au chargement).
//  * planete orange = annonce du VO sur teamcolin.fr (LIEN_ANNONCE de
//    v_liste_vo, renseigne si le VO est publie) ; grise sinon.
//  * appareil photo = diaporama ; photos importees, a defaut celles de
//    l'annonce (avant : diaporama vide sans photo importee). Grise sans photo.
//  L'oeil (fiche VO) ne change pas ; le picto « diffusion » est retire.
//  v15 (13/10/2026) : historique du vehicule, une ligne horizontale
//  verte « Achat du VO · JJ/MM/AAAA » materialise l'entree en stock : au-dessus,
//  les factures depuis l'achat ; en dessous, la vie anterieure du vehicule.
//  Date prise sur la fiche (D_ACHAT), sinon lue dans v_liste_vo.
//  v11 (08/10/2026) : diaporama plein ecran. Une fleche du clavier avancait de
//  plusieurs photos (un ecouteur de plus a chaque photo affichee) ; la bulle
//  Pulse / retours passait par-dessus (z-index 2147482000 contre 9999).
//  Un seul ecouteur, retire a la fermeture ; diaporama au premier plan.
// ============================================================================
//  v10 (07/10/2026) : réglage du tenant propale_creation_one_data. Chez un
//  client qui crée ses propositions dans BACS (Team Colin), la fiche VO et le
//  sélecteur de client n'offrent plus que le Like : bouton « Proposition »
//  masqué, doPcom bloqué. Réglage absent : rien ne change.
// ============================================================================
//  v9 (05/10/2026) : filet d'affichage. Une valeur stockee hors referentiel
//  ("Other", une variante d'un import) ne retombe plus sur « Selectionner » :
//  elle est ajoutee comme option, avec son libelle propre quand on sait la
//  reconnaitre (casse, accents, point final), sinon telle quelle. Aucune
//  ecriture : la donnee reste visible et l'utilisateur corrige s'il le souhaite.
//  v8 (05/10/2026) : le select Civilite proposait `libelle` comme valeur
//  ("Monsieur") alors que la base stocke `libelle_court` ("M."), comme le fait
//  deja le select Type des societes. Aucune valeur ne correspondait donc jamais
//  et le champ retombait sur « Selectionner » : 145 fiches sur 60 181 affichaient
//  leur civilite. Le correctif en repare 45 708.
//  LISTE VO — module One Data (OD.define)  v1
//  Rendu dans __anchor ; SUPABASE_URL + clé -> ctx.tenant (9 edge functions) ;
//  client via ctx.supabase ; attente d'ancre + garde de version retirées.
//  Picker client VO : workflow WeWeb supprimé retiré, onglet via __odFicheTab.
// ============================================================================
// ============================================================================
//  One Data — Liste VO  (vo_liste_v1.js)
//  Rendu dans <div id="stockvo-root"></div> (bloc HTML Embed de la page /vo-liste).
//  JS placé dans le workflow "on page load" de la page.
//  Source : vue v_liste_vo (= STOCKVO + cover_url). Référentiel : table SITE.
//
//  Vues       : tableau (colonnes gelées + tri toutes colonnes) + cartes (Mode photo, responsive).
//  Périmètre  : chips RESEAU / AFFAIRE / SITE posées par défaut depuis le site sélectionné
//               (résolu via la table SITE), toutes retirables.
//  Rôle       : prix d'achat (PA) visible uniquement si ID_Role ∈ {1,2,3,6,7,8}.
//  Sélection  : cases à cocher (tout / partie) -> affiches PDF + export Excel.
//  Actions    : loupe -> var fiche VO (row complet) + workflow Display Fiche VO ;
//               photos -> workflow Diaporama ; globe -> URL360 (nouvel onglet) ; rss -> n/a.
// ============================================================================
OD.define('vo-liste', {
  async mount(__anchor, ctx) {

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
  __anchor.id = 'stockvo-root';
  var VER = 1;

  // ─────────────────────────────────────────────────────────── config projet
  var ROOT_ID = 'stockvo-root';
  var VAR_FICHE_VO = 'bcb187ac-e66e-4bfb-bc48-1b7b7dfda0ba';
  var WF_FICHE_VO = 'c9982ed5-2c7e-4a79-8f0f-b8fb1a0e499d';
  var PA_ROLES = [1, 2, 3, 6, 7, 8];                      // rôles voyant le prix d'achat
  var SUPABASE_URL = ctx.tenant.supabase_url;
  var SUPABASE_KEY = ctx.tenant.supabase_anon_key;
  var TEMPLATE_VO = '05ac91b9-fc68-470e-aa7b-1cbbbfdcd154';  // template affiche VO
  var TEMPLATE_FICHE = 'b7e3f0d2-5a41-4c8e-9f16-2d0a7c3e8b51';  // fiche vitrine VO (v34)
  var MAX_AFFICHES = 50;
  var FN_POSTER = SUPABASE_URL + '/functions/v1/generate-vo-poster';
  var FN_XLSX = SUPABASE_URL + '/functions/v1/export-xslx';
  var FN_PHOTOS = SUPABASE_URL + '/functions/v1/vo-photos-list';
  var FN_PHOTOS_INIT = SUPABASE_URL + '/functions/v1/vo-photos-init-upload';
  var FN_PHOTOS_UPLOAD = SUPABASE_URL + '/functions/v1/vo-photos-upload';
  var FN_PHOTOS_CONFIRM = SUPABASE_URL + '/functions/v1/vo-photos-confirm-upload';
  var FN_PHOTOS_DELETE = SUPABASE_URL + '/functions/v1/delete-stockvo-photo';
  var FN_PHOTOS_MOVE = SUPABASE_URL + '/functions/v1/vo-photos-move';
  var FN_PHOTOS_COVER = SUPABASE_URL + '/functions/v1/vo-photos-iscover';
  var AUTH_VAR = '1fa0dd68-5069-436c-9a7d-3b54c340f1fa';
  // WF_LIKE_CLIENT supprimé (workflow WeWeb supprimé, picker intégré en JS pur)
  var VAR_DIAPORAMA = '12e65fb5-6e56-410b-b8df-8fd226a132de';

  var COLS = [
    'VIN', 'NO_VO', 'NO_IMMAT', 'VERSION_EUROTAX', 'DESIGNATION_DMS', 'MARQUE_DMS', 'MODELE_DMS',
    'CARBURANT_DMS', 'BOITEV_EUROTAX', 'D_1MEC', 'D_ACHAT', 'PVENTE', 'PA_HT_TTC', 'KMS', 'SITE', 'AFFAIRE',
    'RESEAU', 'SOCIETE', 'POINT_VENTE', 'IDSITE', 'IDSITE_Codifie', 'NBPORTE_EUROTAX', 'PHOTO_1', 'NB_PHOTOS', 'cover_url', 'URL360', 'radarLink', 'ID_CM', 'PRET_A_LA_VENTE', 'LIEN_ANNONCE',
    'TVA', 'CODETVA', 'CV_DMS', 'TAUX_CO2', 'GARANTIE', 'CODE_GARANTIE', 'LIBELLE_GARANTIE', 'COULEUR_DMS',
    'CARROSSERIE_EUROTAX', 'LABEL_Codifie', 'LIEU_STOCKAGE_Codifie', 'DETAIL_STOCKAGE_Codifie',
    'ORIGINEACHAT_Codifie', 'MIL', 'NATCODE_SELECTED', 'INFOMEDIAIRE_Codifie', 'TYPE_VEH'
  ].join(',');
  // v21 : colonne absente des bases non migrees -> repli sur COLS_BASE.
  var COLS_BASE = COLS;
  // v27 : colonnes Planet VO² (v_liste_vo du 27/10/2026) ; repli sans elles.
  var COLS_PVO = ',PVO_CANAUX,PVO_COMMENTAIRE,PVO_COMMENTAIRE_LE,PVO_EN_STOCK,PVO_VU_LE,PVO_ID,COULEUR_DMS';
  COLS = COLS_BASE + ',NUMERO_POLICE' + COLS_PVO + ',STATUT_VO,MODELE_FAMILLE';   // v32 : STATUT_VO ; v33 : MODELE_FAMILLE

  // ─────────────────────────────────────────────────────────── bootstrap WeWeb
  // (garde 'wwLib pas prêt' retirée : le loader ne monte le module qu'une fois wwLib et le tenant résolus)
  var wwLib = window.wwLib;
  var doc = __anchor.ownerDocument || document;
  var win = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;

  function root() { return __anchor; }
  function sb() { return ctx.supabase; }
  function siteApi() { return win.oropraSite || window.oropraSite || null; }
  function connectedUser() { try { var d = ((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser; if (Array.isArray(d)) d = d[0]; return d || {}; } catch (e) { return {}; } }

  // ─────────────────────────────────────────────────────────── état module
  var S = {
    raw: [], loading: true, error: null,
    view: 'liste', search: '', immat: '', page: 1,
    perPage: (function () { try { var v = Number(localStorage.getItem('od_vo_parpage')); return [10, 20, 30, 50, 100, 200].indexOf(v) >= 0 ? v : 20; } catch (e) { return 20; } })(),
    pvoActif: false,
    sortKey: 'NBJ', sortDir: 'desc',
    cmCache: {}, sel: {}, showPA: false,
    photoCache: {},  // cache signed URLs par VIN
    f: {
      affaire: null, reseau: null, societe: null, pointVente: null, site: null,
      marque: null, modele: null, version: null,
      label: null, stockage: null,
      photos: null, contremarque: null, eurotax: null, infomediaire: null,
      tvaRecup: null, pretVente: null, destination: null,
      prixMin: null, prixMax: null, milMin: null, milMax: null,
      kmsMin: null, kmsMax: null, nbjMin: null, nbjMax: null, co2Min: null, co2Max: null,
      carrosserie: null, carburant: null, boite: null,
      canaux: ['particulier'],         // v27 : canal Planet VO², particuliers par défaut
      types: null,                     // v30 : VO / VD (null = tous)
      statuts: ['EN_STOCK'],           // v32 : statut Planet VO², en stock par défaut
      baisse: null                     // v40 : true = prix en baisse seulement
    }
  };
  function defaultPerPage() { return S.perPage || 20; }

  // ─────────────────────────────────────────────────────────── helpers
  function esc(s) { if (s == null) return ''; return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function num(v) { if (v == null || v === '') return null; var n = Number(v); return isNaN(n) ? null : n; }
  function notEmpty(v) { return v != null && String(v).trim() !== ''; }
  function eur(v) { var n = num(v); return n == null ? '-' : Math.round(n).toLocaleString('fr-FR') + ' €'; }

  function images(row) {
    var raw = row.ImageUrls;
    // v19 : la liste ne lit que la 1re photo (PHOTO_1) ; la liste complete est
    // chargee a l'ouverture de la fiche ou du diaporama (ensureImages).
    if (raw === undefined) return notEmpty(row.PHOTO_1) ? [row.PHOTO_1] : [];
    if (!notEmpty(raw)) return [];
    if (raw[0] === '[') { try { var a = JSON.parse(raw); if (Array.isArray(a)) return a.filter(Boolean); } catch (e) { } }
    return String(raw).split(/[;\n|,]+/).map(function (x) { return x.trim(); }).filter(function (x) { return /^https?:\/\//.test(x); });
  }
  function nbPhotos(row) { return row.ImageUrls === undefined && row.NB_PHOTOS != null ? Number(row.NB_PHOTOS) || 0 : images(row).length; }
  async function ensureImages(row) {
    if (!row || !row.VIN || row.ImageUrls !== undefined) return row;
    if (!(Number(row.NB_PHOTOS) > 1)) return row;
    try {
      var c = sb(); if (!c) return row;
      var r = await c.from('v_liste_vo').select('ImageUrls').eq('VIN', row.VIN).limit(1);
      if (!r.error && r.data && r.data[0]) row.ImageUrls = r.data[0].ImageUrls;
    } catch (e) { console.warn('[vo] ensureImages', e); }
    return row;
  }
  // v19 : un seul chargement du stock par montage, partage par les appels
  // simultanes (montage, abonnement au site) et reutilise 5 min ; force = recharger.
  function loadAllOnce(force) {
    if (!force && S._loadP && Date.now() - S._loadAt < 300000) return S._loadP;
    S._loadAt = Date.now();
    S._loadP = loadAll();
    return S._loadP;
  }
  // v20 : photo de la liste qui ne s'affiche pas. 1) nouvel essai apres 1,5 s
  // (echec passager du CDN des annonces) ; 2) photos suivantes du vehicule (lien
  // mort chez l'hebergeur) ; 3) a defaut seulement, l'icone voiture.
  function voImgErr(img) {
    if (!img) return;
    var essai = Number(img.getAttribute('data-essai') || 0) + 1;
    img.setAttribute('data-essai', essai);
    var vide = function () {
      img.style.display = 'none';
      var ph = (img.nextElementSibling && /vo-(thumb-)?ph/.test(img.nextElementSibling.className)) ? img.nextElementSibling : (img.parentNode && img.parentNode.querySelector('.vo-ph, .vo-thumb-ph'));
      if (ph) ph.style.display = 'flex';
    };
    if (essai > 6) return vide();
    var base = img.getAttribute('data-base') || img.getAttribute('src');
    if (essai === 1) {
      img.setAttribute('data-base', base);
      setTimeout(function () { img.src = base + (base.indexOf('?') === -1 ? '?' : '&') + 'r=1'; }, 1500);
      return;
    }
    var vin = img.getAttribute('data-vin');
    var row = (S.raw || []).find(function (x) { return x.VIN === vin; });
    if (!row) return vide();
    ensureImages(row).then(function () {
      var liste = images(row).filter(function (u) { return u !== base; });
      var suivante = liste[essai - 2];
      if (suivante) img.src = suivante; else vide();
    }, vide);
  }
  win.__voImgErr = window.__voImgErr = voImgErr;
  function mainImage(row) { if (notEmpty(row.cover_url)) return row.cover_url; var a = images(row); return a.length ? a[0] : null; }
  function hasPhoto(row) { return notEmpty(row.cover_url) || images(row).length > 0; }

  function designation(row) { return notEmpty(row.VERSION_EUROTAX) ? row.VERSION_EUROTAX : (row.DESIGNATION_DMS || '-'); }
  function priceTxt(row) { return eur(row.PVENTE); }
  function kmTxt(row) { var n = num(row.KMS); return n == null ? '-' : n.toLocaleString('fr-FR') + ' km'; }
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
    var photos = (S.photoCache && S.photoCache[vin]) || null;
    try {
      if (!photos) {
        var d = await callPhotosEF(FN_PHOTOS, { vin: vin, expiresIn: 3600 });
        photos = (d && d.photos) ? d.photos : [];
      if (S.photoCache) S.photoCache[vin] = photos;
      }
    } catch (e) { console.error('[vo] openDiaporama', e); photos = []; }
    var urls = (photos || []).map(function (p) { return p.signedUrl; }).filter(Boolean);
    if (!urls.length) {
      var row = (S.raw || []).find(function (x) { return x.VIN === vin; }) || {};
      await ensureImages(row);
      urls = images(row);
      if (!urls.length && mainImage(row)) urls = [mainImage(row)];
    }
    showDiaporama(urls, 0);
  }
  function openWeb(url) { if (notEmpty(url)) { try { win.open(url, '_blank', 'noopener'); } catch (e) { window.open(url, '_blank'); } } }

  // ─────────────────────────────────────────────────────────── popup fiche VO
  var ficheState = { vin: null, row: null, tab: 'fiche', photos: null, photosLoading: false, apv: null, apvLoading: false, av: undefined, avLoading: false, avMsg: null, avEdit: false };

  function fmtEurTTC(v) { var n = num(v); return n ? n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' € TTC' : '-'; }

  async function openFicheVO(vin, tab) {
    // Récupère la row (depuis S.raw ou supabase)
    var row = S.raw.find(function (x) { return x.VIN === vin; }) || null;
    if (!row) {
      var c = sb();
      if (c) { var r = await c.from('v_liste_vo').select('*').eq('VIN', vin).limit(1); row = (r.data && r.data[0]) || { VIN: vin }; }
      else row = { VIN: vin };
    }
    await ensureImages(row);
    // Met à jour la variable WeWeb (pour les autres composants qui l'écoutent)
    try { wwLib.wwVariable.updateValue(VAR_FICHE_VO, row); } catch (e) { }
    ficheState.vin = vin; ficheState.row = row; ficheState.tab = tab || 'fiche';
    // Lit le cache de photos (préchargé en arrière-plan) → miniatures instantanées
    ficheState.photos = S.photoCache[vin] || null;
    ficheState.apv = null;
    ficheState.photosLoading = !ficheState.photos; ficheState.apvLoading = false;
    ficheState.av = undefined; ficheState.avLoading = false; ficheState.avMsg = null; ficheState.avEdit = false;
    ficheState.pers = undefined;
    ficheState.act = undefined; ficheState.actLoading = false;   // v45
    ficheState.docs = undefined; ficheState.docsLoading = false; // v45
    if (ficheState.tab === 'autoviza') loadAutoviza(vin);
    if (ficheState.tab === 'activite') loadActivitePvo(vin);
    loadPersonnesPvo(vin);
    loadDocumentsPvo(vin); // v45 : sert aussi à savoir si le tenant a Planet VO²
    renderFichePopup();
    // Charge les photos seulement si pas en cache
    if (!ficheState.photos) loadPhotos(vin);
  }

  // ── v44 : ancien propriétaire et repreneur Planet VO² ────────────────────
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

  // ─────────────────────────────── v45 : onglets Activité et Documents (Planet VO²)
  // S.pvoOnglets : undefined = pas encore su, true = fonctions présentes, false = tenant sans Planet VO²
  function pvoFonctionAbsente(err) {
    var m = String((err && (err.code || '')) + ' ' + (err && (err.message || ''))).toLowerCase();
    return m.indexOf('pgrst202') >= 0 || m.indexOf('42883') >= 0 || m.indexOf('could not find the function') >= 0;
  }
  async function loadDocumentsPvo(vin) {
    var c = sb(); if (!c || !vin || S.pvoOnglets === false) return;
    ficheState.docsLoading = true;
    var avant = S.pvoOnglets;
    try {
      var r = await c.rpc('vo_pvo_documents', { p_vin: vin });
      if (r && r.error) {
        if (pvoFonctionAbsente(r.error)) S.pvoOnglets = false;
        if (ficheState.vin === vin) ficheState.docs = null;
      } else {
        S.pvoOnglets = true;
        if (ficheState.vin === vin) ficheState.docs = (r && r.data) || { documents: [], masques: 0 };
      }
    } catch (e) { if (ficheState.vin === vin) ficheState.docs = null; }
    if (ficheState.vin !== vin) return;
    ficheState.docsLoading = false;
    if (doc.getElementById('vo-fiche-overlay') && (avant !== S.pvoOnglets || ficheState.tab === 'documents')) renderFichePopup();
  }
  async function loadActivitePvo(vin) {
    var c = sb(); if (!c || !vin || S.pvoOnglets === false) return;
    ficheState.actLoading = true;
    try {
      var r = await c.rpc('vo_pvo_activite', { p_vin: vin });
      if (ficheState.vin !== vin) return;
      if (r && r.error && pvoFonctionAbsente(r.error)) S.pvoOnglets = false;
      ficheState.act = (r && !r.error && r.data) ? r.data : null;
    } catch (e) { if (ficheState.vin !== vin) return; ficheState.act = null; }
    ficheState.actLoading = false;
    if (doc.getElementById('vo-fiche-overlay') && ficheState.tab === 'activite') renderFichePopup();
  }

  var PVO_FAMILLES = [
    ['tout', 'Tout'], ['commercial', 'Offres et commandes'], ['prix', 'Prix'], ['statut', 'Statut et canaux'],
    ['preparation', 'Préparation'], ['medias', 'Photos et documents'], ['vehicule', 'Véhicule']
  ];
  var PVO_COULEURS = { commercial: '#53bda7', prix: '#1F4A85', statut: '#2a5ea9', preparation: '#7a98c5', photo: '#c0cee0', document: '#c0cee0', vehicule: '#9bb3d1' };
  var PVO_CSS = '<style>'
    + '.pa-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px}'
    + '.pa-chip{border:1.5px solid #d7e2f0;background:#fff;color:#2a5ea9;border-radius:999px;padding:5px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}'
    + '.pa-chip.on{background:#2a5ea9;border-color:#2a5ea9;color:#fff}'
    + '.pa-chip span{opacity:.7;margin-left:4px;font-weight:600}'
    + '.pa-maj{margin-left:auto;font-size:11.5px;color:#9bb3d1}'
    + '.pa-jour{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#9bb3d1;margin:16px 0 6px}'
    + '.pa-jour:first-child{margin-top:0}'
    + '.pa-ev{display:grid;grid-template-columns:46px 10px 1fr;gap:10px;align-items:start;padding:7px 0;border-bottom:.5px solid #eef2f8}'
    + '.pa-h{font-size:12px;color:#9bb3d1;font-weight:700;padding-top:1px}'
    + '.pa-dot{width:10px;height:10px;border-radius:50%;margin-top:4px}'
    + '.pa-lib{font-size:13px;font-weight:700;color:#1F4A85}'
    + '.pa-det{font-size:12.5px;color:#4a6185;margin-top:2px}'
    + '.pa-aut{font-size:11.5px;color:#9bb3d1;margin-top:2px}'
    + '.pa-vide{border:1px dashed #cfe0f2;border-radius:12px;padding:20px;background:#f7faff;color:#1c2b45;font-size:13px;line-height:1.55}'
    + '.pd-list{display:flex;flex-direction:column;gap:8px}'
    + '.pd-doc{box-sizing:border-box;display:flex;align-items:center;gap:14px;border:1.5px solid #e8eef7;background:#f7f9fc;border-radius:12px;padding:10px 14px;width:100%;text-align:left;font:inherit;color:inherit;transition:border-color .12s,background .12s,box-shadow .12s}'
    + 'button.pd-doc{cursor:pointer}button.pd-doc:hover{border-color:#2a5ea9;background:#fff;box-shadow:0 4px 14px rgba(42,94,169,.12)}button.pd-doc:hover .pd-btn{background:#1F4A85;border-color:#1F4A85}'
    + 'button.pd-doc:disabled{cursor:wait;opacity:.7}'
    + '.pd-ic{width:38px;height:47px;flex:0 0 auto;display:block}'
    + '.pd-txt{flex:1;min-width:0}'
    + '.pd-type{font-size:13px;font-weight:800;color:#1F4A85}'
    + '.pd-nom{font-size:12px;color:#4a6185;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.pd-meta{font-size:11.5px;color:#9bb3d1;margin-top:2px}'
    + '.pd-btn{border:1.5px solid #2a5ea9;background:#2a5ea9;color:#fff;border-radius:8px;padding:7px 13px;font-size:12.5px;font-weight:700;white-space:nowrap;flex:0 0 auto}'
    + '.pd-att{font-size:11.5px;color:#9bb3d1;font-weight:700;white-space:nowrap}'
    + '.pd-note{font-size:12px;color:#7a8aa3;margin-top:10px}'
    + '.pd-err{font-size:12.5px;color:#b23433;margin-bottom:10px}'
    + '@media(max-width:600px){.pd-doc{flex-wrap:wrap}.pa-maj{margin-left:0;width:100%}}'
    + '</style>';

  function pvoDate(v, opts) { try { return new Date(v).toLocaleDateString('fr-FR', opts); } catch (e) { return ''; } }
  function pvoHeure(v) { try { return new Date(v).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function pvoFamilleDe(f) { return (f === 'photo' || f === 'document') ? 'medias' : f; }

  function renderActiviteTab() {
    if (ficheState.act === undefined || ficheState.actLoading) return PVO_CSS + '<div class="pa-vide">Chargement de l\'activité Planet VO²…</div>';
    var a = ficheState.act;
    if (!a) return PVO_CSS + '<div class="pa-vide">L\'activité de ce véhicule n\'a pas pu être chargée.</div>';
    var evs = a.evenements || [];
    if (!a.lu || !evs.length) return PVO_CSS + '<div class="pa-vide"><b>Aucune activité Planet VO² pour ce véhicule pour l\'instant.</b><br>L\'historique est relu chaque jour depuis Planet VO² : il apparaîtra ici dès le prochain passage.</div>';
    var filtre = ficheState.actFiltre || 'tout';
    var compte = {};
    evs.forEach(function (e) { var k = pvoFamilleDe(e.famille); compte[k] = (compte[k] || 0) + 1; });
    var bar = '<div class="pa-bar">' + PVO_FAMILLES.filter(function (f) { return f[0] === 'tout' || compte[f[0]]; }).map(function (f) {
      var n = f[0] === 'tout' ? evs.length : compte[f[0]];
      return '<button type="button" class="pa-chip' + (filtre === f[0] ? ' on' : '') + '" data-pa-filtre="' + f[0] + '">' + esc(f[1]) + '<span>' + n + '</span></button>';
    }).join('') + '<span class="pa-maj">Planet VO² · relu le ' + esc(pvoDate(a.maj_le, { day: '2-digit', month: '2-digit' })) + ' à ' + esc(pvoHeure(a.maj_le)) + '</span></div>';
    var liste = '', jour = null;
    evs.filter(function (e) { return filtre === 'tout' || pvoFamilleDe(e.famille) === filtre; }).forEach(function (e) {
      var j = pvoDate(e.le, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      if (j !== jour) { jour = j; liste += '<div class="pa-jour">' + esc(j) + '</div>'; }
      liste += '<div class="pa-ev"><div class="pa-h">' + esc(pvoHeure(e.le)) + '</div>'
        + '<div class="pa-dot" style="background:' + (PVO_COULEURS[e.famille] || '#9bb3d1') + '"></div>'
        + '<div><div class="pa-lib">' + esc(e.libelle || '') + '</div>'
        + (e.detail ? '<div class="pa-det">' + esc(e.detail) + '</div>' : '')
        + (e.auteur ? '<div class="pa-aut">' + esc(e.auteur) + '</div>' : '')
        + '</div></div>';
    });
    return PVO_CSS + bar + '<div>' + (liste || '<div class="pa-vide">Aucun événement dans cette catégorie.</div>') + '</div>';
  }

  function pvoTaille(o) {
    if (!o) return '';
    return o < 1048576 ? Math.max(1, Math.round(o / 1024)) + ' Ko' : (o / 1048576).toFixed(1).replace('.', ',') + ' Mo';
  }
  // v46 : icône de fichier par format (page cornée + bandeau coloré)
  var PD_FORMATS = {
    pdf: ['PDF', '#d93a3a'], png: ['PNG', '#3da08a'], jpg: ['JPG', '#3da08a'], jpeg: ['JPG', '#3da08a'],
    jpe: ['JPG', '#3da08a'], gif: ['GIF', '#3da08a'], heic: ['HEIC', '#3da08a'],
    doc: ['DOC', '#2a5ea9'], docx: ['DOC', '#2a5ea9'], xls: ['XLS', '#1f8a5b'], xlsx: ['XLS', '#1f8a5b'],
    csv: ['CSV', '#1f8a5b'], msg: ['MAIL', '#3b7bd6'], eml: ['MAIL', '#3b7bd6'], txt: ['TXT', '#7a98c5']
  };
  function pdIcone(ext) {
    var e = String(ext || '').toLowerCase(), f = PD_FORMATS[e] || [(e || 'DOC').slice(0, 4).toUpperCase(), '#7a98c5'];
    var lbl = f[0], c = f[1], fs = lbl.length > 3 ? 8 : 9.5;
    var motif = '';
    if (c === '#3da08a') motif = '<circle cx="12" cy="14" r="2.2" fill="' + c + '" opacity=".55"/><path d="M7 24l5-5 3 3 3-4 5 6z" fill="' + c + '" opacity=".55"/>';
    else if (lbl === 'MAIL') motif = '<rect x="7" y="11" width="16" height="11" rx="1.5" fill="none" stroke="' + c + '" stroke-width="1.6" opacity=".6"/><path d="M7.5 12l7.5 6 7.5-6" fill="none" stroke="' + c + '" stroke-width="1.6" opacity=".6"/>';
    else motif = '<path d="M8 12h14M8 16h14M8 20h10" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>';
    return '<svg class="pd-ic" viewBox="0 0 34 42" aria-hidden="true">'
      + '<path d="M3 1.5h20l9 9v28a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-35a2 2 0 0 1 2-2z" fill="#fff" stroke="#c9d7ea" stroke-width="1.5"/>'
      + '<path d="M23 1.5v7a2 2 0 0 0 2 2h7" fill="#eef3fa" stroke="#c9d7ea" stroke-width="1.5"/>'
      + motif
      + '<rect x="0" y="27" width="28" height="11" rx="2.5" fill="' + c + '"/>'
      + '<text x="14" y="35.2" text-anchor="middle" font-family="Nunito Sans,system-ui,sans-serif" font-size="' + fs + '" font-weight="800" fill="#fff">' + esc(lbl) + '</text>'
      + '</svg>';
  }
  function renderDocumentsTab() {
    if (ficheState.docs === undefined || ficheState.docsLoading) return PVO_CSS + '<div class="pa-vide">Chargement des documents…</div>';
    var d = ficheState.docs;
    if (!d) return PVO_CSS + '<div class="pa-vide">Les documents de ce véhicule n\'ont pas pu être chargés.</div>';
    var docs = d.documents || [];
    var note = d.masques ? '<div class="pd-note">' + d.masques + ' document' + (d.masques > 1 ? 's' : '') + ' confidentiel' + (d.masques > 1 ? 's' : '') + ' (CNI, RIB, passeport, feuille de marge, solde financement) réservé' + (d.masques > 1 ? 's' : '') + ' aux chefs des ventes et à leur hiérarchie.</div>' : '';
    if (!docs.length) return PVO_CSS + '<div class="pa-vide"><b>Aucun document associé à ce véhicule dans Planet VO².</b></div>' + note;
    var err = ficheState.docsErr ? '<div class="pd-err">' + esc(ficheState.docsErr) + '</div>' : '';
    return PVO_CSS + err + '<div class="pd-list">' + docs.map(function (x) {
      var meta = [x.depose_par ? 'Déposé par ' + x.depose_par : null, x.depose_le ? 'le ' + pvoDate(x.depose_le, { day: '2-digit', month: '2-digit', year: 'numeric' }) : null, pvoTaille(x.taille)].filter(Boolean).join(' · ');
      var ouvrable = x.disponible && x.chemin;
      var contenu = pdIcone(x.extension)
        + '<div class="pd-txt"><div class="pd-type">' + esc(x.type || 'Document') + '</div>'
        + '<div class="pd-nom">' + esc(x.nom || '') + '</div>'
        + (meta ? '<div class="pd-meta">' + esc(meta) + '</div>' : '') + '</div>';
      // v46 : toute la ligne ouvre le document
      return ouvrable
        ? '<button type="button" class="pd-doc" data-pd-chemin="' + esc(x.chemin) + '" title="Ouvrir le document">' + contenu + '<span class="pd-btn">Ouvrir</span></button>'
        : '<div class="pd-doc" title="Le document est en cours de copie depuis Planet VO²">' + contenu + '<span class="pd-att">Bientôt disponible</span></div>';
    }).join('') + '</div>' + note;
  }

  function bindPvoOnglets() {
    doc.querySelectorAll('[data-pa-filtre]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.stopPropagation(); ficheState.actFiltre = el.getAttribute('data-pa-filtre'); renderFichePopup(); });
    });
    doc.querySelectorAll('[data-pd-chemin]').forEach(function (el) {
      el.addEventListener('click', async function (e) {
        e.stopPropagation();
        var chemin = el.getAttribute('data-pd-chemin');
        var vue = doc.defaultView || window;
        var fen = vue.open('', '_blank');   // ouverte tout de suite : sinon bloquée comme fenêtre surgissante
        el.disabled = true;
        try {
          var r = await sb().storage.from('pvo-documents').createSignedUrl(chemin, 300);
          if (r.error || !r.data || !r.data.signedUrl) throw r.error || new Error('lien absent');
          if (fen) fen.location.href = r.data.signedUrl; else vue.open(r.data.signedUrl, '_blank');
          ficheState.docsErr = null;
        } catch (err) {
          if (fen) try { fen.close(); } catch (x) { }
          ficheState.docsErr = 'Ce document ne peut pas être ouvert pour le moment.';
          renderFichePopup();
        }
        el.disabled = false;
      });
    });
  }

  // ─────────────────────────────────────────── onglet Historique Autoviza (v28)
  var AV_CSS = '<style>'
    + '.av-wrap{display:flex;flex-direction:column;gap:12px}'
    + '.av-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12.5px;color:#7a8aa3}'
    + '.av-bar b{color:#1F4A85}'
    + '.av-btn{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #d7e2f0;background:#fff;color:#2a5ea9;border-radius:8px;padding:7px 13px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;text-decoration:none}'
    + '.av-btn:hover{border-color:#2a5ea9}'
    + '.av-btn.pri{background:#2a5ea9;border-color:#2a5ea9;color:#fff}'
    + '.av-btn.pri:hover{background:#1F4A85}'
    + '.av-frame{width:100%;height:68vh;min-height:420px;border:1px solid #e3ecf7;border-radius:10px;background:#f7faff}'
    + '.av-vide{border:1px dashed #cfe0f2;border-radius:12px;padding:20px;background:#f7faff;color:#1c2b45;font-size:13px;line-height:1.55}'
    + '.av-vide ol{margin:8px 0 14px 18px;padding:0}'
    + '.av-form{display:flex;gap:8px;flex-wrap:wrap}'
    + '.av-in{flex:1;min-width:260px;border:1.5px solid #d7e2f0;border-radius:8px;padding:8px 11px;font:inherit;font-size:13px;color:#1c2b45}'
    + '.av-in:focus{outline:none;border-color:#2a5ea9}'
    + '.av-msg{font-size:12.5px;color:#b23433}'
    + '.av-msg.ok{color:#2c7a68}'
    + '</style>';

  async function loadAutoviza(vin) {
    var c = sb(); if (!c || !vin) return;
    ficheState.avLoading = true;
    try {
      var r = await c.rpc('vo_autoviza_lire', { p_vin: vin });
      if (ficheState.vin !== vin) return;
      ficheState.av = (r && !r.error) ? (r.data || null) : null;
    } catch (e) { ficheState.av = null; }
    ficheState.avLoading = false;
    if (ficheState.tab === 'autoviza' && doc.getElementById('vo-fiche-overlay')) renderFichePopup();
  }

  function renderAutovizaTab() {
    if (ficheState.av === undefined || ficheState.avLoading) return AV_CSS + '<div class="av-vide">Chargement…</div>';
    var av = ficheState.av || {};
    var msg = ficheState.avMsg ? '<div class="av-msg' + (ficheState.avMsg.ok ? ' ok' : '') + '">' + esc(ficheState.avMsg.txt) + '</div>' : '';
    var form = '<div class="av-form"><input type="url" class="av-in" id="av-lien" placeholder="Lien du rapport Autoviza ou de l\'annonce La Centrale" value="">'
      + '<button type="button" class="av-btn pri" id="av-save">Enregistrer</button>'
      + (av.url_rapport || av.url_annonce ? '<button type="button" class="av-btn" id="av-cancel">Annuler</button>' : '') + '</div>';
    if (av.url_rapport && !ficheState.avEdit) {
      var qui = [av.saisi_par, av.saisi_le ? new Date(av.saisi_le).toLocaleDateString('fr-FR') : null].filter(Boolean).join(', le ');
      return AV_CSS + '<div class="av-wrap"><div class="av-bar"><span>Rapport public Autoviza' + (qui ? ' · lien ajouté par <b>' + esc(qui) + '</b>' : '') + '</span><span style="flex:1"></span>'
        + (av.url_annonce ? '<a class="av-btn" href="' + esc(av.url_annonce) + '" target="_blank" rel="noopener">Annonce La Centrale</a>' : '')
        + '<a class="av-btn" href="' + esc(av.url_rapport) + '" target="_blank" rel="noopener">Ouvrir dans un onglet</a>'
        + '<button type="button" class="av-btn" id="av-edit">Changer le lien</button></div>'
        + msg + '<iframe class="av-frame" src="' + esc(av.url_rapport) + '" loading="lazy" referrerpolicy="no-referrer" title="Rapport Autoviza"></iframe></div>';
    }
    var aide = av.url_annonce && !av.url_rapport
      ? '<p style="margin:0 0 10px">L\'annonce La Centrale est enregistrée, mais pas encore le rapport : <a class="av-btn" style="padding:4px 10px" href="' + esc(av.url_annonce) + '" target="_blank" rel="noopener">ouvrir l\'annonce</a></p>'
      : '';
    return AV_CSS + '<div class="av-wrap"><div class="av-vide">' + aide
      + '<b>Aucun rapport Autoviza enregistré pour ce véhicule.</b>'
      + '<ol><li>Ouvrez l\'annonce du véhicule sur La Centrale.</li>'
      + '<li>Cliquez sur le lien de l\'historique Autoviza du véhicule.</li>'
      + '<li>Copiez l\'adresse de la page du rapport et collez-la ci-dessous.</li></ol>'
      + 'Le rapport sera ensuite visible ici par tous les vendeurs.'
      + '<div style="margin-top:12px">' + form + '</div>' + msg + '</div></div>';
  }

  function bindAutoviza() {
    var ed = doc.getElementById('av-edit');
    if (ed) ed.addEventListener('click', function (e) { e.stopPropagation(); ficheState.avEdit = true; ficheState.avMsg = null; renderFichePopup(); });
    var ca = doc.getElementById('av-cancel');
    if (ca) ca.addEventListener('click', function (e) { e.stopPropagation(); ficheState.avEdit = false; ficheState.avMsg = null; renderFichePopup(); });
    var sv = doc.getElementById('av-save');
    if (sv) sv.addEventListener('click', async function (e) {
      e.stopPropagation();
      var inp = doc.getElementById('av-lien'); var lien = inp ? inp.value.trim() : '';
      if (!lien) { ficheState.avMsg = { ok: false, txt: 'Collez d\'abord un lien.' }; renderFichePopup(); return; }
      sv.disabled = true;
      try {
        var r = await sb().rpc('vo_autoviza_enregistrer', { p_vin: ficheState.vin, p_lien: lien });
        if (r.error) throw r.error;
        var d = r.data || {};
        if (!d.ok) { ficheState.avMsg = { ok: false, txt: d.erreur || 'Lien non reconnu.' }; }
        else {
          ficheState.av = d; ficheState.avEdit = false;
          ficheState.avMsg = d.url_rapport ? null : { ok: true, txt: 'Annonce enregistrée. Ajoutez maintenant le lien du rapport Autoviza.' };
        }
      } catch (err) { ficheState.avMsg = { ok: false, txt: 'Enregistrement impossible : ' + ((err && err.message) || err) }; }
      renderFichePopup();
    });
    var inp2 = doc.getElementById('av-lien');
    if (inp2) inp2.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var b = doc.getElementById('av-save'); if (b) b.click(); } });
  }

  function closeFichePopup() {
    var el = doc.getElementById('vo-fiche-overlay'); if (el) el.remove();
  }

  function renderFichePopup() {
    doc.querySelectorAll('#vo-fiche-overlay').forEach(function (o) { o.remove(); });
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
      + '#vo-fiche-overlay{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(31,74,133,.45);overflow:hidden}'
      // v46 : taille fixe — en-tête et onglets fixes, seul .vf-body défile
      + '#vo-fiche-modal{background:#fff;border-radius:18px;width:min(1080px,100%);height:min(860px,calc(100vh - 40px));display:flex;flex-direction:column;box-shadow:0 30px 80px rgba(31,74,133,.35);font-family:"Nunito Sans",system-ui,sans-serif;overflow:hidden;margin:auto}'
      + '#vo-fiche-modal>.vf-head,#vo-fiche-modal>.vf-tabs{flex:0 0 auto}'
      + '#vo-fiche-modal>.vf-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}'
      + '@media(max-width:600px){#vo-fiche-overlay{padding:8px}#vo-fiche-modal{height:calc(100vh - 16px);border-radius:14px}}'
      + '.vf-head{padding:18px 52px 12px 24px;border-bottom:1px solid #eef2f8;position:relative}'
      + '.vf-head-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}'
      + '.vf-title{font-size:26px;font-weight:800;color:#1F4A85;line-height:1.1}'
      + '.vf-sub{font-size:13px;color:#9bb3d1;font-weight:600;margin-top:3px}'
      + '.vf-head-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}'
      + '.vf-price{font-size:24px;font-weight:800;color:#1F4A85}'
      + '.vf-prix-av{margin-left:8px;font-size:14px;font-weight:700;color:#7a98c5}'
      + '.vf-baisse{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:#53bda7;color:#fff;font-size:13px;font-weight:700;white-space:nowrap}.vf-baisse b{font-weight:800;text-transform:uppercase;letter-spacing:.5px;font-size:11.5px}.vf-baisse svg{width:15px;height:15px}'
      + '.vf-status{padding:6px 14px;border-radius:999px;font-size:12px;font-weight:700}'
      + '.vf-status.dispo{background:#eaf7f3;color:#0f6e56;border:1px solid #9ad9c5}'
      + '.vf-status.cm{background:#fcebeb;color:#a32d2d;border:1px solid #f5a5a5}'
      + '.vf-close{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;border:1.5px solid #e2eaf5;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#7a98c5;flex:0 0 auto;transition:all .12s;z-index:10}'
      + '.vf-close:hover{background:#fcebeb;border-color:#e24b4a;color:#e24b4a}'
      + '.vf-pdf{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:#fff;color:#2a5ea9;font:inherit;font-size:13px;font-weight:700;border:1.5px solid #d6e2f2;cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all .12s}.vf-pdf:hover{border-color:#53bda7;color:#1F4A85}.vf-pdf:disabled{cursor:wait}.vf-pdf svg{width:15px;height:15px}'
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
      + '.vf-tabs{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.vf-tabs::-webkit-scrollbar{display:none}.vf-tab{white-space:nowrap;flex:0 0 auto}'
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
      + '.vf-apv-empty{padding:40px;text-align:center;color:#9bb3d1;font-size:13px;font-weight:600}'
      + '.vf-apv-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:none;border:0;border-radius:0;overflow:visible;margin-bottom:20px}'
      + '.vf-apv-kpi{background:#f5f8fc;padding:13px 15px;border-radius:8px}'
      + '.vf-apv-kpi-lbl{font-size:11.5px;color:#8ba3c0;font-weight:600;margin-bottom:5px}'
      + '.vf-apv-kpi-val{font-size:21px;font-weight:800;line-height:1.1;color:#1F4A85;font-variant-numeric:tabular-nums}'
      + '.vf-apv-kpi-note{font-size:11.5px;color:#a8bcd4;margin-top:3px}'
      + '.vf-apv-table{width:100%;border-collapse:collapse;font-size:12.5px;table-layout:fixed}'
      + '.vf-apv-table th{color:#54678a;font-weight:600;padding:0 10px 7px;text-align:left;font-size:11.5px;border-bottom:1.5px solid #d7e2f0}'
      + '.vf-apv-table td{padding:9px 10px;border-bottom:1px solid #f0f4fa;vertical-align:top}'
      + '.vf-apv-table tbody tr:hover td{background:#f9fbfe}'
      + '.vf-apv-table .c-date{width:82px;white-space:nowrap;color:#54678a;font-variant-numeric:tabular-nums}'
      + '.vf-apv-table .c-ref{width:150px}'
      + '.vf-apv-table .c-num{width:98px;text-align:right;color:#54678a;font-variant-numeric:tabular-nums;white-space:nowrap}'
      + '.vf-apv-table .c-tot{color:#1F4A85;font-weight:700}'
      + '.vf-apv-table .c-desc{color:#2e4260}'
      + '.vf-apv-or{display:block;font-weight:600;color:#2e4260;font-variant-numeric:tabular-nums}'
      + '.vf-apv-fact{display:block;font-size:11px;color:#8ba3c0;font-variant-numeric:tabular-nums;margin-top:1px}'
      + '.vf-apv-nonfact{display:block;font-size:11px;color:#c08b5a;margin-top:1px}'
      + '.vf-apv-zero{color:#c8d5e5}'
      + '.vf-apv-seul{color:#2e4260}'
      // Prestations repliees : une ligne sobre, la liste complete au clic.
      + '.vf-apv-det summary{cursor:pointer;color:#2a5ea9;font-weight:600;list-style:none;display:inline-flex;align-items:center;gap:5px}'
      + '.vf-apv-det summary::-webkit-details-marker{display:none}'
      + '.vf-apv-det summary::before{content:"";width:0;height:0;border-left:4px solid currentColor;border-top:3.5px solid transparent;border-bottom:3.5px solid transparent;transition:transform .12s}'
      + '.vf-apv-det[open] summary::before{transform:rotate(90deg)}'
      + '.vf-apv-det ul{margin:7px 0 2px;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:4px}'
      + '.vf-apv-det li{background:#f2f6fc;color:#54678a;font-size:11.5px;padding:2px 8px;border-radius:5px}'
      + '.vf-apv-annee td{background:#f4f8fd;color:#1F4A85;font-weight:700;font-size:11.5px;padding:5px 10px;border-bottom:1px solid #e3ecf7}'
      + '.vf-apv-avoir td{background:#fdf6f4}.vf-apv-avoir .c-tot{color:#b05a3c}'
      + '.vf-apv-table tfoot td{padding:11px 10px 0;border-top:1.5px solid #d7e2f0;font-weight:700;color:#1F4A85;font-size:13px;font-variant-numeric:tabular-nums}'
      + '.vf-apv-table tfoot td:first-child{text-align:left;color:#54678a;font-weight:600}'
      + '@media(max-width:700px){.vf-apv-kpis{grid-template-columns:1fr}.vf-apv-table .c-ref{width:120px}.vf-apv-table .c-num{width:78px}}'
      + '@media(max-width:860px){.vf-fiche{grid-template-columns:1fr}.vf-sections{grid-template-columns:1fr 1fr}}'
      + '@media(max-width:600px){.vf-sections{grid-template-columns:1fr}.vf-head{padding:12px 48px 10px 14px}.vf-head-top{flex-wrap:wrap;gap:8px}.vf-head-right{gap:6px;max-width:100%}.vf-title{font-size:16px;line-height:1.2}.vf-sub{font-size:11px}.vf-price{font-size:15px}.vf-status{font-size:10px;padding:3px 8px}.vf-like{font-size:11px;padding:5px 11px}.vf-pdf{font-size:11px;padding:4px 10px}.vf-body{padding:12px 14px}.vf-tabs{padding:0 14px}.vf-tab{padding:9px 12px;font-size:12px}.vf-chips{gap:6px;margin-top:8px}.vf-chip{padding:5px 9px;font-size:11px}}'
      // v47 : téléphone — la fiche défile en entier, onglets sur plusieurs lignes, collés en haut
      + '@media(max-width:600px){#vo-fiche-modal{overflow-y:auto;-webkit-overflow-scrolling:touch}'
      + '#vo-fiche-modal>.vf-body{flex:none;min-height:auto;overflow:visible}'
      + '#vo-fiche-modal>.vf-tabs{position:sticky;top:0;z-index:6;background:#fff;flex-wrap:wrap;overflow:visible;padding:2px 52px 2px 8px;box-shadow:0 4px 10px rgba(31,74,133,.08)}'
      + '.vf-tab{padding:9px 10px;font-size:12.5px;margin-bottom:0}'
      + '.vf-close{position:fixed;top:16px;right:16px;z-index:2001}}'
      + '</style>';

    // ── header ──
    var headHtml = '<div class="vf-head">'
      + '<button type="button" class="vf-close" id="vf-close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" width="16" height="16"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button>'
      + '<div class="vf-head-top">'
      + '<div><div class="vf-title">' + marque + ' ' + version + '</div>'
      + '<div class="vf-sub">' + noVo + (noImmat ? ' · ' + noImmat : '') + ' · ' + esc(vin) + (site ? ' · ' + site : '') + '</div></div>'
      + '<div class="vf-head-right">'
      + '<div class="vf-price">' + esc(prix) + (baisseDe(row) ? '<s class="vf-prix-av">' + esc(eur(baisseDe(row).prix_avant)) + '</s>' : '') + '</div>'
      + (baisseDe(row) ? '<span class="vf-baisse" title="' + esc(baisseTitre(baisseDe(row))) + '">' + IC_BAISSE + '<b>Baisse de prix</b> −' + esc(eur(baisseDe(row).baisse)) + ' TTC · ' + esc(baisseDepuis(baisseDe(row))) + '</span>' : '')
      + '<span class="vf-status ' + (isDisp ? 'dispo' : 'cm') + '">' + (isDisp ? 'Disponible à la vente' : 'Contremarqué') + '</span>'
      + '<button type="button" class="vf-pdf" id="vf-pdf" title="Fiche vitrine de ce VO (PDF)">' + IC.pdf + 'Fiche vitrine</button>'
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
      + vfTab('autoviza', 'Historique Autoviza', tab)
      + (S.pvoOnglets ? vfTab('activite', 'Activité', tab)
          + vfTab('documents', 'Documents' + (ficheState.docs && ficheState.docs.documents && ficheState.docs.documents.length ? ' (' + ficheState.docs.documents.length + ')' : ''), tab) : '')
      + '</div>';

    // ── body selon onglet ──
    var bodyHtml = '<div class="vf-body">' + renderFicheTab(row, vin, ca) + '</div>';
    if (tab === 'photos') bodyHtml = '<div class="vf-body">' + renderPhotosTab() + '</div>';
    if (tab === 'apv') bodyHtml = '<div class="vf-body">' + renderApvTab() + '</div>';
    if (tab === 'autoviza') bodyHtml = '<div class="vf-body">' + renderAutovizaTab() + '</div>';
    if (tab === 'activite') bodyHtml = '<div class="vf-body">' + (S.pvoOnglets === false ? renderFicheTab(row, vin, ca) : renderActiviteTab()) + '</div>';
    if (tab === 'documents') bodyHtml = '<div class="vf-body">' + (S.pvoOnglets === false ? renderFicheTab(row, vin, ca) : renderDocumentsTab()) + '</div>';

    // ── assemblage ──
    var overlay = doc.createElement('div');
    overlay.id = 'vo-fiche-overlay';
    overlay.innerHTML = CSS + '<div id="vo-fiche-modal">' + headHtml + tabsHtml + bodyHtml + '</div>';
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) closeFichePopup(); });
    doc.body.appendChild(overlay);

    // bindings
    doc.getElementById('vf-close').addEventListener('click', closeFichePopup);
    var pdfBtn = doc.getElementById('vf-pdf');
    if (pdfBtn) pdfBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var r = ficheState.row; if (!r) return;
      generatePosters(pdfBtn, TEMPLATE_FICHE, 'fiche_vitrine_' + (r.NUMERO_POLICE || r.VIN) + '_', [r]);
    });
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
        if (ficheState.tab === 'autoviza' && ficheState.av === undefined && !ficheState.avLoading) loadAutoviza(ficheState.vin);
        if (ficheState.tab === 'activite' && ficheState.act === undefined && !ficheState.actLoading) loadActivitePvo(ficheState.vin);
        if (ficheState.tab === 'documents' && ficheState.docs === undefined && !ficheState.docsLoading) loadDocumentsPvo(ficheState.vin);
        ficheState.docsErr = null;
        renderFichePopup();
      });
    });
    bindAutoviza();
    bindPvoOnglets(); // v45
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
    try { wwLib.wwVariable.updateValue(VAR_FICHE_VO, row); } catch (e) { }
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
    const COLLECTION_USERCONNECTED = 'e6331054-02e1-4f9d-b737-753455040b93';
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

    let userConnected = (((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser); if (Array.isArray(userConnected)) userConnected = userConnected[0]; userConnected = userConnected || {};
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
          .in('status', ['draft', 'propale'])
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
        // (client déjà écrit dans SELECTED_CLIENT_VAR_ID -> fiche-shell recharge ; workflow WeWeb supprimé)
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
        // v23 : création suivie One Data + BACS (oropra-bacs-client). Repli sur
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
      // v24 : le bouton reste verrouillé (rouge) tant que BACS n'est pas ouvert sur ce poste.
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
      vfRow('N° de police', esc(row.NUMERO_POLICE || '-')) +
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
      vfRow('Lieu', esc(row.LIEU_STOCKAGE_Codifie || '-')) +
      vfRow('Emplacement', esc(row.DETAIL_STOCKAGE_Codifie || '-')) +
      vfRow('Canal PVO²', esc(libCanaux(row))) +
      vfRow('Commentaire PVO²', row.PVO_COMMENTAIRE ? '<span style="white-space:pre-line">' + esc(row.PVO_COMMENTAIRE) + '</span>' : '-') +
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
      S.photoCache[vin] = ficheState.photos; // stocke en cache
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

  // v17 : chargement differe. Lance pendant la construction de la popup, il la
  // redessinait de l'interieur : deux popups empilees (croix inerte, 2 clics dehors).
  function renderApvTab() { return hvRenderTab(ficheState, function () { if (!ficheState.apvLoading) { ficheState.apvLoading = true; var v = ficheState.vin; setTimeout(function () { ficheState.apvLoading = false; if (ficheState.vin === v && doc.getElementById('vo-fiche-overlay')) loadApv(v); }, 0); } }); }

  // Une ligne sobre repliee, la liste complete au clic. <details> est natif :
  // pas de gestionnaire d'evenement a recabler apres chaque rendu.
  function apvPrestations(items) {
    if (!items.length) return '<span class="vf-apv-zero">—</span>';
    if (items.length === 1) return '<span class="vf-apv-seul">' + esc(items[0]) + '</span>';
    return '<details class="vf-apv-det">'
      + '<summary>' + items.length + ' prestations</summary>'
      + '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      + '</details>';
  }

  // Un repere lisible : « il y a 5 jours », « il y a 8 mois ».
  function ecartDepuis(iso) {
    var d = new Date(String(iso).slice(0, 10));
    if (isNaN(d)) return '';
    var jours = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (jours < 0) return '';
    if (jours === 0) return 'aujourd\'hui';
    if (jours === 1) return 'hier';
    if (jours < 31) return 'il y a ' + jours + ' jours';
    var mois = Math.round(jours / 30.4);
    if (mois < 24) return 'il y a ' + mois + ' mois';
    return 'il y a ' + Math.floor(mois / 12) + ' ans';
  }

  var MOIS_FR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin',
                 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  function fmtDateLong(iso) {
    var p = String(iso).slice(0, 10).split('-');
    if (p.length !== 3) return String(iso);
    return Number(p[2]) + ' ' + MOIS_FR[Number(p[1]) - 1] + ' ' + p[0];
  }

  function apvKpi(lbl, val, note) {
    return '<div class="vf-apv-kpi">'
      + '<div class="vf-apv-kpi-lbl">' + esc(lbl) + '</div>'
      + '<div class="vf-apv-kpi-val">' + val + '</div>'
      + (note ? '<div class="vf-apv-kpi-note">' + esc(note) + '</div>' : '')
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


  // ─────────────────────────────────────────────────────────── contremarque (lazy)
  function pick(o, keys) { for (var i = 0; i < keys.length; i++) { var v = o ? o[keys[i]] : null; if (v != null && v !== '') return v; } return null; }
  async function loadCM(vin, idcm) {
    if (S.cmCache[vin]) return S.cmCache[vin];
    var out = { txt: 'Contremarqué' };
    var c = sb(); if (!c) { S.cmCache[vin] = out; return out; }
    try {
      var cm = null;
      if (notEmpty(idcm)) { var r1 = await c.from('CONTRE_MARQUE').select('*').eq('ID_CM', idcm).limit(1); if (r1.error) console.warn('[vo] CM byId', r1.error); cm = r1.data && r1.data[0]; }
      if (!cm && notEmpty(vin)) { var r2 = await c.from('CONTRE_MARQUE').select('*').eq('VIN', vin).order('DATE_CM', { ascending: false }).limit(1); if (r2.error) console.warn('[vo] CM byVin', r2.error); cm = r2.data && r2.data[0]; }
      if (cm) {
        var date = pick(cm, ['DATE_CM', 'date_cm', 'Date_CM']);
        var uid_ = pick(cm, ['ID_USER_CM', 'id_user_cm']);
        var cid_ = pick(cm, ['ID_CLIENT_CM', 'id_client_cm']);
        var who = '', forWho = '';
        if (uid_ != null) { var u = await c.from('USER').select('*').eq('ID_User', uid_).limit(1); if (u.error) console.warn('[vo] USER', u.error); var ur = u.data && u.data[0]; if (ur) who = pick(ur, ['nomComplet', 'NomComplet']) || [pick(ur, ['prenom', 'PRENOM']), pick(ur, ['nom', 'NOM'])].filter(Boolean).join(' '); }
        if (cid_ != null) { var cl = await c.from('CLIENT').select('*').eq('IDVu', cid_).limit(1); if (cl.error) console.warn('[vo] CLIENT', cl.error); var cr = cl.data && cl.data[0]; if (cr) forWho = pick(cr, ['nom_complet', 'nomComplet']) || [pick(cr, ['CIVILITE', 'Civilite']), pick(cr, ['PRENOM', 'Prenom']), pick(cr, ['NOM', 'Nom'])].filter(Boolean).join(' ') || pick(cr, ['nom']); }
        out.txt = 'Contremarqué' + (date ? ' le ' + fmtDateFR(date) : '') + (who ? ' par ' + who : '') + (forWho ? ' pour ' + forWho : '');
      } else {
        console.warn('[vo] contremarque introuvable', { vin: vin, idcm: idcm });
      }
    } catch (e) { console.warn('[vo] loadCM', e); }
    S.cmCache[vin] = out;
    return out;
  }

  // ─────────────────────────────────────────────────────────── chargement données
  async function loadAll() {
    var c = sb(); if (!c) return [];
    var size = 1000;
    // v16 : historique véhicule disponible ? (picto clé : bleu si au moins une facture)
    var histoP = c.rpc('vo_historique_nb').then(function (hq) {
      if (hq.error) throw hq.error;
      S.histo = {}; (hq.data || []).forEach(function (x) { S.histo[x.vin] = x.nb; });
      majPictosHisto();
    }).catch(function (e) { console.warn('[vo] vo_historique_nb', e); S.histo = null; });
    // v40 : baisses de prix (15 jours) — la liste ne les attend pas.
    chargerBaisses(c);
    // v19 : tri sur le VIN (sans tri, les pages pouvaient se recouvrir ou omettre
    // des vehicules) ; 1re page avec le total, les suivantes en parallele.
    var cols = S.cols || COLS;
    // v22 : plus de count 'exact' (une evaluation complete de la vue en plus).
    // Pages 1 et 2 en parallele, puis la suite tant qu'une page revient pleine.
    var page = function (from) { return c.from('v_liste_vo').select(cols).order('VIN').range(from, from + size - 1); };
    var duo = await Promise.all([page(0), page(size)]);
    // v21 : base sans NUMERO_POLICE (migration pas encore passee) -> on recharge sans.
    if (duo[0].error && cols !== COLS_BASE && /NUMERO_POLICE/i.test(duo[0].error.message || '')) {
      console.warn('[vo] NUMERO_POLICE absent de v_liste_vo, chargement sans');
      S.cols = cols = COLS_BASE;
      duo = await Promise.all([page(0), page(size)]);
    }
    if (duo[0].error) { S.error = duo[0].error.message || String(duo[0].error); return []; }
    var all = duo[0].data || [];
    if ((duo[0].data || []).length === size) {
      if (duo[1].error) { S.error = duo[1].error.message || String(duo[1].error); }
      else {
        var lot = duo[1].data || [];
        all = all.concat(lot);
        for (var from = 2 * size; lot.length === size && from < 20000; from += size) {
          var res = await page(from);
          if (res.error) { S.error = res.error.message || String(res.error); break; }
          lot = res.data || [];
          all = all.concat(lot);
        }
      }
    }
    // v25 : on n'attend plus histoP (cf. majPictosHisto).
    return all;
  }
  // RESEAU / AFFAIRE / SITE du site sélectionné via la table SITE (référentiel).
  async function resolveDefaults() {
    var api = siteApi();
    var id = api && api.getSiteId && api.getSiteId();
    if (id != null) {
      try { var c = sb(); if (c) { var r = await c.from('SITE').select('SITE,AFFAIRE,RESEAU').eq('ID_SITE', id).limit(1); var s = r.data && r.data[0]; if (s) return { reseau: s.RESEAU, affaire: s.AFFAIRE, site: s.SITE }; } } catch (e) { }
    }
    // fallback : nom du site (oropraSite) -> 1ère ligne du stock
    var sites = (api && api.getSites && api.getSites()) || [];
    var so = sites.find(function (x) { return String(x.id_site) === String(id); }) || {};
    var name = so.site || so.SITE || null;
    if (name) { var hit = S.raw.find(function (r) { return r.SITE === name; }); if (hit) return { reseau: hit.RESEAU, affaire: hit.AFFAIRE, site: hit.SITE }; }
    return {};
  }

  // ─────────────────────────────────────────────────────────── filtrage / tri
  function passFilters(r) {
    var f = S.f;
    if (f.baisse && !baisseDe(r)) return false;   // v40
    if (f.reseau && r.RESEAU !== f.reseau) return false;
    if (f.affaire && r.AFFAIRE !== f.affaire) return false;
    if (f.site && r.SITE !== f.site) return false;
    if (f.societe && r.SOCIETE !== f.societe) return false;
    if (f.pointVente && r.POINT_VENTE !== f.pointVente) return false;
    if (f.marque && r.MARQUE_DMS !== f.marque) return false;
    if (f.modele && r.MODELE_FAMILLE !== f.modele) return false;
    if (f.version && r.VERSION_EUROTAX !== f.version) return false;
    if (f.label && r.LABEL_Codifie !== f.label) return false;
    if (f.stockage && r.LIEU_STOCKAGE_Codifie !== f.stockage) return false;
    if (f.carrosserie && r.CARROSSERIE_EUROTAX !== f.carrosserie) return false;
    if (f.carburant && r.CARBURANT_DMS !== f.carburant) return false;
    if (f.boite && r.BOITEV_EUROTAX !== f.boite) return false;

    if (f.photos != null && hasPhoto(r) !== f.photos) return false;
    if (f.contremarque != null && contremarque(r) !== f.contremarque) return false;
    if (f.eurotax != null && (String(r.NATCODE_SELECTED) === 'true') !== f.eurotax) return false;
    if (f.infomediaire != null && notEmpty(r.INFOMEDIAIRE_Codifie) !== f.infomediaire) return false;
    if (f.tvaRecup != null && (String(r.CODETVA) === '1') !== f.tvaRecup) return false;
    if (f.pretVente != null && (r.PRET_A_LA_VENTE === 'O') !== f.pretVente) return false;
    if (f.destination && destination(r) !== f.destination) return false;

    var p = num(r.PVENTE); if (f.prixMin != null && (p == null || p < f.prixMin)) return false; if (f.prixMax != null && (p == null || p > f.prixMax)) return false;
    var mil = num(r.MIL); if (f.milMin != null && (mil == null || mil < f.milMin)) return false; if (f.milMax != null && (mil == null || mil > f.milMax)) return false;
    var km = num(r.KMS); if (f.kmsMin != null && (km == null || km < f.kmsMin)) return false; if (f.kmsMax != null && (km == null || km > f.kmsMax)) return false;
    var co2 = num(r.TAUX_CO2); if (f.co2Min != null && (co2 == null || co2 < f.co2Min)) return false; if (f.co2Max != null && (co2 == null || co2 > f.co2Max)) return false;
    if (f.nbjMin != null || f.nbjMax != null) { var nb = nbjDays(r); if (f.nbjMin != null && (nb == null || nb < f.nbjMin)) return false; if (f.nbjMax != null && (nb == null || nb > f.nbjMax)) return false; }

    // v49 : chaque mot cherché doit commencer un mot de la désignation / marque / modèle
    //   (« UX » ne ramène plus les finitions « Luxe » ni les Hilux) ; dans les
    //   identifiants (n° VO, police, VIN), recherche partielle dès 3 caractères.
    if (notEmpty(S.search)) {
      var qs = S.search.toLowerCase().trim(); var ids = [r.NO_VO, r.NUMERO_POLICE, r.VIN].join(' ').toLowerCase();
      if (!(qs.length >= 3 && ids.indexOf(qs) !== -1)) {
        var sep = /[\s\/(),\-]+/g; var mots = ' ' + [designation(r), r.MARQUE_DMS, r.MODELE_DMS, r.DESIGNATION_DMS, ids].join(' ').toLowerCase().replace(sep, ' ');
        var tq = qs.replace(sep, ' ').trim().split(' ');
        for (var ti = 0; ti < tq.length; ti++) { if (mots.indexOf(' ' + tq[ti]) === -1 && !(tq[ti].length >= 3 && ids.indexOf(tq[ti]) !== -1)) return false; }
      }
    }
    if (notEmpty(S.immat)) { var qi = S.immat.toLowerCase().replace(/[\s-]/g, ''); var im = String(r.NO_IMMAT || '').toLowerCase().replace(/[\s-]/g, ''); if (im.indexOf(qi) === -1) return false; }
    return true;
  }
  // v26 : n° de police ; a defaut, le n° DBS en grise.
  function policeHtml(r) {
    if (notEmpty(r.NUMERO_POLICE)) return '<span class="vo-novo">' + esc(r.NUMERO_POLICE) + '</span>';
    if (notEmpty(r.NO_VO)) return '<span class="vo-novo" style="color:#9bb3d1;font-weight:600" title="Pas de n° de police dans DBS — n° de véhicule DBS">' + esc(r.NO_VO) + '</span>';
    return '-';
  }
  function sortVal(r, key) {
    switch (key) {
      case 'NBJ': return nbjDays(r) == null ? -1 : nbjDays(r);
      // v26 : tri numerique ; sans n° de police, en fin de liste
      case 'NUMERO_POLICE': return num(r.NUMERO_POLICE) == null ? -1 : num(r.NUMERO_POLICE);
      case 'PVENTE': return num(r.PVENTE) == null ? -1 : num(r.PVENTE);
      case 'PA_HT_TTC': return num(r.PA_HT_TTC) == null ? -1 : num(r.PA_HT_TTC);
      case 'KMS': return num(r.KMS) == null ? -1 : num(r.KMS);
      case 'CV_DMS': return num(r.CV_DMS) == null ? -1 : num(r.CV_DMS);
      case 'TAUX_CO2': return num(r.TAUX_CO2) == null ? -1 : num(r.TAUX_CO2);
      case 'D_1MEC': return String(r.D_1MEC || '');
      case 'CRITAIR': return critairNum(r);
      case 'DESIGN': return designation(r).toLowerCase();
      case 'GAR': return num(r.CODE_GARANTIE) == null ? -1 : num(r.CODE_GARANTIE);
      default: return String(r[key] || '').toLowerCase();
    }
  }
  function filtered() {
    var arr = S.raw.filter(passFilters);
    var k = S.sortKey, dir = S.sortDir === 'asc' ? 1 : -1;
    arr.sort(function (a, b) { var va = sortVal(a, k), vb = sortVal(b, k); if (va < vb) return -1 * dir; if (va > vb) return 1 * dir; return 0; });
    return arr;
  }
  function distinct(field, base) { var set = {}; (base || S.raw).forEach(function (r) { if (notEmpty(r[field])) set[r[field]] = 1; }); return Object.keys(set).sort(function (a, b) { return a.localeCompare(b, 'fr'); }); }
  function activeFilterCount() { var f = S.f, n = 0; for (var k in f) if (f[k] != null) n++; return n; }

  // ─────────────────────────────────────────────────────────── sélection
  function selVins() { return Object.keys(S.sel).filter(function (v) { return S.sel[v]; }); }
  function selCount() { return selVins().length; }
  function selectedRows() { return S.raw.filter(function (r) { return S.sel[r.VIN]; }); }
  function toggleSel(vin, on) { if (on) S.sel[vin] = true; else delete S.sel[vin]; }

  // ─────────────────────────────────────────────────────────── icônes
  var IC = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    rss: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>',
    photos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><circle cx="7.5" cy="15.5" r="1"/><circle cx="16.5" cy="15.5" r="1"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="18" x2="13" y2="18"/></svg>',
    xls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>'
  };
  var LOGO = {
    pdf: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#E94335" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path fill="#B53024" d="M14 2v6h6z"/><path fill="#fff" d="M8 13h1.5a1.5 1.5 0 0 0 0-3H7v5h1v-2zm0-2h1.5a.5.5 0 0 1 0 1H8zm4 4V10h1.5a2.5 2.5 0 0 1 0 5zm1-1h.5a1.5 1.5 0 0 0 0-3H12zm4-4h2v1h-2v1h1.5v1H17v2h-1v-5z"/></svg>',
    xls: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#107C41"/><path fill="#fff" d="M7 8l2.5 4L7 16h1.8l1.7-2.8L12.2 16H14l-2.5-4L14 8h-1.8l-1.7 2.8L8.8 8z"/><path fill="#fff" d="M15 8h1.2v6.8H19V16h-4z"/></svg>'
  };

  // ─────────────────────────────────────────────────────────── CSS
  var STYLE = '<style id="vo-css">'
    + '#stockvo-root{font-family:"Nunito Sans",system-ui,sans-serif;color:#1F4A85;width:100%}'
    + '#stockvo-root *{box-sizing:border-box}'
    + '.vo-wrap{padding:4px 2px 40px}'
    + '.vo-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:4px 4px 16px}'
    + '.vo-title{font-size:26px;font-weight:800;letter-spacing:-.5px;line-height:1.1}'
    + '.vo-sub{font-size:13px;color:#7a98c5;margin-top:2px}'
    + '.vo-count{font-size:13px;font-weight:700;color:#2a5ea9;background:#eef4fc;padding:6px 12px;border-radius:20px;white-space:nowrap}'
    + '.vo-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid #e8eef7;border-radius:16px;padding:12px;box-shadow:0 6px 20px rgba(31,74,133,.05)}'
    + '.vo-field{position:relative;flex:1 1 240px;min-width:170px}'
    + '.vo-field svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:#9bb3d1;pointer-events:none}'
    + '.vo-field input{width:100%;border:1.5px solid #e2eaf5;border-radius:11px;padding:11px 12px 11px 38px;font:inherit;font-size:14px;color:#1F4A85;outline:none;transition:border .15s}'
    + '.vo-field input:focus{border-color:#53bda7}.vo-field input::placeholder{color:#9bb3d1}'
    + '.vo-immat{flex:0 1 170px}'
    + '.vo-bar .vo-qsel{flex:0 1 180px;width:auto;min-width:140px;padding:10px 11px;border-radius:11px;font-size:14px}'
    + '@media(max-width:520px){.vo-bar .vo-qsel{flex:1 1 40%}}'
    + '.vo-btn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid #d6e2f2;background:#fff;color:#2a5ea9;font:inherit;font-size:14px;font-weight:700;padding:10px 16px;border-radius:11px;cursor:pointer;transition:all .15s;white-space:nowrap}'
    + '.vo-btn:hover{border-color:#53bda7;color:#1F4A85}.vo-btn svg{width:16px;height:16px}'
    + '.vo-btn.primary{border:none;background:#2a5ea9;color:#fff}.vo-btn.primary:hover{background:#1F4A85;color:#fff}'
    + '.vo-btn.ghost{border:none;background:transparent;color:#7a98c5}.vo-btn.ghost:hover{color:#e24b4a}'
    + '.vo-btn.vo-btn-fiche{padding:7px 12px;font-size:13px;border-radius:9px}'
    + '.vo-btn .vo-fbadge{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#53bda7;color:#fff;font-size:10px;font-weight:800;display:inline-flex;align-items:center;justify-content:center}'
    + '.vo-toggle{display:flex;align-items:center;gap:9px;margin-left:auto;font-size:13px;font-weight:700;color:#7a98c5}'
    + '.vo-switch{position:relative;width:46px;height:26px;border-radius:14px;background:#d8e2f0;cursor:pointer;transition:background .2s;flex:0 0 auto}'
    + '.vo-switch.on{background:#53bda7}.vo-switch::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:left .2s}.vo-switch.on::after{left:23px}'
    + '.vo-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 4px 4px;min-height:2px}'
    + '.vo-chip{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1.5px solid #e2eaf5;color:#2a5ea9;font-size:12.5px;font-weight:700;padding:6px 8px 6px 12px;border-radius:20px}'
    + '.vo-chip b{font-weight:800}'
    + '.vo-chip .vo-cx{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:#f0f4fa;color:#7a98c5;cursor:pointer;transition:all .15s}'
    + '.vo-chip .vo-cx:hover{background:#e24b4a;color:#fff}.vo-chip .vo-cx svg{width:9px;height:9px}'
    + '.vo-chip-clear{cursor:pointer;color:#9bb3d1;font-size:12px;font-weight:700;text-decoration:underline;padding:6px 4px}'
    + '.vo-state{padding:60px 20px;text-align:center;color:#9bb3d1;font-size:15px;font-weight:600}'
    + '.vo-spin{width:30px;height:30px;border:3px solid #e2eaf5;border-top-color:#53bda7;border-radius:50%;animation:vospin .8s linear infinite;margin:0 auto 14px}@keyframes vospin{to{transform:rotate(360deg)}}'
    + '.vo-chk{width:16px;height:16px;cursor:pointer;accent-color:#2a5ea9;flex:0 0 auto}'
    // barre de sélection
    + '.vo-selbar{display:flex;align-items:center;gap:14px;background:#eef4fc;border:1px solid #cfe0f5;border-radius:14px;padding:10px 16px;margin:16px 0 0}'
    + '.vo-selbar-n{font-size:14px;font-weight:700;color:#2a5ea9}.vo-selbar-n b{font-weight:800}'
    + '.vo-selbar-acts{display:flex;align-items:center;gap:10px;margin-left:auto;flex-wrap:wrap}'
    + '.vo-logo{background:none;border:none;padding:3px;cursor:pointer;line-height:0;border-radius:10px;position:relative;z-index:1;transition:transform .12s,background .12s}'
    + '.vo-logo:hover{background:#fff;transform:translateY(-1px);box-shadow:0 4px 12px rgba(31,74,133,.15)}'
    + '.vo-logo svg{width:34px;height:34px;display:block;pointer-events:none}.vo-logo:disabled{opacity:.45;cursor:default;transform:none;box-shadow:none}.vo-logo[aria-busy]{opacity:1;cursor:wait}'
    + '.vo-tip{position:fixed;z-index:2000;max-width:280px;background:#1F4A85;color:#fff;font-size:12px;font-weight:600;line-height:1.45;padding:8px 11px;border-radius:9px;box-shadow:0 8px 24px rgba(31,74,133,.3);pointer-events:none;opacity:0;transition:opacity .12s}'
    // pager
    + '.vo-pager{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}'
    + '.vo-pager.top{margin:16px 2px 0}'
    + '.vo-pg{min-width:36px;height:36px;padding:0 10px;border:1.5px solid #e2eaf5;background:#fff;color:#2a5ea9;font:inherit;font-size:13px;font-weight:700;border-radius:10px;cursor:pointer;transition:all .15s}'
    + '.vo-pg:hover{border-color:#53bda7}.vo-pg.on{background:#2a5ea9;color:#fff;border-color:#2a5ea9}.vo-pg:disabled{opacity:.4;cursor:default}.vo-pg-dots{color:#9bb3d1;padding:0 4px}'
    // tableau
    + '.vo-tablewrap{margin-top:12px;background:#fff;border:1px solid #e8eef7;border-radius:16px;overflow:auto;box-shadow:0 6px 20px rgba(31,74,133,.05)}'
    + '.vo-table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px;min-width:1400px}'
    + '.vo-table th{position:sticky;top:0;background:#f7faff;color:#7a98c5;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;text-align:left;padding:13px 12px;border-bottom:1px solid #e8eef7;white-space:nowrap;z-index:2}'
    + '.vo-table th.vo-sortable{cursor:pointer;user-select:none}.vo-table th.vo-sortable:hover{color:#2a5ea9}'
    + '.vo-table th .vo-arrow{opacity:.6;font-size:9px;margin-left:3px}'
    + '.vo-table td{padding:9px 12px;border-bottom:1px solid #f1f5fb;white-space:nowrap;vertical-align:middle;background:#fff}'
    + '.vo-table tbody tr:last-child td{border-bottom:none}'
    + '.vo-table tbody tr:hover td{background:#fafcff}'
    + '.vo-table td.vo-frz{position:sticky;z-index:1}'
    + '.vo-table th.vo-frz{position:sticky;z-index:3}'
    + '.vo-table .vo-frz-last{box-shadow:6px 0 8px -6px rgba(31,74,133,.18)}'
    + '.vo-infos{display:flex;align-items:center;gap:5px}'
    + '.vo-iact{display:inline-flex;align-items:center;justify-content:center;width:27px;height:27px;border-radius:8px;cursor:pointer;color:#7a98c5;transition:all .15s;flex:0 0 auto}'
    + '.vo-iact svg{width:15px;height:15px}'
    + '.vo-iact.eye{color:#53bda7}.vo-iact.eye:hover{background:#e7f6f1}'
    + '.vo-iact.globe:hover{background:#eef4fc;color:#2a5ea9}.vo-iact.photos:hover{background:#eef4fc;color:#2a5ea9}'
    + '.vo-iact.rss{color:#cdd9ea;cursor:default}.vo-iact.disabled{opacity:.3;cursor:default}'
    + '.vo-iact.histo{color:#2a5ea9}.vo-iact.histo:hover{background:#eef4fc;color:#1F4A85}'
    + '.vo-iact.web{color:#e39a1c}.vo-iact.web:hover{background:#fdf4e3;color:#c47f0c}'
    + '.vo-iact.cam{color:#2a5ea9}.vo-iact.cam:hover{background:#eef4fc;color:#1F4A85}'
    + '.vo-iact.histo.disabled,.vo-iact.web.disabled,.vo-iact.cam.disabled{color:#9bb3d1;background:none}'
    + '.vo-thumb-wrap{display:inline-flex;flex:0 0 auto}'
    + '.vo-thumb{width:46px;height:32px;border-radius:6px;object-fit:cover;background:#eef2f8}'
    + '.vo-thumb-ph{width:46px;height:32px;border-radius:6px;background:#eef2f8;display:flex;align-items:center;justify-content:center;color:#c0cee0}.vo-thumb-ph svg{width:20px;height:20px}'
    + '.vo-dot{width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;position:relative;cursor:default}'
    + '.vo-dot.green{background:#e7f6f1}.vo-dot.green::after{content:"";width:9px;height:9px;border-radius:50%;background:#2bb673}'
    + '.vo-dot.red{background:#fcebeb;cursor:default}.vo-dot.red::after{content:"";width:9px;height:9px;border-radius:50%;background:#e24b4a}'
    + '.vo-novo{font-weight:800;color:#1F4A85}.vo-link{color:#2a5ea9;font-weight:600}'
    + '.vo-pa{color:#9a6b00;font-weight:700}'
    + '.vo-ca{display:inline-flex;align-items:center;gap:5px;font-weight:800;font-size:12px}.vo-ca i{width:9px;height:9px;border-radius:50%;display:inline-block}'
    // cartes
    + '.vo-grid{margin-top:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}'
    + '.vo-card{background:#fff;border:1px solid #e8eef7;border-radius:16px;overflow:hidden;box-shadow:0 6px 20px rgba(31,74,133,.05);transition:transform .15s,box-shadow .15s;display:flex;flex-direction:column}'
    + '.vo-card:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(31,74,133,.12)}'
    + '.vo-card.sel{outline:2px solid #2a5ea9;outline-offset:-2px}'
    + '.vo-card-img{position:relative;width:100%;aspect-ratio:16/10;background:#eef2f8;overflow:hidden}'
    + '.vo-card-img img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.vo-card-img .vo-ph{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#c0cee0}.vo-card-img .vo-ph svg{width:56px;height:56px}'
    + '.vo-card-acts{position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between}'
    + '.vo-card-acts .vo-grp{display:flex;align-items:center;gap:6px}'
    + '.vo-card-acts .vo-iact{background:rgba(255,255,255,.92);backdrop-filter:blur(4px);box-shadow:0 2px 6px rgba(0,0,0,.12)}'
    + '.vo-cardchk{width:18px;height:18px;accent-color:#2a5ea9;cursor:pointer;background:#fff;border-radius:4px}'
    + '.vo-card-ca{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.94);backdrop-filter:blur(4px);padding:4px 9px;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,.1)}'
    + '.vo-card-body{padding:13px 15px 15px;display:flex;flex-direction:column;gap:9px;flex:1}'
    + '.vo-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}'
    + '.vo-card-name{font-size:15px;font-weight:800;line-height:1.2}.vo-card-name .vo-vers{display:block;font-size:12px;font-weight:600;color:#7a98c5;margin-top:1px}'
    + '.vo-card-price{font-size:17px;font-weight:800;color:#53bda7;white-space:nowrap}'
    + '.vo-card-pa{font-size:11.5px;color:#9a6b00;font-weight:700;margin-top:1px}'
    + '.vo-card-site{font-size:12px;color:#2a5ea9;font-weight:700}'
    + '.vo-card-meta{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;font-size:12px;color:#54678a;border-top:1px solid #f1f5fb;padding-top:9px}.vo-card-meta b{color:#1F4A85;font-weight:700}'
    + '.vo-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto}.vo-card-foot .vo-meta-s{font-size:11.5px;color:#9bb3d1;font-weight:700}'
    // modal filtre
    + '.vo-modal-bg{position:fixed;inset:0;background:rgba(31,74,133,.45);z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px}'
    + '.vo-modal{background:#f7faff;border-radius:20px;width:1080px;max-width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px rgba(31,74,133,.35)}'
    + '.vo-modal-head{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;background:#fff;border-bottom:1px solid #e8eef7}.vo-modal-head h3{font-size:18px;font-weight:800;margin:0}'
    + '.vo-modal-x{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;cursor:pointer;color:#7a98c5;transition:all .15s}.vo-modal-x:hover{background:#f0f4fa;color:#e24b4a}.vo-modal-x svg{width:18px;height:18px}'
    + '.vo-modal-body{padding:18px 22px;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}'
    + '.vo-fcol{display:flex;flex-direction:column;gap:12px}'
    + '.vo-fsec{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#fff;padding:9px 12px;border-radius:10px;text-align:center}.vo-fsec.b{background:#2a5ea9}.vo-fsec.g{background:#53bda7}.vo-fsec.o{background:#fac055;color:#5a3d05}'
    + '.vo-lab{font-size:11px;font-weight:700;color:#7a98c5;margin:2px 2px -4px}'
    + '.vo-sel{width:100%;border:1.5px solid #e2eaf5;border-radius:10px;padding:9px 11px;font:inherit;font-size:13px;color:#1F4A85;background:#fff;outline:none;cursor:pointer}.vo-sel:focus{border-color:#53bda7}'
    + '.vo-tri{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1.5px solid #e2eaf5;border-radius:10px;padding:8px 11px}'
    + '.vo-tri-lab{font-size:12.5px;font-weight:700;color:#54678a}.vo-tri-opts{display:flex;gap:3px}'
    + '.vo-tri-opt{font-size:11.5px;font-weight:700;color:#7a98c5;padding:4px 9px;border-radius:7px;cursor:pointer;transition:all .12s}.vo-tri-opt.on{background:#2a5ea9;color:#fff}'
    + '.vo-range{display:flex;align-items:center;gap:7px}.vo-range input{width:100%;border:1.5px solid #e2eaf5;border-radius:9px;padding:8px 10px;font:inherit;font-size:12.5px;color:#1F4A85;outline:none}.vo-range input:focus{border-color:#53bda7}.vo-range span{font-size:11px;color:#9bb3d1;font-weight:700}'
    + '.vo-modal-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 22px;background:#fff;border-top:1px solid #e8eef7}'
    + '.vo-foot-btn{flex:1;padding:12px;border-radius:12px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;border:1.5px solid #d6e2f2;background:#fff;color:#2a5ea9;transition:all .15s}.vo-foot-btn:hover{border-color:#53bda7}.vo-foot-btn.primary{border:none;background:#2a5ea9;color:#fff}.vo-foot-btn.primary:hover{background:#1F4A85}'
    // responsive
    + '@media(max-width:900px){.vo-modal-body{grid-template-columns:1fr}}'
    + '@media(max-width:760px){.vo-head{flex-direction:column;align-items:flex-start;gap:6px}.vo-title{font-size:22px}.vo-toggle{margin-left:0}.vo-grid{grid-template-columns:1fr;gap:14px}.vo-modal{border-radius:0;max-height:100vh;height:100vh;width:100vw}.vo-modal-bg{padding:0}.vo-selbar{flex-wrap:wrap}.vo-selbar-acts{margin-left:0;width:100%}}'
    + '@media(max-width:520px){.vo-card-meta{grid-template-columns:1fr 1fr}.vo-field{flex:1 1 100%}.vo-immat{flex:1 1 100%}}'
    + '</style>';

  // ─────────────────────────────────────────────────────────── colonnes tableau
  function columns() {
    var cols = [
      { k: '__chk', t: '', w: 40, kind: 'chk', frz: 0 },
      { k: '__infos', t: 'Infos', w: 222, kind: 'infos', frz: 1, frzLast: true },
      { k: 'NUMERO_POLICE', t: 'N° police', w: 112, sort: true },
      { k: 'NO_IMMAT', t: 'Immat', w: 100, sort: true },
      { k: 'VIN', t: 'VIN', w: 150, sort: true },
      { k: 'NBJ', t: 'NBJ', sort: true }, { k: 'MARQUE_DMS', t: 'Marque', sort: true }, { k: 'MODELE_DMS', t: 'Modèle', sort: true },
      { k: 'DESIGN', t: 'Désignation', sort: true }, { k: 'PVENTE', t: 'Prix', sort: true }
    ];
    if (S.showPA) cols.push({ k: 'PA_HT_TTC', t: 'PA HT/TTC', sort: true });
    cols = cols.concat([
      { k: 'KMS', t: 'Kms', sort: true }, { k: 'D_1MEC', t: 'PMEC', sort: true }, { k: 'GAR', t: 'Garantie', sort: true },
      { k: 'CRITAIR', t: "Crit'Air", sort: true }, { k: 'CV_DIN', t: 'CV', sort: true }, { k: 'TAUX_CO2', t: 'CO2', sort: true },
      { k: 'TVA', t: 'TVA', sort: true }, { k: 'COULEUR_DMS', t: 'Couleur', sort: true }, { k: 'SITE', t: 'Site', sort: true },
      { k: 'LABEL_Codifie', t: 'Label', sort: true }, { k: 'ORIGINEACHAT_Codifie', t: 'Origine', sort: true },
      { k: 'LIEU_STOCKAGE_Codifie', t: 'Stockage', sort: true }, { k: 'DETAIL_STOCKAGE_Codifie', t: 'Détail st.', sort: true }
    ]);
    return cols;
  }
  // v22-v25 : colonnes figees. c.frz = rang de la colonne figee (0, 1…) ; le
  // decalage gauche de chacune est mesure apres affichage (figerColonnes).
  function frzAttr(c) {
    var st = c.w ? 'min-width:' + c.w + 'px;width:' + c.w + 'px;' : '';
    if (c.frz != null) st += 'left:0px;';
    var at = c.frz != null ? ' class="vo-frz' + (c.frzLast ? ' vo-frz-last' : '') + '" data-frz="' + c.frz + '"' : '';
    return at + (st ? ' style="' + st + '"' : '');
  }
  // Decalage de chaque colonne figee = somme des largeurs REELLES des colonnes
  // figees qui la precedent, lues sur l'en-tete.
  function figerColonnes(host) {
    var ths = host.querySelectorAll('.vo-table thead th.vo-frz');
    var left = 0;
    for (var i = 0; i < ths.length; i++) {
      var rang = ths[i].getAttribute('data-frz');
      var cells = host.querySelectorAll('.vo-table [data-frz="' + rang + '"]');
      for (var j = 0; j < cells.length; j++) cells[j].style.left = left + 'px';
      left += ths[i].getBoundingClientRect().width;
    }
  }

  // ─────────────────────────────────────────────────────────── cellules
  // v16 : clé = historique véhicule (bleue, grise sans facture) ; planète orange =
  // annonce sur teamcolin.fr (grise si non publiée) ; appareil photo = diaporama.
  // v25 : met a jour les pictos cle deja affiches, sans re-rendre la liste.
  function majPictosHisto() {
    var r0 = root(); if (!r0 || !S.histo) return;
    r0.querySelectorAll('.vo-iact.histo[data-vin]').forEach(function (el) {
      var vin = el.getAttribute('data-vin'), nb = S.histo[vin] || 0;
      if (nb === 0) {
        // clone = meme picto sans l'ecouteur de clic pose au rendu
        var mort = el.cloneNode(true);
        mort.classList.add('disabled'); mort.removeAttribute('data-act');
        mort.setAttribute('title', 'Aucun historique pour ce véhicule');
        el.replaceWith(mort);
      } else {
        el.setAttribute('title', 'Historique véhicule · ' + nb + ' facture' + (nb > 1 ? 's' : ''));
      }
    });
  }
  function pictoHisto(r) {
    var nb = S.histo ? (S.histo[r.VIN] || 0) : null;
    if (nb === 0) return '<span class="vo-iact histo disabled" title="Aucun historique pour ce véhicule">' + IC.wrench + '</span>';
    return '<span class="vo-iact histo" data-act="histo" data-vin="' + esc(r.VIN) + '" title="Historique véhicule' + (nb ? ' · ' + nb + ' facture' + (nb > 1 ? 's' : '') : '') + '">' + IC.wrench + '</span>';
  }
  function pictoWeb(r) {
    if (!notEmpty(r.LIEN_ANNONCE)) return '<span class="vo-iact web disabled" title="Pas d’annonce publiée sur le site">' + IC.globe + '</span>';
    return '<span class="vo-iact web" data-act="globe" data-url="' + esc(r.LIEN_ANNONCE) + '" title="Voir l’annonce sur le site">' + IC.globe + '</span>';
  }
  function pictoPhotos(r) {
    var n = nbPhotos(r);
    if (!hasPhoto(r)) return '<span class="vo-iact cam disabled" title="Aucune photo">' + IC.camera + '</span>';
    return '<span class="vo-iact cam" data-act="photos" data-vin="' + esc(r.VIN) + '" title="Diaporama' + (n ? ' · ' + n + ' photo' + (n > 1 ? 's' : '') : '') + '">' + IC.camera + '</span>';
  }
  function infosHtml(r) {
    var hasUrl = notEmpty(r.URL360), cm = contremarque(r), img = mainImage(r);
    var thumb = img
      ? '<span class="vo-thumb-wrap"><img class="vo-thumb" src="' + esc(img) + '" data-vin="' + esc(r.VIN) + '" loading="lazy" onerror="__voImgErr(this)"><span class="vo-thumb-ph" style="display:none">' + IC.car + '</span></span>'
      : '<span class="vo-thumb-ph">' + IC.car + '</span>';
    return '<div class="vo-infos">'
      + '<span class="vo-iact eye" data-act="eye" data-vin="' + esc(r.VIN) + '" title="Fiche VO">' + IC.eye + '</span>'
      + pictoHisto(r) + pictoWeb(r) + pictoPhotos(r)
      + thumb
      + '<span class="vo-dot ' + (cm ? 'red' : 'green') + '" data-vin="' + esc(r.VIN) + '" data-cm="' + esc(r.ID_CM || '') + '"' + (cm ? '' : ' title="Disponible à la vente"') + '></span>'
      + '</div>';
  }
  function cellInner(r, key) {
    var ca;
    switch (key) {
      case 'NUMERO_POLICE': return policeHtml(r);
      case 'NO_IMMAT': return esc(r.NO_IMMAT || '-');
      case 'VIN': return '<span style="color:#9bb3d1;font-size:12px">' + esc(r.VIN || '-') + '</span>';
      case 'NBJ': var nb = nbjDays(r); return nb == null ? '-' : '<span title="Entré le ' + esc(fmtDateFR(r.D_ACHAT)) + '">' + nb + '</span>';
      case 'MARQUE_DMS': return esc(r.MARQUE_DMS || '-');
      case 'MODELE_DMS': return esc(r.MODELE_DMS || '-');
      case 'DESIGN': return esc(designation(r));
      case 'PVENTE': return '<b>' + esc(priceTxt(r)) + '</b>';
      case 'PA_HT_TTC': return '<span class="vo-pa">' + esc(eur(r.PA_HT_TTC)) + '</span>';
      case 'KMS': return '<span class="vo-link">' + (num(r.KMS) == null ? '-' : num(r.KMS).toLocaleString('fr-FR')) + '</span>';
      case 'D_1MEC': return esc(fmtDateFR(r.D_1MEC));
      case 'GAR': return esc(garantieTxt(r));
      case 'CRITAIR': ca = critair(r); return '<span class="vo-ca"><i style="background:' + ca.color + '"></i>' + (ca.n === 99 ? 'NC' : ca.n) + '</span>';
      case 'CV_DMS': return esc(r.CV_DMS || '-');
      case 'TAUX_CO2': return esc(r.TAUX_CO2 || '-');
      case 'TVA': return esc(r.TVA || '-');
      case 'COULEUR_DMS': return esc(r.COULEUR_DMS || '-');
      case 'SITE': return '<span class="vo-link">' + esc(r.SITE || '-') + '</span>';
      case 'LABEL_Codifie': return '<span class="vo-link">' + esc(r.LABEL_Codifie || '-') + '</span>';
      case 'ORIGINEACHAT_Codifie': return '<span class="vo-link">' + esc(r.ORIGINEACHAT_Codifie || '-') + '</span>';
      case 'LIEU_STOCKAGE_Codifie': return '<span class="vo-link">' + esc(r.LIEU_STOCKAGE_Codifie || '-') + '</span>';
      case 'DETAIL_STOCKAGE_Codifie': return '<span class="vo-link">' + esc(r.DETAIL_STOCKAGE_Codifie || '-') + '</span>';
      default: return '-';
    }
  }
  function thHtml(cols) {
    return cols.map(function (c) {
      if (c.kind === 'chk') return '<th' + frzAttr(c) + '><input type="checkbox" class="vo-chk" id="vo-selall"></th>';
      var cl = c.sort ? 'vo-sortable' : '';
      var ar = (c.sort && S.sortKey === c.k) ? '<span class="vo-arrow">' + (S.sortDir === 'asc' ? '▲' : '▼') + '</span>' : '';
      return '<th' + (cl ? ' class="' + cl + '"' : '') + frzAttr(c) + (c.sort ? ' data-sort="' + c.k + '"' : '') + '>' + esc(c.t) + ar + '</th>';
    }).join('');
  }
  function rowHtml(r, cols) {
    var tds = cols.map(function (c) {
      var inner;
      if (c.kind === 'chk') inner = '<input type="checkbox" class="vo-chk vo-rowchk" data-vin="' + esc(r.VIN) + '"' + (S.sel[r.VIN] ? ' checked' : '') + '>';
      else if (c.kind === 'infos') inner = infosHtml(r);
      else inner = cellInner(r, c.k);
      return '<td' + frzAttr(c) + '>' + inner + '</td>';
    }).join('');
    return '<tr>' + tds + '</tr>';
  }

  // ─────────────────────────────────────────────────────────── carte
  function cardHtml(r) {
    var img = mainImage(r), ca = critair(r), cm = contremarque(r), hasUrl = notEmpty(r.URL360), sel = !!S.sel[r.VIN];
    var imgPart = img
      ? '<img src="' + esc(img) + '" alt="" data-vin="' + esc(r.VIN) + '" loading="lazy" onerror="__voImgErr(this)"><div class="vo-ph" style="display:none">' + IC.car + '</div>'
      : '<div class="vo-ph">' + IC.car + '</div>';
    return '<div class="vo-card' + (sel ? ' sel' : '') + '">'
      + '<div class="vo-card-img">' + imgPart
      + '<div class="vo-card-acts">'
      + '<div class="vo-grp">'
      + '<input type="checkbox" class="vo-cardchk" data-vin="' + esc(r.VIN) + '"' + (sel ? ' checked' : '') + ' title="Sélectionner">'
      + '<span class="vo-iact eye" data-act="eye" data-vin="' + esc(r.VIN) + '" title="Fiche VO">' + IC.eye + '</span>'
      + '<span class="vo-dot ' + (cm ? 'red' : 'green') + '" data-vin="' + esc(r.VIN) + '" data-cm="' + esc(r.ID_CM || '') + '"' + (cm ? '' : ' title="Disponible à la vente"') + '></span>'
      + '</div>'
      + '<div class="vo-grp">'
      + pictoHisto(r) + pictoWeb(r) + pictoPhotos(r)
      + '</div>'
      + '</div>'
      + '<div class="vo-card-ca"><span class="vo-ca"><i style="background:' + ca.color + '"></i>' + esc(ca.label) + '</span></div>'
      + '</div>'
      + '<div class="vo-card-body">'
      + '<div class="vo-card-top"><div><div class="vo-card-name">' + esc((r.MARQUE_DMS || '') + ' ' + (r.MODELE_DMS || '')) + '<span class="vo-vers">' + esc(designation(r)) + '</span></div></div>'
      + '<div style="text-align:right"><div class="vo-card-price">' + esc(priceTxt(r)) + '</div>' + (S.showPA ? '<div class="vo-card-pa">PA ' + esc(eur(r.PA_HT_TTC)) + '</div>' : '') + '</div></div>'
      + '<div class="vo-card-site">' + esc(r.SITE || '-') + '</div>'
      + '<div class="vo-card-meta">'
      + '<div>N° <b>' + policeHtml(r) + '</b></div><div style="text-align:right">' + esc(r.NO_IMMAT || '-') + '</div>'
      + '<div><b>' + esc(kmTxt(r)) + '</b></div><div style="text-align:right">' + esc(r.BOITEV_EUROTAX || '-') + '</div>'
      + '<div>' + esc(fmtDateFR(r.D_1MEC)) + '</div><div style="text-align:right">' + esc(r.CARBURANT_DMS || '-') + '</div>'
      + '</div>'
      + '<div class="vo-card-foot"><span class="vo-meta-s">' + (nbjDays(r) == null ? '-' : nbjDays(r) + ' jrs en stock') + '</span><span class="vo-meta-s">' + esc(garantieTxt(r)) + '</span></div>'
      + '</div>'
      + '</div>';
  }

  // ─────────────────────────────────────────────────────────── pager / selbar
  function pagerHtml(total, page, perPage, cls) {
    var pages = Math.max(1, Math.ceil(total / perPage));
    if (pages <= 1) return '';
    var out = '<button class="vo-pg" data-pg="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + '>‹</button>';
    var list = [];
    for (var i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - page) <= 1) list.push(i); else if (list[list.length - 1] !== '…') list.push('…'); }
    list.forEach(function (i) { out += i === '…' ? '<span class="vo-pg-dots">…</span>' : '<button class="vo-pg' + (i === page ? ' on' : '') + '" data-pg="' + i + '">' + i + '</button>'; });
    out += '<button class="vo-pg" data-pg="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + '>›</button>';
    return '<div class="vo-pager ' + (cls || '') + '">' + out + '</div>';
  }
  function selbarHtml() {
    var n = selCount();
    return '<div class="vo-selbar" id="vo-selbar"' + (n ? '' : ' style="display:none"') + '>'
      + '<span class="vo-selbar-n"><b id="vo-seln">' + n + '</b> véhicule(s) sélectionné(s)</span>'
      + '<div class="vo-selbar-acts">'
      + '<button type="button" class="vo-logo" id="vo-pdf" title="Fiche vitrine (PDF, 2 pages par véhicule)" onclick="window.__voFiches()">' + LOGO.pdf + '</button>'
      + '<button type="button" class="vo-logo" id="vo-xls" title="Exporter la sélection (Excel)" onclick="window.__voExcel()">' + LOGO.xls + '</button>'
      + '<button type="button" class="vo-btn ghost" id="vo-selclear" onclick="window.__voClearSel()">Effacer la sélection</button>'
      + '</div></div>';
  }

  // ─────────────────────────────────────────────────────────── rendu contenu
  function renderContent() {
    var host = root() && root().querySelector('#vo-content');
    if (!host) return;
    if (S.loading) { host.innerHTML = '<div class="vo-state"><div class="vo-spin"></div>Chargement du stock…</div>'; return; }
    if (S.error) { host.innerHTML = '<div class="vo-state">Erreur de chargement.<br><span style="font-size:12px">' + esc(S.error) + '</span></div>'; return; }

    var data = filtered();
    var perPage = defaultPerPage();
    var pages = Math.max(1, Math.ceil(data.length / perPage));
    if (S.page > pages) S.page = pages;
    var slice = data.slice((S.page - 1) * perPage, S.page * perPage);

    var cnt = root().querySelector('.vo-count');
    if (cnt) cnt.textContent = data.length + ' véhicule' + (data.length > 1 ? 's' : '') + " d'occasion";

    var top = selbarHtml() + pagerHtml(data.length, S.page, perPage, 'top');
    if (!slice.length) { host.innerHTML = top + '<div class="vo-state">Aucun véhicule ne correspond aux filtres.</div>'; bindContent(host); return; }

    if (S.view === 'photo') {
      host.innerHTML = top + '<div class="vo-grid">' + slice.map(cardHtml).join('') + '</div>';
    } else {
      var cols = columns();
      host.innerHTML = top + '<div class="vo-tablewrap"><table class="vo-table"><thead><tr>' + thHtml(cols) + '</tr></thead><tbody>'
        + slice.map(function (r) { return rowHtml(r, cols); }).join('') + '</tbody></table></div>';
      figerColonnes(host);
    }
    bindContent(host);
  }

  // ─────────────────────────────────────────────────────────── chips
  function chipDefs() {
    var f = S.f, out = [];
    function add(key, label, val) { if (val != null) out.push({ key: key, label: label, val: val }); }
    add('reseau', 'Réseau', f.reseau); add('affaire', 'Affaire', f.affaire); add('site', 'Site', f.site);
    add('societe', 'Société', f.societe); add('pointVente', 'Point de vente', f.pointVente);
    add('marque', 'Marque', f.marque); add('modele', 'Modèle', f.modele); add('version', 'Version', f.version);
    add('label', 'Label', f.label); add('stockage', 'Lieu', f.stockage);
    add('carrosserie', 'Carrosserie', f.carrosserie); add('carburant', 'Carburant', f.carburant); add('boite', 'Boîte', f.boite);
    if (f.photos != null) add('photos', 'Photos', f.photos ? 'Oui' : 'Non');
    if (f.contremarque != null) add('contremarque', 'Contremarqué', f.contremarque ? 'Oui' : 'Non');
    if (f.eurotax != null) add('eurotax', 'Codifié Eurotax', f.eurotax ? 'Oui' : 'Non');
    if (f.infomediaire != null) add('infomediaire', 'Codifié Infomédiaire', f.infomediaire ? 'Oui' : 'Non');
    if (f.tvaRecup != null) add('tvaRecup', 'TVA récup.', f.tvaRecup ? 'Oui' : 'Non');
    if (f.pretVente != null) add('pretVente', 'Prêt à la vente', f.pretVente ? 'Oui' : 'Non');
    if (f.destination) add('destination', 'Destination', f.destination);
    if (f.prixMin != null || f.prixMax != null) add('prix', 'Prix', (f.prixMin || 0) + ' → ' + (f.prixMax != null ? f.prixMax : '∞') + ' €');
    if (f.milMin != null || f.milMax != null) add('mil', 'Millésime', (f.milMin || '') + ' → ' + (f.milMax != null ? f.milMax : ''));
    if (f.kmsMin != null || f.kmsMax != null) add('kms', 'Kms', (f.kmsMin || 0) + ' → ' + (f.kmsMax != null ? f.kmsMax : '∞'));
    if (f.nbjMin != null || f.nbjMax != null) add('nbj', 'NBJ', (f.nbjMin || 0) + ' → ' + (f.nbjMax != null ? f.nbjMax : '∞'));
    if (f.co2Min != null || f.co2Max != null) add('co2', 'CO2', (f.co2Min || 0) + ' → ' + (f.co2Max != null ? f.co2Max : '∞'));
    return out;
  }
  function clearChip(key) {
    var f = S.f;
    if (key === 'prix') { f.prixMin = f.prixMax = null; }
    else if (key === 'mil') { f.milMin = f.milMax = null; }
    else if (key === 'kms') { f.kmsMin = f.kmsMax = null; }
    else if (key === 'nbj') { f.nbjMin = f.nbjMax = null; }
    else if (key === 'co2') { f.co2Min = f.co2Max = null; }
    else f[key] = null;
  }
  function renderChips() {
    var box = root() && root().querySelector('.vo-chips'); if (!box) return;
    var defs = chipDefs();
    var html = defs.map(function (c) { return '<span class="vo-chip">' + esc(c.label) + ' : <b>' + esc(c.val) + '</b><span class="vo-cx" data-chip="' + esc(c.key) + '">' + IC.x + '</span></span>'; }).join('');
    if (defs.length > 1) html += '<span class="vo-chip-clear" data-clear="1">Tout effacer</span>';
    box.innerHTML = html;
    box.querySelectorAll('[data-chip]').forEach(function (el) { el.addEventListener('click', function () { clearChip(el.getAttribute('data-chip')); S.page = 1; renderChips(); renderContent(); }); });
    var clr = box.querySelector('[data-clear]'); if (clr) clr.addEventListener('click', function () { for (var k in S.f) S.f[k] = null; S.page = 1; renderChips(); renderContent(); });
    refreshFilterBadge();
  }

  // ─────────────────────────────────────────────────────────── popup filtre
  function selHtml(field, current, base, ph) {
    var opts = '<option value="">' + esc(ph) + '</option>';
    distinct(field, base).forEach(function (v) { opts += '<option value="' + esc(v) + '"' + (v === current ? ' selected' : '') + '>' + esc(v) + '</option>'; });
    return opts;
  }
  function triHtml(name, val) {
    function o(v, lab) { var on = (val === v) || (val == null && v === 'all'); return '<span class="vo-tri-opt' + (on ? ' on' : '') + '" data-tri="' + name + '" data-val="' + v + '">' + lab + '</span>'; }
    return '<div class="vo-tri-opts">' + o('all', 'Tous') + o('yes', 'Oui') + o('no', 'Non') + '</div>';
  }
  function destHtml(val) {
    function o(v, lab) { var on = (val === v) || (val == null && v === 'all'); return '<span class="vo-tri-opt' + (on ? ' on' : '') + '" data-dest="' + v + '">' + lab + '</span>'; }
    return '<div class="vo-tri-opts">' + o('all', 'Tous') + o('VOP', 'VOP') + o('VOM', 'VOM') + '</div>';
  }
  function openFilter() {
    var f = JSON.parse(JSON.stringify(S.f));
    var bg = doc.createElement('div'); bg.className = 'vo-modal-bg';

    function societeBase() { return S.raw; }
    function siteBase() { return S.raw.filter(function (r) { return (!f.reseau || r.RESEAU === f.reseau) && (!f.affaire || r.AFFAIRE === f.affaire); }); }
    function pvBase() { return S.raw; }
    function modeleBase() { return f.marque ? S.raw.filter(function (r) { return r.MARQUE_DMS === f.marque; }) : S.raw; }
    function versionBase() { return S.raw.filter(function (r) { return (!f.marque || r.MARQUE_DMS === f.marque) && (!f.modele || r.MODELE_FAMILLE === f.modele); }); }
    function triVal(b) { return b == null ? null : (b ? 'yes' : 'no'); }
    function rng(id, min, max) { return '<div class="vo-range"><input type="number" id="' + id + '_min" placeholder="' + min + '" value="' + (f[id + 'Min'] != null ? f[id + 'Min'] : '') + '"><span>→</span><input type="number" id="' + id + '_max" placeholder="' + max + '" value="' + (f[id + 'Max'] != null ? f[id + 'Max'] : '') + '"></div>'; }

    function build() {
      return STYLE
        + '<div class="vo-modal">'
        + '<div class="vo-modal-head"><h3>Filtrer le stock VO</h3><span class="vo-modal-x" data-x>' + IC.close + '</span></div>'
        + '<div class="vo-modal-body">'
        + '<div class="vo-fcol">'
        + '<div class="vo-fsec b">Propriétaire</div>'
        + '<div><div class="vo-lab">Réseau</div><select class="vo-sel" id="f_reseau">' + selHtml('RESEAU', f.reseau, S.raw, 'Tous les réseaux') + '</select></div>'
        + '<div><div class="vo-lab">Affaire</div><select class="vo-sel" id="f_affaire">' + selHtml('AFFAIRE', f.affaire, S.raw, 'Toutes les affaires') + '</select></div>'
        + '<div><div class="vo-lab">Site</div><select class="vo-sel" id="f_site">' + selHtml('SITE', f.site, siteBase(), 'Tous les sites') + '</select></div>'
        + '<div class="vo-fsec g">Localisation</div>'
        + '<div><div class="vo-lab">Label</div><select class="vo-sel" id="f_label">' + selHtml('LABEL_Codifie', f.label, S.raw, 'Tous les labels') + '</select></div>'
        + '<div><div class="vo-lab">Lieu</div><select class="vo-sel" id="f_stockage">' + selHtml('LIEU_STOCKAGE_Codifie', f.stockage, S.raw, 'Tous les lieux') + '</select></div>'
        + '<div class="vo-fsec o">Véhicule</div>'
        + '<div><div class="vo-lab">Marque</div><select class="vo-sel" id="f_marque">' + selHtml('MARQUE_DMS', f.marque, S.raw, 'Toutes les marques') + '</select></div>'
        + '<div><div class="vo-lab">Modèle</div><select class="vo-sel" id="f_modele">' + selHtml('MODELE_FAMILLE', f.modele, modeleBase(), 'Tous les modèles') + '</select></div>'
        + '<div><div class="vo-lab">Version</div><select class="vo-sel" id="f_version">' + selHtml('VERSION_EUROTAX', f.version, versionBase(), 'Toutes les versions') + '</select></div>'
        + '</div>'
        + '<div class="vo-fcol">'
        + '<div class="vo-tri"><span class="vo-tri-lab">Photos</span>' + triHtml('photos', triVal(f.photos)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Contremarqué</span>' + triHtml('contremarque', triVal(f.contremarque)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Codifié Eurotax</span>' + triHtml('eurotax', triVal(f.eurotax)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Codifié Infomédiaire</span>' + triHtml('infomediaire', triVal(f.infomediaire)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">TVA récupérable</span>' + triHtml('tvaRecup', triVal(f.tvaRecup)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Prêt à la vente</span>' + triHtml('pretVente', triVal(f.pretVente)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Destination</span>' + destHtml(f.destination) + '</div>'
        + '</div>'
        + '<div class="vo-fcol">'
        + '<div><div class="vo-lab">Prix (€)</div>' + rng('prix', '0', '1 000 000') + '</div>'
        + '<div><div class="vo-lab">Millésime</div>' + rng('mil', '1900', '2100') + '</div>'
        + '<div><div class="vo-lab">Kilométrage</div>' + rng('kms', '0', '1 000 000') + '</div>'
        + '<div><div class="vo-lab">NBJ en stock</div>' + rng('nbj', '0', '1 000') + '</div>'
        + '<div><div class="vo-lab">CO2 (g/km)</div>' + rng('co2', '0', '1 000') + '</div>'
        + '<div><div class="vo-lab">Carrosserie</div><select class="vo-sel" id="f_carrosserie">' + selHtml('CARROSSERIE_EUROTAX', f.carrosserie, S.raw, 'Toutes') + '</select></div>'
        + '<div><div class="vo-lab">Carburant</div><select class="vo-sel" id="f_carburant">' + selHtml('CARBURANT_DMS', f.carburant, S.raw, 'Tous') + '</select></div>'
        + '<div><div class="vo-lab">Boîte de vitesse</div><select class="vo-sel" id="f_boite">' + selHtml('BOITEV_EUROTAX', f.boite, S.raw, 'Toutes') + '</select></div>'
        + '</div>'
        + '</div>'
        + '<div class="vo-modal-foot"><button class="vo-foot-btn" data-reset>Réinitialiser</button><button class="vo-foot-btn primary" data-apply>Appliquer les filtres</button></div>'
        + '</div>';
    }
    function readRanges() {
      ['prix', 'mil', 'kms', 'nbj', 'co2'].forEach(function (id) {
        var mi = bg.querySelector('#' + id + '_min'), ma = bg.querySelector('#' + id + '_max');
        f[id + 'Min'] = mi && mi.value !== '' ? num(mi.value) : null;
        f[id + 'Max'] = ma && ma.value !== '' ? num(ma.value) : null;
      });
    }
    function rerender() { bg.innerHTML = build(); wire(); }
    function wire() {
      bg.querySelector('[data-x]').addEventListener('click', function () { bg.remove(); });
      function onSel(id, key, deps) { var el = bg.querySelector('#' + id); if (!el) return; el.addEventListener('change', function () { readRanges(); f[key] = el.value || null; if (deps) deps(); rerender(); }); }
      onSel('f_reseau', 'reseau', function () { f.site = null; });
      onSel('f_affaire', 'affaire', function () { f.site = null; });
      onSel('f_site', 'site');
      onSel('f_label', 'label'); onSel('f_stockage', 'stockage');
      onSel('f_marque', 'marque', function () { f.modele = null; f.version = null; });
      onSel('f_modele', 'modele', function () { f.version = null; });
      onSel('f_version', 'version');
      onSel('f_carrosserie', 'carrosserie'); onSel('f_carburant', 'carburant'); onSel('f_boite', 'boite');
      bg.querySelectorAll('[data-tri]').forEach(function (el) { el.addEventListener('click', function () { var name = el.getAttribute('data-tri'), v = el.getAttribute('data-val'); f[name] = v === 'all' ? null : (v === 'yes'); readRanges(); rerender(); }); });
      bg.querySelectorAll('[data-dest]').forEach(function (el) { el.addEventListener('click', function () { var v = el.getAttribute('data-dest'); f.destination = v === 'all' ? null : v; readRanges(); rerender(); }); });
      bg.querySelector('[data-reset]').addEventListener('click', function () { for (var k in f) f[k] = null; rerender(); });
      bg.querySelector('[data-apply]').addEventListener('click', function () { readRanges(); S.f = f; S.page = 1; bg.remove(); renderChips(); renderContent(); });
    }
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) bg.remove(); });
    rerender();
    doc.body.appendChild(bg);
  }

  // ─────────────────────────────────────────────────────────── export Excel
  function xlsxCols() {
    var cols = [
      ['N° police', function (r) { return r.NUMERO_POLICE; }], ['N° VO DBS', function (r) { return r.NO_VO; }], ['Immat', function (r) { return r.NO_IMMAT; }], ['VIN', function (r) { return r.VIN; }],
      ['Marque', function (r) { return r.MARQUE_DMS; }], ['Modèle', function (r) { return r.MODELE_DMS; }], ['Désignation', function (r) { return designation(r); }],
      ['Carburant', function (r) { return r.CARBURANT_DMS; }], ['Boîte', function (r) { return r.BOITEV_EUROTAX; }],
      ['PMEC', function (r) { return fmtDateFR(r.D_1MEC); }], ['Kms', function (r) { return num(r.KMS); }], ['Prix', function (r) { return num(r.PVENTE); }]
    ];
    if (S.showPA) cols.push(['PA HT/TTC', function (r) { return num(r.PA_HT_TTC); }]);
    return cols.concat([
      ["Crit'Air", function (r) { return critair(r).label; }], ['CV', function (r) { return r.CV_DMS; }], ['CO2', function (r) { return r.TAUX_CO2; }],
      ['TVA', function (r) { return r.TVA; }], ['Destination', function (r) { return destination(r); }], ['Couleur', function (r) { return r.COULEUR_DMS; }],
      ['Site', function (r) { return r.SITE; }], ['Affaire', function (r) { return r.AFFAIRE; }], ['Réseau', function (r) { return r.RESEAU; }],
      ['NBJ', function (r) { return nbjDays(r); }], ['Garantie', function (r) { return garantieTxt(r); }], ['Stockage', function (r) { return r.LIEU_STOCKAGE_Codifie; }]
    ]);
  }
  function stamp() { var d = new Date(); function p(n) { return ('0' + n).slice(-2); } return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()); }
  function rowsForExcel() {
    var cols = xlsxCols(), rows = selectedRows();
    return rows.map(function (r) { var o = {}; cols.forEach(function (c) { var v = c[1](r); o[c[0]] = v == null ? '' : v; }); return o; });
  }
  function aoaData() {
    var cols = xlsxCols(), rows = selectedRows();
    var aoa = [cols.map(function (c) { return c[0]; })];
    rows.forEach(function (r) { aoa.push(cols.map(function (c) { var v = c[1](r); return v == null ? '' : v; })); });
    return aoa;
  }
  function downloadCSV(aoa) {
    var csv = aoa.map(function (row) { return row.map(function (v) { var s = String(v).replace(/"/g, '""'); return /[";\n]/.test(s) ? '"' + s + '"' : s; }).join(';'); }).join('\r\n');
    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    var a = doc.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'export_vo_' + stamp() + '.csv'; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
  }
  async function exportExcel(btn) {
    var rows = rowsForExcel();
    if (!rows.length) return;
    busy(btn, true);
    try {
      var jwt = await getJwt();
      if (!jwt) throw new Error('no-jwt');
      var res = await fetch(FN_XLSX, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + jwt, 'apikey': SUPABASE_KEY },
        body: JSON.stringify({ rows: rows, fileName: 'export_vo_' + stamp() + '.xlsx', sheetName: 'Stock VO', expiresIn: 300 })
      });
      if (!res.ok) { var t = ''; try { t = await res.text(); } catch (e) { } throw new Error('Erreur ' + res.status + (t ? ' : ' + t : '')); }
      var result = await res.json();
      var url = result.url || result.signed_url;
      if (!url) throw new Error(result.error || 'Pas de fichier renvoyé');
      var a = doc.createElement('a'); a.href = url; a.download = 'export_vo_' + stamp() + '.xlsx'; a.target = '_blank'; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
    } catch (err) {
      console.error('[vo] export xlsx', err);
      downloadCSV(aoaData()); // repli local si la fonction est indisponible
    } finally {
      busy(btn, false);
    }
  }

  // ─────────────────────────────────────────────────────────── affiches PDF (Edge Function)
  async function getJwt() {
    // 1) variable du plugin Supabase Auth (chemin qui fonctionne dans l'app et l'éditeur)
    try {
      var pv = wwLib.wwVariable.getValue(AUTH_VAR);
      var u = pv && (pv.user || pv);
      var tok = u && u._session && u._session.access_token;
      if (tok) return tok;
    } catch (e) { }
    // 2) client supabase (v2 puis v1)
    var c = sb(); if (!c || !c.auth) return null;
    try { if (typeof c.auth.getSession === 'function') { var r = await c.auth.getSession(); if (r && r.data && r.data.session) return r.data.session.access_token; } } catch (e) { }
    try { if (typeof c.auth.session === 'function') { var s = c.auth.session(); if (s) return s.access_token; } } catch (e) { }
    return null;
  }
  // v35 : spinner à la place de l'icône pendant le traitement.
  function busy(btn, on) {
    if (!btn) return;
    if (on) {
      if (btn.__voIcone != null) return;
      var ico = btn.querySelector('svg'), t = ico ? Math.round(ico.getBoundingClientRect().width) || 18 : 18;
      if (!doc.getElementById('vo-spin-css')) {
        var st = doc.createElement('style'); st.id = 'vo-spin-css';
        st.textContent = '@keyframes vo-tourne{to{transform:rotate(360deg)}}.vo-spin{animation:vo-tourne .8s linear infinite;flex-shrink:0}';
        (doc.head || doc.body).appendChild(st);
      }
      btn.__voIcone = btn.innerHTML;
      var spin = '<svg class="vo-spin" viewBox="0 0 24 24" width="' + t + '" height="' + t + '" fill="none" stroke-width="2.6" stroke-linecap="round" style="width:' + t + 'px;height:' + t + 'px">'
        + '<circle cx="12" cy="12" r="9" stroke="#d6e2f2"/><path d="M21 12a9 9 0 0 0-9-9" stroke="#2a5ea9"/></svg>';
      btn.innerHTML = ico ? btn.__voIcone.replace(/<svg[\s\S]*?<\/svg>/, spin) : spin;
      btn.disabled = true; btn.setAttribute('aria-busy', 'true');
    } else {
      if (btn.__voIcone != null) { btn.innerHTML = btn.__voIcone; btn.__voIcone = null; }
      btn.disabled = false; btn.removeAttribute('aria-busy');
    }
  }
  async function generatePosters(btn, templateId, prefixe, lignes) {
    var rows = lignes || selectedRows();
    if (!rows.length) return;
    if (rows.length > MAX_AFFICHES) { try { alert('Trop de véhicules (' + rows.length + '). Maximum ' + MAX_AFFICHES + '.'); } catch (e) { } return; }
    var jwt = await getJwt();
    if (!jwt) { try { alert('Session expirée, reconnecte-toi.'); } catch (e) { } return; }

    busy(btn, true);
    try {
      var res = await fetch(FN_POSTER, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + jwt, 'apikey': SUPABASE_KEY },
        body: JSON.stringify({ template_id: templateId || TEMPLATE_VO, vehicules: rows })
      });
      if (!res.ok) {
        var t = ''; try { t = await res.text(); } catch (e) { }
        if (res.status === 401) throw new Error('Session expirée');
        throw new Error('Erreur ' + res.status + (t ? ' : ' + t : ''));
      }
      var result = await res.json();
      if (!result.ok) throw new Error(result.error || 'Erreur de génération');
      var a = doc.createElement('a');
      a.href = result.signed_url;
      a.download = (prefixe || 'affiches_vo_') + (result.nb_vehicules || rows.length) + 'veh.pdf';
      a.target = '_blank';
      doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
    } catch (err) {
      console.error('[vo] pdf', err);
      try { alert('Erreur : ' + err.message); } catch (e) { }
    } finally {
      busy(btn, false);
    }
  }

  // ─────────────────────────────────────────────────────────── tooltip custom
  function tipEl() { var t = doc.getElementById('vo-tip'); if (!t) { t = doc.createElement('div'); t.id = 'vo-tip'; t.className = 'vo-tip'; doc.body.appendChild(t); } return t; }
  function positionTip(x, y) { var t = tipEl(); var w = t.offsetWidth || 220; var vw = win.innerWidth || window.innerWidth || 1200; var px = Math.min(x + 14, vw - w - 10); if (px < 8) px = 8; t.style.left = px + 'px'; t.style.top = (y + 16) + 'px'; }
  function showTip(x, y, txt) { var t = tipEl(); t.textContent = txt; t.style.opacity = '1'; positionTip(x, y); }
  function hideTip() { var t = doc.getElementById('vo-tip'); if (t) t.style.opacity = '0'; }

  // ─────────────────────────────────────────────────────────── bindings contenu
  function setSelAllState(host) {
    var selall = host.querySelector('#vo-selall'); if (!selall) return;
    var all = filtered();
    var every = all.length > 0 && all.every(function (r) { return S.sel[r.VIN]; });
    var some = all.some(function (r) { return S.sel[r.VIN]; });
    selall.checked = every; selall.indeterminate = some && !every;
  }
  function updateSelUI(host) {
    host = host || (root() && root().querySelector('#vo-content')); if (!host) return;
    var n = selCount();
    var bar = host.querySelector('#vo-selbar'); if (bar) { bar.style.display = n ? '' : 'none'; var nn = bar.querySelector('#vo-seln'); if (nn) nn.textContent = n; }
    setSelAllState(host);
  }
  function bindContent(host) {
    host.querySelectorAll('[data-act="eye"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openFicheVO(el.getAttribute('data-vin')); }); });
    // v35 : clic sur la ligne = œil. Les éléments qui ont leur propre action la gardent.
    host.querySelectorAll('.vl-row[data-vin]').forEach(function (row) {
      row.addEventListener('click', function (e) {
        if (e.target.closest('input, button, a, select, label, textarea, [data-act], [data-url], .vo-dot, .vl-chk')) return;
        try { var sel = (win.getSelection ? win.getSelection() : window.getSelection()); if (sel && String(sel).trim()) return; } catch (x) { }
        openFicheVO(row.getAttribute('data-vin'));
      });
    });
    host.querySelectorAll('[data-act="photos"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openDiaporama(el.getAttribute('data-vin')); }); });
    host.querySelectorAll('[data-act="histo"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openFicheVO(el.getAttribute('data-vin'), 'apv'); }); });
    host.querySelectorAll('[data-act="globe"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openWeb(el.getAttribute('data-url')); }); });
    host.querySelectorAll('th[data-sort]').forEach(function (el) {
      el.addEventListener('click', function () { var k = el.getAttribute('data-sort'); if (S.sortKey === k) S.sortDir = S.sortDir === 'asc' ? 'desc' : 'asc'; else { S.sortKey = k; S.sortDir = 'asc'; } renderContent(); });
    });
    host.querySelectorAll('.vo-pg[data-pg]').forEach(function (el) {
      el.addEventListener('click', function () { var p = Number(el.getAttribute('data-pg')); if (p >= 1) { S.page = p; renderContent(); try { root().scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { } } });
    });
    // sélection
    host.querySelectorAll('.vo-rowchk, .vo-cardchk').forEach(function (el) {
      el.addEventListener('change', function () { toggleSel(el.getAttribute('data-vin'), el.checked); var card = el.closest('.vo-card'); if (card) card.classList.toggle('sel', el.checked); updateSelUI(host); });
    });
    var selall = host.querySelector('#vo-selall');
    if (selall) { setSelAllState(host); selall.addEventListener('change', function () { var all = filtered(); if (selall.checked) all.forEach(function (r) { S.sel[r.VIN] = true; }); else all.forEach(function (r) { delete S.sel[r.VIN]; }); renderContent(); }); }
    // tooltip contremarque lazy
    // tooltip contremarque (chargement lazy, mise à jour fiable)
    host.querySelectorAll('.vo-dot.red').forEach(function (el) {
      var vin = el.getAttribute('data-vin'), cm = el.getAttribute('data-cm');
      el.addEventListener('mouseenter', function (e) {
        el._h = true; el._x = e.clientX; el._y = e.clientY;
        var cached = S.cmCache[vin];
        showTip(e.clientX, e.clientY, cached ? cached.txt : 'Chargement…');
        if (!cached) loadCM(vin, cm).then(function (r) { if (el._h) showTip(el._x, el._y, r.txt); });
      });
      el.addEventListener('mousemove', function (e) { el._x = e.clientX; el._y = e.clientY; positionTip(e.clientX, e.clientY); });
      el.addEventListener('mouseleave', function () { el._h = false; hideTip(); });
    });
    updateSelUI(host);
  }

  // ─────────────────────────────────────────────────────────── shell
  function refreshFilterBadge() {
    var b = root() && root().querySelector('#vo-fbadge'); if (!b) return;
    var n = activeFilterCount();
    if (n > 0) { b.textContent = n; b.style.display = ''; } else b.style.display = 'none';
  }
  function renderShell() {
    var r = root(); if (!r) return;
    r.innerHTML = STYLE
      + '<div class="vo-wrap">'
      + '<div class="vo-head"><div><div class="vo-title">Liste VO</div><div class="vo-sub">Gestion des véhicules d\'occasion</div></div><div class="vo-count">…</div></div>'
      + '<div class="vo-bar">'
      + '<div class="vo-field">' + IC.search + '<input id="vo-search" type="text" placeholder="Désignation / VIN / N° ordre"></div>'
      + '<div class="vo-field vo-immat">' + IC.search + '<input id="vo-immat" type="text" placeholder="Immatriculation"></div>'
      + '<button class="vo-btn" id="vo-filter">' + IC.filter + 'Tous les filtres<span class="vo-fbadge" id="vo-fbadge" style="display:none"></span></button>'
      + '<div class="vo-toggle">Mode photo<div class="vo-switch" id="vo-switch"></div></div>'
      + '</div>'
      + '<div class="vo-chips"></div>'
      + '<div id="vo-content"></div>'
      + '</div>';

    var sIn = r.querySelector('#vo-search'), iIn = r.querySelector('#vo-immat'), deb;
    function onType() { clearTimeout(deb); deb = setTimeout(function () { S.search = sIn.value; S.immat = iIn.value; S.page = 1; renderContent(); }, 220); }
    sIn.addEventListener('input', onType); iIn.addEventListener('input', onType);
    r.querySelector('#vo-filter').addEventListener('click', openFilter);
    var sw = r.querySelector('#vo-switch');
    sw.addEventListener('click', function () { S.view = S.view === 'photo' ? 'table' : 'photo'; sw.classList.toggle('on', S.view === 'photo'); S.page = 1; renderContent(); });
    try { if ((win.innerWidth || window.innerWidth) <= 760) { S.view = 'photo'; sw.classList.add('on'); } } catch (e) { }
    refreshFilterBadge();
    r.setAttribute('data-vo-ver', String(VER));
  }

  // ─────────────────────────────────────────────────────────── init / reload
  async function start(force) {
    S.loading = true; S.error = null; renderContent();
    try { var role = num(connectedUser().ID_Role); S.showPA = role != null && PA_ROLES.indexOf(role) !== -1; } catch (e) { S.showPA = false; }
    S.raw = await loadAllOnce(force);
    // v33 : famille du modèle (repli : libellé brut)
    S.raw.forEach(function (x) { if (!notEmpty(x.MODELE_FAMILLE)) x.MODELE_FAMILLE = x.MODELE_DMS; });
    var d = await resolveDefaults();
    if (d) { if (S.f.reseau == null) S.f.reseau = d.reseau || null; if (S.f.affaire == null) S.f.affaire = d.affaire || null; if (S.f.site == null) S.f.site = d.site || null; }
    S.loading = false;
    renderChips(); renderContent();
    prefetchPhotos(); // précharge les photos de la page visible en arrière-plan
  }
  // Précharge les signed URLs des photos pour la page visible (max 12 VINs, concurrence 3)
  async function prefetchPhotos() {
    var jwt = await getJwt();
    if (!jwt) return;
    var data = filtered();
    var perPage = 12;
    var slice = data.slice((S.page - 1) * perPage, S.page * perPage);
    var vins = slice.map(function (r) { return r.VIN; }).filter(function (v) { return v && !S.photoCache[v]; });
    if (!vins.length) return;
    var BATCH = 3;
    for (var i = 0; i < vins.length; i += BATCH) {
      var batch = vins.slice(i, i + BATCH);
      await Promise.all(batch.map(function (vin) {
        return fetch(FN_PHOTOS, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + jwt, 'apikey': SUPABASE_KEY }, body: JSON.stringify({ vin: vin, expiresIn: 3600 }) })
          .then(function (r) { return r.json(); })
          .then(function (d) { if (d && d.photos) S.photoCache[vin] = d.photos; })
          .catch(function () { });
      }));
    }
  }
  function reloadForSite() { S.f.reseau = null; S.f.affaire = null; S.f.site = null; S.sel = {}; start(); }
  window.__voReload = function () { start(true); };
  win.__voPosters = window.__voPosters = function () { generatePosters(doc.getElementById('vo-pdf')); };
  win.__voFiches = window.__voFiches = function () { generatePosters(doc.getElementById('vo-pdf'), TEMPLATE_FICHE, 'fiches_vitrine_'); };
  win.__voExcel = window.__voExcel = function () { exportExcel(doc.getElementById('vo-xls')); };
  win.__voClearSel = window.__voClearSel = function () { S.sel = {}; renderContent(); };

  function watchSite() {
    var api = siteApi(); if (!api) return;
    // Les abonnements ne sont posés qu'une fois, mais le module est remonté à
    // chaque navigation : ils appellent la fonction du montage COURANT
    // (window.__voReloadForSite), pas celle du premier. Avant v12, changer de
    // site après une navigation laissait la liste sur l'ancien site (recette
    // Team Colin 08/10/2026 : sélecteur SCEAUX, liste « Site : ARCUEIL »).
    window.__voReloadForSite = reloadForSite;
    var relai = function () { if (window.__voReloadForSite) window.__voReloadForSite(); };
    if (api.onChange && !window.__voSiteSub) { window.__voSiteSub = api.onChange(relai); }
    if (!window.__voSiteEvt) { try { doc.addEventListener('oropra-site-changed', relai); } catch (e) { } window.__voSiteEvt = true; }
  }
  function boot(tries) {
    tries = tries || 0;
    var r = root(), c = sb();
    if (!r || !c) { if (tries < 120) setTimeout(function () { boot(tries + 1); }, 150); return; }
    if (r.getAttribute('data-vo-ver') === String(VER) && r.querySelector('#vo-content')) return;
    renderShell(); watchSite(); start();
  }
  // v19 : appel retire. Il doublait le demarrage final (deux chargements du stock).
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
      vfRow('N° de police', esc(row.NUMERO_POLICE || '-')) +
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
      vfRow('Lieu', esc(row.LIEU_STOCKAGE_Codifie || '-')) +
      vfRow('Emplacement', esc(row.DETAIL_STOCKAGE_Codifie || '-')) +
      vfRow('Canal PVO²', esc(libCanaux(row))) +
      vfRow('Commentaire PVO²', row.PVO_COMMENTAIRE ? '<span style="white-space:pre-line">' + esc(row.PVO_COMMENTAIRE) + '</span>' : '-') +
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
    // Re-render seulement si on est sur l'onglet photos (pas fiche, pour ne pas interrompre l'affichage)
    if (ficheState.tab === 'photos') renderFichePopup();
    try {
      var data = await callPhotosEF(FN_PHOTOS, { vin: vin, expiresIn: 3600 });
      ficheState.photos = (data && data.photos) ? data.photos : [];
    } catch (e) { console.error('[vo] loadPhotos', e); ficheState.photos = []; }
    ficheState.photosLoading = false;
    // Re-render dans tous les cas pour afficher miniatures (onglet fiche) ou grille (onglet photos)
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

  // v17 : chargement differe. Lance pendant la construction de la popup, il la
  // redessinait de l'interieur : deux popups empilees (croix inerte, 2 clics dehors).
  function renderApvTab() { return hvRenderTab(ficheState, function () { if (!ficheState.apvLoading) { ficheState.apvLoading = true; var v = ficheState.vin; setTimeout(function () { ficheState.apvLoading = false; if (ficheState.vin === v && doc.getElementById('vo-fiche-overlay')) loadApv(v); }, 0); } }); }

  // Une ligne sobre repliee, la liste complete au clic. <details> est natif :
  // pas de gestionnaire d'evenement a recabler apres chaque rendu.
  function apvPrestations2(items) {
    if (!items.length) return '<span class="vf-apv-zero">—</span>';
    if (items.length === 1) return '<span class="vf-apv-seul">' + esc(items[0]) + '</span>';
    return '<details class="vf-apv-det">'
      + '<summary>' + items.length + ' prestations</summary>'
      + '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      + '</details>';
  }

  // Un repere lisible : « il y a 5 jours », « il y a 8 mois ».
  function ecartDepuis2(iso) {
    var d = new Date(String(iso).slice(0, 10));
    if (isNaN(d)) return '';
    var jours = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (jours < 0) return '';
    if (jours === 0) return 'aujourd\'hui';
    if (jours === 1) return 'hier';
    if (jours < 31) return 'il y a ' + jours + ' jours';
    var mois = Math.round(jours / 30.4);
    if (mois < 24) return 'il y a ' + mois + ' mois';
    return 'il y a ' + Math.floor(mois / 12) + ' ans';
  }

  var MOIS_FR2 = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin',
                 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  function fmtDateLong2(iso) {
    var p = String(iso).slice(0, 10).split('-');
    if (p.length !== 3) return String(iso);
    return Number(p[2]) + ' ' + MOIS_FR2[Number(p[1]) - 1] + ' ' + p[0];
  }

  function apvKpi2(lbl, val, note) {
    return '<div class="vf-apv-kpi">'
      + '<div class="vf-apv-kpi-lbl">' + esc(lbl) + '</div>'
      + '<div class="vf-apv-kpi-val">' + val + '</div>'
      + (note ? '<div class="vf-apv-kpi-note">' + esc(note) + '</div>' : '')
      + '</div>';
  }

  async function loadApv(vin) { await hvLoad(ficheState, sb(), vin, renderFichePopup); }

  // ─────────────────────────────────────────────────────────── contremarque (lazy)
  function pick(o, keys) { for (var i = 0; i < keys.length; i++) { var v = o ? o[keys[i]] : null; if (v != null && v !== '') return v; } return null; }
  async function loadCM(vin, idcm) {
    if (S.cmCache[vin]) return S.cmCache[vin];
    var out = { txt: 'Contremarqué' };
    var c = sb(); if (!c) { S.cmCache[vin] = out; return out; }
    try {
      var cm = null;
      if (notEmpty(idcm)) { var r1 = await c.from('CONTRE_MARQUE').select('*').eq('ID_CM', idcm).limit(1); if (r1.error) console.warn('[vo] CM byId', r1.error); cm = r1.data && r1.data[0]; }
      if (!cm && notEmpty(vin)) { var r2 = await c.from('CONTRE_MARQUE').select('*').eq('VIN', vin).order('DATE_CM', { ascending: false }).limit(1); if (r2.error) console.warn('[vo] CM byVin', r2.error); cm = r2.data && r2.data[0]; }
      if (cm) {
        var date = pick(cm, ['DATE_CM', 'date_cm', 'Date_CM']);
        var uid_ = pick(cm, ['ID_USER_CM', 'id_user_cm']);
        var cid_ = pick(cm, ['ID_CLIENT_CM', 'id_client_cm']);
        var who = '', forWho = '';
        if (uid_ != null) { var u = await c.from('USER').select('*').eq('ID_User', uid_).limit(1); if (u.error) console.warn('[vo] USER', u.error); var ur = u.data && u.data[0]; if (ur) who = pick(ur, ['nomComplet', 'NomComplet']) || [pick(ur, ['prenom', 'PRENOM']), pick(ur, ['nom', 'NOM'])].filter(Boolean).join(' '); }
        if (cid_ != null) { var cl = await c.from('CLIENT').select('*').eq('IDVu', cid_).limit(1); if (cl.error) console.warn('[vo] CLIENT', cl.error); var cr = cl.data && cl.data[0]; if (cr) forWho = pick(cr, ['nom_complet', 'nomComplet']) || [pick(cr, ['CIVILITE', 'Civilite']), pick(cr, ['PRENOM', 'Prenom']), pick(cr, ['NOM', 'Nom'])].filter(Boolean).join(' ') || pick(cr, ['nom']); }
        out.txt = 'Contremarqué' + (date ? ' le ' + fmtDateFR(date) : '') + (who ? ' par ' + who : '') + (forWho ? ' pour ' + forWho : '');
      } else {
        console.warn('[vo] contremarque introuvable', { vin: vin, idcm: idcm });
      }
    } catch (e) { console.warn('[vo] loadCM', e); }
    S.cmCache[vin] = out;
    return out;
  }

  // ─────────────────────────────────────────────────────────── chargement données
  async function loadAll() {
    var c = sb(); if (!c) return [];
    var size = 1000;
    // v16 : historique véhicule disponible ? (picto clé : bleu si au moins une facture)
    var histoP = c.rpc('vo_historique_nb').then(function (hq) {
      if (hq.error) throw hq.error;
      S.histo = {}; (hq.data || []).forEach(function (x) { S.histo[x.vin] = x.nb; });
      majPictosHisto();
    }).catch(function (e) { console.warn('[vo] vo_historique_nb', e); S.histo = null; });
    // v40 : baisses de prix (15 jours) — la liste ne les attend pas.
    chargerBaisses(c);
    // v19 : tri sur le VIN (sans tri, les pages pouvaient se recouvrir ou omettre
    // des vehicules) ; 1re page avec le total, les suivantes en parallele.
    var cols = S.cols || COLS;
    // v22 : plus de count 'exact' (une evaluation complete de la vue en plus).
    // Pages 1 et 2 en parallele, puis la suite tant qu'une page revient pleine.
    var page = function (from) { return c.from('v_liste_vo').select(cols).order('VIN').range(from, from + size - 1); };
    var duo = await Promise.all([page(0), page(size)]);
    // v21 : base sans NUMERO_POLICE (migration pas encore passee) -> on recharge sans.
    // v33 : vue sans MODELE_FAMILLE -> sans elle (repli sur MODELE_DMS).
    if (duo[0].error && /MODELE_FAMILLE/i.test(duo[0].error.message || '')) {
      console.warn('[vo] MODELE_FAMILLE absent de v_liste_vo, chargement sans');
      S.cols = cols = cols.replace(',MODELE_FAMILLE', '');
      duo = await Promise.all([page(0), page(size)]);
    }
    // v32 : vue sans STATUT_VO -> sans elle (filtre statut absent).
    if (duo[0].error && /STATUT_VO/i.test(duo[0].error.message || '')) {
      console.warn('[vo] STATUT_VO absent de v_liste_vo, chargement sans');
      S.cols = cols = cols.replace(',STATUT_VO', '');
      duo = await Promise.all([page(0), page(size)]);
    }
    // v30 : vue sans TYPE_VEH -> sans elle (le filtre VO / VD n'apparait pas).
    if (duo[0].error && /TYPE_VEH/i.test(duo[0].error.message || '')) {
      console.warn('[vo] TYPE_VEH absent de v_liste_vo, chargement sans');
      COLS_BASE = COLS_BASE.replace(',TYPE_VEH', '');
      S.cols = cols = cols.replace(',TYPE_VEH', '');
      duo = await Promise.all([page(0), page(size)]);
    }
    // v27 : vue sans les colonnes Planet VO² (tenant non migré) -> sans elles.
    if (duo[0].error && /PVO_/i.test(duo[0].error.message || '')) {
      console.warn('[vo] colonnes Planet VO² absentes de v_liste_vo, chargement sans');
      S.cols = cols = COLS_BASE + ',NUMERO_POLICE';
      duo = await Promise.all([page(0), page(size)]);
    }
    if (duo[0].error && cols !== COLS_BASE && /NUMERO_POLICE/i.test(duo[0].error.message || '')) {
      console.warn('[vo] NUMERO_POLICE absent de v_liste_vo, chargement sans');
      S.cols = cols = COLS_BASE;
      duo = await Promise.all([page(0), page(size)]);
    }
    if (duo[0].error) { S.error = duo[0].error.message || String(duo[0].error); return []; }
    var all = duo[0].data || [];
    if ((duo[0].data || []).length === size) {
      if (duo[1].error) { S.error = duo[1].error.message || String(duo[1].error); }
      else {
        var lot = duo[1].data || [];
        all = all.concat(lot);
        for (var from = 2 * size; lot.length === size && from < 20000; from += size) {
          var res = await page(from);
          if (res.error) { S.error = res.error.message || String(res.error); break; }
          lot = res.data || [];
          all = all.concat(lot);
        }
      }
    }
    // v25 : on n'attend plus histoP (cf. majPictosHisto).
    return all;
  }
  // RESEAU / AFFAIRE / SITE du site sélectionné via la table SITE (référentiel).
  async function resolveDefaults() {
    var api = siteApi();
    var id = api && api.getSiteId && api.getSiteId();
    if (id != null) {
      try { var c = sb(); if (c) { var r = await c.from('SITE').select('SITE,AFFAIRE,RESEAU').eq('ID_SITE', id).limit(1); var s = r.data && r.data[0]; if (s) return { reseau: s.RESEAU, affaire: s.AFFAIRE, site: s.SITE }; } } catch (e) { }
    }
    // fallback : nom du site (oropraSite) -> 1ère ligne du stock
    var sites = (api && api.getSites && api.getSites()) || [];
    var so = sites.find(function (x) { return String(x.id_site) === String(id); }) || {};
    var name = so.site || so.SITE || null;
    if (name) { var hit = S.raw.find(function (r) { return r.SITE === name; }); if (hit) return { reseau: hit.RESEAU, affaire: hit.AFFAIRE, site: hit.SITE }; }
    return {};
  }

  // ─────────────────────────────────────────────────────────── filtrage / tri
  function passFilters(r) {
    var f = S.f;
    if (f.baisse && !baisseDe(r)) return false;   // v40
    if (f.reseau && r.RESEAU !== f.reseau) return false;
    if (f.affaire && r.AFFAIRE !== f.affaire) return false;
    if (f.site && r.SITE !== f.site) return false;
    if (f.societe && r.SOCIETE !== f.societe) return false;
    if (f.pointVente && r.POINT_VENTE !== f.pointVente) return false;
    if (f.marque && r.MARQUE_DMS !== f.marque) return false;
    if (f.modele && r.MODELE_FAMILLE !== f.modele) return false;
    if (f.version && r.VERSION_EUROTAX !== f.version) return false;
    if (f.label && r.LABEL_Codifie !== f.label) return false;
    if (f.stockage && r.LIEU_STOCKAGE_Codifie !== f.stockage) return false;
    if (f.carrosserie && r.CARROSSERIE_EUROTAX !== f.carrosserie) return false;
    if (f.carburant && r.CARBURANT_DMS !== f.carburant) return false;
    if (f.boite && r.BOITEV_EUROTAX !== f.boite) return false;
    if (!canalOk(r, f.canaux)) return false;
    if (f.types && f.types.length && f.types.indexOf(typeDe(r)) === -1) return false;
    if (!statutOk(r, f.statuts)) return false;

    if (f.photos != null && hasPhoto(r) !== f.photos) return false;
    if (f.contremarque != null && contremarque(r) !== f.contremarque) return false;
    if (f.eurotax != null && (String(r.NATCODE_SELECTED) === 'true') !== f.eurotax) return false;
    if (f.infomediaire != null && notEmpty(r.INFOMEDIAIRE_Codifie) !== f.infomediaire) return false;
    if (f.tvaRecup != null && (String(r.CODETVA) === '1') !== f.tvaRecup) return false;
    if (f.pretVente != null && (r.PRET_A_LA_VENTE === 'O') !== f.pretVente) return false;
    if (f.destination && destination(r) !== f.destination) return false;

    var p = num(r.PVENTE); if (f.prixMin != null && (p == null || p < f.prixMin)) return false; if (f.prixMax != null && (p == null || p > f.prixMax)) return false;
    var mil = num(r.MIL); if (f.milMin != null && (mil == null || mil < f.milMin)) return false; if (f.milMax != null && (mil == null || mil > f.milMax)) return false;
    var km = num(r.KMS); if (f.kmsMin != null && (km == null || km < f.kmsMin)) return false; if (f.kmsMax != null && (km == null || km > f.kmsMax)) return false;
    var co2 = num(r.TAUX_CO2); if (f.co2Min != null && (co2 == null || co2 < f.co2Min)) return false; if (f.co2Max != null && (co2 == null || co2 > f.co2Max)) return false;
    if (f.nbjMin != null || f.nbjMax != null) { var nb = nbjDays(r); if (f.nbjMin != null && (nb == null || nb < f.nbjMin)) return false; if (f.nbjMax != null && (nb == null || nb > f.nbjMax)) return false; }

    // v49 : chaque mot cherché doit commencer un mot de la désignation / marque / modèle
    //   (« UX » ne ramène plus les finitions « Luxe » ni les Hilux) ; dans les
    //   identifiants (n° VO, police, VIN), recherche partielle dès 3 caractères.
    if (notEmpty(S.search)) {
      var qs = S.search.toLowerCase().trim(); var ids = [r.NO_VO, r.NUMERO_POLICE, r.VIN].join(' ').toLowerCase();
      if (!(qs.length >= 3 && ids.indexOf(qs) !== -1)) {
        var sep = /[\s\/(),\-]+/g; var mots = ' ' + [designation(r), r.MARQUE_DMS, r.MODELE_DMS, r.DESIGNATION_DMS, ids].join(' ').toLowerCase().replace(sep, ' ');
        var tq = qs.replace(sep, ' ').trim().split(' ');
        for (var ti = 0; ti < tq.length; ti++) { if (mots.indexOf(' ' + tq[ti]) === -1 && !(tq[ti].length >= 3 && ids.indexOf(tq[ti]) !== -1)) return false; }
      }
    }
    if (notEmpty(S.immat)) { var qi = S.immat.toLowerCase().replace(/[\s-]/g, ''); var im = String(r.NO_IMMAT || '').toLowerCase().replace(/[\s-]/g, ''); if (im.indexOf(qi) === -1) return false; }
    return true;
  }
  // ── v32 : statut Planet VO² ───────────────────────────────────────────────
  var STATUTS_VO = [{ k: 'EN_STOCK', t: 'En stock' }, { k: 'PREVISION_RENTREE', t: 'Prévision de rentrée' }, { k: 'IMMOBILISE', t: 'Immobilisé' }];
  function statutDe(r) { return String(r.STATUT_VO || ''); }
  function statutsActifs() { return S.raw.some(function (r) { return STATUTS_VO.some(function (x) { return x.k === statutDe(r); }); }); }
  function statutOk(r, sel) {
    if (!sel || !sel.length) return true;
    var k = statutDe(r); if (!STATUTS_VO.some(function (x) { return x.k === k; })) return true;   // statut DMS : pas de filtre
    return sel.indexOf(k) !== -1;
  }
  // ── v29 : VO / VD ─────────────────────────────────────────────────────────
  var TYPES_VO = [{ k: 'VO', t: 'VO' }, { k: 'VD', t: 'VD (démos)' }];
  function typeDe(r) { return String(r.TYPE_VEH || '').toUpperCase() === 'VD' ? 'VD' : 'VO'; }
  // ── v27 : canal de vente Planet VO² ──────────────────────────────────────
  var CANAUX_PVO = [
    { k: 'particulier', t: 'Particuliers' }, { k: 'marchand', t: 'Marchands' },
    { k: 'encheres', t: 'Enchères' }, { k: 'destruction', t: 'Destructions' },
    { k: 'sans', t: 'Sans canal' }, { k: 'hors', t: 'Hors PVO²' }
  ];
  function canauxDe(r) { var c = r.PVO_CANAUX; if (typeof c === 'string') c = c.replace(/[{}]/g, '').split(',').filter(Boolean); return Array.isArray(c) ? c : []; }
  function canalDe(r, k) {
    if (k === 'hors') return r.PVO_EN_STOCK !== true;
    if (r.PVO_EN_STOCK !== true) return false;
    var c = canauxDe(r);
    return k === 'sans' ? c.length === 0 : c.indexOf(k) !== -1;
  }
  // v50 : les vendeurs ne voient que Particuliers et Marchands ; les rôles voyant le prix d'achat gardent tous les canaux.
  function canalVisible(k) { return S.showPA || k === 'particulier' || k === 'marchand'; }
  function canalOk(r, sel) {
    if (sel) sel = sel.filter(canalVisible);   // v50 : canal masqué = filtre ignoré
    if (!S.pvoActif || !sel || !sel.length) return true;
    var st = statutDe(r); if (st && st !== 'EN_STOCK' && STATUTS_VO.some(function (x) { return x.k === st; })) return true;   // v32
    for (var i = 0; i < sel.length; i++) if (canalDe(r, sel[i])) return true;
    return false;
  }
  function libCanaux(r) {
    if (r.PVO_EN_STOCK !== true) return r.PVO_EN_STOCK === false ? 'Sorti du stock Planet VO²' : 'Absent de Planet VO²';
    var c = canauxDe(r); if (!c.length) return 'Sans canal';
    return c.map(function (k) { var d = CANAUX_PVO.find(function (x) { return x.k === k; }); return d ? d.t : k; }).join(' · ');
  }
  // Commentaire PVO² : annonce de vente / réservation, et fraîcheur.
  var RX_VENDU = /\b(vendue?s?|r[ée]serv[ée]e?s?|r[ée]sa|bdc|command[ée]e?|option)\b/i;
  function commentAge(r) { if (!r.PVO_COMMENTAIRE_LE) return null; var t = new Date(r.PVO_COMMENTAIRE_LE).getTime(); return isNaN(t) ? null : Date.now() - t; }
  function depuisTxt(ms) {
    if (ms == null) return '';
    var m = Math.round(ms / 60000); if (m < 1) return "à l'instant"; if (m < 60) return 'il y a ' + m + ' min';
    var h = Math.round(m / 60); if (h < 24) return 'il y a ' + h + ' h';
    var j = Math.round(h / 24); return j < 31 ? 'il y a ' + j + ' j' : 'il y a ' + Math.round(j / 30) + ' mois';
  }
  // v26 : n° de police ; a defaut, le n° DBS en grise.
  function policeHtml(r) {
    if (notEmpty(r.NUMERO_POLICE)) return '<span class="vo-novo">' + esc(r.NUMERO_POLICE) + '</span>';
    if (notEmpty(r.NO_VO)) return '<span class="vo-novo" style="color:#9bb3d1;font-weight:600" title="Pas de n° de police dans DBS — n° de véhicule DBS">' + esc(r.NO_VO) + '</span>';
    return '-';
  }
  function sortVal(r, key) {
    switch (key) {
      case 'NBJ': return nbjDays(r) == null ? -1 : nbjDays(r);
      // v26 : tri numerique ; sans n° de police, en fin de liste
      case 'NUMERO_POLICE': return num(r.NUMERO_POLICE) == null ? -1 : num(r.NUMERO_POLICE);
      case 'PVENTE': return num(r.PVENTE) == null ? -1 : num(r.PVENTE);
      case 'PA_HT_TTC': return num(r.PA_HT_TTC) == null ? -1 : num(r.PA_HT_TTC);
      case 'KMS': return num(r.KMS) == null ? -1 : num(r.KMS);
      case 'CV_DMS': return num(r.CV_DMS) == null ? -1 : num(r.CV_DMS);
      case 'TAUX_CO2': return num(r.TAUX_CO2) == null ? -1 : num(r.TAUX_CO2);
      case 'D_1MEC': return String(r.D_1MEC || '');
      case 'CRITAIR': return critairNum(r);
      case 'DESIGN': return designation(r).toLowerCase();
      case 'GAR': return num(r.CODE_GARANTIE) == null ? -1 : num(r.CODE_GARANTIE);
      case 'COMMENT': return String(r.PVO_COMMENTAIRE_LE || '');
      case 'BAISSE': { var bz = baisseDe(r); return bz ? new Date(bz.baisse_le).getTime() || 0 : -1; }   // v40
      default: return String(r[key] || '').toLowerCase();
    }
  }
  function filtered() {
    var arr = S.raw.filter(passFilters);
    var k = S.sortKey, dir = S.sortDir === 'asc' ? 1 : -1;
    arr.sort(function (a, b) { var va = sortVal(a, k), vb = sortVal(b, k); if (va < vb) return -1 * dir; if (va > vb) return 1 * dir; return 0; });
    return arr;
  }
  function distinct(field, base) { var set = {}; (base || S.raw).forEach(function (r) { if (notEmpty(r[field])) set[r[field]] = 1; }); return Object.keys(set).sort(function (a, b) { return a.localeCompare(b, 'fr'); }); }
  function activeFilterCount() { var f = S.f, n = 0; for (var k in f) if (f[k] != null && k !== 'canaux' && k !== 'types' && k !== 'statuts' && k !== 'baisse') n++; return n; }

  // ─────────────────────────────────────────────────────────── sélection
  function selVins() { return Object.keys(S.sel).filter(function (v) { return S.sel[v]; }); }
  function selCount() { return selVins().length; }
  function selectedRows() { return S.raw.filter(function (r) { return S.sel[r.VIN]; }); }
  function toggleSel(vin, on) { if (on) S.sel[vin] = true; else delete S.sel[vin]; }

  // ─────────────────────────────────────────────────────────── icônes
  var IC = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    rss: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>',
    photos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><circle cx="7.5" cy="15.5" r="1"/><circle cx="16.5" cy="15.5" r="1"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="18" x2="13" y2="18"/></svg>',
    xls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>'
  };
  var LOGO = {
    pdf: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#E94335" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path fill="#B53024" d="M14 2v6h6z"/><path fill="#fff" d="M8 13h1.5a1.5 1.5 0 0 0 0-3H7v5h1v-2zm0-2h1.5a.5.5 0 0 1 0 1H8zm4 4V10h1.5a2.5 2.5 0 0 1 0 5zm1-1h.5a1.5 1.5 0 0 0 0-3H12zm4-4h2v1h-2v1h1.5v1H17v2h-1v-5z"/></svg>',
    xls: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#107C41"/><path fill="#fff" d="M7 8l2.5 4L7 16h1.8l1.7-2.8L12.2 16H14l-2.5-4L14 8h-1.8l-1.7 2.8L8.8 8z"/><path fill="#fff" d="M15 8h1.2v6.8H19V16h-4z"/></svg>'
  };

  // ─────────────────────────────────────────────────────────── CSS
  var STYLE = '<style id="vo-css">'
    + '#stockvo-root{font-family:"Nunito Sans",system-ui,sans-serif;color:#1F4A85;width:100%}'
    + '#stockvo-root *{box-sizing:border-box}'
    + '.vo-wrap{padding:4px 2px 40px}'
    + '.vo-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:4px 4px 16px}'
    + '.vo-title{font-size:26px;font-weight:800;letter-spacing:-.5px;line-height:1.1}'
    + '.vo-sub{font-size:13px;color:#7a98c5;margin-top:2px}'
    + '.vo-count{font-size:13px;font-weight:700;color:#2a5ea9;background:#eef4fc;padding:6px 12px;border-radius:20px;white-space:nowrap}'
    + '.vo-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid #e8eef7;border-radius:16px;padding:12px;box-shadow:0 6px 20px rgba(31,74,133,.05)}'
    + '.vo-field{position:relative;flex:1 1 240px;min-width:170px}'
    + '.vo-field svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:#9bb3d1;pointer-events:none}'
    + '.vo-field input{width:100%;border:1.5px solid #e2eaf5;border-radius:11px;padding:11px 12px 11px 38px;font:inherit;font-size:14px;color:#1F4A85;outline:none;transition:border .15s}'
    + '.vo-field input:focus{border-color:#53bda7}.vo-field input::placeholder{color:#9bb3d1}'
    + '.vo-immat{flex:0 1 170px}'
    + '.vo-bar .vo-qsel{flex:0 1 180px;width:auto;min-width:140px;padding:10px 11px;border-radius:11px;font-size:14px}'
    + '@media(max-width:520px){.vo-bar .vo-qsel{flex:1 1 40%}}'
    + '.vo-btn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid #d6e2f2;background:#fff;color:#2a5ea9;font:inherit;font-size:14px;font-weight:700;padding:10px 16px;border-radius:11px;cursor:pointer;transition:all .15s;white-space:nowrap}'
    + '.vo-btn:hover{border-color:#53bda7;color:#1F4A85}.vo-btn svg{width:16px;height:16px}'
    + '.vo-btn.primary{border:none;background:#2a5ea9;color:#fff}.vo-btn.primary:hover{background:#1F4A85;color:#fff}'
    + '.vo-btn.ghost{border:none;background:transparent;color:#7a98c5}.vo-btn.ghost:hover{color:#e24b4a}'
    + '.vo-btn.vo-btn-fiche{padding:7px 12px;font-size:13px;border-radius:9px}'
    + '.vo-btn .vo-fbadge{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#53bda7;color:#fff;font-size:10px;font-weight:800;display:inline-flex;align-items:center;justify-content:center}'
    + '.vo-toggle{display:flex;align-items:center;gap:9px;margin-left:auto;font-size:13px;font-weight:700;color:#7a98c5}'
    + '.vo-switch{position:relative;width:46px;height:26px;border-radius:14px;background:#d8e2f0;cursor:pointer;transition:background .2s;flex:0 0 auto}'
    + '.vo-switch.on{background:#53bda7}.vo-switch::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:left .2s}.vo-switch.on::after{left:23px}'
    + '.vo-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 4px 4px;min-height:2px}'
    + '.vo-chip{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1.5px solid #e2eaf5;color:#2a5ea9;font-size:12.5px;font-weight:700;padding:6px 8px 6px 12px;border-radius:20px}'
    + '.vo-chip b{font-weight:800}'
    + '.vo-chip .vo-cx{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;background:#f0f4fa;color:#7a98c5;cursor:pointer;transition:all .15s}'
    + '.vo-chip .vo-cx:hover{background:#e24b4a;color:#fff}.vo-chip .vo-cx svg{width:9px;height:9px}'
    + '.vo-chip-clear{cursor:pointer;color:#9bb3d1;font-size:12px;font-weight:700;text-decoration:underline;padding:6px 4px}'
    + '.vo-state{padding:60px 20px;text-align:center;color:#9bb3d1;font-size:15px;font-weight:600}'
    + '.vo-spin{width:30px;height:30px;border:3px solid #e2eaf5;border-top-color:#53bda7;border-radius:50%;animation:vospin .8s linear infinite;margin:0 auto 14px}@keyframes vospin{to{transform:rotate(360deg)}}'
    + '.vo-chk{width:16px;height:16px;cursor:pointer;accent-color:#2a5ea9;flex:0 0 auto}'
    // barre de sélection
    + '.vo-selbar{display:flex;align-items:center;gap:14px;background:#eef4fc;border:1px solid #cfe0f5;border-radius:14px;padding:10px 16px;margin:16px 0 0}'
    + '.vo-selbar-n{font-size:14px;font-weight:700;color:#2a5ea9}.vo-selbar-n b{font-weight:800}'
    + '.vo-selbar-acts{display:flex;align-items:center;gap:10px;margin-left:auto;flex-wrap:wrap}'
    + '.vo-logo{background:none;border:none;padding:3px;cursor:pointer;line-height:0;border-radius:10px;position:relative;z-index:1;transition:transform .12s,background .12s}'
    + '.vo-logo:hover{background:#fff;transform:translateY(-1px);box-shadow:0 4px 12px rgba(31,74,133,.15)}'
    + '.vo-logo svg{width:34px;height:34px;display:block;pointer-events:none}.vo-logo:disabled{opacity:.45;cursor:default;transform:none;box-shadow:none}.vo-logo[aria-busy]{opacity:1;cursor:wait}'
    + '.vo-tip{position:fixed;z-index:2000;max-width:280px;background:#1F4A85;color:#fff;font-size:12px;font-weight:600;line-height:1.45;padding:8px 11px;border-radius:9px;box-shadow:0 8px 24px rgba(31,74,133,.3);pointer-events:none;opacity:0;transition:opacity .12s}'
    // pager
    + '.vo-pager{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}'
    + '.vo-pager.top{margin:16px 2px 0}'
    // v27 : barre de pagination (haut et bas) + liste façon Planet VO²
    + '.vl-pbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:14px 2px 0}'
    + '.vl-pbar.bas{margin:14px 2px 0}'
    + '.vl-pinfo{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13px;font-weight:700;color:#7a98c5}'
    + '.vl-pinfo select{border:1.5px solid #e2eaf5;border-radius:9px;padding:7px 9px;font:inherit;font-size:13px;font-weight:700;color:#1F4A85;background:#fff;cursor:pointer;outline:none}'
    + '.vl-pbar .vo-pager{margin:0}'
    + '.vl-canaux{display:flex;flex-wrap:wrap;gap:7px;margin:12px 4px 0}'
    + '.vl-can{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #d6e2f2;background:#fff;color:#2a5ea9;font:inherit;font-size:12.5px;font-weight:700;padding:6px 11px;border-radius:20px;cursor:pointer;transition:all .15s}'
    + '.vl-can:hover{border-color:#53bda7}.vl-can.on{background:#2a5ea9;border-color:#2a5ea9;color:#fff}'
    + '.vl-can-baisse svg{width:14px;height:14px}.vl-can-baisse{border-color:#53bda7;color:#1b7f6a}.vl-can-baisse.on{background:#53bda7;border-color:#53bda7;color:#fff}'
    + '.vl-row.baisse{background:#f1fbf8;box-shadow:inset 4px 0 0 #53bda7}.vl-row.baisse:hover{background:#e8f8f3}.vl-row.baisse.sel{background:#e6f4f6}'
    + '.vl-prix-av{display:inline-block;margin-left:8px;font-size:12.5px;font-weight:700;color:#7a98c5;text-decoration-thickness:1.5px}'
    + '.vl-baisse{display:inline-flex;flex-direction:column;gap:1px;margin-top:6px;padding:5px 9px;border-radius:9px;background:#53bda7;color:#fff;line-height:1.25;max-width:100%}'
    + '.vl-baisse-t{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:800;letter-spacing:.6px;text-transform:uppercase}.vl-baisse-t svg{width:13px;height:13px;flex-shrink:0}'
    + '.vl-baisse-m{font-size:14px;font-weight:800}.vl-baisse-j{font-size:11px;font-weight:600;opacity:.92}'
    + '.vl-can i{font-style:normal;font-size:11px;font-weight:800;opacity:.75}'
    + '.vl-can-lab{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a98c5;align-self:center;margin-right:2px}'
    + '.vl-typ-lab{margin-left:14px}'
    + '.vl-badge.vl-st-pr{background:#fff4dc;color:#8a5d08}.vl-badge.vl-st-im{background:#f0f2f6;color:#5f6f86}'
    + '.vl-vd{font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:7px;background:#e6f6f2;color:#1f8a73;letter-spacing:.02em}'
    + '.vl-head{display:flex;align-items:center;gap:12px;padding:10px 16px;background:#f7faff;border-bottom:1px solid #e8eef7;font-size:12.5px;font-weight:700;color:#7a98c5;flex-wrap:wrap}'
    + '.vl-head label{display:inline-flex;align-items:center;gap:8px;cursor:pointer}'
    + '.vl-head .vl-tri{margin-left:auto;display:flex;align-items:center;gap:7px}'
    + '.vl-head select{border:1.5px solid #e2eaf5;border-radius:9px;padding:6px 9px;font:inherit;font-size:12.5px;font-weight:700;color:#1F4A85;background:#fff;outline:none;cursor:pointer}'
    + '.vl-dir{border:1.5px solid #e2eaf5;background:#fff;color:#2a5ea9;border-radius:9px;width:32px;height:31px;cursor:pointer;font-size:13px;font-weight:800}'
    + '.vl-list{margin-top:12px;background:#fff;border:1px solid #e8eef7;border-radius:16px;overflow:hidden;box-shadow:0 6px 20px rgba(31,74,133,.05)}'
    + '.vl-row{display:grid;grid-template-columns:24px 128px minmax(210px,1.5fr) minmax(150px,1fr) minmax(150px,1fr) minmax(220px,1.7fr) auto;grid-template-areas:"chk img id st loc com act";gap:14px;align-items:start;padding:14px 16px;border-bottom:1px solid #eef2f8}'
    + '.vl-row:last-child{border-bottom:none}.vl-row{cursor:pointer}.vl-row:hover{background:#f5f9ff}.vl-row.sel{background:#f2f7fe}'
    + '.vl-chk{grid-area:chk;padding-top:30px}.vl-img{grid-area:img}.vl-id{grid-area:id;min-width:0}.vl-st{grid-area:st;min-width:0}.vl-loc{grid-area:loc;min-width:0}.vl-com{grid-area:com;min-width:0}.vl-act{grid-area:act}'
    + '.vl-ph{position:relative;width:128px;height:86px;border-radius:10px;overflow:hidden;background:#eef2f8;display:flex;align-items:center;justify-content:center;color:#c0cee0;cursor:pointer}'
    + '.vl-ph img{width:100%;height:100%;object-fit:cover;display:block}.vl-ph svg{width:40px;height:40px}'
    + '.vl-ph .vl-nb{position:absolute;right:6px;bottom:6px;display:inline-flex;align-items:center;gap:4px;background:rgba(31,74,133,.85);color:#fff;font-size:11px;font-weight:800;padding:2px 7px;border-radius:7px}.vl-ph .vl-nb svg{width:12px;height:12px;color:#fff}'
    + '.vl-t{display:flex;align-items:center;gap:7px;font-size:15px;font-weight:800;color:#1F4A85;line-height:1.25}'
    + '.vl-v{font-size:12.5px;font-weight:600;color:#54678a;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.vl-m{font-size:12px;color:#7a98c5;font-weight:600;margin-top:3px;line-height:1.4;overflow-wrap:anywhere}'
    + '.vl-m b{color:#1F4A85;font-weight:700}'
    + '.vl-site{font-size:12px;font-weight:800;color:#2a5ea9;margin-top:4px;text-transform:uppercase;letter-spacing:.02em}'
    + '.vl-badge{display:inline-block;font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:7px;background:#fdecec;color:#c0392b}'
    + '.vl-badge.ok{background:#e7f6f1;color:#1e7a4d}.vl-badge.mid{background:#fff4dc;color:#8a5d08}'
    + '.vl-prix{font-size:17px;font-weight:800;color:#1F4A85;margin-top:6px}'
    + '.vl-pa{font-size:12px;font-weight:700;color:#9a6b00;margin-top:2px}'
    + '.vl-lbl{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#9bb3d1;margin-bottom:3px}'
    + '.vl-lieu{font-size:13px;font-weight:800;color:#1F4A85}'
    + '.vl-cb{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}'
    + '.vl-cbg{font-size:11px;font-weight:800;padding:2px 8px;border-radius:7px;background:#eef4fc;color:#2a5ea9}'
    + '.vl-cbg.marchand{background:#fff4dc;color:#8a5d08}.vl-cbg.hors{background:#f0f2f6;color:#7a8aa3}.vl-cbg.sans{background:#fdecec;color:#c0392b}'
    + '.vl-ctxt{font-size:12.5px;color:#1F4A85;font-weight:600;line-height:1.45;white-space:pre-line;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}'
    + '.vl-com.vide .vl-ctxt{color:#c0cee0;font-weight:600}'
    + '.vl-com.vendu{background:#fdf1f1;border-left:3px solid #e24b4a;border-radius:8px;padding:7px 9px}'
    + '.vl-com.vendu .vl-ctxt{color:#a32d2d}'
    + '.vl-com.neuf{border-left:3px solid #fac055;padding-left:9px}'
    + '.vl-new{display:inline-block;margin-left:5px;font-size:10px;font-weight:800;padding:1px 6px;border-radius:6px;background:#fac055;color:#5a3d05;letter-spacing:0;text-transform:none}'
    + '.vl-act{display:flex;flex-direction:column;gap:5px;align-items:center}'
    + '@media(max-width:1180px){.vl-row{grid-template-columns:24px 112px minmax(0,1.3fr) minmax(0,1fr) auto;grid-template-areas:"chk img id st act" "chk img loc com com";row-gap:10px}.vl-ph{width:112px;height:76px}.vl-act{flex-direction:column}}'
    + '@media(max-width:640px){.vl-row{grid-template-columns:22px 92px minmax(0,1fr);grid-template-areas:"chk img id" "st st st" "loc loc loc" "com com com" "act act act";gap:10px;padding:12px}.vl-chk{padding-top:24px}.vl-ph{width:92px;height:64px}.vl-st,.vl-loc{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}.vl-prix{margin-top:0}.vl-cb{margin-top:0}.vl-lbl{width:100%;margin-bottom:0}.vl-act{flex-direction:row;justify-content:flex-start}.vl-head .vl-tri{margin-left:0}.vl-pbar{flex-direction:column;align-items:stretch}.vl-pbar .vo-pager{justify-content:center}.vl-t{font-size:14px}}'
    + '.vo-pg{min-width:36px;height:36px;padding:0 10px;border:1.5px solid #e2eaf5;background:#fff;color:#2a5ea9;font:inherit;font-size:13px;font-weight:700;border-radius:10px;cursor:pointer;transition:all .15s}'
    + '.vo-pg:hover{border-color:#53bda7}.vo-pg.on{background:#2a5ea9;color:#fff;border-color:#2a5ea9}.vo-pg:disabled{opacity:.4;cursor:default}.vo-pg-dots{color:#9bb3d1;padding:0 4px}'
    // tableau
    + '.vo-tablewrap{margin-top:12px;background:#fff;border:1px solid #e8eef7;border-radius:16px;overflow:auto;box-shadow:0 6px 20px rgba(31,74,133,.05)}'
    + '.vo-table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px;min-width:1400px}'
    + '.vo-table th{position:sticky;top:0;background:#f7faff;color:#7a98c5;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;text-align:left;padding:13px 12px;border-bottom:1px solid #e8eef7;white-space:nowrap;z-index:2}'
    + '.vo-table th.vo-sortable{cursor:pointer;user-select:none}.vo-table th.vo-sortable:hover{color:#2a5ea9}'
    + '.vo-table th .vo-arrow{opacity:.6;font-size:9px;margin-left:3px}'
    + '.vo-table td{padding:9px 12px;border-bottom:1px solid #f1f5fb;white-space:nowrap;vertical-align:middle;background:#fff}'
    + '.vo-table tbody tr:last-child td{border-bottom:none}'
    + '.vo-table tbody tr:hover td{background:#fafcff}'
    + '.vo-table td.vo-frz{position:sticky;z-index:1}'
    + '.vo-table th.vo-frz{position:sticky;z-index:3}'
    + '.vo-table .vo-frz-last{box-shadow:6px 0 8px -6px rgba(31,74,133,.18)}'
    + '.vo-infos{display:flex;align-items:center;gap:5px}'
    + '.vo-iact{display:inline-flex;align-items:center;justify-content:center;width:27px;height:27px;border-radius:8px;cursor:pointer;color:#7a98c5;transition:all .15s;flex:0 0 auto}'
    + '.vo-iact svg{width:15px;height:15px}'
    + '.vo-iact.eye{color:#53bda7}.vo-iact.eye:hover{background:#e7f6f1}'
    + '.vo-iact.globe:hover{background:#eef4fc;color:#2a5ea9}.vo-iact.photos:hover{background:#eef4fc;color:#2a5ea9}'
    + '.vo-iact.rss{color:#cdd9ea;cursor:default}.vo-iact.disabled{opacity:.3;cursor:default}'
    + '.vo-iact.histo{color:#2a5ea9}.vo-iact.histo:hover{background:#eef4fc;color:#1F4A85}'
    + '.vo-iact.web{color:#e39a1c}.vo-iact.web:hover{background:#fdf4e3;color:#c47f0c}'
    + '.vo-iact.cam{color:#2a5ea9}.vo-iact.cam:hover{background:#eef4fc;color:#1F4A85}'
    + '.vo-iact.histo.disabled,.vo-iact.web.disabled,.vo-iact.cam.disabled{color:#9bb3d1;background:none}'
    + '.vo-thumb-wrap{display:inline-flex;flex:0 0 auto}'
    + '.vo-thumb{width:46px;height:32px;border-radius:6px;object-fit:cover;background:#eef2f8}'
    + '.vo-thumb-ph{width:46px;height:32px;border-radius:6px;background:#eef2f8;display:flex;align-items:center;justify-content:center;color:#c0cee0}.vo-thumb-ph svg{width:20px;height:20px}'
    + '.vo-dot{width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;position:relative;cursor:default}'
    + '.vo-dot.green{background:#e7f6f1}.vo-dot.green::after{content:"";width:9px;height:9px;border-radius:50%;background:#2bb673}'
    + '.vo-dot.red{background:#fcebeb;cursor:default}.vo-dot.red::after{content:"";width:9px;height:9px;border-radius:50%;background:#e24b4a}'
    + '.vo-novo{font-weight:800;color:#1F4A85}.vo-link{color:#2a5ea9;font-weight:600}'
    + '.vo-pa{color:#9a6b00;font-weight:700}'
    + '.vo-ca{display:inline-flex;align-items:center;gap:5px;font-weight:800;font-size:12px}.vo-ca i{width:9px;height:9px;border-radius:50%;display:inline-block}'
    // cartes
    + '.vo-grid{margin-top:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}'
    + '.vo-card{background:#fff;border:1px solid #e8eef7;border-radius:16px;overflow:hidden;box-shadow:0 6px 20px rgba(31,74,133,.05);transition:transform .15s,box-shadow .15s;display:flex;flex-direction:column}'
    + '.vo-card:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(31,74,133,.12)}'
    + '.vo-card.sel{outline:2px solid #2a5ea9;outline-offset:-2px}'
    + '.vo-card-img{position:relative;width:100%;aspect-ratio:16/10;background:#eef2f8;overflow:hidden}'
    + '.vo-card-img img{width:100%;height:100%;object-fit:cover;display:block}'
    + '.vo-card-img .vo-ph{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#c0cee0}.vo-card-img .vo-ph svg{width:56px;height:56px}'
    + '.vo-card-acts{position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between}'
    + '.vo-card-acts .vo-grp{display:flex;align-items:center;gap:6px}'
    + '.vo-card-acts .vo-iact{background:rgba(255,255,255,.92);backdrop-filter:blur(4px);box-shadow:0 2px 6px rgba(0,0,0,.12)}'
    + '.vo-cardchk{width:18px;height:18px;accent-color:#2a5ea9;cursor:pointer;background:#fff;border-radius:4px}'
    + '.vo-card-ca{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.94);backdrop-filter:blur(4px);padding:4px 9px;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,.1)}'
    + '.vo-card-body{padding:13px 15px 15px;display:flex;flex-direction:column;gap:9px;flex:1}'
    + '.vo-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}'
    + '.vo-card-name{font-size:15px;font-weight:800;line-height:1.2}.vo-card-name .vo-vers{display:block;font-size:12px;font-weight:600;color:#7a98c5;margin-top:1px}'
    + '.vo-card-price{font-size:17px;font-weight:800;color:#53bda7;white-space:nowrap}'
    + '.vo-card-pa{font-size:11.5px;color:#9a6b00;font-weight:700;margin-top:1px}'
    + '.vo-card-site{font-size:12px;color:#2a5ea9;font-weight:700}'
    + '.vo-card-meta{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;font-size:12px;color:#54678a;border-top:1px solid #f1f5fb;padding-top:9px}.vo-card-meta b{color:#1F4A85;font-weight:700}'
    + '.vo-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto}.vo-card-foot .vo-meta-s{font-size:11.5px;color:#9bb3d1;font-weight:700}'
    // modal filtre
    + '.vo-modal-bg{position:fixed;inset:0;background:rgba(31,74,133,.45);z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px}'
    + '.vo-modal{background:#f7faff;border-radius:20px;width:1080px;max-width:100%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px rgba(31,74,133,.35)}'
    + '.vo-modal-head{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;background:#fff;border-bottom:1px solid #e8eef7}.vo-modal-head h3{font-size:18px;font-weight:800;margin:0}'
    + '.vo-modal-x{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;cursor:pointer;color:#7a98c5;transition:all .15s}.vo-modal-x:hover{background:#f0f4fa;color:#e24b4a}.vo-modal-x svg{width:18px;height:18px}'
    + '.vo-modal-body{padding:18px 22px;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}'
    + '.vo-fcol{display:flex;flex-direction:column;gap:12px}'
    + '.vo-fsec{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#fff;padding:9px 12px;border-radius:10px;text-align:center}.vo-fsec.b{background:#2a5ea9}.vo-fsec.g{background:#53bda7}.vo-fsec.o{background:#fac055;color:#5a3d05}'
    + '.vo-lab{font-size:11px;font-weight:700;color:#7a98c5;margin:2px 2px -4px}'
    + '.vo-sel{width:100%;border:1.5px solid #e2eaf5;border-radius:10px;padding:9px 11px;font:inherit;font-size:13px;color:#1F4A85;background:#fff;outline:none;cursor:pointer}.vo-sel:focus{border-color:#53bda7}'
    + '.vo-tri{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1.5px solid #e2eaf5;border-radius:10px;padding:8px 11px}'
    + '.vo-tri-lab{font-size:12.5px;font-weight:700;color:#54678a}.vo-tri-opts{display:flex;gap:3px}'
    + '.vo-tri-opt{font-size:11.5px;font-weight:700;color:#7a98c5;padding:4px 9px;border-radius:7px;cursor:pointer;transition:all .12s}.vo-tri-opt.on{background:#2a5ea9;color:#fff}'
    + '.vo-range{display:flex;align-items:center;gap:7px}.vo-range input{width:100%;border:1.5px solid #e2eaf5;border-radius:9px;padding:8px 10px;font:inherit;font-size:12.5px;color:#1F4A85;outline:none}.vo-range input:focus{border-color:#53bda7}.vo-range span{font-size:11px;color:#9bb3d1;font-weight:700}'
    + '.vo-modal-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 22px;background:#fff;border-top:1px solid #e8eef7}'
    + '.vo-foot-btn{flex:1;padding:12px;border-radius:12px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;border:1.5px solid #d6e2f2;background:#fff;color:#2a5ea9;transition:all .15s}.vo-foot-btn:hover{border-color:#53bda7}.vo-foot-btn.primary{border:none;background:#2a5ea9;color:#fff}.vo-foot-btn.primary:hover{background:#1F4A85}'
    // responsive
    + '@media(max-width:900px){.vo-modal-body{grid-template-columns:1fr}}'
    + '@media(max-width:760px){.vo-head{flex-direction:column;align-items:flex-start;gap:6px}.vo-title{font-size:22px}.vo-toggle{margin-left:0}.vo-grid{grid-template-columns:1fr;gap:14px}.vo-modal{border-radius:0;max-height:100vh;height:100vh;width:100vw}.vo-modal-bg{padding:0}.vo-selbar{flex-wrap:wrap}.vo-selbar-acts{margin-left:0;width:100%}}'
    + '@media(max-width:520px){.vo-card-meta{grid-template-columns:1fr 1fr}.vo-field{flex:1 1 100%}.vo-immat{flex:1 1 100%}}'
    + '</style>';

  // ─────────────────────────────────────────────────────────── colonnes tableau
  function columns() {
    var cols = [
      { k: '__chk', t: '', w: 40, kind: 'chk', frz: 0 },
      { k: '__infos', t: 'Infos', w: 222, kind: 'infos', frz: 1, frzLast: true },
      { k: 'NUMERO_POLICE', t: 'N° police', w: 112, sort: true },
      { k: 'NO_IMMAT', t: 'Immat', w: 100, sort: true },
      { k: 'VIN', t: 'VIN', w: 150, sort: true },
      { k: 'NBJ', t: 'NBJ', sort: true }, { k: 'MARQUE_DMS', t: 'Marque', sort: true }, { k: 'MODELE_DMS', t: 'Modèle', sort: true },
      { k: 'DESIGN', t: 'Désignation', sort: true }, { k: 'PVENTE', t: 'Prix', sort: true }
    ];
    if (S.showPA) cols.push({ k: 'PA_HT_TTC', t: 'PA HT/TTC', sort: true });
    cols = cols.concat([
      { k: 'KMS', t: 'Kms', sort: true }, { k: 'D_1MEC', t: 'PMEC', sort: true }, { k: 'GAR', t: 'Garantie', sort: true },
      { k: 'CRITAIR', t: "Crit'Air", sort: true }, { k: 'CV_DIN', t: 'CV', sort: true }, { k: 'TAUX_CO2', t: 'CO2', sort: true },
      { k: 'TVA', t: 'TVA', sort: true }, { k: 'COULEUR_DMS', t: 'Couleur', sort: true }, { k: 'SITE', t: 'Site', sort: true },
      { k: 'LABEL_Codifie', t: 'Label', sort: true }, { k: 'ORIGINEACHAT_Codifie', t: 'Origine', sort: true },
      { k: 'LIEU_STOCKAGE_Codifie', t: 'Stockage', sort: true }, { k: 'DETAIL_STOCKAGE_Codifie', t: 'Détail st.', sort: true }
    ]);
    return cols;
  }
  // v22-v25 : colonnes figees. c.frz = rang de la colonne figee (0, 1…) ; le
  // decalage gauche de chacune est mesure apres affichage (figerColonnes).
  function frzAttr(c) {
    var st = c.w ? 'min-width:' + c.w + 'px;width:' + c.w + 'px;' : '';
    if (c.frz != null) st += 'left:0px;';
    var at = c.frz != null ? ' class="vo-frz' + (c.frzLast ? ' vo-frz-last' : '') + '" data-frz="' + c.frz + '"' : '';
    return at + (st ? ' style="' + st + '"' : '');
  }
  // Decalage de chaque colonne figee = somme des largeurs REELLES des colonnes
  // figees qui la precedent, lues sur l'en-tete.
  function figerColonnes(host) {
    var ths = host.querySelectorAll('.vo-table thead th.vo-frz');
    var left = 0;
    for (var i = 0; i < ths.length; i++) {
      var rang = ths[i].getAttribute('data-frz');
      var cells = host.querySelectorAll('.vo-table [data-frz="' + rang + '"]');
      for (var j = 0; j < cells.length; j++) cells[j].style.left = left + 'px';
      left += ths[i].getBoundingClientRect().width;
    }
  }

  // ─────────────────────────────────────────────────────────── cellules
  // v16 : clé = historique véhicule (bleue, grise sans facture) ; planète orange =
  // annonce sur teamcolin.fr (grise si non publiée) ; appareil photo = diaporama.
  // v25 : met a jour les pictos cle deja affiches, sans re-rendre la liste.
  function majPictosHisto() {
    var r0 = root(); if (!r0 || !S.histo) return;
    r0.querySelectorAll('.vo-iact.histo[data-vin]').forEach(function (el) {
      var vin = el.getAttribute('data-vin'), nb = S.histo[vin] || 0;
      if (nb === 0) {
        // clone = meme picto sans l'ecouteur de clic pose au rendu
        var mort = el.cloneNode(true);
        mort.classList.add('disabled'); mort.removeAttribute('data-act');
        mort.setAttribute('title', 'Aucun historique pour ce véhicule');
        el.replaceWith(mort);
      } else {
        el.setAttribute('title', 'Historique véhicule · ' + nb + ' facture' + (nb > 1 ? 's' : ''));
      }
    });
  }
  function pictoHisto(r) {
    var nb = S.histo ? (S.histo[r.VIN] || 0) : null;
    if (nb === 0) return '<span class="vo-iact histo disabled" title="Aucun historique pour ce véhicule">' + IC.wrench + '</span>';
    return '<span class="vo-iact histo" data-act="histo" data-vin="' + esc(r.VIN) + '" title="Historique véhicule' + (nb ? ' · ' + nb + ' facture' + (nb > 1 ? 's' : '') : '') + '">' + IC.wrench + '</span>';
  }
  function pictoWeb(r) {
    if (!notEmpty(r.LIEN_ANNONCE)) return '<span class="vo-iact web disabled" title="Pas d’annonce publiée sur le site">' + IC.globe + '</span>';
    return '<span class="vo-iact web" data-act="globe" data-url="' + esc(r.LIEN_ANNONCE) + '" title="Voir l’annonce sur le site">' + IC.globe + '</span>';
  }
  function pictoPhotos(r) {
    var n = nbPhotos(r);
    if (!hasPhoto(r)) return '<span class="vo-iact cam disabled" title="Aucune photo">' + IC.camera + '</span>';
    return '<span class="vo-iact cam" data-act="photos" data-vin="' + esc(r.VIN) + '" title="Diaporama' + (n ? ' · ' + n + ' photo' + (n > 1 ? 's' : '') : '') + '">' + IC.camera + '</span>';
  }
  function infosHtml(r) {
    var hasUrl = notEmpty(r.URL360), cm = contremarque(r), img = mainImage(r);
    var thumb = img
      ? '<span class="vo-thumb-wrap"><img class="vo-thumb" src="' + esc(img) + '" data-vin="' + esc(r.VIN) + '" loading="lazy" onerror="__voImgErr(this)"><span class="vo-thumb-ph" style="display:none">' + IC.car + '</span></span>'
      : '<span class="vo-thumb-ph">' + IC.car + '</span>';
    return '<div class="vo-infos">'
      + '<span class="vo-iact eye" data-act="eye" data-vin="' + esc(r.VIN) + '" title="Fiche VO">' + IC.eye + '</span>'
      + pictoHisto(r) + pictoWeb(r) + pictoPhotos(r)
      + thumb
      + '<span class="vo-dot ' + (cm ? 'red' : 'green') + '" data-vin="' + esc(r.VIN) + '" data-cm="' + esc(r.ID_CM || '') + '"' + (cm ? '' : ' title="Disponible à la vente"') + '></span>'
      + '</div>';
  }
  function cellInner(r, key) {
    var ca;
    switch (key) {
      case 'NUMERO_POLICE': return policeHtml(r);
      case 'NO_IMMAT': return esc(r.NO_IMMAT || '-');
      case 'VIN': return '<span style="color:#9bb3d1;font-size:12px">' + esc(r.VIN || '-') + '</span>';
      case 'NBJ': var nb = nbjDays(r); return nb == null ? '-' : '<span title="Entré le ' + esc(fmtDateFR(r.D_ACHAT)) + '">' + nb + '</span>';
      case 'MARQUE_DMS': return esc(r.MARQUE_DMS || '-');
      case 'MODELE_DMS': return esc(r.MODELE_DMS || '-');
      case 'DESIGN': return esc(designation(r));
      case 'PVENTE': return '<b>' + esc(priceTxt(r)) + '</b>';
      case 'PA_HT_TTC': return '<span class="vo-pa">' + esc(eur(r.PA_HT_TTC)) + '</span>';
      case 'KMS': return '<span class="vo-link">' + (num(r.KMS) == null ? '-' : num(r.KMS).toLocaleString('fr-FR')) + '</span>';
      case 'D_1MEC': return esc(fmtDateFR(r.D_1MEC));
      case 'GAR': return esc(garantieTxt(r));
      case 'CRITAIR': ca = critair(r); return '<span class="vo-ca"><i style="background:' + ca.color + '"></i>' + (ca.n === 99 ? 'NC' : ca.n) + '</span>';
      case 'CV_DMS': return esc(r.CV_DMS || '-');
      case 'TAUX_CO2': return esc(r.TAUX_CO2 || '-');
      case 'TVA': return esc(r.TVA || '-');
      case 'COULEUR_DMS': return esc(r.COULEUR_DMS || '-');
      case 'SITE': return '<span class="vo-link">' + esc(r.SITE || '-') + '</span>';
      case 'LABEL_Codifie': return '<span class="vo-link">' + esc(r.LABEL_Codifie || '-') + '</span>';
      case 'ORIGINEACHAT_Codifie': return '<span class="vo-link">' + esc(r.ORIGINEACHAT_Codifie || '-') + '</span>';
      case 'LIEU_STOCKAGE_Codifie': return '<span class="vo-link">' + esc(r.LIEU_STOCKAGE_Codifie || '-') + '</span>';
      case 'DETAIL_STOCKAGE_Codifie': return '<span class="vo-link">' + esc(r.DETAIL_STOCKAGE_Codifie || '-') + '</span>';
      default: return '-';
    }
  }
  function thHtml(cols) {
    return cols.map(function (c) {
      if (c.kind === 'chk') return '<th' + frzAttr(c) + '><input type="checkbox" class="vo-chk" id="vo-selall"></th>';
      var cl = c.sort ? 'vo-sortable' : '';
      var ar = (c.sort && S.sortKey === c.k) ? '<span class="vo-arrow">' + (S.sortDir === 'asc' ? '▲' : '▼') + '</span>' : '';
      return '<th' + (cl ? ' class="' + cl + '"' : '') + frzAttr(c) + (c.sort ? ' data-sort="' + c.k + '"' : '') + '>' + esc(c.t) + ar + '</th>';
    }).join('');
  }
  function rowHtml(r, cols) {
    var tds = cols.map(function (c) {
      var inner;
      if (c.kind === 'chk') inner = '<input type="checkbox" class="vo-chk vo-rowchk" data-vin="' + esc(r.VIN) + '"' + (S.sel[r.VIN] ? ' checked' : '') + '>';
      else if (c.kind === 'infos') inner = infosHtml(r);
      else inner = cellInner(r, c.k);
      return '<td' + frzAttr(c) + '>' + inner + '</td>';
    }).join('');
    return '<tr>' + tds + '</tr>';
  }

  // ─────────────────────────────────────────────────────────── carte
  function cardHtml(r) {
    var img = mainImage(r), ca = critair(r), cm = contremarque(r), hasUrl = notEmpty(r.URL360), sel = !!S.sel[r.VIN];
    var imgPart = img
      ? '<img src="' + esc(img) + '" alt="" data-vin="' + esc(r.VIN) + '" loading="lazy" onerror="__voImgErr(this)"><div class="vo-ph" style="display:none">' + IC.car + '</div>'
      : '<div class="vo-ph">' + IC.car + '</div>';
    return '<div class="vo-card' + (sel ? ' sel' : '') + '">'
      + '<div class="vo-card-img">' + imgPart
      + '<div class="vo-card-acts">'
      + '<div class="vo-grp">'
      + '<input type="checkbox" class="vo-cardchk" data-vin="' + esc(r.VIN) + '"' + (sel ? ' checked' : '') + ' title="Sélectionner">'
      + '<span class="vo-iact eye" data-act="eye" data-vin="' + esc(r.VIN) + '" title="Fiche VO">' + IC.eye + '</span>'
      + '<span class="vo-dot ' + (cm ? 'red' : 'green') + '" data-vin="' + esc(r.VIN) + '" data-cm="' + esc(r.ID_CM || '') + '"' + (cm ? '' : ' title="Disponible à la vente"') + '></span>'
      + '</div>'
      + '<div class="vo-grp">'
      + pictoHisto(r) + pictoWeb(r) + pictoPhotos(r)
      + '</div>'
      + '</div>'
      + '<div class="vo-card-ca"><span class="vo-ca"><i style="background:' + ca.color + '"></i>' + esc(ca.label) + '</span></div>'
      + '</div>'
      + '<div class="vo-card-body">'
      + '<div class="vo-card-top"><div><div class="vo-card-name">' + esc((r.MARQUE_DMS || '') + ' ' + (r.MODELE_DMS || '')) + '<span class="vo-vers">' + esc(designation(r)) + '</span></div></div>'
      + '<div style="text-align:right"><div class="vo-card-price">' + esc(priceTxt(r)) + '</div>' + (S.showPA ? '<div class="vo-card-pa">PA ' + esc(eur(r.PA_HT_TTC)) + '</div>' : '') + '</div></div>'
      + '<div class="vo-card-site">' + esc(r.SITE || '-') + '</div>'
      + '<div class="vo-card-meta">'
      + '<div>N° <b>' + policeHtml(r) + '</b></div><div style="text-align:right">' + esc(r.NO_IMMAT || '-') + '</div>'
      + '<div><b>' + esc(kmTxt(r)) + '</b></div><div style="text-align:right">' + esc(r.BOITEV_EUROTAX || '-') + '</div>'
      + '<div>' + esc(fmtDateFR(r.D_1MEC)) + '</div><div style="text-align:right">' + esc(r.CARBURANT_DMS || '-') + '</div>'
      + '</div>'
      + '<div class="vo-card-foot"><span class="vo-meta-s">' + (nbjDays(r) == null ? '-' : nbjDays(r) + ' jrs en stock') + '</span><span class="vo-meta-s">' + esc(garantieTxt(r)) + '</span></div>'
      + '</div>'
      + '</div>';
  }

  // ─────────────────────────────────────────────────────────── v27 : ligne de liste
  var MOIS_C = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  function moisAn(iso) { if (!notEmpty(iso)) return null; var p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? MOIS_C[Number(p[1]) - 1] + ' ' + p[0] : null; }
  function ligneHtml(r) {
    var img = mainImage(r), sel = !!S.sel[r.VIN], cm = contremarque(r), n = nbPhotos(r);
    var nb = nbjDays(r);
    var ph = img
      ? '<img src="' + esc(img) + '" alt="" data-vin="' + esc(r.VIN) + '" loading="lazy" onerror="__voImgErr(this)"><span class="vo-thumb-ph" style="display:none">' + IC.car + '</span>'
      : IC.car;
    var ident = [r.NO_IMMAT, notEmpty(r.NUMERO_POLICE) ? r.NUMERO_POLICE : r.NO_VO, r.VIN].filter(notEmpty).map(esc).join(' | ');
    var meta2 = [moisAn(r.D_1MEC), (num(r.KMS) != null ? num(r.KMS).toLocaleString('fr-FR') + ' km' : null), r.COULEUR_DMS].filter(notEmpty).map(esc).join(' | ');
    var stv = statutDe(r);
    var badge = stv === 'PREVISION_RENTREE' ? '<span class="vl-badge vl-st-pr">Prévision de rentrée</span>'
      : stv === 'IMMOBILISE' ? '<span class="vl-badge vl-st-im">Immobilisé</span>'
      : nb == null ? '' : '<span class="vl-badge' + (nb <= 60 ? ' ok' : nb <= 120 ? ' mid' : '') + '">En stock (' + nb + ' jour' + (nb > 1 ? 's' : '') + ')</span>';
    // canal
    var cb = '';
    if (S.pvoActif) {
      if (r.PVO_EN_STOCK !== true) cb = '<span class="vl-cbg hors" title="' + esc(libCanaux(r)) + '">Hors PVO²</span>';
      else {
        var cs = canauxDe(r);
        cb = cs.length ? cs.map(function (k) { var d = CANAUX_PVO.find(function (x) { return x.k === k; }); return '<span class="vl-cbg ' + esc(k) + '">' + esc(d ? d.t : k) + '</span>'; }).join('') : '<span class="vl-cbg sans">Sans canal</span>';
      }
    }
    // commentaire Planet VO²
    var com = r.PVO_COMMENTAIRE, age = commentAge(r);
    var neuf = com && age != null && age < 48 * 3600000;
    var vendu = com && RX_VENDU.test(com);
    var comHtml = S.pvoActif
      ? '<div class="vl-com' + (com ? '' : ' vide') + (vendu ? ' vendu' : '') + (neuf && !vendu ? ' neuf' : '') + '"' + (com ? ' title="' + esc(com) + '"' : '') + '>'
        + '<div class="vl-lbl">Commentaire PVO²' + (age != null && com ? ' · ' + esc(depuisTxt(age)) : '') + (neuf ? '<span class="vl-new">nouveau</span>' : '') + '</div>'
        + '<div class="vl-ctxt">' + (com ? esc(com) : 'Aucun commentaire') + '</div></div>'
      : '<div class="vl-com"></div>';
    return '<div class="vl-row' + (sel ? ' sel' : '') + (baisseDe(r) ? ' baisse' : '') + '" data-vin="' + esc(r.VIN) + '">'
      + '<div class="vl-chk"><input type="checkbox" class="vo-chk vo-rowchk" data-vin="' + esc(r.VIN) + '"' + (sel ? ' checked' : '') + '></div>'
      + '<div class="vl-img"><div class="vl-ph"' + (hasPhoto(r) ? ' data-act="photos" data-vin="' + esc(r.VIN) + '" title="Diaporama"' : '') + '>' + ph
      + (n ? '<span class="vl-nb">' + IC.camera + n + '</span>' : '') + '</div></div>'
      + '<div class="vl-id">'
      + '<div class="vl-t"><span class="vo-dot ' + (cm ? 'red' : 'green') + '" data-vin="' + esc(r.VIN) + '" data-cm="' + esc(r.ID_CM || '') + '"' + (cm ? '' : ' title="Disponible à la vente"') + '></span>' + esc(((r.MARQUE_DMS || '') + ' ' + (r.MODELE_DMS || '')).trim() || '-') + (typeDe(r) === 'VD' ? '<span class="vl-vd" title="Véhicule de démonstration">Démo</span>' : '') + '</div>'
      + '<div class="vl-v" title="' + esc(designation(r)) + '">' + esc(designation(r)) + '</div>'
      + '<div class="vl-m">' + (ident || '-') + '</div>'
      + (meta2 ? '<div class="vl-m">' + meta2 + '</div>' : '')
      + '<div class="vl-site">' + esc(r.SITE || '-') + '</div>'
      + '</div>'
      + '<div class="vl-st">' + badge
      + '<div class="vl-prix">' + esc(priceTxt(r)) + (baisseDe(r) ? '<s class="vl-prix-av">' + esc(eur(baisseDe(r).prix_avant)) + '</s>' : '') + '</div>'
      + (baisseDe(r) ? baisseLigneHtml(baisseDe(r)) : '')
      + (S.showPA ? '<div class="vl-pa">PA ' + esc(eur(r.PA_HT_TTC)) + '</div>' : '')
      + (notEmpty(r.ORIGINEACHAT_Codifie) ? '<div class="vl-m">Origine : <b>' + esc(r.ORIGINEACHAT_Codifie) + '</b></div>' : '')
      + (notEmpty(r.LABEL_Codifie) ? '<div class="vl-m">Label : <b>' + esc(r.LABEL_Codifie) + '</b></div>' : '')
      + '</div>'
      + '<div class="vl-loc"><div class="vl-lbl">Lieu / Emplacement</div>'
      + '<div class="vl-lieu">' + esc(r.LIEU_STOCKAGE_Codifie || '-') + '</div>'
      + (notEmpty(r.DETAIL_STOCKAGE_Codifie) ? '<div class="vl-m">' + esc(r.DETAIL_STOCKAGE_Codifie) + '</div>' : '')
      + (cb ? '<div class="vl-cb">' + cb + '</div>' : '')
      + '</div>'
      + comHtml
      + '<div class="vl-act">'
      + '<span class="vo-iact eye" data-act="eye" data-vin="' + esc(r.VIN) + '" title="Fiche VO">' + IC.eye + '</span>'
      + pictoHisto(r) + pictoWeb(r)
      + '</div>'
      + '</div>';
  }
  var TRIS = [
    ['NBJ', 'Jours en stock'], ['PVENTE', 'Prix'], ['KMS', 'Kilométrage'], ['D_1MEC', 'Mise en circulation'],
    ['NUMERO_POLICE', 'N° de police'], ['DESIGN', 'Modèle'], ['COMMENT', 'Commentaire PVO² modifié'], ['BAISSE', 'Baisse de prix récente'], ['SITE', 'Site']
  ];
  function enteteListe() {
    var opts = TRIS.map(function (t) { return '<option value="' + t[0] + '"' + (S.sortKey === t[0] ? ' selected' : '') + '>' + esc(t[1]) + '</option>'; }).join('');
    return '<div class="vl-head"><label><input type="checkbox" class="vo-chk" id="vo-selall">Tout sélectionner</label>'
      + '<div class="vl-tri">Trier par <select id="vl-tri">' + opts + '</select>'
      + '<button type="button" class="vl-dir" id="vl-dir" title="' + (S.sortDir === 'asc' ? 'Croissant' : 'Décroissant') + '">' + (S.sortDir === 'asc' ? '↑' : '↓') + '</button></div></div>';
  }
  function barrePages(total, cls) {
    var pp = defaultPerPage(), page = S.page;
    var de = total ? (page - 1) * pp + 1 : 0, a = Math.min(total, page * pp);
    var opts = [10, 20, 30, 50, 100, 200].map(function (v) { return '<option value="' + v + '"' + (v === pp ? ' selected' : '') + '>' + v + '</option>'; }).join('');
    return '<div class="vl-pbar ' + (cls || '') + '"><div class="vl-pinfo"><span>' + de + '–' + a + ' sur ' + total + '</span>'
      + '<span>Afficher <select class="vl-pp">' + opts + '</select> par page</span></div>'
      + pagerHtml(total, page, pp, '') + '</div>';
  }
  // v30 : boutons VO / VD (compte : tous les autres filtres, sauf le type)
  function typesHtml() {
    if (!S.raw.some(function (r) { return typeDe(r) === 'VD'; })) return '';
    var sel = S.f.types || [];
    var memo = S.f.types; S.f.types = null;
    var base = S.raw.filter(passFilters);
    S.f.types = memo;
    return '<span class="vl-can-lab vl-typ-lab">Type</span>' + TYPES_VO.map(function (c) {
      var n = base.filter(function (r) { return typeDe(r) === c.k; }).length;
      return '<button type="button" class="vl-can' + (sel.indexOf(c.k) !== -1 ? ' on' : '') + '" data-type="' + c.k + '">' + esc(c.t) + ' <i>' + n + '</i></button>';
    }).join('');
  }
  // v32 : boutons de statut (compte : tous les autres filtres, sauf le statut)
  function statutsHtml() {
    if (!statutsActifs()) return '';
    var sel = S.f.statuts || [];
    var memo = S.f.statuts; S.f.statuts = null;
    var base = S.raw.filter(passFilters);
    S.f.statuts = memo;
    return '<div class="vl-canaux"><span class="vl-can-lab">Statut</span>' + STATUTS_VO.map(function (c) {
      var n = base.filter(function (r) { return statutDe(r) === c.k; }).length;
      return '<button type="button" class="vl-can' + (sel.indexOf(c.k) !== -1 ? ' on' : '') + '" data-statut="' + c.k + '">' + esc(c.t) + ' <i>' + n + '</i></button>';
    }).join('') + '</div>';
  }
  function canauxHtml() {
    if (!S.pvoActif) { var t0 = typesHtml() + baisseBtnHtml(); return statutsHtml() + (t0 ? '<div class="vl-canaux">' + t0 + '</div>' : ''); }
    var sel = S.f.canaux || [];
    // compte : tous les autres filtres appliqués, sauf le canal
    var memo = S.f.canaux; S.f.canaux = null;
    var base = S.raw.filter(passFilters);
    S.f.canaux = memo;
    return statutsHtml() + '<div class="vl-canaux"><span class="vl-can-lab">Canal PVO²</span>' + CANAUX_PVO.map(function (c) {
      if (!canalVisible(c.k)) return '';   // v50
      var n = base.filter(function (r) { return canalDe(r, c.k); }).length;
      // v31 : « Hors PVO² » n'a plus de sens quand le stock VO vient de Planet VO² : masqué s'il est vide.
      if (c.k === 'hors' && !n) return '';
      return '<button type="button" class="vl-can' + (sel.indexOf(c.k) !== -1 ? ' on' : '') + '" data-canal="' + c.k + '">' + esc(c.t) + ' <i>' + n + '</i></button>';
    }).join('') + typesHtml() + baisseBtnHtml() + '</div>';
  }

  // ─────────────────────────────────────────────────────────── v40 : baisses de prix
  var BAISSE_JOURS = 15;
  var IC_BAISSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 7 9 13 13 9 21 17"/><polyline points="15 17 21 17 21 11"/></svg>';
  function chargerBaisses(c) {
    if (!c || typeof c.rpc !== 'function') return;
    c.rpc('vo_baisses_prix', { p_jours: BAISSE_JOURS }).then(function (q) {
      if (q.error) throw q.error;
      var m = {}; (q.data || []).forEach(function (x) { if (x && x.vin && num(x.baisse) > 0) m[x.vin] = x; });
      S.baisses = m;
      if (!S.loading && !S.error) renderContent();
    }).catch(function (e) { console.warn('[vo] vo_baisses_prix', e && (e.message || e)); S.baisses = null; });
  }
  function baisseDe(r) {
    var vin = r && (typeof r === 'string' ? r : r.VIN);
    var b = vin && S.baisses ? S.baisses[vin] : null;
    return b && num(b.baisse) > 0 ? b : null;
  }
  function baisseDepuis(b) {
    var j = num(b.jours); if (j == null || j < 0) j = 0;
    return j === 0 ? "aujourd'hui" : 'depuis ' + j + ' jour' + (j > 1 ? 's' : '');
  }
  function baisseTitre(b) {
    var d = b.baisse_le ? new Date(b.baisse_le) : null;
    return 'Prix passé de ' + eur(b.prix_avant) + ' à ' + eur(b.prix) + (d && !isNaN(d) ? ' le ' + d.toLocaleDateString('fr-FR') : '');
  }
  function baisseLigneHtml(b) {
    return '<div class="vl-baisse" title="' + esc(baisseTitre(b)) + '">'
      + '<span class="vl-baisse-t">' + IC_BAISSE + 'Baisse de prix</span>'
      + '<span class="vl-baisse-m">−' + esc(eur(b.baisse)) + ' TTC</span>'
      + '<span class="vl-baisse-j">' + esc(baisseDepuis(b)) + '</span></div>';
  }
  function baisseBtnHtml() {
    if (!S.baisses) return '';
    var memo = S.f.baisse; S.f.baisse = null;
    var n = S.raw.filter(passFilters).filter(function (r) { return baisseDe(r); }).length;
    S.f.baisse = memo;
    if (!n && !S.f.baisse) return '';
    return '<span class="vl-can-lab vl-typ-lab">Prix</span><button type="button" class="vl-can vl-can-baisse' + (S.f.baisse ? ' on' : '') + '" data-baisse="1" title="Baisses de prix des ' + BAISSE_JOURS + ' derniers jours">' + IC_BAISSE + 'Prix en baisse <i>' + n + '</i></button>';
  }

  // ─────────────────────────────────────────────────────────── pager / selbar
  function pagerHtml(total, page, perPage, cls) {
    var pages = Math.max(1, Math.ceil(total / perPage));
    if (pages <= 1) return '';
    var out = '<button class="vo-pg" data-pg="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + '>‹</button>';
    var list = [];
    for (var i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - page) <= 1) list.push(i); else if (list[list.length - 1] !== '…') list.push('…'); }
    list.forEach(function (i) { out += i === '…' ? '<span class="vo-pg-dots">…</span>' : '<button class="vo-pg' + (i === page ? ' on' : '') + '" data-pg="' + i + '">' + i + '</button>'; });
    out += '<button class="vo-pg" data-pg="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + '>›</button>';
    return '<div class="vo-pager ' + (cls || '') + '">' + out + '</div>';
  }
  function selbarHtml() {
    var n = selCount();
    return '<div class="vo-selbar" id="vo-selbar"' + (n ? '' : ' style="display:none"') + '>'
      + '<span class="vo-selbar-n"><b id="vo-seln">' + n + '</b> véhicule(s) sélectionné(s)</span>'
      + '<div class="vo-selbar-acts">'
      + '<button type="button" class="vo-logo" id="vo-pdf" title="Fiche vitrine (PDF, 2 pages par véhicule)" onclick="window.__voFiches()">' + LOGO.pdf + '</button>'
      + '<button type="button" class="vo-logo" id="vo-xls" title="Exporter la sélection (Excel)" onclick="window.__voExcel()">' + LOGO.xls + '</button>'
      + '<button type="button" class="vo-btn ghost" id="vo-selclear" onclick="window.__voClearSel()">Effacer la sélection</button>'
      + '</div></div>';
  }

  // ─────────────────────────────────────────────────────────── rendu contenu
  function renderContent() {
    var host = root() && root().querySelector('#vo-content');
    if (!host) return;
    if (S.loading) { host.innerHTML = '<div class="vo-state"><div class="vo-spin"></div>Chargement du stock…</div>'; return; }
    if (S.error) { host.innerHTML = '<div class="vo-state">Erreur de chargement.<br><span style="font-size:12px">' + esc(S.error) + '</span></div>'; return; }

    var data = filtered();
    var perPage = defaultPerPage();
    var pages = Math.max(1, Math.ceil(data.length / perPage));
    if (S.page > pages) S.page = pages;
    var slice = data.slice((S.page - 1) * perPage, S.page * perPage);

    var cnt = root().querySelector('.vo-count');
    if (cnt) cnt.textContent = data.length + ' véhicule' + (data.length > 1 ? 's' : '') + " d'occasion";

    // v27 : liste façon Planet VO², pagination en haut ET en bas.
    var top = canauxHtml() + selbarHtml() + barrePages(data.length, 'haut');
    if (!slice.length) { host.innerHTML = top + '<div class="vo-state">Aucun véhicule ne correspond aux filtres.</div>'; bindContent(host); return; }
    host.innerHTML = top + '<div class="vl-list">' + enteteListe() + slice.map(ligneHtml).join('') + '</div>'
      + barrePages(data.length, 'bas');
    bindContent(host);
  }

  // ─────────────────────────────────────────────────────────── chips
  function chipDefs() {
    var f = S.f, out = [];
    function add(key, label, val) { if (val != null) out.push({ key: key, label: label, val: val }); }
    add('reseau', 'Réseau', f.reseau); add('affaire', 'Affaire', f.affaire); add('site', 'Site', f.site);
    add('societe', 'Société', f.societe); add('pointVente', 'Point de vente', f.pointVente);
    add('marque', 'Marque', f.marque); add('modele', 'Modèle', f.modele); add('version', 'Version', f.version);
    add('label', 'Label', f.label); add('stockage', 'Lieu', f.stockage);
    add('carrosserie', 'Carrosserie', f.carrosserie); add('carburant', 'Carburant', f.carburant); add('boite', 'Boîte', f.boite);
    if (f.photos != null) add('photos', 'Photos', f.photos ? 'Oui' : 'Non');
    if (f.contremarque != null) add('contremarque', 'Contremarqué', f.contremarque ? 'Oui' : 'Non');
    if (f.eurotax != null) add('eurotax', 'Codifié Eurotax', f.eurotax ? 'Oui' : 'Non');
    if (f.infomediaire != null) add('infomediaire', 'Codifié Infomédiaire', f.infomediaire ? 'Oui' : 'Non');
    if (f.tvaRecup != null) add('tvaRecup', 'TVA récup.', f.tvaRecup ? 'Oui' : 'Non');
    if (f.pretVente != null) add('pretVente', 'Prêt à la vente', f.pretVente ? 'Oui' : 'Non');
    if (f.destination) add('destination', 'Destination', f.destination);
    if (f.prixMin != null || f.prixMax != null) add('prix', 'Prix', (f.prixMin || 0) + ' → ' + (f.prixMax != null ? f.prixMax : '∞') + ' €');
    if (f.milMin != null || f.milMax != null) add('mil', 'Millésime', (f.milMin || '') + ' → ' + (f.milMax != null ? f.milMax : ''));
    if (f.kmsMin != null || f.kmsMax != null) add('kms', 'Kms', (f.kmsMin || 0) + ' → ' + (f.kmsMax != null ? f.kmsMax : '∞'));
    if (f.nbjMin != null || f.nbjMax != null) add('nbj', 'NBJ', (f.nbjMin || 0) + ' → ' + (f.nbjMax != null ? f.nbjMax : '∞'));
    if (f.co2Min != null || f.co2Max != null) add('co2', 'CO2', (f.co2Min || 0) + ' → ' + (f.co2Max != null ? f.co2Max : '∞'));
    return out;
  }
  function clearChip(key) {
    var f = S.f;
    if (key === 'prix') { f.prixMin = f.prixMax = null; }
    else if (key === 'mil') { f.milMin = f.milMax = null; }
    else if (key === 'kms') { f.kmsMin = f.kmsMax = null; }
    else if (key === 'nbj') { f.nbjMin = f.nbjMax = null; }
    else if (key === 'co2') { f.co2Min = f.co2Max = null; }
    else f[key] = null;
  }
  function renderChips() {
    var box = root() && root().querySelector('.vo-chips'); if (!box) return;
    var defs = chipDefs();
    var html = defs.map(function (c) { return '<span class="vo-chip">' + esc(c.label) + ' : <b>' + esc(c.val) + '</b><span class="vo-cx" data-chip="' + esc(c.key) + '">' + IC.x + '</span></span>'; }).join('');
    if (defs.length > 1) html += '<span class="vo-chip-clear" data-clear="1">Tout effacer</span>';
    box.innerHTML = html;
    box.querySelectorAll('[data-chip]').forEach(function (el) { el.addEventListener('click', function () { clearChip(el.getAttribute('data-chip')); S.page = 1; renderChips(); renderContent(); }); });
    var clr = box.querySelector('[data-clear]'); if (clr) clr.addEventListener('click', function () { var can = S.f.canaux, typ = S.f.types, sta = S.f.statuts; for (var k in S.f) S.f[k] = null; S.f.canaux = can; S.f.types = typ; S.f.statuts = sta; S.page = 1; renderChips(); renderContent(); });
    refreshFilterBadge();
    majFiltresRapides();
  }
  // v51 : listes Marque / Modèle de la barre, recalées sur S.f à chaque changement de filtre
  function majFiltresRapides() {
    var r = root(); if (!r) return;
    var sm = r.querySelector('#vo-qmarque'), so = r.querySelector('#vo-qmodele'); if (!sm || !so) return;
    var raw = S.raw || [];
    var base = S.f.marque ? raw.filter(function (x) { return x.MARQUE_DMS === S.f.marque; }) : raw;
    sm.innerHTML = selHtml('MARQUE_DMS', S.f.marque, raw, 'Toutes les marques');
    so.innerHTML = selHtml('MODELE_FAMILLE', S.f.modele, base, 'Tous les modèles');
    var ss = r.querySelector('#vo-qsite');   // v52 : concession
    if (ss) ss.innerHTML = selHtml('SITE', S.f.site, raw, 'Toutes les concessions');
  }

  // ─────────────────────────────────────────────────────────── popup filtre
  function selHtml(field, current, base, ph) {
    var opts = '<option value="">' + esc(ph) + '</option>';
    distinct(field, base).forEach(function (v) { opts += '<option value="' + esc(v) + '"' + (v === current ? ' selected' : '') + '>' + esc(v) + '</option>'; });
    return opts;
  }
  function triHtml(name, val) {
    function o(v, lab) { var on = (val === v) || (val == null && v === 'all'); return '<span class="vo-tri-opt' + (on ? ' on' : '') + '" data-tri="' + name + '" data-val="' + v + '">' + lab + '</span>'; }
    return '<div class="vo-tri-opts">' + o('all', 'Tous') + o('yes', 'Oui') + o('no', 'Non') + '</div>';
  }
  function destHtml(val) {
    function o(v, lab) { var on = (val === v) || (val == null && v === 'all'); return '<span class="vo-tri-opt' + (on ? ' on' : '') + '" data-dest="' + v + '">' + lab + '</span>'; }
    return '<div class="vo-tri-opts">' + o('all', 'Tous') + o('VOP', 'VOP') + o('VOM', 'VOM') + '</div>';
  }
  function openFilter() {
    var f = JSON.parse(JSON.stringify(S.f));
    var bg = doc.createElement('div'); bg.className = 'vo-modal-bg';

    function societeBase() { return S.raw; }
    function siteBase() { return S.raw.filter(function (r) { return (!f.reseau || r.RESEAU === f.reseau) && (!f.affaire || r.AFFAIRE === f.affaire); }); }
    function pvBase() { return S.raw; }
    function modeleBase() { return f.marque ? S.raw.filter(function (r) { return r.MARQUE_DMS === f.marque; }) : S.raw; }
    function versionBase() { return S.raw.filter(function (r) { return (!f.marque || r.MARQUE_DMS === f.marque) && (!f.modele || r.MODELE_FAMILLE === f.modele); }); }
    function triVal(b) { return b == null ? null : (b ? 'yes' : 'no'); }
    function rng(id, min, max) { return '<div class="vo-range"><input type="number" id="' + id + '_min" placeholder="' + min + '" value="' + (f[id + 'Min'] != null ? f[id + 'Min'] : '') + '"><span>→</span><input type="number" id="' + id + '_max" placeholder="' + max + '" value="' + (f[id + 'Max'] != null ? f[id + 'Max'] : '') + '"></div>'; }

    function build() {
      return STYLE
        + '<div class="vo-modal">'
        + '<div class="vo-modal-head"><h3>Filtrer le stock VO</h3><span class="vo-modal-x" data-x>' + IC.close + '</span></div>'
        + '<div class="vo-modal-body">'
        + '<div class="vo-fcol">'
        + '<div class="vo-fsec b">Propriétaire</div>'
        + '<div><div class="vo-lab">Réseau</div><select class="vo-sel" id="f_reseau">' + selHtml('RESEAU', f.reseau, S.raw, 'Tous les réseaux') + '</select></div>'
        + '<div><div class="vo-lab">Affaire</div><select class="vo-sel" id="f_affaire">' + selHtml('AFFAIRE', f.affaire, S.raw, 'Toutes les affaires') + '</select></div>'
        + '<div><div class="vo-lab">Site</div><select class="vo-sel" id="f_site">' + selHtml('SITE', f.site, siteBase(), 'Tous les sites') + '</select></div>'
        + '<div class="vo-fsec g">Localisation</div>'
        + '<div><div class="vo-lab">Label</div><select class="vo-sel" id="f_label">' + selHtml('LABEL_Codifie', f.label, S.raw, 'Tous les labels') + '</select></div>'
        + '<div><div class="vo-lab">Lieu</div><select class="vo-sel" id="f_stockage">' + selHtml('LIEU_STOCKAGE_Codifie', f.stockage, S.raw, 'Tous les lieux') + '</select></div>'
        + '<div class="vo-fsec o">Véhicule</div>'
        + '<div><div class="vo-lab">Marque</div><select class="vo-sel" id="f_marque">' + selHtml('MARQUE_DMS', f.marque, S.raw, 'Toutes les marques') + '</select></div>'
        + '<div><div class="vo-lab">Modèle</div><select class="vo-sel" id="f_modele">' + selHtml('MODELE_FAMILLE', f.modele, modeleBase(), 'Tous les modèles') + '</select></div>'
        + '<div><div class="vo-lab">Version</div><select class="vo-sel" id="f_version">' + selHtml('VERSION_EUROTAX', f.version, versionBase(), 'Toutes les versions') + '</select></div>'
        + '</div>'
        + '<div class="vo-fcol">'
        + '<div class="vo-tri"><span class="vo-tri-lab">Photos</span>' + triHtml('photos', triVal(f.photos)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Contremarqué</span>' + triHtml('contremarque', triVal(f.contremarque)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Codifié Eurotax</span>' + triHtml('eurotax', triVal(f.eurotax)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Codifié Infomédiaire</span>' + triHtml('infomediaire', triVal(f.infomediaire)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">TVA récupérable</span>' + triHtml('tvaRecup', triVal(f.tvaRecup)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Prêt à la vente</span>' + triHtml('pretVente', triVal(f.pretVente)) + '</div>'
        + '<div class="vo-tri"><span class="vo-tri-lab">Destination</span>' + destHtml(f.destination) + '</div>'
        + '</div>'
        + '<div class="vo-fcol">'
        + '<div><div class="vo-lab">Prix (€)</div>' + rng('prix', '0', '1 000 000') + '</div>'
        + '<div><div class="vo-lab">Millésime</div>' + rng('mil', '1900', '2100') + '</div>'
        + '<div><div class="vo-lab">Kilométrage</div>' + rng('kms', '0', '1 000 000') + '</div>'
        + '<div><div class="vo-lab">NBJ en stock</div>' + rng('nbj', '0', '1 000') + '</div>'
        + '<div><div class="vo-lab">CO2 (g/km)</div>' + rng('co2', '0', '1 000') + '</div>'
        + '<div><div class="vo-lab">Carrosserie</div><select class="vo-sel" id="f_carrosserie">' + selHtml('CARROSSERIE_EUROTAX', f.carrosserie, S.raw, 'Toutes') + '</select></div>'
        + '<div><div class="vo-lab">Carburant</div><select class="vo-sel" id="f_carburant">' + selHtml('CARBURANT_DMS', f.carburant, S.raw, 'Tous') + '</select></div>'
        + '<div><div class="vo-lab">Boîte de vitesse</div><select class="vo-sel" id="f_boite">' + selHtml('BOITEV_EUROTAX', f.boite, S.raw, 'Toutes') + '</select></div>'
        + '</div>'
        + '</div>'
        + '<div class="vo-modal-foot"><button class="vo-foot-btn" data-reset>Réinitialiser</button><button class="vo-foot-btn primary" data-apply>Appliquer les filtres</button></div>'
        + '</div>';
    }
    function readRanges() {
      ['prix', 'mil', 'kms', 'nbj', 'co2'].forEach(function (id) {
        var mi = bg.querySelector('#' + id + '_min'), ma = bg.querySelector('#' + id + '_max');
        f[id + 'Min'] = mi && mi.value !== '' ? num(mi.value) : null;
        f[id + 'Max'] = ma && ma.value !== '' ? num(ma.value) : null;
      });
    }
    function rerender() { bg.innerHTML = build(); wire(); }
    function wire() {
      bg.querySelector('[data-x]').addEventListener('click', function () { bg.remove(); });
      function onSel(id, key, deps) { var el = bg.querySelector('#' + id); if (!el) return; el.addEventListener('change', function () { readRanges(); f[key] = el.value || null; if (deps) deps(); rerender(); }); }
      onSel('f_reseau', 'reseau', function () { f.site = null; });
      onSel('f_affaire', 'affaire', function () { f.site = null; });
      onSel('f_site', 'site');
      onSel('f_label', 'label'); onSel('f_stockage', 'stockage');
      onSel('f_marque', 'marque', function () { f.modele = null; f.version = null; });
      onSel('f_modele', 'modele', function () { f.version = null; });
      onSel('f_version', 'version');
      onSel('f_carrosserie', 'carrosserie'); onSel('f_carburant', 'carburant'); onSel('f_boite', 'boite');
      bg.querySelectorAll('[data-tri]').forEach(function (el) { el.addEventListener('click', function () { var name = el.getAttribute('data-tri'), v = el.getAttribute('data-val'); f[name] = v === 'all' ? null : (v === 'yes'); readRanges(); rerender(); }); });
      bg.querySelectorAll('[data-dest]').forEach(function (el) { el.addEventListener('click', function () { var v = el.getAttribute('data-dest'); f.destination = v === 'all' ? null : v; readRanges(); rerender(); }); });
      bg.querySelector('[data-reset]').addEventListener('click', function () { var can = f.canaux; for (var k in f) f[k] = null; f.canaux = can; rerender(); });
      bg.querySelector('[data-apply]').addEventListener('click', function () { readRanges(); S.f = f; S.page = 1; bg.remove(); renderChips(); renderContent(); });
    }
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) bg.remove(); });
    rerender();
    doc.body.appendChild(bg);
  }

  // ─────────────────────────────────────────────────────────── export Excel
  function xlsxCols() {
    var cols = [
      ['N° police', function (r) { return r.NUMERO_POLICE; }], ['N° VO DBS', function (r) { return r.NO_VO; }], ['Immat', function (r) { return r.NO_IMMAT; }], ['VIN', function (r) { return r.VIN; }],
      ['Marque', function (r) { return r.MARQUE_DMS; }], ['Modèle', function (r) { return r.MODELE_DMS; }], ['Désignation', function (r) { return designation(r); }],
      ['Carburant', function (r) { return r.CARBURANT_DMS; }], ['Boîte', function (r) { return r.BOITEV_EUROTAX; }],
      ['PMEC', function (r) { return fmtDateFR(r.D_1MEC); }], ['Kms', function (r) { return num(r.KMS); }], ['Prix', function (r) { return num(r.PVENTE); }]
    ];
    if (S.showPA) cols.push(['PA HT/TTC', function (r) { return num(r.PA_HT_TTC); }]);
    return cols.concat([
      ["Crit'Air", function (r) { return critair(r).label; }], ['CV', function (r) { return r.CV_DMS; }], ['CO2', function (r) { return r.TAUX_CO2; }],
      ['TVA', function (r) { return r.TVA; }], ['Destination', function (r) { return destination(r); }], ['Couleur', function (r) { return r.COULEUR_DMS; }],
      ['Site', function (r) { return r.SITE; }], ['Affaire', function (r) { return r.AFFAIRE; }], ['Réseau', function (r) { return r.RESEAU; }],
      ['NBJ', function (r) { return nbjDays(r); }], ['Garantie', function (r) { return garantieTxt(r); }], ['Lieu', function (r) { return r.LIEU_STOCKAGE_Codifie; }],
      ['Emplacement', function (r) { return r.DETAIL_STOCKAGE_Codifie; }], ['Type', function (r) { return typeDe(r); }], ['Statut', function (r) { var d = STATUTS_VO.find(function (x) { return x.k === statutDe(r); }); return d ? d.t : statutDe(r); }], ['Canal PVO²', function (r) { return libCanaux(r); }], ['Commentaire PVO²', function (r) { return r.PVO_COMMENTAIRE || ''; }]
    ]);
  }
  function stamp() { var d = new Date(); function p(n) { return ('0' + n).slice(-2); } return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()); }
  function rowsForExcel() {
    var cols = xlsxCols(), rows = selectedRows();
    return rows.map(function (r) { var o = {}; cols.forEach(function (c) { var v = c[1](r); o[c[0]] = v == null ? '' : v; }); return o; });
  }
  function aoaData() {
    var cols = xlsxCols(), rows = selectedRows();
    var aoa = [cols.map(function (c) { return c[0]; })];
    rows.forEach(function (r) { aoa.push(cols.map(function (c) { var v = c[1](r); return v == null ? '' : v; })); });
    return aoa;
  }
  function downloadCSV(aoa) {
    var csv = aoa.map(function (row) { return row.map(function (v) { var s = String(v).replace(/"/g, '""'); return /[";\n]/.test(s) ? '"' + s + '"' : s; }).join(';'); }).join('\r\n');
    var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    var a = doc.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'export_vo_' + stamp() + '.csv'; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
  }
  async function exportExcel(btn) {
    var rows = rowsForExcel();
    if (!rows.length) return;
    busy(btn, true);
    try {
      var jwt = await getJwt();
      if (!jwt) throw new Error('no-jwt');
      var res = await fetch(FN_XLSX, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + jwt, 'apikey': SUPABASE_KEY },
        body: JSON.stringify({ rows: rows, fileName: 'export_vo_' + stamp() + '.xlsx', sheetName: 'Stock VO', expiresIn: 300 })
      });
      if (!res.ok) { var t = ''; try { t = await res.text(); } catch (e) { } throw new Error('Erreur ' + res.status + (t ? ' : ' + t : '')); }
      var result = await res.json();
      var url = result.url || result.signed_url;
      if (!url) throw new Error(result.error || 'Pas de fichier renvoyé');
      var a = doc.createElement('a'); a.href = url; a.download = 'export_vo_' + stamp() + '.xlsx'; a.target = '_blank'; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
    } catch (err) {
      console.error('[vo] export xlsx', err);
      downloadCSV(aoaData()); // repli local si la fonction est indisponible
    } finally {
      busy(btn, false);
    }
  }

  // ─────────────────────────────────────────────────────────── affiches PDF (Edge Function)
  async function getJwt() {
    // 1) variable du plugin Supabase Auth (chemin qui fonctionne dans l'app et l'éditeur)
    try {
      var pv = wwLib.wwVariable.getValue(AUTH_VAR);
      var u = pv && (pv.user || pv);
      var tok = u && u._session && u._session.access_token;
      if (tok) return tok;
    } catch (e) { }
    // 2) client supabase (v2 puis v1)
    var c = sb(); if (!c || !c.auth) return null;
    try { if (typeof c.auth.getSession === 'function') { var r = await c.auth.getSession(); if (r && r.data && r.data.session) return r.data.session.access_token; } } catch (e) { }
    try { if (typeof c.auth.session === 'function') { var s = c.auth.session(); if (s) return s.access_token; } } catch (e) { }
    return null;
  }
  // v35 : spinner à la place de l'icône pendant le traitement.
  function busy(btn, on) {
    if (!btn) return;
    if (on) {
      if (btn.__voIcone != null) return;
      var ico = btn.querySelector('svg'), t = ico ? Math.round(ico.getBoundingClientRect().width) || 18 : 18;
      if (!doc.getElementById('vo-spin-css')) {
        var st = doc.createElement('style'); st.id = 'vo-spin-css';
        st.textContent = '@keyframes vo-tourne{to{transform:rotate(360deg)}}.vo-spin{animation:vo-tourne .8s linear infinite;flex-shrink:0}';
        (doc.head || doc.body).appendChild(st);
      }
      btn.__voIcone = btn.innerHTML;
      var spin = '<svg class="vo-spin" viewBox="0 0 24 24" width="' + t + '" height="' + t + '" fill="none" stroke-width="2.6" stroke-linecap="round" style="width:' + t + 'px;height:' + t + 'px">'
        + '<circle cx="12" cy="12" r="9" stroke="#d6e2f2"/><path d="M21 12a9 9 0 0 0-9-9" stroke="#2a5ea9"/></svg>';
      btn.innerHTML = ico ? btn.__voIcone.replace(/<svg[\s\S]*?<\/svg>/, spin) : spin;
      btn.disabled = true; btn.setAttribute('aria-busy', 'true');
    } else {
      if (btn.__voIcone != null) { btn.innerHTML = btn.__voIcone; btn.__voIcone = null; }
      btn.disabled = false; btn.removeAttribute('aria-busy');
    }
  }
  async function generatePosters(btn, templateId, prefixe, lignes) {
    var rows = lignes || selectedRows();
    if (!rows.length) return;
    if (rows.length > MAX_AFFICHES) { try { alert('Trop de véhicules (' + rows.length + '). Maximum ' + MAX_AFFICHES + '.'); } catch (e) { } return; }
    var jwt = await getJwt();
    if (!jwt) { try { alert('Session expirée, reconnecte-toi.'); } catch (e) { } return; }

    busy(btn, true);
    try {
      var res = await fetch(FN_POSTER, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + jwt, 'apikey': SUPABASE_KEY },
        body: JSON.stringify({ template_id: templateId || TEMPLATE_VO, vehicules: rows })
      });
      if (!res.ok) {
        var t = ''; try { t = await res.text(); } catch (e) { }
        if (res.status === 401) throw new Error('Session expirée');
        throw new Error('Erreur ' + res.status + (t ? ' : ' + t : ''));
      }
      var result = await res.json();
      if (!result.ok) throw new Error(result.error || 'Erreur de génération');
      var a = doc.createElement('a');
      a.href = result.signed_url;
      a.download = (prefixe || 'affiches_vo_') + (result.nb_vehicules || rows.length) + 'veh.pdf';
      a.target = '_blank';
      doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
    } catch (err) {
      console.error('[vo] pdf', err);
      try { alert('Erreur : ' + err.message); } catch (e) { }
    } finally {
      busy(btn, false);
    }
  }

  // ─────────────────────────────────────────────────────────── tooltip custom
  function tipEl() { var t = doc.getElementById('vo-tip'); if (!t) { t = doc.createElement('div'); t.id = 'vo-tip'; t.className = 'vo-tip'; doc.body.appendChild(t); } return t; }
  function positionTip(x, y) { var t = tipEl(); var w = t.offsetWidth || 220; var vw = win.innerWidth || window.innerWidth || 1200; var px = Math.min(x + 14, vw - w - 10); if (px < 8) px = 8; t.style.left = px + 'px'; t.style.top = (y + 16) + 'px'; }
  function showTip(x, y, txt) { var t = tipEl(); t.textContent = txt; t.style.opacity = '1'; positionTip(x, y); }
  function hideTip() { var t = doc.getElementById('vo-tip'); if (t) t.style.opacity = '0'; }

  // ─────────────────────────────────────────────────────────── bindings contenu
  function setSelAllState(host) {
    var selall = host.querySelector('#vo-selall'); if (!selall) return;
    var all = filtered();
    var every = all.length > 0 && all.every(function (r) { return S.sel[r.VIN]; });
    var some = all.some(function (r) { return S.sel[r.VIN]; });
    selall.checked = every; selall.indeterminate = some && !every;
  }
  function updateSelUI(host) {
    host = host || (root() && root().querySelector('#vo-content')); if (!host) return;
    var n = selCount();
    var bar = host.querySelector('#vo-selbar'); if (bar) { bar.style.display = n ? '' : 'none'; var nn = bar.querySelector('#vo-seln'); if (nn) nn.textContent = n; }
    setSelAllState(host);
  }
  function bindContent(host) {
    host.querySelectorAll('[data-act="eye"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openFicheVO(el.getAttribute('data-vin')); }); });
    // v35 : clic sur la ligne = œil. Les éléments qui ont leur propre action la gardent.
    host.querySelectorAll('.vl-row[data-vin]').forEach(function (row) {
      row.addEventListener('click', function (e) {
        if (e.target.closest('input, button, a, select, label, textarea, [data-act], [data-url], .vo-dot, .vl-chk')) return;
        try { var sel = (win.getSelection ? win.getSelection() : window.getSelection()); if (sel && String(sel).trim()) return; } catch (x) { }
        openFicheVO(row.getAttribute('data-vin'));
      });
    });
    host.querySelectorAll('[data-act="photos"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openDiaporama(el.getAttribute('data-vin')); }); });
    host.querySelectorAll('[data-act="histo"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openFicheVO(el.getAttribute('data-vin'), 'apv'); }); });
    host.querySelectorAll('[data-act="globe"]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); openWeb(el.getAttribute('data-url')); }); });
    host.querySelectorAll('th[data-sort]').forEach(function (el) {
      el.addEventListener('click', function () { var k = el.getAttribute('data-sort'); if (S.sortKey === k) S.sortDir = S.sortDir === 'asc' ? 'desc' : 'asc'; else { S.sortKey = k; S.sortDir = 'asc'; } renderContent(); });
    });
    host.querySelectorAll('.vo-pg[data-pg]').forEach(function (el) {
      el.addEventListener('click', function () { var p = Number(el.getAttribute('data-pg')); if (p >= 1) { S.page = p; renderContent(); try { root().scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { } } });
    });
    // v32 : statut Planet VO²
    host.querySelectorAll('[data-statut]').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.getAttribute('data-statut'), cur = (S.f.statuts || []).slice(), i = cur.indexOf(k);
        if (i === -1) cur.push(k); else cur.splice(i, 1);
        S.f.statuts = cur.length ? cur : null; S.page = 1; renderContent();
      });
    });
    // v40 : prix en baisse
    host.querySelectorAll('[data-baisse]').forEach(function (el) {
      el.addEventListener('click', function () { S.f.baisse = S.f.baisse ? null : true; S.page = 1; renderContent(); });
    });
    // v30 : VO / VD
    host.querySelectorAll('[data-type]').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.getAttribute('data-type'), cur = (S.f.types || []).slice(), i = cur.indexOf(k);
        if (i === -1) cur.push(k); else cur.splice(i, 1);
        S.f.types = cur.length ? cur : null; S.page = 1; renderContent();
      });
    });
    // v27 : canal, tri, nombre par page
    host.querySelectorAll('[data-canal]').forEach(function (el) {
      el.addEventListener('click', function () {
        var k = el.getAttribute('data-canal'), cur = (S.f.canaux || []).slice(), i = cur.indexOf(k);
        if (i === -1) cur.push(k); else cur.splice(i, 1);
        S.f.canaux = cur.length ? cur : null; S.page = 1; renderContent();
      });
    });
    var tri = host.querySelector('#vl-tri'); if (tri) tri.addEventListener('change', function () { S.sortKey = tri.value; S.sortDir = (tri.value === 'PVENTE' || tri.value === 'KMS' || tri.value === 'NUMERO_POLICE' || tri.value === 'DESIGN' || tri.value === 'SITE') ? 'asc' : 'desc'; S.page = 1; renderContent(); });
    var dir = host.querySelector('#vl-dir'); if (dir) dir.addEventListener('click', function () { S.sortDir = S.sortDir === 'asc' ? 'desc' : 'asc'; renderContent(); });
    host.querySelectorAll('.vl-pp').forEach(function (el) {
      el.addEventListener('change', function () { S.perPage = Number(el.value) || 20; try { localStorage.setItem('od_vo_parpage', String(S.perPage)); } catch (e) { } S.page = 1; renderContent(); });
    });
    // sélection
    host.querySelectorAll('.vo-rowchk, .vo-cardchk').forEach(function (el) {
      el.addEventListener('change', function () { toggleSel(el.getAttribute('data-vin'), el.checked); var card = el.closest('.vo-card') || el.closest('.vl-row'); if (card) card.classList.toggle('sel', el.checked); updateSelUI(host); });
    });
    var selall = host.querySelector('#vo-selall');
    if (selall) { setSelAllState(host); selall.addEventListener('change', function () { var all = filtered(); if (selall.checked) all.forEach(function (r) { S.sel[r.VIN] = true; }); else all.forEach(function (r) { delete S.sel[r.VIN]; }); renderContent(); }); }
    // tooltip contremarque lazy
    // tooltip contremarque (chargement lazy, mise à jour fiable)
    host.querySelectorAll('.vo-dot.red').forEach(function (el) {
      var vin = el.getAttribute('data-vin'), cm = el.getAttribute('data-cm');
      el.addEventListener('mouseenter', function (e) {
        el._h = true; el._x = e.clientX; el._y = e.clientY;
        var cached = S.cmCache[vin];
        showTip(e.clientX, e.clientY, cached ? cached.txt : 'Chargement…');
        if (!cached) loadCM(vin, cm).then(function (r) { if (el._h) showTip(el._x, el._y, r.txt); });
      });
      el.addEventListener('mousemove', function (e) { el._x = e.clientX; el._y = e.clientY; positionTip(e.clientX, e.clientY); });
      el.addEventListener('mouseleave', function () { el._h = false; hideTip(); });
    });
    updateSelUI(host);
  }

  // ─────────────────────────────────────────────────────────── shell
  function refreshFilterBadge() {
    var b = root() && root().querySelector('#vo-fbadge'); if (!b) return;
    var n = activeFilterCount();
    if (n > 0) { b.textContent = n; b.style.display = ''; } else b.style.display = 'none';
  }
  function renderShell() {
    var r = root(); if (!r) return;
    r.innerHTML = STYLE
      + '<div class="vo-wrap">'
      + '<div class="vo-head"><div><div class="vo-title">Liste VO</div><div class="vo-sub">Gestion des véhicules d\'occasion</div></div><div class="vo-count">…</div></div>'
      + '<div class="vo-bar">'
      + '<div class="vo-field">' + IC.search + '<input id="vo-search" type="text" placeholder="Désignation / VIN / N° ordre"></div>'
      + '<div class="vo-field vo-immat">' + IC.search + '<input id="vo-immat" type="text" placeholder="Immatriculation"></div>'
      + '<select class="vo-sel vo-qsel" id="vo-qsite" title="Concession"></select>'
      + '<select class="vo-sel vo-qsel" id="vo-qmarque" title="Marque"></select>'
      + '<select class="vo-sel vo-qsel" id="vo-qmodele" title="Modèle"></select>'
      + '<button class="vo-btn" id="vo-filter">' + IC.filter + 'Tous les filtres<span class="vo-fbadge" id="vo-fbadge" style="display:none"></span></button>'
      + '</div>'
      + '<div class="vo-chips"></div>'
      + '<div id="vo-content"></div>'
      + '</div>';

    var sIn = r.querySelector('#vo-search'), iIn = r.querySelector('#vo-immat'), deb;
    function onType() { clearTimeout(deb); deb = setTimeout(function () { S.search = sIn.value; S.immat = iIn.value; S.page = 1; renderContent(); }, 220); }
    sIn.addEventListener('input', onType); iIn.addEventListener('input', onType);
    // v52 : concession en accès direct — renseigne Site, et Réseau / Affaire du site pour garder des filtres cohérents
    r.querySelector('#vo-qsite').addEventListener('change', function () {
      var v = this.value || null, ref = null;
      if (v) (S.raw || []).some(function (x) { if (x.SITE === v) { ref = x; return true; } return false; });
      S.f.site = v; S.f.reseau = ref ? (ref.RESEAU || null) : null; S.f.affaire = ref ? (ref.AFFAIRE || null) : null;
      S.page = 1; renderChips(); renderContent();
    });
    // v51 : marque / modèle en accès direct (mêmes filtres que la fenêtre « Tous les filtres »)
    r.querySelector('#vo-qmarque').addEventListener('change', function () { S.f.marque = this.value || null; S.f.modele = null; S.f.version = null; S.page = 1; renderChips(); renderContent(); });
    r.querySelector('#vo-qmodele').addEventListener('change', function () { S.f.modele = this.value || null; S.f.version = null; S.page = 1; renderChips(); renderContent(); });
    majFiltresRapides();
    r.querySelector('#vo-filter').addEventListener('click', openFilter);
    S.view = 'liste';   // v27 : mode photo retiré
    refreshFilterBadge();
    r.setAttribute('data-vo-ver', String(VER));
  }

  // ─────────────────────────────────────────────────────────── init / reload
  async function start(force) {
    S.loading = true; S.error = null; renderContent();
    try { var role = num(connectedUser().ID_Role); S.showPA = role != null && PA_ROLES.indexOf(role) !== -1; } catch (e) { S.showPA = false; }
    S.raw = await loadAllOnce(force);
    // v33 : famille du modèle (repli : libellé brut)
    S.raw.forEach(function (x) { if (!notEmpty(x.MODELE_FAMILLE)) x.MODELE_FAMILLE = x.MODELE_DMS; });
    // v27 : filtre canal seulement si le tenant a des données Planet VO²
    S.pvoActif = S.raw.some(function (x) { return x.PVO_EN_STOCK === true; });
    suivrePvo();
    var d = await resolveDefaults();
    if (d) { if (S.f.reseau == null) S.f.reseau = d.reseau || null; if (S.f.affaire == null) S.f.affaire = d.affaire || null; if (S.f.site == null) S.f.site = d.site || null; }
    S.loading = false;
    renderChips(); renderContent();
  }
  function reloadForSite() { S.f.reseau = null; S.f.affaire = null; S.f.site = null; S.sel = {}; start(); }
  // v27 : commentaires / canaux Planet VO² relus toutes les 2 minutes (le robot
  // passe toutes les 15) et fusionnés dans la liste, sans recharger le stock.
  function suivrePvo() {
    if (!S.pvoActif) return;
    clearInterval(window.__voPvoT);
    window.__voPvoT = setInterval(async function () {
      var r0 = root();
      if (!r0 || !r0.isConnected) { clearInterval(window.__voPvoT); return; }
      if (doc.visibilityState === 'hidden') return;
      try {
        var q = await sb().from('vo_pvo').select('vin,canaux,commentaire,commentaire_modifie_le,en_stock_pvo,vu_le');
        if (q.error || !q.data) return;
        var m = {}; q.data.forEach(function (x) { m[x.vin] = x; });
        var change = false;
        S.raw.forEach(function (row) {
          var x = m[row.VIN];
          var nv = x ? { c: x.canaux, k: x.commentaire, l: x.commentaire_modifie_le, e: x.en_stock_pvo } : { c: null, k: null, l: null, e: null };
          if (JSON.stringify(nv.c) !== JSON.stringify(row.PVO_CANAUX) || nv.k !== row.PVO_COMMENTAIRE || nv.l !== row.PVO_COMMENTAIRE_LE || nv.e !== row.PVO_EN_STOCK) {
            row.PVO_CANAUX = nv.c; row.PVO_COMMENTAIRE = nv.k; row.PVO_COMMENTAIRE_LE = nv.l; row.PVO_EN_STOCK = nv.e; change = true;
          }
          if (x) row.PVO_VU_LE = x.vu_le;
        });
        // pas de re-rendu si une fenêtre de filtre est ouverte ou si l'on tape
        if (change && !doc.querySelector('.vo-modal-bg') && doc.activeElement && !/INPUT|SELECT/.test(doc.activeElement.tagName)) renderContent();
      } catch (e) { }
    }, 120000);
  }
  window.__voReload = function () { start(true); };
  win.__voPosters = window.__voPosters = function () { generatePosters(doc.getElementById('vo-pdf')); };
  win.__voFiches = window.__voFiches = function () { generatePosters(doc.getElementById('vo-pdf'), TEMPLATE_FICHE, 'fiches_vitrine_'); };
  win.__voExcel = window.__voExcel = function () { exportExcel(doc.getElementById('vo-xls')); };
  win.__voClearSel = window.__voClearSel = function () { S.sel = {}; renderContent(); };

  function watchSite() {
    var api = siteApi(); if (!api) return;
    // Les abonnements ne sont posés qu'une fois, mais le module est remonté à
    // chaque navigation : ils appellent la fonction du montage COURANT
    // (window.__voReloadForSite), pas celle du premier. Avant v12, changer de
    // site après une navigation laissait la liste sur l'ancien site (recette
    // Team Colin 08/10/2026 : sélecteur SCEAUX, liste « Site : ARCUEIL »).
    window.__voReloadForSite = reloadForSite;
    var relai = function () { if (window.__voReloadForSite) window.__voReloadForSite(); };
    if (api.onChange && !window.__voSiteSub) { window.__voSiteSub = api.onChange(relai); }
    if (!window.__voSiteEvt) { try { doc.addEventListener('oropra-site-changed', relai); } catch (e) { } window.__voSiteEvt = true; }
  }
  // Boot : le loader fournit __anchor et possède le cycle de vie (re-montage SPA
  // compris). Plus d'attente d'ancre, plus de garde de version (elle empêcherait
  // le re-rendu au retour sur la page).
  renderShell(); watchSite(); start();
  }
});