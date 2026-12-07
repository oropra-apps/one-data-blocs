// ============================================================================
//  OBJECTIFS — module One Data (OD.define)  v1 (checklist)
//  v7 (23/09/2026) PROFIL TEAM COLIN : sur le tenant onedata-teamcolin
//  (ref ieztupavcdnubmpbjvuq), les indicateurs saisis sont ceux du reporting
//  « COMMANDE 2026 » — Cde, FI, Pro, PHEV/EV, VU, Kinto, Arval — lus dans
//  v_objectifs_tc et le réalisé dans v_performances_tc. Cde et FI restent
//  stockés dans OBJECTIF ; les cinq autres dans la table objectif_kpi
//  (upsert PostgREST au moment de l'enregistrement).
//  Tous les autres tenants gardent strictement le comportement précédent.
//  Forçage manuel pour tester ailleurs : window.__OD_PERF_PROFILE__ = 'teamcolin'
//  v8 (24/09/2026) : nom du site / du réseau / du vendeur lus directement dans
//  v_objectifs(_tc) — la requête de hiérarchie sur la vue de performances est
//  supprimée (elle coûtait un balayage complet de plus et laissait « Site 11 »
//  quand elle échouait). Grille des taux corrigée (les libellés se chevauchaient)
//  et tableau resserré.
//  v9 (25/09/2026) : les vendeurs grands comptes (table vendeur_segment,
//  colonne `segment` de v_objectifs_tc) sont écartés de la saisie — pas
//  d'objectifs pour les grands comptes. Ils restent suivis dans Performances
//  via le sélecteur d'activité.
//  v10 (28/09/2026) : la grille de saisie est préparée avant lecture (RPC
//  objectifs_tc_preparer). Un vendeur VN reçoit une ligne VN, un vendeur VO
//  une ligne VO, un vendeur polyvalent les deux — USER."VN_VO" décide. Les
//  lignes restées à zéro ne s'affichent plus dans Performances.
//  v11 (28/09/2026) : « Commandes » désigne désormais les commandes
//  PARTICULIERS, et « Pro » les comptes entreprise — Performances additionne
//  les deux pour sa colonne Cde. L'objectif de financement quitte la saisie :
//  il vaut la moitié des commandes réalisées hors loueurs (Kinto, Arval) et se
//  calcule dans v_performances_tc.
//  v12 (29/10/2026) : LEXUS SANS VU NI ARVAL. Les concessions Lexus ne vendent
//  pas d'utilitaires et ne travaillent pas avec Arval : ces deux objectifs ne
//  se saisissent plus pour une ligne Lexus (cellule « — », rien n'est écrit
//  dans objectif_kpi) et ne sont jamais répartis sur elle. Quand tout le
//  périmètre affiché est Lexus, les colonnes VU et Arval disparaissent du
//  tableau, des fiches, de l'atelier et de la vue vendeur.
//  v11 (16/11/2026, Team Colin) :
//   - OBJECTIF DE COMMANDES TOTAL en tête : l'atelier affiche « Commandes
//     particuliers » + « Commandes pro » = « Objectif commandes total » (saisie
//     directe des deux, plus de taux pour le pro). Les taux PHEV / VU / Kinto /
//     Arval se calculent sur ce total, M-1 compris. Le tableau gagne une
//     première colonne « Cde total » (lecture seule, particuliers + pro) à
//     chaque niveau : réseau, affaire, site, VN / VO, vendeur.
//   - TABULATION dans le tableau : Tab passe à la cellule suivante,
//     Maj+Tab à la précédente (Entrée valide, Échap annule, comme avant).
//  objectifs-v12 (24/11/2026, Team Colin) — OBJECTIFS CALCULÉS PAR TAUX :
//   - trois objectifs du fichier OBJECTIFS du groupe rejoignent la saisie :
//     Financement (taux sur les commandes HORS loueurs, même base que la
//     colonne FI de Performances), Roole (ex-gravage, taux sur les commandes
//     totales) et Accessoires (montant HT par commande).
//   - ils ne se saisissent pas cellule par cellule : chaque vendeur reçoit
//     taux × ses propres commandes, recalculé dès qu'un taux change dans
//     l'atelier ou qu'une commande change dans le tableau. Stockés dans
//     objectif_kpi (fi, roole, accessoires) ; v_performances_tc prend
//     l'objectif FI saisi et retombe sur la moitié des commandes hors loueurs
//     quand il n'existe pas.
//   - taux pré-remplis d'après les objectifs déjà enregistrés, sinon M-1.
//   - tableau resserré (colonnes de 58 px) et coiffé de trois groupes :
//     Commandes · Mix · Calculés par taux.
//  objectifs-v15 (07/12/2026, Team Colin) — OBJECTIFS VN / OBJECTIFS VO :
//   - deux onglets à la place du sélecteur VN + VO. Chaque onglet a ses
//     colonnes : PHEV, VU, Kinto, Arval en VN ; en VO, les objectifs de
//     pénétration (TFS, Easy, Roole, Roole dossier complet) se calculent sur
//     l'objectif de commandes du vendeur avec les cibles de l'année. L'onglet
//     s'ouvre sur l'univers du profil (VO pour un profil VO).
//   - onglet VO › « Facturation par site » : objectif de véhicules VO
//     facturés, site × mois (saisonnalité). Saisie mois par mois ou total
//     annuel réparti selon le profil de l'année précédente, reprise N-1.
//   - onglet VO › « Cibles » : taux de pénétration de l'année, pour le groupe
//     et, au besoin, par site. Directeurs de groupe et administrateurs.
//     SQL : obj_vo_lire, obj_vo_facturation_enregistrer, obj_vo_cible_enregistrer.
//  objectifs-v14 (25/11/2026, Team Colin) — RETOUR DE LA DIRECTION :
//   - Financement et Roole retirés de la page (le FI de Performances retombe
//     sur la moitié des commandes hors loueurs ; Roole n'a plus d'objectif).
//   - Accessoires : saisis par vendeur en euros HT (colonne « Access. € »),
//     plus de taux par commande dans l'atelier.
//  Rendu dans __anchor ; SUPABASE_URL/KEY -> ctx.tenant ; getUserJwt() ->
//  session du client runtime ; doc -> __anchor.ownerDocument. User = oropraUser.
//  Périmètre 100% v_mon_perimetre (VAR_SITES retirée). 0 vestige.
// ============================================================================
OD.define('objectifs', {
  async mount(__anchor, ctx) {
    const doc = __anchor.ownerDocument || document;
    __anchor.id = 'obj-root';
    const SUPABASE_URL = ctx.tenant.supabase_url;
    const SUPABASE_KEY = ctx.tenant.supabase_anon_key;
    let __odJwt = null;
    try { __odJwt = (await ctx.supabase.auth.getSession()).data?.session?.access_token || null; } catch (e) {}
(function () {
  var d = doc;
  if (!d.getElementById('obj-responsive-css')) {
    var st = d.createElement('style');
    st.id = 'obj-responsive-css';
    st.textContent =
      '#obj-root{max-width:100vw;overflow-x:hidden;box-sizing:border-box}' +
      '#obj-root .obj-tree{display:block;overflow-x:auto}' +
      '@media(max-width:767px){#obj-root{padding:0 10px}}';
    (d.head || d.documentElement).appendChild(st);
  }
})();
// ============================================================================
// OBJECTIFS v6 — atelier de définition du mois (brouillon -> Enregistrer)
//   Chef : arbre périmètre + cap d'équipe (commandes + taux M-1 -> cibles) +
//          4 modes de répartition (tous indicateurs) + ajustement + commit unique.
//   Vendeur (rôle 4) : tableau de marche (réalisé vs prorata). Rôle 5 : lecture.
//   Réalisé/hiérarchie : v_performances_v2. Édition : OBJECTIF (PATCH au commit).
//   Racine : <div id="obj-root"></div>
// ============================================================================

// SUPABASE_URL défini dans le header (ctx.tenant.supabase_url)
// SUPABASE_KEY défini dans le header (ctx.tenant.supabase_anon_key)
function getUserJwt() { return __odJwt; }   // JWT de session (client runtime)

let perimSites = [];
// Périmètre dérivé de v_mon_perimetre (ne dépend plus de VAR_SITES, non fiable depuis la migration).
async function loadPerimeter() {
  try {
    const uid = (((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser || {}).ID_User;
    if (uid == null) return;
    const jwt = getUserJwt();
    const res = await fetch(SUPABASE_URL + '/rest/v1/v_mon_perimetre?viewer_id_user=eq.' + uid + '&select=id_site',
      { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY) } });
    if (!res.ok) { console.error('[obj] v_mon_perimetre', res.status); return; }
    const rows = await res.json();
    if (Array.isArray(rows)) perimSites = [...new Set(rows.map(function (r) { return Number(r.id_site) }).filter(function (n) { return !isNaN(n) }))];
  } catch (e) { console.error('[obj] perimeter', e); }
}
function getSitesIds() {
  return perimSites;   // périmètre depuis v_mon_perimetre (VAR_SITES retirée)
}

// --- PROFIL TENANT ------------------------------------------------------------
// Team Colin est reconnu par la ref de son projet Supabase. Aucun autre tenant
// n'est concerné : tout ce qui suit retombe sur les constantes historiques.
const TC_REF = 'ieztupavcdnubmpbjvuq'
const IS_TC = (function () {
  try {
    if (window.__OD_PERF_PROFILE__ === 'teamcolin') return true
    const t = ctx.tenant || {}
    if (String(t.supabase_url || '').indexOf(TC_REF) !== -1) return true
    const slug = String(t.slug || t.code || t.tenant_slug || t.name || '').toLowerCase().replace(/[^a-z]/g, '')
    return slug === 'teamcolin'
  } catch (e) { return false }
})()

const PERF_VIEW = IS_TC ? 'v_performances_tc' : 'v_performances_v2'
const OBJ_VIEW = IS_TC ? 'v_objectifs_tc' : 'v_objectifs'
// Colonnes portées par la table OBJECTIF (PATCH direct) et, pour Team Colin,
// colonnes portées par objectif_kpi (upsert séparé).
// Team Colin : « commandes » porte l'objectif des PARTICULIERS, « pro » celui
// des comptes entreprise, et Performances additionne les deux. Le financement
// a quitté la saisie : son objectif vaut la moitié des commandes réalisées
// hors loueurs et se calcule dans v_performances_tc.
const OBJ_TABLE_FIELDS = IS_TC ? ['commandes'] : ['commandes', 'gravage', 'financements', 'contrat_service', 'waxoyl', 'contacts_jour']
const KPI_TABLE_FIELDS = IS_TC ? ['pro', 'phev_ev', 'vu', 'kinto', 'arval', 'accessoires'] : []
const REAL_FIELDS = IS_TC
  ? { commandes: 'part_realises', pro: 'pro_realises', phev_ev: 'phev_ev_realises', vu: 'vu_realises', kinto: 'kinto_realises', arval: 'arval_realises',
      fi: 'financements_hors_loueur', roole: 'gravages_realises', accessoires: 'accessoires_ht', cmd_hl: 'commandes_hors_loueur' }
  : { commandes: 'commandes_realisees', financements: 'financements_realises', contrat_service: 'contrats_service_realises', waxoyl: 'waxoyls_realises', gravage: 'gravages_realises' }
const FIELDS = OBJ_TABLE_FIELDS.concat(KPI_TABLE_FIELDS)
let SECONDARY = IS_TC
  ? [{ k: 'phev_ev', label: 'PHEV / EV' }, { k: 'vu', label: 'VU' }, { k: 'kinto', label: 'Kinto' }, { k: 'arval', label: 'Arval' }]
  : [{ k: 'financements', label: 'Financement' }, { k: 'contrat_service', label: 'CS' }, { k: 'waxoyl', label: 'Waxoyl' }, { k: 'gravage', label: 'Gravage' }]

// --- Objectifs CALCULÉS par taux (Team Colin, 24/11/2026) ---
// Valeur d'un vendeur = taux × SES commandes. base 'hl' : commandes hors
// loueurs (total − Kinto − Arval), comme le FI de Performances. base 'tot' :
// commandes totales. unite '€' : le taux est un montant par commande.
// v14 (25/11/2026) : plus aucun objectif calculé. Financement et Roole sont
// retirés (direction commerciale : le FI se suit sur les fichiers Toyota TFS,
// Roole sur les livraisons) et l'objectif accessoires se saisit vendeur par
// vendeur, en euros HT, comme dans le fichier OBJECTIFS des chefs des ventes.
// La mécanique reste en place, inerte, si un objectif calculé revient.
const DERIVES = []
const DERIVE_KEYS = DERIVES.map(function (d) { return d.k })
function estDerive(k) { return DERIVE_KEYS.indexOf(k) >= 0 }
function deriveDef(k) { return DERIVES.find(function (d) { return d.k === k }) }
function baseTot(r) { return num(r.commandes) + num(r.pro) }
function baseHL(r) { return Math.max(0, baseTot(r) - num(r.kinto) - num(r.arval)) }
function baseOf(r, d) { return d.base === 'hl' ? baseHL(r) : baseTot(r) }
function deriveVal(r, k) { const d = deriveDef(k), t = num(state.cap && state.cap.taux ? state.cap.taux[k] : 0); return d.unite === '€' ? Math.round(baseOf(r, d) * t) : Math.round(baseOf(r, d) * t / 100) }
// Recalcule les objectifs dérivés d'une ou plusieurs lignes avec les taux de l'atelier.
function appliquerDerives(rows) {
  if (!DERIVES.length || !rows || !rows.length) return
  ensureCapDefaults()
  rows.forEach(function (r) { DERIVES.forEach(function (d) { r[d.k] = deriveVal(r, d.k) }) })
}
function fmtEur(v) { return Math.round(num(v)).toLocaleString('fr-FR') + ' €' }
function fmtK(k, v) { return k === 'accessoires' ? fmtEur(v) : String(Math.round(num(v))) }
const BASES_DERIVES = DERIVES.length ? ['commandes', 'pro', 'kinto', 'arval'] : []
// Tabulation : la ligne n'est pas redessinée, on met à jour ses cellules calculées sur place.
function majDerivesLigne(td, r) { try { const tr = td.closest('tr'); if (!tr) return; tr.querySelectorAll('td[data-derive]').forEach(function (c) { c.textContent = fmtK(c.getAttribute('data-derive'), r[c.getAttribute('data-derive')]) }) } catch (e) { } }

// --- Lexus : ni VU ni Arval (29/10/2026) ---
const KPI_TOYOTA_SEUL = IS_TC ? ['vu', 'arval'] : []
function estLexus(r) { return String((r && (r._reseau || r.reseau)) || '').trim().toUpperCase() === 'LEXUS' }
function kpiApplicable(r, k) { return KPI_TOYOTA_SEUL.indexOf(k) < 0 || !estLexus(r) }
function lexusSeul(rows) { return KPI_TOYOTA_SEUL.length > 0 && Array.isArray(rows) && rows.length > 0 && rows.every(estLexus) }
function colonnesPour(list, rows) { return lexusSeul(rows) ? list.filter(function (c) { return KPI_TOYOTA_SEUL.indexOf(c.k) < 0 }) : list }

const userConnected = ((wwLib.getFrontWindow && wwLib.getFrontWindow()) || window).oropraUser
const role = Number(userConnected?.ID_Role)
// Rôles qui voient au-delà de leurs propres dossiers. Miroir de la fonction
// SQL public.role_est_manager() (04/10/2026) : 4 (vendeur) et 10 (opérateur
// plateau, VROOM chez Team Colin) n'y sont pas. Tout rôle non listé est
// traité comme un vendeur : fermé par défaut, jamais manager par accident.
const ROLES_MANAGER = [1, 2, 3, 5, 6, 7, 8, 9]
const canEdit = ROLES_MANAGER.includes(role) && role !== 5
const isVendeur = Number.isFinite(role) && !ROLES_MANAGER.includes(role)
const myId = userConnected?.ID_User

// doc défini dans le header (__anchor.ownerDocument)
const root = __anchor
if (!root) return

const now = new Date()
const state = window.__objState || {
  annee: now.getFullYear(), mois: now.getMonth() + 1, vnvo: 'VNVO',
  methode: 'manuel', cap: null, presence: {},
  sel: { level: 'all', reseau: null, affaire: null, id_site: null, label: 'Tout le périmètre' },
  expanded: {}, _saveMsg: null
}
if (!state.sel) state.sel = { level: 'all', reseau: null, affaire: null, id_site: null, label: 'Tout le périmètre' }
if (!state.expanded) state.expanded = {}
if (!state.presence) state.presence = {}
if (state.atelierOpen === undefined) state.atelierOpen = (role === 3)
window.__objState = state

let data = [], realCur = {}, realM1 = {}, realOk = true, siteMeta = {}, userMeta = {}, originalSnap = {}, loading = false
const MOIS_NOMS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
let GKEYS = IS_TC
  ? [{ k: 'cde_total', label: 'Total', calc: true, grp: 'Commandes' }, { k: 'commandes', label: 'Part.', grp: 'Commandes' }, { k: 'pro', label: 'Pro', grp: 'Commandes' },
     { k: 'phev_ev', label: 'PHEV/EV', grp: 'Mix' }, { k: 'vu', label: 'VU', grp: 'Mix' }, { k: 'kinto', label: 'Kinto', grp: 'Mix' }, { k: 'arval', label: 'Arval', grp: 'Mix' },
     { k: 'accessoires', label: 'Access. €', grp: 'Accessoires HT' }]
  : [{ k: 'commandes', label: 'Commandes' }, { k: 'gravage', label: 'Gravages' }, { k: 'financements', label: 'Financements' }, { k: 'contrat_service', label: 'CS' }, { k: 'waxoyl', label: 'Waxoyl' }, { k: 'contacts_jour', label: 'Contacts/j' }]
let KPIS_SUIVI = IS_TC
  ? [{ k: 'cde_total', label: 'Commandes total', calc: true }, { k: 'commandes', label: 'Commandes particuliers' }, { k: 'pro', label: 'Commandes pro' }, { k: 'phev_ev', label: 'PHEV / EV' }, { k: 'vu', label: 'VU' }, { k: 'kinto', label: 'Kinto' }, { k: 'arval', label: 'Arval' },
     { k: 'accessoires', label: 'Accessoires HT', euro: true }]
  : [{ k: 'commandes', label: 'Commandes' }, { k: 'financements', label: 'Financements' }, { k: 'contrat_service', label: 'Contrat de service' }, { k: 'waxoyl', label: 'Waxoyl' }, { k: 'gravage', label: 'Gravage' }]

// --- nombres / dates ---
// Valeur d'un indicateur sur une ligne : « cde_total » = particuliers + pro.
function valK(r, k) {
  if (k === 'cde_total') return num(r.commandes) + num(r.pro)
  if (k.indexOf('vo_') === 0) return Math.round((num(r.commandes) + num(r.pro)) * tauxVo(r.id_site, k.slice(3)) / 100)
  return num(r[k])
}
function num(v) { if (v == null) return 0; if (typeof v === 'number') return isNaN(v) ? 0 : v; const n = parseFloat(String(v).replace(',', '.').trim()); return isNaN(n) ? 0 : n }
function ymOf(a, m) { return a + '-' + String(m).padStart(2, '0') }
function prevYM(a, m) { let y = a, mo = m - 1; if (mo === 0) { mo = 12; y-- } return { annee: y, mois: mo, ym: ymOf(y, mo) } }
function byFr(a, b) { return String(a).localeCompare(String(b), 'fr') }
function joursOuvres(from, to) { let n = 0; const d = new Date(from.getFullYear(), from.getMonth(), from.getDate()); const e = new Date(to.getFullYear(), to.getMonth(), to.getDate()); while (d <= e) { if (d.getDay() !== 0) n++; d.setDate(d.getDate() + 1) } return n }
function joursOuvresMois(a, m) { return joursOuvres(new Date(a, m - 1, 1), new Date(a, m, 0)) }
function prorataFor(a, m) { const deb = new Date(a, m - 1, 1), fin = new Date(a, m, 0); let cap = fin; const t = new Date(); if (t < cap) cap = t; if (cap < deb) return 0.01; const tot = joursOuvres(deb, fin), ec = joursOuvres(deb, cap); return tot > 0 ? Math.min(1, ec / tot) : 1 }
function joursOuvresRestants(a, m) { const deb = new Date(a, m - 1, 1), fin = new Date(a, m, 0); let s = new Date(); if (s < deb) s = deb; if (s > fin) return 0; return joursOuvres(s, fin) }

// --- fetch ---
// Team Colin : la grille de saisie doit exister avant d'être lue. Un vendeur
// VN reçoit une seule ligne VN, un vendeur VO une seule ligne VO, un vendeur
// polyvalent (VNVO) les deux — c'est USER."VN_VO" qui décide. La fonction ne
// crée que les lignes manquantes, à zéro, et reste bornée au périmètre
// d'écriture de l'appelant : un vendeur n'en déclenche aucune.
async function preparerGrilleTC() {
  if (!IS_TC || isVendeur) return
  try {
    const jwt = getUserJwt()
    const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/objectifs_tc_preparer', {
      method: 'POST',
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY), 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_annee: state.annee, p_mois: state.mois })
    })
    if (!res.ok) { console.warn('[objectifs] préparation de la grille HTTP ' + res.status); return }
    const n = await res.json()
    if (n) console.info('[objectifs] ' + n + ' ligne(s) de saisie créée(s)')
  } catch (e) { console.warn('[objectifs] préparation de la grille', e) }
}

