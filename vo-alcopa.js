// ============================================================================
//  SUIVI ALCOPA — module One Data (OD.define)  v6
//  v6 (24/12/2026) : votre part du surplus en vert.
//  v5 (24/12/2026) : plus aucun aplat jaune sous un texte bleu.
//  v4 (23/12/2026) : couleurs de la charte seulement ; message clair tant que rien n'est lu.
//  v3 (23/12/2026) : dans l'éditeur WeWeb, pas de renvoi à l'accueil.
//  v2 (23/12/2026) : aucune trace de l'écran pour un compte sans accès.
//  v1 (23/12/2026) : où en sont les voitures confiées à Alcopa, et ce qu'il doit.
//    * avances attendues, voitures chez Alcopa, ventes et part du surplus ;
//    * VO encore en stock dont Alcopa a donné un engagement : payé / garanti ;
//    * un clic ouvre toutes les cotations de la voiture.
//    Base : vo_alcopa_liste, vo_alcopa_vehicule (migration 20261223170000).
//    Lecture seule. Fermé tant que app_settings.vo_alcopa ne l'ouvre pas : un
//    compte sans accès est renvoyé à l'accueil, sans rien voir de l'écran.
// ============================================================================
OD.define('vo-alcopa', {
  async mount(anchor, ctx) {
    'use strict';
    const sb = ctx.supabase, doc = anchor.ownerDocument || document;
    const S = { vue: '', site: '', q: '', page: 1, d: null, erreur: null, charge: true, ouvert: null, histo: null };
    let jeton = 0, frappe = 0;
    const esc = s => s == null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const nb = n => Number(n || 0).toLocaleString('fr-FR', { maximumFractionDigits: 0 });
    const eur = n => n == null ? '—' : nb(n) + ' €';
    const signe = n => (n > 0 ? '+ ' : n < 0 ? '− ' : '') + nb(Math.abs(n)) + ' €';
    const jour = d => d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '';
    const date = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: '2-digit' });
    const pl = (n, a, b) => nb(n) + ' ' + (n > 1 ? b : a);
    const rpc = async (nom, args) => { const r = await sb.rpc(nom, args); if (r.error) throw new Error(r.error.message || 'Erreur'); return r.data; };
    const ICO = {
      avance: '<path d="M3 7h18v11H3z"/><circle cx="12" cy="12.500" r="2.600"/>', chez: '<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>', stock: '<path d="M4 3h16v18H4zM10 17V7h3.500a3 3 0 0 1 0 6H10"/>',
      corriger: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>', vendues: '<path d="M14 4l6 6-4 1-6 6-3-3 6-6zM4 20h9"/>', cotees: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.500" cy="7.500" r="1.400"/>',
      ok: '<path d="M6 12.500l4 4 8-9"/>', loupe: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>'
    };
    const ico = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + '</svg>';
    const VUES = [['avance', 'Avances attendues'], ['chez', 'Chez Alcopa'], ['stock', 'En stock'], ['corriger', 'À compléter'], ['vendues', 'Vendues'], ['cotees', 'Cotées récemment']];
    const STATUT = { a_corriger: 'À compléter', en_attente: 'En attente', cotee: 'Cotée', acceptee: 'Acceptée', affectee: 'Affectée', chez_alcopa: 'Chez Alcopa', vendue: 'Vendue', rendue: 'Rendue', refusee: 'Refusée', annulee: 'Annulée' };
    const RIEN = { avance: 'Aucune avance en attente. Toutes les voitures reçues avec leur carte grise sont réglées.', chez: 'Aucune voiture chez Alcopa en ce moment.', stock: 'Aucun VO en stock n’a de cotation Alcopa.', corriger: 'Alcopa n’attend aucune précision.', vendues: 'Aucune vente cette année.', cotees: 'Aucune cotation ces 30 derniers jours.' };

    if (!doc.getElementById('val-css')) {
      const st = doc.createElement('style'); st.id = 'val-css'; st.textContent = `
.val{--n:#1F4A85;--b:#2a5ea9;--v:#53bda7;--t:#4a6a8a;--l:#e2eaf5;--p:#e8eff9;--c:#acc5e4;font-family:"Nunito Sans",system-ui,sans-serif;color:var(--n);max-width:1240px;margin:0 auto;padding:8px 4px 48px;font-size:15px;line-height:1.4}
.val *{box-sizing:border-box}.val button,.val input,.val select{font:inherit;color:inherit}.val :focus-visible{outline:3px solid var(--c);outline-offset:2px}.val svg{width:20px;height:20px;flex:none}
.val-h{display:flex;flex-wrap:wrap;gap:10px 12px;align-items:center;margin-bottom:14px}.val-h div:first-child{margin-right:auto}.val-h h1{font-size:25px;font-weight:800;margin:0;line-height:1.2}.val-h small{color:var(--t);font-size:13px}
.val-in{display:flex;align-items:center;gap:8px;border:1.5px solid var(--l);border-radius:11px;background:#fff;padding:0 12px;height:44px;color:var(--t)}.val-in input,.val-in select{border:0;outline:0;background:none;color:var(--n);font-weight:700;height:100%;min-width:0;width:100%}.val-in input::placeholder{color:var(--t);opacity:1}.val-in:focus-within{border-color:var(--b)}
.val-t{display:grid;grid-template-columns:1fr 1.7fr;gap:12px;margin-bottom:14px}.val-t>*{border-radius:16px;padding:18px 20px;text-align:left;border:0}.val-t b{display:block;font-size:34px;line-height:1.15;font-weight:800}
.val-a{background:var(--n);color:#fff!important;cursor:pointer}.val-a:hover{box-shadow:inset 0 0 0 2px var(--n)}.val-a.ok{background:var(--p);color:var(--n)!important}.val-g{background:var(--v);color:#fff}
.val-br{display:flex;height:34px;border-radius:9px;overflow:hidden;margin:12px 0 9px;font-weight:800;font-size:13px}.val-br span{display:flex;align-items:center;padding:0 10px;min-width:3px;overflow:hidden;white-space:nowrap}
.val-lg{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:13px}.val-lg i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px}
.val-o{display:flex;gap:8px;overflow-x:auto;padding:3px;margin:0 -3px 12px}.val-o button{flex:1 0 auto;display:flex;align-items:center;gap:9px;min-height:52px;border:1.5px solid var(--l);background:#fff;border-radius:13px;padding:8px 14px;cursor:pointer;font-weight:700;font-size:14px;color:var(--t)}.val-o b{font-size:20px;font-weight:800;color:var(--n)}.val-o button:hover{border-color:var(--c)}.val-o .on{background:var(--n);border-color:var(--n);color:#fff}.val-o .on b{color:#fff}
.val-li{display:grid;gap:8px}.val-r{background:#fff;border:1px solid var(--l);border-radius:14px;overflow:hidden}.val-r>button{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1.6fr) 150px;gap:20px;align-items:center;width:100%;text-align:left;background:none;border:0;padding:14px 18px;cursor:pointer}.val-r>button:hover{background:#fafcff}
.val-nm{font-weight:800;font-size:16px}.val-me{color:var(--t);font-size:13px}.val-im{display:inline-block;background:var(--p);border-radius:6px;padding:1px 7px;font-weight:800;font-size:12.5px;color:var(--n);margin-right:6px;white-space:nowrap}
.val-px{text-align:right;font-size:13px;color:var(--t)}.val-px b{display:block;font-size:20px;font-weight:800;color:var(--n);white-space:nowrap}.val-px b.v::before{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--v);margin-right:7px;vertical-align:2px}
.val-e{display:grid;grid-template-columns:repeat(5,1fr);list-style:none;margin:0;padding:0}.val-e li{position:relative;text-align:center;font-size:12px;font-weight:700;color:var(--t)}.val-e i{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--p);margin:0 auto 4px;position:relative;z-index:1;color:var(--n)}.val-e i svg{width:16px;height:16px;stroke-width:3}
.val-e li+li::before{content:"";position:absolute;top:12px;right:50%;width:100%;height:4px;background:var(--p)}.val-e .f::before{background:var(--v)!important}.val-e .f i{background:var(--v)}.val-e .f{color:var(--n)}.val-e .m i{background:var(--n)}.val-e .m{color:var(--n)}
.val-c{display:grid;gap:5px;font-size:12.5px;font-weight:700}.val-c div{display:grid;grid-template-columns:82px 1fr 74px;gap:8px;align-items:center;color:var(--t)}.val-c s{display:block;height:13px;border-radius:7px;background:var(--p);overflow:hidden}.val-c s u{display:block;height:100%;border-radius:7px}.val-c em{font-style:normal;text-align:right;color:var(--n);font-weight:800;white-space:nowrap}
.val-x{border-top:1px solid var(--l);background:#fafcff;padding:12px 18px;display:grid;gap:6px;font-size:14px}.val-x div{display:grid;grid-template-columns:90px 110px 1fr auto;gap:12px}.val-x span{color:var(--t)}
.val-p{display:inline-block;border-radius:8px;padding:3px 10px;font-size:12.5px;font-weight:800;background:var(--p)}.val-p.j{background:var(--n);color:#fff}.val-p.v{background:#eaf7f4;color:#0f6e56;box-shadow:inset 0 0 0 1px #9ad9c5}
.val-vi{padding:44px 20px;text-align:center;color:var(--t);background:#fff;border:1px solid var(--l);border-radius:14px}.val-pg{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:16px;font-weight:700;color:var(--t)}.val-pg button{min-height:44px;padding:0 16px;border:1.5px solid var(--l);background:#fff;border-radius:11px;font-weight:800;color:var(--b);cursor:pointer}.val-pg button:disabled{opacity:.45;cursor:default}
@media(max-width:900px){.val-t{grid-template-columns:1fr}.val-r>button{grid-template-columns:1fr auto;gap:12px 14px}.val-r .val-mi{grid-column:1/-1;grid-row:2}.val-in{flex:1 1 44%}}
@media(max-width:560px){.val-h div:first-child{flex:1 0 100%}.val-t b{font-size:28px}.val-r>button{padding:13px 14px}.val-e li{font-size:11px}.val-x div{grid-template-columns:70px 1fr auto}.val-x div span:nth-child(3){display:none}}`;
      doc.head.appendChild(st);
    }

    async function charger(silence) {
      const n = ++jeton; if (!silence) { S.charge = true; dessiner(); }
      try { const d = await rpc('vo_alcopa_liste', { p: { vue: S.vue, site: S.site, q: S.q, page: S.page } }); if (n !== jeton) return; S.d = d; S.vue = d.vue || ''; S.erreur = null; }
      catch (e) { if (n !== jeton) return; S.erreur = e.message; }
      S.charge = false; dessiner();
    }
    function etapes(l) {
      const part = ['affectee', 'chez_alcopa', 'vendue'].includes(l.statut);
      const reclame = l.statut === 'chez_alcopa' && l.recue && l.carte_grise && !l.avance;
      return '<ol class="val-e">' + [['Affectée', part], ['Carte grise', l.carte_grise, l.recue], ['Reçue', l.recue], ['Avance', l.avance, reclame], ['Vendue', l.statut === 'vendue']]
        .map(e => '<li class="' + (e[1] ? 'f' : e[2] ? 'm' : '') + '"><i>' + (e[1] ? ico('ok') : '') + '</i>' + e[0] + '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">' + (e[1] ? ', fait' : ', à venir') + '</span></li>').join('') + '</ol>';
    }
    function barres(l, noms) {
      const m = Math.max(...noms.map(x => x[1] || 0), 1);
      return '<div class="val-c">' + noms.filter(x => x[1] != null).map(x => '<div><span>' + x[0] + '</span><s><u style="width:' + Math.max(2, x[1] / m * 100).toFixed(1) + '%;background:' + x[2] + '"></u></s><em>' + eur(x[1]) + '</em></div>').join('') + '</div>';
    }
    function ligne(l) {
      const chef = S.d.droits.chef; let mi, px;
      if (S.vue === 'vendues') { mi = barres(l, [['Garanti', l.engagement, 'var(--c)'], ['Vendu', l.vente, 'var(--v)']]); px = '<b class="' + (l.part > 0 ? 'v' : '') + '">' + (l.part > 0 ? '+ ' : '') + eur(l.part) + '</b>votre part, ' + jour(l.vendu_le); }
      else if (S.vue === 'stock') {
        mi = barres(l, [['Payée', l.achat, 'var(--n)'], ['Engagement', l.engagement, 'var(--v)'], ['Conseillé', l.conseille, 'var(--c)']]);
        const e = l.achat == null ? null : l.engagement - l.achat;
        px = e == null ? '<b>' + eur(l.engagement) + '</b>coté le ' + date(l.cree_le) : '<b class="' + (e >= 0 ? 'v' : '') + '">' + (e === 0 ? '0 €' : signe(e)) + '</b>chez Alcopa, coté le ' + date(l.cree_le);
      } else if (S.vue === 'avance' || S.vue === 'chez') {
        mi = etapes(l); px = '<b>' + eur(l.engagement) + '</b>' + (S.vue === 'avance' ? (l.jours > S.d.delai ? '<span class="val-p j">' + pl(l.jours, 'jour', 'jours') + '</span>' : 'reçue il y a ' + pl(l.jours, 'jour', 'jours')) : l.affecte_le ? 'partie le ' + jour(l.affecte_le) : 'à affecter');
      } else {
        mi = S.vue === 'corriger' ? '<span class="val-p j">Alcopa attend une précision ou des photos</span>' : chef ? barres(l, [['Garanti', l.engagement, 'var(--v)'], ['Conseillé', l.conseille, 'var(--c)'], ['Marché', l.marche, 'var(--n)']]) : '<span class="val-p v">Engagement reçu</span>';
        px = '<b>' + eur(l.engagement) + '</b>' + jour(l.cree_le);
      }
      const o = S.ouvert === l.id;
      return '<div class="val-r"><button data-l="' + esc(l.id) + '" aria-expanded="' + o + '"><div><div class="val-nm">' + esc(l.nom) + (l.annee ? ' ' + l.annee : '') + '</div><div class="val-me"><span class="val-im">' + esc(l.immat || l.vin) + '</span>' + (l.km != null ? nb(l.km) + ' km, ' : '') + esc(l.site) + '</div></div><div class="val-mi">' + mi + '</div><div class="val-px">' + px + '</div></button>' + (o ? histo(l) : '') + '</div>';
    }
    function histo(l) {
      if (!S.histo) return '<div class="val-x"><span>Chargement…</span></div>';
      return '<div class="val-x">' + S.histo.map(h => '<div><b>' + jour(h.le) + '</b><span>' + (STATUT[h.statut] || '') + '</span><span>' + esc(h.demandeur || '') + (h.km != null ? ', ' + nb(h.km) + ' km' : '') + '</span><b>' + eur(h.engagement) + '</b></div>').join('')
        + (S.d.droits.chef && l.reduit != null && l.reduit !== l.engagement ? '<span>Le vendeur a reçu ' + eur(l.reduit) + ' par mail.</span>' : '') + (l.lieu ? '<span>À retirer : ' + esc(l.lieu) + '</span>' : '') + '</div>';
    }
    function dessiner() {
      const d = S.d, foc = doc.activeElement && doc.activeElement.id === 'val-q' ? doc.activeElement.selectionStart : null;
      if (!d) { anchor.innerHTML = '<div class="val"><div class="val-vi">' + (S.erreur ? 'La page n’a pas pu s’ouvrir.' : 'Chargement…') + '</div></div>'; return; }
      if (!d.droits || !d.droits.acces) { anchor.innerHTML = ''; const w = doc.defaultView || window; if (w.self === w.top) w.location.replace('/fr/accueil'); return; }
      const c = d.compteurs || {}, b = d.bilan, chef = d.droits.chef;
      let h = '<div class="val"><div class="val-h"><div><h1>Suivi Alcopa</h1>' + (d.lu_le ? '<small>Mis à jour le ' + jour(d.lu_le) + ' à ' + new Date(d.lu_le).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) + '</small>' : '') + '</div>'
        + (d.sites.length > 1 ? '<label class="val-in"><select id="val-s" aria-label="Site"><option value="">Tous les sites</option>' + d.sites.map(s => '<option value="' + s.id + '"' + (String(s.id) === S.site ? ' selected' : '') + '>' + esc(s.nom) + '</option>').join('') + '</select></label>' : '')
        + '<label class="val-in">' + ico('loupe') + '<input id="val-q" type="search" placeholder="Plaque, VIN ou modèle" aria-label="Rechercher" value="' + esc(S.q) + '"></label></div>';
      if (!d.lu_le) { anchor.innerHTML = h + '<div class="val-vi"><b>Aucune donnée Alcopa pour l’instant</b><br>Les voitures apparaîtront après la première lecture du site Alcopa.</div></div>'; return; }
      if (chef && b) {
        const n = d.avance.n, tot = Number(b.vente) || 1, sur = Number(b.surplus), part = Number(b.part);
        h += '<div class="val-t"><button class="val-a' + (n ? '' : ' ok') + '" data-v="avance"><b>' + (n ? eur(d.avance.montant) : 'À jour') + '</b>' + (n ? 'd’engagements sans avance versée, sur ' + pl(n, 'voiture déjà reçue avec sa carte grise', 'voitures déjà reçues avec leur carte grise') : 'Aucune avance en attente') + '</button>'
          + '<div class="val-g"><b>' + eur(part) + '</b>Votre part estimée du surplus en ' + new Date().getFullYear() + ', sur ' + pl(b.n, 'vente', 'ventes')
          + (!b.n ? '' : '<div class="val-br"><span style="flex:' + b.garanti + ';background:var(--c);color:var(--n)">' + eur(b.garanti) + '</span><span style="flex:' + (sur - part) + ';background:#fff"></span><span style="flex:' + part + ';background:var(--n)"></span></div>'
          + '<div class="val-lg"><span><i style="background:var(--c)"></i>garanti</span><span><i style="background:#fff"></i>surplus gardé par Alcopa</span><span><i style="background:var(--n)"></i>votre part</span></div>') + '</div></div>';
      }
      h += '<div class="val-o" role="group" aria-label="Voitures à afficher">' + VUES.filter(v => chef || v[0] === 'corriger' || v[0] === 'cotees').map(v => '<button data-v="' + v[0] + '" class="' + (S.vue === v[0] ? 'on' : '') + '" aria-pressed="' + (S.vue === v[0]) + '">' + ico(v[0]) + '<b>' + nb(c[v[0]]) + '</b>' + v[1] + '</button>').join('') + '</div>';
      if (S.erreur) h += '<div class="val-vi">La liste n’a pas pu se charger. ' + esc(S.erreur) + '</div>';
      else if (S.charge) h += '<div class="val-vi">Chargement…</div>';
      else if (!d.lignes.length) h += '<div class="val-vi">' + (S.q ? 'Aucune voiture ne correspond à « ' + esc(S.q) + ' » ici.' : RIEN[S.vue]) + '</div>';
      else {
        const pages = Math.ceil(d.total / 40);
        h += '<div class="val-li">' + d.lignes.map(ligne).join('') + '</div>' + (pages > 1 ? '<div class="val-pg"><button data-p="-1"' + (S.page < 2 ? ' disabled' : '') + '>Précédent</button>' + S.page + ' sur ' + pages + '<button data-p="1"' + (S.page >= pages ? ' disabled' : '') + '>Suivant</button></div>' : '');
      }
      anchor.innerHTML = h + '</div>';
      if (foc != null) { const q = doc.getElementById('val-q'); q.focus(); q.setSelectionRange(foc, foc); }
    }
    const clic = async e => {
      const b = e.target.closest('button'); if (!b || !anchor.contains(b)) return;
      if (b.dataset.v) { S.vue = b.dataset.v; S.page = 1; S.ouvert = null; charger(); }
      else if (b.dataset.p) { S.page += Number(b.dataset.p); S.ouvert = null; charger(); anchor.scrollIntoView({ block: 'start' }); }
      else if (b.dataset.l) {
        const id = b.dataset.l; S.ouvert = S.ouvert === id ? null : id; S.histo = null; dessiner();
        const r = anchor.querySelector('[data-l="' + id + '"]'); if (r) r.focus();
        if (!S.ouvert) return;
        const l = S.d.lignes.find(x => x.id === id); let t;
        try { t = await rpc('vo_alcopa_vehicule', { p_vin: l.vin, p_immat: l.immat }); } catch (_) { t = []; }
        if (S.ouvert === id) { S.histo = t; dessiner(); const z = anchor.querySelector('[data-l="' + id + '"]'); if (z) z.focus(); }
      }
    };
    const saisie = e => { if (e.target.id !== 'val-q') return; S.q = e.target.value; clearTimeout(frappe); frappe = setTimeout(() => { S.page = 1; S.ouvert = null; charger(true); }, 350); };
    const choix = e => { if (e.target.id !== 'val-s') return; S.site = e.target.value; S.page = 1; S.ouvert = null; charger(); };
    anchor.addEventListener('click', clic); anchor.addEventListener('input', saisie); anchor.addEventListener('change', choix);
    dessiner(); charger();
    return () => { jeton++; clearTimeout(frappe); anchor.removeEventListener('click', clic); anchor.removeEventListener('input', saisie); anchor.removeEventListener('change', choix); anchor.innerHTML = ''; };
  }
});
