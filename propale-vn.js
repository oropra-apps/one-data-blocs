// ============================================================================
//  propale-vn.js — Fiche commande / simulation BACS (One Data)
//  v9 (09/12/2026) : visuel véhicule robuste (560 px, secours même modèle,
//    cadre explicite si Toyota ne sert aucune image).
//  v8 (09/12/2026) : refonte. La fiche se lit autour des trois composantes
//    d'une vente — qui achète, qui vend, ce qui est vendu — puis le suivi de la
//    commande (simulation → commande → TFR → AMC → livraison → facture DMS),
//    le détail du prix LIGNE À LIGNE tel que BACS le porte (véhicule, teinte,
//    options, accessoires, garanties, campagnes nommées avec leur code de
//    remise, malus, débours) et, à droite, le reste à payer, le financement,
//    la reprise et le code AMC. Vert pour le VN, orange pour le VO (VD/VK
//    compris). Une seule lecture : la fonction SQL propale_fiche (Team Colin),
//    plus bacs_simulation_vehicule pour le visuel. Aucune écriture, aucun
//    recalcul de barème : BACS reste le configurateur.
//    Sans lignes BACS lues (simulation pas encore relue), la fiche retombe sur
//    les remises et le total de la proposition, et le dit.
//  v7 et avant : vue « reflet » configuration_vn + PROPALE_BDC.
// ============================================================================
(function () {
  'use strict';
  window.oropraPropaleVN = {
  async mount(__anchor, ctx) {

  const BACS_DOMAIN = 'toyota-france.my.site.com';
  const VAR_ID_PROPALE      = 'aac565e9-ad32-4f81-bf8d-adb611322e62';
  const VAR_SELECTED_CLIENT = '55490583-c88b-4748-916e-4d203db07742';
  const PAGE_FICHE_ID = '259f1951-a2d4-4b90-ac83-0b3febe1d4ec';
  const PATH_FICHE_CLIENT = '/fr/fiche-client';

  const supa   = () => ctx.supabase;
  const getVar = id => { try { return wwLib.wwVariable.getValue(id); } catch (e) { return null; } };
  const setVar = (id, v) => { try { wwLib.wwVariable.updateValue(id, v); } catch (e) {} };

  const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
  const has = v => v !== null && v !== undefined && v !== '';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const eur = v => num(v).toLocaleString('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' €';
  const eur0 = v => num(v).toLocaleString('fr-FR', {maximumFractionDigits:0}) + ' €';
  const pct = v => num(v).toLocaleString('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' %';
  const TZ = 'Europe/Paris';
  const asDate = d => { if (!d) return null; const s = String(d); const x = new Date(/^\d{4}-\d{2}-\d{2}$/.test(s) ? s + 'T12:00:00' : s); return isNaN(x) ? null : x; };
  const jj = d => { const x = asDate(d); return x ? x.toLocaleDateString('fr-FR', {timeZone:TZ, day:'2-digit', month:'2-digit'}) : ''; };
  const jjaa = d => { const x = asDate(d); return x ? x.toLocaleDateString('fr-FR', {timeZone:TZ}) : ''; };
  const hh = d => { const s = String(d || ''); if (!/T\d{2}:\d{2}/.test(s)) return ''; const x = asDate(s); return x ? x.toLocaleTimeString('fr-FR', {timeZone:TZ, hour:'2-digit', minute:'2-digit'}) : ''; };
  const jjhh = d => [jj(d), hh(d)].filter(Boolean).join(' · ');
  // Casse « nom propre » appliquée seulement aux libellés tout en majuscules :
  // « PARIS XIX » → « Paris XIX », « L'HAY LES ROSES » → « L'Hay les Roses ».
  const PETITS = new Set(['les', 'le', 'la', 'de', 'du', 'des', 'sur', 'sous', 'en', 'et', 'aux', 'au']);
  const casse = s => {
    const t = String(s || '').trim();
    if (!t || t !== t.toUpperCase()) return t;
    return t.toLowerCase().replace(/(^|[\s\-'’])(\p{L}+)/gu, (m, a, w) => {
      if (/^[ivxlc]+$/.test(w) && w.length > 1 && !/^(ci|il|vi|li|lc)$/.test(w)) return a + w.toUpperCase();
      if (a && PETITS.has(w)) return a + w;
      return a + w.charAt(0).toUpperCase() + w.slice(1);
    });
  };
  const duree = ms => {
    if (!(ms > 0)) return '';
    const min = Math.round(ms / 60000);
    if (min < 60) return min + ' min';
    const h = Math.floor(min / 60), m = min % 60;
    if (h < 24) return h + ' h' + (m ? ' ' + String(m).padStart(2, '0') : '');
    const j = Math.floor(h / 24); return j + ' j' + (h % 24 ? ' ' + (h % 24) + ' h' : '');
  };
  // Casse de phrase, sigles conservés (AMC, TVA, CV…) : « CARTE GRISE 07 CV » → « Carte grise 07 CV ».
  const SIGLES = new Set(['AMC','TVA','CGI','CV','LLD','LOA','VN','VO','TFR','SUV','HT','TTC','ART','GPL','RRV','CE','IC','BMP','EV','PHEV']);
  const phrase = s => {
    const t = String(s || '').trim(); if (!t || t !== t.toUpperCase()) return t;
    const m = t.toLowerCase().split(/(\s+)/).map(w => SIGLES.has(w.toUpperCase().replace(/[^A-Z]/g, '')) && /^[a-z]+$/i.test(w) ? w.toUpperCase() : w).join('');
    return m.charAt(0).toUpperCase() + m.slice(1);
  };
  // Libellé véhicule : « TOYOTA Aygo X  Aygo X 1.0 … » → « Toyota Aygo X 1.0 … »
  const vehNom = s => {
    let t = String(s || '').replace(/\s+/g, ' ').trim().replace(/^TOYOTA\b/, 'Toyota').replace(/^LEXUS\b/, 'Lexus');
    t = t.replace(/^(\S+ )(.+?) \2\b/, '$1$2');
    return t;
  };
  const joursDe = d => { const x = asDate(d); if (!x) return null; const t = new Date(); t.setHours(12, 0, 0, 0); return Math.round((x - t) / 86400000); };

  const ST = { F: null, V: null };

  async function load() {
    const sb = supa();
    const idProp = num(getVar(VAR_ID_PROPALE));
    if (!idProp) throw new Error('Aucune proposition sélectionnée');
    const [f, v] = await Promise.all([
      sb.rpc('propale_fiche', { p_id_propale: idProp }),
      sb.rpc('bacs_simulation_vehicule', { p_id_propale: idProp }).then(r => r, () => ({ data: null }))
    ]);
    if (f.error) throw f.error;
    if (!f.data) throw new Error('Proposition introuvable ou hors de votre périmètre');
    ST.F = f.data;
    ST.V = (v && v.data && typeof v.data === 'object') ? v.data : null;
  }

  // ---- Style (charte One Data : Nunito Sans, encre #1F4A85, pas de noir) -----
  const CSS = `
  .pf{font-family:'Nunito Sans',system-ui,-apple-system,'Segoe UI',sans-serif;color:#1F4A85;max-width:1220px;margin:0 auto;display:flex;flex-direction:column;gap:20px;font-size:14px;line-height:20px}
  .pf *{box-sizing:border-box}
  .pf-top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
  .pf-top-l{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .pf-titre{font-size:20px;line-height:26px;font-weight:800;border-radius:8px;padding:4px 14px}
  .pf-pill{font-size:12px;line-height:16px;font-weight:700;border-radius:8px;padding:3px 9px;white-space:nowrap}
  .pf-meta{font-size:12px;font-weight:700;color:#4a6a8a}
  .pf-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-family:inherit;font-size:13.5px;font-weight:700;border-radius:6px;padding:11px 16px;text-decoration:none;cursor:pointer;border:1px solid transparent}
  .pf-btn-b{background:#2a5ea9;color:#fff}.pf-btn-b:hover{background:#1F4A85}
  .pf-btn-o{background:#fff;color:#2a5ea9;border-color:#6b8bb3}.pf-btn-o:hover{background:#e8eff9}
  .pf-btn:focus-visible{outline:2px solid #2a5ea9;outline-offset:2px}
  .pf-trio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch}
  @media(max-width:980px){.pf-trio{grid-template-columns:1fr}}
  .pf-qui{background:#fff;border:1px solid #eaf0f9;border-top:4px solid var(--acc);border-radius:10px;padding:16px 20px;display:flex;flex-direction:column;gap:10px;min-width:0}
  .pf-qui-h{display:flex;gap:10px;align-items:center}
  .pf-ico{width:36px;height:36px;border-radius:6px;background:var(--acc);color:var(--ink);display:flex;align-items:center;justify-content:center;flex:0 0 36px}
  .pf-qui-h b{font-size:14px;line-height:18px;font-weight:800}
  .pf-nom{font-size:19px;line-height:25px;font-weight:800;overflow-wrap:anywhere}
  .pf-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 16px}
  .pf-kv .k{display:block;font-size:12px;line-height:16px;font-weight:700;color:#4a6a8a}
  .pf-kv .v{overflow-wrap:anywhere}
  .pf-pills{display:flex;gap:6px;flex-wrap:wrap}
  .pf-note{background:#f5f8fc;border-radius:8px;padding:8px 10px;font-size:12px;line-height:16px;color:#4a6a8a}
  .pf-photo{width:100%;aspect-ratio:16/7;background:#f5f8fc;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#4a6a8a;overflow:hidden}
  .pf-photo img{width:100%;height:100%;object-fit:contain}
  .pf-photo.vide{flex-direction:column;gap:6px;background:linear-gradient(180deg,#f5f8fc,#eaf0f9);color:#6b8bb3;text-align:center;padding:12px}
  .pf-photo.vide svg{opacity:.75}
  .pf-photo-ind{font-size:11px;line-height:14px;color:#4a6a8a;text-align:right;margin-top:-6px}
  .pf-card{background:#fff;border:1px solid #eaf0f9;border-radius:10px;padding:16px 20px;min-width:0}
  .pf-h{font-size:12.5px;line-height:16px;font-weight:800;letter-spacing:.06em}
  .pf-frise{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;margin-top:12px}
  @media(max-width:760px){.pf-frise{grid-template-columns:repeat(2,minmax(0,1fr))}}
  .pf-et{border-top:4px solid #d6e2f2;padding-top:8px}
  .pf-et .k{font-size:12px;font-weight:700;color:#4a6a8a}
  .pf-et .v{font-weight:800}
  .pf-et .s{font-size:12px;color:#4a6a8a}
  .pf-et.fait{border-top-color:var(--acc)}
  .pf-et.bientot{border-top-color:#acc5e4}
  .pf-et.retard{border-top-color:#c0524f}.pf-et.retard .v{color:#a63f3f}
  .pf-et.attente .v{color:#4a6a8a}
  .pf-cols{display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start}
  .pf-gauche{flex:999 1 560px;min-width:0}
  .pf-droite{flex:1 1 330px;min-width:0;display:flex;flex-direction:column;gap:16px}
  .pf-t{width:100%;border-collapse:collapse;margin-top:4px}
  .pf-t td{padding:7px 0;border-bottom:1px solid #eaf0f9;vertical-align:top}
  .pf-t td.m{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;font-weight:700;padding-left:16px}
  .pf-t td.m.moins{color:#085041}
  .pf-t tr.g td{padding-top:16px;border-bottom:none;font-size:12.5px;font-weight:800;letter-spacing:.06em}
  .pf-t tr.s td{border-bottom:none;font-weight:800;background:#f5f8fc;padding:8px 10px}
  .pf-t .sub{display:block;font-size:12px;line-height:16px;color:#4a6a8a}
  .pf-rec{display:flex;flex-direction:column;gap:8px}
  .pf-rl{display:flex;justify-content:space-between;gap:12px}
  .pf-rl b{font-variant-numeric:tabular-nums}
  .pf-reste{display:flex;justify-content:space-between;align-items:baseline;background:#e3f5f0;border-radius:8px;padding:10px 12px;margin-top:4px;color:#085041}
  .pf-reste span{font-weight:800}.pf-reste b{font-size:22px;line-height:28px;font-variant-numeric:tabular-nums}
  .pf-gros{font-size:30px;line-height:32px;font-weight:800;font-variant-numeric:tabular-nums}
  .pf-gros small{font-size:14px;font-weight:700;color:#4a6a8a}
  .pf-alerte{background:#fbeceb;color:#a63f3f;border-radius:8px;padding:8px 10px;font-size:12px;line-height:16px;font-weight:700}
  .pf-amc{display:flex;gap:16px;align-items:center}
  .pf-amc-c{width:56px;height:56px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;flex:0 0 56px}
  .pf-pied{font-size:12px;line-height:16px;color:#4a6a8a}
  .pf-err{background:#fbeceb;color:#a63f3f;border-radius:8px;padding:12px 16px;font-weight:700}
  `;

  const ICO = {
    client: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    site: '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/>',
    auto: '<path d="M5 16l1.5-5A2 2 0 0 1 8.4 9.5h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/>'
  };
  const ico = k => `<span class="pf-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg></span>`;
  const pill = (t, bg, fg) => `<span class="pf-pill" style="background:${bg};color:${fg}">${esc(t)}</span>`;
  const kv = (k, v) => has(v) ? `<div><span class="k">${esc(k)}</span><span class="v">${v}</span></div>` : '';

  const STATUTS = {
    'Draft': ['Simulation', '#f5f8fc', '#4a6a8a'], 'Printed': ['Imprimée', '#f5f8fc', '#4a6a8a'],
    'Awaiting Approval': ['Demande d\'approbation', '#fef3dc', '#6b4500'],
    'Transmitted to TFR': ['Transmise TFR', '#e3f5f0', '#085041'], 'Validated': ['Validée', '#e3f5f0', '#085041'],
    'Closed': ['Clôturée', '#e3f5f0', '#085041'], 'Cancelled': ['Abandonnée', '#fbeceb', '#a63f3f'],
    'Canceled': ['Abandonnée', '#fbeceb', '#a63f3f'], 'Converted': ['Convertie en commande', '#e8eff9', '#1F4A85']
  };
  const ORIGINES = { 'Showroom CE': 'Showroom', 'Showroom': 'Showroom' };

  // ---- Lignes BACS → groupes du détail du prix -----------------------------
  const GROUPES = [
    ['veh', 'VÉHICULE ET CONFIGURATION', t => /^(vehicle|v[ée]lo|color|equipment|product package)/i.test(t)],
    ['acc', 'ACCESSOIRES ET PRESTATIONS', t => /^accessory/i.test(t)],
    ['gar', 'GARANTIES ET CONTRATS', t => /^(warrantyproduct|extracare)/i.test(t)],
    ['rem', 'CAMPAGNES ET REMISES', t => /^(campaign|bonus)/i.test(t)],
    ['mal', 'MALUS', t => /^malus/i.test(t)],
    ['deb', 'FRAIS D\'IMMATRICULATION ET DÉBOURS', t => /^disbur/i.test(t)],
    ['aut', 'AUTRES', () => true]
  ];
  function ligneHtml(l, P, F) {
    const t = String(l.type || '');
    let titre = l.lib || l.produit || '—', sub = '';
    if (/^vehicle/i.test(t)) {
      titre = (!titre || /^vo$/i.test(titre)) ? vehNom(P.libelle || 'Véhicule') : vehNom(titre);
      if (has(l.ht)) sub = eur(l.ht) + ' HT' + (l.taux ? ' · TVA ' + l.taux : '');
    } else if (/^color/i.test(t)) { sub = 'teinte et sellerie'; }
    else if (/^equipment/i.test(t)) { sub = 'option'; }
    else if (/^accessory/i.test(t)) { sub = (l.acc || 'accessoire').toLowerCase(); }
    else if (/^(campaign|bonus)/i.test(t)) {
      sub = [l.remise ? 'remise ' + l.remise : '', /^bonus/i.test(t) ? 'bonus écologique' : ''].filter(Boolean).join(' · ');
    } else if (/^malus/i.test(t)) {
      const lib = /co2/i.test(t) ? 'Malus CO₂' : (/poids/i.test(t) ? 'Malus au poids' : 'Malus');
      sub = l.lib && l.lib !== 'Malus' ? l.lib : ''; titre = lib;
    } else if (/^disbur/i.test(t)) { titre = phrase(titre); }
    if (/^accessory|^warranty|^extracare|^equipment/i.test(t)) titre = phrase(titre);
    const moins = /^(campaign|bonus)/i.test(t);
    const mt = num(l.ttc);
    const val = (/^warranty|^extracare/i.test(t) && !mt) ? 'offert' : (moins ? '− ' : '') + eur(mt);
    return `<tr><td>${esc(titre)}${sub ? `<span class="sub">${esc(sub)}</span>` : ''}</td><td class="m${moins || val === 'offert' ? ' moins' : ''}">${val}</td></tr>`;
  }
  function prixHtml(F) {
    const P = F.propale, L = F.lignes || [], R = (F.detail && F.detail.remises) || {};
    if (!F.lignes_lues || !L.length) {
      const rows = (P.remises || []).filter(r => num(r.mt)).map(r => `<tr><td>${esc(r.lib || 'Remise')}</td><td class="m moins">− ${eur(r.mt)}</td></tr>`).join('');
      return { total: num(P.total), html: `<div class="pf-h">DÉTAIL DU PRIX</div>
        <table class="pf-t"><tr><td>${esc(vehNom(P.libelle || 'Véhicule'))}</td><td class="m">—</td></tr>${rows}
        <tr class="s"><td>Total de la proposition TTC</td><td class="m">${eur(P.total)}</td></tr></table>
        <div class="pf-note" style="margin-top:12px">Le détail ligne à ligne de ce document n'a pas encore été lu dans BACS : il apparaîtra après le prochain passage de la récolte.</div>` };
    }
    const par = {}; GROUPES.forEach(g => { par[g[0]] = []; });
    L.forEach(l => {
      if (/^malus/i.test(String(l.type || '')) && !num(l.ttc)) return;   // malus nul : pas de ligne
      const g = GROUPES.find(x => x[2](String(l.type || ''))); par[g[0]].push(l);
    });
    let total = 0, equipe = 0;
    L.forEach(l => {
      const t = String(l.type || ''), m = num(l.ttc);
      if (/^(campaign|bonus)/i.test(t)) total -= m; else total += m;
      if (/^(vehicle|v[ée]lo|color|equipment|product package|accessory|warranty|extracare)/i.test(t)) equipe += m;
    });
    const remGlob = num(R.GlobalDiscountAmount__c);
    if (remGlob) total -= remGlob;
    let h = '';
    GROUPES.forEach(([k, titre]) => {
      const ls = par[k];
      if (k === 'rem' && remGlob) ls.push({ type: 'Campaign', lib: 'Remise concession' + (num(R.GlobalDiscountPercent__c) ? ' (' + pct(R.GlobalDiscountPercent__c) + ')' : ''), ttc: remGlob });
      if (!ls.length) return;
      h += `<tr class="g"><td colspan="2">${titre}</td></tr>` + ls.map(l => ligneHtml(l, P, F)).join('');
      if (k === 'gar' || (k === 'acc' && !par.gar.length) || (k === 'veh' && !par.acc.length && !par.gar.length))
        h += `<tr class="s"><td>Véhicule équipé</td><td class="m">${eur(equipe)}</td></tr>`;
    });
    h += `<tr class="s"><td>Total ${P.objet === 'Order' ? 'commande' : 'proposition'} TTC</td><td class="m">${eur(total)}</td></tr>`;
    return { total, html: `<div class="pf-h">DÉTAIL DU PRIX</div><table class="pf-t">${h}</table>` };
  }

  // ---- Rendu ----------------------------------------------------------------
  function render(root) {
    const F = ST.F, P = F.propale, A = F.acheteur || {}, Vd = F.vendeur || {}, D = F.detail || {}, S = F.suivi || {};
    const V = ST.V || {};
    const vdvk = String(P.vn_vo || P.type_bacs || '').toUpperCase() === 'VD/VK';
    const vn = !vdvk && String(P.univers || P.vn_vo || 'VN').toUpperCase() === 'VN';
    const acc = vn ? '#53bda7' : '#fac055', ink = vn ? '#0a3d33' : '#6b4500';
    const cmd = P.objet === 'Order';
    const st = STATUTS[P.statut_bacs] || [P.statut_bacs || (cmd ? 'Commande' : 'Simulation'), '#f5f8fc', '#4a6a8a'];
    const prix = prixHtml(F);
    const reprise = num((D.reprise && D.reprise.valeur) || P.reprise);
    const reste = prix.total - reprise;

    // -- Qui achète
    const cl = A.client || {};
    const soc = !!A.societe;
    const nomCli = soc ? casse(cl.nom || A.nom_bacs || 'Société') : ([cl.civilite, casse(cl.prenom), casse(cl.nom)].filter(Boolean).join(' ') || casse(A.nom_bacs) || 'Client');
    const cons = A.consentements || {};
    const pillsCli = [
      num(A.autres_commandes) > 0 ? pill('Client fidèle · ' + A.autres_commandes + ' autre' + (A.autres_commandes > 1 ? 's' : '') + ' commande' + (A.autres_commandes > 1 ? 's' : ''), '#e3f5f0', '#085041') : pill('1re commande dans le groupe', '#e8eff9', '#1F4A85'),
      reprise ? pill('Reprise : ' + ([casse(D.reprise && D.reprise.vehicule && D.reprise.vehicule.brand), D.reprise && D.reprise.vehicule && D.reprise.vehicule.model].filter(Boolean).join(' ') || 'oui'), '#fef3dc', '#6b4500') : '',
      cl.stop_com ? pill('Stop com', '#fbeceb', '#a63f3f') : '',
      cons.preuve_toyota ? pill('Consentement Toyota', '#e3f5f0', '#085041') : ''
    ].join('');
    const blocAcheteur = `<div class="pf-qui">
      <div class="pf-qui-h">${ico('client')}<b>${soc ? 'Société · client pro' : 'Particulier'}</b></div>
      <div class="pf-nom">${esc(nomCli)}</div>
      <div class="pf-kv">${kv('Interlocuteur', soc && A.interlocuteur ? esc(casse(A.interlocuteur)) : '')}${kv('Ville', esc([cl.code_postal, casse(cl.ville)].filter(Boolean).join(' ')))}${kv('Mobile', esc(cl.mobile || cl.fixe || ''))}${kv('E-mail', esc(cl.email || ''))}${kv('SIRET', soc ? esc(cl.siret || '') : '')}${kv('Client depuis', cl.client_depuis ? esc(jjaa(cl.client_depuis)) : '')}</div>
      <div class="pf-pills">${pillsCli}</div>
      ${A.id_client ? `<button type="button" class="pf-btn pf-btn-o" data-pf-client style="margin-top:auto">Ouvrir la fiche client</button>` : ''}
    </div>`;

    // -- Qui vend
    const vend = Vd.vendeur || {};
    const ouv = Vd.affaire_ouverte, sign = cmd ? Vd.commande_le : null;
    const delai = ouv && sign ? duree(asDate(sign) - asDate(ouv)) : '';
    const blocVendeur = `<div class="pf-qui">
      <div class="pf-qui-h">${ico('site')}<b>${esc(Vd.site ? 'Toyota ' + casse(Vd.site) : 'Point de vente')}</b></div>
      <div class="pf-nom">${esc(vend.nom || 'Vendeur inconnu')}</div>
      <div class="pf-kv">${kv('Origine', esc(ORIGINES[Vd.origine] || Vd.origine || ''))}${kv('Affaire ouverte', esc(jjhh(ouv)))}${kv(cmd ? 'Commande signée' : 'Simulation du', esc(jjhh(sign || P.jour_creation)))}${kv('Chef des ventes', esc(vend.chef || ''))}</div>
      ${delai ? `<div class="pf-note">Affaire ${jj(ouv) === jj(sign) ? 'ouverte et conclue le même jour, en ' : 'conclue en '}${esc(delai)}.</div>` : ''}
    </div>`;

    // -- Ce qui est vendu
    const coul = (F.lignes || []).find(l => /^color/i.test(l.type || ''));
    const [ext, int] = coul && coul.lib ? coul.lib.split('&').map(s => s.replace(/^\s*(extérieur|intérieur)\s*/i, '').trim()) : [V.config_ext || V.couleur, V.config_int];
    const vehL = (F.lignes || []).find(l => /^vehicle/i.test(l.type || ''));
    const gar = (F.lignes || []).find(l => /^warranty/i.test(l.type || ''));
    const photo = V.config_photo || V.photo || null;
    const blocVendu = `<div class="pf-qui">
      <div class="pf-qui-h">${ico('auto')}<b>${vn ? 'Véhicule neuf · ' + (P.vin ? 'en stock' : 'commande usine') : (vdvk ? 'VD/VK · stock VO' : 'Véhicule d\'occasion · stock')}</b></div>
      <div class="pf-photo" data-photo="${esc(photo || '')}"></div>
      <div class="pf-nom" style="font-size:17px;line-height:23px">${esc(vehNom(P.libelle || V.config_libelle || ''))}</div>
      <div class="pf-kv">${vn ? kv('Teinte', esc(ext || '')) + kv('Sellerie', esc(int || '')) : kv('Immatriculation', esc(V.immatriculation || '')) + kv('Kilométrage', has(V.km) ? esc(num(V.km).toLocaleString('fr-FR')) + ' km' : '') + kv('Garantie', gar ? esc(phrase(gar.lib).replace(/^Label Toyota Occasions/i, 'Label')) : '')}${kv(vn ? 'Prix catalogue' : 'Prix', vehL ? eur(vehL.ttc) : '')}${kv('VIN', esc(P.vin || ''))}</div>
    </div>`;

    // -- Suivi
    const amc = S.amc || {};
    const jl = joursDe(P.livraison_souhaitee);
    const etapes = [];
    etapes.push({ k: 'Affaire ouverte', v: jj(ouv) || jj(P.jour_creation), c: 'fait' });
    etapes.push(cmd ? { k: 'Commande', v: jjhh(Vd.commande_le) || jj(P.jour_creation), c: 'fait' } : { k: 'Commande', v: 'à venir', c: 'attente' });
    if (vn) etapes.push(P.transmis_le ? { k: 'Transmise TFR', v: jj(P.transmis_le), c: 'fait', s: P.num_tfr ? 'n° ' + P.num_tfr : '' } : { k: 'Transmise TFR', v: 'à venir', c: 'attente' });
    else etapes.push(/^(Validated|Closed)$/.test(P.statut_bacs || '') ? { k: 'Validée', v: 'oui', c: 'fait' } : { k: 'Validée', v: 'à venir', c: 'attente' });
    if (vn) etapes.push(amc.date_amc ? { k: 'AMC', v: jj(amc.date_amc), c: 'fait', s: amc.code_amc ? 'code ' + amc.code_amc : '' } : { k: 'AMC', v: cmd ? 'en attente' : 'à venir', c: 'attente' });
    if (P.livraison_souhaitee) {
      const fact = !!S.facture_dms;
      etapes.push({ k: 'Livraison souhaitée', v: jj(P.livraison_souhaitee) + (fact || jl == null ? '' : jl < 0 ? ' · dépassée de ' + (-jl) + ' j' : jl === 0 ? ' · aujourd\'hui' : ' · dans ' + jl + ' j'),
        c: fact ? 'fait' : (jl != null && jl < 0 ? 'retard' : 'bientot'), s: P.date_limite ? 'limite ' + jjaa(P.date_limite) : '' });
    }
    etapes.push(S.facture_dms ? { k: 'Facturée DMS', v: jj(S.facture_dms), c: 'fait' } : { k: 'Facturée DMS', v: 'non', c: 'attente' });
    const frise = `<div class="pf-card"><div class="pf-h">SUIVI ${cmd ? 'DE LA COMMANDE' : 'DE LA SIMULATION'}</div>
      <div class="pf-frise" style="--n:${etapes.length}">${etapes.map(e => `<div class="pf-et ${e.c}"><div class="k">${esc(e.k)}</div><div class="v">${esc(e.v)}</div>${e.s ? `<div class="s">${esc(e.s)}</div>` : ''}</div>`).join('')}</div></div>`;

    // -- Colonne de droite
    const rec = `<div class="pf-card pf-rec">
      <div class="pf-rl"><span>Total ${cmd ? 'commande' : 'proposition'} TTC</span><b>${eur(prix.total)}</b></div>
      <div class="pf-rl"><span>Reprise</span>${reprise ? `<b style="color:#a63f3f">− ${eur(reprise)}</b>` : '<span style="color:#4a6a8a">aucune</span>'}</div>
      <div class="pf-reste"><span>Reste à payer</span><b>${eur(reste)}</b></div></div>`;

    const fi = D.finance || {};
    let fin = '';
    if (fi.product) {
      const loa = /easy|loa|lld|ballon/i.test(fi.product + ' ' + (fi.finance_type || ''));
      const err = fi.error_message || fi.tfsStatusMessage;
      fin = `<div class="pf-card">
        <div class="pf-top" style="margin-bottom:8px"><span class="pf-h">FINANCEMENT</span>${pill(fi.product, '#e8eff9', '#1F4A85')}</div>
        ${num(fi.rent) ? `<div class="pf-gros">${eur(fi.rent)}<small> / mois</small></div>` : ''}
        <div class="pf-kv" style="margin-top:12px">
          ${kv('Durée', num(fi.duration) ? fi.duration + ' mois' : '')}${kv('Kilométrage', num(fi.mileage) ? num(fi.mileage).toLocaleString('fr-FR') + ' km' : '')}
          ${kv(loa ? 'Premier loyer' : 'Apport', num(fi.first_rent) ? eur(fi.first_rent) : '')}${kv(loa ? 'Option d\'achat' : 'Montant financé', loa ? (num(fi.option_achat) ? eur(fi.option_achat) : '') : (num(fi.total_amount_financed) ? eur(fi.total_amount_financed) : ''))}
          ${kv('Taux nominal', num(fi.taux_nominal) ? pct(fi.taux_nominal) : '')}${kv('TAEG', num(fi.taeg) ? pct(fi.taeg) : '')}
        </div>
        ${err ? `<div class="pf-alerte" style="margin-top:12px">Simulation refusée par le financeur : ${esc(err)}</div>` : ''}
        <div class="pf-pied" style="margin-top:10px">${esc([fi.finance_agency, fi.code_bareme ? 'barème ' + fi.code_bareme : '', fi.libelle_services].filter(Boolean).join(' · '))}</div>
      </div>`;
    }

    let rep = '';
    if (D.reprise && D.reprise.vehicule && Object.keys(D.reprise.vehicule).length && reprise) {
      const rv = D.reprise.vehicule;
      rep = `<div class="pf-card"><div class="pf-h" style="margin-bottom:8px">VÉHICULE REPRIS</div>
        <div style="font-weight:800">${esc([casse(rv.brand), rv.model].filter(Boolean).join(' '))}${rv.energy ? ' · ' + esc(String(rv.energy).split(':')[0].toLowerCase()) : ''}</div>
        <div style="color:#4a6a8a">${esc([rv.firstRegistrationDate ? '1re immatriculation ' + jjaa(String(rv.firstRegistrationDate).slice(0, 10)) : '', has(rv.kilometrage) ? num(rv.kilometrage).toLocaleString('fr-FR') + ' km' : '', rv.registration].filter(Boolean).join(' · '))}</div>
        <div class="pf-kv" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-top:10px">${kv('Cote', num(D.reprise.cote) ? eur0(D.reprise.cote) : '')}${kv('Remise en état', num(D.reprise.frais) ? eur0(D.reprise.frais) : '')}${kv('Valeur reprise', '<b>' + eur0(reprise) + '</b>')}</div></div>`;
    } else if (reprise) {
      rep = `<div class="pf-card"><div class="pf-h" style="margin-bottom:8px">VÉHICULE REPRIS</div><div class="pf-kv">${kv('Valeur reprise', '<b>' + eur0(reprise) + '</b>')}</div></div>`;
    }

    const code = F.code_amc || F.code_amc_toyota;
    const src = F.code_amc ? (F.code_amc === '01' ? 'Particulier : ni charte ni programme' : 'Charte ou programme AMC (BACS)') : (F.code_amc_toyota ? 'Fichier AMC Toyota' : 'En attente de lecture BACS');
    const amcCard = `<div class="pf-card pf-amc">
      <div class="pf-amc-c" style="${vn && code ? `background:${acc};color:${ink}` : 'background:#f5f8fc;color:#4a6a8a;font-size:13px'}">${esc(vn ? (code || '—') : 'VO')}</div>
      <div style="min-width:0"><div class="pf-h">CODE AMC</div><div style="color:#4a6a8a">${esc(vn ? src : 'Sans objet pour une occasion')}</div></div></div>`;

    const segBacs = s => { const x = String(s || '').slice(0, 3); return x === '801' ? 'order' : (x === '006' ? 'opportunity' : 'quote'); };
    const bacsUrl = P.bacs_sf_id ? `https://${BACS_DOMAIN}/bacs2/s/${segBacs(P.bacs_sf_id)}/${esc(P.bacs_sf_id)}` : null;

    root.innerHTML = `<style>${CSS}</style><div class="pf" style="--acc:${acc};--ink:${ink}">
      <div class="pf-top">
        <div class="pf-top-l">
          <span class="pf-titre" style="background:${acc};color:${ink}">${cmd ? 'Commande' : 'Simulation'} ${vn ? 'VN' : 'VO'}</span>
          ${vdvk ? pill('VD/VK', '#fef3dc', '#6b4500') : ''}
          ${cmd || P.statut_bacs ? pill(st[0], st[1], st[2]) : ''}
          ${pill('Reste à payer ' + eur(reste), '#e8eff9', '#1F4A85')}
          <span class="pf-meta">${esc([P.num_tfr ? 'N° TFR ' + P.num_tfr : '', (cmd ? 'commande du ' : 'simulation du ') + jjaa(P.jour_creation)].filter(Boolean).join(' · '))}</span>
        </div>
        ${bacsUrl ? `<a class="pf-btn pf-btn-b" href="${bacsUrl}" target="_blank" rel="noopener">Ouvrir dans BACS</a>` : ''}
      </div>
      <div class="pf-trio">${blocAcheteur}${blocVendeur}${blocVendu}</div>
      ${frise}
      <div class="pf-cols">
        <div class="pf-card pf-gauche">${prix.html}</div>
        <div class="pf-droite">${rec}${fin}${rep}${amcCard}</div>
      </div>
      <div class="pf-pied">Prix, remises, financement et reprise sont lus dans BACS. Pour toute modification, ouvrir le document dans BACS.</div>
    </div>`;

    const bc = root.querySelector('[data-pf-client]');
    if (bc) bc.addEventListener('click', () => {
      setVar(VAR_SELECTED_CLIENT, { IDVu: Number(A.id_client) });
      try { if (ctx && typeof ctx.onClose === 'function') ctx.onClose(); } catch (e) {}
      try { wwLib.goTo(PATH_FICHE_CLIENT); return; } catch (e) {}
      try { wwLib.wwApp.goTo(PAGE_FICHE_ID); } catch (e) {}
    });
  }

  // ---- Visuel véhicule --------------------------------------------------------
  // Le CDN Toyota ne sert pas toutes les configurations (ex. PROACE CITY EV MY25
  // en 404) : on essaie le visuel en 560 px, puis en 280 px, puis d'autres
  // configurations du même modèle (bacs_photos_alt, même teinte d'abord) ;
  // sans rien de servi, un cadre propre qui le dit.
  const grand = u => String(u || '').replace(/\/width\/280\/height\/167\//, '/width/560/height/334/');
  const essai = u => new Promise(ok => {
    if (!u) return ok(false);
    const i = new Image(); let fini = false;
    const t = setTimeout(() => { if (!fini) { fini = true; ok(false); } }, 6000);
    i.onload = () => { if (!fini) { fini = true; clearTimeout(t); ok(i.naturalWidth > 1); } };
    i.onerror = () => { if (!fini) { fini = true; clearTimeout(t); ok(false); } };
    i.src = u;
  });
  const VIDE = `<svg width="64" height="40" viewBox="0 0 24 15" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l1.6-4.6A2 2 0 0 1 6.5 5h11a2 2 0 0 1 1.9 1.4L21 11"/><rect x="1.5" y="11" width="21" height="3" rx="1"/><circle cx="6.5" cy="14" r="1.2"/><circle cx="17.5" cy="14" r="1.2"/></svg><span>Pas de visuel Toyota pour cette configuration</span>`;
  async function chargerPhoto(root) {
    const cadre = root.querySelector('.pf-photo[data-photo]');
    if (!cadre) return;
    const src = cadre.getAttribute('data-photo');
    const montrer = (u, indicatif) => {
      cadre.classList.remove('vide');
      cadre.innerHTML = `<img src="${esc(u)}" alt="">`;
      if (indicatif) cadre.insertAdjacentHTML('afterend', '<div class="pf-photo-ind">visuel indicatif (autre configuration du modèle)</div>');
    };
    cadre.classList.add('vide'); cadre.innerHTML = '<span>Chargement du visuel…</span>';
    if (src) {
      for (const u of [grand(src), src]) if (u && await essai(u)) return montrer(u, false);
      try {
        const { data } = await supa().rpc('bacs_photos_alt', { p_photo: src });
        for (const a of (Array.isArray(data) ? data : [])) {
          for (const u of [grand(a), a]) if (await essai(u)) return montrer(u, true);
        }
      } catch (e) { /* secours indisponible : cadre vide */ }
    }
    cadre.innerHTML = VIDE;
  }

  // ---- Boot -----------------------------------------------------------------
  const root = __anchor;
  root.innerHTML = '<div style="padding:24px;color:#4a6a8a;font-family:\'Nunito Sans\',system-ui,sans-serif">Chargement de la fiche…</div>';
  try {
    await load();
    render(root);
    chargerPhoto(root);
  } catch (e) {
    root.innerHTML = `<style>${CSS}</style><div class="pf"><div class="pf-err">Impossible d'afficher la fiche : ${esc(e && e.message || e)}</div></div>`;
  }

  }
  };
})();