async function fetchObjectifs() {
  await preparerGrilleTC()
  const sites = getSitesIds()
  let url = SUPABASE_URL + '/rest/v1/' + OBJ_VIEW + '?annee=eq.' + state.annee + '&mois=eq.' + state.mois
  if (sites.length) url += '&id_site=in.(' + sites.join(',') + ')'
  const jwt = getUserJwt()
  const res = await fetch(url, { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY) } })
  let rows = await res.json(); if (!Array.isArray(rows)) rows = []
  if (isVendeur && myId != null) rows = rows.filter(function (r) { return r.id_user == myId })
  return rows
}
async function fetchRealise(ym) {
  const out = {}
  try {
    const sites = getSitesIds()
    let url = SUPABASE_URL + '/rest/v1/' + PERF_VIEW + '?periode_ym=eq.' + ym
    if (sites.length) url += '&id_site=in.(' + sites.join(',') + ')'
    url += '&select=id_user,vn_vo,' + Object.values(REAL_FIELDS).join(',')
    const jwt = getUserJwt()
    const res = await fetch(url, { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY) } })
    let rows; try { rows = await res.json() } catch (e) { rows = null }
    if (!res.ok || !Array.isArray(rows)) { console.warn('[objectifs] réalisé ' + ym + ' indisponible', rows); return { ok: false, map: out } }
    for (const r of rows) { const t = (r.vn_vo == null ? '' : String(r.vn_vo).trim().toUpperCase()); const k = String(r.id_user) + '|' + t; if (!out[k]) { out[k] = {}; for (const c of Object.values(REAL_FIELDS)) out[k][c] = 0 } for (const c of Object.values(REAL_FIELDS)) out[k][c] += num(r[c]) }
    return { ok: true, map: out }
  } catch (e) { console.error('Erreur réalisé:', e); return { ok: false, map: out } }
}
async function fetchHierarchy(ym) {
  const sites = {}, users = {}
  try {
    const s = getSitesIds()
    let url = SUPABASE_URL + '/rest/v1/' + PERF_VIEW + '?periode_ym=eq.' + ym
    if (s.length) url += '&id_site=in.(' + s.join(',') + ')'
    url += '&select=id_user,id_site,"RESEAU","AFFAIRE","SITE",nom_complet_affichage,"FONCTION"'
    const jwt = getUserJwt()
    const res = await fetch(url, { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY) } })
    if (!res.ok) { console.warn('[objectifs] hiérarchie HTTP ' + res.status); return { sites, users } }
    const rows = await res.json()
    if (Array.isArray(rows)) for (const r of rows) { if (r.id_site != null && !sites[r.id_site]) sites[r.id_site] = { reseau: r.RESEAU || 'Sans réseau', affaire: r.AFFAIRE || 'Sans affaire', site: r.SITE || ('Site ' + r.id_site) }; if (r.id_user != null && !users[r.id_user]) users[r.id_user] = { nom: r.nom_complet_affichage || null, fonction: r.FONCTION || '' } }
    return { sites, users }
  } catch (e) { console.error('Erreur hiérarchie:', e); return { sites, users } }
}

function realiseFor(mapRef, idUser, col) { const types = state.vnvo === 'VNVO' ? ['VN', 'VO'] : [state.vnvo]; let s = 0; for (const t of types) { const e = mapRef[String(idUser) + '|' + t]; if (e) s += num(e[col]) } return s }
function realiseCommandesM1(id) { return realiseFor(realM1, id, REAL_FIELDS.commandes) }
function getUserName(r) { return r.vendeur_nom || (userMeta[r.id_user] && userMeta[r.id_user].nom) || ('Vendeur ' + r.id_user) }
// La vue d'objectifs porte déjà site_nom / reseau / affaire / vendeur_nom :
// on s'en sert d'abord, la hiérarchie n'est qu'un repli.
function enrichRows() { for (const r of data) { const sm = siteMeta[r.id_site]; r._reseau = r.reseau || (sm && sm.reseau) || 'Sans réseau'; r._affaire = r.affaire || (sm && sm.affaire) || 'Sans affaire'; r._site = r.site_nom || (sm && sm.site) || ('Site ' + r.id_site); r._vendeur = getUserName(r) } }

function paceStyle(re, ob, pr) { const r = num(re), o = num(ob); if (o <= 0) return { bg: '#f0f2f5', col: '#8a96a8', bar: '#dde2ea', txt: 'pas d\u2019objectif' }; const at = r / o; if (at >= pr) return { bg: '#e1f5ee', col: '#085041', bar: '#1d9e75', txt: 'dans les temps' }; if (at >= pr - 0.15) return { bg: '#faeeda', col: '#633806', bar: '#ef9f27', txt: 'léger retard' }; return { bg: '#fcebeb', col: '#791f1f', bar: '#e24b4a', txt: 'en retard' } }

// --- filtres / périmètre ---
function visibleRows() { const types = state.vnvo === 'VNVO' ? ['VN', 'VO'] : [state.vnvo]; return data.filter(function (r) { return types.indexOf(String(r.vn_vo).toUpperCase()) !== -1 }) }
function scopeRows() { const rows = visibleRows(), s = state.sel; if (!s || s.level === 'all') return rows; if (s.level === 'reseau') return rows.filter(function (r) { return r._reseau === s.reseau }); if (s.level === 'affaire') return rows.filter(function (r) { return r._reseau === s.reseau && r._affaire === s.affaire }); if (s.level === 'site') return rows.filter(function (r) { return String(r.id_site) === String(s.id_site) }); if (s.level === 'sitetype') return rows.filter(function (r) { return String(r.id_site) === String(s.id_site) && String(r.vn_vo).toUpperCase() === s.type }); return rows }

// --- brouillon ---
function rowKey(r) { return r.id_objectif != null ? ('o' + r.id_objectif) : (r.id_user + '|' + r.id_site + '|' + String(r.vn_vo).toUpperCase() + '|' + (r.marque || '')) }
function snapshot() { originalSnap = {}; data.forEach(function (r) { const o = {}; FIELDS.forEach(function (f) { o[f] = num(r[f]) }); originalSnap[rowKey(r)] = o }) }
function rowDirty(r) { const o = originalSnap[rowKey(r)]; if (!o) return true; for (const f of FIELDS) if (num(r[f]) !== o[f]) return true; return false }
function dirtyRows() { return data.filter(rowDirty) }
function isDirty() { return data.some(rowDirty) }
function resetDraft() { state._autoDerive = false; data.forEach(function (r) { const o = originalSnap[rowKey(r)]; if (o) FIELDS.forEach(function (f) { r[f] = o[f] }) }); state.methode = 'manuel'; state.cap = null; state._saveMsg = null; renderObj() }
async function saveDraft(btn) {
  const rows = dirtyRows(); if (!rows.length) return
  const old = btn.textContent; btn.disabled = true; btn.textContent = 'Enregistrement…'
  const withId = rows.filter(function (r) { return r.id_objectif != null }), without = rows.filter(function (r) { return r.id_objectif == null })
  let okN = 0, errN = 0, refusN = 0
  await Promise.all(withId.map(async function (r) {
    const body = {}; OBJ_TABLE_FIELDS.forEach(function (f) { body[f] = parseInt(r[f]) || 0 })
    try {
      const jwt = getUserJwt()
      // Les KPI propres à Team Colin vivent dans objectif_kpi : upsert d'abord,
      // pour que l'échec éventuel soit compté comme une erreur de la ligne.
      let kpiOk = true
      if (KPI_TABLE_FIELDS.length) kpiOk = await saveKpiRow(r, jwt)
      const res = await fetch(SUPABASE_URL + '/rest/v1/OBJECTIF?id_objectif=eq.' + r.id_objectif, { method: 'PATCH', headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY), 'Content-Type': 'application/json', 'Prefer': 'return=representation' }, body: JSON.stringify(body) })
      // return=representation renvoie les lignes RÉELLEMENT modifiées.
      // Une policy RLS qui ne matche pas filtre sans lever d'erreur : res.ok
      // serait vrai avec zéro ligne touchée. C'est ce qui a masqué le bug du
      // jeton pendant quatre mois — on compte donc les lignes, pas le statut.
      let modif = []
      if (res.ok) { try { modif = await res.json() } catch (e) { modif = [] } }
      if (res.ok && Array.isArray(modif) && modif.length && kpiOk) {
        okN++; const o = {}; FIELDS.forEach(function (f) { o[f] = num(r[f]) }); originalSnap[rowKey(r)] = o
      } else if (res.ok && !kpiOk) {
        errN++; console.error('objectif_kpi non enregistré', r.id_user, r.vn_vo)
      } else if (res.ok) {
        refusN++; console.warn('PATCH OBJECTIF refusé (droits insuffisants)', r.id_objectif)
      } else {
        errN++; console.error('PATCH OBJECTIF', r.id_objectif, res.status)
      }
    } catch (e) { errN++; console.error(e) }
  }))
  const pb = []
  if (refusN) pb.push(refusN + ' refusé' + (refusN > 1 ? 's' : '') + ' (droits insuffisants)')
  if (errN) pb.push(errN + ' en erreur')
  if (without.length) pb.push(without.length + ' sans id_objectif non créés')
  state._saveMsg = (okN ? ('Objectifs enregistrés (' + okN + ')') : 'Aucun objectif enregistré') + (pb.length ? (' · ' + pb.join(' · ')) : '')
  btn.textContent = old; btn.disabled = false; renderObj()
}

