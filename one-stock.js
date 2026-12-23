// ============================================================================
//  ONE STOCK — module One Data (OD.define)  v1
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
      { cle: 'atelier', nom: 'Atelier', module: 'vo-atelier', droits: 'vo_atelier_droits', ico: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.6-.4-.4-2.6z"/>' },
      { cle: 'alcopa', nom: 'Alcopa', module: 'vo-alcopa', droits: 'vo_alcopa_droits', ico: '<path d="m13 6 5 5M9.500 9.500l5 5M11.200 7.800l5-5 5 5-5 5zM12 12l-8.500 8.500M3 21h8"/>' },
    ];

    anchor.innerHTML = '';
    if (!doc.getElementById('ost-css')) {
      const st = doc.createElement('style'); st.id = 'ost-css';
      st.textContent = `
.ost{--n:#1F4A85;--b:#2a5ea9;--c:#acc5e4;display:flex;gap:20px;align-items:flex-start;max-width:1400px;margin:0 auto;padding:16px;font-family:"Nunito Sans",system-ui,sans-serif;color:var(--n);box-sizing:border-box}
.ost *{box-sizing:border-box}
.ost-m{flex:none;width:104px;position:sticky;top:16px;background:var(--n);border-radius:18px;padding:16px 8px 10px;display:flex;flex-direction:column;gap:4px}
.ost-m strong{color:#fff;font-size:17px;font-weight:800;line-height:1.15;text-align:center;margin-bottom:12px}
.ost-m button{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:60px;justify-content:center;border:0;border-radius:12px;background:none;color:#fff;font:700 13.5px/1.2 "Nunito Sans",system-ui,sans-serif;cursor:pointer;padding:8px 4px}
.ost-m button:hover{background:var(--b)}.ost-m button[aria-current]{background:#fff;color:var(--n)}
.ost-m button:focus-visible{outline:3px solid var(--c);outline-offset:2px}
.ost-m svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.ost-c{flex:1;min-width:0}
.ost-v{padding:44px 20px;text-align:center;font-size:15px}
.ost-v button{display:block;margin:14px auto 0;min-height:44px;padding:0 18px;border:0;border-radius:11px;background:var(--b);color:#fff;font:800 15px "Nunito Sans",system-ui,sans-serif;cursor:pointer}
@media(max-width:900px){.ost{flex-direction:column;align-items:stretch;gap:12px;padding:10px}.ost-m{position:static;width:auto;flex-direction:row;align-items:center;padding:6px;border-radius:14px;overflow-x:auto}.ost-m strong{margin:0 8px;white-space:nowrap}.ost-m button{flex-direction:row;gap:7px;min-height:44px;padding:0 14px}.ost-m svg{width:20px;height:20px}}`;
      doc.head.appendChild(st);
    }

    // ------------------------------------------------------------- droits
    const lire = async e => { const r = await sb.rpc(e.droits); if (r.error) throw r.error; return !!(r.data && r.data.acces); };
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
      + ouverts.map(e => '<button type="button" data-ecran="' + e.cle + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + e.ico + '</svg>' + e.nom + '</button>').join('')
      + '</nav><div class="ost-c"></div></div>';
    const menu = anchor.querySelector('.ost-m'), zone = anchor.querySelector('.ost-c');
    let actuel = null;
    function montrer(cle, ecrire) {
      const e = ouverts.find(x => x.cle === cle) || ouverts[0];
      if (e.cle === actuel) return;
      actuel = e.cle;
      menu.querySelectorAll('button').forEach(b => { if (b.dataset.ecran === e.cle) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
      doc.querySelectorAll('.voa-ov').forEach(o => o.remove());      // une fiche restée ouverte
      doc.documentElement.style.overflow = '';
      // Une ancre neuve : le socle la voit apparaître et y monte le module.
      const a = doc.createElement('div'); a.setAttribute('data-od-module', e.module);
      zone.replaceChildren(a);
      if (ecrire) { try { win.history.replaceState(win.history.state, '', win.location.pathname + win.location.search + '#' + e.cle); } catch (x) {} }
    }
    menu.onclick = ev => { const b = ev.target.closest('[data-ecran]'); if (b) montrer(b.dataset.ecran, true); };
    montrer(String(win.location.hash || '').slice(1), false);
  }
});
