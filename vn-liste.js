// ============================================================================
//  One Data — Stock VN  (vn-liste.js)
//
//  v5 (28/10/2026) : LISTE VN FAÇON LISTE VO + FICHE VÉHICULE BACS.
//  * La liste reprend la présentation de la liste VO (v27) : une ligne par
//    véhicule (vignette, identité, statut / prix, lieu, véhicule BACS,
//    actions), pagination en haut et en bas, nombre par page au choix
//    (retenu sur le poste), tri par menu. Responsive.
//  * FICHE BACS : le n° de commande DBS (commande_fournisseur) est le champ
//    TFROrderNumber__c du véhicule BACS. Le pont BACS (extension v2.4.44,
//    poste récolteur) lit la fiche véhicule de chaque commande et la range
//    dans public.bacs_stock_vn. La liste en montre l'essentiel
//    (vn_bacs_resume : finition, motorisation, teintes, parc BACS), la fiche
//    le détail (vn_bacs_fiche), avec un lien direct vers le véhicule dans BACS.
//  * Le stock reste celui du DMS (v_liste_vn) : c'est lui qui dit ce qui est
//    en stock, à quel prix et depuis quand ; BACS décrit la voiture.
//  v26 (02/12/2026) : ÉCARTS AMC DBS / BACS (V. Murugesu, ticket 45). Filtre
//    « Écart AMC DBS / BACS » (code différent, date différente, AMC dans un seul
//    des deux) ; export : codes et dates AMC DBS et BACS, et l'écart ; fiche :
//    code AMC DBS. Codes comparés sans zéros de tête (« 1 » = « 01 »).
//  v25 (26/11/2026) : marque du DMS (sans suffixe) et non de BACS, où 4 fiches
//    Suzuki sont de mauvais rapprochements ; listes Marque et Modèle limitées au
//    périmètre affiché ; marque du site posée même si la barre du haut répond
//    avant le chargement du stock (elle restait sur « Marque »).
//  v24 (26/11/2026) : retour d'Antoine sur la v21.
//  * Marque lue dans BACS (TOYOTA, LEXUS…) et non plus dans le DMS, qui en
//    donnait trois (TOYOTA, TOYOTA VN, LEXUS) ; véhicule absent de BACS : marque
//    du DMS sans le suffixe VN / VO / VD.
//  * Marque posée par défaut sur celle du site choisi dans la barre du haut.
//  * Filtre Modèle de nouveau après la marque (comme en v14) : il n'apparaît
//    qu'une marque choisie et ne propose que ses familles.
//  * Filtre « Lieu de stockage » retiré (libellés DMS pleins de faux doublons).
//  v23 (26/11/2026) : réunit les deux correctifs du 25/11, déployés chacun à
//    partir de la v20 (la v22 avait effacé les filtres de la v21).
//  v22 (25/11/2026) : un véhicule « Disponible » au DMS mais en « Livraison
//    planifiée » dans BACS (vendu à un client) est signalé comme écart, comme
//    les véhicules livrés (retour Arcueil, ticket 29).
//  v21 (25/11/2026) : retour J. Faugeras (Arcueil, ticket 28).
//  * Filtre Modèle visible d'emblée : sans marque choisie, il propose les
//    familles de toutes les marques ; une marque choisie le restreint.
//  * Filtre « Code AMC » (codes AMC lus dans les fiches BACS du stock).
//  v20 (24/11/2026) : véhicules INTROUVABLES dans BACS (cherchés par VIN puis
//    n° de commande, sans résultat : autres marques, véhicules hors du périmètre
//    du compte de récolte) distingués de ceux pas encore lus. Filtre Statut
//    BACS : « Introuvable dans BACS », « Pas encore lu », « Sans n° de commande ».
//  v19 (24/11/2026) : retours CODIR Team Colin.
//  * AMC lu dans BACS : l'étiquette porte le code et la date AMC de la fiche
//    véhicule BACS (« AMC 17 · 12/11/2026 »), plus le code DBS.
//  * Filtre « Statut BACS » (En stock, Livraison planifiée, En circulation,
//    Livré, Revendu, Non lu dans BACS), posé sur « En stock » par défaut sur
//    l'onglet En stock ; levé sur Commandes / Tous, remis au retour tant qu'on
//    n'a pas choisi un autre statut. Inactif tant que BACS n'est pas chargé.
//  v18 (23/11/2026) : photos rétablies et chargement allégé — fiches BACS en
//    un appel (vn_bacs_resume_json, cache 10 min), stock + BACS d'abord, puis
//    commandes ; au plus 3 requêtes en vol.
//  v17 (23/11/2026) : CHARGEMENT RAPIDE — stock affiché d'abord, commandes en
//    arrière-plan, pages en parallèle et triées (voir chargerLot).
//  v16 (23/11/2026) : EXPORT EXCEL des véhicules affichés (bouton « Exporter »
//    dans la barre de filtres) : onglet, filtres et recherche en cours, toutes
//    pages confondues. Prix d'achat et marge seulement pour les rôles habilités.
//  v15 (29/10/2026) : la liste s'ouvre filtrée sur le SITE CHOISI DANS LA BARRE DU
//    HAUT (demande d'Antoine). Avant, le filtre n'était posé que si le site était
//    déjà connu au premier affichage et présent dans le stock : la barre du haut
//    répond parfois après le chargement, et la liste restait sur tout le groupe.
//    Désormais : nouvelles tentatives pendant 10 s, site lu dans le référentiel
//    SITE s'il n'a aucun véhicule (liste vide plutôt que tout le groupe).
//  v14 (29/10/2026) : FILTRE MODÈLE PAR FAMILLE, APRÈS LA MARQUE (demande d'Antoine).
//    Le filtre Modèle n'apparaît qu'une fois une marque choisie et ne propose
//    que les modèles de cette marque, regroupés par famille commerciale
//    (v_liste_vn.modele_famille, table public.ref_modele_famille : « C HR
//    HYBRIDE », « C HR PHEV », « C HR+ » -> C-HR ; « NX 350H », « NX 450H+ »
//    -> NX…). Changer de marque efface le modèle. Vue sans modele_famille :
//    repli sur le libellé brut.
//  v13 (29/10/2026) : croix de fermeture de la fiche centrée dans son rond.
//  v12 (29/10/2026) : AMC selon DBS dès que le DMS fournit le code AMC (export
//    Team Colin : code seul, sans date) ; la fiche BACS ne sert plus qu'à
//    défaut, et pour la date affichée.
//  v11 (28/10/2026) : date AMC lue aussi dans la fiche BACS (AMC_Date__c) tant
//    que DBS ne la fournit pas ; la date DBS prime dès qu'elle arrive.
//  v10 (28/10/2026) : filtre Statut = « Disponible » par défaut sur l'onglet En
//    stock (levé tout seul sur Commandes / Tous, remis au retour tant qu'on n'a
//    pas choisi un autre statut) ; chips Type (Tous / VP / VU) et chip AMC.
//  v9 (28/10/2026) : photos de secours. Environ une photo Toyota mémorisée sur
//    quatre n'existe plus chez Toyota (404 : configuration retirée). La base
//    rend jusqu'à 8 photos contrôlées (même modèle, même teinte) ; la vignette
//    passe à la suivante quand une image ne se charge pas, et retient les
//    images mortes pour la session. Statut BACS « On the road » = en circulation.
//  v8 (28/10/2026) : toutes les fiches BACS sont lues (l'appel était plafonné à
//    1 000 lignes par l'API : 2 900 fiches, une sur trois seulement affichée,
//    d'où « Pas encore lu » à tort) ; un véhicule sans photo propre prend celle
//    d'un véhicule du stock de même modèle et même teinte DMS.
//  v7 (28/10/2026) : PHOTO du véhicule (vn_bacs_resume.photo_url : photo Toyota du
//    couple produit BACS × teinte, jamais celle d'une autre teinte) dans la
//    vignette et la fiche ; DATE AMC DBS (véhicule déclaré livré au
//    constructeur) : étiquette « AMC » sur la ligne, filtre AMC, date en fiche.
//  v6 (28/10/2026) : statut du parc BACS traduit (Stock, Livré, Livraison planifiée,
//    En route) ; un véhicule encore au stock DMS mais livré dans BACS est signalé.
//  v4 (28/10/2026) : colonne « N° commande » (commande fournisseur DBS).
//
//  Rendu dans __anchor, sur la page /vn-liste.
//  Source : public.v_liste_vn (= gold.stock + gold.veh + SITE + contre-marque)
//           + public.vn_bacs_resume() / vn_bacs_fiche(commande).
//  Perimetre : chips RESEAU / AFFAIRE / SITE posees depuis le site
//              selectionne, toutes retirables — meme logique que le VO.
//  Role      : prix d'achat et marge visibles si ID_Role ∈ {1,2,3,6,7,8}.
// ============================================================================
OD.define('vn-liste', {
  async mount(__anchor, ctx) {
  __anchor.id = 'stockvn-root';

  var PA_ROLES = [1, 2, 3, 6, 7, 8];   // roles voyant le prix d'achat et la marge
  var BACS_URL = 'https://toyota-france.my.site.com/bacs2/s/asset/';
  var CLE_PP = 'od_vn_par_page';

  var wwLib = window.wwLib;
  var doc = __anchor.ownerDocument || document;
  var win = (wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;

  function root() { return __anchor; }
  function sb() { return ctx.supabase; }
  function siteApi() { return win.oropraSite || window.oropraSite || null; }
  function connectedUser() {
    try {
      var d = ((wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser;
      if (Array.isArray(d)) d = d[0];
      return d || {};
    } catch (e) { return {}; }
  }

  // ───────────────────────────────────────────────────────────── helpers
  function esc(s) {
    if (s == null) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function num(v) { if (v == null || v === '') return null; var n = Number(v); return isNaN(n) ? null : n; }
  function notEmpty(v) { return v != null && String(v).trim() !== ''; }
  function eur(v) { var n = num(v); return n == null ? '—' : Math.round(n).toLocaleString('fr-FR') + ' €'; }
  function eurCourt(v) {
    var n = num(v); if (n == null) return '—';
    if (Math.abs(n) >= 1000000) return (n / 1000000).toFixed(1).replace('.', ',') + ' M€';
    if (Math.abs(n) >= 1000) return Math.round(n / 1000).toLocaleString('fr-FR') + ' k€';
    return Math.round(n) + ' €';
  }
  function ent(v) { var n = num(v); return n == null ? '—' : Math.round(n).toLocaleString('fr-FR'); }
  function dateFR(iso) {
    if (!notEmpty(iso)) return '—';
    var p = String(iso).slice(0, 10).split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : String(iso);
  }
  function jolieValeur(v) { return notEmpty(v) ? esc(v) : '—'; }
  // Capitalise une saisie DMS en majuscules (« BI TON GRIS » -> « Bi Ton Gris »).
  function propre(s) {
    if (!notEmpty(s)) return '';
    s = String(s).trim();
    if (s !== s.toUpperCase()) return s;
    return s.toLowerCase().replace(/(^|[\s\-'\/(])([a-zà-ÿ])/g, function (m, a, c) { return a + c.toUpperCase(); });
  }
  // DBS suffixe la marque du stock VN (« TOYOTA VN ») : on l'enlève.
  function marqueDe(r) { return propre(String((r && r.marque) || '').replace(/\s+V[NDO]$/i, '')); }
  // N° de commande DBS (commande fournisseur) ; « 0 » = pas de commande.
  function numCommande(r) { var c = r && r.commande_fournisseur; c = c == null ? '' : String(c).trim(); return c && c !== '0' ? c : ''; }
  function bacsDe(r) { var c = numCommande(r); return c ? S.bacs[c] || null : null; }
  // v24 : marque du filtre (TOYOTA, LEXUS) : celle du DMS sans suffixe (TOYOTA VN -> TOYOTA),
  // confirmée par BACS. v25 : une fiche BACS d'une autre marque est un mauvais rapprochement
  // (4 fiches Suzuki « Privilège » sur des commandes Toyota / Lexus) : la marque du DMS prime.
  function marqueF(r) {
    var m = String((r && r.marque) || '').replace(/\s+V[NDO]$/i, '').trim().toUpperCase();
    if (m) return m;
    var b = bacsDe(r);
    return b && notEmpty(b.marque) ? String(b.marque).toUpperCase() : null;
  }
  // v25 : véhicules du périmètre affiché (onglet, réseau, affaire, site) : les listes Marque et
  // Modèle ne proposent que ce qu'on y trouve.
  function duPerimetre(r) {
    if (S.onglet === 'stock' && r.en_commande) return false;
    if (S.onglet === 'commandes' && !r.en_commande) return false;
    var f = S.f;
    return (!f.reseau || r.reseau === f.reseau) && (!f.affaire || r.affaire === f.affaire) && (!f.site || r.site === f.site);
  }
  // v19 : AMC = code et date AMC de la fiche véhicule BACS (seule source).
  function amcActif(r) { var b = bacsDe(r); return !!(b && (notEmpty(b.amc_code) || b.amc_date)); }
  function amcDate(r) { var b = bacsDe(r); return b && b.amc_date || null; }
  function amcCode(r) { var b = bacsDe(r); return b && notEmpty(b.amc_code) ? String(b.amc_code).trim() : null; }
  function libAmc(r) {
    if (!amcActif(r)) return '';
    return ['AMC' + (amcCode(r) ? ' ' + amcCode(r) : ''), amcDate(r) ? dateFR(amcDate(r)) : null].filter(notEmpty).join(' · ');
  }
  // v26 : ÉCARTS AMC DBS / BACS (ticket 45). DBS fournit le code AMC (sans date à ce
  // jour), BACS le code et la date. Codes comparés sans zéros de tête (« 1 » = « 01 »).
  // Seuls les véhicules lus dans BACS sont comparés.
  function amcCodeDbs(r) { return r && notEmpty(r.code_amc) ? String(r.code_amc).trim() : null; }
  function amcDateDbs(r) { return r && notEmpty(r.date_amc) ? String(r.date_amc).slice(0, 10) : null; }
  function normAmc(c) { return String(c || '').trim().replace(/^0+(?=.)/, '').toUpperCase(); }
  function ecartAmc(r) {
    if (!bacsDe(r)) return null;
    var cd = amcCodeDbs(r), cb = amcCode(r), dd = amcDateDbs(r), db = amcDate(r) ? String(amcDate(r)).slice(0, 10) : null;
    var dbs = !!(cd || dd), bacs = amcActif(r);
    if (dbs && !bacs) return 'dbs';
    if (bacs && !dbs) return 'bacs';
    if (!dbs) return null;
    if (cd && cb && normAmc(cd) !== normAmc(cb)) return 'code';
    if (dd && db && dd !== db) return 'date';
    return null;
  }
  var LIB_ECART_AMC = { code: 'Code AMC différent', date: 'Date AMC différente', dbs: 'AMC dans DBS, pas dans BACS', bacs: 'AMC dans BACS, pas dans DBS' };
  // v19 : statut du parc BACS, « __aucun » = véhicule non lu dans BACS.
  function parcDe(r) {
    var b = bacsDe(r); if (b && notEmpty(b.statut_parc)) return b.statut_parc;
    var c = numCommande(r); if (!c) return '__sanscde';
    return S.absents[c] ? '__absent' : '__aucun';
  }
  var LIB_PARC_SPECIAL = { '__absent': 'Introuvable dans BACS', '__aucun': 'Pas encore lu dans BACS', '__sanscde': 'Sans n° de commande' };
  function bacsCharge() { for (var k in S.bacs) return true; return false; }
  // Photo : celle du véhicule (fiche BACS), à défaut celle d'un véhicule du
  // stock de même modèle et même teinte DMS (libellés identiques à la source).
  function cleTeinte(r) {
    var n = function (x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ''); };
    var mo = n(r.modele), co = n(r.couleur);
    return mo && co ? mo + '|' + co : null;
  }
  function indexerPhotos() {
    var m = {};
    S.raw.forEach(function (r) {
      var b = bacsDe(r), k = cleTeinte(r);
      var l = listePhotos(b);
      if (l.length && k && !m[k]) m[k] = l;
    });
    S.photosDms = m;
  }
  function listePhotos(b) {
    if (!b) return [];
    var l = Array.isArray(b.photos) && b.photos.length ? b.photos : (b.photo_url ? [b.photo_url] : []);
    return l.filter(function (u) { return u && !PHOTOS_MORTES[u]; });
  }
  function photosDe(r, b) {
    var l = listePhotos(b);
    if (l.length) return l;
    var k = cleTeinte(r);
    var d = k && S.photosDms ? S.photosDms[k] || [] : [];
    return d.filter(function (u) { return !PHOTOS_MORTES[u]; });
  }
  // Images mortes (404 chez Toyota), retenues pour la session ; une image qui
  // ne charge pas cède la place à la suivante de sa liste.
  var PHOTOS_MORTES = window.__vnPhotosMortes || (window.__vnPhotosMortes = {});
  win.__vnImg = window.__vnImg = function (img) {
    try {
      PHOTOS_MORTES[img.getAttribute('src')] = 1;
      var l = (img.getAttribute('data-alt') || '').split('|').filter(function (u) { return u && !PHOTOS_MORTES[u]; });
      if (l.length) { img.setAttribute('data-alt', l.slice(1).join('|')); img.setAttribute('src', l[0]); return; }
      var p = img.parentNode; if (p) p.classList.remove('photo'); img.remove();
    } catch (e) { }
  };

  // Les statuts arrivent en majuscules techniques : on les rend lisibles.
  var LIB_STATUT = {
    DISPONIBLE: 'Disponible', RESERVE: 'Réservé', COMMANDE_STOCK: 'Commande stock',
    COMMANDE_CLIENT: 'Commande client', COMMANDE_DEMO: 'Commande démo',
    DEMO: 'Démonstration', COURTOISIE: 'Courtoisie', ATTENTE_REPRISE: 'Attente de reprise',
    REPRISE_PROBABLE: 'Reprise probable', DEPOT_VENTE: 'Dépôt-vente'
  };
  function libStatut(s) { return LIB_STATUT[s] || (notEmpty(s) ? propre(String(s).replace(/_/g, ' ')) : 'Sans statut'); }

  // Codes énergie BACS.
  var LIB_ENERGIE = { HSD: 'Hybride', HEV: 'Hybride', PHEV: 'Hybride rechargeable', PHV: 'Hybride rechargeable',
    BEV: 'Électrique', EV: 'Électrique', FCEV: 'Hydrogène', GO: 'Diesel', DI: 'Diesel', ES: 'Essence', EH: 'Hybride' };
  // Statut du parc BACS (libellés anglais de BACS).
  var LIB_PARC = { 'Stock': 'En stock', 'Delivered': 'Livré', 'Delivery to plan': 'Livraison planifiée',
    'On the road': 'En circulation', 'In transit': 'En transit', 'Sold': 'Vendu', 'Resold': 'Revendu' };
  function libParc(s) { return s ? (LIB_PARC[s] || s) : ''; }
  // Véhicule livré dans BACS mais toujours en stock au DMS : à vérifier.
  // v21 : « Livraison planifiée » (vendu à un client dans BACS) alors que le
  // DMS dit encore Disponible : signalé aussi.
  function ecartParc(r, statut) {
    var s = String(statut || '');
    if (r.en_commande || !/^deliver/i.test(s)) return false;
    return !/^delivery to plan/i.test(s) || r.statut === 'DISPONIBLE';
  }
  function libEcart(r, statut) {
    return /^delivery to plan/i.test(String(statut || '')) ? 'Vendu dans BACS, encore disponible au DMS' : 'Livré dans BACS, encore au stock DMS';
  }
  function libEnergie(e) { if (!notEmpty(e)) return ''; var k = String(e).trim().toUpperCase(); return LIB_ENERGIE[k] || propre(e); }

  // Pastille de teinte à partir du libellé (BACS sinon DMS).
  var TEINTES = [
    [/blanc|white|nacr/i, '#f4f6fa'], [/noir|black/i, '#2e3a4d'], [/gris|grey|gray|ardoise|anthracite/i, '#8c97a8'],
    [/argent|silver|alu/i, '#c3cad4'], [/rouge|red|bordeaux|carmin/i, '#c0392b'], [/bleu|blue|marine/i, '#2a5ea9'],
    [/vert|green|kaki/i, '#3d8b6e'], [/orange|cuivre/i, '#e07b39'], [/jaune|or\b|gold/i, '#e2b33c'],
    [/brun|marron|bronze|beige|sable|champagne/i, '#a58a6a']
  ];
  function teinte(lib) {
    var t = String(lib || '');
    for (var i = 0; i < TEINTES.length; i++) if (TEINTES[i][0].test(t)) return TEINTES[i][1];
    return null;
  }
  function pastille(lib) {
    var c = teinte(lib); if (!c) return '';
    // « Bi-ton … toit noir » : deux teintes.
    var bi = /bi.?ton/i.test(lib) && /toit\s+(\w+)/i.exec(lib);
    var c2 = bi ? teinte(bi[1]) : null;
    return '<i class="vn-tt" style="background:' + (c2 ? 'linear-gradient(180deg,' + c2 + ' 0 38%,' + c + ' 38%)' : c) + '"></i>';
  }

  function lsGet(k) { try { return win.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { win.localStorage.setItem(k, v); } catch (e) { } }

  // ───────────────────────────────────────────────────────────── etat
  var S = {
    raw: [], bacs: {}, absents: {}, loading: true, error: null,
    onglet: 'stock',        // stock | commandes | tous
    recherche: '', page: 1,
    perPage: num(lsGet(CLE_PP)) || 20,
    tri: 'jours_de_stock', sens: 'desc',
    showPA: false, fiche: null, ficheBacs: null, ficheOnglet: 'vehicule',
    f: { reseau: null, affaire: null, site: null, marque: null, modele: null,
         energie: null, statut: 'DISPONIBLE', lieu: null, reserve: null, amc: null, amccode: null, ecartamc: null, type: null, parc: 'Stock' },
    statutAuto: true,  // « Disponible » posé d'office, pas par l'utilisateur
    parcAuto: true     // v19 : « En stock » BACS posé d'office
  };

  // ───────────────────────────────────────────────────────────── donnees
  // v17 (23/11/2026) : CHARGEMENT RAPIDE.
  //  * Le stock (≈ 2 000 véhicules) est chargé d'abord et affiché aussitôt ;
  //    les commandes constructeur (≈ 10 000 lignes, 80 % du volume) suivent en
  //    arrière-plan. Les onglets Commandes / Tous attendent la fin du lot.
  //  * Les pages de 1 000 lignes partent en parallèle (au lieu d'une à une),
  //    triées par identite_dms : sans tri, la pagination PostgREST pouvait
  //    rendre des doublons ou sauter des lignes.
  //  * La fiche BACS (vn_bacs_resume) est lue en parallèle elle aussi et la
  //    liste se complète quand elle arrive.
  var TAILLE = 1000;
  // Lit nb pages avec au plus `par` requêtes en vol : la base (instance du
  // client) sature si toutes les pages partent d'un coup.
  async function pagesParalleles(nb, lire, par) {
    var res = new Array(nb), suivant = 0;
    async function ouvrier() {
      while (suivant < nb) {
        var k = suivant++;
        var r = await lire(k);
        if (r.error) throw r.error;
        res[k] = r.data || [];
      }
    }
    var ouvriers = [];
    for (var w = 0; w < Math.min(par || 3, nb); w++) ouvriers.push(ouvrier());
    await Promise.all(ouvriers);
    var out = [];
    for (var m = 0; m < nb; m++) out = out.concat(res[m] || []);
    return out;
  }
  async function chargerLot(enCommande, par) {
    var c = await sb().from('v_liste_vn').select('identite_dms', { count: 'exact', head: true }).eq('en_commande', enCommande);
    if (c.error) throw c.error;
    var nb = Math.max(1, Math.ceil((c.count || 0) / TAILLE));
    return pagesParalleles(Math.min(nb, 40), function (k) {
      return sb().from('v_liste_vn').select('*').eq('en_commande', enCommande).order('identite_dms').range(k * TAILLE, (k + 1) * TAILLE - 1);
    }, par);
  }
  async function chargerBacs() {
    var m = {}, abs = {};
    // v20 : les véhicules introuvables dans BACS arrivent marqués « introuvable ».
    var ranger = function (lot) { (lot || []).forEach(function (b) {
      if (!b || !b.commande) return;
      var c = String(b.commande).trim();
      if (b.introuvable) abs[c] = b; else m[c] = b;
    }); };
    // v18 : un seul appel, servi depuis un cache rafraîchi toutes les 10 min.
    try {
      var j = await sb().rpc('vn_bacs_resume_json');
      if (!j.error && Array.isArray(j.data)) { ranger(j.data); S.bacs = m; S.absents = abs; return; }
    } catch (e) { }
    // Repli (tenant sans cache) : l'ancienne lecture page par page.
    try {
      for (var k = 0; k < 30; k++) {
        var r = await sb().rpc('vn_bacs_resume').order('commande').range(k * TAILLE, (k + 1) * TAILLE - 1);
        if (r.error) break;
        var lot = r.data || [];
        ranger(lot);
        if (lot.length < TAILLE) break;
      }
    } catch (e) { /* fiche BACS absente chez ce tenant : liste DMS seule */ }
    S.bacs = m; S.absents = abs;
  }
  function apresDonnees() {
    indexerPhotos();
    S.amcDbs = S.raw.some(function (r) { return notEmpty(r.code_amc) || r.date_amc; });
  }

  async function charger() {
    S.loading = true; S.error = null; S.cmdCharge = false; rendre();
    try {
      var role = num(connectedUser().ID_Role);
      S.showPA = role != null && PA_ROLES.indexOf(role) !== -1;
    } catch (e) { S.showPA = false; }
    // 1) Le stock et les fiches BACS (photos, finitions) ensemble, puis affichage.
    try {
      var r = await Promise.all([chargerLot(false, 3), chargerBacs()]);
      S.raw = r[0];
    } catch (e) {
      S.error = (e && e.message) || String(e);
    }
    apresDonnees();
    S.loading = false;
    poserPerimetreParDefaut();
    rendre();
    // 2) Les commandes constructeur ensuite, sans gêner la consultation.
    try {
      var cmd = await chargerLot(true, 3);
      S.raw = S.raw.concat(cmd);
    } catch (e) { console.warn('[vn] commandes', e); }
    S.cmdCharge = true;
    apresDonnees();
    rendre();
  }

  async function poserPerimetreParDefaut() {
    if (S.__perimetrePose) return;
    var api = siteApi();
    var id = api && api.getSiteId ? api.getSiteId() : null;
    if (id == null) {
      // v15 : la barre du haut n'a pas encore répondu -> nouvel essai (10 s au plus)
      S.__essaisSite = (S.__essaisSite || 0) + 1;
      if (S.__essaisSite <= 20) setTimeout(function () { if (!S.__perimetrePose) poserPerimetreParDefaut(); }, 500);
      return;
    }
    S.__perimetrePose = true;
    var ligne = S.raw.find(function (r) { return String(r.id_site) === String(id); });
    var p = ligne ? { reseau: ligne.reseau, affaire: ligne.affaire, site: ligne.site } : null;
    if (!p) {
      // v15 : site sans véhicule -> référentiel SITE
      try {
        var r = await sb().from('SITE').select('SITE,AFFAIRE,RESEAU').eq('ID_SITE', id).limit(1);
        var x = r && r.data && r.data[0];
        if (x) p = { reseau: x.RESEAU, affaire: x.AFFAIRE, site: x.SITE };
      } catch (e) { }
    }
    if (p) {
      S.f.reseau = p.reseau || null;
      S.f.affaire = p.affaire || null;
      S.f.site = p.site || null;
      // v24 : marque du site de la barre du haut (SITE.RESEAU : TOYOTA, LEXUS). v25 : posée même si
      // le stock n'est pas encore chargé (la barre du haut peut répondre avant).
      var mq = String(p.reseau || '').trim().toUpperCase();
      if (mq) { S.f.marque = mq; S.f.modele = null; }
      S.page = 1;
    }
    rendre();
  }

  // ───────────────────────────────────────────────────────────── filtrage
  function filtrees() {
    var q = S.recherche.trim().toLowerCase();
    return S.raw.filter(function (r) {
      if (S.onglet === 'stock' && r.en_commande) return false;
      if (S.onglet === 'commandes' && !r.en_commande) return false;
      var f = S.f;
      if (f.reseau && r.reseau !== f.reseau) return false;
      if (f.affaire && r.affaire !== f.affaire) return false;
      if (f.site && r.site !== f.site) return false;
      if (f.marque && marqueF(r) !== f.marque) return false;
      if (f.modele && familleDe(r) !== f.modele) return false;   // v14
      if (f.energie && r.energie !== f.energie) return false;
      if (f.statut && r.statut !== f.statut) return false;
      if (f.lieu && r.lieu_stockage !== f.lieu) return false;
      if (f.reserve != null && !!r.reserve !== f.reserve) return false;
      if (f.type && String(r.carrosserie || '').toUpperCase() !== f.type) return false;
      if (f.parc && bacsCharge() && parcDe(r) !== f.parc) return false;   // v19
      if (f.amc === 'oui' && !amcActif(r)) return false;
      if (f.amc === 'non' && amcActif(r)) return false;
      if (f.amccode && amcCode(r) !== f.amccode) return false;   // v21
      if (f.ecartamc) { var ea = ecartAmc(r); if (f.ecartamc === 'tous' ? !ea : ea !== f.ecartamc) return false; }   // v26
      if (q) {
        var b = bacsDe(r) || {};
        var foin = [r.vin, r.immatriculation, r.marque, r.modele, r.version,
                    r.commande_fournisseur, r.identite_dms, r.couleur,
                    b.finition, b.motorisation, b.couleur, b.immatriculation]
          .filter(Boolean).join(' ').toLowerCase();
        if (foin.indexOf(q) < 0) return false;
      }
      return true;
    });
  }

  function valTri(r, k) {
    if (k === 'commande_fournisseur') return numCommande(r) || null;
    if (k === 'modele') return [r.marque, r.modele, r.version].filter(Boolean).join(' ') || null;
    var v = r[k];
    return v === '' ? null : v;
  }
  function triees(l) {
    var k = S.tri, sens = S.sens === 'asc' ? 1 : -1;
    return l.slice().sort(function (a, b) {
      var x = valTri(a, k), y = valTri(b, k);
      if (x == null && y == null) return 0;
      if (x == null) return 1;            // les valeurs absentes toujours en bas
      if (y == null) return -1;
      var nx = num(x), ny = num(y);
      if (nx != null && ny != null && k !== 'commande_fournisseur') return (nx - ny) * sens;
      return String(x).localeCompare(String(y), 'fr', { numeric: true }) * sens;
    });
  }

  // v14 : famille commerciale du modèle (repli : libellé brut)
  function familleDe(r) { return notEmpty(r.modele_famille) ? r.modele_famille : (r.modele || null); }
  // v24 : de nouveau après la marque (v14) : visible une marque choisie, avec ses seules familles.
  function selModele() {
    if (!S.f.marque) return '';
    var vues = {};
    S.raw.forEach(function (r) { if (duPerimetre(r) && marqueF(r) === S.f.marque) { var m = familleDe(r); if (notEmpty(m)) vues[m] = 1; } });
    var vals = Object.keys(vues).sort(function (a, b) { return a.localeCompare(b, 'fr'); });
    if (!vals.length) return '';
    return '<select class="vn-sel" data-f="modele">'
      + '<option value="">Modèle</option>'
      + vals.map(function (v) {
          return '<option value="' + esc(v) + '"' + (S.f.modele === v ? ' selected' : '') + '>' + esc(v) + '</option>';
        }).join('')
      + '</select>';
  }
  function valeursDe(cle) {
    var vues = {};
    S.raw.forEach(function (r) { if (notEmpty(r[cle])) vues[r[cle]] = 1; });
    return Object.keys(vues).sort(function (a, b) { return a.localeCompare(b, 'fr'); });
  }

  // ───────────────────────────────────────────────────────────── rendu
  function rendre() {
    var el = root(); if (!el) return;
    if (!doc.getElementById('od-css-vn5')) {
      var st = doc.createElement('style'); st.id = 'od-css-vn5'; st.textContent = CSS;
      doc.head.appendChild(st);
    }
    if (S.loading) { el.innerHTML = coque('<div class="vn-vide"><span class="vn-spin"></span>Chargement du stock…</div>'); return; }
    if (S.error) { el.innerHTML = coque('<div class="vn-vide vn-err">' + esc(S.error) + '</div>'); return; }

    if (S.onglet !== 'stock' && !S.cmdCharge) {
      el.innerHTML = coque(entete() + '<div class="vn-vide"><span class="vn-spin"></span>Chargement des commandes constructeur…</div>');
      brancher(); return;
    }
    var l = triees(filtrees());
    var pages = Math.max(1, Math.ceil(l.length / S.perPage));
    if (S.page > pages) S.page = pages;
    var page = l.slice((S.page - 1) * S.perPage, S.page * S.perPage);

    el.innerHTML = coque(entete() + reperes(l) + filtres() + liste(page, l.length))
                 + (S.fiche ? fiche(S.fiche) : '');
    brancher();
  }

  function coque(dedans) { return '<div class="vn-wrap">' + dedans + '</div>'; }

  function entete() {
    var nStock = S.raw.filter(function (r) { return !r.en_commande; }).length;
    var nCmd = S.raw.filter(function (r) { return r.en_commande; }).length;
    return '<div class="vn-head">'
      + '<div><h1>Stock véhicules neufs</h1>'
      + '<p>Le parc disponible et les commandes constructeur attendues</p></div>'
      + '<div class="vn-onglets">'
        + ong('stock', 'En stock', nStock)
        + ong('commandes', 'Commandes', S.cmdCharge ? nCmd : null)
        + ong('tous', 'Tous', S.cmdCharge ? S.raw.length : null)
      + '</div></div>';
  }
  function ong(cle, lbl, n) {
    return '<button class="vn-ong' + (S.onglet === cle ? ' on' : '') + '" data-ong="' + cle + '">'
      + esc(lbl) + '<span>' + (n == null ? '<i class="vn-spin mini"></i>' : ent(n)) + '</span></button>';
  }

  // Quatre reperes, choisis pour la question d'un responsable VN : combien
  // de vehicules, quelle valeur immobilisee, depuis combien de temps, et
  // combien sont deja promis a un client.
  function reperes(l) {
    var valeur = l.reduce(function (s, r) { return s + (num(r.tarif_catalogue) || num(r.prix_vente_ht) || 0); }, 0);
    var jours = l.map(function (r) { return num(r.jours_de_stock); }).filter(function (x) { return x != null; });
    jours.sort(function (a, b) { return a - b; });
    var median = jours.length ? jours[Math.floor(jours.length / 2)] : null;
    var reserves = l.filter(function (r) { return r.reserve; }).length;
    return '<div class="vn-reperes">'
      + repere('Véhicules', ent(l.length), S.onglet === 'commandes' ? 'commandés' : 'au périmètre affiché')
      + repere('Valeur au tarif', eurCourt(valeur), 'somme des tarifs catalogue')
      + repere('Ancienneté médiane', median == null ? '—' : ent(median) + ' j', 'depuis l\'entrée en stock')
      + repere('Réservés', ent(reserves), 'contre-marque posée')
      + '</div>';
  }
  function repere(lbl, val, note) {
    return '<div class="vn-rep"><div class="vn-rep-l">' + esc(lbl) + '</div>'
      + '<div class="vn-rep-v">' + val + '</div>'
      + '<div class="vn-rep-n">' + esc(note) + '</div></div>';
  }

  function filtres() {
    return '<div class="vn-filtres">'
      + '<input class="vn-rech" id="vn-q" placeholder="VIN, immatriculation, modèle, n° de commande…" value="' + esc(S.recherche) + '">'
      + sel('reseau', 'Réseau') + sel('affaire', 'Affaire') + sel('site', 'Site')
      + selMarque() + selModele() + sel('energie', 'Énergie')
      + selStatut() + selParc() + selAmcCode() + selEcartAmc()
      + '<button class="vn-raz" id="vn-raz">Tout effacer</button>'
      + '<button class="vn-xls" id="vn-xls" title="Exporter dans Excel les véhicules affichés (filtres en cours)">' + LOGO_XLS + '<span>Exporter</span></button>'
      + '</div>' + chips();
  }
  // Chips : type de véhicule (VP / VU) et AMC. Les compteurs tiennent compte de
  // tous les autres filtres.
  function chips() {
    var compte = function (cle, val) {
      var memo = S.f[cle]; S.f[cle] = val;
      var n = filtrees().length; S.f[cle] = memo; return n;
    };
    var chip = function (cle, val, lbl) {
      var on = (S.f[cle] || null) === val;
      return '<button type="button" class="vn-chip' + (on ? ' on' : '') + '" data-chip="' + cle + '" data-val="' + (val || '') + '">'
        + esc(lbl) + ' <i>' + ent(compte(cle, val)) + '</i></button>';
    };
    return '<div class="vn-chips">'
      + '<span class="vn-chip-lab">Type</span>' + chip('type', null, 'Tous') + chip('type', 'VP', 'VP') + chip('type', 'VU', 'VU')
      + '<span class="vn-chip-sep"></span>'
      + '<button type="button" class="vn-chip amc' + (S.f.amc === 'oui' ? ' on' : '') + '" data-chip="amc" data-val="' + (S.f.amc === 'oui' ? '' : 'oui') + '" title="Véhicules déclarés AMC dans BACS">AMC <i>' + ent(compte('amc', 'oui')) + '</i></button>'
      + '</div>';
  }
  // v24 : marques lues dans BACS (marqueF)
  function selMarque() {
    var vues = {};
    S.raw.forEach(function (r) { if (!duPerimetre(r)) return; var m = marqueF(r); if (m) vues[m] = 1; });
    if (S.f.marque) vues[S.f.marque] = 1;
    var vals = Object.keys(vues).sort(function (a, b) { return a.localeCompare(b, 'fr'); });
    if (!vals.length) return '';
    return '<select class="vn-sel" data-f="marque"><option value="">Marque</option>'
      + vals.map(function (v) { return '<option value="' + esc(v) + '"' + (S.f.marque === v ? ' selected' : '') + '>' + esc(propre(v)) + '</option>'; }).join('')
      + '</select>';
  }
  function sel(cle, lbl, champ) {
    var vals = valeursDe(champ || cle);
    if (!vals.length) return '';
    return '<select class="vn-sel" data-f="' + cle + '">'
      + '<option value="">' + esc(lbl) + '</option>'
      + vals.map(function (v) {
          return '<option value="' + esc(v) + '"' + (S.f[cle] === v ? ' selected' : '') + '>' + esc(v) + '</option>';
        }).join('')
      + '</select>';
  }
  // Filtre AMC : visible dès qu'au moins un véhicule porte une date AMC.
  function selAmc() {
    if (!S.raw.some(function (r) { return amcActif(r); }) && !S.f.amc) return '';
    return '<select class="vn-sel" data-f="amc"><option value="">AMC</option>'
      + '<option value="oui"' + (S.f.amc === 'oui' ? ' selected' : '') + '>Déclarés AMC</option>'
      + '<option value="non"' + (S.f.amc === 'non' ? ' selected' : '') + '>Non déclarés AMC</option></select>';
  }
  // v21 : filtre par code AMC (fiche BACS), visible dès qu'un code est lu.
  function selAmcCode() {
    var vus = {};
    S.raw.forEach(function (r) { var c = amcCode(r); if (c) vus[c] = 1; });
    var vals = Object.keys(vus).sort(function (a, b) { return a.localeCompare(b, 'fr', { numeric: true }); });
    if (S.f.amccode && !vus[S.f.amccode]) vals.unshift(S.f.amccode);
    if (!vals.length) return '';
    return '<select class="vn-sel" data-f="amccode" title="Code AMC de la fiche véhicule BACS"><option value="">Code AMC</option>'
      + vals.map(function (v) {
          return '<option value="' + esc(v) + '"' + (S.f.amccode === v ? ' selected' : '') + '>AMC ' + esc(v) + '</option>';
        }).join('') + '</select>';
  }
  // v26 : filtre Écart AMC DBS / BACS, visible dès que DBS fournit un code ou une date AMC.
  function selEcartAmc() {
    if (!S.amcDbs && !S.f.ecartamc) return '';
    return '<select class="vn-sel' + (S.f.ecartamc ? ' on' : '') + '" data-f="ecartamc" title="Comparaison de l\'AMC de DBS et de BACS (véhicules lus dans BACS)"><option value="">Écart AMC DBS / BACS</option>'
      + [['tous', 'Tous les écarts AMC'], ['code', LIB_ECART_AMC.code], ['date', LIB_ECART_AMC.date], ['dbs', LIB_ECART_AMC.dbs], ['bacs', LIB_ECART_AMC.bacs]].map(function (o) {
          return '<option value="' + o[0] + '"' + (S.f.ecartamc === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
        }).join('') + '</select>';
  }
  function etiquetteAmc(r) {
    return amcActif(r) ? '<span class="vl-badge amc" title="Déclaré AMC dans BACS (code et date AMC de la fiche véhicule)">' + esc(libAmc(r)) + '</span>' : '';
  }
  // v19 : filtre Statut BACS (statut du parc de la fiche véhicule BACS).
  var ORDRE_PARC = ['Stock', 'Delivery to plan', 'On the road', 'In transit', 'Delivered', 'Sold', 'Resold'];
  function selParc() {
    if (!bacsCharge()) return '';
    var vus = {};
    S.raw.forEach(function (r) { vus[parcDe(r)] = 1; });
    var vals = Object.keys(vus).sort(function (a, b) {
      var ia = ORDRE_PARC.indexOf(a), ib = ORDRE_PARC.indexOf(b);
      if (a.indexOf('__') === 0) ia = 90 + ['__absent', '__aucun', '__sanscde'].indexOf(a);
      if (b.indexOf('__') === 0) ib = 90 + ['__absent', '__aucun', '__sanscde'].indexOf(b);
      return (ia < 0 ? 50 : ia) - (ib < 0 ? 50 : ib) || a.localeCompare(b);
    });
    if (S.f.parc && !vus[S.f.parc]) vals.unshift(S.f.parc);
    return '<select class="vn-sel' + (S.f.parc ? ' on' : '') + '" data-f="parc" title="Statut du véhicule dans BACS"><option value="">Statut BACS : tous</option>'
      + vals.map(function (v) {
          return '<option value="' + esc(v) + '"' + (S.f.parc === v ? ' selected' : '') + '>' + esc(LIB_PARC_SPECIAL[v] || 'BACS : ' + libParc(v)) + '</option>';
        }).join('') + '</select>';
  }
  function selStatut() {
    var vals = valeursDe('statut');
    if (!vals.length) return '';
    return '<select class="vn-sel" data-f="statut"><option value="">Statut</option>'
      + vals.map(function (v) {
          return '<option value="' + esc(v) + '"' + (S.f.statut === v ? ' selected' : '') + '>' + esc(libStatut(v)) + '</option>';
        }).join('') + '</select>';
  }

  // ───────────────────────────────────────────────────────────── liste
  var TRIS = [
    ['jours_de_stock', 'Jours en stock'], ['prix_vente_ttc', 'Prix TTC'], ['tarif_catalogue', 'Tarif catalogue'],
    ['date_entree_stock', 'Entrée en stock'], ['commande_fournisseur', 'N° de commande'], ['modele', 'Modèle'], ['site', 'Site']
  ];
  function enteteListe() {
    var opts = TRIS.map(function (t) { return '<option value="' + t[0] + '"' + (S.tri === t[0] ? ' selected' : '') + '>' + esc(t[1]) + '</option>'; }).join('');
    var nB = Object.keys(S.bacs).length;
    return '<div class="vl-head"><span class="vl-hint">' + (nB ? '<i class="vn-bdot"></i>' + ent(nB) + ' véhicule' + (nB > 1 ? 's' : '') + ' décrit' + (nB > 1 ? 's' : '') + ' par BACS' : 'Fiches BACS en cours de lecture') + '</span>'
      + '<div class="vl-tri">Trier par <select id="vl-tri">' + opts + '</select>'
      + '<button type="button" class="vl-dir" id="vl-dir" title="' + (S.sens === 'asc' ? 'Croissant' : 'Décroissant') + '">' + (S.sens === 'asc' ? '↑' : '↓') + '</button></div></div>';
  }
  function pager(total) {
    var pages = Math.max(1, Math.ceil(total / S.perPage)), page = S.page;
    if (pages <= 1) return '';
    var out = '<button class="vn-pg" data-pg="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + '>‹</button>';
    var lst = [];
    for (var i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - page) <= 1) lst.push(i); else if (lst[lst.length - 1] !== '…') lst.push('…'); }
    lst.forEach(function (i) { out += i === '…' ? '<span class="vn-pg-dots">…</span>' : '<button class="vn-pg' + (i === page ? ' on' : '') + '" data-pg="' + i + '">' + i + '</button>'; });
    out += '<button class="vn-pg" data-pg="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + '>›</button>';
    return '<div class="vn-pager">' + out + '</div>';
  }
  function barrePages(total) {
    var de = total ? (S.page - 1) * S.perPage + 1 : 0, a = Math.min(total, S.page * S.perPage);
    var opts = [10, 20, 30, 50, 100, 200].map(function (v) { return '<option value="' + v + '"' + (v === S.perPage ? ' selected' : '') + '>' + v + '</option>'; }).join('');
    return '<div class="vl-pbar"><div class="vl-pinfo"><span>' + ent(de) + '–' + ent(a) + ' sur ' + ent(total) + '</span>'
      + '<span>Afficher <select class="vl-pp">' + opts + '</select> par page</span></div>' + pager(total) + '</div>';
  }

  function liste(page, total) {
    if (!total) return '<div class="vn-vide">Aucun véhicule ne correspond à ces critères.</div>';
    return barrePages(total)
      + '<div class="vl-list">' + enteteListe() + page.map(ligne).join('') + '</div>'
      + barrePages(total);
  }

  function vignette(r, b) {
    var coul = (b && b.couleur) || r.couleur;
    var en = libEnergie((b && b.energie) || r.energie);
    var fam = propre(r.modele) || marqueDe(r) || 'VN';
    // Photo Toyota du véhicule : à l'échec du chargement, la vignette texte reprend.
    var phs = photosDe(r, b), ph = phs[0];
    if (ph) {
      return '<div class="vn-vig photo' + (r.en_commande ? ' cmd' : '') + '">'
        + '<img src="' + esc(ph) + '" data-alt="' + esc(phs.slice(1).join('|')) + '" alt="" loading="lazy" onerror="__vnImg(this)">'
        + '<span class="vn-vig-m">' + esc(marqueDe(r)) + '</span>'
        + '<span class="vn-vig-f">' + esc(fam) + '</span>'
        + '<span class="vn-vig-b">' + pastille(coul) + (en ? '<span>' + esc(en) + '</span>' : '') + '</span>'
        + '</div>';
    }
    return '<div class="vn-vig' + (r.en_commande ? ' cmd' : '') + '">'
      + '<span class="vn-vig-m">' + esc(marqueDe(r)) + '</span>'
      + '<span class="vn-vig-f">' + esc(fam) + '</span>'
      + '<span class="vn-vig-b">' + pastille(coul) + (en ? '<span>' + esc(en) + '</span>' : '') + '</span>'
      + '</div>';
  }

  function badgeJours(r) {
    if (r.en_commande) return '<span class="vl-badge cmd">' + esc(libStatut(r.statut)) + '</span>';
    var nb = num(r.jours_de_stock);
    if (nb == null) return '<span class="vl-badge ok">' + esc(libStatut(r.statut)) + '</span>';
    return '<span class="vl-badge' + (nb <= 90 ? ' ok' : nb <= 180 ? ' mid' : '') + '">' + esc(libStatut(r.statut)) + ' · ' + ent(nb) + ' j</span>';
  }

  function ligne(r) {
    var b = bacsDe(r), cmd = numCommande(r);
    var titre = [marqueDe(r), propre(r.modele)].filter(Boolean).join(' ') || '—';
    var finition = (b && [b.finition, b.motorisation].filter(Boolean).join(' · ')) || propre(r.version) || '';
    var ident = [(b && b.immatriculation) || r.immatriculation, r.vin ? r.vin : null].filter(notEmpty).map(esc);
    var coul = (b && b.couleur) || propre(r.couleur);
    var meta2 = [coul ? pastille(coul) + esc(coul) : null, (b && b.interieur) ? 'Intérieur ' + esc(b.interieur) : null].filter(Boolean).join(' | ');
    var bacsBloc = b
      ? '<div class="vl-lbl">Véhicule BACS</div>'
        + '<div class="vl-lieu"><i class="vn-bdot' + (ecartParc(r, b.statut_parc) ? ' warn' : '') + '"></i>' + esc(libParc(b.statut_parc) || 'Parc') + '</div>'
        + (ecartParc(r, b.statut_parc) ? '<div class="vl-m vl-warn">' + esc(libEcart(r, b.statut_parc)) + '</div>' : '')
        + (b.point_de_vente ? '<div class="vl-m">' + esc(propre(b.point_de_vente.replace(/^\d+\s+/, ''))) + '</div>' : '')
        + (b.facture_le ? '<div class="vl-m">Facturé le ' + esc(dateFR(b.facture_le)) + '</div>' : '')
      : '<div class="vl-lbl">Véhicule BACS</div><div class="vl-m vl-muet">' + (!cmd ? 'Sans n° de commande' : S.absents[cmd] ? 'Introuvable dans BACS' : 'Pas encore lu') + '</div>';
    return '<div class="vl-row" data-id="' + esc(r.identite_dms) + '">'
      + '<div class="vl-img">' + vignette(r, b) + '</div>'
      + '<div class="vl-id">'
        + '<div class="vl-t">' + (r.reserve ? '<span class="vn-dot red" title="Contre-marque posée"></span>' : '<span class="vn-dot green" title="Libre"></span>') + esc(titre) + '</div>'
        + (finition ? '<div class="vl-v" title="' + esc(finition) + '">' + esc(finition) + '</div>' : '')
        + '<div class="vl-m">' + (cmd ? '<span class="vn-cmd" title="N° de commande DBS">' + esc(cmd) + '</span>' : '') + (ident.length ? ident.join(' | ') : (r.vin ? '' : '<i>VIN non attribué</i>')) + '</div>'
        + (meta2 ? '<div class="vl-m">' + meta2 + '</div>' : '')
        + '<div class="vl-site">' + jolieValeur(r.site) + '</div>'
      + '</div>'
      + '<div class="vl-st">' + badgeJours(r) + etiquetteAmc(r)
        + '<div class="vl-prix">' + eur(r.prix_vente_ttc) + '</div>'
        + (num(r.tarif_catalogue) ? '<div class="vl-m">Tarif ' + eur(r.tarif_catalogue) + '</div>' : '')
        + (S.showPA && num(r.prix_achat_ht) ? '<div class="vl-pa">PA ' + eur(r.prix_achat_ht) + (num(r.marge_ht) != null ? ' · marge ' + eur(r.marge_ht) : '') + '</div>' : '')
      + '</div>'
      + '<div class="vl-loc"><div class="vl-lbl">Lieu de stockage</div>'
        + '<div class="vl-lieu">' + (notEmpty(r.lieu_stockage) ? esc(r.lieu_stockage) : '—') + '</div>'
        + (r.date_entree_stock ? '<div class="vl-m">Entré le ' + esc(dateFR(r.date_entree_stock)) + '</div>' : '')
      + '</div>'
      + '<div class="vl-bacs">' + bacsBloc + '</div>'
      + '<div class="vl-act">'
        + '<button type="button" class="vn-iact" data-act="fiche" title="Fiche véhicule">' + IC.oeil + '</button>'
        + (b && b.asset_id ? '<a class="vn-iact b" href="' + BACS_URL + esc(b.asset_id) + '" target="_blank" rel="noopener" title="Ouvrir le véhicule dans BACS">B</a>' : '')
      + '</div>'
      + '</div>';
  }

  var IC = {
    oeil: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  // ───────────────────────────────────────────────────────────── fiche
  function bv(c, k) { var v = c && c[k]; return v == null || v === '' ? null : v; }
  function fiche(r) {
    var b = bacsDe(r), fb = S.ficheBacs, c = (fb && fb.champs) || null, parc = (fb && fb.parc) || null, cmd = numCommande(r);
    var titre = [marqueDe(r) || propre(bv(c, 'DisplayBrand__c')), (c && bv(c, 'DisplayFamily__c')) || propre(r.modele)].filter(Boolean).join(' ');
    var sous = (c && [bv(c, 'DisplayVersion__c'), bv(c, 'DisplayEngine__c')].filter(Boolean).join(' · ')) || propre(r.version);
    var chips = ''
      + chip('Prix TTC', eur(r.prix_vente_ttc))
      + chip(r.en_commande ? 'Statut' : 'En stock', r.en_commande ? esc(libStatut(r.statut)) : (r.jours_de_stock == null ? '—' : ent(r.jours_de_stock) + ' jours'))
      + chip('N° commande', cmd ? '<span class="vn-cmd">' + esc(cmd) + '</span>' : '—')
      + chip('VIN', notEmpty(r.vin) ? '<span class="vn-mono">' + esc(r.vin) + '</span>' : '<i>non attribué</i>');
    var onglets = '<div class="vf-tabs">'
      + '<button type="button" class="vf-tab' + (S.ficheOnglet === 'vehicule' ? ' on' : '') + '" data-ftab="vehicule">Véhicule</button>'
      + '<button type="button" class="vf-tab' + (S.ficheOnglet === 'stock' ? ' on' : '') + '" data-ftab="stock">Stock et prix</button>'
      + '</div>';
    return '<div class="vn-modal" id="vn-modal"><div class="vn-card">'
      + '<button class="vn-x" id="vn-close" title="Fermer">✕</button>'
      + '<div class="vf-top">'
        + vignette(r, b)
        + '<div class="vf-tt"><h2>' + jolieValeur(titre) + '</h2>'
        + '<p class="vn-card-sub">' + jolieValeur(sous) + '</p>'
        + '<div class="vf-puces">' + puce(r) + etiquetteAmc(r)
          + (b && b.asset_id ? '<a class="vf-bacs" href="' + BACS_URL + esc(b.asset_id) + '" target="_blank" rel="noopener"><i class="vn-bdot"></i>Ouvrir dans BACS</a>' : '')
        + '</div></div>'
      + '</div>'
      + '<div class="vf-chips">' + chips + '</div>'
      + onglets
      + '<div class="vf-body">' + (S.ficheOnglet === 'stock' ? ongletStock(r) : ongletVehicule(r, b, fb, c, parc)) + '</div>'
      + '</div></div>';
  }
  function chip(l, v) { return '<div class="vf-chip"><div class="vf-chip-l">' + esc(l) + '</div><div class="vf-chip-v">' + v + '</div></div>'; }
  function ligneF(l, v) { return v == null || v === '' ? '' : '<div class="vn-fl"><span>' + esc(l) + '</span><b>' + v + '</b></div>'; }
  function section(t, lignes) { return lignes ? '<div class="vf-sec"><h3>' + esc(t) + '</h3>' + lignes + '</div>' : ''; }
  function e(v) { return v == null || v === '' ? null : esc(v); }

  function ongletVehicule(r, b, fb, c, parc) {
    if (numCommande(r) && fb === undefined) return '<div class="vf-wait"><span class="vn-spin"></span>Lecture de la fiche BACS…</div>';
    var dms = section('Description DMS',
        ligneF('Version', e(propre(r.version)))
      + ligneF('Couleur', r.couleur ? pastille(r.couleur) + esc(propre(r.couleur)) : null)
      + ligneF('Intérieur', e(propre(r.couleur_interieur)))
      + ligneF('Énergie', e(propre(r.energie)))
      + ligneF('Boîte', e(propre(r.boite)))
      + ligneF('Carrosserie', e(r.carrosserie))
      + ligneF('Millésime', e(r.millesime))
      + ligneF('CO2', num(r.co2) != null ? ent(r.co2) + ' g/km' : null)
      + ligneF('Puissance fiscale', num(r.puissance_fiscale) != null ? ent(r.puissance_fiscale) + ' CV' : null));
    if (!c) {
      var msg = !numCommande(r) ? 'Ce véhicule n\'a pas de n° de commande : il ne peut pas être rapproché de BACS.'
              : (fb && fb.trouve === false) ? 'Aucun véhicule BACS ne porte le n° de commande ' + esc(numCommande(r)) + (r.vin ? ' ni le VIN ' + esc(r.vin) : '') + '.'
              : 'La fiche BACS de ce véhicule n\'a pas encore été lue. Elle le sera au prochain passage du pont BACS.';
      return '<div class="vf-note">' + msg + '</div><div class="vf-grid">' + dms + '</div>'
        + (notEmpty(r.equipements) ? '<div class="vf-equip"><h3>Équipements</h3><p>' + esc(r.equipements) + '</p></div>' : '');
    }
    var cylindree = num(bv(c, 'Engine_Ccs__c'));
    var portes = bv(c, 'DisplayDoorsNumber__c'); portes = portes ? String(portes).replace(/^0+/, '') : null;
    var ident = section('Identité',
        ligneF('Marque', e(bv(c, 'Brand__c__lib') || propre(bv(c, 'DisplayBrand__c'))))
      + ligneF('Modèle', e(bv(c, 'DisplayFamily__c')))
      + ligneF('Finition', e(bv(c, 'DisplayVersion__c') || [bv(c, 'Product2.Version__c'), bv(c, 'Product2.Variant__c')].filter(Boolean).join(' ')))
      + ligneF('Motorisation', e(bv(c, 'DisplayEngine__c') || bv(c, 'Product2.Model__c')))
      + ligneF('Carrosserie', e(bv(c, 'BodyType__c') || bv(c, 'Product2.Body__c')))
      + ligneF('Portes', e(portes))
      + ligneF('Immatriculation', e(bv(c, 'Licence_Plate__c') || r.immatriculation)));
    var tech = section('Motorisation et fiscalité',
        ligneF('Énergie', e(libEnergie(bv(c, 'DisplayEnergy__c'))))
      + ligneF('Boîte', e(bv(c, 'DisplayGearBox__c')))
      + ligneF('Cylindrée', cylindree ? ent(cylindree) + ' cm³' : null)
      + ligneF('CO2', num(bv(c, 'DisplayCO2__c')) != null ? ent(bv(c, 'DisplayCO2__c')) + ' g/km' : null)
      + ligneF('Puissance fiscale', num(bv(c, 'Fiscal_Rating__c') || bv(c, 'DisplayMaxPowerHP__c')) != null ? ent(bv(c, 'Fiscal_Rating__c') || bv(c, 'DisplayMaxPowerHP__c')) + ' CV' : null)
      + ligneF('Pneumatiques', e(bv(c, 'dimension_pneus__c'))));
    var ext = bv(c, 'DisplayExternalColor__c');
    var teintes = section('Teintes',
        ligneF('Extérieur', ext ? pastille(ext) + esc(ext) + (bv(c, 'ExternalColor__c') ? ' <span class="vn-code">' + esc(bv(c, 'ExternalColor__c')) + '</span>' : '') : null)
      + ligneF('Intérieur', e(bv(c, 'DisplayInterior__c')))
      + ligneF('Sellerie', e(bv(c, 'Upholstery__c'))));
    var codes = section('Codes constructeur',
        ligneF('Code modèle', bv(c, 'Model__c') ? '<span class="vn-mono">' + esc(bv(c, 'Model__c')) + '</span>' : null)
      + ligneF('Version / variante', [bv(c, 'Version__c'), bv(c, 'Variant__c')].filter(Boolean).length ? '<span class="vn-mono">' + esc([bv(c, 'Version__c'), bv(c, 'Variant__c')].filter(Boolean).join(' / ')) + '</span>' : null)
      + ligneF('Katashiki', bv(c, 'Katashiki__c') ? '<span class="vn-mono">' + esc(bv(c, 'Katashiki__c')) + '</span>' : null)
      + ligneF('Famille', e(bv(c, 'Family__c'))));
    var suivi = section('Suivi BACS',
        ligneF('Statut du parc', parc && parc.statut ? esc(libParc(parc.statut)) + (ecartParc(r, parc.statut) ? ' <span class="vn-warn">' + (/^delivery to plan/i.test(String(parc.statut)) ? 'encore disponible au DMS' : 'encore au stock DMS') + '</span>' : '') : null)
      + ligneF('Point de vente', e(parc && parc.site ? propre(String(parc.site).replace(/^\d+\s+/, '')) : null))
      + ligneF('Type de parc', e(parc && parc.type))
      + ligneF('Client', e(parc && parc.client))
      + ligneF('Facturé par Toyota France', bv(c, 'TFR_invoicing_date__c') ? esc(dateFR(bv(c, 'TFR_invoicing_date__c'))) : null)
      + ligneF('Date de production', bv(c, 'ProductionDate__c') ? esc(dateFR(bv(c, 'ProductionDate__c'))) : null)
      + ligneF('Fin de garantie constructeur', bv(c, 'C1W2_Manufacturer_Warranty_End_Date__c') ? esc(dateFR(bv(c, 'C1W2_Manufacturer_Warranty_End_Date__c'))) : null)
      + ligneF('Véhicule connectable', bv(c, 'Connectable__c') === true ? 'Oui' : (bv(c, 'Connectable__c') === false ? 'Non' : null))
      + ligneF('Type de fiche', e(bv(c, 'RecordType.Name__lib') || bv(c, 'RecordType.Name'))));
    var lu = fb && fb.lu_le ? '<div class="vf-lu">Fiche BACS lue le ' + esc(dateFR(fb.lu_le)) + ' à ' + esc(String(new Date(fb.lu_le).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }))) + '</div>' : '';
    return '<div class="vf-grid">' + ident + tech + teintes + suivi + codes + '</div>'
      + (notEmpty(r.equipements) ? '<div class="vf-equip"><h3>Équipements (DMS)</h3><p>' + esc(r.equipements) + '</p></div>' : '')
      + lu;
  }

  function ongletStock(r) {
    var stock = section('Stock',
        ligneF('Site', jolieValeur(r.site))
      + ligneF('Lieu de stockage', jolieValeur(r.lieu_stockage))
      + ligneF('Statut', esc(libStatut(r.statut)))
      + ligneF('Entrée en stock', dateFR(r.date_entree_stock))
      + ligneF('Ancienneté', r.jours_de_stock == null ? '—' : ent(r.jours_de_stock) + ' jours')
      + ligneF('Réservation', r.reserve ? 'Contre-marque posée' : 'Libre')
      + ligneF('Déclaré AMC', amcActif(r) ? (amcDate(r) ? 'le ' + esc(dateFR(amcDate(r))) : 'Oui') + (notEmpty(amcCode(r)) ? ' <span class="vn-code">' + esc(amcCode(r)) + '</span>' : '') : 'Non')
      + ligneF('Code AMC DBS', amcCodeDbs(r) ? '<span class="vn-code">' + esc(amcCodeDbs(r)) + '</span>' + (amcDateDbs(r) ? ' le ' + esc(dateFR(amcDateDbs(r))) : '') : '—')
      + (ecartAmc(r) ? ligneF('Écart AMC', '<span class="neg">' + esc(LIB_ECART_AMC[ecartAmc(r)]) + '</span>') : '')
      + ligneF('N° véhicule DMS', jolieValeur(r.identite_dms)));
    var prix = section('Prix',
        ligneF('Tarif catalogue', eur(r.tarif_catalogue))
      + ligneF('Options', eur(r.montant_options))
      + ligneF('Prix de vente HT', eur(r.prix_vente_ht))
      + ligneF('Prix de vente TTC', '<span class="vf-big">' + eur(r.prix_vente_ttc) + '</span>')
      + (S.showPA ? ligneF('Prix d\'achat HT', eur(r.prix_achat_ht)) : '')
      + (S.showPA ? ligneF('Marge', '<span' + (num(r.marge_ht) < 0 ? ' class="neg"' : '') + '>' + eur(r.marge_ht) + '</span>') : ''));
    var appro = section('Approvisionnement',
        ligneF('Fournisseur', jolieValeur(r.fournisseur))
      + ligneF('N° de commande', numCommande(r) ? '<span class="vn-cmd">' + esc(numCommande(r)) + '</span>' : '—')
      + ligneF('Facture fournisseur', dateFR(r.date_facture_fournisseur))
      + ligneF('Stock payé', r.stock_paye == null ? '—' : (r.stock_paye ? 'Oui' : 'Non'))
      + ligneF('Financement', jolieValeur(r.type_financement))
      + ligneF('Organisme', notEmpty(r.organisme_financement) ? esc(r.organisme_financement) : null));
    return '<div class="vf-grid">' + stock + prix + appro + '</div>';
  }

  function puce(r) {
    var cl = r.disponible ? 'ok' : (r.en_commande ? 'cmd' : 'autre');
    return '<span class="vn-puce ' + cl + '">' + esc(libStatut(r.statut)) + '</span>'
      + (r.reserve ? '<span class="vn-puce cm">réservé</span>' : '');
  }

  async function ouvrirFiche(r) {
    S.fiche = r; S.ficheOnglet = 'vehicule';
    var cmd = numCommande(r);
    S.ficheBacs = cmd ? undefined : null;
    rendre();
    if (!cmd) return;
    var fb = null;
    try {
      var res = await sb().rpc('vn_bacs_fiche', { p_commande: cmd });
      fb = res.error ? null : (res.data || null);
    } catch (e) { fb = null; }
    if (S.fiche !== r) return;
    S.ficheBacs = fb;
    rendre();
  }
  function fermerFiche() { S.fiche = null; S.ficheBacs = null; rendre(); }

  // ───────────────────────────────────────────────────────────── evenements
  // ─────────────────────────────────────────────────── export Excel (v16)
  // Exporte les véhicules affichés : onglet + filtres + recherche en cours,
  // toutes pages confondues, dans l'ordre de tri. Même fonction que la liste
  // VO (export-xslx) ; repli en CSV si elle ne répond pas.
  var LOGO_XLS = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16"><rect x="2" y="2" width="20" height="20" rx="3" fill="#107C41"/><path fill="#fff" d="M7 8l2.5 4L7 16h1.8l1.7-2.8L12.2 16H14l-2.5-4L14 8h-1.8l-1.7 2.8L8.8 8z"/><path fill="#fff" d="M15 8h1.2v6.8H19V16h-4z"/></svg>';
  function colsExport() {
    var B = function (r, k) { var b = bacsDe(r); return b ? b[k] : null; };
    var cols = [
      ['Site', function (r) { return propre(r.site); }], ['Affaire', function (r) { return r.affaire; }], ['Réseau', function (r) { return r.reseau; }],
      ['Statut', function (r) { return r.en_commande ? 'Commande : ' + libStatut(r.statut) : libStatut(r.statut); }],
      ['Marque', function (r) { return marqueDe(r); }], ['Modèle', function (r) { return propre(r.modele); }], ['Famille', function (r) { return familleDe(r); }],
      ['Version DMS', function (r) { return propre(r.version); }],
      ['Finition BACS', function (r) { return B(r, 'finition'); }], ['Motorisation BACS', function (r) { return B(r, 'motorisation'); }],
      ['Énergie', function (r) { return libEnergie(r.energie); }], ['Boîte', function (r) { return propre(r.boite); }],
      ['Couleur', function (r) { return propre(r.couleur); }], ['Couleur intérieure', function (r) { return propre(r.couleur_interieur); }],
      ['Millésime', function (r) { return r.millesime; }], ['Type', function (r) { return r.type_stock; }],
      ['VIN', function (r) { return r.vin; }], ['Immatriculation', function (r) { return B(r, 'immatriculation') || r.immatriculation; }],
      ['N° commande', function (r) { return numCommande(r); }],
      ['Entrée en stock', function (r) { return notEmpty(r.date_entree_stock) ? dateFR(r.date_entree_stock) : ''; }],
      ['Jours de stock', function (r) { return num(r.jours_de_stock); }],
      ['Lieu de stockage', function (r) { return r.lieu_stockage; }],
      ['Tarif catalogue', function (r) { return num(r.tarif_catalogue); }], ['Options', function (r) { return num(r.montant_options); }],
      ['Prix de vente HT', function (r) { return num(r.prix_vente_ht); }], ['Prix de vente TTC', function (r) { return num(r.prix_vente_ttc); }]
    ];
    if (S.showPA) cols.push(['Prix d\'achat HT', function (r) { return num(r.prix_achat_ht); }], ['Marge HT', function (r) { return num(r.marge_ht); }]);
    return cols.concat([
      ['Réservé', function (r) { return r.reserve ? 'Oui' : 'Non'; }],
      ['AMC', function (r) { var d = amcDate(r), c = amcCode(r); return amcActif(r) ? [c, d ? dateFR(d) : null].filter(notEmpty).join(' · ') || 'Oui' : ''; }],
      ['Code AMC DBS', function (r) { return amcCodeDbs(r); }],
      ['Date AMC DBS', function (r) { return amcDateDbs(r) ? dateFR(amcDateDbs(r)) : ''; }],
      ['Code AMC BACS', function (r) { return amcCode(r); }],
      ['Date AMC BACS', function (r) { return amcDate(r) ? dateFR(amcDate(r)) : ''; }],
      ['Écart AMC DBS / BACS', function (r) { var e = ecartAmc(r); return e ? LIB_ECART_AMC[e] : ''; }],
      ['Statut du parc BACS', function (r) { return libParc(B(r, 'statut_parc')); }],
      ['CO2', function (r) { return num(r.co2); }], ['Puissance fiscale', function (r) { return num(r.puissance_fiscale); }]
    ]);
  }
  function stampVn() { var d = new Date(), p = function (n) { return ('0' + n).slice(-2); }; return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()); }
  function lignesExport() {
    var cols = colsExport(), l = triees(filtrees());
    return { cols: cols, l: l, rows: l.map(function (r) { var o = {}; cols.forEach(function (c) { var v = c[1](r); o[c[0]] = v == null ? '' : v; }); return o; }) };
  }
  function csvVn(x) {
    var aoa = [x.cols.map(function (c) { return c[0]; })].concat(x.l.map(function (r) { return x.cols.map(function (c) { var v = c[1](r); return v == null ? '' : v; }); }));
    var csv = aoa.map(function (row) { return row.map(function (v) { var t = String(v).replace(/"/g, '""'); return /[";\n]/.test(t) ? '"' + t + '"' : t; }).join(';'); }).join('\r\n');
    var blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
    var a = doc.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'stock_vn_' + stampVn() + '.csv'; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
  }
  async function exporterExcel(btn) {
    var x = lignesExport();
    if (!x.rows.length) return;
    var lib = btn.innerHTML; btn.disabled = true; btn.innerHTML = LOGO_XLS + '<span>Export…</span>';
    try {
      var sess = await sb().auth.getSession();
      var jwt = sess && sess.data && sess.data.session && sess.data.session.access_token;
      if (!jwt) throw new Error('session absente');
      var res = await fetch(ctx.tenant.supabase_url + '/functions/v1/export-xslx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + jwt, 'apikey': ctx.tenant.supabase_anon_key },
        body: JSON.stringify({ rows: x.rows, fileName: 'stock_vn_' + stampVn() + '.xlsx', sheetName: 'Stock VN', expiresIn: 300 })
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var out = await res.json(), url = out.url || out.signed_url;
      if (!url) throw new Error(out.error || 'pas de fichier');
      var a = doc.createElement('a'); a.href = url; a.download = 'stock_vn_' + stampVn() + '.xlsx'; a.target = '_blank'; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
    } catch (e) {
      console.error('[vn] export xlsx', e);
      csvVn(x);
    } finally { btn.disabled = false; btn.innerHTML = lib; }
  }

  function brancher() {
    var el = root(); if (!el) return;
    el.querySelectorAll('[data-ong]').forEach(function (b) {
      b.onclick = function () {
        S.onglet = b.dataset.ong; S.page = 1;
        // « Disponible » par défaut n'a de sens que sur le stock : levé sur
        // Commandes / Tous, remis au retour s'il n'a pas été changé à la main.
        if (S.statutAuto) S.f.statut = S.onglet === 'stock' ? 'DISPONIBLE' : null;
        if (S.parcAuto) S.f.parc = S.onglet === 'stock' ? 'Stock' : null;   // v19
        rendre();
      };
    });
    el.querySelectorAll('[data-f]').forEach(function (s) {
      s.onchange = function () { S.f[s.dataset.f] = s.value || null; if (s.dataset.f === 'statut') S.statutAuto = false; if (s.dataset.f === 'parc') S.parcAuto = false; if (s.dataset.f === 'marque') S.f.modele = null; S.page = 1; rendre(); };
    });
    el.querySelectorAll('[data-chip]').forEach(function (b) {
      b.onclick = function () { S.f[b.dataset.chip] = b.dataset.val || null; S.page = 1; rendre(); };
    });
    var t = el.querySelector('#vl-tri');
    if (t) t.onchange = function () { S.tri = t.value; S.sens = (t.value === 'modele' || t.value === 'site' || t.value === 'commande_fournisseur') ? 'asc' : 'desc'; S.page = 1; rendre(); };
    var dir = el.querySelector('#vl-dir');
    if (dir) dir.onclick = function () { S.sens = S.sens === 'asc' ? 'desc' : 'asc'; rendre(); };
    el.querySelectorAll('.vl-pp').forEach(function (s) {
      s.onchange = function () { S.perPage = num(s.value) || 20; lsSet(CLE_PP, String(S.perPage)); S.page = 1; rendre(); };
    });
    el.querySelectorAll('.vn-pg[data-pg]').forEach(function (b) {
      b.onclick = function () { var p = num(b.dataset.pg); if (p) { S.page = p; rendre(); var l = root().querySelector('.vl-list'); if (l && l.scrollIntoView) l.scrollIntoView({ block: 'start', behavior: 'smooth' }); } };
    });
    el.querySelectorAll('.vl-row[data-id]').forEach(function (row) {
      row.onclick = function (ev) {
        if (ev.target.closest && ev.target.closest('a')) return;
        var r = S.raw.find(function (x) { return String(x.identite_dms) === row.dataset.id; });
        if (r) ouvrirFiche(r);
      };
    });
    el.querySelectorAll('[data-ftab]').forEach(function (b) {
      b.onclick = function () { S.ficheOnglet = b.dataset.ftab; rendre(); };
    });
    var q = el.querySelector('#vn-q');
    if (q) {
      q.oninput = function () {
        clearTimeout(S.__t);
        // Le filtrage porte sur 12 000 lignes en memoire : on attend la fin
        // de la frappe plutot que de tout recalculer a chaque touche.
        S.__t = setTimeout(function () { S.recherche = q.value; S.page = 1; rendre();
          var n = root().querySelector('#vn-q'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
        }, 220);
      };
    }
    var bx = el.querySelector('#vn-xls');
    if (bx) bx.onclick = function () { exporterExcel(bx); };
    var raz = el.querySelector('#vn-raz');
    if (raz) raz.onclick = function () {
      S.f = { reseau: null, affaire: null, site: null, marque: null, modele: null,
              energie: null, statut: null, lieu: null, reserve: null, amc: null, amccode: null, ecartamc: null, type: null, parc: null };
      S.statutAuto = false; S.parcAuto = false;
      S.recherche = ''; S.page = 1; rendre();
    };
    var x = el.querySelector('#vn-close'); if (x) x.onclick = fermerFiche;
    var m = el.querySelector('#vn-modal');
    if (m) m.onclick = function (ev) { if (ev.target === m) fermerFiche(); };
  }
  if (!window.__vnEchap) {
    window.__vnEchap = true;
    doc.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && window.__vnFermer) window.__vnFermer(); });
  }
  window.__vnFermer = function () { if (S.fiche) fermerFiche(); };

  // ───────────────────────────────────────────────────────────── styles
  var CSS = ''
    + '#stockvn-root{font-family:"Nunito Sans",Inter,system-ui,sans-serif;color:#1F4A85}'
    + '.vn-wrap{max-width:1280px;margin:0 auto;padding:4px 0 40px}'
    + '.vn-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:18px}'
    + '.vn-head h1{font-size:23px;font-weight:800;margin:0 0 3px;letter-spacing:-.02em}'
    + '.vn-head p{margin:0;font-size:13.5px;color:#9bb3d1}'
    + '.vn-onglets{display:flex;gap:6px;flex-wrap:wrap}'
    + '.vn-ong{border:1px solid #e2eaf5;background:#fff;color:#54678a;border-radius:9px;padding:7px 14px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:7px}'
    + '.vn-ong span{background:#f2f6fc;color:#54678a;border-radius:20px;padding:1px 8px;font-size:11.5px;font-variant-numeric:tabular-nums}'
    + '.vn-ong.on{background:#1F4A85;border-color:#1F4A85;color:#fff}'
    + '.vn-ong.on span{background:rgba(255,255,255,.18);color:#fff}'
    + '.vn-reperes{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#e8eef7;border:1px solid #e8eef7;border-radius:11px;overflow:hidden;margin-bottom:16px}'
    + '.vn-rep{background:#fff;padding:13px 16px}'
    + '.vn-rep-l{font-size:11.5px;color:#8ba3c0;font-weight:600;margin-bottom:5px}'
    + '.vn-rep-v{font-size:22px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}'
    + '.vn-rep-n{font-size:11.5px;color:#a8bcd4;margin-top:3px}'
    + '.vn-filtres{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:4px;align-items:center}'
    + '.vn-rech{flex:1 1 260px;min-width:220px;border:1px solid #e2eaf5;border-radius:9px;padding:8px 12px;font:inherit;font-size:13.5px;background:#fff;color:#1F4A85}'
    + '.vn-sel{border:1px solid #e2eaf5;border-radius:9px;padding:8px 10px;font:inherit;font-size:13px;background:#fff;color:#1F4A85;max-width:180px}'
    + '.vn-sel.on{border-color:#2a5ea9;background:#eef4fc;font-weight:700}'
    + '.vn-spin.mini{width:10px;height:10px;border-width:2px;margin:0;vertical-align:middle}'
    + '.vn-xls{display:inline-flex;align-items:center;gap:6px;border:1px solid #acc5e4;background:#fff;color:#1F4A85;border-radius:8px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;padding:7px 12px}.vn-xls:hover{background:#eef4fc}.vn-xls:disabled{opacity:.6;cursor:wait}'
    + '.vn-raz{border:none;background:none;color:#2a5ea9;font:inherit;font-size:13px;font-weight:600;cursor:pointer;padding:8px 6px}'
    + '.vn-chips{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:10px 2px 2px}'
    + '.vn-chip-lab{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a98c5;margin-right:2px}'
    + '.vn-chip-sep{width:1px;height:20px;background:#d6e2f2;margin:0 6px}'
    + '.vn-chip{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #d6e2f2;background:#fff;color:#2a5ea9;font:inherit;font-size:12.5px;font-weight:700;padding:5px 12px;border-radius:20px;cursor:pointer}'
    + '.vn-chip i{font-style:normal;font-size:11px;color:#7a98c5;font-variant-numeric:tabular-nums}'
    + '.vn-chip.on{background:#1F4A85;border-color:#1F4A85;color:#fff}.vn-chip.on i{color:rgba(255,255,255,.75)}'
    + '.vn-chip.amc.on{background:#2a5ea9;border-color:#2a5ea9}'
    // barre de pages (comme la liste VO)
    + '.vl-pbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:14px 2px 0}'
    + '.vl-pinfo{display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:13px;font-weight:700;color:#7a98c5}'
    + '.vl-pinfo select{border:1.5px solid #e2eaf5;border-radius:8px;padding:3px 6px;font:inherit;color:#1F4A85;background:#fff}'
    + '.vn-pager{display:flex;gap:4px;align-items:center}'
    + '.vn-pg{min-width:32px;height:31px;border:1.5px solid #e2eaf5;background:#fff;color:#2a5ea9;border-radius:9px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;padding:0 8px}'
    + '.vn-pg.on{background:#1F4A85;border-color:#1F4A85;color:#fff}.vn-pg:disabled{opacity:.4;cursor:default}'
    + '.vn-pg-dots{color:#9bb3d1;padding:0 3px}'
    // liste
    + '.vl-list{margin-top:12px;background:#fff;border:1px solid #e8eef7;border-radius:16px;overflow:hidden;box-shadow:0 6px 20px rgba(31,74,133,.05)}'
    + '.vl-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px;background:#f7faff;border-bottom:1px solid #e8eef7;font-size:12.5px;font-weight:700;color:#7a98c5;flex-wrap:wrap}'
    + '.vl-hint{display:flex;align-items:center;gap:7px}'
    + '.vl-tri{display:flex;align-items:center;gap:7px}'
    + '.vl-tri select{border:1.5px solid #e2eaf5;border-radius:9px;padding:5px 8px;font:inherit;font-size:12.5px;color:#1F4A85;background:#fff}'
    + '.vl-dir{border:1.5px solid #e2eaf5;background:#fff;color:#2a5ea9;border-radius:9px;width:32px;height:31px;cursor:pointer;font-size:13px;font-weight:800}'
    + '.vl-row{display:grid;grid-template-columns:128px minmax(230px,1.7fr) minmax(150px,1fr) minmax(140px,.9fr) minmax(170px,1.1fr) auto;grid-template-areas:"img id st loc bacs act";gap:16px;align-items:start;padding:16px 18px;border-bottom:1px solid #f0f4fa;cursor:pointer;transition:background .12s}'
    + '.vl-row:last-child{border-bottom:none}.vl-row:hover{background:#f9fbfe}'
    + '.vl-img{grid-area:img}.vl-id{grid-area:id;min-width:0}.vl-st{grid-area:st;min-width:0}.vl-loc{grid-area:loc;min-width:0}.vl-bacs{grid-area:bacs;min-width:0}.vl-act{grid-area:act;display:flex;flex-direction:column;gap:6px;align-items:center}'
    + '.vl-t{display:flex;align-items:center;gap:7px;font-size:15px;font-weight:800;color:#1F4A85;line-height:1.25}'
    + '.vl-v{font-size:12.5px;font-weight:600;color:#54678a;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.vl-m{font-size:12px;color:#7a98c5;font-weight:600;margin-top:4px;line-height:1.45;overflow-wrap:anywhere;display:flex;align-items:center;flex-wrap:wrap;gap:4px}'
    + '.vl-m i{font-style:italic;color:#a8bcd4}'
    + '.vl-muet{color:#a8bcd4}'
    + '.vl-site{font-size:12px;font-weight:800;color:#2a5ea9;margin-top:5px;text-transform:uppercase;letter-spacing:.02em}'
    + '.vl-badge{display:inline-block;font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:7px;background:#fdecec;color:#c0392b;white-space:nowrap}'
    + '.vl-badge.ok{background:#e4f5ef;color:#1d7a63}.vl-badge.mid{background:#fff4dd;color:#9a6b00}.vl-badge.cmd{background:#eef2fb;color:#4a63a0}'
    + '.vl-prix{font-size:17px;font-weight:800;color:#1F4A85;margin-top:7px;font-variant-numeric:tabular-nums}'
    + '.vl-pa{font-size:12px;font-weight:700;color:#9a6b00;margin-top:3px}'
    + '.vl-lbl{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#9bb3d1;margin-bottom:4px}'
    + '.vl-lieu{font-size:13px;font-weight:800;color:#1F4A85;display:flex;align-items:center;gap:6px}'
    // vignette VN (pas de photo en VN : marque, modèle, teinte, énergie)
    + '.vn-vig{width:128px;height:86px;border-radius:11px;background:linear-gradient(135deg,#eef4fc,#dfe9f7);display:flex;flex-direction:column;justify-content:space-between;padding:9px 10px;box-sizing:border-box;overflow:hidden}'
    + '.vn-vig.cmd{background:linear-gradient(135deg,#f3f1fb,#e6e9f7)}'
    + '.vn-vig{position:relative}.vn-vig.photo{background:linear-gradient(180deg,#f7faff,#e8eff9);justify-content:flex-end}'
    + '.vn-vig.photo img{position:absolute;inset:4px 4px 16px;width:calc(100% - 8px);height:calc(100% - 20px);object-fit:contain}'
    + '.vn-vig.photo .vn-vig-m,.vn-vig.photo .vn-vig-f{display:none}'
    + '.vn-vig.photo .vn-vig-b{position:relative;font-size:10px}'
    + '.vl-badge.amc{background:#e6effb;color:#2a5ea9;margin-left:5px}'
    + '.vf-puces .vl-badge.amc{margin-left:0}'
    + '.vn-vig-m{font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#7a98c5}'
    + '.vn-vig-f{font-size:15px;font-weight:800;color:#1F4A85;line-height:1.1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.vn-vig-b{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:#54678a}'
    + '.vn-tt{display:inline-block;width:12px;height:12px;border-radius:50%;border:1.5px solid rgba(31,74,133,.18);flex:none;vertical-align:-2px;margin-right:4px}'
    + '.vn-vig-b .vn-tt{margin-right:0}'
    + '.vn-dot{width:9px;height:9px;border-radius:50%;flex:none}.vn-dot.green{background:#53bda7}.vn-dot.red{background:#e05a4f}'
    + '.vn-bdot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#53bda7;flex:none}.vn-bdot.warn{background:#fac055}'
    + '.vl-warn{color:#9a6b00}.vn-warn{font-size:11.5px;font-weight:800;color:#9a6b00;background:#fff4dd;border-radius:6px;padding:1px 7px;margin-left:4px}'
    + '.vn-cmd{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;font-weight:700;color:#1F4A85;background:#eef3fa;border-radius:6px;padding:1px 7px;margin-right:4px}'
    + '.vn-mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}'
    + '.vn-code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;color:#7a98c5;background:#f2f6fc;border-radius:5px;padding:1px 5px;margin-left:4px}'
    + '.vn-iact{width:32px;height:32px;border-radius:9px;border:1.5px solid #e2eaf5;background:#fff;color:#2a5ea9;display:flex;align-items:center;justify-content:center;cursor:pointer;font:inherit;font-size:13px;font-weight:800;text-decoration:none}'
    + '.vn-iact:hover{border-color:#2a5ea9}.vn-iact.b{color:#1d7a63}'
    + '.vn-puce{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11.5px;font-weight:700;white-space:nowrap;margin-right:5px}'
    + '.vn-puce.ok{background:#e4f5ef;color:#1d7a63}.vn-puce.cmd{background:#eef2fb;color:#4a63a0}'
    + '.vn-puce.autre{background:#f5f0e8;color:#8a6a3d}.vn-puce.cm{background:#fdeeea;color:#b05a3c}'
    + '.vn-vide{padding:50px;text-align:center;color:#9bb3d1;font-size:14px;font-weight:600;background:#fff;border:1px solid #e8eef7;border-radius:11px;margin-top:12px}'
    + '.vn-err{color:#b05a3c}'
    + '.vn-spin{display:inline-block;width:15px;height:15px;border:2px solid #d6e2f2;border-top-color:#2a5ea9;border-radius:50%;animation:vnspin .8s linear infinite;vertical-align:-3px;margin-right:9px}'
    + '@keyframes vnspin{to{transform:rotate(360deg)}}'
    // fiche
    + '.vn-modal{position:fixed;inset:0;background:rgba(22,45,80,.44);display:flex;align-items:center;justify-content:center;padding:24px;z-index:900}'
    + '.vn-card{background:#fff;border-radius:18px;padding:30px 34px 26px;max-width:980px;width:100%;max-height:90vh;overflow:auto;position:relative;box-shadow:0 20px 60px rgba(22,45,80,.28);box-sizing:border-box}'
    + '.vn-x{position:absolute;top:18px;right:20px;border:none;background:#f2f6fc;color:#54678a;width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;padding:0;line-height:1;text-align:center}'
    + '.vf-top{display:flex;gap:20px;align-items:center;padding-right:40px}'
    + '.vf-top .vn-vig{width:150px;height:100px;flex:none}'
    + '.vf-tt{min-width:0}'
    + '.vf-tt h2{margin:0;font-size:23px;font-weight:800;letter-spacing:-.01em}'
    + '.vn-card-sub{margin:3px 0 10px;color:#54678a;font-size:14px;font-weight:600}'
    + '.vf-puces{display:flex;align-items:center;flex-wrap:wrap;gap:6px}'
    + '.vf-bacs{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:800;color:#1d7a63;background:#e4f5ef;border-radius:20px;padding:4px 12px;text-decoration:none}'
    + '.vf-bacs:hover{background:#d3efe5}'
    + '.vf-chips{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:22px 0 18px}'
    + '.vf-chip{background:#f7faff;border:1px solid #e8eef7;border-radius:12px;padding:11px 14px;min-width:0}'
    + '.vf-chip-l{font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#9bb3d1;margin-bottom:4px}'
    + '.vf-chip-v{font-size:15px;font-weight:800;color:#1F4A85;overflow-wrap:anywhere}'
    + '.vf-chip-v i{font-style:italic;font-weight:600;color:#a8bcd4;font-size:13px}'
    + '.vf-tabs{display:flex;gap:4px;border-bottom:1.5px solid #eef3fa;margin-bottom:20px}'
    + '.vf-tab{border:none;background:none;font:inherit;font-size:14px;font-weight:700;color:#7a98c5;padding:9px 14px;cursor:pointer;border-bottom:2.5px solid transparent;margin-bottom:-1.5px}'
    + '.vf-tab.on{color:#1F4A85;border-bottom-color:#1F4A85}'
    + '.vf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px 30px}'
    + '.vf-sec h3{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#8ba3c0;margin:0 0 8px;font-weight:800}'
    + '.vn-fl{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:7px 0;border-bottom:1px solid #f4f7fc;font-size:13.5px}'
    + '.vn-fl:last-child{border-bottom:none}'
    + '.vn-fl span{color:#8ba3c0;flex:none}.vn-fl b{color:#2e4260;font-weight:700;text-align:right;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}'
    + '.vn-fl b i{font-style:italic;color:#a8bcd4;font-weight:400}.vn-fl b .neg{color:#b05a3c}'
    + '.vf-big{font-size:16px;font-weight:800;color:#1F4A85}'
    + '.vf-note{background:#f7faff;border:1px dashed #d6e2f2;border-radius:12px;padding:12px 16px;font-size:13px;font-weight:600;color:#54678a;margin-bottom:18px}'
    + '.vf-wait{padding:40px;text-align:center;color:#7a98c5;font-weight:700;font-size:13.5px}'
    + '.vf-equip{margin-top:22px;padding-top:16px;border-top:1px solid #eef3fa}'
    + '.vf-equip h3{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#8ba3c0;margin:0 0 6px;font-weight:800}'
    + '.vf-equip p{margin:0;font-size:12.5px;color:#54678a;line-height:1.55}'
    + '.vf-lu{margin-top:18px;font-size:11.5px;color:#a8bcd4;font-weight:600;text-align:right}'
    // responsive : comme la liste VO, 4 zones sous 1 180 px, une seule sous 640 px
    + '@media(max-width:1180px){.vl-row{grid-template-columns:128px minmax(0,1.6fr) minmax(0,1fr) auto;grid-template-areas:"img id st act" "img loc bacs act"}}'
    + '@media(max-width:820px){.vn-reperes{grid-template-columns:repeat(2,1fr)}.vn-sel{flex:1 1 140px;max-width:none}.vf-chips{grid-template-columns:repeat(2,1fr)}}'
    + '@media(max-width:640px){.vl-row{grid-template-columns:1fr auto;grid-template-areas:"img act" "id id" "st st" "loc loc" "bacs bacs";gap:10px;padding:14px}'
      + '.vn-vig{width:100%;max-width:220px}.vn-card{padding:22px 18px;border-radius:14px}.vn-modal{padding:10px}'
      + '.vf-top{flex-direction:column;align-items:flex-start;padding-right:30px}.vf-top .vn-vig{width:100%;max-width:220px}'
      + '.vl-pbar{justify-content:center}}';

  // ───────────────────────────────────────────────────────────── boot
  function suivreSite() {
    var api = siteApi();
    if (!api) {
      // v15 : barre du haut pas encore prête -> on réessaie (10 s au plus)
      S.__essaisAbo = (S.__essaisAbo || 0) + 1;
      if (S.__essaisAbo <= 20) setTimeout(suivreSite, 500);
      return;
    }
    // Abonnements posés une fois, mais module remonté à chaque navigation : ils
    // appellent la fonction du montage COURANT (window.__vnSurSite). Avant v3, un
    // changement de site après navigation alimentait l'instance morte et la liste
    // restait sur l'ancien site (recette Team Colin 08/10/2026, même défaut que
    // vo-liste).
    window.__vnSurSite = function () { S.__perimetrePose = false; S.__essaisSite = 0; poserPerimetreParDefaut(); rendre(); };
    var relai = function () { if (window.__vnSurSite) window.__vnSurSite(); };
    if (api.onChange && !window.__vnSiteSub) {
      window.__vnSiteSub = api.onChange(relai);
    }
    if (!window.__vnSiteEvt) {
      try { doc.addEventListener('oropra-site-changed', relai); } catch (e) { }
      window.__vnSiteEvt = true;
    }
  }

  suivreSite();
  charger();
  }
});