// Upsert des KPI Team Colin (une ligne par indicateur dans objectif_kpi).
// PostgREST : POST + on_conflict + Prefer resolution=merge-duplicates.
async function saveKpiRow(r, jwt) {
  const rows = KPI_TABLE_FIELDS.filter(function (f) { return kpiApplicable(r, f) }).map(function (f) {
    return { annee: state.annee, mois: state.mois, id_user: r.id_user, id_site: r.id_site, vn_vo: String(r.vn_vo).toUpperCase(), kpi: f, valeur: parseInt(r[f]) || 0 }
  })
  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/objectif_kpi?on_conflict=annee,mois,id_user,id_site,vn_vo,kpi', {
      method: 'POST',
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY), 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(rows)
    })
    if (!res.ok) { console.error('objectif_kpi HTTP ' + res.status); return false }
    let out = []; try { out = await res.json() } catch (e) { out = [] }
    // Zéro ligne renvoyée = policy RLS qui ne matche pas (même piège que OBJECTIF).
    return Array.isArray(out) && out.length === rows.length
  } catch (e) { console.error('objectif_kpi', e); return false }
}

// --- cap d'équipe ---
function scopeM1(col) { const users = [...new Set(scopeRows().map(function (r) { return r.id_user }))]; return users.reduce(function (a, u) { return a + realiseFor(realM1, u, col) }, 0) }
function ensureCapDefaults() {
  const rows = scopeRows()
  if (state.cap == null) state.cap = { commandes: null, pro: null, taux: {}, contacts: null }
  if (state.cap.taux == null) state.cap.taux = {}
  if (state.cap.commandes == null) state.cap.commandes = rows.reduce(function (a, r) { return a + num(r.commandes) }, 0)
  if (IS_TC && state.cap.pro == null) state.cap.pro = rows.reduce(function (a, r) { return a + (kpiApplicable(r, 'pro') ? num(r.pro) : 0) }, 0)
  // Base des taux : commandes totales (particuliers + pro chez Team Colin).
  const m1c = scopeM1(REAL_FIELDS.commandes) + (IS_TC ? scopeM1(REAL_FIELDS.pro) : 0)
  SECONDARY.forEach(function (s) { if (state.cap.taux[s.k] == null) { let t = 0; if (realOk && m1c > 0) t = Math.round(scopeM1(REAL_FIELDS[s.k]) / m1c * 100); else { const oc = rows.reduce(function (a, r) { return a + num(r.commandes) + (IS_TC ? num(r.pro) : 0) }, 0), os = rows.reduce(function (a, r) { return a + num(r[s.k]) }, 0); t = oc > 0 ? Math.round(os / oc * 100) : 0 } state.cap.taux[s.k] = Math.max(0, Math.min(200, t)) } })
  // Taux des objectifs calculés : d'abord ceux qu'impliquent les objectifs
  // déjà enregistrés (rouvrir la page ne doit rien changer), sinon le réalisé
  // M-1, sinon 50 % de financement (ancienne règle de Performances).
  DERIVES.forEach(function (d) {
    if (state.cap.taux[d.k] != null) return
    const sv = rows.reduce(function (a, r) { return a + num(r[d.k]) }, 0)
    const sb = rows.reduce(function (a, r) { return a + baseOf(r, d) }, 0)
    let t = null
    if (sv > 0 && sb > 0) t = d.unite === '€' ? sv / sb : sv / sb * 100
    else if (realOk) {
      const den = d.base === 'hl' ? scopeM1(REAL_FIELDS.cmd_hl) : m1c
      if (den > 0) t = d.unite === '€' ? scopeM1(REAL_FIELDS[d.k]) / den : scopeM1(REAL_FIELDS[d.k]) / den * 100
    }
    if (t == null) t = d.k === 'fi' ? 50 : 0
    state.cap.taux[d.k] = Math.max(0, Math.min(d.unite === '€' ? 100000 : 200, Math.round(t)))
  })
  if (state.cap.contacts == null) { const f = {}; rows.forEach(function (r) { const v = num(r.contacts_jour); f[v] = (f[v] || 0) + 1 }); let best = 0, bc = -1; Object.keys(f).forEach(function (k) { if (f[k] > bc) { bc = f[k]; best = Number(k) } }); state.cap.contacts = best }
}
function capTotal() { return Math.max(0, parseInt(state.cap.commandes) || 0) + (IS_TC ? Math.max(0, parseInt(state.cap.pro) || 0) : 0) }
function cibleOf(k) { return Math.round(capTotal() * (num(state.cap.taux[k]) / 100)) }
function allocate(target, weights) { const n = weights.length; if (target <= 0 || n === 0) return new Array(n).fill(0); const sw = weights.reduce(function (a, b) { return a + b }, 0); if (sw <= 0) { const base = Math.floor(target / n), rem = target - base * n; const r = []; for (let i = 0; i < n; i++)r.push(base + (i < rem ? 1 : 0)); return r } const raw = weights.map(function (w) { return target * w / sw }); const res = raw.map(function (x) { return Math.floor(x) }); let rem = target - res.reduce(function (a, b) { return a + b }, 0); const ord = raw.map(function (x, i) { return { i: i, f: x - Math.floor(x) } }).sort(function (a, b) { return b.f - a.f }); for (let k = 0; k < rem; k++)res[ord[k % n].i]++; return res }
function rowWeights(rows, mode) {
  if (mode === 'equitable') return rows.map(function () { return 1 })
  if (mode === 'm1') { const c = {}; rows.forEach(function (r) { c[r.id_user] = (c[r.id_user] || 0) + 1 }); return rows.map(function (r) { const m1 = realiseCommandesM1(r.id_user); return m1 > 0 ? m1 / c[r.id_user] : 0 }) }
  if (mode === 'presence') { const c = {}; rows.forEach(function (r) { c[r.id_user] = (c[r.id_user] || 0) + 1 }); return rows.map(function (r) { const p = num(state.presence[r.id_user]); return p > 0 ? p / c[r.id_user] : 0 }) }
  return rows.map(function () { return 1 })
}
function repartir() {
  if (state.methode === 'manuel') return
  const rows = scopeRows(); if (!rows.length) return
  ensureCapDefaults()
  const w = rowWeights(rows, state.methode)
  const cmd = allocate(Math.max(0, parseInt(state.cap.commandes) || 0), w); rows.forEach(function (r, i) { r.commandes = cmd[i] })
  if (IS_TC) {
    const ip = []; rows.forEach(function (r, i) { if (kpiApplicable(r, 'pro')) ip.push(i); else r.pro = 0 })
    const ap = allocate(Math.max(0, parseInt(state.cap.pro) || 0), ip.map(function (i) { return w[i] }))
    ip.forEach(function (i, j) { rows[i].pro = ap[j] })
  }
  SECONDARY.forEach(function (s) {
    const idx = []; rows.forEach(function (r, i) { if (kpiApplicable(r, s.k)) idx.push(i); else r[s.k] = 0 })
    const arr = allocate(cibleOf(s.k), idx.map(function (i) { return w[i] }))
    idx.forEach(function (i, j) { rows[i][s.k] = arr[j] })
  })
  appliquerDerives(rows)
  const c = Math.max(0, parseInt(state.cap.contacts) || 0); rows.forEach(function (r) { r.contacts_jour = c })
  state._saveMsg = null; renderObj()
}
async function reconduireM1Draft(btn) {
  const rows = scopeRows(); if (!rows.length) return
  const old = btn.textContent; btn.disabled = true; btn.textContent = 'Chargement…'
  const p = prevYM(state.annee, state.mois)
  try {
    const u = [...new Set(rows.map(function (r) { return r.id_user }))].join(','), si = [...new Set(rows.map(function (r) { return r.id_site }))].join(',')
    const jwt = getUserJwt()
    const res = await fetch(SUPABASE_URL + '/rest/v1/' + OBJ_VIEW + '?annee=eq.' + p.annee + '&mois=eq.' + p.mois + '&id_site=in.(' + si + ')&id_user=in.(' + u + ')&select=id_user,id_site,vn_vo,' + FIELDS.join(','), { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY) } })
    const prev = await res.json()
    if (!Array.isArray(prev) || !prev.length) { btn.textContent = 'Aucun objectif M-1'; setTimeout(function () { btn.textContent = old; btn.disabled = false }, 2000); return }
    rows.forEach(function (cur) { const pr = prev.find(function (x) { return x.id_user === cur.id_user && String(x.id_site) === String(cur.id_site) && String(x.vn_vo).toUpperCase() === String(cur.vn_vo).toUpperCase() }); if (pr) FIELDS.forEach(function (f) { if (pr[f] !== undefined) cur[f] = pr[f] }) })
    state._saveMsg = null; renderObj()
  } catch (e) { console.error('Reconduction:', e); btn.textContent = 'Erreur'; setTimeout(function () { btn.textContent = old; btn.disabled = false }, 2000) }
}

// --- sélecteurs ---
function makeSelectors(doc) {
  const bar = doc.createElement('div'); bar.className = 'obj-bar'; bar.style.cssText = 'display:flex;gap:10px;justify-content:center;margin-bottom:18px;flex-wrap:wrap'
  function ss(s) { s.style.cssText = "padding:8px 14px;border-radius:8px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;font-size:13px;cursor:pointer;min-width:140px;outline:none;font-family:'Nunito Sans',sans-serif" }
  function reset() { state.cap = null; state.methode = 'manuel'; state.sel = { level: 'all', reseau: null, affaire: null, id_site: null, label: 'Tout le périmètre' } }
  const a = doc.createElement('select'); a.className = 'obj-sel-annee'; ss(a)
  for (let y = now.getFullYear() - 3; y <= now.getFullYear() + 10; y++) { const o = doc.createElement('option'); o.value = y; o.textContent = y; if (y === state.annee) o.selected = true; a.appendChild(o) }
  a.addEventListener('change', function () { state.annee = Number(a.value); reset(); boot() })
  const m = doc.createElement('select'); m.className = 'obj-sel-mois'; ss(m)
  MOIS_NOMS.forEach(function (nom, i) { const o = doc.createElement('option'); o.value = i + 1; o.textContent = nom; if (i + 1 === state.mois) o.selected = true; m.appendChild(o) })
  m.addEventListener('change', function () { state.mois = Number(m.value); reset(); boot() })
  const v = doc.createElement('select'); v.className = 'obj-sel-vnvo'; ss(v)
    ;[['VNVO', 'VN + VO'], ['VN', 'VN'], ['VO', 'VO']].forEach(function (o) { const op = doc.createElement('option'); op.value = o[0]; op.textContent = o[1]; if (o[0] === state.vnvo) op.selected = true; v.appendChild(op) })
  v.addEventListener('change', function () { state.vnvo = v.value; reset(); renderObj() })
  if (IS_TC) {
    // v15 : le mois n'a pas de sens pour la saisonnalité et les cibles (annuelles).
    bar.appendChild(a); if (!(state.onglet === 'VO' && state.voSous !== 'vendeurs')) bar.appendChild(m)
    const wrap = doc.createElement('div'); wrap.appendChild(makeOnglets(doc)); wrap.appendChild(bar); return wrap
  }
  bar.appendChild(a); bar.appendChild(m); bar.appendChild(v); return bar
}


// ---- v15 : ONGLETS VN / VO (Team Colin) ---------------------------------------
const GKEYS_VN = GKEYS, SECONDARY_VN = SECONDARY, KPIS_SUIVI_VN = KPIS_SUIVI
const LIB_CIBLES = { tfs: 'TFS', easy: 'Easy', roole: 'Roole', roole_complet: 'Roole dossier complet', tis: 'TIS' }
const AIDE_CIBLES = { tfs: '% des commandes VO financées par Toyota Financial Services', easy: '% des commandes VO en Easy (LOA)', roole: '% des commandes VO avec un pack Roole', roole_complet: '% des packs Roole au dossier complet', tis: '% des VO réalisés avec un TIS (calculé sur le réalisé, pas sur l’objectif)' }
const GKEYS_VO = [{ k: 'cde_total', label: 'Total', calc: true, grp: 'Commandes' }, { k: 'commandes', label: 'Part.', grp: 'Commandes' }, { k: 'pro', label: 'Pro', grp: 'Commandes' },
  { k: 'vo_tfs', label: 'TFS', calc: true, grp: 'Pénétrations (cibles VO)' }, { k: 'vo_easy', label: 'Easy', calc: true, grp: 'Pénétrations (cibles VO)' }, { k: 'vo_roole', label: 'Roole', calc: true, grp: 'Pénétrations (cibles VO)' },
  { k: 'accessoires', label: 'Access. €', grp: 'Accessoires HT' }]
