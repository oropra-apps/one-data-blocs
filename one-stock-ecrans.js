// ============================================================================
//  ONE STOCK, les écrans du cycle VO — module One Data (OD.define)  v3
//  v7 (24/12/2026) : à l'arrivée, alerte au-delà de la tolérance signée (2 %).
//  v6 (24/12/2026) : repère marchand masqué quand il n'est pas crédible.
//  v5 (24/12/2026) : cote calculée sur les ventes et reprises réelles du groupe ;
//  photos approchantes dans les arrivées et les rachats.
//  v4 (24/12/2026) : fiche de reprise cosignée (date de reprise, kilométrage
//  estimé), et compteur comparé au kilométrage signé à la réception.
//  v3 (23/12/2026) : les photos de reprise mal cadrées sont signalées au chef.
//  v2 (23/12/2026) : livraisons lues aussi sur les bons de commande, heure à fixer.
//  v1 (23/12/2026) : ce matin, rachats, reprises, cote, arrivées, parc, demandes,
//    livraisons, marchands, registre, pilotage. Un seul module : la page One Stock
//    lui passe l'écran voulu par data-od-props {"ecran": "parc"}.
//    Base : fonctions os_* (migration 20261223200000_one_stock), droits relus à
//    chaque appel. Couleurs de la charte seulement.
//    Un geste sur un autre écran passe par l'événement « ost:aller » {ecran, vin, filtre}.
// ============================================================================
OD.define('one-stock-ecrans', {
  async mount(anchor, ctx) {
    'use strict';
    const sb = ctx.supabase, doc = anchor.ownerDocument || document, win = doc.defaultView || window;
    const P = ctx.props || {}, ECRAN = P.ecran || 'matin';
    const S = Object.assign({ vue: '', site: '', q: '', page: 1, tranche: '', d: null, erreur: '', charge: false }, P.filtre || {});
    let jeton = 0, ov = null, retour = null;

    // ------------------------------------------------------------- outils
    const esc = s => s == null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const nb = n => Number(n || 0).toLocaleString('fr-FR');
    const eur = n => n == null ? '—' : nb(Math.round(Number(n))) + ' €';
    const plur = (n, a, b) => nb(n) + ' ' + (n > 1 ? b : a);
    const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const date = d => { const x = typeof d === 'string' && d.length === 10 ? d + 'T12:00:00' : d; return new Date(x); };
    const jour = (d, o) => d ? date(d).toLocaleDateString('fr-FR', o || { day: 'numeric', month: 'short' }) : '';
    const heure = d => new Date(d).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const quand = d => { const j = Math.round((new Date(iso(new Date()) + 'T12:00:00') - new Date(iso(new Date(d)) + 'T12:00:00')) / 864e5); return j <= 0 ? 'aujourd’hui' : j === 1 ? 'hier' : 'il y a ' + j + ' jours'; };
    const nom = (a, b) => { const x = String(b || ''), y = String(a || ''); return x.toUpperCase().startsWith(y.toUpperCase()) ? x : (y + ' ' + x).trim(); };
    const court = l => nom(l.marque, l.modele || l.famille);
    const nombre = v => { const x = String(v == null ? '' : v).replace(/[^\d,.]/g, '').replace(',', '.'); return x === '' ? null : Number(x); };
    const rpc = async (n, a) => { const r = await sb.rpc(n, a || {}); if (r.error) throw new Error(r.error.message || 'Le serveur n’a pas répondu.'); return r.data; };
    const aller = (ecran, plus) => anchor.dispatchEvent(new (win.CustomEvent)('ost:aller', { bubbles: true, detail: Object.assign({ ecran }, plus) }));
    function dire(txt, mal) {
      let t = doc.getElementById('ose-toast');
      if (!t) { t = doc.createElement('div'); t.id = 'ose-toast'; t.setAttribute('role', 'status'); doc.body.appendChild(t); }
      t.textContent = txt; t.className = 'on' + (mal ? ' mal' : ''); clearTimeout(t._m); t._m = setTimeout(() => { t.className = ''; }, mal ? 6000 : 2800);
    }
    const PI = { tel: 'M6 3h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2', croix: 'M6 6l12 12M18 6L6 18', loupe: 'M10.5 17a6.5 6.5 0 1 1 0-13 6.500 6.500 0 0 1 0 13M15.500 15.500L21 21', ok: 'M5 12l5 5L20 7', cle: 'M8 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8M12 12h9M18 12v4',
      atelier: 'M14.500 6.500a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5L15 12l-3-3z', agenda: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', euro: 'M18 6a7 7 0 1 0 0 12M4 10h10M4 14h9', fleche: 'M5 12h14M13 6l6 6-6 6', gens: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 4-6 8-6s8 2 8 6', annonce: 'M5 4h14v16H5zM8.500 9h7M8.500 13h7M8.500 17h4', reprise: 'M4 9h13l-3-4M20 15H7l3 4', entree: 'M3 12h12M11 7l5 5-5 5M20 4v16', camion: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4', prix: 'M20 12l-8 8-9-9V3h8zM7.500 7.500h.1' };
    const ico = k => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + PI[k] + '"/></svg>';
    // Silhouettes : la forme suit le modèle, la couleur suit la voiture (toujours la même pour un VIN).
    const FORMES = {
      city: ['M32 72c-3-14 0-24 10-27l14-4 15-18c3-4 8-6 13-6h42c8 0 13 3 17 9l11 17c12 3 16 9 16 20v9z', 'M67 41l12-14c2-3 5-4 9-4h12v18zM106 23h19c5 0 8 2 11 6l8 12h-38z', 60, 142],
      suv: ['M20 72V43c0-5 3-8 8-9l12-2 12-14c3-4 8-6 13-6h62c8 0 13 3 17 8l13 15c15 3 22 9 22 20v17z', 'M52 36l10-13c2-3 5-4 9-4h18v17zM95 19h31c5 0 8 2 11 5l10 12H95z', 54, 146],
      berline: ['M13 72c-2-13 2-21 14-24l22-8 22-14c5-3 10-5 17-5h26c10 0 17 3 24 8l18 13c18 2 28 8 28 20v10z', 'M62 41l17-11c4-2 8-3 12-3h6v14zM103 27h12c7 0 12 2 17 5l12 9h-41z', 47, 151]
    };
    function silhouette(l) {
      const m = String(l.modele || l.famille || l.voiture || l.nom || '').toUpperCase(), f = /CROSS|RAV|C-HR|CHR|NX|RX|UX|LBX|BZ|RZ|LAND|HIGH|3008|2008|5008|KUGA|TIGUAN|CAPTUR|KADJAR|QASHQAI|DUSTER|SUV|PROACE|X[1-7]\b/.test(m) ? 'suv' : /COROLLA|AURIS|CAMRY|PRIUS|MIRAI|\bES\b|\bIS\b|308|508|GOLF|FOCUS|MEGANE|S[ée]rie/i.test(m) ? 'berline' : 'city';
      const c = ['#2a5ea9', '#53bda7', '#fac055', '#7fa3d4'][[...String(l.vin || l.immat || m)].reduce((a, x) => a + x.charCodeAt(0), 0) % 4], F = FORMES[f];
      return '<svg class="v" viewBox="0 0 200 92" aria-hidden="true"><ellipse cx="100" cy="85" rx="88" ry="4" fill="#1F4A85" opacity=".16"/><path d="' + F[0] + '" fill="' + c + '"/><path d="' + F[1] + '" fill="#eef4fc"/><path d="M' + (F[3] + 21) + ' 48l9 3v6h-10z" fill="#fff"/><g fill="#1F4A85"><circle cx="' + F[2] + '" cy="72" r="14"/><circle cx="' + F[3] + '" cy="72" r="14"/></g><g fill="#d6e2f2"><circle cx="' + F[2] + '" cy="72" r="6.5"/><circle cx="' + F[3] + '" cy="72" r="6.5"/></g></svg>';
    }
    const aPhoto = l => /^https?:/.test(l.photo || ''), legende = l => l.photo_type === 'proche' ? 'Modèle proche' : l.photo_type === 'constructeur' ? 'Visuel constructeur' : '';
    const image = l => '<span class="im' + (l.photo_type === 'constructeur' ? ' cs' : '') + '"' + (legende(l) ? ' title="' + legende(l) + '"' : '') + '>' + (aPhoto(l) ? '<img loading="lazy" alt="' + legende(l) + '" src="' + esc(l.photo) + '">' + (l.photo_type === 'proche' ? '<em>modèle proche</em>' : '') : silhouette(l)) + '</span>';
    const grand = l => '<div class="s' + (aPhoto(l) ? ' ph' + (l.photo_type === 'constructeur' ? ' cs' : '') : '') + '">' + (aPhoto(l) ? '<img loading="lazy" alt="' + legende(l) + '" src="' + esc(l.photo) + '">' + (l.photo_type === 'proche' ? '<em>modèle proche</em>' : '') : silhouette(l)) + '</div>';
    const p = (t, c, i) => '<span class="p ' + (c || '') + '">' + (i ? ico(i) : '') + esc(t) + '</span>';
    const lien = l => l.id_client ? '<a href="/fr/fiche-client?idvu=' + esc(l.id_client) + '">' + esc(l.client || l.nom || 'Fiche client') + '</a>' : esc(l.client || l.nom || '');
    const tel = t => { const x = String(t || '').replace(/[^\d+]/g, ''); return x.length < 9 ? '' : '<a class="b" href="tel:' + x + '">' + ico('tel') + esc(x.replace(/^\+33/, '0').replace(/^00?(\d)(\d\d)(\d\d)(\d\d)(\d\d)$/, '0$1 $2 $3 $4 $5')) + '</a>'; };
    const infos = (...x) => '<span class="me">' + x.filter(Boolean).map(esc).join(' · ') + '</span>';
    const km = n => n == null ? '' : nb(n) + ' km';
    const vide = (a, b) => '<div class="vi"><b>' + a + '</b>' + (b || '') + '</div>';

    // ------------------------------------------------------------- styles
    if (!doc.getElementById('ose-css')) {
      const st = doc.createElement('style'); st.id = 'ose-css';
      st.textContent = `
.ose,.ose-ov,#ose-toast{--n:#1F4A85;--b:#2a5ea9;--v:#53bda7;--j:#fac055;--c:#acc5e4;--t:#54678a;--l:#e2eaf5;--f:#eef4fc;font-family:"Nunito Sans",system-ui,sans-serif;color:var(--n);font-size:15px;line-height:1.4;box-sizing:border-box}
.ose *,.ose-ov *{box-sizing:border-box}.ose{padding:8px 4px 48px}.ose button,.ose input,.ose select,.ose textarea,.ose-ov button,.ose-ov input,.ose-ov select,.ose-ov textarea{font:inherit;color:inherit}
.ose :focus-visible,.ose-ov :focus-visible{outline:3px solid var(--c);outline-offset:2px}
.ose .i,.ose-ov .i{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ose svg.v,.ose-ov svg.v{display:block;width:100%}
.ose a,.ose-ov a{color:var(--b);font-weight:700;text-underline-offset:3px}
.ose .h{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:16px}.ose .h h1{font-size:25px;line-height:1.2;font-weight:800;margin:0 auto 0 0;letter-spacing:-.3px;color:var(--n);text-wrap:balance}.ose .h h1 small{display:block;font-size:14.5px;font-weight:600;color:var(--t);letter-spacing:0;margin-top:4px}
.ose .in,.ose-ov .in{display:flex;align-items:center;gap:8px;border:1.5px solid var(--l);border-radius:11px;background:#fff;padding:0 12px;height:44px;color:var(--t)}.ose .in input,.ose .in select{border:0;outline:0;background:none;color:var(--n);font-weight:700;height:100%;width:100%;min-width:0}.ose .in:focus-within{border-color:var(--b)}.ose .in.q{flex:0 1 290px}
.ose .on{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.ose .on button{border:0;background:var(--f);border-radius:12px;min-height:44px;padding:6px 16px;font-weight:800;cursor:pointer;color:var(--b);display:flex;gap:9px;align-items:center}.ose .on button b{font-size:18px;color:var(--n)}.ose .on button:hover{background:#dfeaf8}.ose .on button[aria-pressed=true]{background:var(--b);color:#fff}.ose .on button[aria-pressed=true] b{color:#fff}
.ose .li{display:grid;gap:8px}
.ose .l{display:grid;grid-template-columns:112px minmax(0,1.35fr) minmax(0,1.2fr) auto;gap:8px 18px;align-items:center;background:#fff;border:1px solid var(--l);border-radius:14px;padding:11px 14px 11px 11px;text-align:left;width:100%}
.ose button.l{cursor:pointer}.ose button.l:hover{border-color:var(--c);box-shadow:0 6px 18px rgba(31,74,133,.08)}
.ose .im,.ose-ov .im{display:grid;place-items:center;width:112px;height:74px;border-radius:9px;background:var(--f);overflow:hidden;padding:9px}.ose .im img,.ose-ov .im img{width:calc(100% + 18px);height:calc(100% + 18px);margin:-9px;object-fit:cover}
.ose .im{position:relative}.ose .im em,.ose .s em{position:absolute;left:0;right:0;bottom:0;background:rgba(31,74,133,.82);color:#fff;font-style:normal;font-size:11.5px;font-weight:700;text-align:center;padding:2px 4px}.ose .im.cs img,.ose .s.cs img{object-fit:contain}.ose .s.ph{position:relative;padding:0!important;height:150px;overflow:hidden}.ose .s.ph img{width:100%;height:100%;object-fit:cover;display:block}.ose .he>.s.ph{height:auto;min-height:230px}.ose .he>.s.ph img{position:absolute;inset:0}
.ose .q4{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-bottom:14px}.ose .q4>div{background:var(--f);border-radius:16px;padding:16px 18px}.ose .q4>div:first-child{background:var(--n);color:#fff}.ose .q4 span{display:block;font-size:14px;font-weight:800}.ose .q4 b{display:block;font-size:29px;font-weight:800;line-height:1.15;margin:3px 0}.ose .q4 small{display:block;font-size:13.5px;font-weight:600}
.ose .sr{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}.ose .sr button{border:1.5px solid var(--l);background:#fff;border-radius:10px;min-height:40px;padding:0 12px;font-weight:800;font-size:14px;cursor:pointer;display:inline-flex;gap:8px;align-items:center;color:var(--n)}.ose .sr button[aria-pressed=false]{color:var(--t);background:var(--f);opacity:.75}.ose .sr svg{width:14px;height:14px}
.ose .ef{display:grid;gap:0;margin:0;padding:0;list-style:none}.ose .ef li{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid var(--l);font-weight:600}.ose .ef li:last-child{border:0}.ose .ef b{white-space:nowrap}
.ose .ve{display:grid;grid-template-columns:112px minmax(0,1fr);gap:12px;align-items:center;margin-bottom:14px}
.ose .nm{display:block;font-size:16.5px;font-weight:800;line-height:1.25;overflow-wrap:anywhere}.ose .me,.ose-ov .me{display:block;font-size:13.5px;color:var(--t)}
.ose .ps{display:flex;flex-wrap:wrap;gap:6px}.ose .p,.ose-ov .p{display:inline-flex;align-items:center;gap:5px;border-radius:8px;padding:4px 9px;font-size:13px;font-weight:800;background:var(--f);color:var(--b)}.ose .p .i,.ose-ov .p .i{width:14px;height:14px}.ose .p.v,.ose-ov .p.v{background:#fff;color:var(--n);box-shadow:inset 0 0 0 1.5px var(--v)}.ose .p.j,.ose-ov .p.j{background:var(--j);color:var(--n)}
.ose .ac{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;align-items:center}.ose .px{font-size:19px;font-weight:800;text-align:right;white-space:nowrap}.ose .px small{display:block;font-size:12.5px;font-weight:600;color:var(--t)}
.ose .b,.ose-ov .b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 15px;border-radius:11px;border:1.5px solid #d6e2f2;background:#fff;color:var(--b);font-weight:800;font-size:15px;cursor:pointer;text-decoration:none;white-space:nowrap}.ose .b:hover,.ose-ov .b:hover{background:var(--f)}.ose .b.p1,.ose-ov .b.p1{background:var(--b);border-color:var(--b);color:#fff}.ose .b.p1:hover,.ose-ov .b.p1:hover{background:var(--n)}.ose .b:disabled,.ose-ov .b:disabled{opacity:.5;cursor:default}
.ose .vi{padding:44px 20px;text-align:center;color:var(--t);background:#fff;border:1px solid var(--l);border-radius:14px}.ose .vi b{display:block;color:var(--n);font-size:17px;margin-bottom:4px}
.ose .pg{display:flex;justify-content:center;gap:12px;align-items:center;margin-top:16px;font-weight:700;color:var(--t)}
.ose .c{background:#fff;border:1px solid var(--l);border-radius:16px;padding:18px;min-width:0}.ose h2,.ose-ov h2{font-size:17px;font-weight:800;margin:0 0 12px;display:flex;align-items:center;gap:9px;color:var(--n)}.ose h2 .b{margin-left:auto}
.ose .g2{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:14px;align-items:start}.ose .gc{grid-template-columns:minmax(260px,1fr) minmax(0,2fr)}.ose .gd{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}.ose .g3{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
.ose .he{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);background:var(--n);color:#fff;border-radius:18px;overflow:hidden;margin-bottom:12px}.ose .he>div:first-child{background:linear-gradient(#acc5e4 74%,#7fa3d4 74%);display:grid;place-items:center;padding:22px 26px}.ose .he svg.v{max-width:380px}.ose .he>div:last-child{padding:24px;display:grid;gap:10px;align-content:center;justify-items:start}.ose .he b.t{font-size:25px;font-weight:800;line-height:1.15}.ose .he a:not(.b){color:#fff}.ose .he dl{display:flex;flex-wrap:wrap;gap:10px 24px;margin:4px 0}.ose .he dd{margin:0;font-size:22px;font-weight:800;line-height:1.1}.ose .he dt{font-size:13px}
.ose .kv{border:1px solid var(--l);border-radius:14px;background:#fff;overflow:hidden;display:flex;flex-direction:column}.ose .kv .s{background:linear-gradient(#d6e2f2 74%,#acc5e4 74%);padding:12px 34px}.ose .kv>div:last-child{padding:12px 14px;display:grid;gap:6px;justify-items:start}
.ose .cp{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin:14px 0}.ose .cp button{border:0;border-radius:14px;background:var(--f);padding:14px 16px;display:flex;gap:13px;align-items:center;text-align:left;cursor:pointer;min-height:74px}.ose .cp button:hover{background:#dfeaf8}.ose .cp button.j{background:var(--j)}.ose .cp b{display:block;font-size:25px;font-weight:800;line-height:1.05}.ose .cp span span{font-weight:700;font-size:14px}.ose .cp .i{width:24px;height:24px;color:var(--b)}.ose .cp .j .i{color:var(--n)}
.ose .kb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;align-items:start}.ose .kb>section{background:var(--f);border-radius:16px;padding:12px;display:grid;gap:10px}.ose .kb h2{margin:2px 4px;font-size:15.5px}.ose .kb h2 b{margin-left:auto}.ose .kb button{border:0;background:#fff;border-radius:12px;padding:12px;text-align:left;cursor:pointer;display:grid;gap:4px;box-shadow:0 1px 3px rgba(31,74,133,.1)}.ose .kb button:hover{box-shadow:0 6px 16px rgba(31,74,133,.16)}.ose .kb .p{justify-self:start}.ose .kb svg.v{max-width:150px;margin:0 auto 4px}.ose .kb .n{display:flex;justify-content:space-between;gap:8px;font-weight:800;font-size:16px}
.ose .se{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(212px,1fr);gap:10px;overflow-x:auto;padding-bottom:8px}.ose .se>section{background:var(--f);border-radius:16px;padding:12px;display:grid;gap:10px;align-content:start}.ose .se>section.auj{box-shadow:inset 0 0 0 2px var(--b)}.ose .se h2{font-size:15.5px;margin:2px 4px;text-transform:capitalize}.ose .se article{background:#fff;border-radius:12px;padding:12px;display:grid;gap:7px}.ose .se article strong{font-size:16px;line-height:1.25}
.ose .ck{display:flex;flex-wrap:wrap;gap:6px}.ose .ck button{border:1.5px solid #d6e2f2;background:#fff;border-radius:9px;min-height:38px;padding:0 10px;font-size:13px;font-weight:800;cursor:pointer;display:inline-flex;gap:5px;align-items:center;color:var(--n)}.ose .ck button[aria-pressed=true]{background:var(--v);border-color:var(--v)}.ose .se .ck{display:grid;grid-template-columns:1fr 1fr}.ose .se .ck button{padding:0 8px;font-size:12.5px;text-align:left}.ose .ck .i{width:14px;height:14px}
.ose .tr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}.ose .tr button{border:0;border-radius:12px;background:#fff;border:1px solid var(--l);padding:12px 14px;text-align:left;cursor:pointer}.ose .tr button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--b)}.ose .tr b{font-size:21px;font-weight:800;margin-right:6px}.ose .tr i{display:block;height:8px;border-radius:4px;background:var(--b);margin:8px 0 5px;min-width:4px}.ose .tr .x i{background:var(--j)}.ose .tr small{color:var(--t);font-size:13px}
.ose .of{display:flex;gap:10px;align-items:center;font-size:14px;padding:4px 0}.ose .of i{display:block;height:12px;border-radius:0 4px 4px 0;background:var(--c)}.ose .of .r i{background:var(--v)}.ose .of span:first-child{width:130px;flex:none;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ose .of>div{flex:1}
.ose .fo,.ose-ov .fo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.ose .fo .g,.ose-ov .fo .g{grid-column:1/-1}.ose label.f,.ose-ov label.f{display:grid;gap:5px;font-size:13.5px;font-weight:800;color:var(--t)}.ose .ch,.ose-ov .ch{width:100%;border:1.5px solid #d6e2f2;border-radius:10px;min-height:44px;padding:9px 12px;background:#fff;color:var(--n);font-weight:700;font-size:16px}.ose .ch:focus,.ose-ov .ch:focus{border-color:var(--b);outline:0}.ose-ov textarea.ch{min-height:76px;resize:vertical;font-weight:600}
.ose .tb{overflow-x:auto;background:#fff;border:1px solid var(--l);border-radius:14px}.ose table{border-collapse:collapse;width:100%;font-size:14px;font-variant-numeric:tabular-nums}.ose th{font-size:12.5px;font-weight:800;color:var(--t);text-align:left;padding:11px 12px;border-bottom:1px solid var(--l);white-space:nowrap}.ose td{padding:10px 12px;border-bottom:1px solid var(--f);vertical-align:top}.ose tr:last-child td{border-bottom:0}.ose .r{text-align:right}
.ose .st{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:14px}.ose .st div{background:var(--f);border-radius:14px;padding:15px 17px}.ose .st div:first-child{background:var(--n);color:#fff}.ose .st b{display:block;font-size:29px;font-weight:800;line-height:1.1}.ose .st small{font-size:14px;font-weight:600}
.ose .gr{position:relative}.ose .gr svg{display:block;width:100%;height:auto;overflow:visible}.ose .gr text{font:600 12px "Nunito Sans",system-ui,sans-serif;fill:var(--t)}.ose .gr text.f{font-weight:800;fill:var(--n);font-size:13px}.ose .bu{position:absolute;pointer-events:none;background:var(--n);color:#fff;border-radius:9px;padding:8px 11px;font-size:13px;line-height:1.4;white-space:nowrap;transform:translate(-50%,-112%);z-index:3}.ose .bu b{display:block}
.ose .lg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;font-weight:700;color:var(--t);margin-bottom:8px}.ose .lg i{display:inline-block;width:12px;height:12px;border-radius:3px;background:var(--b);margin-right:6px;vertical-align:-1px}.ose .lg i.t{height:3px;background:var(--j);vertical-align:3px;width:16px}
.ose details{margin-top:10px}.ose summary{cursor:pointer;color:var(--b);font-weight:800;padding:6px 0}
.ose-ov{position:fixed;inset:0;z-index:9990;background:rgba(31,74,133,.34);display:flex;justify-content:flex-end}.ose-ov .fi{width:min(620px,100%);height:100%;background:#f5f9ff;display:flex;flex-direction:column}.ose-ov .ft{display:flex;gap:14px;align-items:center;background:#fff;border-bottom:1px solid var(--l);padding:14px 18px}.ose-ov .ft h2{margin:0;flex:1;display:block;font-size:19px;min-width:0}.ose-ov .co{overflow:auto;padding:16px 18px 40px;display:grid;gap:14px;align-content:start}.ose-ov .s{background:#fff;border:1px solid var(--l);border-radius:16px;padding:16px}.ose-ov .ac{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.ose-ov .ph{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ose-ov .ph img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:9px;display:block;background:var(--f)}.ose-ov .gx{font-size:30px;font-weight:800;line-height:1.1}.ose .av,.ose-ov .av{border:2px solid var(--j);border-radius:12px;padding:12px 14px;background:#fff}.ose-ov ul{margin:0;padding:0;list-style:none}.ose-ov li{display:flex;gap:10px;justify-content:space-between;padding:8px 0;border-top:1px solid var(--f)}.ose-ov li:first-child{border:0}.ose-ov .ds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ose-ov .ds button{border:1.5px solid #d6e2f2;border-radius:12px;background:#fff;padding:12px;cursor:pointer;text-align:left;font-weight:800;min-height:78px}.ose-ov .ds button[aria-pressed=true]{background:var(--v);border-color:var(--v)}.ose-ov .ds small{display:block;font-weight:600;font-size:13px;margin-top:3px}
#ose-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:var(--n);color:#fff;font-weight:700;padding:13px 20px;border-radius:12px;z-index:9999;transition:.2s;max-width:90vw}#ose-toast.on{opacity:1;transform:translate(-50%,0)}#ose-toast.mal{background:var(--j);color:var(--n)}
@media(max-width:1080px){.ose .gd{grid-template-columns:1fr}.ose .l{grid-template-columns:96px minmax(0,1fr) auto}.ose .l .im{width:96px;height:66px}.ose .l>.ps{grid-column:2/-1;grid-row:2}.ose .l>.ac{grid-column:1/-1;justify-content:flex-start}.ose .g2{grid-template-columns:1fr}.ose .kb{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:820px){.ose .gc{grid-template-columns:1fr}}
@media(max-width:620px){.ose .l>:nth-child(n+3){grid-column:1/-1}.ose .gr text{font-size:19px}.ose .gr text.f{font-size:20px}.ose .h h1{flex:1 0 100%;font-size:22px}.ose .in{flex:1 1 44%}.ose .in.q{flex:1 1 100%}.ose .l{grid-template-columns:76px minmax(0,1fr);padding:10px}.ose .l .im{width:76px;height:54px;padding:5px}.ose .l>.ps,.ose .l>.ac,.ose .l>.px{grid-column:1/-1;grid-row:auto}.ose .l>.px{text-align:left}.ose .l .ac .b{flex:1}.ose .he{grid-template-columns:1fr}.ose .kb,.ose .tr{grid-template-columns:1fr 1fr}.ose .kb{grid-template-columns:1fr}.ose .on button{flex:1 1 40%}.ose .c{padding:14px}.ose-ov .ph{grid-template-columns:repeat(3,1fr)}.ose-ov .ds{grid-template-columns:1fr}.ose-ov .ds button{min-height:58px}}`;
      doc.head.appendChild(st);
    }

    // ------------------------------------------------------------- cadre commun
    const entete = (titre, sous, o) => { o = o || {}; const d = S.d; return '<div class="h"><h1>' + titre + (sous ? '<small>' + sous + '</small>' : '') + '</h1>'
      + (o.q ? '<label class="in q">' + ico('loupe') + '<input id="ose-q" type="search" aria-label="Rechercher" placeholder="' + esc(o.q) + '" value="' + esc(S.q) + '"></label>' : '')
      + (d && d.sites && d.sites.length > 1 ? '<label class="in"><select id="ose-site" aria-label="Site"><option value="">Tous les sites</option>' + d.sites.map(s => '<option value="' + s.id + '"' + (String(s.id) === String(S.site) ? ' selected' : '') + '>' + esc(s.nom) + '</option>').join('') + '</select></label>' : '') + (o.plus || '') + '</div>'; };
    const onglets = l => '<nav class="on" aria-label="Vues">' + l.map(x => '<button type="button" data-vue="' + x[0] + '" aria-pressed="' + (S.d.vue === x[0]) + '">' + (x[2] == null ? '' : '<b>' + nb(x[2]) + '</b>') + x[1] + '</button>').join('') + '</nav>';
    const pager = () => { const d = S.d, n = Math.ceil((d.total || 0) / (d.par_page || 25)); return n > 1 ? '<div class="pg"><button type="button" class="b" data-page="-1"' + (d.page <= 1 ? ' disabled' : '') + '>Précédent</button>' + d.page + ' / ' + n + '<button type="button" class="b" data-page="1"' + (d.page >= n ? ' disabled' : '') + '>Suivant</button></div>' : ''; };
    const liste = (rang, a, b) => S.d.lignes.length ? '<div class="li">' + S.d.lignes.map(rang).join('') + '</div>' + pager() : vide(a, S.q ? 'Aucun résultat pour cette recherche.' : b);
    const TYPES = { LOA: 'LOA', LLD: 'LLD', KINTO: 'Kinto', CREDIT: 'Crédit', CREDIT_BAIL: 'Crédit-bail', EASY: 'Easy' };
    const SOURCES = { leboncoin: 'leboncoin', la_centrale: 'La Centrale', la_centrale_favori: 'La Centrale, favori', site_web: 'Site web', bacs_constructeur: 'Site Toyota ou Lexus', appel_entrant: 'Appel' };
    const DEST = { garder: 'Remettre en vente', marchand: 'Marchand', alcopa: 'Alcopa' };

    // ------------------------------------------------------------- écrans
    const E = {};

    // Ce matin : la meilleure voiture à racheter, puis ce qui attend quelqu'un.
    E.matin = {
      async lire() {
        const d = await rpc('one_stock_droits'); if (!d.acces) return { droits: d };
        const r = { droits: d, m: {} }, demande = {
          rachats: ['rachats', 'os_rachats', { p: { jours: 0 } }], reprises: ['reprises', 'os_reprises', { p: {} }], demandes: ['demandes', 'os_demandes', { p: {} }], arrivees: ['arrivees', 'os_arrivees', { p: {} }],
          livraisons: ['livraisons', 'os_livraisons', { p: {} }], atelier: [null, 'vo_atelier_liste', { p: { par_page: 5 } }] };
        Object.keys(demande).forEach(k => { const x = demande[k]; if (x[0] && !d.ecrans.includes(x[0])) return; r.m[k] = null; rpc(x[1], x[2]).then(v => { r.m[k] = v || {}; }).catch(() => { r.m[k] = { ko: true }; }).finally(() => { if (anchor.isConnected) dessiner(); }); });
        return r;
      },
      html(d) {
        const m = d.m, ra = m.rachats, l = ra && ra.lignes || [], top = l[0], av = new Date();
        const c = (k, n, un, des, ic, plus, urgent) => m[k] === undefined || (m[k] && (m[k].ko || (m[k].droits && !m[k].droits.acces))) ? '' : '<button type="button" class="' + (urgent && n ? 'j' : '') + '" data-aller="' + plus.ecran + '" data-filtre=\'' + esc(JSON.stringify(plus.filtre || {})) + '\'>' + ico(ic) + '<span><b>' + (m[k] ? nb(n) : '…') + '</b><span>' + (n > 1 || !m[k] ? des : un) + '</span></span></button>';
        const R = m.reprises && m.reprises.compteurs || {}, A = m.arrivees && m.arrivees.compteurs || {}, L = m.livraisons && m.livraisons.compteurs || {}, T = m.atelier && m.atelier.compteurs || {};
        let h = entete(!('rachats' in m) ? 'Ce matin' : !ra ? 'Ce matin' : l.length ? plur(ra.forts || l.length, 'voiture à racheter aujourd’hui', 'voitures à racheter aujourd’hui') : 'Aucune voiture à racheter aujourd’hui', av.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, x => x.toUpperCase()) + (l.length ? '. Leurs propriétaires passent à l’atelier, et ces modèles se vendent vite.' : ''));
        if (top) h += '<section class="he">' + grand(top) + '<div>' + p('À l’atelier ' + (top.site ? 'de ' + top.site : '') + ' à ' + heure(top.rdv), 'j', 'atelier') + '<b class="t">' + esc(court(top)) + ' ' + esc(top.annee) + '</b><span>' + [top.km ? 'environ ' + km(top.km) : '', top.version].filter(Boolean).map(esc).join(' · ') + '<br>' + lien(top) + '</span>'
          + '<dl><div><dd>' + nb(top.ventes) + '</dd><dt>vendues en 3 mois</dt></div><div><dd>' + nb(top.stock) + '</dd><dt>en stock</dt></div>' + (top.prix_annonce ? '<div><dd>' + eur(top.prix_annonce) + '</dd><dt>prix en annonce</dt></div>' : '') + '</dl><button type="button" class="b" data-aller="rachats">Voir toute la liste' + ico('fleche') + '</button></div></section>';
        if (l.length > 1) h += '<div class="g3">' + l.slice(1, 5).map(x => '<article class="kv">' + grand(x) + '<div>' + p(heure(x.rdv) + (x.site ? ' · ' + x.site : ''), '', 'atelier') + '<strong class="nm">' + esc(court(x)) + ' ' + esc(x.annee) + '</strong><span class="me">' + (x.km ? 'environ ' + km(x.km) + ' · ' : '') + lien(x) + '</span></div></article>').join('') + '</div>';
        h += '<div class="cp">' + c('reprises', R.accord, 'accord à donner', 'accords à donner', 'euro', { ecran: 'reprises' }, true) + c('reprises', R.a_chiffrer, 'reprise à chiffrer', 'reprises à chiffrer', 'reprise', { ecran: 'reprises' }, true)
          + c('demandes', m.demandes && m.demandes.sans_contact, 'acheteur à rappeler', 'acheteurs à rappeler', 'gens', { ecran: 'demandes' }, true) + c('livraisons', L.jour, 'livraison aujourd’hui', 'livraisons aujourd’hui', 'agenda', { ecran: 'livraisons' })
          + c('arrivees', A.en_retard, 'reprise en retard', 'reprises en retard', 'entree', { ecran: 'arrivees', filtre: { vue: 'en_retard' } }) + c('atelier', T.preparation, 'voiture à préparer', 'voitures à préparer', 'atelier', { ecran: 'atelier', filtre: { file: 'preparation' } })
          + c('atelier', T.prix, 'prix à revoir', 'prix à revoir', 'prix', { ecran: 'atelier', filtre: { file: 'prix' } }) + c('atelier', T.annonce, 'annonce à rédiger', 'annonces à rédiger', 'annonce', { ecran: 'atelier', filtre: { file: 'annonce' } }) + '</div>';
        return h;
      }
    };

    // Rachats
    const INTERET = { fort: ['Se vend vite', 'v'], moyen: ['Se vend bien', ''], faible: ['Déjà beaucoup en stock', ''], peu: ['Peu de ventes', ''] };
    E.rachats = {
      rpc: 'os_rachats', args: () => ({ vue: S.vue || 'atelier', jours: S.jours == null ? 1 : S.jours }),
      html(d) {
        const v = d.vue, t = v === 'atelier' ? plur(d.total, 'voiture à racheter à l’atelier', 'voitures à racheter à l’atelier') : v === 'contrats' ? plur(d.total, 'contrat se termine', 'contrats se terminent') + ' d’ici 4 mois' : plur(d.total, 'particulier veut vendre sa voiture', 'particuliers veulent vendre leur voiture');
        return entete(t, v === 'vendeurs' ? 'Demandes de rachat reçues en ligne depuis 30 jours.' : 'Voitures de particuliers, 120 000 km au plus. ' + (d.forts ? (d.forts > 1 ? nb(d.forts) + ' sont des modèles qui se vendent vite, en tête de liste.' : 'Une seule est d’un modèle qui se vend vite.') : ''))
          + onglets([['atelier', 'À l’atelier'], ['contrats', 'Fins de contrat'], ['vendeurs', 'Demandes de rachat']])
          + (v === 'atelier' ? '<nav class="on" aria-label="Période">' + [[0, 'Aujourd’hui'], [1, 'Jusqu’à demain'], [6, '7 jours']].map(x => '<button type="button" data-jours="' + x[0] + '" aria-pressed="' + ((S.jours == null ? 1 : S.jours) === x[0]) + '">' + x[1] + '</button>').join('') + '</nav>' : '')
          + liste(l => v === 'vendeurs'
            ? '<div class="l">' + image(l) + '<div><strong class="nm">' + esc(l.voiture || 'Voiture à préciser') + '</strong><span class="me">' + lien(l) + ' · ' + quand(l.recu_le) + (l.site ? ' · ' + esc(l.site) : '') + '</span></div><div class="ps">' + (l.argus ? p('Argus ' + eur(l.argus)) : '') + (l.contact_le ? p('Contacté', 'v') : p('À rappeler', 'j')) + '</div><div class="ac">' + tel(l.tel) + '</div></div>'
            : '<div class="l">' + image(l) + '<div><strong class="nm">' + esc(court(l)) + ' ' + esc(l.annee) + '</strong>' + infos(l.km ? 'environ ' + km(l.km) : 'km inconnu', l.version, l.immat) + '<span class="me">' + lien(l) + '</span></div>'
              + '<div class="ps">' + (l.rdv ? p(jour(l.rdv, { weekday: 'short', day: 'numeric' }) + ' à ' + heure(l.rdv) + (l.site ? ', ' + l.site : ''), 'j', 'atelier') : '') + (l.fin ? p((TYPES[l.type_fin] || 'Contrat') + (date(l.fin) < new Date() ? ' finie ' : ', fin ') + jour(l.fin, { day: 'numeric', month: 'short', year: 'numeric' }), '', 'agenda') : '') + p(INTERET[l.interet][0] + ' : ' + nb(l.ventes) + ' ventes, ' + nb(l.stock) + ' en stock', INTERET[l.interet][1]) + (l.prix_annonce ? p('En annonce ' + eur(l.prix_annonce)) : '') + (l.suite === 'interesse' ? p('Intéressé', 'v', 'ok') : l.suite === 'rappeler' ? p('À rappeler' + (l.rappel_le ? ' le ' + jour(l.rappel_le) : ''), 'j') : '') + '</div>'
              + '<div class="ac">' + tel(l.tel) + '<button type="button" class="b p1" data-suite="' + esc(l.vin) + '">Noter la réponse</button></div></div>', 'Rien à racheter ici', 'Aucune voiture ne correspond sur cette période.');
      },
      clic(b) {
        if (b.dataset.jours) { S.jours = Number(b.dataset.jours); S.page = 1; charger(); return true; }
        if (b.dataset.suite) { const l = S.d.lignes.find(x => x.vin === b.dataset.suite); fiche(esc(court(l)) + '<span class="me">' + esc(l.client) + '</span>', '<section class="s"><div class="fo"><label class="f g">Réponse du client<select class="ch" id="su-s"><option value="interesse">Intéressé</option><option value="rappeler">À rappeler</option><option value="pas_interesse">Pas intéressé</option><option value="reprise_faite">Reprise faite</option></select></label><label class="f">Rappeler le<input class="ch" id="su-d" type="date" value="' + esc(l.rappel_le || '') + '"></label><label class="f g">Note<textarea class="ch" id="su-n" maxlength="500">' + esc(l.note || '') + '</textarea></label></div><div class="ac"><button type="button" class="b p1" data-ok>Enregistrer</button></div></section>',
          async () => { await rpc('os_rachat_suite', { p_vin: l.vin, p_client: l.id_client, p_statut: val('su-s'), p_note: val('su-n'), p_rappel: val('su-d') || null }); return 'Réponse notée.'; }); if (l.suite) doc.getElementById('su-s').value = l.suite; return true; }
      }
    };

    // Reprises : tableau par étape, fiche, chiffrage, accord, destination
    E.reprises = {
      rpc: 'os_reprises', args: () => ({ vue: S.vue || 'en_cours' }),
      html(d) {
        const c = d.compteurs, chef = d.droits.chef, n = c.accord + c.a_chiffrer;
        const col = (t, etats, aide) => { const l = d.lignes.filter(x => etats.includes(x.etat)); return '<section><h2>' + t + '<b>' + l.length + '</b></h2>' + (l.map(x => '<button type="button" data-rep="' + esc(x.id) + '">' + silhouette(x) + '<span class="n"><span>' + esc(court(x)) + '</span><span>' + (x.valeur ? eur(x.valeur) : '') + '</span></span><span class="me">' + [km(x.km), x.vendeur, quand(x.envoye_le)].filter(Boolean).map(esc).join(' · ') + '</span>' + (x.etat === 'accord' ? p('Accord demandé : ' + eur(x.accord_montant) + (x.accord_niveau === 'directeur' ? ', directeur VO' : ''), 'j') : x.etat === 'a_completer' ? p('À compléter par le vendeur', 'j') : x.etat === 'chiffree' && x.valable_jusqu ? p(x.valable_jusqu < iso(new Date()) ? 'Valeur expirée' : 'Valable jusqu’au ' + jour(x.valable_jusqu), x.valable_jusqu < iso(new Date()) ? 'j' : '') : '') + '</button>').join('') || '<span class="me" style="padding:4px 4px 10px">' + aide + '</span>') + '</section>'; };
        const plus = '<button type="button" class="b" data-vue="' + (d.vue === 'terminee' ? 'en_cours' : 'terminee') + '">' + (d.vue === 'terminee' ? 'Voir les reprises en cours' : 'Voir les reprises terminées') + '</button>';
        if (d.vue === 'terminee') return entete('Reprises terminées', '', { plus }) + liste(l => '<button type="button" class="l" data-rep="' + esc(l.id) + '">' + image({ ...l, photo: null }) + '<span><strong class="nm">' + esc(court(l)) + '</strong>' + infos(l.immat, km(l.km), l.client_nom, l.vendeur) + '</span><span class="ps">' + p(l.statut === 'acceptee' ? 'Acceptée' : 'Refusée', l.statut === 'acceptee' ? 'v' : '') + (l.destination ? p(DEST[l.destination]) : '') + '</span><span class="px">' + eur(l.valeur) + '</span></button>', 'Aucune reprise terminée');
        return entete(n ? (chef ? plur(n, 'reprise attend votre réponse', 'reprises attendent votre réponse') : plur(n, 'reprise attend le chef des ventes', 'reprises attendent le chef des ventes')) : 'Aucune reprise n’attend de réponse', 'Le vendeur fait le tour de la voiture avec son téléphone. Le chef des ventes fixe la valeur et donne son accord sur tout geste.', { plus })
          + '<div class="kb">' + col('À chiffrer', ['a_chiffrer', 'a_completer'], 'Les fiches envoyées par les vendeurs arrivent ici.') + col('Accord demandé', ['accord'], 'Aucun geste commercial en attente.') + col('Chez le client', ['chiffree'], 'Aucune valeur annoncée en attente de réponse.') + col('Où l’envoyer ?', ['destination'], 'Chaque reprise acceptée attend ici sa destination.') + '</div>';
      },
      clic(b) { if (b.dataset.rep) { ouvrirReprise(b.dataset.rep); return true; } }
    };
    const PRISES = { av_g: 'Avant gauche', av_d: 'Avant droit', ar_g: 'Arrière gauche', ar_d: 'Arrière droit', prof_g: 'Profil gauche', prof_d: 'Profil droit', jante_av_g: 'Jante avant gauche', jante_av_d: 'Jante avant droite', jante_ar_g: 'Jante arrière gauche', jante_ar_d: 'Jante arrière droite', compteur: 'Compteur', bord: 'Tableau de bord', sieges: 'Sièges', coffre: 'Coffre' };
    const LIB = { pneus_av: 'Pneus avant', pneus_ar: 'Pneus arrière', voyant: 'Voyant allumé', essai: 'Essai', entretien: 'Entretien', cles: 'Clés', accident: 'Déjà accidenté', main: 'Première main', usure: 'Usure' }, VAL = { bon: 'bons', moyen: 'à mi-usure', change: 'à changer', non: 'non', oui: 'oui', ok: 'rien à signaler', anomalie: 'une anomalie', non_fait: 'pas fait', complet: 'complet', partiel: 'partiel', absent: 'sans preuve', inconnu: 'ne sait pas' };
    async function ouvrirReprise(id) {
      fiche('Reprise', '<section class="s">Chargement…</section>');
      let f; try { f = await rpc('os_reprise', { p_id: id }); } catch (e) { fermer(); return dire(e.message, true); }
      if (!ov) return;
      const chef = f.droits.chef, att = f.accords.find(a => a.statut === 'attente'), k = f.calcul || {}, cp = f.comparables || {}, val7 = iso(new Date(Date.now() + 7 * 864e5));
      let h = '<section class="s"><div class="ph" id="re-ph"></div><p class="me" style="margin:8px 0 0">' + [f.version, f.energie, f.mec ? 'mise en circulation ' + jour(f.mec, { month: 'long', year: 'numeric' }) : '', km(f.km), f.immat, f.client_nom, 'par ' + (f.vendeur || '')].filter(Boolean).map(esc).join(' · ') + '</p></section>';
      if (att) h += '<section class="s"><h2>' + ico('euro') + 'Accord demandé</h2><div class="gx">' + eur(att.montant) + '</div><span class="me">au lieu de ' + eur(f.valeur) + ', soit ' + eur(att.montant - f.valeur) + ' de plus. ' + esc(att.par || '') + (att.niveau === 'directeur' ? ', chef absent : demande au directeur VO' : '') + '</span>' + (att.motif ? '<p style="margin:8px 0 0">« ' + esc(att.motif) + ' »</p>' : '')
        + (chef ? '<div class="fo" style="margin-top:12px"><label class="f">Montant accordé<input class="ch" id="ac-m" inputmode="numeric" value="' + Math.round(att.montant) + '"></label><label class="f">Message<input class="ch" id="ac-t" maxlength="300"></label></div><div class="ac"><button type="button" class="b p1" data-re="accorder">Donner l’accord</button><button type="button" class="b" data-re="refuser">Refuser</button></div>' : '<div class="ac"><button type="button" class="b" data-re="directeur">Chef absent : demander au directeur VO</button></div>') + '</section>';
      if (f.valeur != null && !att) h += '<section class="s"><h2>' + ico('prix') + 'Valeur de reprise</h2><div class="gx">' + eur(f.valeur) + '</div>' + (f.valable_jusqu ? '<span class="me">' + (f.expiree ? 'Expirée depuis le ' : 'Valable jusqu’au ') + jour(f.valable_jusqu) + '</span>' : '') + (f.message_chef ? '<p style="margin:8px 0 0">' + esc(f.message_chef) + '</p>' : '')
        + (f.statut === 'chiffree' ? '<div class="ac"><button type="button" class="b p1" data-re="oui">Le client accepte</button><button type="button" class="b" data-re="non">Le client refuse</button></div><h2 style="margin-top:18px">Le client demande plus ?</h2><div class="fo"><label class="f">Montant demandé<input class="ch" id="de-m" inputmode="numeric"></label><label class="f">Pourquoi<input class="ch" id="de-t" maxlength="300"></label></div><div class="ac"><button type="button" class="b" data-re="demander">Demander l’accord du chef</button></div>' : '') + '</section>';
      const pv = (f.controles || {}).prevision;
      if (f.accord) h += '<section class="s"><h2>Fiche cosignée</h2><ul><li><span>Reprise effective le</span><b>' + jour(f.accord.reprise_le, { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></li><li><span>Kilométrage estimé ce jour-là</span><b>' + km(f.accord.km_prevu) + '</b></li>' + (f.accord.km_max ? '<li><span>Toléré jusqu’à</span><b>' + km(f.accord.km_max) + '</b></li>' : '') + '<li><span>Signée par</span><span>' + esc(f.accord.client.nom) + ' et ' + esc(f.accord.vendeur.nom) + '</span></li></ul>' + ((f.accords_passes || []).length ? '<span class="me">' + plur(f.accords_passes.length, 'version signée auparavant', 'versions signées auparavant') + '</span>' : '') + '</section>';
      else if (f.statut === 'acceptee') h += '<section class="s"><h2>Pas encore signée</h2><p style="margin:0">Faites signer le client depuis l’application mobile, dans cette fiche de reprise.</p></section>';
      else if (pv && pv.km) h += '<section class="s"><h2>Reprise prévue le ' + jour(pv.le, { day: 'numeric', month: 'long' }) + '</h2><div class="gx">' + km(pv.km) + '</div><span class="me">kilométrage estimé ce jour-là' + (pv.km_an ? ', pour ' + km(pv.km_an) + ' par an' : '') + '</span></section>';
      if (f.alcopa && f.alcopa.engagement) h += '<section class="s"><h2>Alcopa</h2><div class="gx">' + eur(f.alcopa.engagement) + '</div><span class="me">prix garanti' + (f.alcopa.cote_le ? ', donné le ' + jour(f.alcopa.cote_le) : '') + ', plus la moitié de ce qui est vendu au-dessus</span></section>';
      if (f.statut === 'acceptee' && chef) { const z = f.destination && f.destination.destination; h += '<section class="s"><h2>Où l’envoyer ?</h2><div class="ds">' + [['garder', 'À remettre en état et en annonce'], ['marchand', 'À proposer à vos marchands'], ['alcopa', 'Prix garanti, puis moitié du surplus']].map(x => '<button type="button" data-re="dest" data-v="' + x[0] + '" aria-pressed="' + (z === x[0]) + '">' + DEST[x[0]] + '<small>' + x[1] + '</small></button>').join('') + '</div></section>'; }
      const ct = f.cote || {}, cv = ct.vente || {}, cr = ct.reprise || {};
      if (cv.estime) h += '<section class="s"><h2>' + ico('prix') + 'Cote du groupe</h2><ul><li><span>Se vend<span class="me">' + plur(cv.n, 'vente', 'ventes') + ' sur un an, ' + fourchette(cv) + '</span></span><b>' + eur(cv.estime) + '</b></li>' + (cr.estime ? '<li><span>Le groupe reprend à<span class="me">' + fourchette(cr) + '</span></span><b>' + eur(cr.estime) + '</b></li>' : '') + '</ul></section>';
      if (chef && ['a_chiffrer', 'chiffree'].includes(f.statut) && !att) h += '<section class="s"><h2>' + (f.valeur != null ? 'Refaire le chiffrage' : 'Chiffrer') + '</h2>' + (cp.n ? '<p style="margin:0 0 12px">' + plur(cp.n, 'voiture comparable du groupe est en annonce', 'voitures comparables du groupe sont en annonce') + ', prix médian <b>' + eur(cp.mediane) + '</b>.</p>' : '<p class="me" style="margin:0 0 12px">Aucune voiture comparable en annonce dans le groupe.</p>')
        + '<div class="fo"><label class="f">Revente visée<input class="ch" id="ch-r" inputmode="numeric" value="' + (k.revente || Math.round(cv.estime || cp.mediane || 0) || '') + '"></label><label class="f">Frais de remise en état<input class="ch" id="ch-f" inputmode="numeric" value="' + Math.round(k.frais != null ? k.frais : f.frais) + '"></label><label class="f">Marge visée<input class="ch" id="ch-m" inputmode="numeric" value="' + (k.marge != null ? k.marge : '') + '"></label><label class="f">Valeur de reprise<input class="ch" id="ch-v" inputmode="numeric" value="' + (f.valeur != null ? Math.round(f.valeur) : '') + '"></label><label class="f">Valable jusqu’au<input class="ch" id="ch-d" type="date" value="' + (f.valable_jusqu && !f.expiree ? f.valable_jusqu : val7) + '"></label><label class="f g">Message au vendeur<textarea class="ch" id="ch-t" maxlength="900"></textarea></label></div><div class="ac"><button type="button" class="b p1" data-re="chiffrer">Envoyer la valeur</button><button type="button" class="b" data-re="completer">Demander un complément</button></div></section>';
      const co = Object.entries(f.controles || {}).filter(x => LIB[x[0]]);
      const av = Object.entries((f.controles || {}).photos || {});
      if (av.length) h += '<section class="s"><h2>Photos à regarder de près</h2><ul>' + av.map(x => '<li><span>' + esc(PRISES[x[0]] || x[0]) + '</span><span>' + esc(x[1]) + '</span></li>').join('') + '</ul></section>';
      h += '<section class="s"><h2>État relevé</h2><ul>' + (f.frais_detail || []).map(x => '<li><span>' + esc(x.libelle) + (x.zone ? ' <span class="me" style="display:inline">' + esc(String(x.zone).replace(/_/g, ' ')) + '</span>' : '') + '</span><b>' + eur(x.montant) + '</b></li>').join('') + co.map(x => '<li><span>' + LIB[x[0]] + '</span><span>' + esc(VAL[x[1]] || x[1]) + '</span></li>').join('') + '</ul>' + (f.note ? '<p>« ' + esc(f.note) + ' »</p>' : '') + '</section>';
      if (f.accords.some(a => a.statut !== 'attente')) h += '<section class="s"><h2>Négociation</h2><ul>' + f.accords.filter(a => a.statut !== 'attente').map(a => '<li><span>' + (a.statut === 'accorde' ? 'Accord ' + eur(a.montant_accorde) : 'Refus de ' + eur(a.montant)) + '<span class="me">' + esc([a.decide_par, a.message].filter(Boolean).join(' : ')) + '</span></span><span class="me">' + jour(a.decide_le) + '</span></li>').join('') + '</ul></section>';
      ov.querySelector('.ft h2').innerHTML = esc(court(f)) + '<span class="me">Reprise n° ' + esc(f.numero) + '</span>'; ov.querySelector('.co').innerHTML = h;
      const calc = () => { const r = nombre(val('ch-r')); if (r && val('ch-m') !== '') doc.getElementById('ch-v').value = Math.max(0, Math.floor((r - (nombre(val('ch-f')) || 0) - (nombre(val('ch-m')) || 0)) / 50) * 50); };
      ['ch-r', 'ch-f', 'ch-m'].forEach(i => { const x = doc.getElementById(i); if (x) x.oninput = calc; });
      const ch = Object.values(f.photos || {}).slice(0, 20);
      if (ch.length) sb.storage.from('mobile-photos').createSignedUrls(ch, 3600).then(r => { const z = ov && ov.querySelector('#re-ph'); if (z) z.innerHTML = (r.data || []).filter(x => x.signedUrl).map(x => '<a href="' + esc(x.signedUrl) + '" target="_blank" rel="noopener"><img alt="" src="' + esc(x.signedUrl) + '"></a>').join(''); }).catch(() => {});
      ov._geste = async b => {
        const a = b.dataset.re; if (!a) return; let msg = 'Enregistré.';
        if (a === 'accorder' || a === 'refuser') { const m = nombre(val('ac-m')); await rpc('os_accord_decider', { p_accord: att.id, p_ok: a === 'accorder', p_montant: a === 'accorder' ? m : null, p_message: val('ac-t') || null }); msg = a === 'accorder' ? 'Accord donné.' : 'Demande refusée.'; }
        if (a === 'demander') { const m = nombre(val('de-m')); if (!m) throw new Error('Indiquez le montant demandé.'); await rpc('os_accord_demander', { p_id: id, p_montant: m, p_motif: val('de-t') || null, p_niveau: 'chef' }); msg = 'Demande envoyée au chef des ventes.'; }
        if (a === 'directeur') { await rpc('os_accord_demander', { p_id: id, p_montant: att.montant, p_motif: att.motif, p_niveau: 'directeur' }); msg = 'Demande envoyée au directeur VO.'; }
        if (a === 'oui' || a === 'non') { await rpc('vo_reprise_decider', { p_id: id, p: { accord: a === 'oui', valeur_demandee: nombre(val('de-m')), motif: val('de-t') || null } }); msg = a === 'oui' ? 'Reprise acceptée.' : 'Refus noté.'; }
        if (a === 'dest') { await rpc('os_destination_poser', { p_vin: f.vin, p_immat: f.immat, p_destination: b.dataset.v }); msg = 'Destination : ' + DEST[b.dataset.v] + '.'; }
        if (a === 'chiffrer') { const v = nombre(val('ch-v')); if (v == null) throw new Error('Indiquez une valeur de reprise.'); await rpc('vo_reprise_chiffrer', { p_id: id, p: { valeur: v, valable_jusqu: val('ch-d') || null, message: val('ch-t'), calcul: { revente: nombre(val('ch-r')), frais: nombre(val('ch-f')), marge: nombre(val('ch-m')) } } }); msg = 'Valeur envoyée au vendeur.'; }
        if (a === 'completer') { if (!val('ch-t').trim()) throw new Error('Écrivez au vendeur ce qu’il manque.'); await rpc('vo_reprise_chiffrer', { p_id: id, p: { completer: true, message: val('ch-t') } }); msg = 'Demande envoyée au vendeur.'; }
        dire(msg); charger(true); await ouvrirReprise(id);
      };
    }

    // Cote : ce que le groupe vend, reprend et affiche, prix attendu pour l'âge et le kilométrage
    const SERIES = [['v', 'Ventes', '#2a5ea9'], ['r', 'Reprises', '#53bda7'], ['a', 'Annonces', '#fac055']];
    const marque = (t, x, y, k) => { const c = SERIES.find(z => z[0] === t)[2]; return t === 'v' ? '<circle cx="' + x + '" cy="' + y + '" r="' + 5 * k + '" fill="' + c + '" fill-opacity=".75" stroke="#fff" stroke-width="1.500"/>' : t === 'r' ? '<path d="M' + x + ' ' + (y - 6.5 * k) + 'l' + 6.5 * k + ' ' + 6.5 * k + 'l-' + 6.5 * k + ' ' + 6.5 * k + 'l-' + 6.5 * k + '-' + 6.5 * k + 'z" fill="' + c + '" stroke="#fff" stroke-width="1.500"/>' : '<rect x="' + (x - 5 * k) + '" y="' + (y - 5 * k) + '" width="' + 10 * k + '" height="' + 10 * k + '" rx="2" fill="' + c + '" stroke="#1F4A85" stroke-width="1.300"/>'; };
    const fourchette = c => c && c.estime != null ? 'de ' + eur(c.bas) + ' à ' + eur(c.haut) : '';
    E.cote = {
      async lire() {
        const r = { droits: null, modeles: S.modeles };
        if (!S.modeles) { const m = await rpc('os_cote', { p: {} }); S.modeles = r.modeles = m.modeles || []; r.droits = m.droits; }
        if (S.famille || S.immat) {
          r.r = await rpc('os_cote', { p: { immat: S.immat || null, famille: S.famille || null, annee: S.annee || null, km: S.km || null, energie: S.energie || null, finition: S.finition || null } });
          r.r.points = r.r.points || []; if (!r.r.inconnue) { S.famille = r.r.famille || S.famille; if (S.immat) { S.annee = r.r.annee || ''; S.km = r.r.km || ''; S.energie = r.r.energie || ''; S.finition = r.r.finition || ''; } }
        }
        return r;
      },
      html(d) {
        const r = d.r && !d.r.inconnue ? d.r : null, fam = (d.modeles || []).find(x => cle(x.famille) === cle(S.famille)), C = r && r.cote || {}, v = C.vente || {}, re = C.reprise || {}, ma = C.marchand || {}, an = new Date().getFullYear(), ve = r && r.vehicule, est = v.estime != null, base = est ? v.estime : r && r.mediane;
        const fins = (v.finitions || []).map(x => x.nom); if (S.finition && !fins.includes(S.finition)) fins.unshift(S.finition);
        const opt = (l, a, vide) => '<option value="">' + vide + '</option>' + l.map(x => '<option' + (String(x) === String(a) ? ' selected' : '') + '>' + esc(x) + '</option>').join('');
        const f = '<section class="c"><h2>La voiture</h2><div class="fo"><label class="f g">Plaque<input class="ch" id="co-i" autocomplete="off" placeholder="AB-123-CD" value="' + esc(S.immat || '') + '"></label>'
          + (d.r && d.r.inconnue ? '<p class="me g" style="margin:0;grid-column:1/-1">Cette plaque n’est pas connue du groupe. Choisissez le modèle.</p>' : ve ? '<div class="ve g" style="grid-column:1/-1;margin:0">' + image(ve) + '<span class="me">' + [ve.version, ve.couleur, ve.km ? km(ve.km) + (ve.km_le ? ' relevés le ' + jour(ve.km_le, { day: 'numeric', month: 'short', year: 'numeric' }) : '') : ''].filter(Boolean).map(esc).join('<br>') + '</span></div>' : '')
          + '<label class="f g">Modèle<select class="ch" id="co-f">' + (S.famille && !fam ? '<option value="' + esc(S.famille) + '" selected>' + esc(nom((ve && ve.marque) || '', S.famille)) + '</option>' : '<option value="">Choisir</option>') + (d.modeles || []).map(x => '<option value="' + esc(x.famille) + '"' + (x === fam ? ' selected' : '') + '>' + esc(nom(x.marque, x.famille)) + '</option>').join('') + '</select></label><label class="f">Année<select class="ch" id="co-a">' + opt(Array.from({ length: 21 }, (_, i) => an - i), S.annee, 'Toutes') + '</select></label><label class="f">Kilométrage<input class="ch" id="co-k" inputmode="numeric" value="' + esc(S.km || '') + '"></label><label class="f">Énergie<select class="ch" id="co-e">' + opt((r && r.energies) || [], S.energie, 'Toutes') + '</select></label><label class="f">Finition<select class="ch" id="co-n">' + opt(fins, S.finition, 'Toutes') + '</select></label></div>'
          + (base ? '<h2 style="margin-top:20px">Votre calcul, TTC</h2><div class="fo"><label class="f">Revente visée<input class="ch" id="ca-r" inputmode="numeric" value="' + (S.car == null ? Math.round(base) : S.car) + '"></label><label class="f">Remise en état<input class="ch" id="ca-f" inputmode="numeric" value="' + esc(S.caf == null ? '' : S.caf) + '"></label><label class="f">Marge visée<input class="ch" id="ca-m" inputmode="numeric" value="' + esc(S.cam == null ? '' : S.cam) + '"></label><div><span class="me" style="font-weight:800">Reprise</span><b id="ca-v" style="font-size:26px;font-weight:800">—</b></div></div><p class="me" id="ca-c" data-h="' + (re.estime || '') + '" style="margin:10px 0 0"></p>' : '') + '</section>';
        let g = '';
        if (!S.famille) g = '<section class="c">' + vide('Tapez une plaque ou choisissez un modèle', 'La cote vient des ventes et des reprises réelles du groupe depuis un an.') + '</section>';
        else if (!r) g = '<section class="c">Chargement…</section>';
        else {
          const q = [];
          if (est) q.push(['Se vend', eur(v.estime), fourchette(v)]);
          if (re.estime != null) q.push(['Le groupe reprend à', eur(re.estime), fourchette(re)]);
          if (r.n) q.push(['En annonce', eur(r.mediane), r.n > 1 ? r.n + ' voitures, de ' + eur(r.bas) + ' à ' + eur(r.haut) : 'une seule voiture']);
          if (ma.estime != null && ma.haut < ma.bas * 1.7 && (!est || ma.estime < v.estime)) q.push(['Vendue à marchand', eur(ma.bas) + ' à ' + eur(ma.haut), 'repère large, ' + plur(ma.n, 'vente', 'ventes')]);
          g = q.length ? '<div class="q4">' + q.map((x, i) => '<div><span>' + x[0] + '</span><b' + (/ à /.test(x[1]) ? ' style="font-size:21px;line-height:1.55"' : '') + '>' + x[1] + '</b><small>' + x[2] + '</small></div>').join('') + '</div>' : '<section class="c">' + vide('Pas assez de voitures comparables', 'Élargissez l’année, l’énergie ou la finition.') + '</section>';
          if (v.loin) g += '<div class="av" style="margin-bottom:14px"><b>Voiture plus âgée ou plus kilométrée que celles vendues par le groupe.</b> Prenez ce prix avec prudence.</div>';
          if (q.length) g += '<section class="c"><div class="sr">' + SERIES.map(z => { const n = z[0] === 'a' ? r.n : r.points.filter(x => x.t === z[0]).length; return n ? '<button type="button" data-serie="' + z[0] + '" aria-pressed="' + !(S.cache || {})[z[0]] + '"><svg viewBox="0 0 14 14">' + marque(z[0], 7, 7, 1) + '</svg>' + z[1] + ' ' + n + '</button>' : ''; }).join('') + (r.points.filter(x => x.t === 'v').length >= 80 ? '<span class="me" style="align-self:center">les 80 plus proches de la vôtre</span>' : '') + '</div>' + nuage(r) + '</section>';
          const ef = []; if (est) { if (v.par_10000) ef.push(['10 000 km de plus', signe(v.par_10000)]); if (v.par_an) ef.push(['Un an de plus', signe(v.par_an)]); (v.finitions || []).filter(x => Math.abs(x.ecart) >= 100).slice(0, 5).forEach(x => ef.push(['Finition ' + esc(x.nom) + ' <span class="me" style="display:inline">sur ' + plur(x.n, 'vente', 'ventes') + '</span>', signe(x.ecart)])); if (v.tendance != null) ef.push(['Prix des 3 derniers mois', Math.abs(v.tendance) < 1 ? 'stables' : (v.tendance > 0 ? '+' : '−') + String(Math.abs(v.tendance)).replace('.', ',') + ' %']); }
          const vi = [], w = r.vendues || {}, b = r.baisses || {}; if (w.n) { if (w.jours != null) vi.push(['Délai de vente médian', nb(w.jours) + ' jours']); vi.push(['Vendues par le groupe en un an', nb(w.n)]); if (w.marge != null) vi.push(['Marge véhicule moyenne, HT', eur(w.marge)]); }
          if (r.rotation) vi.push(['En stock, pour ' + nb(r.rotation.ventes) + ' ventes en 3 mois', nb(r.rotation.stock)]); if (b.n) vi.push(['Annonces déjà baissées, de ' + eur(b.montant), b.n + ' sur ' + b.stock]);
          if (ef.length || vi.length) g += '<div class="g2 gd" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">' + (ef.length ? '<section class="c"><h2>Ce qui fait le prix</h2><ul class="ef">' + ef.map(x => '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>').join('') + '</ul></section>' : '') + '<section class="c"><h2>Comment elle se vend</h2><ul class="ef">' + vi.map(x => '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>').join('') + '<li id="co-d"><span>Acheteurs intéressés</span><b>…</b></li></ul></section></div>';
          const tab = (titre, l, col) => l.length ? '<details><summary>' + titre + '</summary><div class="tb"><table><thead><tr>' + col.map(c => '<th' + (c[2] ? ' class="r"' : '') + '>' + c[0] + '</th>').join('') + '</tr></thead><tbody>' + l.map(x => '<tr>' + col.map(c => '<td' + (c[2] ? ' class="r" style="white-space:nowrap"' : '') + '>' + c[1](x) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></details>' : '';
          const bas = [['Version', x => esc(x.version)], ['Année', x => esc(x.annee)], ['Km', x => nb(x.km), 1], ['Prix', x => eur(x.prix), 1]], fin = [['Le', x => jour(x.le, { day: 'numeric', month: 'short', year: 'numeric' }), 1], ['Site', x => esc(x.site)]];
          g += tab('Voir les ventes', r.points.filter(x => x.t === 'v'), bas.concat(fin)) + tab('Voir les reprises', r.points.filter(x => x.t === 'r'), bas.concat(fin))
            + tab('Voir les annonces', r.lignes, [['Version', l => /^https?:/.test(l.lien || '') ? '<a target="_blank" rel="noopener" href="' + esc(l.lien) + '">' + esc(l.version) + '</a>' : esc(l.version)], bas[1], bas[2], bas[3], ['Jours', l => nb(l.age), 1], ['Site', l => esc(l.site)]]);
        }
        const quoi = r ? esc(nom((ve && ve.marque) || (fam && fam.marque), S.famille)) : '';
        return entete(r && est ? quoi + ' : se vend ' + eur(v.estime) : r ? quoi : 'Combien vaut cette voiture ?', r && est ? 'À ' + km(r.km_retenu) + (S.annee ? ', année ' + esc(S.annee) : ', âge moyen des ventes') + '. Calculé sur ' + plur(v.n, 'vente', 'ventes') + ' du groupe depuis un an, au prix TTC du bon de commande.' : 'Ventes, reprises et annonces du groupe depuis un an.') + '<div class="g2 gc">' + f + '<div style="min-width:0">' + g + '</div></div>';
      },
      apres(d) {
        const c = () => { const r = nombre(val('ca-r')), m = val('ca-m'), v = doc.getElementById('ca-v'); if (!v) return; S.car = val('ca-r'); S.caf = val('ca-f'); S.cam = m; const p = r && m !== '' ? Math.max(0, Math.floor((r - (nombre(val('ca-f')) || 0) - (nombre(m) || 0)) / 50) * 50) : null, z = doc.getElementById('ca-c'), h = +z.dataset.h; v.textContent = p != null ? eur(p) : 'Indiquez la marge'; v.style.fontSize = p != null ? '26px' : '15px'; z.textContent = p != null && h ? (Math.abs(p - h) < 150 ? 'Comme les reprises habituelles du groupe.' : eur(Math.abs(p - h)) + (p > h ? ' de plus' : ' de moins') + ' que les reprises habituelles du groupe.') : ''; };
        ['ca-r', 'ca-f', 'ca-m'].forEach(i => { const x = doc.getElementById(i); if (x) x.oninput = c; }); c();
        const li = doc.getElementById('co-d'), f = S.famille; if (li) { const pose = x => { const y = doc.getElementById('co-d'); if (y && S.famille === f) y.innerHTML = '<span>Acheteurs intéressés en 30 jours' + (x.budget ? ', budget médian ' + eur(x.budget) : '') + '</span><b>' + nb(x.n) + '</b>'; }; S.dem = S.dem || {}; if (S.dem[f]) pose(S.dem[f]); else rpc('os_cote', { p: { famille: f, partie: 'demande' } }).then(x => { S.dem[f] = x; pose(x); }).catch(() => { const y = doc.getElementById('co-d'); if (y) y.remove(); }); }
      },
      clic(b) { if (!b.dataset.serie) return; S.cache = S.cache || {}; S.cache[b.dataset.serie] = !S.cache[b.dataset.serie]; b.setAttribute('aria-pressed', !S.cache[b.dataset.serie]); const z = anchor.querySelector('.ose .gr'); if (z && S.d && S.d.r) z.outerHTML = nuage(S.d.r); return true; },
      change(t) {
        const k = { 'co-i': 'immat', 'co-f': 'famille', 'co-a': 'annee', 'co-k': 'km', 'co-e': 'energie', 'co-n': 'finition' }[t.id]; if (!k) return;
        if (k === 'immat') { S.immat = cle(t.value) || ''; S.famille = S.annee = S.km = S.energie = S.finition = ''; } else { S[k] = k === 'km' ? nombre(t.value) || '' : t.value; S.immat = ''; }
        if (k === 'famille') { S.energie = S.finition = ''; } if (k === 'energie') S.finition = ''; S.car = null; charger(true); return true;
      }
    };
    const cle = t => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), signe = n => (n > 0 ? '+' : '−') + eur(Math.abs(n));
    function nuage(r) {
      const H0 = S.cache || {}, v = (r.cote && r.cote.vente) || {}, L = r.points.filter(x => x.t !== 'm').concat(r.lignes.map(l => ({ t: 'a', prix: l.prix, km: l.km, annee: l.annee, site: l.site, jours: l.age }))).filter(l => l.km != null && l.prix && !H0[l.t]), W = 760, H = 340, g = 62, b = 34, K = +r.km_retenu, pas = (a, z) => { const e = Math.max(1, z - a), q = Math.pow(10, Math.floor(Math.log10(e / 3))); return [1, 2, 5, 10].map(k => k * q).find(k => e / k <= 5) || q * 10; };
      if (!L.length) return '<div class="gr"></div>';
      // Les valeurs très écartées n'écrasent pas le reste : l'échelle suit 98 % des points.
      const tri = a => a.sort((x, y) => x - y), qt = (a, p) => a[Math.min(a.length - 1, Math.max(0, Math.round(p * (a.length - 1))))], xs = tri(L.map(l => +l.km)), ys = tri(L.map(l => +l.prix));
      let x0 = Math.min(qt(xs, .01), K || Infinity), x1 = Math.max(qt(xs, .98), K || 0), y0 = Math.min(qt(ys, .01), v.estime || Infinity), y1 = Math.max(qt(ys, .99), v.estime || 0); if (x0 === x1) { x0 -= 5000; x1 += 5000; } if (y0 === y1) { y0 -= 1000; y1 += 1000; } const px = pas(x0, x1), py = pas(y0, y1); x0 = Math.max(0, Math.floor(x0 / px) * px); x1 = Math.ceil(x1 / px) * px; y0 = Math.max(0, Math.floor(y0 / py) * py); y1 = Math.ceil(y1 / py) * py;
      const X = v => +(g + (v - x0) / (x1 - x0) * (W - g - 14)).toFixed(1), Y = v => +(12 + (y1 - v) / (y1 - y0) * (H - b - 12)).toFixed(1); let s = '';
      for (let v = y0; v <= y1; v += py) s += '<line x1="' + g + '" x2="' + (W - 14) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="#e2eaf5"/><text x="' + (g - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + nb(v) + ' €</text>';
      for (let v = x0; v <= x1; v += px) s += '<text x="' + X(v) + '" y="' + (H - 10) + '" text-anchor="' + (v === x1 ? 'end' : 'middle') + '">' + nb(v) + (v === x1 ? ' km' : '') + '</text>';
      const dans = L.filter(l => l.km >= x0 && l.km <= x1 && l.prix >= y0 && l.prix <= y1);
      s += ['a', 'r', 'v'].map(t => dans.filter(l => l.t === t).map(l => marque(t, X(l.km), Y(l.prix), .9)).join('')).join('');
      if (v.estime) {
        const t = Math.log(Math.max(.05, 1 + v.par_10000 / v.estime)), P = k => v.estime * Math.exp(t * (k - K) / 1e4); let c = '';
        for (let i = 0; i <= 40; i++) { const k = x0 + (x1 - x0) * i / 40, y = P(k); if (y >= y0 && y <= y1) c += (c ? 'L' : 'M') + X(k) + ' ' + Y(y); }
        s += '<path d="' + c + '" fill="none" stroke="#1F4A85" stroke-width="2.500" stroke-linecap="round"/><circle cx="' + X(K) + '" cy="' + Y(v.estime) + '" r="9" fill="#fff" stroke="#1F4A85" stroke-width="4"/><g transform="translate(' + Math.min(W - 120, Math.max(g + 60, X(K))) + ' ' + Math.max(26, Y(v.estime) - 24) + ')"><rect x="-52" y="-17" width="104" height="25" rx="7" fill="#1F4A85"/><text class="f" text-anchor="middle" style="fill:#fff">' + eur(v.estime) + '</text></g>';
      }
      const N = { v: 'Vendue', r: 'Reprise', a: 'En annonce' };
      s += dans.map(l => '<circle cx="' + X(l.km) + '" cy="' + Y(l.prix) + '" r="11" fill="transparent" data-bulle="' + esc('<b>' + eur(l.prix) + '</b>' + N[l.t] + (l.le ? ' le ' + jour(l.le, { day: 'numeric', month: 'short', year: 'numeric' }) : '') + '<br>' + esc([l.annee, km(l.km)].filter(Boolean).join(', ')) + '<br>' + esc(l.version || l.site || '')) + '"/>').join('');
      return '<div class="gr"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Prix selon le kilométrage' + (v.estime ? ', prix attendu ' + eur(v.estime) : '') + '">' + s + '</svg></div>';
    }

    // Arrivées
    E.arrivees = {
      rpc: 'os_arrivees', args: () => ({ vue: S.vue || 'attendues', q: S.q }),
      html(d) {
        const c = d.compteurs;
        return entete(plur(c.semaine, 'reprise attendue sous 7 jours', 'reprises attendues sous 7 jours'), 'Reprises inscrites sur les commandes gagnées. La date est celle de la livraison prévue au client.', { q: 'Plaque, modèle' }) + onglets([['attendues', 'À venir', c.attendues], ['en_retard', 'Date passée', c.en_retard], ['recues', 'Reçues ici', c.recues]])
          + liste(l => { const ref = l.signee ? l.signee.km_prevu : l.km, mx = l.signee && l.signee.km_max ? l.signee.km_max - ref : 1000, e = l.km_recu != null && ref != null ? l.km_recu - ref : null; return '<div class="l">' + image(l) + '<div><strong class="nm">' + esc(court(l)) + (l.annee ? ' ' + esc(l.annee) : '') + '</strong>' + infos(l.immat, km(l.km), l.site) + '<span class="me">' + lien(l) + (l.vendeur ? ' · ' + esc(l.vendeur) : '') + '</span></div><div class="ps">' + (l.recu_le ? p('Reçue le ' + jour(l.recu_le), 'v', 'ok') + (e != null ? p(e > mx ? km(e) + ' de plus que prévu' : 'Kilométrage conforme', e > mx ? 'j' : '') : '') + (l.cles != null ? p(plur(l.cles, 'clé', 'clés'), l.cles < 2 ? 'j' : '', 'cle') : '') + (l.carte_grise ? p('Carte grise') : p('Carte grise manquante', 'j')) : p((d.vue === 'en_retard' ? 'Prévue le ' : 'Le ') + jour(l.prevu, { weekday: 'short', day: 'numeric', month: 'short' }), d.vue === 'en_retard' ? 'j' : '', 'agenda')) + (l.signee ? p('Signée à ' + km(l.signee.km_prevu), 'v') : '') + (l.destination ? p(DEST[l.destination]) : '') + '</div><div class="ac"><span class="px">' + eur(l.valeur) + '<small>valeur de reprise</small></span><button type="button" class="b ' + (l.recu_le ? '' : 'p1') + '" data-recu="' + esc(l.id) + '">' + (l.recu_le ? 'Modifier' : 'Réceptionner') + '</button></div></div>'; }, 'Aucune reprise ici', d.vue === 'recues' ? 'Les voitures réceptionnées apparaîtront ici.' : 'Rien d’attendu sur cette période.');
      },
      clic(b) {
        if (!b.dataset.recu) return; const l = S.d.lignes.find(x => String(x.id) === b.dataset.recu);
        fiche(esc(court(l)) + '<span class="me">' + esc(l.immat) + ', ' + (l.signee ? km(l.signee.km_prevu) + ' estimés, signés par le client' : km(l.km) + ' à la commande') + '</span>', '<section class="s"><div class="fo"><label class="f">Kilométrage au compteur<input class="ch" id="ar-k" inputmode="numeric" value="' + esc(l.km_recu || '') + '"></label><label class="f">Nombre de clés<input class="ch" id="ar-c" inputmode="numeric" value="' + esc(l.cles == null ? '' : l.cles) + '"></label><label class="f g" style="display:flex;align-items:center;gap:10px;min-height:44px;color:var(--n);font-size:15px"><input type="checkbox" id="ar-g" style="width:22px;height:22px"' + (l.carte_grise ? ' checked' : '') + '>Carte grise reçue</label><label class="f g">Écarts constatés<textarea class="ch" id="ar-n" maxlength="500">' + esc(l.note || '') + '</textarea></label></div><div id="ar-a"></div><div class="ac"><button type="button" class="b p1" data-ok>Enregistrer</button>' + (l.recu_le ? '<button type="button" class="b" data-non>Annuler la réception</button>' : '') + '</div></section>',
          async non => { await rpc('os_receptionner', { p_id: l.id, p: non ? { annuler: true } : { km: nombre(val('ar-k')), cles: nombre(val('ar-c')), carte_grise: doc.getElementById('ar-g').checked, note: val('ar-n') } }); return non ? 'Réception annulée.' : 'Voiture réceptionnée.'; });
        doc.getElementById('ar-k').oninput = ev => { const ref = l.signee ? l.signee.km_prevu : l.km, mx = l.signee && l.signee.km_max ? l.signee.km_max - ref : 1000, e = nombre(ev.target.value) - ref; doc.getElementById('ar-a').innerHTML = ref != null && e > mx && e < 9e5 ? '<div class="av" style="margin-top:12px"><b>' + km(e) + (l.signee ? ' de plus que l’estimation signée.' : ' de plus qu’à la commande.') + '</b> La valeur de reprise est à revoir avec le chef des ventes.</div>' : ''; }; return true;
      }
    };

    // Parc
    const ETATS = { vente: 'À vendre', commande: 'Vendues, à livrer', marchand: 'Pour marchands', immobilise: 'Immobilisées', attendu: 'Rentrée prévue' };
    E.parc = {
      rpc: 'os_parc', args: () => ({ vue: S.vue || 'vente', q: S.q, tranche: S.tranche }),
      html(d) {
        const c = d.compteurs, mx = Math.max(1, ...d.tranches.map(t => t.n)), v = d.tranches.find(t => t.cle === '90'), lib = { 0: 'moins de 30 jours', 30: '30 à 60 jours', 60: '60 à 90 jours', 90: 'plus de 90 jours' };
        return entete(d.vue === 'vente' ? nb(c.vente) + ' voitures à vendre, ' + nb(v.n) + ' depuis plus de 90 jours' : plur(c[d.vue] || d.total, 'voiture', 'voitures') + ' : ' + ETATS[d.vue].toLowerCase(), v.achat ? 'Les plus de 90 jours immobilisent ' + eur(v.achat) + ' de prix d’achat.' : '', { q: 'Plaque, modèle, n° de police' }) + onglets(Object.keys(ETATS).map(k => [k, ETATS[k], c[k]]))
          + '<div class="tr">' + d.tranches.map(t => '<button type="button" class="' + (t.cle === '90' ? 'x' : '') + '" data-tranche="' + t.cle + '" aria-pressed="' + (S.tranche === t.cle) + '"><b>' + nb(t.n) + '</b>' + lib[t.cle] + '<i style="width:' + Math.round(t.n / mx * 100) + '%"></i><small>' + (t.achat ? eur(t.achat) + ' d’achat' : '&nbsp;') + '</small></button>').join('') + '</div>'
          + liste(l => { const o = ['vente', 'commande', 'immobilise'].includes(l.etat); return '<' + (o ? 'button type="button" data-aller="atelier" data-vin="' + esc(l.vin) + '"' : 'div') + ' class="l">' + image(l) + '<span><strong class="nm">' + esc(court(l)) + (l.annee ? ' ' + esc(l.annee) : '') + '</strong>' + infos(km(l.km), l.immat, l.police ? 'police ' + l.police : '') + infos(l.version) + '</span><span class="ps">' + p(plur(l.age, 'jour', 'jours'), l.age >= 90 ? 'j' : '', 'agenda') + p([l.site, l.lieu && l.lieu !== l.site ? l.lieu : ''].filter(Boolean).join(', ') || 'Lieu inconnu') + (l.etat === 'vente' ? (l.en_ligne ? p('En annonce', 'v') : p('Sans annonce')) : '') + (l.dbs && !/^Stock disponible$/i.test(l.dbs) ? p(l.dbs) : '') + (l.destination ? p(DEST[l.destination]) : '') + '</span><span class="px">' + eur(l.prix) + (l.achat ? '<small>achat ' + eur(l.achat) + '</small>' : '') + '</span></' + (o ? 'button' : 'div') + '>'; }, 'Aucune voiture ici');
      },
      clic(b) { if (b.dataset.tranche) { S.tranche = S.tranche === b.dataset.tranche ? '' : b.dataset.tranche; S.page = 1; charger(true); return true; } }
    };

    // Demandes
    const mini = v => '<button type="button" class="l" style="grid-template-columns:76px minmax(0,1fr) auto;padding:8px 12px 8px 8px" data-aller="atelier" data-vin="' + esc(v.vin) + '"><span class="im" style="width:76px;height:52px;padding:6px">' + image(v).slice(17) + '<span><strong style="font-weight:800">' + esc(v.nom) + ' ' + esc(v.annee || '') + '</strong>' + infos(km(v.km), v.site, plur(v.age, 'jour', 'jours')) + (v.exact ? p('Celle demandée', 'v') : '') + '</span><b>' + eur(v.prix) + '</b></button>';
    E.demandes = {
      rpc: 'os_demandes', args: () => ({ vue: S.vue || 'demandes' }),
      html(d) {
        const o = onglets([['demandes', 'Par acheteur'], ['voitures', 'Par voiture qui dort']]);
        if (d.vue === 'voitures') return entete(plur(d.total, 'voiture a déjà des acheteurs', 'voitures ont déjà des acheteurs'), 'En stock depuis 45 jours au moins, avec les personnes qui ont demandé ce modèle à ce prix depuis 3 mois.') + o + liste(l => '<div class="l">' + image(l) + '<div><strong class="nm">' + esc(court(l)) + ' ' + esc(l.annee || '') + '</strong>' + infos(km(l.km), l.immat, l.site) + infos(l.version) + '</div><div class="ps">' + p(plur(l.age, 'jour', 'jours'), l.age >= 90 ? 'j' : '', 'agenda') + p(plur(l.n, 'personne intéressée', 'personnes intéressées'), 'v', 'gens') + '</div><div class="ac"><span class="px">' + eur(l.prix) + '</span><button type="button" class="b p1" data-gens="' + esc(l.vin) + '">Qui rappeler</button></div></div>', 'Aucun rapprochement');
        return entete(d.sans_contact ? plur(d.sans_contact, 'acheteur attend un premier appel', 'acheteurs attendent un premier appel') : 'Tous les acheteurs ont été contactés', 'Demandes d’occasion depuis 30 jours, avec les voitures du groupe qui leur correspondent.') + o
          + liste(l => '<section class="c"><div class="g2 gd"><div><strong class="nm">' + (lien(l) || 'Acheteur sans nom') + '</strong><span class="me">' + esc(SOURCES[l.source] || l.source) + ', ' + quand(l.recu_le) + (l.site ? ' · ' + esc(l.site) : '') + (l.vendeur ? ' · ' + esc(l.vendeur) : '') + '</span><p style="margin:10px 0"><b>' + esc(String(l.texte || 'Voiture à préciser').replace(/^(\S+) \1 /i, '$1 ')) + '</b>' + (l.prix && !/€|euro/i.test(l.texte || '') ? ' · ' + eur(l.prix) : '') + '</p><div class="ps">' + (l.contact_le ? p('Contacté', 'v', 'ok') : p('À rappeler', 'j', 'tel')) + (l.partie ? p('Cette voiture n’est plus à vendre') : '') + '</div></div><div class="li">' + (l.voitures.map(mini).join('') || '<span class="me">Aucune voiture proche en stock. Ce modèle est à racheter.</span>') + '</div></div></section>', 'Aucune demande en cours');
      },
      clic(b) { if (b.dataset.gens) { const l = S.d.lignes.find(x => x.vin === b.dataset.gens); fiche(esc(court(l)) + '<span class="me">' + eur(l.prix) + ', ' + esc(l.site) + '</span>', '<section class="s"><h2>' + ico('gens') + 'Les plus récents d’abord</h2><ul>' + (l.clients || []).sort((a, z) => a.recu_le < z.recu_le ? 1 : -1).map(c => '<li><span><b>' + (lien(c) || 'Sans nom') + '</b><span class="me">' + esc(c.texte) + '</span></span><span class="me" style="text-align:right;flex:none">' + quand(c.recu_le) + '<br>' + (c.statut === 'perdu' ? 'n’a pas acheté' : 'en cours') + '</span></li>').join('') + '</ul></section>'); return true; } }
    };

    // Livraisons : la semaine en colonnes
    const PTS = [['reglement', 'Règlement'], ['carte_grise', 'Carte grise'], ['cles', 'Deux clés'], ['voiture', 'Plein et photo']];
    E.livraisons = {
      rpc: 'os_livraisons', args: () => ({ vue: S.vue || 'prevues' }),
      html(d) {
        const c = d.compteurs, pts = l => '<div class="ck">' + PTS.map(x => '<button type="button" data-pt="' + x[0] + '" data-vin="' + esc(l.vin) + '" aria-pressed="' + !!l.points[x[0]] + '">' + (l.points[x[0]] ? ico('ok') : '') + x[1] + '</button>').join('') + '</div>', at = l => !l.atelier ? '' : l.atelier.length ? p('Reste : ' + l.atelier.join(', ').toLowerCase(), 'j', 'atelier') : p('Voiture préparée', 'v', 'ok');
        let h = entete(c.jour ? plur(c.jour, 'livraison VO aujourd’hui', 'livraisons VO aujourd’hui') : 'Aucune livraison VO aujourd’hui', plur(c.sans_date, 'voiture vendue n’a pas encore de date.', 'voitures vendues n’ont pas encore de date.')) + onglets([['prevues', 'Au planning', c.prevues], ['sans_date', 'Sans date', c.sans_date]]);
        if (d.vue === 'sans_date') return h + liste(l => '<div class="l">' + image(l) + '<div><strong class="nm">' + esc(court(l)) + ' ' + esc(l.annee || '') + '</strong>' + infos(l.immat, l.site, l.vendeur) + '<span class="me">' + lien(l) + '</span></div><div class="ps">' + p('Commandée le ' + jour(l.commande_le), Date.now() - date(l.commande_le) > 30 * 864e5 ? 'j' : '', 'agenda') + at(l) + '</div>' + pts(l) + '</div>', 'Toutes les livraisons ont une date');
        const g = {}; d.lignes.forEach(l => { const k = iso(new Date(l.le)); (g[k] = g[k] || []).push(l); }); const auj = iso(new Date());
        return h + (d.lignes.length ? '<div class="se">' + Object.keys(g).sort().map(k => '<section class="' + (k === auj ? 'auj' : '') + '"><h2>' + jour(k, { weekday: 'long', day: 'numeric', month: 'short' }) + '</h2>' + g[k].map(l => '<article>' + silhouette(l) + '<b>' + (l.rdv ? heure(l.le) : 'Heure à fixer') + (l.site ? ' · ' + esc(l.site) : '') + '</b><strong>' + esc(court(l)) + '</strong><span class="me">' + lien(l) + (l.vendeur ? '<br>' + esc(l.vendeur) : '') + (l.reprise ? '<br>reprise ' + esc(l.reprise) : '') + '</span>' + at(l) + pts(l) + '</article>').join('') + '</section>').join('') + '</div>' + pager() : vide('Aucune livraison au planning', 'Les rendez-vous de l’agenda et les dates prévues aux bons de commande apparaissent ici.'));
      },
      async clic(b) { if (b.dataset.pt) { const l = S.d.lignes.find(x => x.vin === b.dataset.vin), av = !!l.points[b.dataset.pt]; l.points[b.dataset.pt] = !av; dessiner(); try { await rpc('os_livraison_cocher', { p_vin: l.vin, p_code: b.dataset.pt, p_fait: !av }); } catch (e) { l.points[b.dataset.pt] = av; dessiner(); dire(e.message, true); } return true; } }
    };

    // Marchands
    E.marchands = {
      rpc: 'os_marchands', args: () => ({ q: S.q }),
      html(d) {
        return entete(plur(d.total, 'voiture à vendre aux marchands', 'voitures à vendre aux marchands'), (d.valeur ? eur(d.valeur) + ' de prix d’achat. ' : '') + (d.offres ? plur(d.offres, 'offre à étudier.', 'offres à étudier.') : ''), { q: 'Plaque, modèle', plus: '<button type="button" class="b" data-carnet>Carnet de marchands (' + d.marchands.length + ')</button>' })
          + liste(l => { const mx = Math.max(...l.offres.map(o => +o.montant), +l.achat || 0, 1); return '<div class="l">' + image(l) + '<div><strong class="nm">' + esc(court(l)) + ' ' + esc(l.annee || '') + '</strong>' + infos(km(l.km), l.immat, l.site) + infos(plur(l.age, 'jour', 'jours') + ' de stock') + '</div><div>' + (l.offres.length ? l.offres.slice(0, 4).map(o => '<div class="of ' + (o.statut === 'retenue' ? 'r' : '') + '"><span>' + esc(o.marchand) + '</span><div class="' + (o.statut === 'retenue' ? 'r' : '') + '"><i style="width:' + Math.round(o.montant / mx * 100) + '%"></i></div><b>' + eur(o.montant) + '</b>' + (o.statut === 'attente' ? '<button type="button" class="b" style="min-height:36px;padding:0 10px;font-size:13px" data-retenir="' + o.id + '">Retenir</button>' : o.statut === 'retenue' ? p('Retenue', 'v') : p('Refusée')) + '</div>').join('') : '<span class="me">Aucune offre</span>') + '</div><div class="ac"><span class="px">' + (l.achat ? eur(l.achat) + '<small>prix d’achat</small>' : '') + '</span><button type="button" class="b p1" data-offre="' + esc(l.vin) + '">Ajouter une offre</button></div></div>'; }, 'Aucune voiture pour les marchands', 'Une reprise envoyée vers « Marchand » arrive ici.');
      },
      async clic(b) {
        if (b.dataset.retenir) { try { await rpc('os_offre_decider', { p_id: Number(b.dataset.retenir), p_statut: 'retenue' }); dire('Offre retenue.'); charger(true); } catch (e) { dire(e.message, true); } return true; }
        if (b.dataset.offre) { const l = S.d.lignes.find(x => x.vin === b.dataset.offre); if (!S.d.marchands.length) { carnet(); dire('Ajoutez d’abord un marchand.', true); return true; }
          fiche(esc(court(l)) + '<span class="me">' + esc(l.immat) + '</span>', '<section class="s"><div class="fo"><label class="f g">Marchand<select class="ch" id="of-m">' + S.d.marchands.map(m => '<option value="' + m.id + '">' + esc(m.nom) + '</option>').join('') + '</select></label><label class="f">Montant offert<input class="ch" id="of-p" inputmode="numeric"></label></div><div class="ac"><button type="button" class="b p1" data-ok>Enregistrer l’offre</button></div></section>', async () => { const m = nombre(val('of-p')); if (!m) throw new Error('Indiquez le montant.'); await rpc('os_offre_poser', { p_vin: l.vin, p_marchand: Number(val('of-m')), p_montant: m }); return 'Offre enregistrée.'; }); return true; }
        if ('carnet' in b.dataset) { carnet(); return true; }
      }
    };
    function carnet() {
      const d = S.d, form = '<section class="s"><h2>Ajouter un marchand</h2><div class="fo"><label class="f g">Nom<input class="ch" id="ma-n"></label><label class="f">Contact<input class="ch" id="ma-c"></label><label class="f">Téléphone<input class="ch" id="ma-t" inputmode="tel"></label><label class="f g">Mail<input class="ch" id="ma-e" type="email"></label></div><div class="ac"><button type="button" class="b p1" data-ok>Ajouter</button></div></section>';
      fiche('Carnet de marchands', (d.marchands.length ? '<section class="s"><ul>' + d.marchands.map(m => '<li><span><b>' + esc(m.nom) + '</b><span class="me">' + esc([m.contact, m.email].filter(Boolean).join(' · ')) + '</span></span>' + tel(m.telephone) + '</li>').join('') + '</ul></section>' : '') + form + (d.habitues.length ? '<section class="s"><h2>Vos acheteurs depuis un an</h2><ul>' + d.habitues.map(h => '<li><span><b>' + esc(h.nom) + '</b><span class="me">' + plur(h.n, 'voiture', 'voitures') + ', la dernière le ' + jour(h.dernier) + '</span></span><button type="button" class="b" data-pre="' + esc(h.nom) + '">Ajouter</button></li>').join('') + '</ul></section>' : ''),
        async () => { await rpc('os_marchand_poser', { p: { nom: val('ma-n'), contact: val('ma-c'), telephone: val('ma-t'), email: val('ma-e') } }); return 'Marchand ajouté.'; });
      ov._geste = async b => { if (b.dataset.pre) { doc.getElementById('ma-n').value = b.dataset.pre; doc.getElementById('ma-c').focus(); } };
    }

    // Registre
    E.registre = {
      rpc: 'os_registre', args: () => ({ vue: S.vue || 'tout', q: S.q, du: S.du, au: S.au }),
      html(d) {
        const c = d.compteurs;
        return entete('Registre des voitures', c.manques ? plur(c.manques, 'ligne incomplète', 'lignes incomplètes') + '. Lecture des numéros de police de Planet VO, qui reste le registre officiel.' : 'Lecture des numéros de police de Planet VO, qui reste le registre officiel.', { q: 'Police, plaque, VIN, nom', plus: '<button type="button" class="b" data-export>Télécharger</button>' })
          + onglets([['tout', 'Toutes', c.tout], ['presents', 'En stock', c.presents], ['sorties', 'Sorties', c.sorties], ['manques', 'Incomplètes', c.manques]])
          + '<div class="h"><label class="in">Entrées du<input type="date" id="rg-du" value="' + esc(S.du || '') + '"></label><label class="in">au<input type="date" id="rg-au" value="' + esc(S.au || '') + '"></label></div>'
          + (d.lignes.length ? '<div class="tb"><table><thead><tr><th>Police</th><th>Entrée</th><th>Voiture</th><th>Vendeur</th>' + (d.droits.voit_achat ? '<th class="r">Achat</th>' : '') + '<th>Sortie</th><th>À compléter</th></tr></thead><tbody>' + d.lignes.map(l => '<tr><td><b>' + esc(l.police) + '</b></td><td>' + jour(l.entree, { day: '2-digit', month: '2-digit', year: 'numeric' }) + '</td><td><b>' + esc(court(l)) + '</b><span class="me">' + [l.immat, km(l.km), l.vin].filter(Boolean).map(esc).join(' · ') + '</span></td><td>' + esc(l.vendeur || '') + (l.origine ? '<span class="me">' + esc(l.origine) + '</span>' : '') + '</td>' + (d.droits.voit_achat ? '<td class="r">' + eur(l.achat) + '</td>' : '') + '<td>' + (l.sortie ? jour(l.sortie, { day: '2-digit', month: '2-digit', year: 'numeric' }) + '<span class="me">' + esc(l.acheteur) + '</span>' : l.present ? 'En stock' : '') + '</td><td>' + (l.manque.length ? p(l.manque.join(', '), 'j') : '') + '</td></tr>').join('') + '</tbody></table></div>' + pager() : vide('Aucune ligne'));
      },
      change(t) { const k = { 'rg-du': 'du', 'rg-au': 'au' }[t.id]; if (!k) return; S[k] = t.value; S.page = 1; charger(true); return true; },
      async clic(b) {
        if (!('export' in b.dataset)) return; b.disabled = true;
        try {
          const d = await rpc('os_registre', { p: { ...this.args(), site: S.site, export: true } }), T = ['N° de police', 'Entrée', 'Plaque', 'VIN', 'Marque', 'Modèle', 'Mise en circulation', 'Km', 'Vendeur', 'Origine', 'Prix d’achat', 'Sortie', 'Acheteur', 'Site', 'À compléter'];
          const c = v => { let x = v == null ? '' : String(v); if (/^[=+\-@\t]/.test(x)) x = '\'' + x; return '"' + x.replace(/"/g, '""') + '"'; };
          const u = win.URL.createObjectURL(new Blob(['\ufeff' + [T, ...d.lignes.map(l => [l.police, l.entree, l.immat, l.vin, l.marque, l.modele, l.mec, l.km, l.vendeur, l.origine, l.achat == null ? '' : String(l.achat).replace('.', ','), l.sortie, l.acheteur, l.site, l.manque.join(', ')])].map(r => r.map(c).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
          const a = doc.createElement('a'); a.href = u; a.download = 'registre-vo-' + iso(new Date()) + '.csv'; doc.body.appendChild(a); a.click(); a.remove(); setTimeout(() => win.URL.revokeObjectURL(u), 5000); dire(plur(d.lignes.length, 'ligne téléchargée.', 'lignes téléchargées.'));
        } catch (e) { dire(e.message, true); } b.disabled = false; return true;
      }
    };

    // Pilotage
    const mois = (m, o) => jour(m, o || { month: 'long', year: 'numeric' });
    E.pilotage = {
      rpc: 'os_pilotage', args: () => ({ mois: S.mois || null }),
      html(d) {
        const r = d.resume, enCours = d.jours.passes < d.jours.total, k = d.stock, choix = Array.from({ length: 12 }, (_, i) => { const x = new Date(); return iso(new Date(x.getFullYear(), x.getMonth() - i, 1)); });
        return entete(nb(r.particulier) + ' VO facturés en ' + mois(d.mois, { month: 'long' }) + (r.objectif ? ', objectif ' + nb(r.objectif) : ''), r.objectif ? (enCours ? 'Au ' + d.jours.passes + 'e jour sur ' + d.jours.total + ', ' : '') + Math.round(r.particulier / r.objectif * 100) + ' % de l’objectif atteint. Ventes à particuliers.' : 'Ventes à particuliers.', { plus: '<label class="in"><select id="pi-m" aria-label="Mois">' + choix.map(m => '<option value="' + m + '"' + (m === d.mois ? ' selected' : '') + '>' + mois(m) + '</option>').join('') + '</select></label>' })
          + '<div class="st"><div><b>' + (r.jours == null ? '—' : nb(r.jours) + ' jours') + '</b><small>pour vendre un VO, en moyenne</small></div>' + (r.marge != null ? '<div><b>' + eur(r.marge) + '</b><small>de marge véhicule moyenne, sur ' + plur(r.marge_n, 'vente', 'ventes') + '</small></div>' : '') + '<div><b>' + nb(r.marchand) + '</b><small>voitures vendues aux marchands</small></div><div><b>' + nb(k.vieux) + ' sur ' + nb(k.n) + '</b><small>en stock depuis plus de 90 jours' + (k.vieux_achat ? ', ' + eur(k.vieux_achat) + ' d’achat' : '') + '</small></div></div>'
          + '<div class="g2"><section class="c"><h2>Ventes à particuliers, par mois</h2>' + barres(d.serie) + '<details><summary>Voir les chiffres</summary><div class="tb"><table><thead><tr><th>Mois</th><th class="r">Particuliers</th><th class="r">Objectif</th><th class="r">Marchands</th>' + (r.marge != null ? '<th class="r">Marge moyenne</th>' : '') + '</tr></thead><tbody>' + d.serie.map(s => '<tr><td>' + mois(s.mois) + '</td><td class="r">' + nb(s.particulier) + '</td><td class="r">' + (s.objectif == null ? '—' : nb(s.objectif)) + '</td><td class="r">' + nb(s.marchand) + '</td>' + (r.marge != null ? '<td class="r">' + eur(s.marge) + '</td>' : '') + '</tr>').join('') + '</tbody></table></div></details></section>'
          + '<section class="c"><h2>Acheter ou freiner</h2><p class="me" style="margin:-6px 0 12px">Jours de vente en stock, au rythme des 3 derniers mois.</p>' + d.modeles.map(m => { const t = m.couverture == null ? 'Sans vente' : m.couverture < 90 ? 'Acheter' : m.couverture > 135 ? 'Freiner' : ''; return '<div class="of"><span title="' + esc(m.famille) + '">' + esc(m.famille) + '</span><div><i style="width:' + Math.min(100, (m.couverture == null ? 240 : m.couverture) / 2.4) + '%;background:' + (t === 'Acheter' ? 'var(--v)' : t ? 'var(--j)' : 'var(--c)') + '"></i></div><b>' + (m.couverture == null ? '—' : nb(m.couverture) + ' j') + '</b><span class="me" style="width:74px;flex:none">' + t + '</span></div>'; }).join('') + '</section></div>'
          + '<section class="c" style="margin-top:14px"><h2>Par site</h2><div class="tb" style="border:0"><table><thead><tr><th>Site</th><th class="r">Ventes</th><th class="r">Objectif</th><th style="width:22%">Avancement</th>' + (r.marge != null ? '<th class="r">Marge moyenne</th>' : '') + '<th class="r">Stock</th><th class="r">Plus de 90 jours</th></tr></thead><tbody>' + d.par_site.map(s => '<tr><td><b>' + esc(s.site) + '</b></td><td class="r">' + nb(s.ventes) + '</td><td class="r">' + (s.objectif == null ? '—' : nb(s.objectif)) + '</td><td>' + (s.objectif ? '<span style="display:flex;gap:8px;align-items:center"><span style="flex:1;height:10px;background:var(--f);border-radius:4px;overflow:hidden"><i style="display:block;height:100%;width:' + Math.min(100, s.ventes / s.objectif * 100) + '%;background:var(--b)"></i></span>' + Math.round(s.ventes / s.objectif * 100) + ' %</span>' : '') + '</td>' + (r.marge != null ? '<td class="r">' + eur(s.marge) + '</td>' : '') + '<td class="r">' + nb(s.stock) + '</td><td class="r">' + nb(s.vieux) + '</td></tr>').join('') + '</tbody></table></div></section>';
      },
      change(t) { if (t.id === 'pi-m') { S.mois = t.value; charger(true); return true; } }
    };
    function barres(serie) {
      const W = 640, H = 250, b = 28, n = serie.length, mx = Math.max(1, ...serie.map(s => Math.max(s.particulier, s.objectif || 0))), l = W / n, Y = v => 24 + (1 - v / mx) * (H - b - 24), obj = serie.some(s => s.objectif);
      return (obj ? '<div class="lg"><span><i></i>Ventes</span><span><i class="t"></i>Objectif</span></div>' : '') + '<div class="gr"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ventes par mois"><line x1="0" x2="' + W + '" y1="' + (H - b) + '" y2="' + (H - b) + '" stroke="#acc5e4"/>' + serie.map((s, i) => { const x = i * l + l * .2, w = l * .6, y = Y(s.particulier), h = H - b - y, q = Math.min(4, h); return (h > 0 ? '<path d="M' + x + ' ' + (H - b) + 'v' + -(h - q) + 'q0 ' + -q + ' ' + q + ' ' + -q + 'h' + (w - 2 * q) + 'q' + q + ' 0 ' + q + ' ' + q + 'v' + (h - q) + 'z" fill="' + '#2a5ea9' + '"/>' : '') + (s.objectif ? '<rect x="' + (x - 6) + '" y="' + (Y(s.objectif) - 1.5) + '" width="' + (w + 12) + '" height="3" rx="1.500" fill="#fac055" stroke="#fff" stroke-width=".6"/>' : '') + (i === n - 1 ? '<text class="f" x="' + (x + w / 2) + '" y="' + (Math.min(y, s.objectif ? Y(s.objectif) : y) - 8) + '" text-anchor="middle">' + nb(s.particulier) + '</text>' : '') + '<text x="' + (x + w / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(mois(s.mois, { month: 'short' })) + '</text><rect x="' + i * l + '" y="0" width="' + l + '" height="' + H + '" fill="transparent" data-bulle="' + esc('<b>' + mois(s.mois) + '</b>' + nb(s.particulier) + ' ventes' + (s.objectif ? ', objectif ' + nb(s.objectif) : '') + (s.marge != null ? '<br>marge moyenne ' + eur(s.marge) : '')) + '"/>'; }).join('') + '</svg></div>';
    }

    // ------------------------------------------------------------- moteur
    const e = E[ECRAN] || E.matin;
    const val = id => { const x = doc.getElementById(id); return x ? x.value : ''; };
    async function charger(silence) {
      const n = ++jeton; S.charge = true; if (!silence) { S.d = null; dessiner(); }
      try { const d = e.lire ? await e.lire() : await rpc(e.rpc, { p: { ...e.args(), site: S.site, page: S.page } }); if (n !== jeton) return; S.d = d; S.erreur = ''; } catch (x) { if (n !== jeton) return; S.erreur = x.message; }
      S.charge = false; dessiner();
    }
    function dessiner() {
      if (S.erreur) { anchor.innerHTML = '<div class="ose">' + vide('La page ne répond pas', esc(S.erreur) + '<div class="ac" style="justify-content:center;margin-top:14px"><button type="button" class="b" data-relire>Réessayer</button></div>') + '</div>'; return; }
      if (!S.d) { anchor.innerHTML = '<div class="ose"><div class="vi">Chargement…</div></div>'; return; }
      const a = doc.activeElement, foc = a && anchor.contains(a) && a.id ? [a.id, a.selectionStart] : null, sc = anchor.querySelector('.se'), gx = sc ? sc.scrollLeft : 0;
      try { anchor.innerHTML = '<div class="ose">' + e.html(S.d) + '</div>'; } catch (x) { console.error('[one-stock]', x); S.erreur = 'Affichage impossible.'; return dessiner(); }
      if (e.apres) e.apres();
      if (gx) anchor.querySelector('.se').scrollLeft = gx;
      if (foc) { const i = doc.getElementById(foc[0]); if (i) { i.focus(); try { i.setSelectionRange(foc[1], foc[1]); } catch (x) {} } }
    }
    const clavier = ev => { if (ev.key === 'Escape') fermer(); };
    function fermer() { if (ov) ov.remove(); ov = null; doc.removeEventListener('keydown', clavier); doc.documentElement.style.overflow = ''; if (retour && retour.isConnected) retour.focus(); }
    function fiche(titre, corps, enregistrer) {
      if (ov) fermer(); retour = doc.activeElement;
      ov = doc.createElement('div'); ov.className = 'ose-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
      ov.innerHTML = '<div class="fi"><div class="ft"><h2>' + titre + '</h2><button type="button" class="b" data-fermer aria-label="Fermer" style="padding:0 12px">' + ico('croix') + '</button></div><div class="co">' + corps + '</div></div>';
      const o = ov;
      ov.onclick = async ev => {
        if (ev.target === o) return fermer(); const b = ev.target.closest('button'); if (!b) return; if ('fermer' in b.dataset) return fermer(); if (o._occupe) return;
        const g = 'ok' in b.dataset || 'non' in b.dataset ? enregistrer && (async () => { const m = await enregistrer('non' in b.dataset); fermer(); dire(m); charger(true); }) : o._geste && (() => o._geste(b)); if (!g) return;
        o._occupe = true; b.disabled = true; try { await g(); } catch (x) { dire(x.message, true); } o._occupe = false; b.disabled = false;
      };
      doc.body.appendChild(ov); doc.addEventListener('keydown', clavier); doc.documentElement.style.overflow = 'hidden'; const x = ov.querySelector('.ch') || ov.querySelector('[data-fermer]'); if (x) x.focus();
    }
    let attente;
    anchor.onclick = ev => {
      const b = ev.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.aller) return aller(b.dataset.aller, { vin: b.dataset.vin, filtre: b.dataset.filtre ? JSON.parse(b.dataset.filtre) : null });
      if ('relire' in b.dataset) { S.erreur = ''; return charger(); }
      if (b.dataset.vue) { S.vue = b.dataset.vue; S.page = 1; S.tranche = ''; return charger(true); }
      if (b.dataset.page) { S.page += Number(b.dataset.page); try { anchor.scrollIntoView({ block: 'start' }); } catch (x) {} return charger(true); }
      if (e.clic) e.clic(b);
    };
    anchor.oninput = ev => { if (ev.target.id !== 'ose-q') return; S.q = ev.target.value; S.page = 1; clearTimeout(attente); attente = setTimeout(() => charger(true), 350); };
    anchor.onchange = ev => { if (ev.target.id === 'ose-site') { S.site = ev.target.value; S.page = 1; return charger(true); } if (e.change) e.change(ev.target); };
    anchor.onpointermove = anchor.onpointerdown = ev => {
      const t = ev.target.closest && ev.target.closest('[data-bulle]'), g = ev.target.closest && ev.target.closest('.gr'); anchor.querySelectorAll('.bu').forEach(x => x.remove()); if (!t || !g) return;
      const r = g.getBoundingClientRect(), z = t.getBoundingClientRect(), x = doc.createElement('div'); x.className = 'bu'; x.innerHTML = t.dataset.bulle; g.appendChild(x); const w = x.offsetWidth / 2;
      x.style.left = Math.max(w, Math.min(r.width - w, z.left - r.left + z.width / 2)) + 'px'; x.style.top = Math.max(x.offsetHeight, (t.tagName === 'circle' ? z.top - r.top : ev.clientY - r.top)) + 'px';
    };
    anchor.onpointerleave = () => anchor.querySelectorAll('.bu').forEach(x => x.remove());
    charger();
  }
});
