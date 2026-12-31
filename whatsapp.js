// v22 (31/12/2026) : UN MESSAGE REFUSÉ NE PASSE PLUS POUR DÉLIVRÉ. L'écran
// affichait deux coches pour tout statut autre que « envoyé », y compris
// « échec » : un message refusé par WhatsApp semblait arrivé. Désormais : « Non
// parti » en rouge avec la raison, une coche tant que la livraison n'est pas
// confirmée, deux coches seulement si délivré ou lu. Un message refusé ne
// compte plus comme « déjà envoyé » et ne bloque plus un nouvel essai 24 h.
// v21 (06/11/2026) : PHOTOS À L'ENDROIT. Une photo prise au téléphone porte
// son sens dans ses métadonnées (EXIF) ; WhatsApp les retire à l'envoi et la
// photo arrivait couchée ou à l'envers (démo du 05/11). Avant l'envoi, la
// photo JPEG est redessinée dans le bon sens (et ramenée à 2560 px au plus),
// sans métadonnées. Les autres pièces jointes partent telles quelles.
// v19 (04/11/2026) : numéros WhatsApp de VENDEUR (coexistence : appli WhatsApp
// Business sur le téléphone du vendeur + One Data sur le même numéro).
// - Un vendeur qui a son propre numéro raccordé sur le site sélectionné écrit
//   depuis CE numéro : ses clients reçoivent le message du numéro qu'ils
//   connaissent, et la conversation est la même que sur son téléphone.
// - La conversation affichée est cherchée parmi TOUS les numéros du site
//   (concession + vendeurs) : un chef des ventes voit l'échange d'un vendeur
//   avec son client. Priorité au numéro de l'utilisateur, puis au plus récent.
// - Sans numéro de vendeur raccordé, le comportement est strictement celui de
//   la v18 (numéro de la concession, SITE.Fax).
// v18 (28/10/2026) : modèles de messages (Administration › Modèles de
// messages, module `modeles` chargé à la demande). Bouton « Modèles » dans la
// zone de saisie quand la conversation est ouverte, et lien « Choisir un
// modèle » au-dessus du motif quand seul un message Meta peut partir : le
// texte du modèle devient alors le motif. open({ client, motif, text, idLead }).
// v17 (27/10/2026) : open({ client, motif, text }) pré-remplit le motif du
// message modèle et/ou le texte libre (modèles du lead management).
// v16 (27/10/2026) : champs de saisie en 16 px sur mobile.
// iPhone : un champ dont le texte fait moins de 16 px déclenche un ZOOM
// automatique de Safari au toucher. La page entière devient alors plus grande que
// l'écran : on peut la faire glisser « derrière » la fenêtre, des barres de
// défilement apparaissent, et les bords (avatar, croix, envoi) sont coupés.
// v15 (27/10/2026) : verrou de la page renforcé pour iPhone (body figé).
// v14 (27/10/2026) : même verrou que les SMS — la fiche client ne défile plus
// derrière la fenêtre WhatsApp sur mobile.
// v13 (27/10/2026) : sur mobile (iPhone surtout), la fenêtre prend la largeur de
// la zone visible : l'avatar et la croix ne sont plus coupés.
// v12 (27/10/2026) : sur mobile, toucher la zone de saisie ne fait plus sortir la
// fenêtre de l'écran : le clavier réduit la page (interactive-widget) et la
// fenêtre suit la partie visible, y compris si Chrome fait défiler la page.
// v11 (27/10/2026) : sur mobile, la fenêtre WhatsApp occupe la partie visible
// de l'écran (barres de Chrome et clavier exclus) : saisie et vocal accessibles.
// WHATSAPP (canal) — module One Data (OD.define) v1 (Lot C) — overlay, ctx.tenant/ctx.supabase
// v10 (26/10/2026) : un échec d'envoi (vocal, pièce jointe, texte) ne remplace
// plus le fil de conversation. L'erreur s'affiche dans un bandeau refermable
// sous les messages, avec un libellé compréhensible ; le fil reste lisible.
OD.define('whatsapp', {
  mount(__anchor, ctx) {
  /* ==========================================================================
     OROPRA — WhatsApp UI (façon smartphone)  ·  window.__WA_UI__
     - Se charge UNE fois au on-app-load (comme SMS_UI / VOIP_UI).
     - Crée son root #oropra-wa-ui sur <body> (fenêtre flottante persistante).
     - Fil v_wa_thread_items, temps réel (wa_messages), accusés (last_status).
     - Envoi : wa-send (texte/template), wa-send-attachment (PJ), wa-send-audio.
     - Fenêtre 24h : basée sur wa_conversations.last_inbound_at. Hors 24h ->
       templates (premier_contact / re_engagement_24h).
     - API : window.__WA_UI__ { open, close, minimize, refresh }
     ========================================================================== */

  const SELECTED_CLIENT_VAR_ID = '55490583-c88b-4748-916e-4d203db07742';
  const SELECTED_SITE_VAR_ID = '39fecccf-9296-43b7-b5b6-eadaa928290d';
  const SUPABASE_URL = ctx.tenant.supabase_url;
  const ROOT_ID = 'oropra-wa-ui';
  const WINDOW_MS = 24 * 60 * 60 * 1000;

  const doc = (__anchor.ownerDocument || document);

  // Clavier mobile (27/10/2026) : par défaut, Chrome Android ouvre le clavier
  // PAR-DESSUS la page et la fait défiler pour montrer le champ : les fenêtres
  // fixes (SMS, WhatsApp, e-mail, avis) partaient alors vers le haut, hors de
  // l'écran. « interactive-widget=resizes-content » demande au navigateur de
  // RÉDUIRE la page à la place du clavier : les fenêtres se rétrécissent et
  // restent entières à l'écran. Posé une fois pour toute l'application.
  (function clavierRedimensionne(d) {
    try {
      let m = d.querySelector('meta[name="viewport"]');
      if (!m) { m = d.createElement('meta'); m.name = 'viewport'; m.content = 'width=device-width, initial-scale=1'; d.head.appendChild(m); }
      const c = m.getAttribute('content') || '';
      if (!/interactive-widget/.test(c)) m.setAttribute('content', (c ? c + ', ' : '') + 'interactive-widget=resizes-content');
    } catch (e) { }
  })(doc);
  const win = (wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
  function getRoot() { return doc.getElementById(ROOT_ID); }
  function ensureRoot() { let r = getRoot(); if (!r) { r = doc.createElement('div'); r.id = ROOT_ID; doc.body.appendChild(r); } return r; }
  function sb() { return ctx.supabase; }
  function anonKey() { return ctx.tenant.supabase_anon_key; }
  // Jeton de SESSION pour appeler les edge functions. La cle anon est un JWT
  // valide : la passerelle l'accepte, mais elle est PUBLIQUE (servie dans le
  // bundle a chaque visiteur). L'utiliser ici rendait ces fonctions d'envoi
  // appelables par n'importe qui. Repli sur la cle anon sans session.
  async function authToken() {
    try {
      const { data } = await sb().auth.getSession();
      return (data && data.session && data.session.access_token) || anonKey();
    } catch (e) { return anonKey(); }
  }
  function readVar(id) { try { return wwLib.wwVariable.getValue(id); } catch (e) { return null; } }
  function me() { return (win.oropraUser) || {}; }

  const state = window.__waState || {};
  if (state.open === undefined) state.open = false;
  if (state.minimized === undefined) state.minimized = false;
  if (state.items === undefined) state.items = [];
  if (state.loading === undefined) state.loading = false;
  if (state.error === undefined) state.error = null;
  if (state.input === undefined) state.input = '';
  // Motif du message modèle : la raison réelle pour laquelle le vendeur écrit.
  // Depuis le 09/10/2026 les deux modèles portent un quatrième paramètre libre,
  // et wa-send-text refuse l'envoi s'il est vide.
  if (state.motif === undefined) state.motif = '';
  if (state.sending === undefined) state.sending = false;
  if (state.channel === undefined) state.channel = null;
  if (state.client === undefined) state.client = null;
  if (state.contact === undefined) state.contact = null;
  if (state.conv === undefined) state.conv = null;
  if (state.recording === undefined) state.recording = false;
  if (state.pos === undefined) state.pos = null;
  window.__waState = state;

  /* ---- helpers ---- */
  function esc(s) { if (s == null) return ''; return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function toE164(tel) { const s = String(tel || '').trim(); if (!s) return ''; if (s.startsWith('+33')) return '33' + s.slice(3).replace(/\D/g, ''); if (s.startsWith('33')) return s.replace(/\D/g, ''); const d = s.replace(/\D/g, ''); if (!d) return ''; return '33' + d.replace(/^0/, ''); }
  function clientLabel(c) { if (!c) return 'Client'; const soc = c.idmultivu === 1 || c.idmultivu === '1'; return (soc ? [c.CIVILITE, c.NOM] : [c.CIVILITE, c.PRENOM, c.NOM]).filter(Boolean).join(' ').trim() || 'Client'; }
  function initials(name) { const p = String(name || '').trim().split(/\s+/).filter(Boolean); if (!p.length) return '?'; return ((p[0][0] || '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function fmtTime(d) { const dt = new Date(d); if (isNaN(dt)) return ''; return String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0'); }
  function daySep(d) { const dt = new Date(d); const now = new Date(); const j = new Date(now); const diff = Math.floor((new Date(j.getFullYear(), j.getMonth(), j.getDate()) - new Date(dt.getFullYear(), dt.getMonth(), dt.getDate())) / 86400000); if (diff === 0) return "AUJOURD'HUI"; if (diff === 1) return 'HIER'; const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']; return dt.getDate() + ' ' + MOIS[dt.getMonth()] + ' ' + dt.getFullYear(); }
  function windowOpen() { const li = state.conv && state.conv.last_inbound_at; if (!li) return false; return (Date.now() - new Date(li).getTime()) < WINDOW_MS; }

  /* La balle est-elle dans le camp du client ?
     Fenêtre fermée ET dernier message sortant : on vient d'écrire et personne
     n'a encore répondu. Proposer une relance dans cet état revient à proposer
     de harceler quelqu'un qui n'a pas eu le temps de lire — en plus de coûter
     un message facturé. On n'ouvre la relance qu'une fois la fenêtre de
     politesse écoulée, c'est-à-dire 24 h après notre dernier message.
     Rend null si l'on peut relancer, sinon l'instant du dernier envoi. */
  function estEchec(it) { return !!it && it.direction === 'out' && String(it.last_status || '').toLowerCase() === 'failed'; }

  /* Pourquoi WhatsApp a refusé le message, en clair pour le vendeur. */
  function raisonEchec(it) {
    let p = it && it.status_payload;
    try { if (typeof p === 'string') p = JSON.parse(p); } catch (e) { p = null; }
    const err = p && p.errors && p.errors[0];
    const code = Number(err && err.code) || 0;
    if (code === 131042) return 'la facturation WhatsApp de la concession est à vérifier. Prévenez votre administrateur One Data.';
    if (code === 131026) return 'ce numéro ne peut pas recevoir de message WhatsApp.';
    if (code === 131049 || code === 130472) return 'WhatsApp limite les messages commerciaux vers ce client. Essayez un autre canal.';
    if (code === 131047) return 'le délai de 24 h est dépassé, il faut passer par un modèle.';
    if (code === 131050) return 'ce client ne souhaite plus recevoir de messages commerciaux.';
    return 'WhatsApp l’a refusé' + (code ? ' (code ' + code + ')' : '') + '.';
  }

  /* Aucun message n'est jamais arrivé au client : c'est encore un premier contact. */
  function premierContactAFaire() {
    if (state.conv && state.conv.last_inbound_at) return false;
    return !(state.items || []).some(it => !estEchec(it));
  }

  function enAttenteDuClient() {
    if (!state.conv || windowOpen()) return null;
    const derniers = (state.items || []).filter(it => !estEchec(it));
    const dernier = derniers.length ? derniers[derniers.length - 1] : null;
    if (!dernier || dernier.direction !== 'out') return null;
    const t = new Date(dernier.created_at).getTime();
    if (!isFinite(t)) return null;
    return (Date.now() - t) < WINDOW_MS ? t : null;
  }

  /* Combien de messages modèles sont restés sans réponse ?
     On remonte le fil depuis la fin et on compte les envois consécutifs, en
     s'arrêtant au premier message entrant.

     Ce compteur ne bloque rien et ne décide rien : le jugement du vendeur
     suffit presque toujours. Il rend simplement visible ce qu'il fallait
     deviner en relisant la conversation — et ce qui est en jeu n'est pas sa
     peine mais la note de qualité du NUMÉRO, partagée par toute la
     concession : un client agacé bloque, et le blocage dégrade la
     délivrabilité de tous ses collègues, pas la sienne. */
  function relancesSansReponse() {
    const l = state.items || [];
    let n = 0;
    for (let i = l.length - 1; i >= 0; i--) {
      const it = l[i];
      if (it.direction !== 'out') break;
      if (estEchec(it)) continue;
      let p = it.payload;
      try { if (typeof p === 'string') p = JSON.parse(p); } catch (e) { p = null; }
      if (p && p.send_mode === 'template') n++;
    }
    return n;
  }

  function avisSansReponse() {
    const n = relancesSansReponse();
    if (!n) return '';
    return '<div class="wa-tpl-av">' + n + ' message' + (n > 1 ? 's' : '') +
      ' déjà envoyé' + (n > 1 ? 's' : '') + ' sans réponse de sa part.</div>';
  }

  /* « il y a 3 h », « il y a 12 min » — pour dire depuis quand on attend. */
  function depuis(ms) {
    const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
    if (m < 1) return 'à l’instant';
    if (m < 60) return 'il y a ' + m + ' min';
    const h = Math.round(m / 60);
    return 'il y a ' + h + ' h';
  }

  /* ---- résolution client -> contact -> conversation ---- */
  async function resolve(client) {
    state.contact = null; state.conv = null; state.waBusiness = null;
    const e164 = toE164(client && client.TEl_MOB);
    if (!e164) return;
    // Site SÉLECTIONNÉ dans la topnav (essentiel pour les users multisite) :
    // -> wa_business = SITE.Fax.
    state.waBusiness = null; state.concession = '';
    try {
      const site = readVar(SELECTED_SITE_VAR_ID);
      if (site != null && site !== '') {
        const s = await sb().from('SITE').select('Fax, SITE, AFFAIRE').eq('ID_SITE', Number(site)).maybeSingle();
        if (s.data) {
          if (s.data.Fax != null) state.waBusiness = String(s.data.Fax).replace(/[^\d]/g, '');
          state.concession = s.data.SITE || s.data.AFFAIRE || '';
        }
      }
    } catch (e) { console.warn('[wa] site', e); }
    // Numéros du site (v19) : celui de la concession (SITE.Fax) et ceux des
    // vendeurs raccordés en coexistence. Si l'utilisateur a le sien sur ce
    // site, c'est de lui qu'il écrit.
    state.numerosSite = state.waBusiness ? [state.waBusiness] : [];
    state.numeroPerso = false;
    try {
      const site = readVar(SELECTED_SITE_VAR_ID);
      if (site != null && site !== '') {
        const ns = await sb().from('wa_phone_number_id')
          .select('wa_business, mode, id_user, actif').eq('id_site', Number(site));
        const lignes = (ns.data || []).filter(n => n.actif !== false);
        lignes.forEach(n => { const w = String(n.wa_business); if (state.numerosSite.indexOf(w) < 0) state.numerosSite.push(w); });
        const moi = me().ID_User;
        const perso = lignes.find(n => n.mode === 'coexistence' && moi != null && Number(n.id_user) === Number(moi));
        if (perso) { state.waBusiness = String(perso.wa_business); state.numeroPerso = true; }
      }
    } catch (e) { console.warn('[wa] numéros du site', e); }
    // Le nom de la concession montré au client N'EST PAS le libellé du DMS.
    // « SCEAUX TT92 » est un code interne ; ce que le client doit lire est le
    // nom affiché du compte WhatsApp, « Lexus Sceaux », pour que le message et
    // l'en-tête de sa conversation disent la même chose.
    // `wa-send-text` résout ce nom côté serveur et fait autorité ; on le lit
    // ici UNIQUEMENT pour que l'aperçu montre le vrai message. Table absente
    // ou colonne vide : on garde le libellé du site, exactement comme le
    // serveur retombe dessus.
    try {
      if (state.waBusiness) {
        const n = await sb().from('wa_phone_number_id')
          .select('nom_affiche').eq('wa_business', Number(state.waBusiness)).maybeSingle();
        const nom = n.data && n.data.nom_affiche && String(n.data.nom_affiche).trim();
        if (nom) state.concession = nom;
      }
    } catch (e) { console.warn('[wa] nom affiché', e); }
    try {
      const ct = await sb().from('wa_contacts').select('id, wa_phone_e164, display_name').eq('wa_phone_e164', e164).maybeSingle();
      state.contact = ct.data || null;
    } catch (e) { console.warn('[wa] contact', e); }
    if (state.contact) {
      try {
        // (client + site) => conversations du client sur les numéros du site
        // (concession + vendeurs). Priorité au numéro de l'utilisateur, puis
        // à la plus récente.
        let q = sb().from('wa_conversations')
          .select('id, contact_id, wa_business, last_inbound_at, last_message_at, last_message_preview')
          .eq('contact_id', state.contact.id);
        if (state.numerosSite && state.numerosSite.length) q = q.in('wa_business', state.numerosSite);
        else q = q.not('wa_business', 'is', null);
        const cv = await q.order('last_message_at', { ascending: false, nullsFirst: false }).limit(20);
        const convs = cv.data || [];
        state.conv = convs.find(c => String(c.wa_business) === String(state.waBusiness)) || convs[0] || null;
      } catch (e) { console.warn('[wa] conv', e); }
    }
  }

  async function loadThread() {
    if (!state.conv) { state.items = []; state.itemsConv = null; return; }
    // « Chargement… » seulement à l'ouverture d'une conversation : un accusé
    // (envoyé, délivré, lu) ou un nouveau message rafraîchit le fil en place,
    // sans le vider (recette Team Colin 08/10/2026 : trois clignotements par
    // message envoyé).
    const convId = state.conv.id;
    if (state.itemsConv !== convId) { state.loading = true; render(); }
    try {
      const res = await sb().from('v_wa_thread_items').select('*').eq('conversation_id', convId).order('created_at', { ascending: true });
      if (res.error) throw res.error;
      if (!state.conv || state.conv.id !== convId) return;
      state.items = res.data || [];
      state.itemsConv = convId;
      state.error = null;
    } catch (e) { console.error('[wa] loadThread', e); state.error = e.message || String(e); }
    state.loading = false; render();
    markRead();
  }

  async function markRead() {
    if (!state.conv) return;
    try {
      await fetch(SUPABASE_URL + '/functions/v1/wa-mark-read', {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: anonKey(), Authorization: 'Bearer ' + (await authToken()) },
        body: JSON.stringify({ conversation_id: state.conv.id })
      });
    } catch (e) { /* non bloquant */ }
  }

  function subscribe() {
    if (!state.conv) return;
    try { if (state.channel) sb().removeChannel(state.channel); } catch (e) { }
    let t = null; const reload = () => { clearTimeout(t); t = setTimeout(loadThread, 250); };
    // Un message ENTRANT rouvre la fenêtre de 24 h : on met à jour
    // last_inbound_at sans attendre une réouverture du panneau (recette Team
    // Colin 08/10/2026 : le bandeau « Fenêtre 24h fermée » restait affiché
    // après la réponse du client).
    const onMessage = (p) => {
      const n = p && p.new;
      if (n && n.direction === 'in' && state.conv) {
        const at = n.created_at || new Date().toISOString();
        if (!state.conv.last_inbound_at || new Date(at) > new Date(state.conv.last_inbound_at)) state.conv.last_inbound_at = at;
      }
      reload();
    };
    state.channel = sb().channel('wa_thread_' + state.conv.id)
      // nouveaux messages (entrants/sortants) de la conversation
      .on('postgres_changes', { event: '*', schema: 'public', table: 'wa_messages', filter: 'conversation_id=eq.' + state.conv.id }, onMessage)
      // accusés (sent -> delivered -> read) : ils arrivent dans wa_message_status
      .on('postgres_changes', { event: '*', schema: 'public', table: 'wa_message_status' }, reload)
      .subscribe();
  }

  /* ---- envoi ---- */
  async function sendText() {
    stopDictation();
    const text = (state.input || '').trim();
    if (!text || !state.conv || state.sending) return;
    { const tr = trousRestants(text); if (tr.length) { state.error = 'Complétez avant l’envoi : ' + tr.join(', ') + '.'; render(); return; } }
    state.sending = true; render();
    try {
      const r = await fetch(SUPABASE_URL + '/functions/v1/wa-send-text', {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: anonKey(), Authorization: 'Bearer ' + (await authToken()) },
        body: JSON.stringify({ conversation_id: state.conv.id, to_phone_e164: toE164(state.client && state.client.TEl_MOB), text })
      });
      const j = await r.json().catch(() => ({}));
      if (r.status === 409 || j.error === 'needs_template') { state.sending = false; state.error = null; render(); return; }
      if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
      state.input = ''; state.sending = false; render(); loadThread();
    } catch (e) { console.error('[wa] sendText', e); state.sending = false; state.error = e.message || String(e); render(); }
  }

  async function startFirstContact() {
    if (!state.waBusiness) { state.error = 'Numéro WhatsApp Business du site introuvable (SITE.Fax).'; render(); return; }
    const e164 = toE164(state.client && state.client.TEl_MOB);
    if (!e164) { state.error = 'Le client n\'a pas de numéro mobile.'; render(); return; }
    // Le motif est contrôlé AVANT de créer quoi que ce soit : sans lui l'envoi
    // du modèle échouera, et on aurait laissé derrière soi une conversation
    // vide, rattachée à un cycle, pour rien.
    if (!String(state.motif || '').trim()) {
      state.error = 'Indiquez le motif de votre message avant de l’envoyer.';
      render(); return;
    }
    { const tr = trousRestants(state.motif); if (tr.length) { state.error = 'Complétez le motif avant l’envoi : ' + tr.join(', ') + '.'; render(); return; } }
    if (state.sending) return;
    state.sending = true; state.error = null; render();
    try {
      // 1) contact WhatsApp (upsert par téléphone)
      let contactId = state.contact && state.contact.id;
      if (!contactId) {
        const up = await sb().from('wa_contacts').upsert({ wa_phone_e164: e164, display_name: clientLabel(state.client), updated_at: new Date().toISOString() }, { onConflict: 'wa_phone_e164' }).select('id, wa_phone_e164, display_name').single();
        if (up.error) throw up.error;
        state.contact = up.data; contactId = up.data.id;
      }
      // 2) conversation (client + site) si absente
      const ins = await sb().from('wa_conversations').insert({ contact_id: contactId, wa_business: Number(state.waBusiness) }).select('id, contact_id, wa_business, last_inbound_at, last_message_at, last_message_preview').single();
      if (ins.error) throw ins.error;
      state.conv = ins.data;
      // 3) template premier contact
      state.sending = false;
      await sendTemplate('premier_contact');
      subscribe();
    } catch (e) { console.error('[wa] firstContact', e); state.sending = false; state.error = e.message || String(e); render(); }
  }

  /* ---- les modèles -------------------------------------------------------
     Les quatre paramètres, dans l'ordre attendu par wa-send-text :
       1 le client, 2 le prénom du vendeur, 3 la concession, 4 LE MOTIF.
     Le motif est écrit par le vendeur. Il est obligatoire : un modèle sans
     raison réelle est un message creux, et wa-send-text le refuse. */
  function paramsModele() {
    const u = me();
    return {
      p1: ((state.client && (state.client.PRENOM || state.client.NOM)) || clientLabel(state.client) || 'Bonjour').toString().trim(),
      p2: ((u.prenom || u.nomComplet || u.nom || 'votre conseiller').toString().split(' ')[0] || 'votre conseiller').trim(),
      p3: (state.concession || 'notre concession').toString().trim(),
      p4: String(state.motif || '').trim()
    };
  }

  /* Texte rendu, identique AU CARACTÈRE PRÈS à celui déclaré chez Meta par
     `wa-modeles` et reconstitué par `wa-send-text`. Il sert ici d'aperçu : le
     vendeur lit avant d'envoyer exactement ce que le client va recevoir.
     Toute modification des modèles doit être reportée dans les TROIS. */
  function apercuModele(mode, p) {
    if (mode === 'premier_contact') {
      return 'Bonjour ' + p.p1 + ', ' + p.p2 + ' de ' + p.p3 + ' à votre service. ' + p.p4 +
        ' Je me permets WhatsApp plutôt que le téléphone : vous me répondez quand cela vous arrange, ' +
        'et je peux vous transmettre photos et documents directement. Si vous préférez un autre canal, ' +
        'dites-le-moi simplement.';
    }
    if (mode === 're_engagement_24h') {
      return 'Bonjour ' + p.p1 + ', ' + p.p2 + ' de ' + p.p3 + '. ' + p.p4 +
        ' Dites-moi ce que vous en pensez, je reste à votre disposition.';
    }
    return '';
  }

  /* Les boutons de réponse rapide déclarés chez Meta. Affichés ici en pastilles
     pour que le vendeur sache ce que le client aura sous le pouce. */
  const BOUTONS_MODELE = {
    premier_contact: ['Oui, avec plaisir', 'Non merci'],
    re_engagement_24h: ['Je vous réponds', 'Pas maintenant']
  };

  /* Le bloc d'envoi d'un modèle : le motif, l'aperçu exact de ce que le client
     recevra, les boutons qu'il verra, et l'envoi — bloqué tant que le motif
     est vide. L'aperçu n'est pas un ornement : c'est le seul moyen pour le
     vendeur de voir où sa phrase atterrit dans le modèle, et donc de l'écrire
     pour qu'elle s'y insère. */
  function blocModele(mode, acte, titre, libelleBouton, libelleEnvoi) {
    const p = paramsModele();
    const pret = !!p.p4 && !state.sending;
    const apercu = apercuModele(mode, { p1: p.p1, p2: p.p2, p3: p.p3, p4: p.p4 || '…' });
    const attr = acte ? ' data-act="' + acte + '"' : ' data-tpl="' + mode + '"';
    return '<div class="wa-tpl">' +
      avisSansReponse() +
      '<div class="wa-tpl-t">' + esc(state.sending ? libelleEnvoi : titre) +
        (modelesDispo() && !state.sending ? ' <button class="wa-tpl-mod" data-act="modeles-motif">Choisir un modèle</button>' : '') + '</div>' +
      '<textarea class="wa-tpl-in" data-act="motif" rows="2" placeholder="Ex. : votre Yaris Cross hybride est arrivée, je peux vous la présenter cette semaine.">' + esc(state.motif) + '</textarea>' +
      '<div class="wa-tpl-ap">' + esc(apercu) + '</div>' +
      '<div class="wa-tpl-t" style="margin:0 0 2px">Boutons proposés au client :</div>' +
      '<div class="wa-tpl-bt">' + (BOUTONS_MODELE[mode] || []).map(function (b) {
        return '<span>' + esc(b) + '</span>';
      }).join('') + '</div>' +
      '<button class="wa-tpl-btn"' + attr + (pret ? '' : ' disabled') + '>' + esc(libelleBouton) + '</button>' +
      '</div>';
  }

  async function sendTemplate(mode) {
    if (!state.conv || state.sending) return;
    const p = paramsModele();
    if (!p.p4) {
      state.error = 'Indiquez le motif de votre message avant de l’envoyer.';
      render();
      return;
    }
    { const tr = trousRestants(p.p4); if (tr.length) { state.error = 'Complétez le motif avant l’envoi : ' + tr.join(', ') + '.'; render(); return; } }
    state.sending = true; state.error = null; render();
    try {
      const r = await fetch(SUPABASE_URL + '/functions/v1/wa-send-text', {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: anonKey(), Authorization: 'Bearer ' + (await authToken()) },
        body: JSON.stringify({
          conversation_id: state.conv.id,
          to_phone_e164: toE164(state.client && state.client.TEl_MOB),
          template_mode: mode,
          template_param_1: p.p1, template_param_2: p.p2,
          template_param_3: p.p3, template_param_4: p.p4
        })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error((j.error || '') + ' ' + JSON.stringify(j.details || ''));
      state.motif = '';
      state.sending = false; render(); loadThread();
    } catch (e) { console.error('[wa] sendTemplate', e); state.sending = false; state.error = e.message || String(e); render(); }
  }

  function pickFile() {
    const inp = doc.createElement('input'); inp.type = 'file'; inp.accept = 'image/*,video/*,audio/*,application/pdf,.doc,.docx,.xls,.xlsx';
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (f) sendAttachment(f); };
    inp.click();
  }
  // v21 : remet une photo JPEG dans son sens (EXIF) avant l'envoi.
  function chargerImage(file) {
    return new Promise((ok, ko) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.style.imageOrientation = 'from-image';
      img.onload = () => ok({ img, url });
      img.onerror = () => { URL.revokeObjectURL(url); ko(new Error('image illisible')); };
      img.src = url;
    });
  }
  async function photoALEndroit(file) {
    if (!file || !/^image\/(jpeg|jpg|pjpeg|webp)$/i.test(file.type || '')) return file;
    try {
      let src = null, w = 0, h = 0, libere = null;
      if (typeof createImageBitmap === 'function') {
        try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); w = src.width; h = src.height; libere = () => { try { src.close(); } catch (e) {} }; } catch (e) { src = null; }
      }
      if (!src) { const r = await chargerImage(file); src = r.img; w = r.img.naturalWidth; h = r.img.naturalHeight; libere = () => URL.revokeObjectURL(r.url); }
      if (!w || !h) { if (libere) libere(); return file; }
      const MAX = 2560, k = Math.min(1, MAX / Math.max(w, h));
      const cw = Math.round(w * k), ch = Math.round(h * k);
      const cv = doc.createElement('canvas'); cv.width = cw; cv.height = ch;
      cv.getContext('2d').drawImage(src, 0, 0, cw, ch);
      if (libere) libere();
      const blob = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.88));
      if (!blob) return file;
      const nom = String(file.name || 'photo.jpg').replace(/\.(jpe?g|webp)$/i, '') + '.jpg';
      try { return new File([blob], nom, { type: 'image/jpeg' }); } catch (e) { blob.name = nom; return blob; }
    } catch (e) { console.warn('[wa] photo : envoi sans redressement', e); return file; }
  }

  async function sendAttachment(file) {
    stopDictation();
    if (!state.conv || state.sending) return;
    state.sending = true; render();
    try {
      file = await photoALEndroit(file);
      const fd = new FormData();
      fd.append('conversation_id', state.conv.id);
      fd.append('to_phone_e164', toE164(state.client && state.client.TEl_MOB));
      fd.append('file', file, file.name);
      const r = await fetch(SUPABASE_URL + '/functions/v1/wa-send-attachment', { method: 'POST', headers: { apikey: anonKey(), Authorization: 'Bearer ' + (await authToken()) }, body: fd });
      const j = await r.json().catch(() => ({}));
      if (r.status === 409 || j.error === 'needs_template') { state.sending = false; render(); return; }
      if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
      state.sending = false; render(); loadThread();
    } catch (e) { console.error('[wa] sendAttachment', e); state.sending = false; state.error = e.message || String(e); render(); }
  }

  // ---- dictée vocale (Web Speech API, Chrome) ----
  let recog = null;
  function dictSupported() { return !!(win.SpeechRecognition || win.webkitSpeechRecognition); }
  function stopDictation() { state.dictating = false; state.dictFinal = null; try { if (recog) { recog.onend = null; recog.stop(); } } catch (e) { } recog = null; }
  function toggleDictation() {
    if (state.dictating) { try { recog && recog.stop(); } catch (e) { } return; }
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) { alert('La dictée vocale n\'est pas disponible sur ce navigateur.'); return; }
    recog = new SR();
    recog.lang = 'fr-FR'; recog.interimResults = true; recog.continuous = true;
    const base = state.input ? (state.input.replace(/\s+$/, '') + ' ') : '';
    recog.onresult = (e) => {
      let finalTxt = '', interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalTxt += t; else interim += t;
      }
      if (finalTxt) state.dictFinal = (state.dictFinal || base) + finalTxt + ' ';
      state.input = ((state.dictFinal || base) + interim).replace(/\s+/g, ' ');
      const el = getRoot() && getRoot().querySelector('.wa-inp');
      if (el) { el.value = state.input; el.style.height = 'auto'; el.style.height = Math.min(96, el.scrollHeight) + 'px'; }
      syncSendBtn(getRoot());
    };
    recog.onerror = () => { state.dictating = false; state.dictFinal = null; recog = null; render(); };
    recog.onend = () => { state.dictating = false; state.dictFinal = null; recog = null; render(); };
    state.dictFinal = base; state.dictating = true;
    try { recog.start(); } catch (e) { }
    render();
  }

  let mediaRec = null, mediaChunks = [];
  async function toggleRecord() {
    if (state.recording) { try { mediaRec && mediaRec.stop(); } catch (e) { } return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaChunks = []; mediaRec = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRec.ondataavailable = (e) => { if (e.data.size) mediaChunks.push(e.data); };
      mediaRec.onstop = () => { stream.getTracks().forEach(t => t.stop()); state.recording = false; render(); const blob = new Blob(mediaChunks, { type: 'audio/webm' }); if (blob.size > 1000) sendAudio(blob); };
      mediaRec.start(); state.recording = true; render();
    } catch (e) { console.warn('[wa] micro', e); alert('Micro indisponible'); }
  }
  // Libellé lisible pour le vendeur ; le détail technique reste dans la console.
  function libelleErreur(e) {
    const t = String(e || '');
    if (/unexpected error|HTTP 5\d\d|transcode/i.test(t)) return "Le message n'est pas parti : le serveur WhatsApp a renvoyé une erreur. Réessayez dans un instant ; si cela persiste, signalez-le avec le O.";
    if (/HTTP 4\d\d/i.test(t)) return "Le message n'est pas parti (" + t + "). Signalez-le avec le O.";
    return 'Erreur : ' + t;
  }

  async function sendAudio(blob) {
    stopDictation();
    if (!state.conv) return;
    state.sending = true; render();
    try {
      const fd = new FormData();
      fd.append('conversation_id', state.conv.id);
      fd.append('to_phone_e164', toE164(state.client && state.client.TEl_MOB));
      fd.append('file', blob, 'voice_' + Date.now() + '.webm');
      const r = await fetch(SUPABASE_URL + '/functions/v1/wa-send-audio', { method: 'POST', headers: { apikey: anonKey(), Authorization: 'Bearer ' + (await authToken()) }, body: fd });
      const j = await r.json().catch(() => ({}));
      if (r.status === 409) { state.sending = false; render(); return; }
      if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
      state.sending = false; render(); loadThread();
    } catch (e) { console.error('[wa] sendAudio', e); state.sending = false; state.error = e.message || String(e); render(); }
  }

  /* ---- pieces jointes : URL signees ----
     Le bucket wa-attachments est PRIVE, et c'est voulu : il contient des
     documents de clients. Cote serveur, getPublicUrl() fabriquait pourtant une
     adresse /object/public/... sans jamais echouer ; cette adresse repond
     NoSuchBucket. Resultat : aucune piece jointe -- image, video, vocal ou
     document -- ne s'affichait dans One Data, alors que le client les recevait
     parfaitement. Constate le 06/10/2026.
     On demande donc une URL signee a l'affichage, et on la garde en cache. */
  const attCache = win.__waAttCache || (win.__waAttCache = new Map());
  async function attUrl(id) {
    if (!id) return '';
    const hit = attCache.get(id);
    if (hit && hit.exp > Date.now()) return hit.url;
    try {
      const r = await fetch(SUPABASE_URL + '/functions/v1/wa-attachment-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: anonKey(), Authorization: 'Bearer ' + (await authToken()) },
        body: JSON.stringify({ attachment_id: id })
      });
      const j = await r.json().catch(function () { return null; });
      if (!r.ok || !j || !j.url) return '';
      // On expire 5 min avant le serveur : une URL morte afficherait un lecteur vide.
      const ttl = Math.max(60, (j.expire_dans || 3600) - 300) * 1000;
      attCache.set(id, { url: j.url, exp: Date.now() + ttl });
      return j.url;
    } catch (e) { return ''; }
  }
  async function hydrateAtt(root) {
    const els = Array.prototype.slice.call(root.querySelectorAll('[data-wa-att]'));
    if (!els.length) return;
    const ids = [];
    els.forEach(function (e) { const i = e.getAttribute('data-wa-att'); if (i && ids.indexOf(i) < 0) ids.push(i); });
    const urls = {};
    await Promise.all(ids.map(async function (i) { urls[i] = await attUrl(i); }));
    els.forEach(function (el) {
      const u = urls[el.getAttribute('data-wa-att')];
      el.removeAttribute('data-wa-att');
      if (!u) { el.classList.add('wa-att-ko'); el.setAttribute('title', 'Pièce jointe indisponible'); return; }
      if (el.tagName === 'A') el.setAttribute('href', u); else el.setAttribute('src', u);
    });
  }

  /* ---- rendu d'un message ---- */
  function statusTicks(it) {
    if (it.direction !== 'out') return '';
    const st = (it.last_status || '').toLowerCase();
    if (st === 'failed') return '<span class="wa-ko-t">Non parti</span>';
    const blue = st === 'read' || st === 'played';
    const single = !blue && st !== 'delivered';
    const color = blue ? '#53BDEB' : '#8c9296';
    // coche simple (sent) / double-coche espacée (delivered/read)
    // coches type WhatsApp : 1 coche (sent) / 2 coches décalées (delivered/read)
    const single_svg = '<svg viewBox="0 0 12 10" width="15" height="12" fill="none" stroke="' + color + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5.4l2.6 2.7L9.6 1.6"/></svg>';
    const double_svg = '<svg viewBox="0 0 16 10" width="19" height="12" fill="none" stroke="' + color + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5.4l2.6 2.7L9.6 1.6"/><path d="M5.2 5.4l2.6 2.7L13.8 1.6"/></svg>';
    return '<span class="wa-ticks">' + (single ? single_svg : double_svg) + '</span>';
  }
  /* Pastille de document : l'extension sur fond colore, plutot qu'un meme
     pictogramme pour tous les formats. Couleurs de la charte One Data. */
  /* Couleurs de la charte One Data, une par famille de format. */
  const DOC_COULEURS = {
    pdf: '#e24b4a',
    xls: '#3a8d7b', xlsx: '#3a8d7b', xlsm: '#3a8d7b', csv: '#3a8d7b', ods: '#3a8d7b',
    doc: '#2a5ea9', docx: '#2a5ea9', odt: '#2a5ea9', rtf: '#2a5ea9',
    ppt: '#d2941f', pptx: '#d2941f', odp: '#d2941f',
    zip: '#5a72a0', rar: '#5a72a0', '7z': '#5a72a0',
    txt: '#7a98c5', xml: '#7a98c5', json: '#7a98c5'
  };
  function docExt(a) {
    const n = String(a && a.filename || '');
    const m = n.match(/\.([a-z0-9]{1,5})$/i);
    if (m) return m[1].toLowerCase();
    const mt = String(a && a.mime_type || '').toLowerCase();
    if (mt.indexOf('pdf') >= 0) return 'pdf';
    if (mt.indexOf('spreadsheet') >= 0 || mt.indexOf('excel') >= 0) return 'xlsx';
    if (mt.indexOf('wordprocessing') >= 0 || mt.indexOf('msword') >= 0) return 'docx';
    if (mt.indexOf('presentation') >= 0 || mt.indexOf('powerpoint') >= 0) return 'pptx';
    return '';
  }
  /* Feuille avec coin replie, a la couleur du format, l'extension inscrite
     dessus. Volontairement GENERIQUE : les icones d'Acrobat, Word, Excel et
     PowerPoint sont des marques deposees ; One Data etant vendu a des tiers,
     on ne les embarque pas. Le trombone de email.js et contacts.js ne dit que
     \u00ab piece jointe \u00bb ; ici on veut lire le format d'un coup d'oeil. */
  function docBadge(ext) {
    const c = DOC_COULEURS[ext] || '#7a98c5';
    const t = ext ? ext.toUpperCase().slice(0, 4) : '';
    const taille = t.length >= 4 ? 8 : (t.length === 3 ? 9.5 : 11);
    return '<svg class="wa-doc-ex" viewBox="0 0 32 40" width="28" height="35" aria-hidden="true">' +
      '<path d="M4 3a2 2 0 0 1 2-2h12l10 10v26a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="' + c + '"/>' +
      '<path d="M18 1l10 10h-8a2 2 0 0 1-2-2z" fill="#ffffff" fill-opacity=".42"/>' +
      (t ? '<text x="16" y="29" text-anchor="middle" fill="#ffffff" font-size="' + taille +
           '" font-weight="700" font-family="-apple-system,Segoe UI,Helvetica,Arial,sans-serif" letter-spacing=".3">' +
           esc(t) + '</text>' : '') +
      '</svg>';
  }

  function poids(o) {
    const n = Number(o);
    if (!isFinite(n) || n <= 0) return '';
    if (n < 1024) return n + ' o';
    if (n < 1024 * 1024) return Math.round(n / 1024) + ' Ko';
    return (n / 1048576).toFixed(1).replace('.', ',') + ' Mo';
  }

  function attHtml(it) {
    let atts = it.attachments; try { if (typeof atts === 'string') atts = JSON.parse(atts); } catch (e) { }
    if (!Array.isArray(atts) || !atts.length) return '';
    const a = atts[0];
    const mt = (a.mime_type || a.msg_type || '').toLowerCase();
    const nom = esc(a.filename || 'Document');
    // Aucun src/href ici : hydrateAtt() les posera avec une URL signee.
    // a.public_url n'est volontairement plus lu -- il pointe sur un bucket prive.
    const ex = docExt(a), pds = poids(a.file_size_bytes);
    const corpsDoc = docBadge(ex) + '<span class="wa-doc-tx"><span class="wa-doc-nm">' + nom + '</span>' +
      (pds || ex ? '<span class="wa-doc-sz">' + [ex ? esc(ex.toUpperCase()) : '', pds].filter(Boolean).join(' · ') + '</span>' : '') + '</span>';
    if (!a.id) return '<span class="wa-doc wa-att-ko" title="Pièce jointe sans identifiant">' + corpsDoc + '</span>';
    const d = ' data-wa-att="' + esc(a.id) + '"';
    if (it.msg_type === 'image' || mt.startsWith('image')) return '<a' + d + ' target="_blank" rel="noopener"><img class="wa-media"' + d + ' loading="lazy" alt=""></a>';
    if (it.msg_type === 'video' || mt.startsWith('video')) return '<video class="wa-media"' + d + ' controls preload="metadata"></video>';
    if (it.msg_type === 'audio' || mt.startsWith('audio')) {
      return '<audio class="wa-audio"' + d + ' controls preload="metadata"></audio>' + transcriptionHtml(a);
    }
    return '<a class="wa-doc"' + d + ' target="_blank" rel="noopener">' + corpsDoc + '</a>';
  }
  /* La transcription de la note vocale, sous le lecteur.
     Elle est produite par `wa-transcrire` (Whisper) au moment ou la piece
     arrive, dans les deux sens : on lit donc aussi ce que le vendeur a dit.
     Quatre etats, et chacun dit quelque chose de different -- un silence
     n'est pas une panne, et une transcription qui arrive n'est pas une
     transcription absente. */
  function transcriptionHtml(a) {
    if (!a) return '';
    const st = a.transcription_statut;
    if (st === 'fait' && a.transcription) {
      return '<div class="wa-tr">' + esc(a.transcription) + '</div>';
    }
    if (st === 'en_cours') return '<div class="wa-tr wa-tr-gris">Transcription en cours…</div>';
    if (st === 'vide') return '<div class="wa-tr wa-tr-gris">Pas de parole audible.</div>';
    if (st === 'erreur') return '<div class="wa-tr wa-tr-gris">Transcription indisponible.</div>';
    return '';
  }
  function bubble(it) {
    const out = it.direction === 'out';
    const media = it.attachment_count > 0 || (it.msg_type && it.msg_type !== 'text') ? attHtml(it) : '';
    const isPlaceholder = /^\[(image|video|audio|document)\]$/i.test((it.body_text || '').trim());
    const text = (it.body_text && !isPlaceholder) ? '<div class="wa-txt">' + esc(it.body_text) + '</div>' : '';
    return '<div class="wa-row ' + (out ? 'out' : 'in') + '"><div class="wa-bubble">' + media + text +
      '<span class="wa-meta">' + fmtTime(it.created_at) + statusTicks(it) + '</span>' +
      (estEchec(it) ? '<div class="wa-ko">Message non parti : ' + esc(raisonEchec(it)) + '</div>' : '') +
      '</div></div>';
  }

  /* ---- styles (WhatsApp smartphone) ---- */
  const STYLE = '<style>' +
    '#' + ROOT_ID + '{font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}' +
    '#' + ROOT_ID + ' *{box-sizing:border-box}' +
    '.wa-att-ko{opacity:.45;filter:grayscale(1);cursor:not-allowed}' +
    '.wa-card{position:fixed;left:24px;bottom:24px;width:min(380px,calc(100vw - 32px));height:min(620px,86vh);background:#efeae2;border-radius:14px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 18px 52px rgba(0,0,0,.30);z-index:9990}' +
    '.wa-head{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#075E54;color:#fff;flex:0 0 auto;cursor:move;touch-action:none;user-select:none}' +
    '.wa-ava{width:38px;height:38px;border-radius:50%;background:#ffffff2b;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;flex:0 0 auto}' +
    '.wa-hinfo{flex:1;min-width:0}' +
    '.wa-hname{font-size:15px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.wa-hsub{font-size:12px;color:#cfe9e3;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.wa-hbtn{background:none;border:none;color:#fff;cursor:pointer;padding:6px;display:flex;border-radius:8px}' +
    '.wa-hbtn:hover{background:#ffffff22}' +
    '.wa-body{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px 10px 8px;background-color:#efeae2;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\' viewBox=\'0 0 60 60\'%3E%3Cg fill=\'%23d9d0c6\' fill-opacity=\'0.35\'%3E%3Ccircle cx=\'12\' cy=\'12\' r=\'1.5\'/%3E%3Ccircle cx=\'40\' cy=\'28\' r=\'1.5\'/%3E%3Ccircle cx=\'22\' cy=\'46\' r=\'1.5\'/%3E%3C/g%3E%3C/svg%3E");display:flex;flex-direction:column;gap:2px}' +
    '.wa-daysep{align-self:center;background:#ffffffdd;color:#54656f;font-size:11px;font-weight:600;padding:4px 12px;border-radius:8px;margin:10px 0 6px;box-shadow:0 1px 1px rgba(0,0,0,.06);text-transform:uppercase;letter-spacing:.3px}' +
    '.wa-row{display:flex;margin-top:2px}' +
    '.wa-row.out{justify-content:flex-end}' +
    '.wa-row.in{justify-content:flex-start}' +
    '.wa-bubble{position:relative;max-width:78%;padding:6px 9px 8px;border-radius:9px;font-size:14px;line-height:1.35;color:#111b21;box-shadow:0 1px .5px rgba(0,0,0,.13);word-wrap:break-word}' +
    '.wa-row.out .wa-bubble{background:#d9fdd3;border-top-right-radius:2px}' +
    '.wa-row.in .wa-bubble{background:#fff;border-top-left-radius:2px}' +
    '.wa-txt{white-space:pre-wrap}' +
    '.wa-media{max-width:230px;width:100%;border-radius:7px;display:block;margin-bottom:3px}' +
    '.wa-audio{width:220px;height:38px;margin-bottom:2px;display:block}' +
    '.wa-tr{font-size:12.5px;line-height:1.45;color:#374151;font-style:italic;max-width:230px;' +
      'border-left:2px solid rgba(76,175,125,.35);padding-left:8px;margin:2px 0 3px}' +
    '.wa-tr-gris{color:#9ca3af;font-style:normal}' +
    '.wa-doc{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(76,175,125,.25);background:rgba(76,175,125,.06);border-radius:8px;padding:7px 12px;text-decoration:none;margin-bottom:3px;max-width:100%}' +
    '.wa-doc-ex{flex:0 0 auto;display:block}' +
    '.wa-doc-tx{display:flex;flex-direction:column;gap:1px;min-width:0}' +
    '.wa-doc-nm{font-size:12.5px;color:#374151;word-break:break-word;line-height:1.3}' +
    '.wa-doc-sz{font-size:11px;color:#9ca3af;letter-spacing:.2px}' +
    '.wa-meta{float:right;font-size:10.5px;color:#667781;margin:6px 0 -3px 8px;display:inline-flex;align-items:center;gap:2px}' +
    '.wa-ticks{display:inline-flex}' +
    '.wa-ko-t{color:#c0524f;font-weight:700;margin-left:4px}' +
    '.wa-ko{clear:both;margin-top:6px;padding:7px 9px;border-radius:7px;background:#fdecea;color:#c0524f;font-size:12px;line-height:1.4;font-weight:600}' +
    '.wa-foot{flex:0 0 auto;display:flex;align-items:flex-end;gap:6px;padding:8px 8px;background:#f0f2f5}' +
    '@media(max-width:640px){.wa-head{position:relative;z-index:2}.wa-hbtn{padding:11px;min-width:44px;min-height:44px;justify-content:center;align-items:center}.wa-inp,.wa-tpl-in{font-size:16px}.wa-card{left:0;top:0;right:auto;bottom:auto!important;width:100%;max-width:100%;height:100vh;height:100dvh;border-radius:0}.wa-foot{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}}' +
    '.wa-inp{flex:1;border:none;border-radius:22px;padding:10px 14px;font-size:14px;color:#111b21;outline:none;resize:none;max-height:96px;font-family:inherit;line-height:1.35;background:#fff;box-shadow:0 1px 1px rgba(0,0,0,.06)}' +
    '.wa-fbtn{width:40px;height:40px;border-radius:50%;border:none;background:none;color:#54656f;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:0 0 auto}' +
    '.wa-fbtn:hover{background:#00000010}' +
    '.wa-send{background:#00a884;color:#fff}' +
    '.wa-send:hover{background:#029b7a}' +
    '.wa-rec{background:#e2493f;color:#fff}' +
    '.wa-dict-on{background:#e2493f;color:#fff;animation:wa-pulse 1.1s ease-in-out infinite}' +
    '@keyframes wa-pulse{0%,100%{opacity:1}50%{opacity:.55}}' +
    '.wa-msg{margin:auto;text-align:center;color:#54656f;font-size:13px;padding:24px}' +
    '.wa-banner{background:#fff6d5;border-top:1px solid #f2e6a8;padding:9px 12px;font-size:12px;color:#7a6a1e;text-align:center}' +
    '.wa-tpl{padding:10px 12px;background:#f0f2f5}' +
    '.wa-tpl-t{font-size:12px;color:#54656f;margin-bottom:8px}' +
    '.wa-tpl-mod{border:1px solid #53bda7;background:#fff;color:#1b7a44;border-radius:999px;padding:2px 10px;font-size:11.5px;font-weight:600;cursor:pointer;margin-left:6px;font-family:inherit}' +
    '.wa-tpl-mod:hover{background:#e1f5ee}' +
    '.wa-tpl-btn{width:100%;border:1px solid #c9d3d9;background:#fff;border-radius:10px;padding:9px 12px;font:inherit;font-size:13px;font-weight:600;color:#075E54;cursor:pointer;margin-bottom:7px;text-align:left}' +
    '.wa-tpl-btn:hover:not(:disabled){background:#f6faf9}' +
    '.wa-tpl-btn:disabled{opacity:.45;cursor:default}' +
    '.wa-tpl-in{width:100%;box-sizing:border-box;border:1px solid #c9d3d9;border-radius:10px;padding:8px 10px;' +
      'font:inherit;font-size:13px;color:#374151;background:#fff;resize:vertical;min-height:54px;margin-bottom:7px}' +
    '.wa-tpl-in:focus{outline:none;border-color:#4CAF7D}' +
    '.wa-tpl-ap{font-size:12px;line-height:1.45;color:#54656f;background:#fff;border-left:2px solid #4CAF7D;' +
      'border-radius:0 8px 8px 0;padding:8px 10px;margin-bottom:8px}' +
    '.wa-tpl-ap b{color:#374151;font-weight:600}' +
    '.wa-tpl-bt{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 9px}' +
    '.wa-tpl-av{font-size:11.5px;font-weight:600;line-height:1.4;color:#8a6d1f;background:#fdf3de;' +
      'border:1px solid #f0d9a0;border-radius:8px;padding:6px 9px;margin-bottom:9px}' +
    '.wa-attente{padding:12px;background:#f0f2f5;border-top:1px solid #e2e8ee}' +
    '.wa-attente-t{font-size:13px;font-weight:600;color:#075E54;margin-bottom:3px}' +
    '.wa-attente-s{font-size:11.5px;line-height:1.45;color:#54656f}' +
    '.wa-tpl-bt span{font-size:11.5px;font-weight:600;color:#075E54;background:#e7f3ef;' +
      'border:1px solid #bfe0d4;border-radius:999px;padding:3px 10px}' +
    '.wa-bar{position:fixed;left:24px;bottom:24px;width:min(300px,calc(100vw - 32px));background:#075E54;color:#fff;border-radius:12px;box-shadow:0 12px 34px rgba(0,0,0,.24);z-index:9990;display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer}' +
    '.wa-spin{display:inline-block;width:15px;height:15px;border:2px solid rgba(255,255,255,.5);border-top-color:#fff;border-radius:50%;animation:wa-spin .7s linear infinite}' +
    '@keyframes wa-spin{to{transform:rotate(360deg)}}' +
    '</style>';

  const IC_CLOSE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const IC_MIN = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>';
  const IC_TPL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>';
  const IC_CLIP = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>';
  const IC_MIC = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const IC_DICT = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3M9 20h6"/></svg>';
  const IC_SEND = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>';


  // Verrou du défilement de la page (mobile) : tant qu'une fenêtre de
  // messagerie occupe l'écran, la fiche client derrière ne défile plus. Sans
  // cela, faire glisser le doigt dans un fil vide (ou arrivé en bout) faisait
  // défiler la page en arrière-plan. Verrou partagé entre SMS, WhatsApp et
  // e-mail : la page n'est rendue que lorsque plus aucune fenêtre ne le tient.
  function verrouPage(cle, actif) {
    try {
      const L = win.__odVerrous || (win.__odVerrous = { cles: {}, avant: null });
      if (actif) L.cles[cle] = true; else delete L.cles[cle];
      const h = doc.documentElement, b = doc.body;
      const tenu = Object.keys(L.cles).length > 0;
      if (tenu && !L.avant) {
        // iPhone : overflow:hidden ne suffit pas (Safari fait quand même
        // défiler la page sous le doigt et sous le clavier). On FIGE le body
        // à sa position courante, puis on la restitue à la fermeture.
        const x = win.scrollX || win.pageXOffset || 0, y = win.scrollY || win.pageYOffset || 0;
        L.avant = { x: x, y: y, h: h.style.overflow, b: b.style.overflow, hb: h.style.overscrollBehavior,
                    pos: b.style.position, top: b.style.top, left: b.style.left, w: b.style.width };
        h.style.overflow = 'hidden'; b.style.overflow = 'hidden'; h.style.overscrollBehavior = 'none';
        b.style.position = 'fixed'; b.style.top = (-y) + 'px'; b.style.left = (-x) + 'px'; b.style.width = '100%';
        h.classList.add('od-plein-ecran');
      } else if (!tenu && L.avant) {
        const a = L.avant;
        h.style.overflow = a.h; b.style.overflow = a.b; h.style.overscrollBehavior = a.hb;
        b.style.position = a.pos; b.style.top = a.top; b.style.left = a.left; b.style.width = a.w;
        h.classList.remove('od-plein-ecran');
        L.avant = null;
        try { win.scrollTo(a.x, a.y); } catch (e) { }
      }
    } catch (e) { }
  }
  function render() {
    const root = getRoot(); if (!root) return;
    verrouPage('wa', !!state.open && !state.minimized && estMobile());
    if (!state.open) { root.innerHTML = ''; return; }
    const c = state.client;
    const name = (state.contact && state.contact.display_name) || clientLabel(c);
    const phone = (c && c.TEl_MOB) || '';

    if (state.minimized) {
      root.innerHTML = STYLE + '<div class="wa-bar" data-act="restore"><div class="wa-ava">' + esc(initials(name)) + '</div><div class="wa-hinfo"><div class="wa-hname">' + esc(name) + '</div><div class="wa-hsub">WhatsApp</div></div></div>';
      bind(root); return;
    }

    let bodyHtml;
    if (state.loading) bodyHtml = '<div class="wa-msg">Chargement…</div>';
    else if (!state.conv) bodyHtml = '<div class="wa-msg">Aucune conversation WhatsApp pour ce client.<br><br>Démarre un premier contact via un template ci-dessous.</div>';
    else if (state.error && !state.items.length) bodyHtml = '<div class="wa-msg" style="color:#c0524f">' + esc(libelleErreur(state.error)) + '</div>';
    else if (!state.items.length) bodyHtml = '<div class="wa-msg">Aucun message.</div>';
    else {
      let last = '';
      bodyHtml = state.items.map(it => {
        const d = daySep(it.created_at); let sep = '';
        if (d !== last) { sep = '<div class="wa-daysep">' + d + '</div>'; last = d; }
        return sep + bubble(it);
      }).join('');
      if (state.error) bodyHtml += '<div role="alert" style="position:sticky;bottom:0;margin:10px 4px 2px;padding:9px 34px 9px 12px;border-radius:10px;background:#fdecea;color:#c0524f;font-size:13px;line-height:1.4;font-weight:600">'
        + esc(libelleErreur(state.error))
        + '<button type="button" data-act="clr-err" aria-label="Fermer" style="position:absolute;right:6px;top:6px;width:24px;height:24px;border:0;border-radius:6px;background:transparent;color:#c0524f;font-size:16px;cursor:pointer">×</button></div>';
    }

    const open24 = windowOpen();
    let footHtml;
    if (state.conv && open24) {
      footHtml = '<div class="wa-foot">' +
        (modelesDispo() ? '<button class="wa-fbtn" data-act="modeles" title="Insérer un modèle">' + IC_TPL + '</button>' : '') +
        '<button class="wa-fbtn" data-act="attach" title="Joindre">' + IC_CLIP + '</button>' +
        (dictSupported() ? '<button class="wa-fbtn ' + (state.dictating ? 'wa-dict-on' : '') + '" data-act="dict" title="Dictée vocale">' + IC_DICT + '</button>' : '') +
        '<textarea class="wa-inp" data-act="input" rows="1" placeholder="' + (state.dictating ? 'Parlez…' : 'Message') + '">' + esc(state.input) + '</textarea>' +
        (state.sending ? '<button class="wa-fbtn wa-send"><span class="wa-spin"></span></button>'
          : (state.input.trim() ? '<button class="wa-fbtn wa-send" data-act="send">' + IC_SEND + '</button>'
            : '<button class="wa-fbtn ' + (state.recording ? 'wa-rec' : '') + '" data-act="rec" title="Vocal">' + IC_MIC + '</button>')) +
        '</div>';
    } else if (!state.conv) {
      // aucune conversation -> premier contact (création + template premier_contact)
      footHtml = blocModele('premier_contact', 'firstcontact',
        'Aucune conversation. Pourquoi écrivez-vous à ce client ?',
        '👋 Envoyer le premier contact', 'Démarrage…');
    } else {
      const attente = enAttenteDuClient();
      if (attente !== null) {
        // On a écrit, le client n'a pas encore répondu : rien à composer.
        // Sa réponse rouvrira la fenêtre et rendra la saisie libre.
        const ouvrable = new Date(attente + WINDOW_MS);
        footHtml = '<div class="wa-attente">' +
          avisSansReponse() +
          '<div class="wa-attente-t">Message envoyé ' + esc(depuis(attente)) + '. En attente de sa réponse.</div>' +
          '<div class="wa-attente-s">Dès qu’il répond, vous pourrez écrire librement pendant 24 h. ' +
          'Une relance ne sera possible qu’à partir de ' +
          esc(ouvrable.toLocaleString('fr-FR', { weekday: 'long', hour: '2-digit', minute: '2-digit' })) +
          '.</div></div>';
      } else if (premierContactAFaire()) {
        // Tous nos envois ont été refusés : on retente le premier contact.
        footHtml = blocModele('premier_contact', null,
          (state.items.length ? 'Votre message n’est pas parti. ' : '') + 'Pourquoi écrivez-vous à ce client ?',
          '👋 Envoyer le premier contact', 'Envoi…');
      } else {
        // Fenêtre fermée depuis assez longtemps -> relance possible.
        footHtml = '<div class="wa-banner">Fenêtre 24h fermée — seul un message modèle peut être envoyé.</div>' +
          blocModele('re_engagement_24h', null,
            'Fenêtre fermée. Pourquoi relancez-vous ce client ?',
            '🔄 Envoyer la relance', 'Envoi…');
      }
    }

    const sub = open24 ? 'en ligne · WhatsApp' : (phone || 'WhatsApp');
    root.innerHTML = STYLE + '<div class="wa-card">' +
      '<div class="wa-head"><div class="wa-ava">' + esc(initials(name)) + '</div>' +
      '<div class="wa-hinfo"><div class="wa-hname">' + esc(name) + '</div><div class="wa-hsub">' + esc(sub) + '</div></div>' +
      '<button class="wa-hbtn" data-act="minimize" title="Réduire">' + IC_MIN + '</button>' +
      '<button class="wa-hbtn" data-act="close" title="Fermer">' + IC_CLOSE + '</button></div>' +
      '<div class="wa-body" data-act="scroll">' + bodyHtml + '</div>' + footHtml + '</div>';
    bind(root);
    applyPos(root); makeDraggable(root);
    const body = root.querySelector('.wa-body'); if (body) body.scrollTop = body.scrollHeight;
    // Une image ou une vidéo prend sa hauteur une fois chargée, après le
    // défilement ci-dessus : on redescend si l'on était en bas du fil.
    if (body) body.querySelectorAll('img.wa-media, video.wa-media').forEach(m => {
      m.addEventListener(m.tagName === 'IMG' ? 'load' : 'loadedmetadata', () => {
        const avant = body.scrollHeight - m.offsetHeight;
        if (avant - body.scrollTop - body.clientHeight < 80) body.scrollTop = body.scrollHeight;
      }, { once: true });
    });
    hydrateAtt(root);
  }

  // Mobile (v11) : plein écran sur la partie VISIBLE de l'écran (barres de
  // Chrome et clavier exclus), via visualViewport.
  function estMobile() { return (win.innerWidth || 1024) <= 640; }
  function ajusterMobile(root) {
    const card = root.querySelector('.wa-card'); if (!card) return;
    if (!estMobile()) { card.style.height = ''; card.style.width = ''; return; }
    const vv = win.visualViewport;
    // Largeur ET position prises sur la zone visible : sur iPhone, 100vw et
    // left:0/right:0 suivent la page entière, plus large que l'écran si un
    // contenu déborde — avatar et croix sortaient alors de chaque côté.
    card.style.left = (vv ? Math.round(vv.offsetLeft) : 0) + 'px'; card.style.top = (vv ? Math.round(vv.offsetTop) : 0) + 'px';
    card.style.right = 'auto'; card.style.bottom = 'auto';
    card.style.width = Math.round(vv ? vv.width : (doc.documentElement.clientWidth || win.innerWidth)) + 'px';
    card.style.height = Math.round(vv ? vv.height : win.innerHeight) + 'px';
  }
  if (!win.__waVV) {
    win.__waVV = true;
    const relancer = () => { const r = doc.getElementById && doc.getElementById('oropra-wa-ui'); if (r) ajusterMobile(r); };
    try { if (win.visualViewport) { win.visualViewport.addEventListener('resize', relancer); win.visualViewport.addEventListener('scroll', relancer); } } catch (e) { }
    win.addEventListener('resize', relancer);
  }
  function applyPos(root) {
    if (estMobile()) { ajusterMobile(root); return; }
    const card = root.querySelector('.wa-card'); if (!card || !state.pos) return;
    const w = card.offsetWidth || 360, h = card.offsetHeight || 600, vw = win.innerWidth, vh = win.innerHeight;
    const l = Math.max(6, Math.min(state.pos.left, vw - w - 6));
    const t = Math.max(6, Math.min(state.pos.top, vh - h - 6));
    card.style.left = l + 'px'; card.style.top = t + 'px'; card.style.right = 'auto'; card.style.bottom = 'auto';
  }
  function makeDraggable(root) {
    const card = root.querySelector('.wa-card'), head = root.querySelector('.wa-head');
    if (!card || !head) return;
    let sx = 0, sy = 0, sl = 0, st = 0, dragging = false;
    head.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.wa-hbtn')) return;   // pas sur les boutons réduire/fermer
      dragging = true; try { head.setPointerCapture(e.pointerId); } catch (x) { }
      const r = card.getBoundingClientRect();
      card.style.left = r.left + 'px'; card.style.top = r.top + 'px'; card.style.right = 'auto'; card.style.bottom = 'auto';
      sx = e.clientX; sy = e.clientY; sl = r.left; st = r.top; e.preventDefault();
    });
    head.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const w = card.offsetWidth, h = card.offsetHeight, vw = win.innerWidth, vh = win.innerHeight;
      let nl = Math.max(6, Math.min(sl + (e.clientX - sx), vw - w - 6));
      let nt = Math.max(6, Math.min(st + (e.clientY - sy), vh - h - 6));
      card.style.left = nl + 'px'; card.style.top = nt + 'px';
    });
    const end = (e) => { if (!dragging) return; dragging = false; try { head.releasePointerCapture(e.pointerId); } catch (x) { } state.pos = { left: parseInt(card.style.left, 10), top: parseInt(card.style.top, 10) }; };
    head.addEventListener('pointerup', end);
    head.addEventListener('pointercancel', end);
  }

  function syncSendBtn(root) {
    const holder = root.querySelector('.wa-foot'); if (!holder) return;
    const cur = holder.querySelector('[data-act="send"], [data-act="rec"]');
    const wantSend = !!state.input.trim();
    const isSend = cur && cur.getAttribute('data-act') === 'send';
    if (state.sending) return;
    if (wantSend === isSend) return;
    const btn = doc.createElement('button');
    btn.className = 'wa-fbtn ' + (wantSend ? 'wa-send' : '');
    btn.setAttribute('data-act', wantSend ? 'send' : 'rec');
    btn.title = wantSend ? 'Envoyer' : 'Vocal';
    btn.innerHTML = wantSend ? IC_SEND : IC_MIC;
    btn.onclick = wantSend ? sendText : toggleRecord;
    if (cur) cur.replaceWith(btn); else holder.appendChild(btn);
  }

  function bind(root) {
    root.querySelectorAll('[data-act]').forEach(el => {
      const a = el.getAttribute('data-act');
      if (a === 'close') el.onclick = () => api.close();
      else if (a === 'minimize') el.onclick = () => api.minimize();
      else if (a === 'restore') el.onclick = () => { state.minimized = false; render(); };
      else if (a === 'send') el.onclick = sendText;
      else if (a === 'clr-err') el.onclick = () => { state.error = null; render(); };
      else if (a === 'attach') el.onclick = pickFile;
      else if (a === 'modeles') el.onclick = () => choisirModele(false);
      else if (a === 'modeles-motif') el.onclick = () => choisirModele(true);
      else if (a === 'rec') el.onclick = toggleRecord;
      else if (a === 'dict') el.onclick = toggleDictation;
      else if (a === 'firstcontact') el.onclick = startFirstContact;
      else if (a === 'motif') {
        el.oninput = (e) => {
          state.motif = e.target.value;
          // Surtout PAS de render() ici : recréer le textarea ferait perdre le
          // focus et la position du curseur à chaque frappe. On met l'aperçu
          // et le bouton à jour en place, comme le fait syncSendBtn pour la
          // zone de saisie ordinaire.
          const bloc = el.closest('.wa-tpl');
          if (!bloc) return;
          const btn = bloc.querySelector('.wa-tpl-btn');
          const ap = bloc.querySelector('.wa-tpl-ap');
          const mode = btn && (btn.getAttribute('data-tpl') ||
            (btn.getAttribute('data-act') === 'firstcontact' ? 'premier_contact' : ''));
          const p = paramsModele();
          if (ap && mode) ap.textContent = apercuModele(mode, { p1: p.p1, p2: p.p2, p3: p.p3, p4: p.p4 || '…' });
          if (btn) btn.disabled = !p.p4 || !!state.sending;
        };
      }
      else if (a === 'input') {
        el.oninput = (e) => {
          state.input = e.target.value;
          e.target.style.height = 'auto'; e.target.style.height = Math.min(96, e.target.scrollHeight) + 'px';
          // échange bouton micro <-> envoi SANS recréer le textarea (sinon perte de focus)
          syncSendBtn(root);
        };
        el.onkeydown = (e) => {
          if (state.dictating) { stopDictation(); render(); }
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendText(); }
        };
        el.onmousedown = () => { if (state.dictating) { stopDictation(); render(); } };
      }
    });
    root.querySelectorAll('[data-tpl]').forEach(el => { el.onclick = () => sendTemplate(el.getAttribute('data-tpl')); });
  }

  /* ---- Modèles de messages (v18) ---- */
  function odGlobal() { return win.OD || window.OD || null; }
  function modelesDispo() { const o = odGlobal(); return !!(win.__OD_MODELES__ || window.__OD_MODELES__ || (o && o.manifest && o.manifest.modeles && o.manifest.modeles.cdn_url)); }
  function chargerModeles() {
    const api = win.__OD_MODELES__ || window.__OD_MODELES__;
    if (api) return Promise.resolve(api);
    const o = odGlobal(), e = o && o.manifest && o.manifest.modeles;
    if (!e || !e.cdn_url) return Promise.resolve(null);
    if (!window.__odModelesP) window.__odModelesP = new Promise((res) => {
      const s = document.createElement('script'); s.src = e.cdn_url; s.async = true;
      s.onload = () => res(window.__OD_MODELES__ || win.__OD_MODELES__ || null);
      s.onerror = () => { window.__odModelesP = null; res(null); };
      document.head.appendChild(s);
    });
    return window.__odModelesP;
  }
  function trousRestants(t) { return (state.trous || []).filter((l) => String(t || '').indexOf('[' + l + ']') !== -1); }
  // motif = true : le texte remplit le motif du message Meta (fenêtre fermée)
  async function choisirModele(motif) {
    try { stopDictation(); } catch (e) { }
    const api = await chargerModeles();
    if (!api) { state.error = 'Les modèles de messages ne sont pas disponibles.'; render(); return; }
    const c = state.client || {};
    let site = null; try { site = readVar(SELECTED_SITE_VAR_ID); } catch (e) { }
    const m = await api.choisir({ canal: 'whatsapp', motif: !!motif, idClient: c.IDVu, idLead: state.idLead, idSite: site, contexte: state.idLead ? 'lead' : 'client', doc: doc });
    if (!m) return;
    const txt = String(m.corps || '').replace(/[\r\n\t]+/g, ' ').trim();
    if (motif) state.motif = txt; else state.input = txt;
    state.trous = m.manquantes || []; state.error = null;
    render();
    const sel = getRoot && getRoot() ? getRoot().querySelector(motif ? '[data-act="motif"]' : '[data-act="input"]') : null;
    if (sel) { sel.focus(); const i = sel.value.indexOf('['); try { if (state.trous.length && i >= 0) sel.setSelectionRange(i, sel.value.indexOf(']', i) + 1); else sel.setSelectionRange(sel.value.length, sel.value.length); } catch (e) { } }
  }

  /* ---- API ---- */
  const api = {
    open: async (opts) => {
      const c = (opts && opts.client) || readVar(SELECTED_CLIENT_VAR_ID) || {};
      state.client = c; state.open = true; state.minimized = false; state.error = null; state.items = [];
      if (opts && typeof opts.motif === 'string') state.motif = opts.motif;
      state.idLead = (opts && (opts.idLead || opts.lead)) || null;
      state.trous = (opts && opts.trous) || [];
      if (opts && typeof opts.text === 'string') state.input = opts.text;
      ensureRoot(); render();
      await resolve(c);
      render();
      if (state.conv) { await loadThread(); subscribe(); }
    },
    close: () => { state.open = false; try { if (state.channel) sb().removeChannel(state.channel); } catch (e) { } state.channel = null; render(); },
    minimize: () => { state.minimized = true; render(); },
    refresh: () => { if (state.open && state.conv) loadThread(); }
  };
  window.__WA_UI__ = api;
}
});