const KPIS_SUIVI_VO = [{ k: 'cde_total', label: 'Commandes total', calc: true }, { k: 'commandes', label: 'Commandes particuliers' }, { k: 'pro', label: 'Commandes pro' }, { k: 'accessoires', label: 'Accessoires HT', euro: true }]
let voData = null, voDraft = null, voCibles = null, voMsg = null, voErr = null
function tauxVo(idSite, kpi) {
  const C = (voData && voData.cibles) || []
  const s = C.find(function (c) { return String(c.id_site) === String(idSite) && c.kpi === kpi })
  if (s) return num(s.taux)
  const g = C.find(function (c) { return Number(c.id_site) === 0 && c.kpi === kpi })
  return g ? num(g.taux) : 0
}
function profilUnivers() { try { return String((userConnected && (userConnected.VN_VO || userConnected.vn_vo)) || '').toUpperCase() } catch (e) { return '' } }
function appliquerOnglet() {
  if (!IS_TC) return
  if (state.onglet !== 'VN' && state.onglet !== 'VO') state.onglet = profilUnivers() === 'VO' ? 'VO' : 'VN'
  if (!state.voSous) state.voSous = 'vendeurs'
  state.vnvo = state.onglet
  GKEYS = state.onglet === 'VO' ? GKEYS_VO : GKEYS_VN
  SECONDARY = state.onglet === 'VO' ? [] : SECONDARY_VN
  KPIS_SUIVI = state.onglet === 'VO' ? KPIS_SUIVI_VO : KPIS_SUIVI_VN
}
async function rpcObj(nom, corps) {
  const jwt = getUserJwt()
  const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/' + nom, { method: 'POST', headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + (jwt || SUPABASE_KEY), 'Content-Type': 'application/json' }, body: JSON.stringify(corps || {}) })
  let j = null; try { j = await res.json() } catch (e) { }
  if (!res.ok) throw new Error((j && (j.message || j.hint)) || ('HTTP ' + res.status))
  return j
}
async function chargerVo() {
  if (!IS_TC || isVendeur) return
  try { voData = await rpcObj('obj_vo_lire', { p_annee: state.annee }); voErr = null } catch (e) { voData = null; voErr = e.message || String(e) }
  voDraft = null; voCibles = null
}
function makeOnglets(doc) {
  const w = doc.createElement('div'); w.className = 'obj-onglets'
  w.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:14px'
  const l1 = doc.createElement('div'); l1.setAttribute('role', 'tablist'); l1.style.cssText = 'display:inline-flex;background:#eef3fb;border-radius:10px;padding:3px;gap:2px'
  ;[['VN', 'Objectifs VN'], ['VO', 'Objectifs VO']].forEach(function (o) {
    const b = doc.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = o[1]
    const on = state.onglet === o[0]; b.setAttribute('aria-selected', on)
    b.style.cssText = 'border:0;border-radius:8px;padding:8px 22px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;background:' + (on ? '#2a5ea9' : 'transparent') + ';color:' + (on ? '#fff' : '#2a5ea9')
    b.addEventListener('click', function () { if (state.onglet === o[0]) return; state.onglet = o[0]; appliquerOnglet(); state.cap = null; state.methode = 'manuel'; state.sel = { level: 'all', reseau: null, affaire: null, id_site: null, label: 'Tout le périmètre' }; renderObj() })
    l1.appendChild(b)
  })
  w.appendChild(l1)
  if (state.onglet === 'VO' && !isVendeur) {
    const l2 = doc.createElement('div'); l2.style.cssText = 'display:inline-flex;gap:6px;flex-wrap:wrap;justify-content:center'
    ;[['vendeurs', 'Commandes vendeurs'], ['facturation', 'Facturation par site'], ['cibles', 'Cibles de pénétration']].forEach(function (o) {
      const b = doc.createElement('button'); b.type = 'button'; b.textContent = o[1]; const on = state.voSous === o[0]
      b.style.cssText = 'border:0.5px solid ' + (on ? '#2a5ea9' : '#acc5e4') + ';border-radius:999px;padding:5px 14px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;background:' + (on ? '#e3e9f3' : '#fff') + ';color:#1F4A85'
      b.addEventListener('click', function () { state.voSous = o[0]; renderObj() })
      l2.appendChild(b)
    })
    w.appendChild(l2)
  }
  return w
}
function msgVo(rootEl, doc) {
  if (voErr) { const m = doc.createElement('div'); m.style.cssText = 'background:#fbeceb;color:#c0524f;border-radius:10px;padding:10px 14px;margin-bottom:12px;font-size:12px'; m.textContent = 'Erreur : ' + voErr; rootEl.appendChild(m) }
  if (voMsg) { const m = doc.createElement('div'); m.style.cssText = 'background:#e4f4f0;color:#00997f;border-radius:10px;padding:10px 14px;margin-bottom:12px;font-size:12px;font-weight:600'; m.textContent = voMsg; rootEl.appendChild(m) }
}
function sitesVoGroupes() {
  const S = (voData && voData.sites) || [], g = []
  S.forEach(function (x) { const k = (x.reseau || '') + ' › ' + (x.affaire || ''); let G = g.find(function (y) { return y.k === k }); if (!G) { G = { k: k, reseau: x.reseau, affaire: x.affaire, sites: [] }; g.push(G) } G.sites.push(x) })
  return g
}
function propreObj(s) { s = String(s || '').trim(); if (!s || s !== s.toUpperCase()) return s; return s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, function (m, a, b) { return a + b.toUpperCase() }) }
// --- Facturation par site : site × 12 mois ---
function renderFacturationVo(rootEl, doc) {
  msgVo(rootEl, doc)
  if (!voData) { const m = doc.createElement('div'); m.style.cssText = 'text-align:center;padding:30px;color:#7a9cc4;font-size:12px'; m.textContent = voErr ? '' : 'Chargement…'; rootEl.appendChild(m); return }
  const ecrit = !!voData.peut_ecrire
  if (!voDraft) { voDraft = {}; (voData.facturation || []).forEach(function (f) { voDraft[f.id_site + '|' + f.mois] = num(f.objectif) }) }
  const orig = {}; (voData.facturation || []).forEach(function (f) { orig[f.id_site + '|' + f.mois] = num(f.objectif) })
  const prec = {}; (voData.precedente || []).forEach(function (f) { prec[f.id_site + '|' + f.mois] = num(f.objectif) })
  const val = function (id, m) { return num(voDraft[id + '|' + m]) }
  const modifs = Object.keys(voDraft).filter(function (k) { return num(voDraft[k]) !== num(orig[k]) })
  const intro = doc.createElement('div'); intro.style.cssText = 'font-size:12px;color:#5b6f8c;margin:0 0 10px;line-height:1.5'
  intro.innerHTML = '<b style="color:#1F4A85">Objectif de véhicules VO facturés, par site et par mois (' + state.annee + ').</b> Il sert au suivi « Performances › Facturation › VO ». '
    + (ecrit ? 'Saisissez mois par mois, ou un total annuel dans la dernière colonne : il est réparti selon le profil du site en ' + (state.annee - 1) + ' (à défaut, celui de l’année affichée, puis celui de tout le périmètre, sinon à parts égales).' : 'Seuls les directeurs de groupe et les administrateurs modifient ces objectifs.')
  rootEl.appendChild(intro)
  const act = doc.createElement('div'); act.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px'
  if (ecrit) {
    const bN1 = doc.createElement('button'); bN1.type = 'button'; bN1.textContent = 'Reprendre ' + (state.annee - 1); bN1.disabled = !(voData.precedente || []).length
    bN1.style.cssText = 'font-size:12px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:7px;padding:6px 12px;cursor:pointer;opacity:' + (bN1.disabled ? '.5' : '1')
    bN1.title = bN1.disabled ? 'Pas d’objectifs saisis pour ' + (state.annee - 1) : 'Recopie les objectifs de ' + (state.annee - 1) + ' (à enregistrer ensuite)'
    bN1.addEventListener('click', function () { (voData.precedente || []).forEach(function (f) { voDraft[f.id_site + '|' + f.mois] = num(f.objectif) }); voMsg = null; renderObj() })
    act.appendChild(bN1)
    const sp = doc.createElement('span'); sp.style.cssText = 'margin-left:auto;font-size:12px;color:' + (modifs.length ? '#d2941f' : '#8b99b0'); sp.textContent = modifs.length ? modifs.length + ' valeur(s) modifiée(s)' : 'Aucune modification'; act.appendChild(sp)
    const bA = doc.createElement('button'); bA.type = 'button'; bA.textContent = 'Annuler'; bA.disabled = !modifs.length
    bA.style.cssText = 'font-size:12px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:7px;padding:6px 12px;cursor:pointer;opacity:' + (modifs.length ? '1' : '.5')
    bA.addEventListener('click', function () { voDraft = null; voMsg = null; renderObj() }); act.appendChild(bA)
    const bS = doc.createElement('button'); bS.type = 'button'; bS.textContent = 'Enregistrer'; bS.disabled = !modifs.length
    bS.style.cssText = 'font-size:12px;font-weight:600;border:0;background:#2a5ea9;color:#fff;border-radius:7px;padding:6px 16px;cursor:pointer;opacity:' + (modifs.length ? '1' : '.5')
    bS.addEventListener('click', async function () {
      bS.disabled = true; bS.textContent = 'Enregistrement…'
      try {
        const lignes = modifs.map(function (k) { const p = k.split('|'); return { id_site: Number(p[0]), mois: Number(p[1]), objectif: num(voDraft[k]) } })
        const n = await rpcObj('obj_vo_facturation_enregistrer', { p_annee: state.annee, p_lignes: lignes })
        await chargerVo(); voMsg = n + ' objectif(s) enregistré(s).'
      } catch (e) { voErr = e.message || String(e) }
      renderObj()
    }); act.appendChild(bS)
  }
  rootEl.appendChild(act)
  const wrapT = doc.createElement('div'); wrapT.style.cssText = 'overflow-x:auto'
  const t = doc.createElement('table'); t.style.cssText = 'width:100%;border-collapse:collapse;font-size:12px;min-width:980px'
  const MOIS_C = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.']
  const thd = doc.createElement('thead'); const trh = doc.createElement('tr')
  ;['Site'].concat(MOIS_C).concat(['Année', ecrit ? 'Total à répartir' : null]).filter(Boolean).forEach(function (x, i) { const th = doc.createElement('th'); th.textContent = x; th.style.cssText = 'padding:6px 4px;font-size:10px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#8b99b0;text-align:' + (i ? 'center' : 'left') + ';border-bottom:1px solid #e3e9f3'; trh.appendChild(th) })
  thd.appendChild(trh); t.appendChild(thd)
  const tb = doc.createElement('tbody')
  const cellNum = function (v, fort) { const td = doc.createElement('td'); td.style.cssText = 'padding:5px 4px;text-align:center;font-variant-numeric:tabular-nums;color:' + (fort ? '#1F4A85;font-weight:700' : '#5b6f8c'); td.textContent = v ? v.toLocaleString('fr-FR') : '—'; return td }
  const totalGroupe = new Array(13).fill(0)
  sitesVoGroupes().forEach(function (G) {
    const trG = doc.createElement('tr'); const tdG = doc.createElement('td'); tdG.colSpan = ecrit ? 15 : 14; tdG.style.cssText = 'padding:10px 4px 4px;font-size:11px;font-weight:800;color:#2a5ea9;text-transform:uppercase;letter-spacing:.04em'; tdG.textContent = propreObj(G.reseau) + ' · ' + propreObj(G.affaire); trG.appendChild(tdG); tb.appendChild(trG)
    const totAff = new Array(13).fill(0)
    G.sites.forEach(function (x) {
      const tr = doc.createElement('tr'); tr.style.cssText = 'border-bottom:0.5px solid #eef2f8'
      const td0 = doc.createElement('td'); td0.style.cssText = 'padding:5px 4px;color:#1F4A85;font-weight:600;white-space:nowrap'; td0.textContent = propreObj(x.site); tr.appendChild(td0)
      let tot = 0
      for (let m = 1; m <= 12; m++) {
        const v = val(x.id_site, m); tot += v; totAff[m - 1] += v; totalGroupe[m - 1] += v
        const td = doc.createElement('td'); td.style.cssText = 'padding:3px 2px;text-align:center'
        if (ecrit) {
          const i = doc.createElement('input'); i.type = 'number'; i.min = '0'; i.step = '1'; i.value = v || ''
          const chg = num(voDraft[x.id_site + '|' + m]) !== num(orig[x.id_site + '|' + m])
          i.style.cssText = 'width:46px;box-sizing:border-box;text-align:center;border:0.5px solid ' + (chg ? '#d2941f' : '#cfe0f2') + ';border-radius:6px;padding:4px 2px;font-size:12px;color:#1F4A85;font-family:inherit;background:' + (chg ? '#fdf3de' : '#fff')
          i.addEventListener('change', function () { voDraft[x.id_site + '|' + m] = Math.max(0, parseInt(i.value) || 0); voMsg = null; renderObj() })
          td.appendChild(i)
        } else td.textContent = v || '—'
        tr.appendChild(td)
      }
      totAff[12] += tot; totalGroupe[12] += tot
      tr.appendChild(cellNum(tot, true))
      if (ecrit) {
        const td = doc.createElement('td'); td.style.cssText = 'padding:3px 2px;text-align:center;white-space:nowrap'
        const i = doc.createElement('input'); i.type = 'number'; i.min = '0'; i.placeholder = 'total'; i.style.cssText = 'width:60px;box-sizing:border-box;text-align:center;border:0.5px solid #acc5e4;border-radius:6px;padding:4px 2px;font-size:12px;color:#1F4A85;font-family:inherit'
        const b = doc.createElement('button'); b.type = 'button'; b.textContent = 'Répartir'; b.style.cssText = 'margin-left:4px;font-size:11px;border:0;background:#00997f;color:#fff;border-radius:6px;padding:4px 8px;cursor:pointer'
        b.addEventListener('click', function () {
          const total = Math.max(0, parseInt(i.value) || 0); if (!total) return
          // Profil : le site l'an dernier, sinon le site cette année, sinon tout
          // le périmètre cette année ; un profil de moins de 6 mois remplis ne
          // vaut pas une saisonnalité, on passe au suivant (puis parts égales).
          const plein = function (P) { return P.filter(function (v) { return v > 0 }).length >= 6 }
          let poids = []; for (let m = 1; m <= 12; m++) poids.push(num(prec[x.id_site + '|' + m]))
          if (!plein(poids)) { poids = []; for (let m = 1; m <= 12; m++) poids.push(val(x.id_site, m)) }
          if (!plein(poids)) { poids = []; for (let m = 1; m <= 12; m++) poids.push(((voData && voData.sites) || []).reduce(function (a, y) { return a + val(y.id_site, m) }, 0)) }
          if (!plein(poids)) poids = new Array(12).fill(1)
          const parts = allocate(total, poids)
          for (let m = 1; m <= 12; m++) voDraft[x.id_site + '|' + m] = parts[m - 1]
          voMsg = null; renderObj()
        })
        td.appendChild(i); td.appendChild(b); tr.appendChild(td)
      }
      tb.appendChild(tr)
    })
    if (G.sites.length > 1) {
      const tr = doc.createElement('tr'); tr.style.cssText = 'background:#f5f8fc'
      const td0 = doc.createElement('td'); td0.style.cssText = 'padding:5px 4px;color:#2a5ea9;font-weight:700'; td0.textContent = 'Total ' + propreObj(G.affaire); tr.appendChild(td0)
      totAff.forEach(function (v, i) { tr.appendChild(cellNum(v, i === 12)) }); if (ecrit) tr.appendChild(doc.createElement('td')); tb.appendChild(tr)
    }
  })
  const trT = doc.createElement('tr'); trT.style.cssText = 'background:#e3e9f3'
  const tdT = doc.createElement('td'); tdT.style.cssText = 'padding:7px 4px;color:#1F4A85;font-weight:800'; tdT.textContent = 'Total du périmètre'; trT.appendChild(tdT)
  totalGroupe.forEach(function (v, i) { trT.appendChild(cellNum(v, true)) }); if (ecrit) trT.appendChild(doc.createElement('td')); tb.appendChild(trT)
  t.appendChild(tb); wrapT.appendChild(t); rootEl.appendChild(wrapT)
}
// --- Cibles de pénétration de l'année ---
function renderCiblesVo(rootEl, doc) {
  msgVo(rootEl, doc)
  if (!voData) return
  const ecrit = !!voData.peut_ecrire
  const KS = ['tfs', 'easy', 'roole', 'roole_complet', 'tis']
  if (!voCibles) { voCibles = {}; (voData.cibles || []).forEach(function (c) { voCibles[c.id_site + '|' + c.kpi] = num(c.taux) }) }
  const orig = {}; (voData.cibles || []).forEach(function (c) { orig[c.id_site + '|' + c.kpi] = num(c.taux) })
  const cles = {}; Object.keys(voCibles).concat(Object.keys(orig)).forEach(function (k) { cles[k] = 1 })
  const modifs = Object.keys(cles).filter(function (k) { return voCibles[k] !== orig[k] })
  const intro = doc.createElement('div'); intro.style.cssText = 'font-size:12px;color:#5b6f8c;margin:0 0 10px;line-height:1.5'
  intro.innerHTML = '<b style="color:#1F4A85">Cibles de pénétration VO ' + state.annee + '.</b> L’objectif de chaque vendeur VO s’en déduit : cible × son objectif de commandes (TIS : cible × ses commandes réalisées). Une case de site vide reprend la cible du groupe.'
    + (ecrit ? '' : ' Seuls les directeurs de groupe et les administrateurs les modifient.')
  rootEl.appendChild(intro)
  const t = doc.createElement('table'); t.style.cssText = 'border-collapse:collapse;font-size:12px;min-width:640px'
  const trh = doc.createElement('tr'); ['', 'TFS', 'Easy', 'Roole', 'Roole dossier complet', 'TIS'].forEach(function (x, i) { const th = doc.createElement('th'); th.textContent = x; if (i) th.title = AIDE_CIBLES[KS[i - 1]]; th.style.cssText = 'padding:6px 8px;font-size:10px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#8b99b0;text-align:' + (i ? 'center' : 'left') + ';border-bottom:1px solid #e3e9f3'; trh.appendChild(th) })
  t.appendChild(trh)
  const ligne = function (idSite, lib, groupe) {
    const tr = doc.createElement('tr'); tr.style.cssText = 'border-bottom:0.5px solid #eef2f8' + (groupe ? ';background:#f5f8fc' : '')
    const td0 = doc.createElement('td'); td0.style.cssText = 'padding:6px 8px;white-space:nowrap;color:#1F4A85;font-weight:' + (groupe ? '800' : '600'); td0.textContent = lib; tr.appendChild(td0)
    KS.forEach(function (k) {
      const key = idSite + '|' + k, v = voCibles[key]
      const td = doc.createElement('td'); td.style.cssText = 'padding:4px 6px;text-align:center'
      if (ecrit) {
        const i = doc.createElement('input'); i.type = 'number'; i.min = '0'; i.max = '100'; i.step = '1'; i.value = v == null ? '' : v
        i.placeholder = groupe ? '' : String(tauxVo(0, k)); const chg = voCibles[key] !== orig[key]
        i.style.cssText = 'width:58px;box-sizing:border-box;text-align:center;border:0.5px solid ' + (chg ? '#d2941f' : '#cfe0f2') + ';border-radius:6px;padding:4px;font-size:12px;color:#1F4A85;font-family:inherit;background:' + (chg ? '#fdf3de' : '#fff')
        i.addEventListener('change', function () { const x = String(i.value).trim(); if (x === '') delete voCibles[key]; else voCibles[key] = Math.max(0, Math.min(100, num(x))); voMsg = null; renderObj() })
        td.appendChild(i); const pc = doc.createElement('span'); pc.textContent = ' %'; pc.style.color = '#8b99b0'; td.appendChild(pc)
      } else td.textContent = v == null ? (groupe ? '—' : '') : v + ' %'
      tr.appendChild(td)
    })
    t.appendChild(tr)
  }
  ligne(0, 'Tout le groupe', true)
  sitesVoGroupes().forEach(function (G) { G.sites.forEach(function (x) { ligne(x.id_site, propreObj(x.site), false) }) })
  rootEl.appendChild(t)
  if (ecrit) {
    const act = doc.createElement('div'); act.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:12px'
    const sp = doc.createElement('span'); sp.style.cssText = 'font-size:12px;color:' + (modifs.length ? '#d2941f' : '#8b99b0'); sp.textContent = modifs.length ? modifs.length + ' cible(s) modifiée(s)' : 'Aucune modification'; act.appendChild(sp)
    const bA = doc.createElement('button'); bA.type = 'button'; bA.textContent = 'Annuler'; bA.disabled = !modifs.length; bA.style.cssText = 'margin-left:auto;font-size:12px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:7px;padding:6px 12px;cursor:pointer'
    bA.addEventListener('click', function () { voCibles = null; voMsg = null; renderObj() }); act.appendChild(bA)
    const bS = doc.createElement('button'); bS.type = 'button'; bS.textContent = 'Enregistrer'; bS.disabled = !modifs.length; bS.style.cssText = 'font-size:12px;font-weight:600;border:0;background:#2a5ea9;color:#fff;border-radius:7px;padding:6px 16px;cursor:pointer;opacity:' + (modifs.length ? '1' : '.5')
    bS.addEventListener('click', async function () {
      bS.disabled = true; bS.textContent = 'Enregistrement…'
      try {
        const lignes = modifs.map(function (k) { const p = k.split('|'); return { id_site: Number(p[0]), kpi: p[1], taux: voCibles[k] == null ? null : voCibles[k] } })
        await rpcObj('obj_vo_cible_enregistrer', { p_annee: state.annee, p_lignes: lignes })
        await chargerVo(); voMsg = 'Cibles enregistrées : les objectifs VO des vendeurs et de Performances en tiennent compte.'
      } catch (e) { voErr = e.message || String(e) }
      renderObj()
    }); act.appendChild(bS)
    rootEl.appendChild(act)
  }
  const n = doc.createElement('div'); n.style.cssText = 'font-size:11px;color:#8b99b0;margin-top:10px'
  n.textContent = 'Roole dossier complet : la cible est enregistrée, mais One Data ne reçoit pas encore l’information « dossier complet » ; elle ne peut donc pas encore être suivie.'
  rootEl.appendChild(n)
}

