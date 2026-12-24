// ============================================================================
//  ATELIER VO — module One Data (OD.define)  v8
//  v8 (24/12/2026) : plus de vert — actions, étapes faites, annonces en ligne.
//  v7 (24/12/2026) : plus aucun aplat jaune sous un texte bleu.
//  v6 (23/12/2026) : rédaction des annonces en masse, validation d'un coup ;
//    ouverture directe d'une voiture ou d'une étape depuis un autre écran de One Stock.
//  v5 (23/12/2026) : les démos (statut DBS) ont leur propre liste.
//  v4 (23/12/2026) : couleurs de la charte seulement (bleus, vert, orange, texte bleu).
//  v3 (23/12/2026) : dans l'éditeur WeWeb, pas de renvoi à l'accueil.
//  v2 (23/12/2026) : aucune trace de l'écran pour un compte sans accès.
//  v1 (22/12/2026) : préparer, photographier, chiffrer et publier un VO depuis
//    un seul écran, au bureau comme au téléphone.
//    * une chaîne de six étapes avec leurs compteurs ; un clic filtre la liste ;
//    * une fiche en quatre blocs : préparation (étapes, frais, documents),
//      photos (appareil du téléphone, image réduite avant l'envoi), prix
//      (conseil expliqué, proposition ou validation), annonce (texte proposé
//      puis relu, contrôle et envoi à Ubiflow en environnement de test).
//    Base : fonctions vo_atelier_* (migration 20261222200000_vo_atelier).
//    Fonctions serveur : vo-annonce-texte, vo-ubiflow, vo-photos-*.
//    Module fermé tant que app_settings.vo_atelier ne l'ouvre pas : un compte sans
//    accès est renvoyé à l'accueil, sans message ni titre qui révèle l'écran.
// ============================================================================
OD.define('vo-atelier', {
  async mount(anchor, ctx) {
    'use strict';
    const sb = ctx.supabase, doc = anchor.ownerDocument || document, win = doc.defaultView || window;
    const S = { file: 'tous', site: '', q: '', page: 1, data: null, vin: null, fiche: null, photos: null, charge: false, frais: null, ubi: null, brouillon: null, occupe: '', lot: null, lotOccupe: '', lotSur: false };
    if (ctx.props && ctx.props.filtre && ctx.props.filtre.file) S.file = ctx.props.filtre.file;
    let jetonListe = 0, suiviLot = 0;

    // ------------------------------------------------------------- outils
    const esc = s => s == null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const nb = n => Number(n).toLocaleString('fr-FR');
    const eur = n => n == null ? '—' : nb(Math.round(Number(n))) + ' €';
    const eurFin = n => n == null ? '—' : Number(n).toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' €';
    const jour = d => d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '';
    const plur = (n, a, b) => nb(n) + ' ' + (n > 1 ? b : a);
    const ICO = {
      prep: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.6-.4-.4-2.6z"/>',
      photo: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
      prix: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
      annonce: '<path d="M5 4h14v16H5z"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>',
      envoi: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
      ligne: '<path d="M20 6L9 17l-5-5"/>',
      croix: '<path d="M6 6l12 12M18 6L6 18"/>', loupe: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
      doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', etoile: '<path d="M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.7 9.6 9z"/>'
    };
    const ico = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + '</svg>';
    const rpc = async (nom, args) => { const r = await sb.rpc(nom, args || {}); if (r.error) throw new Error(r.error.message || 'Erreur'); return r.data; };
    const fonction = async (nom, corps) => {
      const r = await ctx.fn(nom, corps); const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erreur || j.error || 'Le serveur n’a pas répondu.');
      return j;
    };
    function dire(txt, mal) {
      let t = doc.getElementById('voa-toast');
      if (!t) { t = doc.createElement('div'); t.id = 'voa-toast'; t.setAttribute('role', 'status'); doc.body.appendChild(t); }
      t.textContent = txt; t.className = 'on' + (mal ? ' mal' : '');
      clearTimeout(t._m); t._m = setTimeout(() => { t.className = ''; }, mal ? 6000 : 2800);
    }

    // ------------------------------------------------------------- styles
    const CSS = `
.voa,.voa-ov,#voa-toast{--n:#1F4A85;--b:#2a5ea9;--v:#53bda7;--c:#acc5e4;--t:#54678a;--l:#e2eaf5;--p:#f5f9ff;font-family:"Nunito Sans",system-ui,sans-serif;color:var(--n);box-sizing:border-box}
.voa *,.voa-ov *{box-sizing:border-box}
.voa{max-width:1240px;margin:0 auto;padding:8px 4px 48px}
.voa button,.voa-ov button,.voa input,.voa select,.voa-ov input,.voa-ov select,.voa-ov textarea{font:inherit;color:inherit}
.voa :focus-visible,.voa-ov :focus-visible{outline:3px solid #acc5e4;outline-offset:2px}
.voa svg,.voa-ov svg{width:18px;height:18px;flex:none}
.voa-h{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:14px}
.voa-h h1{font-size:24px;font-weight:800;margin:0 auto 0 0;letter-spacing:-.3px}
.voa-in{display:flex;align-items:center;gap:8px;border:1.5px solid var(--l);border-radius:11px;background:#fff;padding:0 12px;height:44px;color:var(--t)}
.voa-in input,.voa-in select{border:0;outline:0;background:none;color:var(--n);font-weight:700;height:100%;min-width:0;width:100%}
.voa-in input::placeholder,.voa-ch2::placeholder{color:var(--t);opacity:1}.voa-in:focus-within{border-color:var(--b)}.voa-in.q{flex:0 1 340px}
.voa-al{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:0;border-radius:14px;background:var(--n);color:#fff!important;padding:14px 18px;margin-bottom:14px;cursor:pointer;font-size:15px}
.voa-al b{font-size:26px;font-weight:800;line-height:1}.voa-al span{flex:1}.voa-al u{font-weight:800;text-underline-offset:3px}
.voa-ch{display:grid;grid-template-columns:repeat(6,1fr);background:#fff;border:1px solid var(--l);border-radius:16px;overflow:hidden;margin-bottom:16px}
.voa-ch button{position:relative;border:0;background:none;padding:14px 10px 14px 24px;text-align:left;cursor:pointer;display:grid;gap:2px;transition:background .15s}
.voa-ch button:first-child{padding-left:16px}
.voa-ch button+button::before{content:"";position:absolute;left:-1px;top:50%;width:12px;height:12px;border-top:1.5px solid #c0cee0;border-right:1.5px solid #c0cee0;transform:translate(-3px,-50%) rotate(45deg)}
.voa-ch button:hover{background:var(--p)}.voa-ch .on{background:#eef4fc;box-shadow:inset 0 -3px 0 var(--b)}
.voa-ch b{font-size:24px;font-weight:800;line-height:1.1}.voa-ch span{display:flex;gap:6px;align-items:center;font-size:13px;font-weight:700;color:var(--t)}.voa-ch span svg{width:15px;height:15px}
.voa-ch .fin{background:#eaf7f4}.voa-ch .fin span,.voa-ch .fin span svg,.voa-ch .fin b{color:#0f6e56}.voa-ch span svg{color:var(--v)}
.voa-su{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700;color:var(--t);margin:0 4px 8px;min-height:32px}
.voa-lk{border:0;background:none;color:var(--b)!important;font-weight:800!important;cursor:pointer;padding:6px 8px;border-radius:8px}.voa-lk:hover{background:#eef4fc}
.voa-li{display:grid;gap:8px}
.voa-l{display:grid;grid-template-columns:116px minmax(0,1.5fr) minmax(0,1.4fr) 74px 150px;gap:16px;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid var(--l);border-radius:14px;padding:10px;cursor:pointer;transition:border-color .15s,box-shadow .15s}
.voa-l:hover{border-color:#acc5e4;box-shadow:0 6px 18px rgba(31,74,133,.08)}
.voa-im{width:116px;height:78px;border-radius:9px;background:#eef2f8;display:grid;place-items:center;color:#9bb3d1;overflow:hidden}.voa-im img{width:100%;height:100%;object-fit:cover}
.voa-lo{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between;background:#eef4fc;border-radius:14px;padding:14px 18px;margin-bottom:10px;font-size:15px}.voa-lo b{display:block;font-weight:800}.voa-lo small{font-size:13px;color:var(--t)}
.voa-ex{grid-column:1/-1;border-top:1px solid var(--l);padding:9px 4px 2px;font-size:13.5px;line-height:1.5;color:var(--t)}.voa-ex b{display:block;color:var(--n);font-size:14.5px}
.voa-nm{font-size:16px;font-weight:800;line-height:1.25}.voa-me{font-size:13px;color:var(--t);line-height:1.45}
.voa-el{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.voa-pu{display:flex;flex-wrap:wrap;gap:6px}
.voa-p{display:inline-flex;align-items:center;gap:5px;border-radius:8px;padding:4px 9px;font-size:12.5px;font-weight:800;background:#eef4fc;color:var(--b)}.voa-p svg{width:14px;height:14px}
.voa-p.v{background:#eaf7f4;color:#0f6e56;box-shadow:inset 0 0 0 1px #9ad9c5}.voa-p.j{background:var(--n);color:#fff;box-shadow:none}.voa-p.v svg{color:var(--v)}.voa-p.j svg{color:#fff}
.voa-ag{text-align:right;font-size:13px;color:var(--t)}.voa-ag b{display:block;font-size:19px;color:var(--n);font-weight:800;line-height:1.1}.voa-ag.lo b::before{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--b);margin-right:6px;vertical-align:2px}
.voa-px{text-align:right;font-size:13px;color:var(--t)}.voa-px b{display:block;font-size:18px;color:var(--n);font-weight:800}.voa-px em{font-style:normal;font-weight:800;color:#0f6e56}
.voa-vi{padding:44px 20px;text-align:center;color:var(--t);background:#fff;border:1px solid var(--l);border-radius:14px;font-size:15px}.voa-vi b{display:block;color:var(--n);font-size:17px;margin-bottom:4px}
.voa-pg{display:flex;justify-content:center;gap:10px;align-items:center;margin-top:16px;font-weight:700;color:var(--t)}
.voa-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;border-radius:11px;border:1.5px solid #d6e2f2;background:#fff;color:var(--b)!important;font-weight:800!important;font-size:15px!important;cursor:pointer;white-space:nowrap}
.voa-b:hover{background:#eef4fc}.voa-b.p{background:var(--v);border-color:var(--v);color:#fff!important}.voa-b.p:hover{background:#46a892;border-color:#46a892}.voa-b:disabled{opacity:.5;cursor:default}
.voa-ov{position:fixed;inset:0;z-index:9990;background:rgba(31,74,133,.34);display:flex;justify-content:flex-end}
.voa-f{width:min(680px,100%);height:100%;background:var(--p);display:flex;flex-direction:column;box-shadow:-12px 0 40px rgba(31,74,133,.2);animation:voa-e .2s ease-out}
@keyframes voa-e{from{transform:translateX(28px);opacity:.4}}
@media(prefers-reduced-motion:reduce){.voa-f{animation:none}}
.voa-ft{display:flex;gap:14px;align-items:center;background:#fff;border-bottom:1px solid var(--l);padding:14px 18px}.voa-ft .voa-im{width:84px;height:58px;flex:none}.voa-ft>div:nth-child(2){flex:1;min-width:0}
.voa-x{width:44px;height:44px;border:0;background:#eef4fc;border-radius:11px;display:grid;place-items:center;color:var(--b)!important;cursor:pointer;flex:none}
.voa-co{overflow:auto;padding:16px 18px 40px;display:grid;gap:14px;align-content:start}
.voa-s{background:#fff;border:1px solid var(--l);border-radius:16px;padding:16px}
.voa-s>h2{display:flex;align-items:center;gap:9px;font-size:17px;font-weight:800;margin:0 0 12px}.voa-s>h2 svg{color:var(--v)}.voa-s>h2 .voa-p{margin-left:auto}
.voa-s h3{font-size:14px;font-weight:800;margin:18px 0 8px;display:flex;justify-content:space-between;align-items:center}
.voa-et{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #eef2f8;flex-wrap:wrap}.voa-et:first-of-type{border-top:0}
.voa-et>div:first-child{flex:1 1 150px;font-weight:700}.voa-et small{display:block;font-weight:600;color:var(--t);font-size:12.5px}
.voa-sg{display:flex;background:#eef4fc;border-radius:10px;padding:3px}.voa-sg button{border:0;background:none;border-radius:8px;min-height:38px;padding:0 11px;font-size:13px;font-weight:800;color:var(--t);cursor:pointer}
.voa-sg button.on{background:#fff;color:var(--b);box-shadow:0 1px 4px rgba(31,74,133,.16)}.voa-sg button.on.fait{background:var(--v);color:#fff}
.voa-fr{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #eef2f8;font-size:14px}.voa-fr>span:first-child{flex:1;font-weight:700;min-width:0}.voa-fr small{color:var(--t);font-weight:600}
.voa-fo{display:grid;grid-template-columns:1fr 1fr;gap:10px;background:var(--p);border-radius:12px;padding:12px;margin-top:8px}.voa-fo .g{grid-column:1/-1}
.voa-ov label{display:grid;gap:5px;font-size:13px;font-weight:800;color:var(--t)}
.voa-ch2{width:100%;border:1.5px solid #d6e2f2;border-radius:10px;min-height:44px;padding:9px 12px;background:#fff;color:var(--n)!important;font-weight:600!important;font-size:16px!important}.voa-ch2:focus{border-color:var(--b);outline:0}
textarea.voa-ch2{min-height:190px;line-height:1.5;resize:vertical}
.voa-ac{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.voa-gr{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}
.voa-gr figure{margin:0;position:relative;aspect-ratio:4/3;border-radius:9px;overflow:hidden;background:#eef2f8}.voa-gr img{width:100%;height:100%;object-fit:cover}
.voa-gr button{position:absolute;right:4px;top:4px;width:34px;height:34px;border:0;border-radius:9px;background:rgba(255,255,255,.92);color:#9bb3d1!important;display:grid;place-items:center;cursor:pointer}.voa-gr .c button{color:var(--n)!important}.voa-gr .c svg{fill:var(--v)}
.voa-cp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}.voa-cp div{background:var(--p);border-radius:12px;padding:11px 13px;font-size:12.5px;font-weight:700;color:var(--t)}.voa-cp b{display:block;font-size:20px;color:var(--n);font-weight:800}
.voa-no{border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.5;background:#fff;color:var(--n);border:2px solid var(--b);margin-bottom:12px}.voa-no.b{background:#eef4fc;border-color:#eef4fc}.voa-no.v{border-color:var(--v);background:#eaf7f4}.voa-no.r{background:var(--n);border-color:var(--n);color:#fff}
.voa-hi{list-style:none;margin:12px 0 0;padding:0;font-size:13px;color:var(--t)}.voa-hi li{padding:7px 0;border-top:1px solid #eef2f8;display:flex;gap:8px;align-items:center}.voa-hi b{color:var(--n)}.voa-hi span{flex:1}
#voa-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:var(--n);color:#fff;font-weight:700;font-size:15px;padding:13px 20px;border-radius:12px;z-index:9999;transition:.2s;max-width:90vw}#voa-toast.on{opacity:1;transform:translate(-50%,0)}#voa-toast.mal{background:#fff;color:var(--n);box-shadow:0 0 0 2px var(--n),0 10px 30px rgba(31,74,133,.3)}
@media(max-width:1000px){.voa-l{grid-template-columns:96px minmax(0,1fr) auto;gap:6px 12px}.voa-l .voa-im{width:96px;height:72px;grid-row:1/3}.voa-l .voa-pu{grid-column:2/4;grid-row:2}.voa-l .voa-px{grid-column:3;grid-row:1}.voa-l .voa-ag{display:none}.voa-ch{grid-template-columns:repeat(3,1fr)}.voa-ch button{padding-left:16px}.voa-ch button+button::before{display:none}}
@media(min-width:1001px){.voa-l .voa-aj{display:none}}
@media(max-width:560px){.voa-h h1{flex:1 0 100%}.voa-in{flex:1 1 44%}.voa-in.q{flex:1 1 100%}.voa-ch b{font-size:21px}.voa-ch span{font-size:12px}.voa-ch button{padding:11px 10px}.voa-co{padding:12px 12px 40px}.voa-gr{grid-template-columns:repeat(3,1fr)}.voa-sg{width:100%}.voa-sg button{flex:1;padding:0 4px;min-height:44px}.voa-ac .voa-b{flex:1 1 auto}.voa-cp{gap:6px}.voa-cp div{padding:9px}.voa-cp b{font-size:16px}.voa-l .voa-px b{font-size:16px}}
`;
    if (!doc.getElementById('voa-css')) { const st = doc.createElement('style'); st.id = 'voa-css'; st.textContent = CSS; doc.head.appendChild(st); }

    // ------------------------------------------------------------- liste
    const CHAINE = [
      ['preparation', 'À préparer', 'prep'], ['photos', 'Photos', 'photo'], ['prix', 'Prix à revoir', 'prix'],
      ['annonce', 'À rédiger', 'annonce'], ['a_publier', 'À publier', 'envoi'], ['en_ligne', 'En ligne', 'ligne']];
    async function charger(silence) {
      const n = ++jetonListe;
      if (!silence) { S.charge = true; dessiner(); }
      try {
        const d = await rpc('vo_atelier_liste', { p: { file: S.file, site: S.site, q: S.q, page: S.page } });
        if (n !== jetonListe) return;
        S.data = d; S.erreur = null;
        if (S.file === 'annonce') lireLot(); else { clearTimeout(suiviLot); S.lot = null; }
      } catch (e) { if (n !== jetonListe) return; S.erreur = e.message; }
      S.charge = false; dessiner();
    }
    // Rédaction en masse : où en est la file. Tant qu'elle avance, on relit toutes les 15 s.
    async function lireLot() {
      clearTimeout(suiviLot);
      const site = S.site;
      try {
        const avant = S.lot && S.lot.en_file, l = await rpc('vo_atelier_annonces_etat', { p_site: site || null });
        if (S.file !== 'annonce' || S.site !== site || !anchor.isConnected) return;
        S.lot = l;
        if (avant && l && l.en_file < avant && !S.vin) return charger(true);
        dessiner();
        if (l && l.en_file) suiviLot = setTimeout(lireLot, 15000);
      } catch (e) { S.lot = null; }
    }
    function barreLot() {
      const l = S.lot; if (!l) return '';
      const off = S.lotOccupe ? ' disabled' : '', p = [];
      if (l.en_file) p.push('<div><b>' + plur(l.en_file, 'texte en cours de rédaction', 'textes en cours de rédaction') + '</b><small>Vous pouvez quitter la page, la rédaction continue.</small></div>');
      if (l.a_valider) p.push('<div><b>' + plur(l.a_valider, 'texte proposé, à valider', 'textes proposés, à valider') + '</b><small>Prix et kilométrage n’y figurent pas : ils partent toujours des données du jour.</small></div><button type="button" class="voa-b p" data-a="lot-valider"' + off + '>' + (S.lotSur ? 'Confirmer la validation' : 'Tout valider') + '</button>');
      if (l.sans_texte && !l.en_file) p.push('<div><b>' + plur(l.sans_texte, 'voiture sans texte', 'voitures sans texte') + '</b>' + (l.echecs ? '<small>' + plur(l.echecs, 'rédaction n’a pas abouti', 'rédactions n’ont pas abouti') + ', à relancer.</small>' : '') + '</div><button type="button" class="voa-b' + (l.a_valider ? '' : ' p') + '" data-a="lot-rediger"' + off + '>' + (S.lotOccupe ? 'Lancement…' : l.sans_texte > 1 ? 'Rédiger les ' + nb(l.sans_texte) + ' textes' : 'Rédiger le texte') + '</button>');
      return p.map(x => '<div class="voa-lo">' + x + '</div>').join('');
    }
    async function gesteLot(quoi) {
      if (quoi === 'lot-valider' && !S.lotSur) { S.lotSur = true; return dessiner(); }
      S.lotSur = false;
      S.lotOccupe = quoi; dessiner();
      try {
        const n = await rpc(quoi === 'lot-valider' ? 'vo_atelier_annonces_valider' : 'vo_atelier_annonces_lot', { p_site: S.site || null });
        dire(quoi === 'lot-valider' ? plur(n, 'annonce validée.', 'annonces validées.') : plur(n, 'texte demandé.', 'textes demandés.'));
      } catch (e) { dire(e.message, true); }
      S.lotOccupe = ''; charger(true);
    }
    function restes(l) {
      if (l.commande) return '<span class="voa-p v">Commande en cours</span>';
      const p = l.demo ? ['<span class="voa-p">Démo</span>'] : [], r = l.reste;
      if (r.preparation) { const n = l.etapes.filter(e => e.statut !== 'fait' && e.statut !== 'sans_objet').length; p.push('<span class="voa-p">' + ico('prep') + plur(n, 'étape', 'étapes') + '</span>'); }
      if (r.photos) p.push('<span class="voa-p">' + ico('photo') + (l.nb_photos ? plur(l.nb_photos, 'photo', 'photos') : 'Aucune photo') + '</span>');
      if (r.prix) p.push('<span class="voa-p j">' + ico('prix') + (l.prix_propose ? 'Prix à valider' : l.prix == null ? 'Sans prix' : 'Prix à revoir') + '</span>');
      if (r.annonce) p.push('<span class="voa-p' + (l.annonce ? ' j' : '') + '">' + ico('annonce') + (l.annonce ? (l.annonce.validee ? 'Texte à revoir' : 'Texte à valider') : 'Annonce') + '</span>');
      if (r.a_publier) p.push('<span class="voa-p v">' + ico('envoi') + 'Prêt à publier</span>');
      if (!p.length && l.en_ligne) p.push('<span class="voa-p v">' + ico('ligne') + 'En ligne</span>');
      return p.join('');
    }
    function ligne(l) {
      return '<button type="button" class="voa-l" data-vin="' + esc(l.vin) + '"><span class="voa-im">' + (l.photo ? '<img loading="lazy" alt="" src="' + esc(l.photo) + '">' : ico('photo')) + '</span>'
        + '<span style="min-width:0"><span class="voa-nm voa-el" style="display:block">' + esc(l.marque) + ' ' + esc(l.modele) + '</span><span class="voa-me voa-el" style="display:block">' + esc(l.version) + '</span>'
        + '<span class="voa-me voa-el" style="display:block">' + [l.millesime, l.km != null ? nb(l.km) + ' km' : '', l.immat, l.site].filter(Boolean).map(esc).join(' · ') + '<span class="voa-aj"> · ' + esc(l.age) + ' j</span></span></span>'
        + '<span class="voa-pu">' + restes(l) + '</span>'
        + '<span class="voa-ag' + (l.age >= 90 ? ' lo' : '') + '"><b>' + esc(l.age) + '</b>jours</span>'
        + '<span class="voa-px"><b>' + eur(l.prix) + '</b>' + (l.prix_propose ? '<em>proposé ' + eur(l.prix_propose) + '</em>' : l.prix_conseille ? '<em>conseil ' + eur(l.prix_conseille) + '</em>' : '') + '</span>'
        + (l.annonce && l.annonce.extrait ? '<span class="voa-ex"><b>' + esc(l.annonce.titre) + '</b>' + esc(l.annonce.extrait) + (l.annonce.extrait.length > 279 ? '…' : '') + '</span>' : '') + '</button>';
    }
    function dessiner() {
      const d = S.data;
      if (S.erreur) { anchor.innerHTML = '<div class="voa"><div class="voa-vi"><b>La page ne répond pas</b>' + (S.vu ? esc(S.erreur) : '') + '<div class="voa-ac" style="justify-content:center"><button type="button" class="voa-b" data-a="relire">Réessayer</button></div></div></div>'; return; }
      if (!d) { anchor.innerHTML = '<div class="voa"><div class="voa-vi">Chargement…</div></div>'; return; }
      if (!d.droits || !d.droits.acces) { anchor.innerHTML = ''; if (win.self === win.top) win.location.replace('/fr/accueil'); return; }
      S.vu = true;
      const c = d.compteurs, foc = doc.activeElement && doc.activeElement.id === 'voa-q' ? doc.activeElement.selectionStart : null;
      const pages = Math.max(1, Math.ceil(d.total / d.par_page));
      const titre = S.file === 'tous' ? 'Tous les VO à vendre' : S.file === 'hors_ligne' ? 'VO sans annonce en ligne' : S.file === 'demo' ? 'Démos, pas encore en annonce' : CHAINE.find(x => x[0] === S.file)[1];
      anchor.innerHTML = '<div class="voa"><div class="voa-h"><h1>Atelier VO</h1>'
        + '<label class="voa-in q">' + ico('loupe') + '<input id="voa-q" type="search" placeholder="Plaque, modèle, n° de police" aria-label="Rechercher un véhicule" value="' + esc(S.q) + '"></label>'
        + '<label class="voa-in"><select id="voa-site" aria-label="Site"><option value="">Tous les sites</option>' + d.sites.map(s => '<option value="' + esc(s.id) + '"' + (String(s.id) === String(S.site) ? ' selected' : '') + '>' + esc(s.nom) + ' (' + s.n + ')</option>').join('') + '</select></label></div>'
        + (c.hors_ligne && S.file !== 'hors_ligne' ? '<button type="button" class="voa-al" data-f="hors_ligne"><b>' + nb(c.hors_ligne) + '</b><span>VO à vendre ' + (c.hors_ligne > 1 ? 'n’ont' : 'n’a') + ' aucune annonce en ligne</span><u>Voir la liste</u></button>' : '')
        + '<nav class="voa-ch" aria-label="Étapes">' + CHAINE.map(x => '<button type="button" data-f="' + x[0] + '" class="' + (S.file === x[0] ? 'on ' : '') + (x[0] === 'en_ligne' ? 'fin' : '') + '" aria-pressed="' + (S.file === x[0]) + '"><b>' + nb(c[x[0]]) + '</b><span>' + ico(x[2]) + x[1] + '</span></button>').join('') + '</nav>'
        + '<div class="voa-su"><span>' + titre + ' : ' + nb(d.total) + (S.charge ? ' · mise à jour…' : '') + '</span>' + '<span>' + (c.demo && S.file !== 'demo' ? '<button type="button" class="voa-lk" data-f="demo">Voir les démos (' + nb(c.demo) + ')</button>' : '') + (S.file !== 'tous' ? '<button type="button" class="voa-lk" data-f="tous">Tout afficher</button>' : '') + '</span></div>'
        + (S.file === 'annonce' ? barreLot() : '')
        + (d.lignes.length ? '<div class="voa-li">' + d.lignes.map(ligne).join('') + '</div>' : '<div class="voa-vi"><b>Rien à faire ici</b>' + (S.q ? 'Aucun véhicule ne correspond à votre recherche.' : 'Aucun véhicule à cette étape.') + '</div>')
        + (pages > 1 ? '<div class="voa-pg"><button type="button" class="voa-b" data-p="-1"' + (d.page <= 1 ? ' disabled' : '') + '>Précédent</button>' + d.page + ' / ' + pages + '<button type="button" class="voa-b" data-p="1"' + (d.page >= pages ? ' disabled' : '') + '>Suivant</button></div>' : '') + '</div>';
      if (foc != null) { const i = doc.getElementById('voa-q'); i.focus(); try { i.setSelectionRange(foc, foc); } catch (e) {} }
    }
    let attente;
    anchor.onclick = e => {
      const b = e.target.closest('[data-f],[data-p],[data-vin],[data-a]'); if (!b || b.disabled) return;
      if (b.dataset.vin) return ouvrir(b.dataset.vin, b);
      if (/^lot-/.test(b.dataset.a || '')) return gesteLot(b.dataset.a);
      if (b.dataset.f) { S.file = S.file === b.dataset.f ? 'tous' : b.dataset.f; S.page = 1; }
      if (b.dataset.p) { S.page += Number(b.dataset.p); try { anchor.scrollIntoView({ block: 'start' }); } catch (x) {} }
      charger();
    };
    anchor.oninput = e => { if (e.target.id !== 'voa-q') return; S.q = e.target.value; S.page = 1; clearTimeout(attente); attente = setTimeout(() => charger(true), 300); };
    anchor.onchange = e => { if (e.target.id !== 'voa-site') return; S.site = e.target.value; S.page = 1; charger(); };

    // ------------------------------------------------------------- fiche
    let ov = null, retour = null;
    function fermer() {
      if (S.brouillon && S.brouillon.modifie && !S.brouillon.averti) { S.brouillon.averti = true; dire('Votre texte n’est pas enregistré. Fermez encore une fois pour l’abandonner.', true); return; }
      if (ov) ov.remove(); ov = null; S.vin = null; S.brouillon = null; doc.removeEventListener('keydown', clavier); doc.documentElement.style.overflow = '';
      if (retour) { const r = anchor.querySelector('[data-vin="' + retour + '"]'); if (r) r.focus(); }
    }
    const clavier = e => { if (e.key === 'Escape') fermer(); };
    async function ouvrir(vin) {
      retour = vin; Object.assign(S, { vin, fiche: null, photos: null, frais: null, ubi: null, brouillon: null, occupe: '' });
      ov = doc.createElement('div'); ov.className = 'voa-ov'; ov.onclick = clicFiche; ov.onchange = changeFiche; ov.oninput = saisieFiche;
      doc.body.appendChild(ov); doc.addEventListener('keydown', clavier); doc.documentElement.style.overflow = 'hidden';
      dessinerFiche(); await lireFiche(); lirePhotos();
      const x = ov && ov.querySelector('.voa-x'); if (x) x.focus();
    }
    async function lireFiche() {
      const vin = S.vin;
      try { const f = await rpc('vo_atelier_fiche', { p_vin: vin }); if (S.vin === vin) { S.fiche = f; dessinerFiche(); } }
      catch (e) { if (S.vin === vin) dire(e.message, true); }
    }
    async function lirePhotos() {
      const vin = S.vin;
      try { const r = await fonction('vo-photos-list', { vin, expiresIn: 3600 }); if (S.vin === vin) { S.photos = r.photos || []; dessinerFiche(); } }
      catch (e) { if (S.vin === vin) { S.photos = []; dessinerFiche(); dire('Les photos ne se chargent pas : ' + e.message, true); } }
    }
    // Un geste : on verrouille, on exécute, on relit la fiche puis la liste.
    async function geste(nom, faire, bravo) {
      if (S.occupe) return; S.occupe = nom; dessinerFiche();
      try { const r = await faire(); if (bravo) dire(typeof bravo === 'function' ? bravo(r) : bravo); S.occupe = ''; await lireFiche(); charger(true); return r; }
      catch (e) { dire(e.message, true); }
      finally { S.occupe = ''; dessinerFiche(); }
    }
    const POSTES = { controle_technique: 'Contrôle technique', mecanique: 'Mécanique', carrosserie: 'Carrosserie', esthetique: 'Nettoyage', pneus: 'Pneus', autre: 'Autre' };
    const DOCS = { carte_grise: 'Carte grise', controle_technique: 'Contrôle technique', entretien: 'Entretien', facture: 'Facture', expertise: 'Expertise', autre: 'Autre' };
    const etat = (ok, oui, non) => '<span class="voa-p ' + (ok ? 'v' : 'j') + '">' + (ok ? oui : non) + '</span>';

    function blocPrep(f) {
      const d = f.droits, reste = f.etapes.filter(e => e.statut !== 'fait' && e.statut !== 'sans_objet').length, off = !d.preparer || S.occupe ? ' disabled' : '';
      const tot = f.frais.reduce((a, x) => a + Number(x.reel != null ? x.reel : x.prevu || 0), 0);
      let h = '<section class="voa-s"><h2>' + ico('prep') + 'Préparation' + etat(!reste, 'Terminée', plur(reste, 'étape à faire', 'étapes à faire')) + '</h2>';
      h += f.etapes.map(e => '<div class="voa-et"><div>' + esc(e.libelle) + (e.statut === 'fait' && e.fin_le ? '<small>' + jour(e.fin_le) + (e.repris ? ', repris de Planet VO' : e.par ? ', ' + esc(e.par) : '') + '</small>' : '') + '</div><div class="voa-sg" role="group" aria-label="' + esc(e.libelle) + '">'
        + [['a_faire', 'À faire'], ['en_cours', 'En cours'], ['fait', 'Fait'], ['sans_objet', 'Inutile']].map(s => '<button type="button" data-et="' + e.code + '" data-s="' + s[0] + '" aria-pressed="' + (e.statut === s[0]) + '" class="' + (e.statut === s[0] ? 'on ' + s[0] : '') + '"' + off + '>' + s[1] + '</button>').join('') + '</div></div>').join('');
      h += '<h3>Frais de remise en état' + (tot ? '<span>' + eurFin(tot) + '</span>' : '') + '</h3>';
      h += f.frais.map(x => '<div class="voa-fr"><span>' + esc(x.libelle) + ' <small>' + esc(POSTES[x.poste]) + '</small></span><span>' + (x.reel != null ? eurFin(x.reel) : '<small>prévu</small> ' + eurFin(x.prevu)) + '</span>' + (d.preparer ? '<button type="button" class="voa-lk" data-fe="' + x.id + '">Modifier</button>' : '') + '</div>').join('');
      if (S.frais) h += '<div class="voa-fo"><label class="g">Nature du frais<input class="voa-ch2" id="voa-fl" maxlength="120" placeholder="Ex. 2 pneus avant" value="' + esc(S.frais.libelle) + '"></label><label class="g">Poste<select class="voa-ch2" id="voa-fp">' + Object.keys(POSTES).map(k => '<option value="' + k + '"' + (S.frais.poste === k ? ' selected' : '') + '>' + POSTES[k] + '</option>').join('') + '</select></label><label>Prévu (€)<input class="voa-ch2" id="voa-fv" inputmode="decimal" value="' + esc(S.frais.prevu) + '"></label><label>Réel (€)<input class="voa-ch2" id="voa-fr" inputmode="decimal" value="' + esc(S.frais.reel) + '"></label><div class="g voa-ac" style="margin:0"><button type="button" class="voa-b p" data-a="frais-ok"' + off + '>Enregistrer</button><button type="button" class="voa-b" data-a="frais-non">Annuler</button>' + (S.frais.id ? '<button type="button" class="voa-lk" data-a="frais-suppr">Supprimer</button>' : '') + '</div></div>';
      else if (d.preparer) h += '<button type="button" class="voa-lk" data-a="frais">+ Ajouter un frais</button>';
      h += '<h3>Documents</h3>' + f.documents.map(o => '<div class="voa-fr">' + ico('doc') + '<span>' + esc(DOCS[o.type]) + ' <small>' + esc(o.nom) + '</small></span><button type="button" class="voa-lk" data-do="' + esc(o.chemin) + '">Ouvrir</button></div>').join('');
      if (d.preparer) h += '<div class="voa-ac" style="margin-top:8px"><select class="voa-ch2" id="voa-dt" style="flex:1 1 170px;width:auto" aria-label="Type de document">' + Object.keys(DOCS).map(k => '<option value="' + k + '">' + DOCS[k] + '</option>').join('') + '</select><label class="voa-b" style="display:inline-flex">' + (S.occupe === 'doc' ? 'Envoi…' : 'Ajouter le document') + '<input type="file" id="voa-df" accept="application/pdf,image/*" hidden' + off + '></label></div>';
      return h + '</section>';
    }
    function blocPhotos(f) {
      const n = S.photos ? S.photos.length : f.vo.nb_photos, d = f.droits;
      return '<section class="voa-s"><h2>' + ico('photo') + 'Photos' + etat(n >= f.photos_min, nb(n) + ' photos', nb(n) + ' sur ' + f.photos_min) + '</h2>'
        + (d.preparer ? '<div class="voa-ac" style="margin:0"><label class="voa-b p" style="display:inline-flex;color:#fff!important">' + ico('photo') + (S.occupe === 'photo' ? esc(S.avance || 'Envoi…') : 'Prendre une photo') + '<input type="file" data-ph accept="image/*" capture="environment" hidden' + (S.occupe ? ' disabled' : '') + '></label><label class="voa-b" style="display:inline-flex">Choisir des photos<input type="file" data-ph accept="image/jpeg,image/png,image/webp" multiple hidden' + (S.occupe ? ' disabled' : '') + '></label></div>' : '')
        + (S.photos ? '<div class="voa-gr">' + S.photos.filter(p => p.signedUrl).map(p => '<figure class="' + (p.is_cover ? 'c' : '') + '"><img loading="lazy" alt="" src="' + esc(p.signedUrl) + '">' + (d.preparer ? '<button type="button" data-cv="' + esc(p.id) + '" title="' + (p.is_cover ? 'Photo principale' : 'Choisir comme photo principale') + '" aria-label="Choisir comme photo principale">' + ico('etoile') + '</button>' : '') + '</figure>').join('') + '</div>' : '<p class="voa-me">Chargement des photos…</p>') + '</section>';
    }
    function blocPrix(f) {
      const v = f.vo, d = f.droits, pp = f.prix.find(p => p.statut === 'propose'), aut = v.prix != null && v.prix_dms != null && Number(v.prix) !== Number(v.prix_dms);
      let h = '<section class="voa-s"><h2>' + ico('prix') + 'Prix' + (v.commande ? '' : pp ? etat(false, '', 'À valider') : v.prix == null ? etat(false, '', 'Aucun prix') : etat(v.prix_conseille == null, 'À jour', 'À revoir')) + '</h2>'
        + '<div class="voa-cp"><div>Prix actuel<b>' + eur(v.prix) + '</b></div><div>VO comparables<b>' + eur(v.prix_comparable) + '</b></div><div>En stock depuis<b>' + esc(v.age) + ' j</b></div></div>';
      if (aut) h += '<div class="voa-no b">Le DMS affiche encore ' + eur(v.prix_dms) + '. Pensez à y reporter ' + eur(v.prix) + '.</div>';
      if (pp) h += '<div class="voa-no"><b>' + esc(pp.par || 'Un vendeur') + ' propose ' + eur(pp.prix) + '</b>' + (pp.motif ? '<br>' + esc(pp.motif) : '') + (d.valider_prix ? '<div class="voa-ac"><button type="button" class="voa-b p" data-pd="1" data-id="' + pp.id + '">Valider</button><button type="button" class="voa-b" data-pd="0" data-id="' + pp.id + '">Refuser</button></div>' : '') + '</div>';
      else if (v.prix_motif) h += '<div class="voa-no">' + (v.prix_conseille ? '<b>Prix conseillé : ' + eur(v.prix_conseille) + '</b><br>' : '') + esc(v.prix_motif) + '</div>';
      if (d.proposer_prix && !v.commande) h += '<div class="voa-fo" style="margin:0"><label>Nouveau prix (€)<input class="voa-ch2" id="voa-px" inputmode="numeric" value="' + esc(v.prix_conseille || '') + '"></label><label>Raison (facultatif)<input class="voa-ch2" id="voa-pm" maxlength="200"></label><div class="g"><button type="button" class="voa-b p" data-a="prix"' + (S.occupe ? ' disabled' : '') + '>' + (d.valider_prix ? 'Fixer ce prix' : 'Proposer ce prix') + '</button></div></div>';
      const L = { valide: 'validé', propose: 'proposé', refuse: 'refusé', remplace: 'remplacé' };
      if (f.prix.length) h += '<ul class="voa-hi">' + f.prix.map(p => '<li><b>' + eur(p.prix) + '</b><span>' + L[p.statut] + (p.par ? ', ' + esc(p.par) : '') + '</span>' + jour(p.cree_le) + '</li>').join('') + '</ul>';
      return h + '</section>';
    }
    function blocAnnonce(f) {
      const d = f.droits, a = f.annonce || {}, b = S.brouillon || { titre: a.titre || '', texte: a.texte || '' }, ok = !!a.valide_le, u = S.ubi, g = (f.diffusion || [])[0], reel = ((u && u.mode) || (g && g.mode)) === 'production', off = S.occupe ? ' disabled' : '';
      let h = '<section class="voa-s"><h2>' + ico('annonce') + 'Annonce' + (S.brouillon && S.brouillon.modifie ? etat(false, '', 'Non enregistrée') : ok ? etat(true, 'Validée') : a.texte ? etat(false, '', 'Brouillon') : f.vo.en_ligne ? etat(true, 'Déjà en ligne') : etat(false, '', 'À rédiger')) + '</h2>';
      if (f.vo.en_ligne) h += '<div class="voa-no v">Ce VO est déjà en annonce sur votre site. <a href="' + esc(/^https?:/i.test(f.vo.lien) ? f.vo.lien : '#') + '" target="_blank" rel="noopener" style="color:inherit;font-weight:800">Voir l’annonce</a></div>';
      if (d.annonce) h += '<label>Titre<input class="voa-ch2" id="voa-at" maxlength="255" value="' + esc(b.titre) + '"></label><label style="margin-top:10px">Texte<textarea class="voa-ch2" id="voa-ax" maxlength="8000">' + esc(b.texte) + '</textarea></label>'
        + '<div class="voa-ac"><button type="button" class="voa-b" data-a="rediger"' + off + '>' + (S.occupe === 'ia' ? 'Rédaction…' : 'Proposer un texte') + '</button><button type="button" class="voa-b" data-a="garder"' + off + '>Garder en brouillon</button><button type="button" class="voa-b p" data-a="valider"' + off + '>Valider l’annonce</button></div>';
      else if (a.texte) h += '<p><b>' + esc(a.titre) + '</b></p><p class="voa-me" style="white-space:pre-line">' + esc(a.texte) + '</p>';
      if (d.diffuser) {
        h += '<h3>La Centrale et leboncoin, par Ubiflow' + (reel ? '' : '<span class="voa-p j">Environnement de test</span>') + '</h3>';
        if (g && g.etat === 'envoyee') h += '<div class="voa-no v">Envoyée à Ubiflow' + (g.mode === 'test' ? ' en test' : '') + ' le ' + jour(g.maj_le) + '.' + (g.mode === 'test' ? ' Rien n’est publié sur les portails.' : '') + '</div>';
        if (g && g.etat === 'refusee') h += '<div class="voa-no r"><b>Refusée par Ubiflow</b><br>' + ((g.retour && g.retour.erreurs) || []).map(esc).join('<br>') + '</div>';
        if (u) h += u.pret ? '<div class="voa-no v">L’annonce est complète.' + u.conseils.map(c => ' ' + esc(c)).join('') + '</div>' : '<div class="voa-no"><b>Il manque</b><br>' + u.manque.map(esc).join('<br>') + '</div>';
        h += '<div class="voa-ac" style="margin-top:0"><button type="button" class="voa-b" data-a="controler"' + off + '>Contrôler l’annonce</button>' + (u && u.pret ? '<button type="button" class="voa-b p" data-a="envoyer"' + off + '' + '>' + (reel ? 'Publier' : 'Envoyer en test') + '</button>' : '') + (g && g.etat === 'envoyee' ? '<button type="button" class="voa-lk" data-a="retirer"' + off + '>Retirer</button>' : '') + '</div>';
      }
      return h + '</section>';
    }
    function dessinerFiche() {
      if (!ov) return;
      const f = S.fiche, co = ov.querySelector('.voa-co'), y = co ? co.scrollTop : 0, v = f && f.vo, l = !v && S.data && S.data.lignes.find(x => x.vin === S.vin), t = v || l || {};
      garderSaisie();
      ov.innerHTML = '<div class="voa-f" role="dialog" aria-modal="true" aria-label="Fiche atelier"' + (co ? ' style="animation:none"' : '') + '><div class="voa-ft"><span class="voa-im">' + (t.photo ? '<img alt="" src="' + esc(t.photo) + '">' : ico('photo')) + '</span><div><div class="voa-nm voa-el">' + esc(t.marque) + ' ' + esc(t.modele) + '</div><div class="voa-me voa-el">' + esc(t.version) + '</div><div class="voa-me voa-el">' + [t.immat, t.police ? 'police ' + t.police : '', t.site, t.lieu].filter(Boolean).map(esc).join(' · ') + '</div></div><button type="button" class="voa-x" data-a="fermer" aria-label="Fermer">' + ico('croix') + '</button></div><div class="voa-co">'
        + (!f ? '<div class="voa-vi">Chargement…</div>' : f.introuvable ? '<div class="voa-vi"><b>Ce VO n’est plus dans l’atelier</b>Il a quitté le stock ou changé de canal de vente.</div>'
          : (v.commande ? '<div class="voa-no v" style="margin:0"><b>Commande en cours</b><br>Ce VO est vendu : seule la préparation compte encore.</div>' : '') + blocPrep(f) + blocPhotos(f) + blocPrix(f) + blocAnnonce(f)) + '</div></div>';
      const c2 = ov.querySelector('.voa-co'); if (c2) c2.scrollTop = y;
      rendreSaisie();
    }
    // Une relecture de la fiche ne doit jamais effacer ce que la personne est en train d'écrire.
    let saisie = null;
    const CHAMPS = ['voa-fl', 'voa-fp', 'voa-fv', 'voa-fr', 'voa-px', 'voa-pm', 'voa-dt'];
    function garderSaisie() {
      const act = doc.activeElement; saisie = { vin: S.vin, v: {}, foc: act && ov.contains(act) ? act.id : null, pos: null };
      try { saisie.pos = act && act.selectionStart; } catch (e) {}
      CHAMPS.forEach(i => { const el = doc.getElementById(i); if (el && el.dataset.touche) saisie.v[i] = el.value; });
    }
    function rendreSaisie() {
      if (!saisie || saisie.vin !== S.vin) return;
      Object.keys(saisie.v).forEach(i => { const el = doc.getElementById(i); if (el) { el.value = saisie.v[i]; el.dataset.touche = '1'; } });
      if (saisie.foc) { const el = doc.getElementById(saisie.foc); if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(saisie.pos, saisie.pos); } catch (e) {} } }
    }
    const val = i => { const e = doc.getElementById(i); return e ? e.value.trim() : ''; };
    const oublier = (...ids) => ids.forEach(i => { const e = doc.getElementById(i); if (e) delete e.dataset.touche; });
    const montant = s => { const t = String(s).replace(/[\s\u00a0\u202f€]/g, '').replace(',', '.'); if (t === '') return ''; if (!/^\d+(\.\d{1,2})?$/.test(t)) throw new Error('Montant non reconnu : ' + s); return t; };

    function saisieFiche(e) {
      if (CHAMPS.includes(e.target.id)) e.target.dataset.touche = '1';
      if (e.target.id === 'voa-at' || e.target.id === 'voa-ax') { S.brouillon = { titre: doc.getElementById('voa-at').value, texte: doc.getElementById('voa-ax').value, modifie: true }; S.ubi = null; }
    }
    async function changeFiche(e) {
      const t = e.target;
      if (t.id === 'voa-df' && t.files[0]) { const fi = t.files[0], type = val('voa-dt'); t.value = ''; return geste('doc', () => envoyerDocument(fi, type), 'Document ajouté.'); }
      if (t.hasAttribute('data-ph') && t.files.length) { const fs = Array.from(t.files); t.value = ''; await geste('photo', () => envoyerPhotos(fs), n => plur(n, 'photo ajoutée.', 'photos ajoutées.')); lirePhotos(); }
    }
    async function clicFiche(e) {
      if (e.target === ov) return fermer();
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      const vin = S.vin, D = b.dataset;
      if (D.et) return geste('etape', () => rpc('vo_atelier_etape', { p_vin: vin, p_code: D.et, p_statut: D.s }));
      if (D.fe) { const x = S.fiche.frais.find(z => String(z.id) === D.fe); S.frais = { id: x.id, libelle: x.libelle, poste: x.poste, prevu: x.prevu ?? '', reel: x.reel ?? '' }; return dessinerFiche(); }
      if (D.do) { const w = win.open('', '_blank'); const r = await sb.storage.from('vo-documents').createSignedUrl(D.do, 300); if (r.error || !w) { if (w) w.close(); return dire('Le document ne s’ouvre pas.', true); } w.opener = null; w.location = r.data.signedUrl; return; }
      if (D.cv) { await geste('photo', () => fonction('vo-photos-iscover', { photo_id: D.cv }), 'Photo principale choisie.'); return lirePhotos(); }
      if (D.pd) return geste('prix', () => rpc('vo_atelier_prix_decider', { p_vin: vin, p_id: Number(D.id), p_accord: D.pd === '1' }), D.pd === '1' ? 'Prix validé.' : 'Proposition refusée.');
      const B = () => ({ titre: val('voa-at'), texte: val('voa-ax') });
      switch (D.a) {
        case 'fermer': return fermer();
        case 'frais': S.frais = { libelle: '', poste: 'mecanique', prevu: '', reel: '' }; dessinerFiche(); doc.getElementById('voa-fl').focus(); return;
        case 'frais-non': oublier('voa-fl', 'voa-fp', 'voa-fv', 'voa-fr'); S.frais = null; return dessinerFiche();
        case 'frais-ok': return geste('frais', async () => {
          const p = { id: S.frais.id ? String(S.frais.id) : '', libelle: val('voa-fl'), poste: val('voa-fp'), prevu: montant(val('voa-fv')), reel: montant(val('voa-fr')) };
          await rpc('vo_atelier_frais_poser', { p_vin: vin, p }); oublier('voa-fl', 'voa-fp', 'voa-fv', 'voa-fr'); S.frais = null; }, 'Frais enregistré.');
        case 'frais-suppr': return geste('frais', async () => { await rpc('vo_atelier_frais_retirer', { p_vin: vin, p_id: S.frais.id }); oublier('voa-fl', 'voa-fp', 'voa-fv', 'voa-fr'); S.frais = null; }, 'Frais supprimé.');
        case 'prix': return geste('prix', async () => { const p = montant(val('voa-px')); if (!p) throw new Error('Indiquez un prix.'); const r = await rpc('vo_atelier_prix_fixer', { p_vin: vin, p_prix: Number(p), p_motif: val('voa-pm') || null }); oublier('voa-px', 'voa-pm'); S.ubi = null; return r; }, r => r === 'valide' ? 'Prix fixé.' : 'Prix proposé à votre responsable.');
        case 'rediger': return geste('ia', async () => { const r = await fonction('vo-annonce-texte', { vin }); if (S.vin === vin) S.brouillon = { titre: r.titre, texte: r.texte, modifie: true }; }, 'Texte proposé. Relisez-le avant de valider.');
        case 'garder': case 'valider': return geste('annonce', async () => { const t = B(); await rpc('vo_atelier_annonce', { p_vin: vin, p_titre: t.titre, p_texte: t.texte, p_valider: D.a === 'valider' }); S.brouillon = null; S.ubi = null; }, D.a === 'valider' ? 'Annonce validée.' : 'Brouillon enregistré.');
        case 'controler': return geste('ubi', async () => { S.ubi = await rpc('vo_atelier_ubiflow', { p_vin: vin }); });
        case 'envoyer': return geste('ubi', async () => { const r = await fonction('vo-ubiflow', { vin, action: 'envoyer' }); S.ubi = null; return r; }, r => r.etat === 'envoyee' ? 'Annonce envoyée à Ubiflow' + (r.mode === 'test' ? ', en test.' : '.') : 'Ubiflow a refusé l’annonce.');
        case 'retirer': return geste('ubi', () => fonction('vo-ubiflow', { vin, action: 'retirer' }), 'Annonce retirée d’Ubiflow.');
      }
    }

    // ------------------------------------------------------------- envois
    // Les photos de téléphone pèsent jusqu'à 10 Mo : on les ramène à 2 000 px avant l'envoi.
    async function reduire(fi) {
      try {
        const im = await win.createImageBitmap(fi, { imageOrientation: 'from-image' }), k = Math.min(1, 2000 / Math.max(im.width, im.height));
        const c = doc.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        const bl = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.86)); if (!bl) throw 0;
        return new win.File([bl], (fi.name || 'photo').replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
      } catch (e) {
        if (['image/jpeg', 'image/png', 'image/webp'].includes(fi.type)) return fi;
        throw new Error('Ce format de photo n’est pas reconnu.');
      }
    }
    async function envoyerPhotos(fs) {
      const vin = S.vin; let ok = 0, err = null;
      for (let i = 0; i < fs.length; i++) {
        S.avance = 'Envoi ' + (i + 1) + ' sur ' + fs.length; dessinerFiche();
        try {
          const fi = await reduire(fs[i]);
          const a = await fonction('vo-photos-init-upload', { vin, fileName: fi.name, contentType: fi.type, size: fi.size });
          const p = await win.fetch(a.signedUrl, { method: 'PUT', headers: { 'Content-Type': fi.type, 'x-upsert': 'false' }, body: fi }); if (!p.ok) throw new Error('envoi interrompu');
          await fonction('vo-photos-confirm-upload', { vin, path: a.path, fileName: fi.name, mimeType: fi.type, fileSize: fi.size }); ok++;
        } catch (e) { err = e; }
      }
      S.avance = '';
      if (!ok) throw new Error('Aucune photo envoyée : ' + (err && err.message));
      if (err) dire((fs.length - ok) + ' photo(s) non envoyée(s) : ' + err.message, true);
      return ok;
    }
    async function envoyerDocument(fi, type) {
      const vin = S.vin, img = /^image\//.test(fi.type), g = img ? await reduire(fi) : fi;
      if (!img && g.type !== 'application/pdf') throw new Error('Choisissez un PDF ou une photo.');
      if (g.size > 15 * 1024 * 1024) throw new Error('Document trop lourd (15 Mo au plus).');
      const ch = vin + '/' + win.crypto.randomUUID() + (img ? '.jpg' : '.pdf');
      const r = await sb.storage.from('vo-documents').upload(ch, g, { contentType: g.type, upsert: false }); if (r.error) throw new Error('Envoi impossible : ' + r.error.message);
      await rpc('vo_atelier_document_ajouter', { p_vin: vin, p_type: type || 'autre', p_nom: fi.name, p_chemin: ch, p_mime: g.type, p_taille: g.size });
    }

    if (doc.querySelector('.voa-ov')) doc.querySelector('.voa-ov').remove();   // retour sur la page sans rechargement
    doc.documentElement.style.overflow = '';
    await charger();
    if (ctx.props && ctx.props.vin) ouvrir(String(ctx.props.vin));   // venu d'un autre écran de One Stock
  }
});
