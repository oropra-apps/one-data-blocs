// CONTACTS — module One Data (OD.define) v1 (Lot B)
// v20 (31/12/2026) : les leads clôturés suivent le site choisi en haut à droite.
//   Ils montraient ceux de toutes les concessions (leads d'Arcueil et de Sceaux
//   affichés sur Lexus Meaux). L'onglet se recharge aussi au changement de site.
// v19 (11/12/2026) : bouton lecture des appels visible sur la ligne, sans déplier
//   le détail (retour Lexus) ; mêmes règles d'accès (v_voip_calls_masked).
// v17 (07/12/2026) : le même fil dans la modale des échanges d'un cycle (Historique).
// v16 (07/12/2026) : nouveau rendu du fil (par jour, une ligne par échange,
//   couleurs par média, « + » pour le détail, filtres et recherche). Voir ctLigne.
// v15 (13/11/2026) : société et interlocuteur partagent leurs échanges. Sur la
//   fiche d'une société, l'onglet montre aussi les échanges en cours de ses
//   interlocuteurs actifs ; sur la fiche d'un particulier, ceux des sociétés
//   dont il est l'interlocuteur (RPC contacts_clients_lies). Chaque échange
//   venu de l'autre fiche porte la mention « Fiche de … » (cas d'une
//   commande sur la société, avec lead, appels et mails sur l'interlocutrice).
// v14 (13/11/2026) : les pièces jointes des e-mails s'affichent toujours. Elles
//   n'apparaissaient que si la liste arrivait déjà décodée : selon le module
//   chargé en premier sur la fiche (historique, rdv…), elle restait en texte et
//   la puce disparaissait (Kbis et justificatif d'une cliente, 10/11).
// v13 (06/11/2026) : appels d'un collègue — la carte affiche la durée et un
//   résumé succinct (objet + suite) ; transcription et enregistrement restent
//   réservés au vendeur et à sa hiérarchie (vue v_voip_calls_masked).
// v12 (06/11/2026) : retours vendeurs.
//   · Pavé RPV d'un RDV : enrichi du rendez-vous saisi (type, date et heure,
//     vendeur, invités, site, commentaire, annulation) — RPC contacts_rdv_des_rpv.
//   · Leads clôturés : en bas de l'onglet, les leads du client qui ne sont
//     plus dans le cycle en cours (client_leads_clotures), même rendu que les
//     leads du cycle, avec leur statut final.
// v10 (27/10/2026) : mail — le lien « voir plus » manquait quand le corps était à peine plus
//   long que l'extrait (affichage coupé à 60 caractères sans moyen de lire la suite).
// ============================================================================
//  FICHE CLIENT — Onglet CONTACTS (v2, aligné sur le rendu natif)
//  root: #oropra-contacts-root
//  Timeline v_contacts_client du cycle en cours (CYCLE_COM ~ "Ouvert").
//  Filtre appels : sortant conservé si abouti ; entrant toujours conservé.
//  Médias : WHATSAPP · VOIP · EMAIL · SMS · RAPPORT_VENDEUR · LEAD_EXTERNE.
// ============================================================================
OD.define('contacts', {
  mount(__anchor, ctx) {
    __anchor.id = 'oropra-contacts-root';
  if (!window.wwLib) return;
  var VAR_CLIENT = '55490583-c88b-4748-916e-4d203db07742';
  var VAR_SITE   = '39fecccf-9296-43b7-b5b6-eadaa928290d';
  var doc = wwLib.getFrontDocument();
  var sb = ctx.supabase;
  function getRoot() { return __anchor; }

  // self-boot/observer retiré (loader)

  var state = window.__contactsState || (window.__contactsState = { rows: null, loading: true, err: null, idvu: null });
  function readVar(id) { try { return wwLib.wwVariable.getValue(id); } catch (e) { return null; } }
  function currentIdvu() { var c = readVar(VAR_CLIENT); return c && c.IDVu != null ? Number(c.IDVu) : null; }

  function siteCle() { var s = readVar(VAR_SITE); return s == null ? '' : String(s); }

  // ---- helpers (portés du template) ----
  var esc = function (s) { return (s || '').toString().replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); };
  var formatDate = function (d) { if (!d) return ''; var dt = new Date(d); if (isNaN(dt)) return esc(d); var p=function(n){return String(n).padStart(2,'0');}; return p(dt.getDate())+'/'+p(dt.getMonth()+1)+'/'+dt.getFullYear()+'<br>'+p(dt.getHours())+':'+p(dt.getMinutes()); };
  var formatRdv = function (d) { if (!d) return ''; var dt = new Date(d); var p=function(n){return String(n).padStart(2,'0');}; return 'RDV '+p(dt.getDate())+'/'+p(dt.getMonth()+1)+'/'+dt.getFullYear(); };
  var truncate = function (str, n) { return str && str.length > n ? str.substring(0, n) + '\u2026' : (str || ''); };

  // ── Le détail d'un lead ────────────────────────────────────────────
  // Relevé le 21/09 : la carte d'un lead ne montrait qu'une ligne
  // (« [Occasion · essai] Bonjour ») alors que la demande portait le
  // véhicule exact, en stock, avec photo, km, prix, et les consentements.
  // `lead_detail` assemble tout cela ; on le lit une fois par lead.
  if (!window.__ldCache) window.__ldCache = {};
  var LD_STATUT = {
    recu:     { l: 'Reçu',        c: '#92400e', b: '#fef3c7', r: '#fcd34d' },
    resolu:   { l: 'À attribuer', c: '#92400e', b: '#fef3c7', r: '#fcd34d' },
    attribue: { l: 'À traiter',   c: '#92400e', b: '#fef3c7', r: '#fcd34d' },
    contacte: { l: 'Contacté',    c: '#065f46', b: '#d1fae5', r: '#6ee7b7' },
    converti: { l: 'Converti',    c: '#065f46', b: '#d1fae5', r: '#6ee7b7' },
    perdu:    { l: 'Sans suite',  c: '#4b5563', b: '#f3f4f6', r: '#d1d5db' },
    rejete:   { l: 'Rejeté',      c: '#4b5563', b: '#f3f4f6', r: '#d1d5db' }
  };
  var LD_TYPE = { essai: 'Demande d\'essai', offre: 'Demande d\'offre', info: 'Demande d\'information',
                  reprise: 'Demande de reprise', rappel: 'Demande de rappel', rdv: 'Demande de rendez-vous' };
  function ldEur(n) { var v = Number(n); return v ? v.toLocaleString('fr-FR') + ' \u20ac' : ''; }
  function ldKm(n) { var v = Number(n); return v ? v.toLocaleString('fr-FR') + ' km' : ''; }
  function ldPuce(txt, c, b, r) {
    return '<span style="background:' + b + ';color:' + c + ';border:1px solid ' + r + ';border-radius:999px;'
      + 'padding:2px 10px;font-size:12px;font-weight:500;white-space:nowrap;">' + txt + '</span>';
  }
  function ldDetailHtml(d) {
    var h = '', dm = d.demande || {};
    var type = LD_TYPE[String(dm.type || '').toLowerCase()] || dm.intitule || dm.type || '';
    var ligne = [type, dm.univers].filter(Boolean).join(' \u00b7 ');
    if (ligne) h += '<div style="font-size:13px;font-weight:600;color:#5b21b6;margin-bottom:6px;">' + esc(ligne) + '</div>';
    (d.vehicules || []).forEach(function (v) {
      var titre = [v.marque, v.modele, v.version].filter(Boolean).join(' ') || v.libelle || 'V\u00e9hicule';
      var an = v.mise_en_circulation ? String(v.mise_en_circulation).slice(0, 4) : '';
      var infos = [v.immatriculation, ldKm(v.km), an, v.energie].filter(Boolean).join(' \u00b7 ');
      var prix = ldEur(v.prix || v.prix_annonce);
      var stock = v.en_stock
        ? ldPuce('\u25cf ' + (String(v.statut || '').toUpperCase() === 'DISPONIBLE' ? 'Disponible' : esc(v.statut || 'En stock'))
                 + (v.site ? ' \u00b7 ' + esc(v.site) : ''), '#065f46', '#d1fae5', '#6ee7b7')
        : (v.vin || v.immatriculation ? ldPuce('Plus en stock', '#92400e', '#fef3c7', '#fcd34d') : '');
      h += '<div style="display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #ddd6fe;'
        + 'border-radius:10px;padding:8px;margin:4px 0 8px;">'
        + (v.photo ? '<img src="' + esc(v.photo) + '" alt="" loading="lazy" style="width:96px;height:68px;object-fit:cover;'
                     + 'border-radius:7px;flex-shrink:0;background:#f5f3ff;" onerror="this.style.display=\'none\'">' : '')
        + '<div style="flex:1;min-width:0;">'
        + '<div style="font-size:13.5px;font-weight:700;color:#1f2937;">' + esc(titre) + '</div>'
        + (infos ? '<div style="font-size:12px;color:#6b7280;margin-top:2px;">' + esc(infos) + '</div>' : '')
        + '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:5px;">' + stock + '</div>'
        + '</div>'
        + (prix ? '<div style="font-size:15px;font-weight:800;color:#5b21b6;white-space:nowrap;">' + prix + '</div>' : '')
        + '</div>';
    });
    if (d.reprise && d.reprise.souhaitee) {
      var rp = [d.reprise.marque, d.reprise.modele, d.reprise.annee, ldKm(d.reprise.km)].filter(Boolean).join(' \u00b7 ');
      h += '<div style="font-size:12.5px;color:#4b5563;margin-bottom:6px;"><b>Reprise souhait\u00e9e</b>' + (rp ? ' : ' + esc(rp) : '') + '</div>';
    }
    if (dm.message) h += '<div style="font-size:13px;color:#374151;line-height:1.5;white-space:pre-wrap;word-break:break-word;'
      + 'border-left:3px solid #c4b5fd;padding:2px 0 2px 10px;margin:4px 0;">' + esc(dm.message) + '</div>';
    var extra = [];
    if (dm.criteres) extra.push('Crit\u00e8re : ' + esc(dm.criteres));
    if (dm.campagne) extra.push('Campagne : ' + esc(dm.campagne));
    if (dm.rappel_le) extra.push('Rappel pr\u00e9vu le ' + formatDate(dm.rappel_le).replace('<br>', ' \u00e0 '));
    if (d.consentements) {
      var cs = d.consentements;
      extra.push('Consentement marketing : ' + (cs.marketing === true ? 'oui' : 'non'));
    }
    if (extra.length) h += '<div style="font-size:11.5px;color:#9ca3af;margin-top:4px;">' + extra.join(' \u00b7 ') + '</div>';
    if (d.qualification) h += '<div style="font-size:12.5px;color:#4b5563;margin-top:6px;"><b>Qualification</b> : ' + esc(d.qualification) + '</div>';
    return h;
  }

  // Lit le détail des leads affichés qui ne l'ont pas encore, puis
  // redessine. Une seule vague d'appels : pas de boucle de rendu.
  window.__oropraLeadHydrate = async function (client, rows, rerender) {
    if (!client || !rows) return;
    var ids = rows.filter(function (r) { return r && r.media === 'LEAD_EXTERNE' && r.id_ligne && !window.__ldCache[r.id_ligne]; })
                  .map(function (r) { return r.id_ligne; });
    if (!ids.length) return;
    await Promise.all(ids.map(function (id) {
      return client.rpc('lead_detail', { p_id_lead: Number(id) }).then(function (res) {
        // Même un échec est mis en cache : on ne redemande pas à chaque rendu.
        window.__ldCache[id] = (res && !res.error && res.data) ? res.data : { ok: false };
      }).catch(function () { window.__ldCache[id] = { ok: false }; });
    }));
    if (typeof rerender === 'function') rerender();
  };
  var parseAttachments = function (raw) { try { if (Array.isArray(raw)) return raw; if (typeof raw === 'string' && raw) return JSON.parse(raw); } catch (e) {} return []; };
  // ---- Signature groupee des URL de stockage prive (A2) --------------------
  // Les buckets call-recordings et wa-attachments sont PRIVES : une URL
  // publique ne fonctionne plus. On signe APRES la requete et AVANT le rendu,
  // en un seul appel par bucket (createSignedUrls, au pluriel).
  // Pourquoi pas au clic : __ctPlay / __rcVoipPlay font a.src = ... puis
  // a.play() de facon synchrone. Un await avant play() casse la regle du geste
  // utilisateur et Safari refuse la lecture.
  if (!window.__odSignRows) window.__odSignRows = async function (sb, rows) {
    try {
      if (!Array.isArray(rows) || !rows.length) return rows;
      var RX = /\/storage\/v1\/object\/public\/([^/]+)\/(.+)$/;
      var byBucket = {}, refs = [];
      function collect(url, set) {
        if (!url || typeof url !== 'string') return;
        var m = url.match(RX); if (!m) return;
        var bucket = m[1], path = decodeURIComponent(m[2].split('?')[0]);
        (byBucket[bucket] = byBucket[bucket] || []).push(path);
        refs.push({ bucket: bucket, path: path, set: set });
      }
      rows.forEach(function (r) {
        if (!r) return;
        collect(r.voip_recording_url, function (v) { r.voip_recording_url = v; });
        var atts = r.attachments;
        if (typeof atts === 'string' && atts) { try { atts = JSON.parse(atts); } catch (e) { atts = null; } }
        if (Array.isArray(atts)) {
          atts.forEach(function (a) { collect(a && a.public_url, function (v) { a.public_url = v; }); });
          r.attachments = atts;
        }
      });
      if (!refs.length) return rows;
      var signed = {}, buckets = Object.keys(byBucket);
      for (var i = 0; i < buckets.length; i++) {
        var b = buckets[i];
        var uniq = byBucket[b].filter(function (p, k, arr) { return arr.indexOf(p) === k; });
        var res = await sb.storage.from(b).createSignedUrls(uniq, 3600);
        if (res.error) { console.warn('[sign] ' + b + ' : ' + res.error.message); continue; }
        (res.data || []).forEach(function (d) { if (d && d.path && d.signedUrl) signed[b + '|' + d.path] = d.signedUrl; });
      }
      refs.forEach(function (r) { var s = signed[r.bucket + '|' + r.path]; if (s) r.set(s); });
    } catch (e) { console.warn('[sign] echec : ' + (e && e.message)); }
    return rows;
  };

  var formatSize = function (b) { if (!b) return ''; if (b < 1024) return b + ' o'; if (b < 1048576) return Math.round(b/1024) + ' Ko'; return (b/1048576).toFixed(1) + ' Mo'; };

  // ---- pastille de format de document (identique a whatsapp.js v4) --------
  // Une feuille a coin replie, coloree par famille de format, l'extension
  // inscrite dessus. Volontairement GENERIQUE : les icones d'Acrobat, Word,
  // Excel et PowerPoint sont des marques deposees et One Data est vendu a des
  // tiers, donc on ne les embarque pas. Le trombone precedent ne disait que
  // « piece jointe » ; ici on lit le format d'un coup d'oeil.
  // Les couleurs sont celles de la charte One Data, pas celles des editeurs.
  var DOC_COULEURS = {
    pdf: '#e24b4a',
    xls: '#3a8d7b', xlsx: '#3a8d7b', xlsm: '#3a8d7b', csv: '#3a8d7b', ods: '#3a8d7b',
    doc: '#2a5ea9', docx: '#2a5ea9', odt: '#2a5ea9', rtf: '#2a5ea9',
    ppt: '#d2941f', pptx: '#d2941f', odp: '#d2941f',
    zip: '#5a72a0', rar: '#5a72a0', '7z': '#5a72a0',
    txt: '#7a98c5', xml: '#7a98c5', json: '#7a98c5'
  };
  // L'extension du nom de fichier d'abord ; le type MIME seulement en secours,
  // car WhatsApp renvoie parfois un nom sans extension.
  function docExt(a) {
    var n = String((a && a.filename) || '');
    var m = n.match(/\.([a-z0-9]{1,5})$/i);
    if (m) return m[1].toLowerCase();
    var mt = String((a && a.mime_type) || '').toLowerCase();
    if (mt.indexOf('pdf') >= 0) return 'pdf';
    if (mt.indexOf('spreadsheet') >= 0 || mt.indexOf('excel') >= 0) return 'xlsx';
    if (mt.indexOf('wordprocessing') >= 0 || mt.indexOf('msword') >= 0) return 'docx';
    if (mt.indexOf('presentation') >= 0 || mt.indexOf('powerpoint') >= 0) return 'pptx';
    return '';
  }
  // largeur : 28 dans le fil WhatsApp, 20 sur les puces de pieces jointes
  // d'email, qui sont plus compactes.
  function docBadge(ext, largeur) {
    var w = largeur || 28, h = Math.round(w * 1.25);
    var c = DOC_COULEURS[ext] || '#7a98c5';
    var t = ext ? ext.toUpperCase().slice(0, 4) : '';
    var taille = t.length >= 4 ? 8 : (t.length === 3 ? 9.5 : 11);
    return '<svg viewBox="0 0 32 40" width="' + w + '" height="' + h + '" aria-hidden="true" style="flex:0 0 auto;display:block;">' +
      '<path d="M4 3a2 2 0 0 1 2-2h12l10 10v26a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="' + c + '"/>' +
      '<path d="M18 1l10 10h-8a2 2 0 0 1-2-2z" fill="#ffffff" fill-opacity=".42"/>' +
      (t ? '<text x="16" y="29" text-anchor="middle" fill="#ffffff" font-size="' + taille +
           '" font-weight="700" font-family="-apple-system,Segoe UI,Helvetica,Arial,sans-serif" letter-spacing=".3">' +
           esc(t) + '</text>' : '') +
      '</svg>';
  }

  // ---- globals (une fois) : lecteur audio unifié + toggle + download PJ ----
  if (!window.__voipAudio) window.__voipAudio = new Audio();
  if (!window.__ctPlay) window.__ctPlay = function (btnId, accent) {
    var d = document, a = window.__voipAudio;
    var pauseIcon = '<svg width="12" height="12" viewBox="0 0 12 12" fill="'+accent+'"><rect x="0" y="0" width="4" height="12" rx="1"/><rect x="8" y="0" width="4" height="12" rx="1"/></svg>';
    var playIcon  = '<svg width="10" height="12" viewBox="0 0 10 12" fill="'+accent+'"><path d="M0 0l10 6-10 6z"/></svg>';
    var b = d.getElementById('btn_' + btnId);
    if (a.dataset.currentId && a.dataset.currentId !== btnId) {
      var pb = d.getElementById('btn_' + a.dataset.currentId), pp = d.getElementById('prg_' + a.dataset.currentId);
      if (pb) pb.innerHTML = pb.dataset.play || playIcon; if (pp) pp.style.width = '0%'; a.pause(); a.src = '';
    }
    a.dataset.currentId = btnId;
    if (b) b.dataset.play = playIcon;
    if (!a.src || a.dataset.loadedId !== btnId) {
      var dataEl = d.getElementById('data_' + btnId); if (!dataEl) return;
      a.src = dataEl.dataset.src; a.dataset.loadedId = btnId;
      var dur = parseFloat(dataEl.dataset.dur) || 0;
      a.ontimeupdate = function () { var D=a.duration||dur, c=a.currentTime; var prg=d.getElementById('prg_'+btnId),cur=d.getElementById('cur_'+btnId),rem=d.getElementById('rem_'+btnId); if(prg)prg.style.width=(D>0?c/D*100:0)+'%'; if(cur)cur.textContent=Math.floor(c/60)+':'+String(Math.floor(c%60)).padStart(2,'0'); if(rem)rem.textContent=Math.floor((D-c)/60)+':'+String(Math.floor((D-c)%60)).padStart(2,'0'); };
      a.onended = function () { if (b) b.innerHTML = playIcon; var prg=d.getElementById('prg_'+btnId); if(prg)prg.style.width='0%'; };
      a.play().then(function(){ if(b) b.innerHTML = pauseIcon; }).catch(function(e){ console.warn('audio:', e); });
      return;
    }
    if (a.paused) { a.play().then(function(){ if(b) b.innerHTML = pauseIcon; }).catch(function(e){ console.warn(e); }); }
    else { a.pause(); if (b) b.innerHTML = playIcon; }
  };
  if (!window.__ctSeek) window.__ctSeek = function (e, bar) { var a = window.__voipAudio; if (!a || !a.duration) return; var r = bar.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * a.duration; };
  if (!window.__toggle) window.__toggle = function (id) { var d=document, sum=d.getElementById('sum_'+id), ful=d.getElementById('ful_'+id), btn=d.getElementById('tgl_'+id); if(!ful)return; var open=ful.style.display!=='none'; ful.style.display=open?'none':'block'; if(sum)sum.style.display=open?'inline':'none'; if(btn)btn.innerHTML=open?'\u25b8 voir plus':'\u25b8 voir moins'; };
  if (!window.__emDownload) window.__emDownload = async function (attId, filename) { try { var supabase = window.wwLib && window.wwLib.wwPlugins && window.wwLib.wwPlugins['supabase'] && window.wwLib.wwPlugins['supabase'].instance; if(!supabase){alert('Supabase indisponible');return;} var card=document.getElementById('att_'+attId); var sp=card&&card.getAttribute('data-storage-path'); if(!sp){alert('Chemin introuvable');return;} var res=await supabase.storage.from('email-attachments').createSignedUrl(sp,60); if(res.error)throw res.error; var a=document.createElement('a'); a.href=res.data.signedUrl; a.download=filename; a.target='_blank'; document.body.appendChild(a); a.click(); a.remove(); } catch(err){ console.error(err); alert('Echec: '+(err&&err.message||err)); } };

  // lecteur audio (pill) réutilisable
  function audioPill(url, duration, accent, uid) {
    var pid = 'a_' + uid;
    return '<div style="display:inline-flex;align-items:center;gap:8px;background:'+accent+'1f;border-radius:999px;padding:5px 14px;max-width:100%;box-sizing:border-box;">' +
      '<button id="btn_'+pid+'" onclick="window.__ctPlay(\''+pid+'\',\''+accent+'\')" style="background:none;border:none;cursor:pointer;padding:0;width:16px;height:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="10" height="12" viewBox="0 0 10 12" fill="'+accent+'"><path d="M0 0l10 6-10 6z"/></svg></button>' +
      '<span id="cur_'+pid+'" style="font-size:12px;color:'+accent+';min-width:28px;font-variant-numeric:tabular-nums;">0:00</span>' +
      '<div style="flex:1 1 60px;min-width:40px;max-width:130px;height:3px;background:'+accent+'4d;border-radius:2px;cursor:pointer;position:relative;" onclick="window.__ctSeek(event,this)"><div id="prg_'+pid+'" style="height:100%;width:0%;background:'+accent+';border-radius:2px;pointer-events:none;transition:width .1s linear;"></div></div>' +
      '<span id="rem_'+pid+'" style="font-size:12px;color:'+accent+';min-width:28px;text-align:right;font-variant-numeric:tabular-nums;">'+Math.floor(duration/60)+':'+String(duration%60).padStart(2,'0')+'</span>' +
      '<div id="data_'+pid+'" data-src="'+esc(url)+'" data-dur="'+duration+'" style="display:none;"></div></div>';
  }

  // ---- icônes média + flèches + toggle ----
  var mediaAccent = { WHATSAPP:'#4CAF7D', RAPPORT_VENDEUR:'#E05252', VOIP:'#60AEDF', EMAIL:'#9E9E9E', SMS:'#F5A623', LEAD_EXTERNE:'#7C3AED' };
  var mediaBg     = { WHATSAPP:'#F0FDF4', RAPPORT_VENDEUR:'#FFF5F5', VOIP:'#F0F9FF', EMAIL:'#F8F8F8', SMS:'#FFFBEB', LEAD_EXTERNE:'#F5F3FF' };
  function mediaIconSvg(media, accent) {
    var I = {
      WHATSAPP:'<svg width="14" height="14" viewBox="0 0 24 24" fill="'+accent+'"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.556 4.111 1.514 5.842L.057 23.428a.75.75 0 0 0 .921.921l5.629-1.456A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.722 9.722 0 0 1-4.953-1.355l-.355-.211-3.685.954.974-3.564-.23-.368A9.722 9.722 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>',
      VOIP:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+accent+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l1.03-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
      EMAIL:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+accent+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
      SMS:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+accent+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      RAPPORT_VENDEUR:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+accent+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      LEAD_EXTERNE:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="'+accent+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>'
    };
    return I[media] || '';
  }
  function toggleBtn(tid, label) {
    label = label || 'voir plus';
    return '<button id="tgl_'+tid+'" onclick="window.__toggle(\''+tid+'\')" style="background:none;border:none;cursor:pointer;padding:0 2px;font-size:12px;color:#9ca3af;display:inline;vertical-align:middle;margin-left:3px;line-height:1;font-family:sans-serif;">\u25b8 '+label+'</button>';
  }

  // ---- rendu d'un item (porté du template natif) ----
  // v12 : le rendez-vous derrière un pavé RPV
  if (!window.__rpvRdv) window.__rpvRdv = {};
  var JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  function hm(d) { var p = function (n) { return String(n).padStart(2, '0'); }; return p(d.getHours()) + ':' + p(d.getMinutes()); }
  function rdvQuand(r) {
    var d = r.debut ? new Date(r.debut) : null; if (!d || isNaN(d)) return '';
    var p = function (n) { return String(n).padStart(2, '0'); };
    var f = r.fin ? new Date(r.fin) : null;
    return JOURS[d.getDay()] + ' ' + p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' · ' + hm(d) + (f && !isNaN(f) ? ' – ' + hm(f) : '');
  }
  function rdvBloc(r, commentaireRpv) {
    var l2 = [r.vendeur ? 'avec ' + r.vendeur : '', r.site || ''].filter(Boolean).join(' · ');
    var inv = (r.invites || []).filter(Boolean);
    var com = r.commentaire && String(r.commentaire).trim() !== String(commentaireRpv || '').trim() ? r.commentaire : '';
    return '<div style="margin:2px 0 6px;padding:8px 10px;border-radius:8px;background:' + (r.annule ? '#fbeaea' : '#eef4fb') + ';border:1px solid ' + (r.annule ? '#f3c9c9' : '#d6e3f3') + ';font-size:12.5px;color:#1F4A85;line-height:1.5;">'
      + '<div style="font-weight:700;">' + esc(r.type || 'Rendez-vous') + ' · ' + esc(rdvQuand(r)) + (r.annule ? ' <span style="color:#c43c3b;">· annulé</span>' : '') + '</div>'
      + (l2 ? '<div style="color:#2a5ea9;">' + esc(l2) + '</div>' : '')
      + (inv.length ? '<div style="color:#5a7ba8;">Invités : ' + esc(inv.join(', ')) + '</div>' : '')
      + (r.cree_par ? '<div style="color:#5a7ba8;">Posé par ' + esc(r.cree_par) + '</div>' : '')
      + (r.resultat ? '<div style="color:#5a7ba8;">Résultat : ' + esc(r.resultat) + '</div>' : '')
      + (com ? '<div style="margin-top:3px;white-space:pre-wrap;word-break:break-word;color:#1F4A85;">« ' + esc(com) + ' »</div>' : '')
      + '</div>';
  }

  function renderItem(item) {
    var media = item && item.media, sens = item && item.sens, agent = (item && item.agent) || '';
    var dateContact = item && item.date_contact;
    var idLigne = (item && item.id_ligne) || Math.random().toString(36).substring(2,10);
    var uid = idLigne.toString().replace(/-/g,'').substring(0,8);
    var accent = mediaAccent[media] || '#E0E0E0';
    var bg = mediaBg[media] || '#FFFFFF';
    var mediaIcon = mediaIconSvg(media, accent);

    var isInbound = sens === 'inbound' || sens === 'in';
    var arrowSvg = isInbound
      ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="'+accent+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/></svg>'
      : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="'+accent+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';
    var arrowHtml = media !== 'RAPPORT_VENDEUR'
      ? '<div style="flex-shrink:0;width:30px;height:30px;border-radius:50%;border:1.5px solid '+accent+';display:flex;align-items:center;justify-content:center;background:#fff;">'+arrowSvg+'</div>' : '';

    var contentHtml = '', metaRight = '', headerMiddle = '', footerHtml = '';

    if (media === 'VOIP') {
      var url = item.voip_recording_url, duration = item.voip_duration_seconds || 0;
      var summary = item.voip_summary || {}, transcription = item.contenu_texte;
      var tonalite = (summary && summary.tonalite) || '';
      var dialogue = (summary && summary.dialogue) || '', objet = (summary && summary.objet) || '';
      if (url) contentHtml += audioPill(url, duration, '#60AEDF', uid);
      // v13 : hors vendeur de l'appel et sa hiérarchie, la base ne renvoie que
      // l'objet et l'action suivante (summary.reserve) : durée + résumé succinct.
      var reserve = !!(summary && summary.reserve);
      if (!url && duration > 0) {
        var mn = Math.floor(duration / 60), sc = duration % 60;
        contentHtml += '<div style="font-size:12px;color:#5a7196;font-weight:700;margin-top:4px;">Appel de ' + (mn ? mn + ' min ' + String(sc).padStart(2, '0') + ' s' : sc + ' s') + '</div>';
      }
      if (reserve) {
        var suite = (summary && summary.action_suivante) || '';
        contentHtml += '<div style="margin-top:6px;font-size:13px;color:#4b5563;line-height:1.6;">' + (objet ? esc(objet) : '<i>Résumé indisponible.</i>') + '</div>'
          + (suite && suite !== objet ? '<div style="margin-top:3px;font-size:12.5px;color:#2a5ea9;line-height:1.5;"><b>Suite :</b> ' + esc(suite) + '</div>' : '')
          + '<div style="margin-top:5px;font-size:11px;color:#9ca3af;">Transcription et enregistrement réservés au vendeur et à sa hiérarchie.</div>';
      }
      else if (objet || dialogue || transcription) {
        var tid = 'tr_' + uid;
        var dialogueHtml = dialogue ? dialogue.split('\n').filter(function(l){return l.trim();}).map(function(line){
          if (line.indexOf('Vendeur:') === 0) return '<div style="margin-bottom:6px;"><span style="font-size:11px;font-weight:700;color:#2a5ea9;text-transform:uppercase;letter-spacing:.4px;">Vendeur</span><span style="font-size:13px;color:#374151;margin-left:6px;">'+esc(line.replace('Vendeur:','').trim())+'</span></div>';
          if (line.indexOf('Client:') === 0) return '<div style="margin-bottom:6px;"><span style="font-size:11px;font-weight:700;color:#53bda7;text-transform:uppercase;letter-spacing:.4px;">Client</span><span style="font-size:13px;color:#374151;margin-left:6px;">'+esc(line.replace('Client:','').trim())+'</span></div>';
          return '<div style="font-size:13px;color:#6b7280;margin-bottom:4px;">'+esc(line)+'</div>';
        }).join('') : '';
        var resumeHtml = objet ? '<span id="sum_'+tid+'" style="font-size:13px;color:#4b5563;line-height:1.6;">'+esc(objet)+'</span>' : '';
        var fullHtml = dialogueHtml || esc(transcription || '').replace(/\n/g,'<br>');
        contentHtml += '<div style="margin-top:7px;">'+resumeHtml+(resumeHtml&&fullHtml?toggleBtn(tid):'')+'<div id="ful_'+tid+'" style="display:none;margin-top:8px;padding:12px;background:#f8fbff;border-radius:8px;border:1px solid rgba(96,174,223,.2);">'+fullHtml+toggleBtn(tid,'voir moins')+'</div></div>';
      }
      metaRight = '<span style="font-size:11px;color:#9ca3af;white-space:nowrap;text-align:right;line-height:1.4">'+formatDate(dateContact)+'</span>'+(tonalite?'<span style="font-size:11px;color:#60AEDF;background:rgba(96,174,223,.1);border:1px solid rgba(96,174,223,.3);border-radius:999px;padding:1px 8px;white-space:nowrap;">'+esc(tonalite)+'</span>':'');
    }
    else if (media === 'WHATSAPP') {
      var statut = item.statut, contenu = item.contenu_texte || '', deliveryStatus = item.delivery_status, isOut = sens === 'out';
      var attachments = parseAttachments(item.attachments), att = attachments[0], aurl = (att && att.public_url) || '', fname = (att && att.filename) || '';
      var placeholders = ['[image]','[video]','[audio]','[document]','[sticker]'];
      var hasCaption = contenu && placeholders.indexOf(contenu.trim()) === -1 && statut !== 'text';
      var captionHtml = hasCaption ? '<div style="font-size:13px;color:#4b5563;line-height:1.5;word-break:break-word;margin-top:5px;">'+esc(contenu)+'</div>' : '';
      if (statut === 'text') {
        var sid='wt_'+uid, resume=truncate(contenu,80), showT=contenu.length>80;
        contentHtml = '<div style="font-size:13px;color:#4b5563;line-height:1.5;word-break:break-word;"><span id="sum_'+sid+'">'+esc(resume)+'</span>'+(showT?toggleBtn(sid):'')+'<span id="ful_'+sid+'" style="display:none;">'+esc(contenu)+(showT?toggleBtn(sid,'voir moins'):'')+'</span></div>';
      } else if (statut === 'audio' && aurl) {
        // Transcription de la note vocale (wa-transcrire), comme dans le fil
        // WhatsApp de la fiche (recette Team Colin 08/10/2026 : elle n'était
        // visible que dans la fenêtre WhatsApp).
        var trSt = att && att.transcription_statut, trHtml = '';
        var trStyle = 'margin-top:6px;padding:6px 10px;border-left:3px solid rgba(76,175,125,.45);background:rgba(76,175,125,.06);border-radius:0 8px 8px 0;font-size:12.5px;line-height:1.5;word-break:break-word;';
        if (trSt === 'fait' && att.transcription) {
          var tsid = 'wtr_' + uid, tx = String(att.transcription), showTr = tx.length > 160;
          trHtml = '<div style="' + trStyle + 'color:#4b5563;font-style:italic;"><span id="sum_' + tsid + '">' + esc(truncate(tx, 160)) + '</span>' + (showTr ? toggleBtn(tsid) : '') +
            '<span id="ful_' + tsid + '" style="display:none;">' + esc(tx) + (showTr ? toggleBtn(tsid, 'voir moins') : '') + '</span></div>';
        } else if (trSt === 'en_cours') trHtml = '<div style="' + trStyle + 'color:#9ca3af;">Transcription en cours…</div>';
        else if (trSt === 'vide') trHtml = '<div style="' + trStyle + 'color:#9ca3af;">Pas de parole audible.</div>';
        else if (trSt === 'erreur') trHtml = '<div style="' + trStyle + 'color:#9ca3af;">Transcription indisponible.</div>';
        var duree = att && att.duree_s ? Math.round(Number(att.duree_s)) || 0 : 0;
        contentHtml = audioPill(aurl, duree, '#4CAF7D', uid) + trHtml + captionHtml;
      } else if (statut === 'image' && aurl) {
        contentHtml = '<a href="'+esc(aurl)+'" target="_blank" style="display:inline-block;width:72px;height:72px;border-radius:10px;overflow:hidden;border:1px solid rgba(76,175,125,.25);"><img src="'+esc(aurl)+'" style="width:72px;height:72px;object-fit:cover;display:block;"/></a>'+captionHtml;
      } else if (statut === 'video' && aurl) {
        contentHtml = '<a href="'+esc(aurl)+'" target="_blank" style="display:inline-block;position:relative;width:72px;height:72px;border-radius:10px;overflow:hidden;border:1px solid rgba(76,175,125,.25);background:#000;"><video src="'+esc(aurl)+'" preload="metadata" muted style="width:72px;height:72px;object-fit:cover;display:block;pointer-events:none;"></video><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;"><div style="width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;"><svg width="9" height="11" viewBox="0 0 10 12" fill="#374151"><path d="M0 0l10 6-10 6z"/></svg></div></div></a>'+captionHtml;
      } else if (statut === 'document' && aurl) {
        // Pastille de format au lieu du trombone : meme grammaire que le fil
        // WhatsApp de la fiche client (whatsapp.js v4).
        var dex = docExt(att);
        var dlbl = [dex ? dex.toUpperCase() : '', formatSize(att && att.file_size)].filter(Boolean).join(' · ');
        contentHtml = '<div onclick="window.open(\''+esc(aurl)+'\',\'_blank\')" style="display:inline-flex;align-items:center;gap:9px;padding:7px 12px;border:1px solid rgba(76,175,125,.25);border-radius:8px;background:rgba(76,175,125,.06);cursor:pointer;max-width:100%;box-sizing:border-box;">'
          + docBadge(dex)
          + '<span style="display:flex;flex-direction:column;gap:1px;min-width:0;">'
          +   '<span style="font-size:12.5px;color:#374151;word-break:break-word;line-height:1.3;">'+esc(truncate(fname,30))+'</span>'
          +   (dlbl ? '<span style="font-size:11px;color:#9ca3af;letter-spacing:.2px;">'+esc(dlbl)+'</span>' : '')
          + '</span></div>'+captionHtml;
      }
      var deliveryHtml = isOut && deliveryStatus ? '<span style="font-size:14px;color:'+(deliveryStatus==='read'?'#0075df':'#9ca3af')+';">'+(deliveryStatus==='sent'?'\u2713':'\u2713\u2713')+'</span>' : '';
      metaRight = '<span style="font-size:11px;color:#9ca3af;white-space:nowrap;text-align:right;line-height:1.4">'+formatDate(dateContact)+'</span>'+deliveryHtml;
    }
    else if (media === 'SMS') {
      var c2 = item.contenu_texte || '';
      if (c2) { var sid2='sm_'+uid, r2=truncate(c2,80), sT2=c2.length>80; contentHtml='<div style="font-size:13px;color:#4b5563;line-height:1.6;word-break:break-word;"><span id="sum_'+sid2+'">'+esc(r2)+'</span>'+(sT2?toggleBtn(sid2):'')+'<span id="ful_'+sid2+'" style="display:none;white-space:pre-wrap;">'+esc(c2)+(sT2?toggleBtn(sid2,'voir moins'):'')+'</span></div>'; }
      metaRight = '<span style="font-size:11px;color:#9ca3af;white-space:nowrap;text-align:right;line-height:1.4">'+formatDate(dateContact)+'</span>';
    }
    else if (media === 'EMAIL') {
      var eid='em_'+uid, subject=item.email_subject||'(sans sujet)', snippetSrc=item.email_snippet||item.contenu_texte||'', snippetTrunc=truncate(snippetSrc,60), isInb=sens==='inbound';
      var sanitize=function(h){return h?h.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<iframe[\s\S]*?<\/iframe>/gi,'').replace(/\s+on\w+\s*=\s*"[^"]*"/gi,'').replace(/javascript:/gi,''):'';};
      var stripHtml=function(h){return h?h.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim():'';};
      var bodyHtml=sanitize(item.email_body_html||''), fullContent=bodyHtml||esc(item.contenu_texte||item.email_snippet||''), fullPlain=stripHtml(item.email_body_html||'')||(item.contenu_texte||''), showT3=(fullPlain.length>snippetTrunc.length+3)||(snippetSrc.length>snippetTrunc.length);
      var atts=parseAttachments(item.attachments).filter(function(a){return a&&!a.is_inline;});
      var attachHtml=atts.length?'<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">'+atts.map(function(a){return '<div id="att_'+a.id+'" data-storage-path="'+esc(a.storage_path||'')+'" onclick="window.__emDownload(\''+esc(a.id)+'\',\''+((a.filename||'fichier').replace(/'/g,"\\'"))+'\')" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;cursor:pointer;font-size:12px;color:#374151;">'+docBadge(docExt(a),20)+'<span style="word-break:break-word;">'+esc(truncate(a.filename||'fichier',25))+'</span><span style="color:#9ca3af;font-size:11px;">'+formatSize(a.file_size)+'</span></div>';}).join('')+'</div>':'';
      headerMiddle='<span style="font-size:13px;font-weight:600;color:#111827;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="'+esc(subject)+'">'+esc(subject)+'</span>';
      contentHtml='<div style="font-size:13px;color:#4b5563;line-height:1.5;"><span id="sum_'+eid+'" style="color:#6b7280;">'+esc(snippetTrunc)+'</span>'+(showT3?toggleBtn(eid):'')+'<div id="ful_'+eid+'" style="display:none;color:#374151;word-break:break-word;overflow-wrap:anywhere;margin-top:4px;">'+fullContent+toggleBtn(eid,'voir moins')+'</div>'+attachHtml+'</div>';
      var btnBase='display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:6px;font-size:12px;cursor:pointer;border:1px solid #e5e7eb;background:#fff;color:#4b5563;font-family:sans-serif;';
      footerHtml='<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;padding-top:8px;border-top:1px solid #f3f4f6;flex-wrap:wrap;">'+(isInb?'<button style="'+btnBase+'" onclick="(async()=>{if(!window.handleCompose)return;await window.handleCompose(\'reply\',\''+esc(idLigne)+'\')})()">Repondre</button>':'')+'<button style="'+btnBase+'" onclick="(async()=>{if(!window.handleCompose)return;await window.handleCompose(\'forward\',\''+esc(idLigne)+'\')})()">Transferer</button></div>';
      metaRight='<span style="font-size:11px;color:#9ca3af;white-space:nowrap;text-align:right;line-height:1.4">'+formatDate(dateContact)+'</span>';
    }
    else if (media === 'RAPPORT_VENDEUR') {
      var resultat=item.resultat||'', canalContact=item.canal_contact||'', dtActivation=item.dt_activation, commentaire=item.contenu_texte||'', note=item.note_chatgpt;
      var chipColors={'Abandon':{bg:'#fee2e2',color:'#9B1C1C',border:'#fca5a5'},'Marketing':{bg:'#ede9fe',color:'#5b21b6',border:'#c4b5fd'},'Choc':{bg:'#fef3c7',color:'#92400e',border:'#fcd34d'},'Commande':{bg:'#d1fae5',color:'#065f46',border:'#6ee7b7'},'Relance':{bg:'#dbeafe',color:'#1e40af',border:'#93c5fd'}};
      var chip=chipColors[resultat]||{bg:'#f3f4f6',color:'#374151',border:'#d1d5db'};
      headerMiddle='<div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;flex:1;min-width:0;">'+(resultat?'<span style="background:'+chip.bg+';color:'+chip.color+';border:1px solid '+chip.border+';border-radius:999px;padding:2px 10px;font-size:12px;font-weight:500;white-space:nowrap;">'+esc((resultat==='Choc'?'RDV':resultat))+'</span>':'')+(canalContact?'<span style="background:#f3f4f6;color:#6b7280;border:1px solid #e5e7eb;border-radius:999px;padding:2px 10px;font-size:12px;white-space:nowrap;">'+esc(canalContact)+'</span>':'')+(dtActivation?'<span style="background:#eff6ff;color:#2a5ea9;border:1px solid #bfdbfe;border-radius:999px;padding:2px 10px;font-size:12px;white-space:nowrap;">'+formatRdv(dtActivation)+'</span>':'')+'</div>';
      var sidr='rv_'+uid, sTr=commentaire.length>80, rr=truncate(commentaire,80);
      contentHtml=commentaire?'<div style="font-size:13px;color:#4b5563;line-height:1.5;"><span id="sum_'+sidr+'">'+esc(rr)+'</span>'+(sTr?toggleBtn(sidr):'')+'<span id="ful_'+sidr+'" style="display:none;">'+esc(commentaire)+(sTr?toggleBtn(sidr,'voir moins'):'')+'</span></div>':'';
      var noteHtml=note!=null?(function(){var g=note>=7;return '<div style="display:flex;flex-direction:column;align-items:center;gap:1px;flex-shrink:0;"><span style="font-size:13px;font-weight:700;color:'+(g?'#4CAF7D':'#E05252')+';background:'+(g?'#D1FAE5':'#FEE2E2')+';border:1.5px solid '+(g?'#4CAF7D':'#E05252')+';border-radius:50%;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;">'+note+'</span><span style="font-size:9px;color:#9ca3af;">IA</span></div>';})():'';
      var rdvI = (window.__rpvRdv || {})[String(item.id_ligne)];
      if (rdvI) contentHtml = rdvBloc(rdvI, commentaire) + contentHtml;
      metaRight='<span style="font-size:11px;color:#9ca3af;white-space:nowrap;text-align:right;line-height:1.4">'+formatDate(dateContact)+'</span>'+noteHtml;
    }
    else if (media === 'LEAD_EXTERNE') {
      var source=item.origine_echange||'', sourceRef=item.canal_contact||'', vehicule=item.vehicule_interet||'', statutBrut=item.statut||'', contenuL=item.contenu_texte||'', phone=item.phone_from||'';
      var sourceChip=source?'<span style="background:#ede9fe;color:#5b21b6;border:1px solid #c4b5fd;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:500;white-space:nowrap;">'+esc(source)+(sourceRef?' \u00b7 '+esc(truncate(sourceRef,20)):'')+'</span>':'';
      var isTraite=statutBrut==='traite';
      var statutChip=statutBrut?'<span style="background:'+(isTraite?'#d1fae5':'#fef3c7')+';color:'+(isTraite?'#065f46':'#92400e')+';border:1px solid '+(isTraite?'#6ee7b7':'#fcd34d')+';border-radius:999px;padding:2px 10px;font-size:12px;font-weight:500;white-space:nowrap;">'+(isTraite?'\u2713 Traite':'\u23f1 Non traite')+'</span>':'';
      var vehiculeChip=vehicule?'<span style="background:#f5f3ff;color:#5b21b6;border:1px solid #ddd6fe;border-radius:999px;padding:2px 10px;font-size:12px;white-space:nowrap;" title="'+esc(vehicule)+'">\ud83d\ude97 '+esc(truncate(vehicule,30))+'</span>':'';
      var ld = window.__ldCache[item.id_ligne];
      if (ld && ld.ok) {
        // Statut du cycle de vie, pas l'ancien booléen `traite` qui
        // restait « non traité » après le rappel du vendeur.
        var st = LD_STATUT[ld.statut] || { l: esc(ld.statut || ''), c: '#4b5563', b: '#f3f4f6', r: '#d1d5db' };
        statutChip = ld.statut ? ldPuce(st.l, st.c, st.b, st.r) : '';
        var srcLib = ld.apporteur ? (ld.apporteur.charAt(0).toUpperCase() + ld.apporteur.slice(1)) : (ld.source_libelle || source);
        sourceChip = '<span style="background:#ede9fe;color:#5b21b6;border:1px solid #c4b5fd;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:500;white-space:nowrap;">' + esc(srcLib) + '</span>';
        vehiculeChip = '';   // le véhicule est détaillé dans le corps
        // La vraie date de réception, pas l'heure d'ingestion.
        if (ld.recu_le) dateContact = ld.recu_le;
      }
      headerMiddle='<div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;flex:1;min-width:0;">'+sourceChip+statutChip+vehiculeChip+'</div>';
      if (ld && ld.ok) {
        var phoneHtmlD=phone?'<div style="font-size:12px;color:#6b7280;margin-top:6px;"><a href="tel:'+esc(phone)+'" style="color:#7C3AED;text-decoration:none;">'+esc(phone)+'</a></div>':'';
        contentHtml='<div>'+ldDetailHtml(ld)+phoneHtmlD+'</div>';
      }
      else if (contenuL || phone) {
        var sidl='le_'+uid, sTl=contenuL.length>80, rl=truncate(contenuL,80);
        var phoneHtml=phone?'<div style="font-size:12px;color:#6b7280;margin-top:4px;"><a href="tel:'+esc(phone)+'" style="color:#7C3AED;text-decoration:none;">'+esc(phone)+'</a></div>':'';
        contentHtml='<div style="font-size:13px;color:#4b5563;line-height:1.5;word-break:break-word;">'+(contenuL?'<span id="sum_'+sidl+'">'+esc(rl)+'</span>'+(sTl?toggleBtn(sidl):'')+'<span id="ful_'+sidl+'" style="display:none;white-space:pre-wrap;">'+esc(contenuL)+(sTl?toggleBtn(sidl,'voir moins'):'')+'</span>':'')+phoneHtml+'</div>';
      }
      metaRight='<span style="font-size:11px;color:#9ca3af;white-space:nowrap;text-align:right;line-height:1.4">'+formatDate(dateContact)+'</span>';
    }
    else {
      if (item.contenu_texte) contentHtml='<div style="font-size:13px;color:#4b5563;line-height:1.5;">'+esc(item.contenu_texte)+'</div>';
      metaRight='<span style="font-size:11px;color:#9ca3af;white-space:nowrap;text-align:right;line-height:1.4">'+formatDate(dateContact)+'</span>';
    }

    var indent = arrowHtml ? '38px' : '0';
    return '<div style="background:'+bg+';border-left:3px solid '+accent+';border-top:1px solid '+accent+'22;border-right:1px solid '+accent+'22;border-bottom:1px solid '+accent+'22;border-radius:10px;padding:10px 14px;width:100%;box-sizing:border-box;box-shadow:0 2px 6px rgba(0,0,0,.08);">' +
      '<div style="display:flex;align-items:center;gap:8px;min-width:0;">'+arrowHtml +
        '<div style="display:flex;align-items:center;gap:5px;flex-shrink:0;max-width:160px;">'+mediaIcon+'<span style="font-size:13px;font-weight:600;color:#1f2937;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="'+esc(agent)+'">'+esc(agent)+'</span></div>' +
        (headerMiddle?'<span style="color:#e5e7eb;font-size:13px;flex-shrink:0;">|</span>'+headerMiddle:'<div style="flex:1;"></div>') +
        '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;margin-left:auto;">'+metaRight+'</div>' +
      '</div>' +
      (contentHtml?'<div style="margin-top:8px;padding-left:'+indent+';">'+contentHtml+'</div>':'') +
      (footerHtml?'<div style="padding-left:'+indent+';">'+footerHtml+'</div>':'') +
    '</div>';
  }

  // ==========================================================================
  // v16 (07/12/2026) : nouveau rendu de l'onglet (maquette validée par Antoine).
  //   · échanges regroupés par jour, une ligne par échange : heure, icône du
  //     média, ce qui s'est passé (« Appel sortant · 2 min 34 »), qui ;
  //   · couleurs par média inchangées (mediaAccent / mediaBg) ;
  //   · un « + » déplie le détail : résumé, points clés, suite, transcription
  //     à deux voix et enregistrement d'un appel ; texte entier d'un message ;
  //   · les messages du client sont signés « Client » ; les messages
  //     d'accueil automatiques sont atténués et peuvent être masqués ;
  //   · pastilles de filtre par média (choix multiples, Tous / Aucun) et
  //     recherche dans le texte des échanges.
  //   La carte de l'ancien rendu (renderItem) reste exposée pour la modale de
  //   l'Historique (window.__oropraContactCard).
  // ==========================================================================
  var CT_FAM = [
    ['VOIP', 'Appels'], ['SMS', 'SMS / RCS'], ['WHATSAPP', 'WhatsApp'], ['EMAIL', 'E-mails'],
    ['RAPPORT_VENDEUR', 'RPV / RDV'], ['LEAD_EXTERNE', 'Leads']
  ];
  var CT_JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var CT_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var ui = window.__contactsUi || (window.__contactsUi = { fam: null, q: '', auto: true, ouv: {} });
  var CT_CSS = '<style>'
    + '#oropra-contacts-root,.ct-hote{--ct-f:var(--font-sans,"Nunito Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif);font-family:var(--ct-f);color:#1F4A85}'
    + '.ct-msg{text-align:center;padding:44px 20px;color:#7a98c5;font-size:14px}.ct-err{color:#e24b4a}'
    + '.ct-barre{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:2px 0 4px}'
    + '.ct-puces{display:flex;flex-wrap:wrap;gap:6px}'
    + '.ct-puce{--c:#1F4A85;display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;border:1.5px solid #dfe6ef;background:#fff;font:700 13px/18px var(--ct-f);color:#9aa9bd;cursor:pointer}'
    + '.ct-puce b{font-size:11.5px;font-weight:800;border-radius:999px;padding:0 7px;background:#eef2f7;color:#9aa9bd}'
    + '.ct-puce:hover{border-color:var(--c)}'
    + '.ct-puce[aria-pressed=true]{border-color:var(--c);color:var(--c)}.ct-puce[aria-pressed=true] b{background:var(--c);color:#fff}'
    + '.ct-puce--aucun{--c:#7a9cc4;border-style:dashed}'
    + '.ct-rech{display:flex;align-items:center;gap:8px;border:1px solid #6b8bb3;border-radius:9px;padding:5px 10px;min-width:220px;flex:0 1 300px;background:#fff}'
    + '.ct-rech input{border:0;outline:0;font:500 14px var(--ct-f);color:#1F4A85;width:100%;background:transparent}'
    + '.ct-opt{display:inline-flex;align-items:center;gap:8px;text-align:left;font:600 13px var(--ct-f);color:#4a6a8a;margin:4px 0 2px;cursor:pointer;background:none;border:0;padding:0}'
    + '.ct-bas{width:30px;height:17px;border-radius:9px;background:#acc5e4;position:relative;flex:0 0 auto}.ct-bas:after{content:"";position:absolute;left:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#fff;transition:left .12s}'
    + '.ct-opt[aria-pressed=true] .ct-bas{background:#2a5ea9}.ct-opt[aria-pressed=true] .ct-bas:after{left:15px}'
    + '.ct-jour{display:flex;align-items:center;gap:10px;margin:16px 0 6px;font:800 12px/16px var(--ct-f);letter-spacing:.06em;text-transform:uppercase;color:#4a6a8a}'
    + '.ct-jour:after{content:"";flex:1;height:1px;background:#e3ecf6}'
    + '.ct-l{--m:#9E9E9E;--mp:#F8F8F8;display:grid;grid-template-columns:46px 32px minmax(0,1fr) 28px;gap:0 10px;align-items:start;padding:8px 8px 8px 6px;margin:4px 0;border-left:3px solid var(--m);border-radius:4px 10px 10px 4px;background:var(--mp)}'
    + '.ct-h{font:700 13px/32px var(--ct-f);color:#4a6a8a;text-align:right;font-variant-numeric:tabular-nums}'
    + '.ct-ic{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;border:1.5px solid var(--m)}'
    + '.ct-ic svg{width:15px;height:15px}'
    + '.ct-l1{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;padding-top:5px;min-width:0}'
    + '.ct-t{font-weight:800;font-size:14.5px;color:#1F4A85}'
    + '.ct-q{font-size:13px;font-weight:600;color:#7a9cc4;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.ct-q--cli{color:#1F4A85;font-weight:800}.ct-q--cli:before{content:"\\2199  ";color:var(--m)}'
    + '.ct-tag{font:700 11px/16px var(--ct-f);padding:1px 7px;border-radius:6px;background:#fff;color:#7a9cc4;border:1px solid #e3ecf6;white-space:nowrap}'
    + '.ct-tag--ok{color:#085041;border-color:#b8e4d9}.ct-tag--ko{color:#c0392b;border-color:#f3c9c9}'
    + '.ct-hm{display:none;font-weight:700;color:#4a6a8a;font-size:13px}'
    + '.ct-ap{margin:2px 0 0;color:#4a6a8a;font-size:14px;line-height:1.45;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.ct-ap--cli{color:#1F4A85;font-weight:600}.ct-ap b{color:#1F4A85}'
    + '.ct-corps{margin-top:6px;min-width:0}'
    + '.ct-l--auto{--m:#F5A623;background:#fdfcf8;border-left-color:#f0d9a8}.ct-l--auto .ct-t,.ct-l--auto .ct-ap,.ct-l--auto .ct-q{color:#9aa9bd}.ct-l--auto .ct-ic{border-color:#f0d9a8}'
    + '.ct-plus{width:26px;height:26px;margin-top:3px;border-radius:50%;border:1px solid #acc5e4;background:#fff;color:#2a5ea9;font:700 16px/1 var(--ct-f);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}'
    + '.ct-plus[aria-expanded=true]{background:#e8eff9}'
    + '.ct-det{grid-column:3/5;margin-top:8px;padding:12px 14px;background:#fff;border:1px solid #e3ecf6;border-radius:10px;min-width:0;font-size:14px;line-height:1.5}'
    + '.ct-det h4{margin:10px 0 3px;font:800 11px/14px var(--ct-f);letter-spacing:.05em;text-transform:uppercase;color:#2a5ea9}.ct-det h4:first-child{margin-top:0}'
    + '.ct-det p{margin:0}.ct-det ul{margin:2px 0 0 18px;padding:0}'
    + '.ct-txt{white-space:pre-wrap;overflow-wrap:anywhere}'
    + '.ct-dlg{display:flex;flex-direction:column;gap:6px;margin-top:4px;max-height:340px;overflow:auto;padding-right:4px}'
    + '.ct-r{margin:0;padding:6px 10px;border-radius:10px;max-width:82%;font-size:13.5px;background:#f8fbff;border:1px solid #e3ecf6;overflow-wrap:anywhere}'
    + '.ct-r span{display:block;font:800 10.5px/14px var(--ct-f);letter-spacing:.04em;text-transform:uppercase;color:#085041}'
    + '.ct-r--v{align-self:flex-end;background:#e8eff9;border-color:#d6e4f5}.ct-r--v span{color:#2a5ea9}'
    + '.ct-audio{margin-top:6px}'
    + '.ct-via{font-size:11px;font-weight:700;color:#7a98c5}'
    + '.ct-email{overflow-wrap:anywhere;color:#374151}.ct-email img{max-width:100%;height:auto}'
    + '@media (max-width:640px){.ct-l{grid-template-columns:30px minmax(0,1fr) 26px;gap:0 8px;padding:8px 4px}.ct-h{display:none}.ct-hm{display:inline}.ct-ic{width:30px;height:30px}.ct-det,.ct-corps--plein{grid-column:1/4}.ct-rech{min-width:0;flex:1 1 100%}.ct-q{max-width:180px}}'
    + '</style>';

  function ctFam(r) { return String((r && r.media) || '').toUpperCase(); }
  function ctIn(r) { var s = String((r && r.sens) || '').toLowerCase(); return s === 'in' || s === 'inbound'; }
  function ctAuto(r) { return ctFam(r) === 'SMS' && !ctIn(r) && / · automatique$/.test(String(r.agent || '')); }
  function ctDur(s) { s = Math.round(Number(s) || 0); var m = Math.floor(s / 60), x = s % 60; return m ? m + ' min ' + String(x).padStart(2, '0') : x + ' s'; }
  function ctDate(r) {
    var d = r && r.date_contact;
    if (ctFam(r) === 'LEAD_EXTERNE') { var ld = window.__ldCache[r.id_ligne]; if (ld && ld.ok && ld.recu_le) d = ld.recu_le; }
    var x = d ? new Date(d) : null; return x && !isNaN(x) ? x : null;
  }
  function ctJour(d) {
    var a = new Date(); a.setHours(0, 0, 0, 0);
    var j = new Date(d); j.setHours(0, 0, 0, 0);
    var n = Math.round((a - j) / 86400000);
    var lib = CT_JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + CT_MOIS[d.getMonth()] + (d.getFullYear() !== a.getFullYear() ? ' ' + d.getFullYear() : '');
    return n === 0 ? 'Aujourd’hui · ' + lib : n === 1 ? 'Hier · ' + lib : lib;
  }
  function ctTexte(r) {
    var f = ctFam(r), s = r.voip_summary || {};
    return [r.agent, r.contenu_texte, r.email_subject, r.email_snippet, s.objet, s.action_suivante, s.dialogue, r.vehicule_interet, r.origine_echange, r.resultat]
      .filter(Boolean).join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') + ' ' + f.toLowerCase();
  }
  function ctUn(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  function ctDialogue(txt) {
    var t = String(txt || '').replace(/\s*(Client|Vendeur|Conseiller)\s*:\s*/g, '\n$1: ');
    var lignes = t.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    if (!lignes.some(function (x) { return /^(Client|Vendeur|Conseiller): /.test(x); })) return '<div class="ct-txt">' + esc(txt) + '</div>';
    return '<div class="ct-dlg">' + lignes.map(function (x) {
      var m = /^(Client|Vendeur|Conseiller): (.*)$/.exec(x);
      if (!m) return '<p class="ct-r">' + esc(x) + '</p>';
      var cli = m[1] === 'Client';
      return '<p class="ct-r' + (cli ? '' : ' ct-r--v') + '"><span>' + (cli ? 'Client' : 'Vendeur') + '</span>' + esc(m[2]) + '</p>';
    }).join('') + '</div>';
  }

  // Une ligne du fil : { t: titre, q: qui, cli: message du client, tags, ap: aperçu, corps: toujours visible, det: détail dépliable }
  function ctLigne(r) {
    var f = ctFam(r), inb = ctIn(r), agent = r.agent || '', uid = String(r.id_ligne || Math.random().toString(36).slice(2)).replace(/-/g, '').slice(0, 8);
    var o = { t: '', q: agent, cli: false, tags: [], ap: '', apCli: false, corps: '', det: '' };
    var accent = mediaAccent[f] || '#9E9E9E';
    if (f === 'VOIP') {
      var s = r.voip_summary || {}, dur = Number(r.voip_duration_seconds) || 0;
      o.t = (inb ? 'Appel entrant' : 'Appel sortant') + (dur > 0 ? ' · ' + ctDur(dur) : inb ? ' · manqué' : '');
      o.q = agent ? (inb ? 'avec ' : 'par ') + agent : '';
      if (s.tonalite) o.tags.push([s.tonalite, s.tonalite === 'positif' ? 'ok' : s.tonalite === 'negatif' || s.tonalite === 'négatif' ? 'ko' : '']);
      var suite = s.action_suivante && s.action_suivante !== s.objet ? s.action_suivante : '';
      o.ap = [s.objet, suite].filter(Boolean).map(esc).join(' · ');
      var dlg = s.dialogue || r.contenu_texte || '';
      if (s.reserve) {
        o.det = (suite ? '<h4>Suite</h4><p>' + esc(suite) + '</p>' : '') + '<p style="margin-top:8px;font-size:12px;color:#9ca3af">Transcription et enregistrement réservés au vendeur et à sa hiérarchie.</p>';
      } else {
        var pts = Array.isArray(s.points_cles) ? s.points_cles.filter(Boolean) : [];
        o.det = (pts.length ? '<h4>Points clés</h4><ul>' + pts.map(function (x) { return '<li>' + esc(typeof x === 'string' ? x : JSON.stringify(x)) + '</li>'; }).join('') + '</ul>' : '')
          + (suite ? '<h4>Suite</h4><p>' + esc(suite) + '</p>' : '')
          + (dlg ? '<h4>Transcription</h4>' + ctDialogue(dlg) : '');
        // v19 (11/12/2026, retour Lexus) : le bouton lecture est sur la ligne de l'appel,
        // sans déplier le détail. L'URL n'arrive que pour le vendeur de l'appel et sa
        // hiérarchie (v_voip_calls_masked).
        if (r.voip_recording_url) o.corps = '<div class="ct-audio">' + audioPill(r.voip_recording_url, dur, accent, uid) + '</div>';
        if (!o.ap && dlg) o.ap = 'Transcription disponible';
      }
    }
    else if (f === 'SMS') {
      var auto = ctAuto(r), txt = r.contenu_texte || '';
      o.t = auto ? 'Message automatique' : inb ? 'SMS reçu' : 'SMS envoyé';
      o.q = inb ? 'Client' : auto ? agent.replace(/ · automatique$/, '') : agent ? 'par ' + agent : '';
      o.cli = inb; o.apCli = inb;
      var st = String(r.statut || '').toLowerCase();
      if (!inb && st === 'read') o.tags.push(['lu', '']);
      if (!inb && /fail|undeliver|error|rejet/.test(st)) o.tags.push(['non remis', 'ko']);
      o.ap = esc(ctUn(txt));
      if (txt.length > 110 || /\n/.test(txt)) o.det = '<div class="ct-txt">' + esc(txt) + '</div>';
    }
    else if (f === 'WHATSAPP') {
      var stw = r.statut, contenu = r.contenu_texte || '', atts = parseAttachments(r.attachments), att = atts[0], aurl = (att && att.public_url) || '';
      var genre = { audio: 'note vocale', image: 'photo', video: 'vidéo', document: 'document', sticker: 'sticker' }[stw];
      o.t = 'WhatsApp ' + (inb ? 'reçu' : 'envoyé') + (genre ? ' · ' + genre : '');
      o.q = inb ? 'Client' : agent ? 'par ' + agent : ''; o.cli = inb; o.apCli = inb;
      if (!inb && r.delivery_status) o.tags.push([r.delivery_status === 'read' ? 'lu' : r.delivery_status === 'sent' ? 'envoyé' : 'remis', r.delivery_status === 'read' ? 'ok' : '']);
      var ph = ['[image]', '[video]', '[audio]', '[document]', '[sticker]'];
      var cap = contenu && ph.indexOf(contenu.trim()) === -1 ? contenu : '';
      if (stw === 'text') { o.ap = esc(ctUn(contenu)); if (contenu.length > 110 || /\n/.test(contenu)) o.det = '<div class="ct-txt">' + esc(contenu) + '</div>'; }
      else {
        if (cap) o.ap = esc(ctUn(cap));
        if (stw === 'audio' && aurl) {
          var tr = att && att.transcription_statut === 'fait' && att.transcription ? String(att.transcription) : '';
          o.corps = audioPill(aurl, att && att.duree_s ? Math.round(Number(att.duree_s)) || 0 : 0, accent, uid);
          if (tr) { if (!o.ap) o.ap = '« ' + esc(ctUn(tr)) + ' »'; o.det = '<h4>Transcription</h4><div class="ct-txt">' + esc(tr) + '</div>'; }
        } else if (stw === 'image' && aurl) {
          o.corps = '<a href="' + esc(aurl) + '" target="_blank" style="display:inline-block;width:72px;height:72px;border-radius:10px;overflow:hidden;border:1px solid rgba(76,175,125,.3)"><img src="' + esc(aurl) + '" style="width:72px;height:72px;object-fit:cover;display:block"/></a>';
        } else if (stw === 'video' && aurl) {
          o.corps = '<a href="' + esc(aurl) + '" target="_blank" style="display:inline-block;width:72px;height:72px;border-radius:10px;overflow:hidden;background:#000"><video src="' + esc(aurl) + '" preload="metadata" muted style="width:72px;height:72px;object-fit:cover;display:block;pointer-events:none"></video></a>';
        } else if (stw === 'document' && aurl) {
          var dx = docExt(att);
          o.corps = '<a href="' + esc(aurl) + '" target="_blank" style="display:inline-flex;align-items:center;gap:9px;padding:6px 12px;border:1px solid rgba(76,175,125,.3);border-radius:8px;background:#fff;text-decoration:none;max-width:100%">' + docBadge(dx) + '<span style="font-size:12.5px;color:#374151;overflow-wrap:anywhere">' + esc(truncate((att && att.filename) || 'document', 40)) + '</span><span style="font-size:11px;color:#9ca3af">' + esc([dx ? dx.toUpperCase() : '', formatSize(att && att.file_size)].filter(Boolean).join(' · ')) + '</span></a>';
        }
        if (cap && cap.length > 110) o.det = (o.det || '') + '<div class="ct-txt">' + esc(cap) + '</div>';
      }
    }
    else if (f === 'EMAIL') {
      var subj = r.email_subject || '(sans objet)', snip = ctUn(r.email_snippet || r.contenu_texte || '');
      o.t = 'E-mail ' + (inb ? 'reçu' : 'envoyé');
      o.q = inb ? 'Client' : agent ? 'par ' + agent : ''; o.cli = inb;
      var eatts = parseAttachments(r.attachments).filter(function (a) { return a && !a.is_inline; });
      if (eatts.length) o.tags.push([eatts.length + ' pièce' + (eatts.length > 1 ? 's' : '') + ' jointe' + (eatts.length > 1 ? 's' : ''), '']);
      if (!inb && r.statut === 'failed') o.tags.push(['échec d’envoi', 'ko']);
      o.ap = '<b>' + esc(subj) + '</b>' + (snip ? ' · ' + esc(snip) : '');
      var san = function (h) { return h ? h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<iframe[\s\S]*?<\/iframe>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/\s+on\w+\s*=\s*("[^"]*"|'[^']*')/gi, '').replace(/javascript:/gi, '') : ''; };
      var corpsMail = san(r.email_body_html || '') || '<div class="ct-txt">' + esc(r.contenu_texte || r.email_snippet || '') + '</div>';
      var pj = eatts.length ? '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">' + eatts.map(function (a) { return '<div id="att_' + a.id + '" data-storage-path="' + esc(a.storage_path || '') + '" onclick="window.__emDownload(\'' + esc(a.id) + '\',\'' + ((a.filename || 'fichier').replace(/'/g, "\\'")) + '\')" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;cursor:pointer;font-size:12px;color:#374151">' + docBadge(docExt(a), 20) + '<span style="overflow-wrap:anywhere">' + esc(truncate(a.filename || 'fichier', 30)) + '</span><span style="color:#9ca3af;font-size:11px">' + formatSize(a.file_size) + '</span></div>'; }).join('') + '</div>' : '';
      var bb = 'display:inline-flex;align-items:center;padding:5px 12px;border-radius:6px;font:600 12.5px var(--ct-f);cursor:pointer;border:1px solid #acc5e4;background:#fff;color:#2a5ea9';
      var idl = esc(r.id_ligne || '');
      o.det = '<h4>' + esc(subj) + '</h4><div class="ct-email">' + corpsMail + '</div>' + pj
        + '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;padding-top:8px;border-top:1px solid #f3f4f6;flex-wrap:wrap">'
        + (inb ? '<button type="button" style="' + bb + '" onclick="(async()=>{if(!window.handleCompose)return;await window.handleCompose(\'reply\',\'' + idl + '\')})()">Répondre</button>' : '')
        + '<button type="button" style="' + bb + '" onclick="(async()=>{if(!window.handleCompose)return;await window.handleCompose(\'forward\',\'' + idl + '\')})()">Transférer</button></div>';
    }
    else if (f === 'RAPPORT_VENDEUR') {
      var res = r.resultat || '', com = r.contenu_texte || '', rdv = (window.__rpvRdv || {})[String(r.id_ligne)];
      if (rdv) {
        o.t = (rdv.annule ? 'Rendez-vous annulé : ' : 'Rendez-vous posé : ') + rdvQuand(rdv);
        o.ap = esc([rdv.type, res && res !== 'Choc' ? res : '', rdv.site].filter(Boolean).join(' · '));
        o.det = rdvBloc(rdv, com);
      } else {
        o.t = 'Rapport vendeur' + (res ? ' · ' + (res === 'Choc' ? 'RDV' : res) : '');
        if (r.dt_activation) o.tags.push([formatRdv(r.dt_activation), '']);
      }
      o.q = agent ? 'par ' + agent : '';
      if (r.canal_contact) o.tags.push([r.canal_contact, '']);
      if (r.note_chatgpt != null) o.tags.push(['IA ' + r.note_chatgpt + '/10', r.note_chatgpt >= 7 ? 'ok' : 'ko']);
      if (com) { o.ap = o.ap ? o.ap + ' · ' + esc(ctUn(com)) : esc(ctUn(com)); if (com.length > 110 || /\n/.test(com)) o.det += '<h4>Commentaire</h4><div class="ct-txt">' + esc(com) + '</div>'; }
    }
    else if (f === 'LEAD_EXTERNE') {
      var ld = window.__ldCache[r.id_ligne], src = r.origine_echange || '';
      if (ld && ld.ok) {
        var srcLib = ld.apporteur ? ld.apporteur.charAt(0).toUpperCase() + ld.apporteur.slice(1) : (ld.source_libelle || src);
        o.t = 'Demande reçue' + (srcLib ? ' · ' + srcLib : '');
        var stl = LD_STATUT[ld.statut]; if (stl) o.tags.push([stl.l.replace(/<[^>]+>/g, ''), '']);
        o.corps = '<div style="background:#fff;border:1px solid #ddd6fe;border-radius:10px;padding:8px 10px">' + ldDetailHtml(ld) + (r.phone_from ? '<div style="font-size:12px;margin-top:4px"><a href="tel:' + esc(r.phone_from) + '" style="color:#7C3AED;text-decoration:none">' + esc(r.phone_from) + '</a></div>' : '') + '</div>';
      } else {
        o.t = 'Demande reçue' + (src ? ' · ' + src.replace(/_/g, ' ') : '');
        if (r.statut) o.tags.push([r.statut === 'traite' ? 'traité' : 'non traité', r.statut === 'traite' ? 'ok' : '']);
        o.corps = '<div style="background:#fff;border:1px solid #ddd6fe;border-radius:10px;padding:8px 10px;font-size:13.5px">'
          + (r.vehicule_interet ? '<div style="font-weight:700">' + esc(r.vehicule_interet) + '</div>' : '')
          + (r.contenu_texte ? '<div class="ct-txt" style="color:#4a6a8a;margin-top:3px">' + esc(r.contenu_texte) + '</div>' : '') + '</div>';
      }
      o.q = agent ? 'attribuée à ' + agent : '';
    }
    else {
      o.t = 'Échange'; o.ap = esc(ctUn(r.contenu_texte || ''));
    }
    return o;
  }

  function ctRendreLigne(r) {
    var f = ctFam(r), o = ctLigne(r), d = ctDate(r), id = String(r.id_ligne || ''), ouvert = !!ui.ouv[f + id];
    var auto = ctAuto(r);
    var via = r.__via ? '<span class="ct-via">↳ ' + esc((r.__via.nature === 'societe' ? 'Fiche de la société ' : 'Fiche de ') + (r.__via.nom || ('n° ' + r.__via.id_client))) + '</span>' : '';
    var hm2 = d ? String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') : '';
    return '<div class="ct-l' + (auto ? ' ct-l--auto' : '') + '" style="--m:' + (mediaAccent[f] || '#9E9E9E') + ';--mp:' + (mediaBg[f] || '#F8F8F8') + '">'
      + '<div class="ct-h">' + hm2 + '</div>'
      + '<div class="ct-ic">' + mediaIconSvg(f, auto ? '#e3c58a' : (mediaAccent[f] || '#9E9E9E')) + '</div>'
      + '<div style="min-width:0"><div class="ct-l1"><span class="ct-hm">' + hm2 + '</span><span class="ct-t">' + esc(o.t) + '</span>'
      + (o.q ? '<span class="ct-q' + (o.cli ? ' ct-q--cli' : '') + '" title="' + esc(o.q) + '">' + esc(o.q) + '</span>' : '')
      + o.tags.map(function (t) { return '<span class="ct-tag' + (t[1] ? ' ct-tag--' + t[1] : '') + '">' + esc(t[0]) + '</span>'; }).join('') + via + '</div>'
      + (o.ap && (!ouvert || f === 'VOIP') ? '<p class="ct-ap' + (o.apCli ? ' ct-ap--cli' : '') + '">' + o.ap + '</p>' : '')
      + (o.corps ? '<div class="ct-corps">' + o.corps + '</div>' : '') + '</div>'
      + (o.det ? '<button type="button" class="ct-plus" data-ct="ouv" data-v="' + esc(f + id) + '" aria-expanded="' + ouvert + '" aria-label="' + (ouvert ? 'Masquer le détail' : 'Voir le détail') + '">' + (ouvert ? '−' : '+') + '</button>' : '<span></span>')
      + (o.det && ouvert ? '<div class="ct-det">' + o.det + '</div>' : '')
      + '</div>';
  }

  function ctFil(rows) {
    var h = '', jour = '';
    rows.forEach(function (r) {
      var d = ctDate(r), j = d ? ctJour(d) : 'Date inconnue';
      if (j !== jour) { jour = j; h += '<div class="ct-jour">' + esc(j) + '</div>'; }
      h += ctRendreLigne(r);
    });
    return h;
  }

  function ctVisibles(rows) {
    var q = String(ui.q || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    return rows.filter(function (r) {
      if (ui.fam && ui.fam.indexOf(ctFam(r)) === -1) return false;
      if (!ui.auto && ctAuto(r)) return false;
      if (q && ctTexte(r).indexOf(q) === -1) return false;
      return true;
    });
  }
  function ctBarre(rows) {
    var pres = CT_FAM.filter(function (fm) { return rows.some(function (r) { return ctFam(r) === fm[0]; }); });
    var tous = !ui.fam, nAuto = rows.filter(ctAuto).length;
    return '<div class="ct-barre"><div class="ct-puces" role="group" aria-label="Filtrer par média (plusieurs choix possibles)">'
      + '<button type="button" class="ct-puce" data-ct="fam" data-v="*" aria-pressed="' + tous + '">Tous <b>' + rows.length + '</b></button>'
      + pres.map(function (fm) {
          var n = rows.filter(function (r) { return ctFam(r) === fm[0]; }).length, on = tous || ui.fam.indexOf(fm[0]) !== -1;
          return '<button type="button" class="ct-puce" style="--c:' + (mediaAccent[fm[0]] || '#1F4A85') + '" data-ct="fam" data-v="' + fm[0] + '" aria-pressed="' + on + '">' + fm[1] + ' <b>' + n + '</b></button>';
        }).join('')
      + '<button type="button" class="ct-puce ct-puce--aucun" data-ct="fam" data-v="-" aria-pressed="' + !!(ui.fam && !ui.fam.length) + '">Aucun</button></div>'
      + '<label class="ct-rech"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7a9cc4" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" data-ct="q" placeholder="Rechercher dans les échanges…" value="' + esc(ui.q || '') + '" aria-label="Rechercher dans les échanges"></label></div>'
      + (nAuto ? '<button type="button" class="ct-opt" data-ct="auto" aria-pressed="' + !!ui.auto + '"><span class="ct-bas"></span>Afficher les messages automatiques de la concession (' + nAuto + ')</button>' : '');
  }
  function ctBasculeFam(v, rows) {
    var toutes = CT_FAM.map(function (x) { return x[0]; }).filter(function (k) { return rows.some(function (r) { return ctFam(r) === k; }); });
    if (v === '*') ui.fam = null;
    else if (v === '-') ui.fam = [];
    else {
      var c = ui.fam ? ui.fam.slice() : toutes.slice(), i = c.indexOf(v);
      if (i === -1) c.push(v); else c.splice(i, 1);
      ui.fam = toutes.every(function (k) { return c.indexOf(k) !== -1; }) ? null : c;
    }
  }
  function ctBrancher(root) {
    if (root.__ctBranche) return; root.__ctBranche = true;
    root.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('[data-ct]'); if (!el || !root.contains(el)) return;
      var a = el.getAttribute('data-ct'), v = el.getAttribute('data-v');
      if (a === 'ouv') ui.ouv[v] = !ui.ouv[v];
      else if (a === 'fam') ctBasculeFam(v, (state.rows || []).concat(state.clos || []));
      else if (a === 'auto') ui.auto = !ui.auto;
      else return;
      render();
    });
    root.addEventListener('input', function (e) {
      if (!e.target || e.target.getAttribute('data-ct') !== 'q') return;
      ui.q = e.target.value; var pos = e.target.selectionStart;
      render();
      var inp = root.querySelector('[data-ct=q]'); if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (x) {} }
    });
  }

  // v17 : le même fil pour la modale « Échanges du cycle » de l'onglet Historique
  // (historique.js). Chaque modale a ses propres filtres et dépliages.
  window.__oropraContactFil = function (el, rows) {
    var u = { fam: null, q: '', auto: true, ouv: {} };
    rows = (rows || []).slice();
    function sous(fn) { var prev = ui; ui = u; try { return fn(); } finally { ui = prev; } }
    function peindre() {
      sous(function () {
        rows.sort(function (a, b) { return ((ctDate(b) || 0) - (ctDate(a) || 0)); });
        var vis = ctVisibles(rows), y = el.scrollTop;
        el.innerHTML = CT_CSS + '<div class="ct-hote">' + ctBarre(rows) + (vis.length ? ctFil(vis)
          : '<div class="ct-msg" style="padding:18px 20px">' + (u.fam && !u.fam.length ? 'Aucun m\u00e9dia choisi : cliquez sur une ou plusieurs pastilles.' : 'Aucun \u00e9change ne correspond.') + '</div>') + '</div>';
        el.scrollTop = y;
      });
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-ct]'); if (!b || !el.contains(b)) return;
      var a = b.getAttribute('data-ct'), v = b.getAttribute('data-v');
      if (a === 'ouv') u.ouv[v] = !u.ouv[v];
      else if (a === 'fam') sous(function () { ctBasculeFam(v, rows); });
      else if (a === 'auto') u.auto = !u.auto;
      else return;
      peindre();
    });
    el.addEventListener('input', function (e) {
      if (!e.target || e.target.getAttribute('data-ct') !== 'q') return;
      u.q = e.target.value; var pos = e.target.selectionStart; peindre();
      var inp = el.querySelector('[data-ct=q]'); if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (x) {} }
    });
    peindre();
    window.__oropraLeadHydrate(sb, rows, peindre);
    var ids = rows.filter(function (r) { return r.media === 'RAPPORT_VENDEUR' && !(window.__rpvRdv || {})[String(r.id_ligne)]; }).map(function (r) { return Number(r.id_ligne); }).filter(Boolean);
    if (ids.length) sb.rpc('contacts_rdv_des_rpv', { p_ids: ids }).then(function (rr) { if (rr && !rr.error && rr.data) { Object.assign(window.__rpvRdv, rr.data); peindre(); } }, function () {});
  };

  // expose le rendu d'une carte + le filtre média pour la modale Historique
  window.__oropraContactCard = renderItem;
  // Copie JavaScript de public.appel_retenu(direction, status) — voir la
  // migration 20260823120000. Toute évolution de la règle doit être faite
  // des DEUX côtés ; c'est la seule duplication assumée du dispositif.
  //
  // Corrigé le 23/08/2026 : ce filtre exigeait un enregistrement et une durée
  // >= 2 s. Or 92 % des appels ABOUTIS n'ont aucun enregistrement — la règle
  // masquait donc les vraies conversations, pas les appels ratés. L'absence
  // d'enregistrement est un problème de rendu (pas de lecteur audio à
  // afficher), jamais une raison de cacher l'événement.
  //
  // Règle retenue, volontairement ASYMÉTRIQUE :
  //   sortant  -> conservé seulement s'il a abouti (status = 'completed')
  //   entrant  -> toujours conservé, même manqué : c'est le CLIENT qui a
  //               tenté de nous joindre, et c'est un signal à ne pas perdre.
  window.__oropraContactFilter = function (rows) {
    return (rows || []).filter(function (r) {
      if ((r.media || '').toUpperCase() !== 'VOIP') return true;
      var sens = String(r.sens || '').toLowerCase();
      if (sens !== 'out' && sens !== 'outbound') return true;
      return String(r.statut || '').toLowerCase() === 'completed';
    });
  };

  // ---- data ----
  async function load() {
    var idvu = currentIdvu();
    if (idvu == null) { state.rows = []; state.clos = []; state.loading = false; return; }
    try {
      var site = readVar(VAR_SITE);
      // v15 : fiches liées (société <-> interlocuteur) — leurs cycles en cours aussi.
      var lies = [];
      try { var rl = await sb.rpc('contacts_clients_lies', { p_id_client: idvu }); lies = (rl && !rl.error && Array.isArray(rl.data)) ? rl.data : []; } catch (e4) { lies = []; }
      var ids = [idvu].concat(lies.map(function (l) { return Number(l.id_client); }).filter(Boolean));
      var cq = sb.from('CYCLE_COM').select('id_cycle_com, id_client').in('id_client', ids).ilike('status', '%Ouvert%').order('id_cycle_com', { ascending: false });
      if (site != null && site !== '') cq = cq.eq('id_site', Number(site));
      var cycs = await cq;
      var parClient = {};
      ((cycs && cycs.data) || []).forEach(function (c) { if (parClient[c.id_client] == null) parClient[c.id_client] = c.id_cycle_com; });
      var idCycle = parClient[idvu] != null ? parClient[idvu] : null;
      var viaCycle = {};
      lies.forEach(function (l) { var cy = parClient[Number(l.id_client)]; if (cy != null) viaCycle[cy] = l; });
      var cycleIds = Object.keys(parClient).map(function (k) { return parClient[k]; });
      try { var lc = await sb.rpc('client_leads_clotures', { p_id_client: idvu, p_cycle_en_cours: idCycle }); state.clos = (lc && !lc.error && Array.isArray(lc.data)) ? lc.data : []; if (site != null && site !== '') state.clos = state.clos.filter(function (l) { return Number(l.id_site) === Number(site); }); } catch (e2) { state.clos = []; }
      if (!cycleIds.length) { state.rows = []; state.loading = false; return; }
      var res = await sb.from('v_contacts_client')
        .select('id_ligne, id_cycle_com, id_user, date_contact, media, sens, statut, contenu_texte, agent, voip_recording_url, voip_summary, voip_duration_seconds, delivery_status, email_subject, email_snippet, email_body_html, email_has_attachments, attachments, canal_contact, resultat, dt_activation, note_chatgpt, origine_echange, vehicule_interet, phone_from')
        .in('id_cycle_com', cycleIds).order('date_contact', { ascending: false });
      if (!res.error) (res.data || []).forEach(function (r) { var l = viaCycle[r.id_cycle_com]; if (l) r.__via = l; });
      if (res.error) throw res.error;
      await window.__odSignRows(sb, res.data || []);
      // Une seule définition du filtre dans ce module : celle exposée plus
      // haut, que la modale de l'Historique utilise aussi. Il en existait
      // une seconde copie ici jusqu'au 23/08/2026, ce qui garantissait à
      // terme une divergence entre l'onglet et la modale.
      state.rows = window.__oropraContactFilter(res.data || []);
      var ids = state.rows.filter(function (r) { return r.media === 'RAPPORT_VENDEUR'; }).map(function (r) { return Number(r.id_ligne); }).filter(Boolean);
      if (ids.length) { try { var rr = await sb.rpc('contacts_rdv_des_rpv', { p_ids: ids }); if (rr && !rr.error && rr.data) Object.assign(window.__rpvRdv, rr.data); } catch (e3) {} }
      state.loading = false;
    } catch (e) { console.error('[contacts]', e); state.err = e.message || String(e); state.loading = false; }
  }

  var STYLE = '<style>#oropra-contacts-root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.ct-wrap{display:flex;flex-direction:column;gap:10px;padding:2px}.ct-msg{text-align:center;padding:44px 20px;color:#7a98c5;font-size:14px}.ct-err{color:#e24b4a}</style>';
  // v15 : échange venu de la fiche liée (société ou interlocuteur).
  function renderItemVia(r) {
    var h = renderItem(r);
    if (!r || !r.__via) return h;
    var lib = (r.__via.nature === 'societe' ? 'Fiche de la société ' : 'Fiche de ') + (r.__via.nom || ('n° ' + r.__via.id_client));
    return '<div style="font-size:11px;font-weight:700;color:#7a98c5;margin:2px 4px -6px;">\u21b3 ' + esc(lib) + '</div>' + h;
  }
  function render() {
    var root = getRoot();
    if (!root) return;
    ctBrancher(root);
    if (state.loading) { root.innerHTML = CT_CSS + '<div class="ct-msg">Chargement des \u00e9changes\u2026</div>'; return; }
    if (state.err) { root.innerHTML = CT_CSS + '<div class="ct-msg ct-err">Erreur : ' + esc(state.err) + '</div>'; return; }
    var clos = state.clos || [], rows = (state.rows || []).slice();
    if (!rows.length && !clos.length) { root.innerHTML = CT_CSS + '<div class="ct-msg">Aucun \u00e9change sur le cycle en cours.</div>'; return; }
    rows.sort(function (a, b) { return ((ctDate(b) || 0) - (ctDate(a) || 0)); });
    var vis = ctVisibles(rows), visClos = ctVisibles(clos);
    var corps = vis.length ? ctFil(vis)
      : '<div class="ct-msg" style="padding:18px 20px">' + (rows.length ? (ui.fam && !ui.fam.length ? 'Aucun m\u00e9dia choisi : cliquez sur une ou plusieurs pastilles.' : 'Aucun \u00e9change ne correspond.') : 'Aucun \u00e9change sur le cycle en cours.') + '</div>';
    var hClos = visClos.length ? '<div class="ct-jour" style="margin-top:22px">Leads cl\u00f4tur\u00e9s (' + visClos.length + ')</div>' + visClos.map(ctRendreLigne).join('') : '';
    root.innerHTML = CT_CSS + ctBarre(rows.concat(clos)) + corps + hClos;
    // Les leads affichés sans leur détail le reçoivent, puis on redessine.
    window.__oropraLeadHydrate(sb, rows.concat(clos), render);
  }

  // surveillance du changement de client (le shell ne détruit plus le panneau)
  if (!window.__contactsWatch) window.__contactsWatch = setInterval(function () {
    var c = currentIdvu(), st = siteCle();
    if (c != null && (c !== state.idvu || st !== state.site)) { state.rows = null; state.clos = []; state.loading = true; state.err = null; state.idvu = c; state.site = st; render(); load().then(render); }
    // REPRISE APRES INVALIDATION EXTERNE (20/10/2026). Un autre module —
    // l'envoi d'un email, d'un SMS — met `rows` a null pour que la
    // timeline se recharge. Sans ce second cas, le panneau restait vide
    // jusqu'a un rafraichissement manuel : le guetteur ne reagissait qu'au
    // changement de client, et le client ne change pas apres un envoi.
    // Pas de render() avant le chargement : la liste precedente reste a
    // l'ecran le temps de la relecture, sans clignotement.
    else if (state.rows == null && !state.loading) { state.loading = true; state.err = null; load().then(render); }
  }, 500);
  if (!getRoot()) return;
  var _cur = currentIdvu();
  var _st = siteCle();
  if (_cur !== state.idvu || _st !== state.site) { state.rows = null; state.clos = []; state.loading = true; state.err = null; state.idvu = _cur; state.site = _st; }
  render();
  if (state.rows == null) { load().then(render); }
}
});