// --- bandeau brouillon ---
function makeDirtyBar(doc) {
  const dirty = isDirty()
  if (!dirty && !state._saveMsg) return null
  const bar = doc.createElement('div'); bar.className = 'obj-dirty'
  if (dirty) {
    bar.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#faeeda;border:0.5px solid #fac055;border-radius:10px;padding:10px 14px;margin-bottom:16px'
    const t = doc.createElement('span'); t.style.cssText = 'font-size:12px;color:#633806;font-weight:500'; t.textContent = state._autoDerive ? 'Financement, Roole et accessoires calculés avec les taux de l\u2019atelier : à enregistrer' : 'Modifications non enregistrées'; bar.appendChild(t)
    const save = doc.createElement('button'); save.style.cssText = 'margin-left:auto;font-size:12px;font-weight:500;border:none;background:#2a5ea9;color:#fff;border-radius:6px;padding:6px 14px;cursor:pointer'; save.textContent = 'Enregistrer les objectifs'; save.addEventListener('click', function () { saveDraft(save) }); bar.appendChild(save)
    const rst = doc.createElement('button'); rst.style.cssText = 'font-size:12px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:6px;padding:6px 12px;cursor:pointer'; rst.textContent = 'Réinitialiser'; rst.addEventListener('click', resetDraft); bar.appendChild(rst)
    state._saveMsg = null
  } else {
    bar.style.cssText = 'display:flex;align-items:center;gap:10px;background:#e1f5ee;border:0.5px solid #9ad9c5;border-radius:10px;padding:10px 14px;margin-bottom:16px'
    const t = doc.createElement('span'); t.style.cssText = 'font-size:12px;color:#085041;font-weight:500'; t.textContent = state._saveMsg; bar.appendChild(t)
  }
  return bar
}

// --- atelier ---
function numInput(val, width) { const i = doc.createElement('input'); i.type = 'number'; i.min = '0'; i.step = '1'; i.value = (val == null ? '' : val); i.style.cssText = 'flex:0 0 auto;box-sizing:border-box;width:' + (width || 64) + 'px;padding:5px 6px;border-radius:7px;border:0.5px solid #acc5e4;font-size:13px;color:#2a5ea9;outline:none;text-align:center;font-family:\'Nunito Sans\',sans-serif'; return i }
function makeAtelier(doc) {
  ensureCapDefaults()
  const card = doc.createElement('div'); card.className = 'obj-repart'; card.style.cssText = 'background:#fff;border:0.5px solid #eaf0f9;border-radius:12px;padding:16px 18px;margin-bottom:16px'

  const open = state.atelierOpen
  const head = doc.createElement('div'); head.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:' + (open ? '14px' : '0') + ';cursor:pointer'
  const car = doc.createElement('span'); car.textContent = open ? '▾ ' : '▸ '; car.style.cssText = 'color:#7a9cc4'; head.appendChild(car)
  const ti = doc.createElement('span'); ti.style.cssText = 'font-size:13px;font-weight:500;color:#2a5ea9'; ti.textContent = 'Définir les objectifs'; head.appendChild(ti)
  const sc = doc.createElement('span'); sc.style.cssText = 'font-size:12px;color:#7a9cc4'; sc.textContent = '· ' + state.sel.label; head.appendChild(sc)
  if (state.sel.level !== 'all') { const c = doc.createElement('button'); c.style.cssText = 'margin-left:auto;font-size:11px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:6px;padding:3px 9px;cursor:pointer'; c.textContent = '✕ tout le périmètre'; c.addEventListener('click', function (e) { e.stopPropagation(); state.sel = { level: 'all', reseau: null, affaire: null, id_site: null, label: 'Tout le périmètre' }; state.cap = null; renderObj() }); head.appendChild(c) }
  head.addEventListener('click', function () { state.atelierOpen = !state.atelierOpen; renderObj() })
  card.appendChild(head)

  if (!open) {
    head.style.marginBottom = '6px'
    const hint = doc.createElement('div'); hint.style.cssText = 'font-size:11px;color:#acc5e4'
    hint.textContent = state.sel.level === 'all' ? 'Sélectionne un site ou un métier dans l\u2019arbre, puis déplie pour lui définir ses objectifs.' : 'Déplie pour définir les objectifs de « ' + state.sel.label + ' ».'
    card.appendChild(hint)
    return card
  }

  // Cap : commandes + contacts (haut) ; taux -> cibles (bas)
  const cap = doc.createElement('div'); cap.className = 'obj-cap'; cap.style.cssText = 'margin-bottom:14px'
  const top = doc.createElement('div'); top.style.cssText = 'display:flex;gap:28px;flex-wrap:wrap;margin-bottom:14px'
  const capLbl = function (t) { return '<div style="font-size:11px;color:#acc5e4;text-transform:uppercase;letter-spacing:.4px;margin-bottom:5px">' + t + '</div>' }
  const cCmd = doc.createElement('div')
  cCmd.innerHTML = capLbl(IS_TC ? 'Commandes particuliers' : 'Cible commandes')
  const inCmd = numInput(state.cap.commandes, 92); inCmd.className = 'obj-cap'; inCmd.style.fontSize = '17px'; inCmd.style.fontWeight = '500'; cCmd.appendChild(inCmd); top.appendChild(cCmd)
  let inPro = null, totVal = null
  if (IS_TC) {
    const plus = doc.createElement('div'); plus.style.cssText = 'align-self:flex-end;padding-bottom:6px;font-size:18px;color:#acc5e4'; plus.textContent = '+'; top.appendChild(plus)
    const cPro = doc.createElement('div'); cPro.innerHTML = capLbl('Commandes pro')
    inPro = numInput(state.cap.pro, 92); inPro.style.fontSize = '17px'; inPro.style.fontWeight = '500'; cPro.appendChild(inPro); top.appendChild(cPro)
    const eqT = doc.createElement('div'); eqT.style.cssText = 'align-self:flex-end;padding-bottom:6px;font-size:18px;color:#acc5e4'; eqT.textContent = '='; top.appendChild(eqT)
    const cTot = doc.createElement('div'); cTot.style.cssText = 'background:#eef3fb;border-radius:10px;padding:6px 14px'
    cTot.innerHTML = capLbl('Objectif commandes total')
    totVal = doc.createElement('div'); totVal.className = 'obj-cap-total'; totVal.style.cssText = 'font-size:22px;font-weight:700;color:#2a5ea9;line-height:1.2'; totVal.textContent = capTotal(); cTot.appendChild(totVal); top.appendChild(cTot)
  }
  const cCon = doc.createElement('div')
  cCon.innerHTML = '<div style="font-size:11px;color:#acc5e4;text-transform:uppercase;letter-spacing:.4px;margin-bottom:5px">Contacts / jour</div>'
  const inCon = numInput(state.cap.contacts, 76); inCon.style.fontSize = '17px'; inCon.style.fontWeight = '500'; cCon.appendChild(inCon); top.appendChild(cCon)
  cap.appendChild(top)

  const secWrap = doc.createElement('div')
  secWrap.innerHTML = '<div style="font-size:11px;color:#acc5e4;text-transform:uppercase;letter-spacing:.4px;margin-bottom:6px">Taux (pré-rempli M-1, sur les commandes totales) → cible d\u2019équipe</div>'
  const grid = doc.createElement('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:8px'
  const refs = {}
  const secAff = colonnesPour(SECONDARY, scopeRows())
  secAff.forEach(function (s) {
    const cell = doc.createElement('div'); cell.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) 50px 10px 12px 56px;align-items:center;gap:5px;background:#f5f8fc;border-radius:8px;padding:6px 9px;min-width:0'
    const lab = doc.createElement('span'); lab.style.cssText = 'font-size:11px;color:#7a9cc4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0'; lab.textContent = s.label
    const taux = numInput(state.cap.taux[s.k], 56)
    const pc = doc.createElement('span'); pc.textContent = '%'; pc.style.cssText = 'font-size:11px;color:#acc5e4'
    const eq = doc.createElement('span'); eq.textContent = '→'; eq.style.cssText = 'font-size:12px;color:#acc5e4;text-align:center'
    const cible = numInput(cibleOf(s.k), 66); cible.style.color = '#2a5ea9'; cible.style.fontWeight = '500'
    refs[s.k] = { taux: taux, cible: cible }
    taux.addEventListener('input', function () { state.cap.taux[s.k] = Math.max(0, parseInt(taux.value) || 0); cible.value = cibleOf(s.k) })
    cible.addEventListener('input', function () { const cmd = capTotal(); const val = Math.max(0, parseInt(cible.value) || 0); state.cap.taux[s.k] = cmd > 0 ? Math.round(val / cmd * 100) : 0; taux.value = state.cap.taux[s.k] })
    cell.appendChild(lab); cell.appendChild(taux); cell.appendChild(pc); cell.appendChild(eq); cell.appendChild(cible); grid.appendChild(cell)
  })
  secWrap.appendChild(grid); cap.appendChild(secWrap)

  // Objectifs calculés : un taux, appliqué à chaque vendeur sur ses commandes.
  const drefs = {}
  if (DERIVES.length) {
    const dWrap = doc.createElement('div'); dWrap.style.cssText = 'margin-top:12px'
    dWrap.innerHTML = '<div style="font-size:11px;color:#acc5e4;text-transform:uppercase;letter-spacing:.4px;margin-bottom:6px">Calculés pour chaque vendeur : taux × ses commandes → total d’équipe</div>'
    const dGrid = doc.createElement('div'); dGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:8px'
    DERIVES.forEach(function (d) {
      const cell = doc.createElement('div'); cell.className = 'obj-derive'; cell.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) 56px 26px 12px 66px;align-items:center;gap:5px;background:#eef8f5;border-radius:8px;padding:6px 9px;min-width:0'
      cell.title = d.label + ' : ' + (d.unite === '€' ? 'montant HT ' : 'taux ') + d.aide
      const lab = doc.createElement('span'); lab.style.cssText = 'font-size:11px;color:#3c8f7d;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0'; lab.textContent = d.label
      const taux = numInput(state.cap.taux[d.k], 56); taux.className = 'obj-taux-' + d.k
      const u = doc.createElement('span'); u.textContent = d.unite === '€' ? '€/cde' : '%'; u.style.cssText = 'font-size:10px;color:#7fbfb0;white-space:nowrap'
      const eq = doc.createElement('span'); eq.textContent = '→'; eq.style.cssText = 'font-size:12px;color:#acc5e4;text-align:center'
      const tot = doc.createElement('span'); tot.className = 'obj-derive-tot'; tot.style.cssText = 'font-size:13px;font-weight:700;color:#2a5ea9;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums'
      drefs[d.k] = tot
      taux.addEventListener('input', function () { state.cap.taux[d.k] = Math.max(0, parseInt(taux.value) || 0); majDerives() })
      // À la validation (sortie du champ / Entrée), le taux est appliqué aux lignes.
      taux.addEventListener('change', function () { state.cap.taux[d.k] = Math.max(0, parseInt(taux.value) || 0); appliquerDerives(scopeRows()); state._saveMsg = null; renderObj() })
      cell.appendChild(lab); cell.appendChild(taux); cell.appendChild(u); cell.appendChild(eq); cell.appendChild(tot); dGrid.appendChild(cell)
    })
    dWrap.appendChild(dGrid); cap.appendChild(dWrap)
  }
  // Total d'équipe = somme des valeurs individuelles que le taux produira.
  function majDerives() { DERIVES.forEach(function (d) { if (drefs[d.k]) drefs[d.k].textContent = fmtK(d.k, scopeRows().reduce(function (a, r) { return a + deriveVal(r, d.k) }, 0)) }) }
  majDerives()

  const majCap = function () { if (totVal) totVal.textContent = capTotal(); secAff.forEach(function (s) { refs[s.k].cible.value = cibleOf(s.k) }); updateBalanceBar() }
  inCmd.addEventListener('input', function () { state.cap.commandes = Math.max(0, parseInt(inCmd.value) || 0); majCap() })
  if (inPro) inPro.addEventListener('input', function () { state.cap.pro = Math.max(0, parseInt(inPro.value) || 0); majCap() })
  inCon.addEventListener('input', function () { state.cap.contacts = Math.max(0, parseInt(inCon.value) || 0) })
  card.appendChild(cap)

  // Répartition
  const rep = doc.createElement('div'); rep.style.cssText = 'display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px'
  const gMode = doc.createElement('div'); gMode.style.cssText = 'flex:1;min-width:240px'
  gMode.innerHTML = '<div style="font-size:11px;color:#acc5e4;text-transform:uppercase;letter-spacing:.4px;margin-bottom:4px">Répartir entre les vendeurs</div>'
  const selM = doc.createElement('select'); selM.className = 'obj-mode'; selM.style.cssText = "width:100%;padding:8px 12px;border-radius:8px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;font-size:13px;cursor:pointer;outline:none;font-family:'Nunito Sans',sans-serif"
    ;[['manuel', 'À la main'], ['equitable', 'Équitablement'], ['m1', 'Au prorata du réalisé M-1'], ['presence', 'Selon les jours de présence']].forEach(function (o) { const op = doc.createElement('option'); op.value = o[0]; op.textContent = o[1]; if (o[0] === state.methode) op.selected = true; selM.appendChild(op) })
  selM.addEventListener('change', function () { state.methode = selM.value; renderObj() })
  gMode.appendChild(selM); rep.appendChild(gMode)
  const btnRep = doc.createElement('button'); btnRep.style.cssText = 'font-size:12px;font-weight:500;border:none;background:#53bda7;color:#fff;border-radius:7px;padding:8px 16px;cursor:pointer'; btnRep.textContent = 'Répartir'; btnRep.disabled = (state.methode === 'manuel'); if (btnRep.disabled) btnRep.style.opacity = '.5'; btnRep.addEventListener('click', repartir); rep.appendChild(btnRep)
  card.appendChild(rep)

  // Panneau présence
  if (state.methode === 'presence') {
    const users = []; const seen = {}; scopeRows().forEach(function (r) { if (!seen[r.id_user]) { seen[r.id_user] = 1; users.push({ id: r.id_user, nom: r._vendeur }) } })
    const pres = doc.createElement('div'); pres.style.cssText = 'background:#f5f8fc;border-radius:8px;padding:10px 12px;margin-bottom:12px'
    pres.innerHTML = '<div style="font-size:11px;color:#7a9cc4;margin-bottom:8px">Jours de présence (défaut : ' + joursOuvresMois(state.annee, state.mois) + ' j ouvrés)</div>'
    const w = doc.createElement('div'); w.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'
    users.forEach(function (u) { const chip = doc.createElement('div'); chip.style.cssText = 'display:flex;align-items:center;gap:6px;background:#fff;border:0.5px solid #eaf0f9;border-radius:8px;padding:4px 8px'; const nm = doc.createElement('span'); nm.style.cssText = 'font-size:11px;color:#4a6a8a'; nm.textContent = u.nom; const inp = numInput(state.presence[u.id] != null ? state.presence[u.id] : joursOuvresMois(state.annee, state.mois), 44); inp.style.padding = '3px 6px'; inp.addEventListener('input', function () { state.presence[u.id] = Math.max(0, parseInt(inp.value) || 0) }); chip.appendChild(nm); chip.appendChild(inp); w.appendChild(chip) })
    pres.appendChild(w); card.appendChild(pres)
  }

  // Balance + reconduire
  const bal = doc.createElement('div'); bal.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:12px'
  bal.innerHTML = '<div style="flex:1;height:8px;background:#f0f3f8;border-radius:8px;overflow:hidden"><div id="obj-balfill" style="height:100%;width:0;background:#dde2ea"></div></div><span id="obj-balpill" style="font-size:12px;font-weight:500;padding:3px 9px;border-radius:8px;white-space:nowrap;background:#f0f2f5;color:#8a96a8">—</span>'
  card.appendChild(bal)
  const act = doc.createElement('div'); act.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap'
  const rec = doc.createElement('button'); rec.className = 'obj-reconduire'; rec.style.cssText = 'font-size:11px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:6px;padding:5px 12px;cursor:pointer'; rec.textContent = 'Reconduire M-1'; rec.addEventListener('click', function () { reconduireM1Draft(rec) }); act.appendChild(rec)
  const dirty = isDirty()
  const status = doc.createElement('span'); status.style.cssText = 'margin-left:auto;font-size:11px;color:' + (dirty ? '#b8791a' : '#acc5e4'); status.textContent = dirty ? 'Modifications non enregistrées' : 'Tout est enregistré'; act.appendChild(status)
  const reset = doc.createElement('button'); reset.className = 'obj-reset'; reset.disabled = !dirty; reset.style.cssText = 'font-size:11px;border:0.5px solid #acc5e4;background:#fff;color:#2a5ea9;border-radius:6px;padding:5px 12px;cursor:' + (dirty ? 'pointer' : 'default') + ';opacity:' + (dirty ? '1' : '.5'); reset.textContent = 'Réinitialiser'; if (dirty) reset.addEventListener('click', resetDraft); act.appendChild(reset)
  const save = doc.createElement('button'); save.className = 'obj-save'; save.disabled = !dirty; save.style.cssText = 'font-size:12px;font-weight:500;border:none;background:#2a5ea9;color:#fff;border-radius:7px;padding:6px 14px;cursor:' + (dirty ? 'pointer' : 'default') + ';opacity:' + (dirty ? '1' : '.5'); save.textContent = 'Enregistrer les objectifs'; if (dirty) save.addEventListener('click', function () { saveDraft(save) }); act.appendChild(save)
  card.appendChild(act)
  return card
}
function updateBalanceBar() {
  const rd = doc, fill = rd.querySelector('#obj-balfill'), pill = rd.querySelector('#obj-balpill'); if (!fill || !pill) return
  const rows = scopeRows(), sum = rows.reduce(function (a, r) { return a + num(r.commandes) + (IS_TC ? num(r.pro) : 0) }, 0), target = state.cap ? capTotal() : 0
  fill.style.width = (target > 0 ? Math.min(100, Math.round(sum / target * 100)) : 0) + '%'
  let bg, col, fc, txt
  if (target === 0) { bg = '#f0f2f5'; col = '#8a96a8'; fc = '#dde2ea'; txt = 'fixez une cible' }
  else if (sum === target) { bg = '#e1f5ee'; col = '#085041'; fc = '#1d9e75'; txt = 'réparti ' + sum + ' / ' + target }
  else if (sum < target) { bg = '#e6f1fb'; col = '#0c447c'; fc = '#378add'; txt = 'reste ' + (target - sum) + ' · ' + sum + ' / ' + target }
  else { bg = '#faeeda'; col = '#633806'; fc = '#ef9f27'; txt = 'dépassement +' + (sum - target) + ' · ' + sum + ' / ' + target }
  fill.style.background = fc; pill.style.background = bg; pill.style.color = col; pill.textContent = txt
}

