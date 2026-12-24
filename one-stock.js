// ============================================================================
//  ONE STOCK — module One Data (OD.define)  v3
//  v3 (24/12/2026) : écran ouvert signalé en vert dans le menu.
//  v2 (23/12/2026) : tous les écrans du cycle VO, menu rangé par moment du métier.
//    Les écrans de one-stock-ecrans s'ouvrent selon one_stock_droits().ecrans.
//  v1 (23/12/2026) : la page unique de One Stock (/fr/one-stock).
//    * un menu à gauche (en haut sur téléphone), un écran à la fois ;
//    * chaque écran reste un module à part : un nouvel écran s'ajoute par une
//      ligne dans ECRANS, sans rien changer dans WeWeb ;
//    * le menu ne montre que les écrans ouverts au compte par la base. Aucun
//      écran ouvert : retour à l'accueil, sans rien laisser voir.
//    L'écran affiché est dans l'adresse (#alcopa) : on peut l'envoyer ou recharger.
// ============================================================================
OD.define('one-stock', {
  async mount(anchor, ctx) {
    'use strict';
    const sb = ctx.supabase, doc = anchor.ownerDocument || document, win = doc.defaultView || window;
    const ECRANS = [
      { cle: 'matin', nom: 'Ce matin', moment: '', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M12 4V2M5 6L4 5M19 6l1-1M3 13H1m22 0h-2M7 14a5 5 0 0 1 10 0M3 18h18M7 21h10"/>' },
      { cle: 'rachats', nom: 'Rachats', moment: 'Acheter', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 4-6 8-6s8 2 8 6"/>' },
      { cle: 'reprises', nom: 'Reprises', moment: 'Acheter', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M4 9h13l-3-4M20 15H7l3 4"/>' },
      { cle: 'cote', nom: 'Cote', moment: 'Acheter', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M18 6a7 7 0 1 0 0 12M4 10h10M4 14h9"/>' },
      { cle: 'arrivees', nom: 'Arrivées', moment: 'Acheter', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M3 12h12M11 7l5 5-5 5M20 4v16"/>' },
      { cle: 'atelier', nom: 'Atelier', moment: 'Préparer', module: 'vo-atelier', droits: 'vo_atelier_droits', ico: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.6-.4-.4-2.6z"/>' },
      { cle: 'parc', nom: 'Parc', moment: 'Préparer', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M4 3h16v18H4zM10 17V7h3.5a3 3 0 0 1 0 6H10"/>' },
      { cle: 'demandes', nom: 'Demandes', moment: 'Vendre', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13M15.5 15.5L21 21"/>' },
      { cle: 'livraisons', nom: 'Livraisons', moment: 'Vendre', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>' },
      { cle: 'marchands', nom: 'Marchands', moment: 'Vendre', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4"/>' },
      { cle: 'alcopa', nom: 'Alcopa', moment: 'Vendre', module: 'vo-alcopa', droits: 'vo_alcopa_droits', ico: '<path d="m13 6 5 5M9.500 9.500l5 5M11.200 7.800l5-5 5 5-5 5zM12 12l-8.500 8.500M3 21h8"/>' },
      { cle: 'registre', nom: 'Registre', moment: 'Suivre', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM9 8h6M9 12h6"/>' },
      { cle: 'pilotage', nom: 'Pilotage', moment: 'Suivre', module: 'one-stock-ecrans', droits: 'one_stock_droits', ico: '<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>' },
    ];

    anchor.innerHTML = '';
    if (!doc.getElementById('ost-css')) {
      const st = doc.createElement('style'); st.id = 'ost-css';
      st.textContent = `
.ost{--n:#1F4A85;--b:#2a5ea9;--c:#acc5e4;display:flex;gap:20px;align-items:flex-start;max-width:1400px;margin:0 auto;padding:16px;font-family:"Nunito Sans",system-ui,sans-serif;color:var(--n);box-sizing:border-box}
.ost *{box-sizing:border-box}
.ost-m{flex:none;width:158px;position:sticky;top:16px;background:var(--n);border-radius:18px;padding:16px 10px 12px;display:flex;flex-direction:column;gap:2px;max-height:calc(100vh - 32px);overflow-y:auto}
.ost-m small{color:var(--c);font-size:12.5px;font-weight:700;padding:10px 10px 3px}
.ost-m strong{color:#fff;font-size:17px;font-weight:800;line-height:1.15;padding:0 10px;margin-bottom:8px}
.ost-m button{display:flex;align-items:center;gap:10px;min-height:40px;border:0;border-radius:10px;background:none;color:#fff;font:700 14.5px/1.2 "Nunito Sans",system-ui,sans-serif;cursor:pointer;padding:6px 10px;text-align:left}
.ost-m button:hover{background:var(--b)}.ost-m button[aria-current]{background:#53bda7;color:#fff}
.ost-m button:focus-visible{outline:3px solid var(--c);outline-offset:2px}
.ost-m svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.ost-c{flex:1;min-width:0}
.ost-v{padding:44px 20px;text-align:center;font-size:15px}
.ost-v button{display:block;margin:14px auto 0;min-height:44px;padding:0 18px;border:0;border-radius:11px;background:#53bda7;color:#fff;font:800 15px "Nunito Sans",system-ui,sans-serif;cursor:pointer}
@media(max-width:900px){.ost{flex-direction:column;align-items:stretch;gap:12px;padding:10px}.ost-m{position:static;width:auto;flex-direction:row;align-items:center;padding:6px;border-radius:14px;overflow-x:auto;max-height:none}.ost-m small{display:none}.ost-m strong{margin:0 8px;padding:0;white-space:nowrap}.ost-m button{flex:none;gap:7px;min-height:44px;padding:0 13px}.ost-m svg{width:20px;height:20px}}`;
      doc.head.appendChild(st);
    }

    // ------------------------------------------------------------- droits
    const vus = {};                                                 // un seul appel par fonction de droits
    const lire = async e => { const r = await (vus[e.droits] = vus[e.droits] || sb.rpc(e.droits).then(x => x)); if (r.error) throw r.error; const d = r.data; return !!(d && d.acces && (!d.ecrans || d.ecrans.includes(e.cle))); };
    const reponses = await Promise.allSettled(ECRANS.map(lire));
    const ouverts = ECRANS.filter((e, i) => reponses[i].status === 'fulfilled' && reponses[i].value);
    if (!ouverts.length) {
      if (reponses.some(r => r.status === 'rejected')) {
        anchor.innerHTML = '<div class="ost-v">La page ne répond pas.<button type="button">Réessayer</button></div>';
        anchor.querySelector('button').onclick = () => win.location.reload();
      } else if (win.self === win.top) win.location.replace('/fr/accueil');
      return;
    }

    // ------------------------------------------------------------- page
    anchor.innerHTML = '<div class="ost"><nav class="ost-m" aria-label="One Stock"><strong>One Stock</strong>'
      + ouverts.map((e, i) => (e.moment && (!i || ouverts[i - 1].moment !== e.moment) ? '<small>' + e.moment + '</small>' : '') + '<button type="button" data-ecran="' + e.cle + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + e.ico + '</svg>' + e.nom + '</button>').join('')
      + '</nav><div class="ost-c"></div></div>';
    const menu = anchor.querySelector('.ost-m'), zone = anchor.querySelector('.ost-c');
    let actuel = null;
    function montrer(cle, ecrire, props) {
      const e = ouverts.find(x => x.cle === cle) || ouverts[0];
      if (e.cle === actuel && !props) return;
      actuel = e.cle;
      menu.querySelectorAll('button').forEach(b => { if (b.dataset.ecran === e.cle) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
      doc.querySelectorAll('.voa-ov,.ose-ov').forEach(o => o.remove());      // une fiche restée ouverte
      doc.documentElement.style.overflow = '';
      // Une ancre neuve : le socle la voit apparaître et y monte le module.
      const a = doc.createElement('div'); a.setAttribute('data-od-module', e.module);
      a.setAttribute('data-od-props', JSON.stringify(Object.assign({ ecran: e.cle }, props)));
      const bt = menu.querySelector('[aria-current]'); if (bt && menu.scrollWidth > menu.clientWidth) menu.scrollLeft = bt.offsetLeft - 60;
      zone.replaceChildren(a);
      if (ecrire) { try { win.history.replaceState(win.history.state, '', win.location.pathname + win.location.search + '#' + e.cle); } catch (x) {} }
    }
    menu.onclick = ev => { const b = ev.target.closest('[data-ecran]'); if (b) montrer(b.dataset.ecran, true); };
    // Un écran en ouvre un autre, avec une voiture ou un filtre.
    zone.addEventListener('ost:aller', ev => { const d = ev.detail || {}; if (ouverts.some(x => x.cle === d.ecran)) { montrer(d.ecran, true, { vin: d.vin || null, filtre: d.filtre || null }); try { win.scrollTo({ top: 0 }); } catch (x) {} } });
    montrer(String(win.location.hash || '').slice(1), false);
  }
});