// --- édition cellule (brouillon, pas de PATCH) ---
function makeEditableCell(r, field, doc) {
  const td = doc.createElement('td')
  if (field.indexOf('vo_') === 0) { const kk = field.slice(3); td.style.cssText = 'padding:' + CELL_PAD + ';text-align:center;font-size:12px;font-weight:500;color:#3c8f7d;background:#f4fbf9;font-variant-numeric:tabular-nums'; td.title = 'Cible ' + (LIB_CIBLES[kk] || kk) + ' ' + tauxVo(r.id_site, kk) + ' % des commandes (Objectifs VO › Cibles)'; td.textContent = valK(r, field); return td }
  if (field === 'cde_total') { td.style.cssText = 'padding:' + CELL_PAD + ';text-align:center;font-size:12px;font-weight:700;color:#2a5ea9;background:#f5f8fc;font-variant-numeric:tabular-nums'; td.title = 'Particuliers + pro'; td.textContent = Math.round(valK(r, field)); return td }
  if (estDerive(field)) {
    const d = deriveDef(field), o = originalSnap[rowKey(r)], chg = o && num(o[field]) !== num(r[field])
    td.style.cssText = 'padding:' + CELL_PAD + ';text-align:center;font-size:12px;background:#f4fbf9;color:' + (chg ? '#2a5ea9' : '#3c8f7d') + ';font-weight:' + (chg ? '700' : '500') + ';font-variant-numeric:tabular-nums;white-space:nowrap'
    td.title = d.label + ' calculé : ' + (d.unite === '€' ? 'montant par commande' : 'taux') + ' de l’atelier ' + d.aide
    td.setAttribute('data-derive', field)
    td.textContent = fmtK(field, r[field]); return td
  }
  if (!kpiApplicable(r, field)) { td.style.cssText = 'padding:' + CELL_PAD + ';text-align:center;color:#acc5e4;font-size:12px'; td.title = 'Sans objet chez Lexus'; td.textContent = '—'; return td }
  if (!canEdit) { td.style.cssText = 'padding:' + CELL_PAD + ';text-align:center'; const s = doc.createElement('span'); s.style.cssText = 'color:#4a6a8a;font-size:12px'; s.textContent = r[field] || 0; td.appendChild(s); return td }
  td.style.cssText = 'padding:' + CELL_PAD + ';text-align:center;cursor:pointer'; td.className = 'obj-ed'; let editing = false, saut = false
  const dirty = function () { const o = originalSnap[rowKey(r)]; return o && num(o[field]) !== num(r[field]) }
  function span() { editing = false; td.innerHTML = ''; const s = doc.createElement('span'); s.style.cssText = 'font-size:12px;color:' + (dirty() ? '#2a5ea9' : '#4a6a8a') + ';font-weight:' + (dirty() ? '500' : '400'); s.textContent = r[field] || 0; td.appendChild(s); td.onmouseenter = function () { td.style.background = '#f5f8fc' }; td.onmouseleave = function () { td.style.background = '' } }
  function editor() {
    editing = true; td.onmouseenter = null; td.onmouseleave = null; td.innerHTML = ''; td.style.background = '#f0f6ff'; const i = doc.createElement('input'); i.type = 'text'; i.value = r[field] || 0; i.style.cssText = 'width:48px;text-align:center;border:none;border-bottom:1.5px solid #2a5ea9;background:transparent;font-size:12px;color:#2a5ea9;outline:none;padding:0'; td.appendChild(i); i.focus(); i.select()
    // Une commande, un Kinto ou un Arval qui change : les objectifs calculés de la ligne suivent.
    function suivre() { if (BASES_DERIVES.indexOf(field) >= 0) appliquerDerives([r]) }
    function val() { r[field] = parseInt(i.value) || 0; suivre(); state._saveMsg = null; renderObj() }
    i.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        // Tabulation : la valeur est gardée, la cellule voisine s'ouvre ; le
        // tableau n'est recalculé (totaux) qu'à la sortie de la saisie.
        e.preventDefault(); saut = true
        r[field] = parseInt(i.value) || 0; suivre(); state._saveMsg = null
        majDerivesLigne(td, r)
        const tbl = td.closest('table'); const cells = tbl ? Array.prototype.slice.call(tbl.querySelectorAll('td.obj-ed')) : []
        const idx = cells.indexOf(td); const next = cells[idx + (e.shiftKey ? -1 : 1)]
        td.style.background = ''; span(); saut = false
        try { updateBalanceBar() } catch (er) { }
        if (next) next.click(); else renderObj()
        return
      }
      if (e.key === 'Enter') val(); if (e.key === 'Escape') { td.style.background = ''; span() } })
    i.addEventListener('blur', function () { if (saut || !editing) return; td.style.background = ''; if (String(parseInt(i.value) || 0) !== String(r[field] || 0)) val(); else span() })
  }
  span(); td.addEventListener('click', function () { if (!editing) editor() }); return td
}

// --- arbre périmètre ---
// Densité du tableau : resserrée sur le profil Team Colin (7 colonnes chiffrées).
const CELL_PAD = IS_TC ? '3px 3px' : '6px 8px'
const COL_W = IS_TC ? '58px' : '90px'
const COL_W_EUR = '74px'   // accessoires : montant en euros
const COL0_W = IS_TC ? 190 : 230
function colW(k) { return k === 'accessoires' ? COL_W_EUR : COL_W }
function aggNew() { const a = { _n: 0, _lexN: 0 }; GKEYS.forEach(function (k) { a[k.k] = 0 }); return a }
function aggAdd(a, r) { a._n++; if (estLexus(r)) a._lexN++; GKEYS.forEach(function (k) { a[k.k] += valK(r, k.k) }) }
function aggLexus(a) { return KPI_TOYOTA_SEUL.length > 0 && a && a._n > 0 && a._lexN === a._n }
function buildTree(rows) {
  const R = {}
  rows.forEach(function (r) { const rk = r._reseau, ak = r._affaire, sk = String(r.id_site), tk = (String(r.vn_vo).toUpperCase() || '—'), vk = String(r.id_user); if (!R[rk]) R[rk] = { label: rk, agg: aggNew(), aff: {} }; aggAdd(R[rk].agg, r); const A = R[rk].aff; if (!A[ak]) A[ak] = { label: ak, agg: aggNew(), sites: {} }; aggAdd(A[ak].agg, r); const S = A[ak].sites; if (!S[sk]) S[sk] = { label: r._site, id_site: r.id_site, agg: aggNew(), types: {} }; aggAdd(S[sk].agg, r); const T = S[sk].types; if (!T[tk]) T[tk] = { label: tk, agg: aggNew(), vend: {} }; aggAdd(T[tk].agg, r); const V = T[tk].vend; if (!V[vk]) V[vk] = { label: r._vendeur, id_user: r.id_user, agg: aggNew(), rows: [] }; aggAdd(V[vk].agg, r); V[vk].rows.push(r) })
  const TORD = { VN: 0, VO: 1, VNVO: 2 }
  return Object.keys(R).sort(byFr).map(function (rk) { const Rn = R[rk]; Rn.affaires = Object.keys(Rn.aff).sort(byFr).map(function (ak) { const An = Rn.aff[ak]; An.sitesArr = Object.keys(An.sites).sort(function (a, b) { return byFr(An.sites[a].label, An.sites[b].label) }).map(function (sk) { const Sn = An.sites[sk]; Sn.typesArr = Object.keys(Sn.types).sort(function (a, b) { return (TORD[a] == null ? 9 : TORD[a]) - (TORD[b] == null ? 9 : TORD[b]) }).map(function (tk) { const Tn = Sn.types[tk]; Tn.vendArr = Object.keys(Tn.vend).sort(function (a, b) { return byFr(Tn.vend[a].label, Tn.vend[b].label) }).map(function (vk) { return Tn.vend[vk] }); return Tn }); return Sn }); return An }); return Rn })
}
function isOpen(k, d) { return state.expanded[k] === undefined ? d : state.expanded[k] }
function selEquals(level, o) { const s = state.sel; if (!s || s.level !== level) return false; if (level === 'reseau') return s.reseau === o.reseau; if (level === 'affaire') return s.reseau === o.reseau && s.affaire === o.affaire; if (level === 'site') return String(s.id_site) === String(o.id_site); if (level === 'sitetype') return String(s.id_site) === String(o.id_site) && s.type === o.type; return false }
function setSel(o) { if (selEquals(o.level, o)) state.sel = { level: 'all', reseau: null, affaire: null, id_site: null, type: null, label: 'Tout le périmètre' }; else state.sel = { level: o.level, reseau: o.reseau || null, affaire: o.affaire || null, id_site: o.id_site || null, type: o.type || null, label: o.label }; state.cap = null; state.methode = 'manuel'; renderObj() }

// --- vue fiches (MOBILE) : filtre site + sections VN/VO + édition ---
function renderCards(rootEl, doc) {
  var allRows = visibleRows()
  if (!allRows.length) { const m = doc.createElement('div'); m.style.cssText = 'text-align:center;padding:30px;color:#9bb3d1;font-size:13px;font-style:italic'; m.textContent = 'Aucun objectif pour cette période.'; rootEl.appendChild(m); return }

  window.__objCardF = window.__objCardF || { site: '__all', type: '__all' }
  var F = window.__objCardF

  // listes distinctes pour les filtres
  var sites = [], seen = {}
  allRows.forEach(function (r) { var s = r._site || ''; if (s && !seen[s]) { seen[s] = 1; sites.push(s) } })
  sites.sort(byFr)
  var hasVN = allRows.some(function (r) { return String(r.vn_vo || '').toUpperCase() === 'VN' })
  var hasVO = allRows.some(function (r) { return String(r.vn_vo || '').toUpperCase() === 'VO' })
  if (F.site !== '__all' && sites.indexOf(F.site) === -1) F.site = '__all'
  if (F.type !== '__all' && !((F.type === 'VN' && hasVN) || (F.type === 'VO' && hasVO))) F.type = '__all'

  // barre de filtres
  var bar = doc.createElement('div'); bar.style.cssText = 'display:flex;gap:8px;margin-bottom:14px'
  function mkSel(opts, val, on) {
    var s = doc.createElement('select')
    s.style.cssText = "flex:1;min-width:0;padding:9px 11px;border:0.5px solid #acc5e4;border-radius:10px;background:#fff;font-size:13px;color:#2a5ea9;font-family:'Nunito Sans',sans-serif;outline:none"
    opts.forEach(function (o) { var op = doc.createElement('option'); op.value = o.v; op.textContent = o.t; if (o.v === val) op.selected = true; s.appendChild(op) })
    s.addEventListener('change', function () { on(s.value); paint() })
    return s
  }
  bar.appendChild(mkSel([{ v: '__all', t: 'Tous les sites' }].concat(sites.map(function (s) { return { v: s, t: s } })), F.site, function (v) { F.site = v }))
  rootEl.appendChild(bar)

  // conteneur des cartes (redessiné par paint())
  var list = doc.createElement('div'); list.className = 'obj-cards'; rootEl.appendChild(list)

  // bouton enregistrer (édition)
  var saveBtn = null
  if (canEdit) {
    saveBtn = doc.createElement('button'); saveBtn.className = 'obj-save'
    saveBtn.style.cssText = 'margin-top:16px;width:100%;font-size:15px;font-weight:600;border:none;background:#2a5ea9;color:#fff;border-radius:12px;padding:14px;cursor:pointer;font-family:inherit'
    saveBtn.textContent = 'Enregistrer les objectifs'
    saveBtn.addEventListener('click', function () { saveDraft(saveBtn) })
  }

  function paint() {
    list.innerHTML = ''
    var rows = allRows.filter(function (r) {
      if (F.site !== '__all' && (r._site || '') !== F.site) return false
      if (F.type !== '__all' && String(r.vn_vo || '').toUpperCase() !== F.type) return false
      return true
    })
    if (!rows.length) { const e = doc.createElement('div'); e.style.cssText = 'text-align:center;padding:24px;color:#9bb3d1;font-size:13px;font-style:italic'; e.textContent = 'Aucun vendeur pour ce filtre.'; list.appendChild(e); return }
    rows.sort(function (a, b) { return byFr(a._site || '', b._site || '') || String(a.vn_vo || '').toUpperCase().localeCompare(String(b.vn_vo || '').toUpperCase()) || byFr(a._vendeur || '', b._vendeur || '') })
    var curSite = null, curType = null
    rows.forEach(function (r) {
      var t = String(r.vn_vo || '').toUpperCase()
      if (r._site !== curSite) {
        curSite = r._site; curType = null
        const sh = doc.createElement('div'); sh.style.cssText = 'font-size:14px;font-weight:600;color:#1c2b45;margin:18px 0 6px;padding-bottom:6px;border-bottom:2px solid #eaf0f9'; sh.textContent = curSite || ''; list.appendChild(sh)
      }
      if (t !== curType) {
        curType = t
        const th = doc.createElement('div'); th.style.cssText = 'display:inline-block;font-size:11px;font-weight:600;color:#2a5ea9;background:#eef3fb;padding:3px 10px;border-radius:20px;margin:10px 0 4px'; th.textContent = 'Objectifs ' + (t || '—'); list.appendChild(th)
      }
      const card = doc.createElement('div'); card.className = 'obj-card'; card.style.cssText = 'background:#fff;border:0.5px solid #e7eef8;border-radius:12px;margin-bottom:10px;overflow:hidden;box-shadow:0 1px 3px rgba(28,43,69,0.06)'
      const head = doc.createElement('div'); head.style.cssText = 'background:#2a5ea9;color:#fff;padding:9px 14px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap'
      const nm = doc.createElement('span'); nm.style.cssText = 'font-size:14px;font-weight:700'; nm.textContent = r._vendeur || ('Vendeur ' + r.id_user); head.appendChild(nm)
      if (r.marque) { const mq = doc.createElement('span'); mq.style.cssText = 'font-size:11px;color:#bcd3ef;font-weight:500'; mq.textContent = r.marque; head.appendChild(mq) }
      card.appendChild(head)
      const body = doc.createElement('div'); body.style.cssText = 'padding:2px 14px 6px'
      GKEYS.filter(function (k) { return kpiApplicable(r, k.k) }).forEach(function (k, gi) {
        const line = doc.createElement('div'); line.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:5px 0' + (gi ? ';border-top:0.5px solid #f1f5fb' : '')
        const lab = doc.createElement('span'); lab.style.cssText = 'font-size:13px;color:#4a6a8a'; lab.textContent = k.label; line.appendChild(lab)
        if (k.calc) {
          const val = doc.createElement('span'); val.className = k.derive ? ('obj-card-d obj-card-d-' + k.k) : 'obj-card-total'; val.style.cssText = 'font-size:16px;font-weight:700;color:' + (k.derive ? '#3c8f7d' : '#2a5ea9'); val.textContent = fmtK(k.k, valK(r, k.k)); line.appendChild(val)
        } else if (canEdit) {
          const inp = doc.createElement('input'); inp.type = 'number'; inp.inputMode = 'numeric'; inp.min = '0'; inp.step = '1'; inp.value = (r[k.k] == null ? 0 : r[k.k])
          inp.style.cssText = 'width:74px;text-align:right;padding:6px 9px;border:0.5px solid #cfe0f2;border-radius:8px;font-size:15px;color:#2a5ea9;font-weight:600;outline:none;font-family:inherit'
          inp.addEventListener('focus', function () { inp.select() })
          inp.addEventListener('input', function () { r[k.k] = parseInt(inp.value) || 0; if (BASES_DERIVES.indexOf(k.k) >= 0) appliquerDerives([r]); state._saveMsg = null; try { const t = card.querySelector('.obj-card-total'); if (t) t.textContent = Math.round(valK(r, 'cde_total')); DERIVES.forEach(function (d) { const e = card.querySelector('.obj-card-d-' + d.k); if (e) e.textContent = fmtK(d.k, r[d.k]) }); updateBalanceBar() } catch (e) { } })
          line.appendChild(inp)
        } else {
          const val = doc.createElement('span'); val.style.cssText = 'font-size:16px;font-weight:600;color:#2a5ea9'; val.textContent = fmtK(k.k, valK(r, k.k)); line.appendChild(val)
        }
        body.appendChild(line)
      })
      card.appendChild(body)
      list.appendChild(card)
    })
  }
  paint()
  if (saveBtn) rootEl.appendChild(saveBtn)
}

function renderTree(rootEl, doc) {
  if ((doc.documentElement.clientWidth || (doc.defaultView || window).innerWidth) <= 767) return renderCards(rootEl, doc)
  const rows = visibleRows()
  if (!rows.length) { const m = doc.createElement('div'); m.style.cssText = 'text-align:center;padding:30px;color:#7a9cc4;font-size:12px;font-style:italic'; m.textContent = 'Aucun objectif pour cette période.'; rootEl.appendChild(m); return }
  const tree = buildTree(rows)
  const COLS = colonnesPour(GKEYS, rows)
  const nbSites = tree.reduce(function (s, R) { return s + R.affaires.reduce(function (x, A) { return x + A.sitesArr.length }, 0) }, 0)
  const sitesDef = nbSites <= 3, oneR = tree.length === 1
  const table = doc.createElement('table'); table.className = 'obj-tree'; table.style.cssText = 'width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed'
  const cg = doc.createElement('colgroup');[COL0_W + 'px'].concat(COLS.map(function (k) { return colW(k.k) })).forEach(function (w) { const c = doc.createElement('col'); c.style.width = w; cg.appendChild(c) }); table.appendChild(cg)
  const th = doc.createElement('thead'), hr = doc.createElement('tr'); hr.style.cssText = 'background:#2a5ea9'
  // Ligne de groupes (Team Colin) : Commandes · Mix · Calculés par taux.
  if (COLS.some(function (k) { return k.grp })) {
    const gr = doc.createElement('tr'); const g0 = doc.createElement('th'); g0.style.cssText = 'padding:0'; gr.appendChild(g0)
    const grps = []; COLS.forEach(function (k) { const last = grps[grps.length - 1]; if (last && last.nom === k.grp) last.n++; else grps.push({ nom: k.grp || '', n: 1 }) })
    grps.forEach(function (g) {
      const e = doc.createElement('th'); e.colSpan = g.n
      const der = g.nom === 'Calculés par taux'
      e.style.cssText = 'padding:3px 2px 4px;font-size:10px;font-weight:600;text-align:center;letter-spacing:.3px;text-transform:uppercase;color:' + (der ? '#3c8f7d' : '#7a9cc4') + ';border-bottom:2px solid ' + (der ? '#53bda7' : '#acc5e4')
      e.textContent = g.nom; gr.appendChild(e)
    })
    th.appendChild(gr)
  }
    ;['Périmètre'].concat(COLS.map(function (k) { return k.label })).forEach(function (h, i, arr) { const e = doc.createElement('th'); const kd = i > 0 && COLS[i - 1].derive; e.style.cssText = 'color:#fff;font-weight:' + (kd ? '600' : '400') + ';padding:6px ' + (IS_TC ? '3px' : '8px') + ';white-space:nowrap;background:' + (kd ? '#53bda7' : 'transparent') + ';text-align:' + (i === 0 ? 'left' : 'center') + ';font-size:10px'; if (i === 0) e.style.borderRadius = '5px 0 0 5px'; if (i === arr.length - 1) e.style.borderRadius = '0 5px 5px 0'; e.textContent = h; hr.appendChild(e) })
  th.appendChild(hr); table.appendChild(th)
  const tb = doc.createElement('tbody'); table.appendChild(tb)
  function caret(open, key) { const c = doc.createElement('span'); c.textContent = open ? '▾ ' : '▸ '; c.style.cssText = 'color:#7a9cc4;cursor:pointer'; c.addEventListener('click', function (e) { e.stopPropagation(); state.expanded[key] = !open; renderObj() }); return c }
  function sumTd(v, col, wt, k) { const td = doc.createElement('td'); td.style.cssText = 'padding:' + CELL_PAD + ';text-align:center;font-size:12px;color:' + col + ';font-weight:' + wt + ';font-variant-numeric:tabular-nums;white-space:nowrap' + (estDerive(k) ? ';background:#f4fbf9' : ''); td.textContent = fmtK(k, v); return td }
  // Cellule d'agrégat : « — » pour VU / Arval sur un nœud entièrement Lexus.
  function aggTd(agg, k, col, wt) { if (KPI_TOYOTA_SEUL.indexOf(k) >= 0 && aggLexus(agg)) { const td = sumTd(0, '#acc5e4', 400); td.textContent = '—'; td.title = 'Sans objet chez Lexus'; return td } return sumTd(agg[k], col, wt, k) }
  function aggRow(label, key, agg, bg, pad, col, wt, open, selObj) {
    const tr = doc.createElement('tr'); tr.style.cssText = 'border-bottom:0.5px solid #eaf0f9;background:' + (selObj && selEquals(selObj.level, selObj) ? '#dde9f7' : bg) + ';cursor:pointer'
    const td0 = doc.createElement('td'); td0.style.cssText = 'padding:' + CELL_PAD + ';padding-left:' + pad + 'px;font-size:12px;color:' + col + ';font-weight:' + wt + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis'
    td0.appendChild(caret(open, key)); td0.appendChild(doc.createTextNode(label)); tr.appendChild(td0)
    COLS.forEach(function (k) { tr.appendChild(aggTd(agg, k.k, col, wt)) })
    if (selObj) tr.addEventListener('click', function () { if (selObj.level === 'site') state.expanded[key] = true; setSel(selObj) })
    tb.appendChild(tr)
  }
  function leaf(r, main, sub, pad) {
    const tr = doc.createElement('tr'); tr.style.cssText = 'border-bottom:0.5px solid #eaf0f9;background:#fff'
    const td0 = doc.createElement('td'); td0.style.cssText = 'padding:' + CELL_PAD + ';padding-left:' + pad + 'px;overflow:hidden'
    const m = doc.createElement('div'); m.style.cssText = 'font-size:12px;color:#2a5ea9;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'; m.textContent = main; td0.appendChild(m)
    if (sub) { const s = doc.createElement('div'); s.style.cssText = 'font-size:10px;color:#acc5e4;margin-top:1px'; s.textContent = sub; td0.appendChild(s) }
    tr.appendChild(td0); COLS.forEach(function (k) { tr.appendChild(makeEditableCell(r, k.k, doc)) }); tb.appendChild(tr)
  }
  function marqueSub(r) { let s = r.marque || ''; if (realOk) { const m1 = realiseCommandesM1(r.id_user); s += (s ? ' · ' : '') + 'M-1 ' + Math.round(m1) + ' cmd' } return s }
  function typeRow(T, key, open, site) {
    const label = T.label, isVN = label === 'VN', isVO = label === 'VO'
    const selObj = { level: 'sitetype', id_site: site.id_site, type: label, label: label + ' — ' + site.label }
    const sel = selEquals('sitetype', selObj)
    const tr = doc.createElement('tr'); tr.style.cssText = 'border-bottom:0.5px solid #eaf0f9;background:' + (sel ? '#dde9f7' : '#fbfdff') + ';cursor:pointer'
    const td0 = doc.createElement('td'); td0.style.cssText = 'padding:' + CELL_PAD + ';padding-left:60px;white-space:nowrap;overflow:hidden'
    td0.appendChild(caret(open, key))
    const chip = doc.createElement('span'); chip.textContent = 'Objectifs ' + label
    chip.style.cssText = 'display:inline-block;padding:2px 9px;border-radius:6px;font-size:11px;font-weight:500;background:' + (isVN ? '#e1f5ee' : (isVO ? '#faeeda' : '#e6f1fb')) + ';color:' + (isVN ? '#085041' : (isVO ? '#633806' : '#0c447c'))
    td0.appendChild(chip); tr.appendChild(td0)
    COLS.forEach(function (k) { tr.appendChild(aggTd(T.agg, k.k, '#7a9cc4', 500)) })
    tr.addEventListener('click', function () { state.expanded[key] = true; setSel(selObj) })
    tb.appendChild(tr)
  }
  function vendeurNode(V, sKey, vPad, mPad) {
    if (V.rows.length === 1) { leaf(V.rows[0], V.label, marqueSub(V.rows[0]), vPad); return }
    const vKey = sKey + '|v:' + V.id_user, vOpen = isOpen(vKey, true)
    const tr = doc.createElement('tr'); tr.style.cssText = 'border-bottom:0.5px solid #eaf0f9;background:#fff'
    const td0 = doc.createElement('td'); td0.style.cssText = 'padding:' + CELL_PAD + ';padding-left:' + vPad + 'px;font-size:12px;color:#4a6a8a;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'
    td0.appendChild(caret(vOpen, vKey)); td0.appendChild(doc.createTextNode(V.label + (realOk ? '  ·  M-1 ' + Math.round(realiseCommandesM1(V.id_user)) + ' cmd' : ''))); tr.appendChild(td0)
    COLS.forEach(function (k) { tr.appendChild(aggTd(V.agg, k.k, '#4a6a8a', 500)) }); tb.appendChild(tr)
    if (vOpen) V.rows.forEach(function (r) { leaf(r, r.marque || '—', null, mPad) })
  }
  tree.forEach(function (R) {
    const rKey = 'r:' + R.label, rOpen = oneR ? true : isOpen(rKey, true)
    if (!oneR) aggRow(R.label, rKey, R.agg, '#f5f8fc', 12, '#2a5ea9', 500, rOpen, { level: 'reseau', reseau: R.label, label: R.label })
    if (!rOpen) return
    const oneA = R.affaires.length === 1
    R.affaires.forEach(function (A) {
      const aKey = rKey + '|a:' + A.label, aOpen = oneA ? true : isOpen(aKey, true)
      if (!oneA) aggRow(A.label, aKey, A.agg, '#fafbfd', 28, '#2a5ea9', 500, aOpen, { level: 'affaire', reseau: R.label, affaire: A.label, label: A.label })
      if (!aOpen) return
      A.sitesArr.forEach(function (S) {
        const sKey = aKey + '|s:' + S.id_site, sOpen = isOpen(sKey, sitesDef)
        aggRow(S.label, sKey, S.agg, '#ffffff', 44, '#4a6a8a', 500, sOpen, { level: 'site', id_site: S.id_site, label: S.label })
        if (!sOpen) return
        const oneT = S.typesArr.length === 1
        S.typesArr.forEach(function (T) {
          const tKey = sKey + '|t:' + T.label, tOpen = oneT ? true : isOpen(tKey, true)
          if (!oneT) typeRow(T, tKey, tOpen, S)
          if (!tOpen) return
          const vPad = oneT ? 62 : 76, mPad = oneT ? 82 : 92
          T.vendArr.forEach(function (V) { vendeurNode(V, sKey + '|t:' + T.label, vPad, mPad) })
        })
      })
    })
  })
  const tot = aggNew(); rows.forEach(function (r) { aggAdd(tot, r) })
  const ft = doc.createElement('tfoot'), tr = doc.createElement('tr'); tr.style.cssText = 'background:#f5f8fc;border-top:1px solid #eaf0f9'
  const td0 = doc.createElement('td'); td0.style.cssText = 'padding:7px 8px;color:#2a5ea9;font-weight:500;font-size:12px'; td0.textContent = 'Total — ' + (state.vnvo === 'VNVO' ? 'VN + VO' : state.vnvo); tr.appendChild(td0)
  COLS.forEach(function (k) { tr.appendChild(aggTd(tot, k.k, '#2a5ea9', 500)) }); ft.appendChild(tr); table.appendChild(ft)
  table.style.display = 'table'
  table.style.minWidth = (COL0_W + COLS.reduce(function (a, k) { return a + parseInt(colW(k.k)) }, 0) + 20) + 'px'
  const objScroll = doc.createElement('div')
  objScroll.style.cssText = 'overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%'
  objScroll.appendChild(table)
  rootEl.appendChild(objScroll)
}

// --- vue vendeur ---
function aggObjectif(f) { return visibleRows().reduce(function (a, r) { return a + valK(r, f) }, 0) }
function renderVendeur(rootEl, doc) {
  const rows = visibleRows()
  if (!rows.length) { const m = doc.createElement('div'); m.style.cssText = 'text-align:center;padding:30px;color:#7a9cc4;font-size:12px;font-style:italic'; m.textContent = 'Aucun objectif pour cette période.'; rootEl.appendChild(m); return }
  const prorata = prorataFor(state.annee, state.mois)
  const deb = new Date(state.annee, state.mois - 1, 1), fin = new Date(state.annee, state.mois, 0); let cap = fin; const t = new Date(); if (t < cap) cap = t; if (cap < deb) cap = deb
  const ec = joursOuvres(deb, cap), tot = joursOuvres(deb, fin), jr = joursOuvresRestants(state.annee, state.mois)
  const hero = doc.createElement('div'); hero.className = 'obj-hero'; hero.style.cssText = 'background:#fff;border:0.5px solid #eaf0f9;border-radius:12px;padding:16px 18px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px'
  const l = doc.createElement('div'); l.innerHTML = '<div style="font-size:15px;font-weight:500;color:#2a5ea9">Mon mois — ' + MOIS_NOMS[state.mois - 1] + ' ' + state.annee + '</div><div style="font-size:13px;color:#7a9cc4">' + Math.round(ec) + ' jours ouvrés écoulés sur ' + Math.round(tot) + ' · ' + Math.round(prorata * 100) + ' % du mois</div>'; hero.appendChild(l)
  if (!realOk) { const w = doc.createElement('span'); w.style.cssText = 'font-size:12px;font-weight:500;padding:3px 9px;border-radius:8px;background:#faeeda;color:#633806'; w.textContent = 'réalisé indisponible'; hero.appendChild(w) }
  rootEl.appendChild(hero)
  const grid = doc.createElement('div'); grid.className = 'obj-cards'; grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px'
  for (const kp of colonnesPour(KPIS_SUIVI, rows)) {
    const obj = aggObjectif(kp.k), real = realOk ? (kp.k === 'cde_total' ? realiseFor(realCur, myId, REAL_FIELDS.commandes) + realiseFor(realCur, myId, REAL_FIELDS.pro) : realiseFor(realCur, myId, REAL_FIELDS[kp.k])) : 0, pct = obj > 0 ? Math.round(real / obj * 100) : 0, ps = paceStyle(real, obj, prorata), reste = Math.max(0, obj - real)
    let cad
    if (obj <= 0) cad = 'pas d\u2019objectif fixé'
    else if (reste <= 0) cad = 'objectif atteint'
    else if (jr <= 0) cad = 'mois terminé · ' + (kp.euro ? fmtEur(reste) : reste) + ' restant' + (reste > 1 && !kp.euro ? 's' : '')
    else if (kp.euro) cad = 'reste ' + fmtEur(reste) + ' en ' + jr + ' j ouvrés'
    else cad = 'reste ' + reste + ' en ' + jr + ' j ouvrés ≈ 1 tous les ' + (Math.round(jr / reste * 10) / 10) + ' j'
    const card = doc.createElement('div'); card.className = 'obj-card'; card.style.cssText = 'background:#f5f8fc;border-radius:10px;padding:14px 16px'; const tick = Math.round(prorata * 100)
    card.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><span style="font-size:11px;color:#7a9cc4;text-transform:uppercase;letter-spacing:.4px">' + kp.label + '</span><span style="font-size:12px;font-weight:500;padding:3px 9px;border-radius:8px;background:' + ps.bg + ';color:' + ps.col + '">' + (realOk ? ps.txt : '—') + '</span></div><div style="display:flex;align-items:baseline;gap:6px;margin-bottom:10px"><span style="font-size:24px;font-weight:500;color:#2a5ea9">' + (realOk ? fmtK(kp.k, real) : '—') + '</span><span style="font-size:14px;color:#7a9cc4">/ ' + fmtK(kp.k, obj) + '</span></div><div style="position:relative;height:6px;background:#fff;border:0.5px solid #eaf0f9;border-radius:8px;overflow:hidden;margin-bottom:6px"><div style="height:100%;width:' + Math.min(100, pct) + '%;background:' + ps.bar + '"></div><div style="position:absolute;top:-2px;bottom:-2px;left:' + tick + '%;width:2px;background:#2a5ea9"></div></div><div style="font-size:11px;color:#4a6a8a">' + cad + '</div>'
    grid.appendChild(card)
  }
  rootEl.appendChild(grid)
  const cj = IS_TC ? 0 : aggObjectif('contacts_jour')
  if (cj > 0) { const ref = doc.createElement('div'); ref.style.cssText = 'background:#fff;border:0.5px solid #eaf0f9;border-radius:10px;padding:12px 16px;margin-top:12px;display:flex;align-items:center;justify-content:space-between'; ref.innerHTML = '<span style="font-size:12px;color:#7a9cc4">Objectif de contacts par jour</span><span style="font-size:18px;font-weight:500;color:#2a5ea9">' + Math.round(cj) + ' / jour</span>'; rootEl.appendChild(ref) }
  const note = doc.createElement('div'); note.style.cssText = 'font-size:11px;color:#acc5e4;margin-top:12px;text-align:center'; note.textContent = 'Le trait bleu sur chaque barre marque le rythme attendu au prorata du mois.'; rootEl.appendChild(note)
}

// --- render ---
function renderObj() {
  const rootEl = __anchor; if (!rootEl) return
  rootEl.innerHTML = ''; rootEl.appendChild(makeSelectors(doc))
  if (loading) { const m = doc.createElement('div'); m.style.cssText = 'text-align:center;padding:30px;color:#7a9cc4;font-size:12px;font-style:italic'; m.textContent = 'Chargement des objectifs…'; rootEl.appendChild(m); return }
  if (isVendeur) { renderVendeur(rootEl, doc); return }
  if (IS_TC && state.onglet === 'VO' && state.voSous === 'facturation') { renderFacturationVo(rootEl, doc); return }
  if (IS_TC && state.onglet === 'VO' && state.voSous === 'cibles') { renderCiblesVo(rootEl, doc); return }
  if (canEdit) { const db = makeDirtyBar(doc); if (db) rootEl.appendChild(db) }
  if (canEdit && visibleRows().length && (doc.documentElement.clientWidth || (doc.defaultView || window).innerWidth) > 767) rootEl.appendChild(makeAtelier(doc))
  renderTree(rootEl, doc)
  if (canEdit) setTimeout(updateBalanceBar, 0)
}

// --- boot ---
async function boot() {
  appliquerOnglet()
  loading = true; renderObj()
  try {
    await loadPerimeter();
    await chargerVo();
    const ymCur = ymOf(state.annee, state.mois), ymPrev = prevYM(state.annee, state.mois).ym
    // fetchHierarchy n'est plus appelée : les noms viennent de la vue d'objectifs.
    const tasks = [fetchObjectifs(), fetchRealise(ymCur)]
    if (canEdit) tasks.push(fetchRealise(ymPrev))
    const out = await Promise.all(tasks)
    data = out[0]
    // Pas d'objectifs pour les grands comptes : on les sort de la saisie.
    if (IS_TC) data = data.filter(r => (r.segment || 'reseau') !== 'grand_compte')
    const rc = out[1]; realCur = rc.map; realOk = rc.ok
    if (out[2]) realM1 = out[2].map || {}
    siteMeta = {}; userMeta = {}; const h = out[3]; if (h) { siteMeta = h.sites || {}; userMeta = h.users || {} }
    enrichRows(); snapshot(); state.cap = null
    // Mois dont les objectifs calculés n'ont jamais été posés (tous à zéro alors
    // que des commandes sont fixées) : on les calcule avec les taux pré-remplis
    // et le bandeau invite à enregistrer. Rien n'est écrit sans le clic.
    state._autoDerive = false
    if (IS_TC && canEdit && DERIVES.length) {
      const sc = scopeRows()
      const aCdes = sc.some(function (r) { return baseTot(r) > 0 })
      const vides = sc.every(function (r) { return DERIVES.every(function (d) { return num(r[d.k]) === 0 }) })
      if (aCdes && vides) { appliquerDerives(sc); state._autoDerive = isDirty() }
    }
  } catch (e) { console.error('Erreur boot objectifs:', e); data = []; realCur = {}; realM1 = {}; realOk = false; siteMeta = {}; userMeta = {}; originalSnap = {} }
  finally { loading = false; renderObj() }
}
window.__renderObj = renderObj; window.__objBoot = boot
boot();

// --- Bascule auto fiches/tableau (chargement, redimensionnement, rotation) ---
; (function () {
  try {
    var d = doc;
    var w = d.defaultView || window;
    if (window.__objResizeObs && window.__objResizeObs.disconnect) { try { window.__objResizeObs.disconnect(); } catch (e) { } window.__objResizeObs = null; }
    if (window.__objBp) { w.removeEventListener('resize', window.__objBp); }
    var last = null;
    window.__objBp = function () {
      var m = (d.documentElement.clientWidth || w.innerWidth) <= 767;
      if (m !== last) { last = m; if (window.__renderObj) window.__renderObj(); }
    };
    w.addEventListener('resize', window.__objBp);
    setTimeout(function () { if (window.__renderObj) window.__renderObj(); }, 60);
    setTimeout(function () { if (window.__renderObj) window.__renderObj(); }, 400);
  } catch (e) { }
})();
  }
});
