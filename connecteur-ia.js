// ============================================================================
//  CONNECTEUR IA — module One Data (OD.define)  v3 (02/12/2026)
//  v3 : jetons API (odapi_) en plus des jetons MCP — choix du type à la
//       création, droit « créer des leads », badge de type dans la liste,
//       guide de l'API (adresse, exemple, lien vers la documentation).
//  v2 : numéros visibles dans la liste « Brancher votre assistant » (la démo
//  du site remettait le style des listes à zéro).
// ----------------------------------------------------------------------------
//  Panneau « Connecteur IA » : l'utilisateur crée, voit et révoque ses jetons
//  MCP pour brancher son propre assistant IA (Claude, ChatGPT…) sur One Data,
//  en lecture seule et dans son périmètre (edge function mcp).
//
//  Module AMBIANT (ancre posée par le socle v32, aucune ancre WeWeb) : il
//  ajoute l'entrée « Connecteur IA » au menu de l'avatar de la barre du haut,
//  quelle que soit la version de topnav (il ne s'appuie que sur le gabarit
//  commun .od-user .od-drop), et la remet si la barre se redessine.
//
//  Ne s'affiche que si la base répond oui (RPC mcp_etat : MCP ou API activé
//  pour le groupe dans app_settings.mcp_actif / api_actif ET profil
//  autorisé). Sur un tenant sans la migration MCP, la RPC échoue : rien ne
//  s'affiche.
//
//  RPC utilisées : mcp_etat, mcp_jetons_lister, mcp_jeton_creer,
//  api_jeton_creer, mcp_jeton_revoquer (migrations 20261201200000,
//  20261201230000 et 20261202100000).
//  API exposée : window.odConnecteurIA.ouvrir()
// ============================================================================
OD.define('connecteur-ia', {
  async mount(el, ctx) {
    const FW = (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window;
    const DOC = (window.wwLib && wwLib.getFrontDocument && wwLib.getFrontDocument()) || document;
    const sb = ctx.supabase;
    const tenant = ctx.tenant || {};
    const URL_MCP = String(tenant.supabase_url || '').replace(/\/+$/, '') + '/functions/v1/mcp';
    const URL_API = String(tenant.supabase_url || '').replace(/\/+$/, '') + '/functions/v1/api/v1';
    const URL_DOC = 'https://www.one-data.fr/developpeurs';
    const etatGlobal = FW.__odConnecteurIA || (FW.__odConnecteurIA = { etat: { actif: false }, cle: null, enCours: null, observateur: null });
    const mcpOuvert = () => !!etatGlobal.etat.actif;
    const apiOuverte = () => !!etatGlobal.etat.api_actif;
    const autorise = () => !!((mcpOuvert() || apiOuverte()) && etatGlobal.etat.autorise && tenant.supabase_url);

    // ------------------------------------------------------------ état serveur
    // Le module ambiant est monté une seule fois, parfois dès la page de
    // connexion. On redemande donc l'état à chaque changement d'utilisateur
    // (connexion, déconnexion, autre compte), repéré par l'observateur.
    const cleUtilisateur = () => {
      let u = null;
      try { u = (typeof OD !== 'undefined' && OD.getUser) ? OD.getUser() : null; } catch (e) { u = null; }
      u = u || {};
      return String(u.auth_uid || u.ID_User || u.id_user || '');
    };
    async function synchroniser() {
      const cle = cleUtilisateur();
      if (cle === etatGlobal.cle) { if (autorise()) poserEntree(); return; }
      if (etatGlobal.enCours) return;
      etatGlobal.enCours = (async () => {
        let etat = { actif: false };
        if (cle) {
          try {
            const { data, error } = await sb.rpc('mcp_etat');
            if (!error && data) etat = data;
          } catch (e) { /* tenant sans la migration MCP : rien ne s'affiche */ }
        }
        etatGlobal.etat = etat;
        etatGlobal.cle = cle;
      })();
      try { await etatGlobal.enCours; } finally { etatGlobal.enCours = null; }
      if (autorise()) poserEntree();
      else DOC.querySelectorAll('[data-od-cia]').forEach((n) => n.remove());
    }

    // ------------------------------------------------------------ outils
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const date = (v) => { if (!v) return '—'; try { return new Date(v).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }); } catch (e) { return '—'; } };
    const quand = (v) => { if (!v) return 'jamais'; try { const d = new Date(v); return d.toLocaleDateString('fr-FR') + ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return '—'; } };
    const copier = async (texte) => {
      try { await FW.navigator.clipboard.writeText(texte); return true; } catch (e) { /* repli ci-dessous */ }
      try {
        const t = DOC.createElement('textarea'); t.value = texte; t.style.position = 'fixed'; t.style.opacity = '0';
        DOC.body.appendChild(t); t.select(); const ok = DOC.execCommand('copy'); t.remove(); return ok;
      } catch (e) { return false; }
    };
    const messageErreur = (e) => {
      const m = String((e && (e.message || e.details)) || e || '').trim();
      return m || 'Une erreur est survenue.';
    };

    // ------------------------------------------------------------ styles (charte One Data)
    if (!DOC.getElementById('odcia-css')) {
      const st = DOC.createElement('style'); st.id = 'odcia-css';
      st.textContent = `
.odcia-bg{position:fixed;inset:0;background:rgba(31,74,133,.45);z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;font-family:inherit}
.odcia{background:#fff;border-radius:16px;width:680px;max-width:100%;max-height:calc(100vh - 36px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(31,74,133,.3);color:#1F4A85}
.odcia-head{background:#2a5ea9;color:#fff;padding:18px 20px;display:flex;align-items:flex-start;gap:14px;position:relative}
.odcia-ico{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.odcia-ico svg{width:22px;height:22px}
.odcia-t{font-size:18px;font-weight:700;line-height:1.2}
.odcia-st{font-size:13px;opacity:.9;margin-top:4px;line-height:1.4}
.odcia-x{position:absolute;top:10px;right:12px;background:none;border:none;color:#fff;font-size:24px;line-height:1;cursor:pointer;opacity:.85}
.odcia-x:hover{opacity:1}
.odcia-body{padding:18px 20px;overflow-y:auto;display:flex;flex-direction:column;gap:18px}
.odcia-sec h4{margin:0 0 10px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#2a5ea9}
.odcia-form{display:flex;gap:8px;flex-wrap:wrap}
.odcia-form input,.odcia-form select{border:1px solid #d5e0ef;border-radius:10px;padding:9px 12px;font-size:14px;color:#1F4A85;font-family:inherit;background:#fff}
.odcia-form input{flex:1 1 220px;min-width:0}
.odcia-form input:focus,.odcia-form select:focus{outline:none;border-color:#2a5ea9;box-shadow:0 0 0 3px rgba(42,94,169,.15)}
.odcia-btn{border:none;border-radius:10px;padding:9px 16px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;background:#2a5ea9;color:#fff;white-space:nowrap}
.odcia-btn:hover{background:#1F4A85}
.odcia-btn[disabled]{opacity:.55;cursor:default}
.odcia-btn.sec{background:#eef3fa;color:#1F4A85}
.odcia-btn.sec:hover{background:#e1eaf6}
.odcia-btn.dgr{background:#fcebeb;color:#c23b3a}
.odcia-btn.dgr:hover{background:#f8dada}
.odcia-btn.dgr.conf{background:#e24b4a;color:#fff}
.odcia-btn.pt{padding:6px 10px;font-size:12.5px}
.odcia-new{border:1px solid #bfe3cf;background:#eef9f2;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:10px}
.odcia-new b{color:#1d7a46}
.odcia-jeton{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;background:#fff;border:1px dashed #8cc9a6;border-radius:8px;padding:9px 10px;word-break:break-all;color:#1F4A85;user-select:all}
.odcia-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.odcia-warn{font-size:12.5px;color:#9a5a12}
.odcia-guide{font-size:13px;line-height:1.55;background:#f5f8fc;border-radius:12px;padding:12px 14px}
.odcia-guide ol{margin:6px 0 0;padding-left:22px;list-style:decimal outside}
.odcia-guide li{display:list-item;list-style:inherit;margin:2px 0}
.odcia-guide code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;background:#e8eef7;border-radius:5px;padding:1px 5px;word-break:break-all}
.odcia-tab{width:100%;border-collapse:collapse;font-size:13px}
.odcia-tab th{text-align:left;font-weight:600;color:#5a7aa6;font-size:12px;padding:6px 8px;border-bottom:1px solid #e8eef7}
.odcia-tab td{padding:8px;border-bottom:1px solid #f0f4fa;vertical-align:middle}
.odcia-tab tr.off td{color:#93a7c4}
.odcia-pref{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}
.odcia-badge{display:inline-block;font-size:11.5px;font-weight:600;border-radius:999px;padding:2px 8px}
.odcia-badge.on{background:#e4f5ec;color:#1d7a46}
.odcia-badge.off{background:#f0f4fa;color:#7a90b0}
.odcia-vide{font-size:13px;color:#7a90b0;font-style:italic}
.odcia-err{font-size:13px;color:#c23b3a;background:#fcebeb;border-radius:10px;padding:9px 12px}
.odcia-foot{padding:12px 20px;border-top:1px solid #f0f4fa;font-size:12px;color:#5a7aa6;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}
.odcia-foot a{color:#2a5ea9}
.odcia-scroll{overflow-x:auto}
.odcia-seg{display:inline-flex;background:#eef3fa;border-radius:10px;padding:3px;gap:3px;margin-bottom:10px}
.odcia-seg button{border:none;background:none;border-radius:8px;padding:7px 14px;font-size:13.5px;font-weight:600;color:#5a7aa6;cursor:pointer;font-family:inherit}
.odcia-seg button.on{background:#fff;color:#1F4A85;box-shadow:0 1px 3px rgba(31,74,133,.15)}
.odcia-aide{font-size:12.5px;color:#5a7aa6;margin:-2px 0 10px;line-height:1.45}
.odcia-case{display:flex;align-items:flex-start;gap:8px;font-size:13px;margin-top:10px;cursor:pointer;line-height:1.4}
.odcia-case input{margin-top:2px;accent-color:#2a5ea9}
.odcia-badge.mcp{background:#eef3fa;color:#2a5ea9}
.odcia-badge.api{background:#fff3e0;color:#9a5a12}
.odcia-badge.lead{background:#e4f5ec;color:#1d7a46;margin-left:4px}
.odcia-guide pre{margin:8px 0 0;background:#1F4A85;color:#eef3fa;border-radius:8px;padding:10px 12px;font-size:12px;line-height:1.5;overflow-x:auto;white-space:pre}
@media (max-width:560px){
  .odcia-bg{padding:0;align-items:stretch}
  .odcia{border-radius:0;max-height:100vh;height:100%}
  .odcia-tab .m{display:none}
}`;
      DOC.head.appendChild(st);
    }

    const ICONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>';

    // ------------------------------------------------------------ fenêtre
    function ouvrir() {
      if (!autorise()) return;
      const exist = DOC.querySelector('.odcia-bg'); if (exist) exist.remove();
      const bg = DOC.createElement('div'); bg.className = 'odcia-bg';
      let mode = mcpOuvert() ? 'mcp' : 'api';
      const deuxTypes = mcpOuvert() && apiOuverte();
      bg.innerHTML =
        '<div class="odcia" role="dialog" aria-modal="true" aria-label="Connecteur IA">' +
          '<div class="odcia-head"><span class="odcia-ico">' + ICONE + '</span>' +
            '<div><div class="odcia-t">Connecteur IA</div>' +
            '<div class="odcia-st">Branchez votre assistant IA (Claude, ChatGPT…) ou un logiciel tiers (API) sur One Data : l\'accès se fait toujours dans votre périmètre, avec vos droits.</div></div>' +
            '<button class="odcia-x" data-fermer aria-label="Fermer">×</button></div>' +
          '<div class="odcia-body">' +
            '<div class="odcia-sec"><h4>Créer un jeton</h4>' +
              (deuxTypes ? '<div class="odcia-seg" role="tablist"><button data-mode="mcp">Assistant IA (MCP)</button><button data-mode="api">API (logiciel tiers)</button></div>' : '') +
              '<div class="odcia-aide" data-aide></div>' +
              '<div class="odcia-form">' +
                '<input type="text" maxlength="60" placeholder="Nom du jeton (ex. Claude sur mon ordinateur)" data-libelle>' +
                '<select data-duree><option value="30">30 jours</option><option value="90" selected>90 jours</option><option value="365">1 an</option></select>' +
                '<button class="odcia-btn" data-creer>Créer le jeton</button>' +
              '</div>' +
              '<label class="odcia-case" data-zone-leads hidden><input type="checkbox" data-leads><span><b>Autoriser la création de leads</b> (POST /v1/leads) — pour un site web, un portail ou un outil marketing qui doit déposer des demandes dans One Data. Sans cette case, le jeton lit seulement.</span></label>' +
              '<div data-nouveau></div></div>' +
            '<div class="odcia-sec"><h4>' + (etatGlobal.etat.administrateur ? 'Jetons du groupe' : 'Mes jetons') + '</h4><div data-liste><div class="odcia-vide">Chargement…</div></div></div>' +
            '<div class="odcia-sec"><h4 data-titre-guide></h4><div class="odcia-guide" data-guide></div></div>' +
          '</div>' +
          '<div class="odcia-foot"><span data-pied></span>' +
            '<a href="mailto:support@one-data.fr">support@one-data.fr</a></div>' +
        '</div>';
      const fermer = () => { bg.remove(); DOC.removeEventListener('keydown', echap); };
      const echap = (e) => { if (e.key === 'Escape') fermer(); };
      bg.addEventListener('mousedown', (e) => { if (e.target === bg) fermer(); });
      bg.querySelector('[data-fermer]').addEventListener('click', fermer);
      DOC.addEventListener('keydown', echap);
      DOC.body.appendChild(bg);

      const zoneListe = bg.querySelector('[data-liste]');
      const zoneNouveau = bg.querySelector('[data-nouveau]');
      const btnCreer = bg.querySelector('[data-creer]');
      const champLibelle = bg.querySelector('[data-libelle]');
      const champDuree = bg.querySelector('[data-duree]');
      const zoneLeads = bg.querySelector('[data-zone-leads]');
      const caseLeads = bg.querySelector('[data-leads]');

      const GUIDE_MCP =
        '<b>Claude</b> (claude.ai ou application) :' +
        '<ol>' +
          '<li>Ouvrez <b>Customize › Connectors</b> (ou <b>Paramètres › Connecteurs</b>) puis <b>Ajouter un connecteur personnalisé</b>.</li>' +
          '<li>Nom : <code>One Data</code> — URL : <code>' + esc(URL_MCP) + '</code></li>' +
          '<li>Connexion : cochez <b>Aucune connexion</b>, puis ajoutez l\'en-tête de requête <code>Authorization</code> avec la valeur <code>Bearer</code> suivie d\'un espace et de votre jeton.</li>' +
          '<li>Si l\'en-tête est refusé : utilisez plutôt l\'<b>URL complète</b> (bouton « Copier l\'URL complète » après la création), sans en-tête.</li>' +
        '</ol>' +
        '<div style="margin-top:8px"><b>Autres assistants compatibles MCP</b> (ChatGPT, Mistral, Cursor…) : même URL, avec l\'en-tête <code>Authorization: Bearer &lt;jeton&gt;</code> ou l\'URL complète.</div>';
      const GUIDE_API =
        'Adresse de l\'API : <code>' + esc(URL_API) + '</code>' +
        '<ol>' +
          '<li>Transmettez le jeton à l\'éditeur ou au service informatique qui fait l\'intégration, par un canal sûr.</li>' +
          '<li>Chaque appel porte l\'en-tête <code>Authorization: Bearer &lt;jeton&gt;</code>.</li>' +
          '<li>Toute la documentation (ressources, filtres, création de leads, erreurs) : <a href="' + URL_DOC + '" target="_blank" rel="noopener">one-data.fr/developpeurs</a>.</li>' +
        '</ol>' +
        '<pre>curl ' + esc(URL_API) + '/stock/vo?limite=5 \\\n  -H "Authorization: Bearer odapi_…"</pre>';

      function appliquerMode() {
        bg.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.getAttribute('data-mode') === mode));
        bg.querySelector('[data-aide]').textContent = mode === 'mcp'
          ? 'Jeton pour un assistant IA compatible MCP (Claude, ChatGPT…) : lecture seule.'
          : 'Jeton pour un logiciel tiers (site web, portail, outil marketing, DMS…) qui appelle l\'API One Data.';
        champLibelle.placeholder = mode === 'mcp' ? 'Nom du jeton (ex. Claude sur mon ordinateur)' : 'Nom du jeton (ex. Site web du groupe)';
        zoneLeads.hidden = !(mode === 'api' && etatGlobal.etat.peut_creer_leads);
        if (zoneLeads.hidden) caseLeads.checked = false;
        bg.querySelector('[data-titre-guide]').textContent = mode === 'mcp' ? 'Brancher votre assistant' : 'Utiliser l\'API';
        bg.querySelector('[data-guide]').innerHTML = mode === 'mcp' ? GUIDE_MCP : GUIDE_API;
        bg.querySelector('[data-pied]').textContent = mode === 'mcp'
          ? 'Lecture seule : l\'assistant ne peut ni modifier ni envoyer quoi que ce soit. Un compte désactivé coupe ses jetons.'
          : 'Un jeton API lit dans votre périmètre ; il n\'écrit que des leads, et seulement si la case est cochée. Un compte désactivé coupe ses jetons.';
        zoneNouveau.innerHTML = '';
      }
      bg.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.getAttribute('data-mode'); appliquerMode(); }));
      appliquerMode();

      async function chargerListe() {
        try {
          const { data, error } = await sb.rpc('mcp_jetons_lister');
          if (error) throw error;
          const jetons = Array.isArray(data) ? data : [];
          if (!jetons.length) { zoneListe.innerHTML = '<div class="odcia-vide">Aucun jeton pour l\'instant.</div>'; return; }
          zoneListe.innerHTML = '<div class="odcia-scroll"><table class="odcia-tab"><thead><tr>' +
            '<th>Nom</th><th>Type</th>' + (etatGlobal.etat.administrateur ? '<th>Utilisateur</th>' : '') +
            '<th class="m">Début</th><th class="m">Créé le</th><th>Dernier usage</th><th class="m">Appels</th><th>Expire le</th><th></th></tr></thead><tbody>' +
            jetons.map((j) =>
              '<tr class="' + (j.actif ? '' : 'off') + '">' +
                '<td>' + esc(j.libelle) + '</td>' +
                '<td style="white-space:nowrap">' + (j.type === 'api'
                  ? '<span class="odcia-badge api">API</span>' + (j.creer_leads ? '<span class="odcia-badge lead" title="Peut créer des leads">+ leads</span>' : '')
                  : '<span class="odcia-badge mcp">IA</span>') + '</td>' +
                (etatGlobal.etat.administrateur ? '<td>' + esc(j.utilisateur || '—') + '</td>' : '') +
                '<td class="m"><span class="odcia-pref">' + esc(j.prefixe) + '…</span></td>' +
                '<td class="m">' + date(j.cree_le) + '</td>' +
                '<td>' + quand(j.dernier_usage_le) + '</td>' +
                '<td class="m">' + esc(j.nb_appels || 0) + '</td>' +
                '<td>' + (j.expire_le ? date(j.expire_le) : 'jamais') + '</td>' +
                '<td style="text-align:right">' + (j.actif
                  ? '<button class="odcia-btn dgr pt" data-revoquer="' + esc(j.id) + '">Révoquer</button>'
                  : '<span class="odcia-badge off">' + (j.revoque_le ? 'Révoqué' : 'Expiré') + '</span>') + '</td>' +
              '</tr>').join('') +
            '</tbody></table></div>';
          zoneListe.querySelectorAll('[data-revoquer]').forEach((b) => {
            b.addEventListener('click', async () => {
              if (!b.classList.contains('conf')) {
                b.classList.add('conf'); b.textContent = 'Confirmer ?';
                setTimeout(() => { if (b.isConnected && b.classList.contains('conf')) { b.classList.remove('conf'); b.textContent = 'Révoquer'; } }, 4000);
                return;
              }
              b.disabled = true; b.textContent = 'Révocation…';
              try {
                const { error } = await sb.rpc('mcp_jeton_revoquer', { p_id: b.getAttribute('data-revoquer') });
                if (error) throw error;
                await chargerListe();
              } catch (e) {
                b.disabled = false; b.classList.remove('conf'); b.textContent = 'Révoquer';
                zoneListe.insertAdjacentHTML('afterbegin', '<div class="odcia-err">' + esc(messageErreur(e)) + '</div>');
              }
            });
          });
        } catch (e) {
          zoneListe.innerHTML = '<div class="odcia-err">Impossible de charger les jetons : ' + esc(messageErreur(e)) + '</div>';
        }
      }

      btnCreer.addEventListener('click', async () => {
        btnCreer.disabled = true; btnCreer.textContent = 'Création…';
        zoneNouveau.innerHTML = '';
        try {
          const { data, error } = mode === 'api'
            ? await sb.rpc('api_jeton_creer', {
                p_libelle: champLibelle.value.trim() || null,
                p_jours: Number(champDuree.value) || 90,
                p_creer_leads: !!caseLeads.checked,
              })
            : await sb.rpc('mcp_jeton_creer', {
                p_libelle: champLibelle.value.trim() || null,
                p_jours: Number(champDuree.value) || 90,
              });
          if (error) throw error;
          const jeton = data && data.jeton;
          if (!jeton) throw new Error('Réponse inattendue du serveur.');
          const estApi = mode === 'api';
          const urlComplete = estApi ? URL_API : URL_MCP + '/' + jeton;
          zoneNouveau.innerHTML =
            '<div class="odcia-new" style="margin-top:12px">' +
              '<div><b>Jeton créé.</b> Copiez-le maintenant : <b>il ne sera plus jamais affiché.</b></div>' +
              '<div class="odcia-jeton" data-valeur>' + esc(jeton) + '</div>' +
              '<div class="odcia-row">' +
                '<button class="odcia-btn" data-copier="jeton">Copier le jeton</button>' +
                '<button class="odcia-btn sec" data-copier="url">' + (estApi ? 'Copier l\'adresse de l\'API' : 'Copier l\'URL complète') + '</button>' +
                '<span class="odcia-warn" data-copie></span>' +
              '</div>' +
              (estApi && data.creer_leads ? '<div class="odcia-warn">Ce jeton peut aussi créer des leads.</div>' : '') +
              '<div class="odcia-warn">Gardez-le comme un mot de passe : qui le détient lit vos données One Data. En cas de doute, révoquez-le.</div>' +
            '</div>';
          const retour = zoneNouveau.querySelector('[data-copie]');
          zoneNouveau.querySelectorAll('[data-copier]').forEach((b) => {
            b.addEventListener('click', async () => {
              const ok = await copier(b.getAttribute('data-copier') === 'url' ? urlComplete : jeton);
              retour.textContent = ok ? 'Copié.' : 'Copie impossible : sélectionnez le texte et copiez-le.';
            });
          });
          champLibelle.value = ''; caseLeads.checked = false;
          await chargerListe();
        } catch (e) {
          zoneNouveau.innerHTML = '<div class="odcia-err" style="margin-top:12px">' + esc(messageErreur(e)) + '</div>';
        } finally {
          btnCreer.disabled = false; btnCreer.textContent = 'Créer le jeton';
        }
      });
      champLibelle.addEventListener('keydown', (e) => { if (e.key === 'Enter') btnCreer.click(); });

      chargerListe();
    }

    FW.odConnecteurIA = { ouvrir };
    if (FW !== window) window.odConnecteurIA = FW.odConnecteurIA;

    // ------------------------------------------------------------ entrée de menu
    function poserEntree() {
      DOC.querySelectorAll('.od-user .od-drop').forEach((drop) => {
        if (drop.querySelector('[data-od-cia]')) return;
        const a = DOC.createElement('a');
        a.setAttribute('data-od-cia', '1');
        a.textContent = 'Connecteur IA';
        a.addEventListener('click', (e) => {
          e.preventDefault(); e.stopPropagation();
          const u = drop.closest('.od-user'); if (u) u.classList.remove('open');
          ouvrir();
        });
        const sep = drop.querySelector('.od-sep');
        if (sep) drop.insertBefore(a, sep); else drop.appendChild(a);
      });
    }
    // La barre du haut se redessine (changement d'utilisateur, de rôle…) :
    // on resynchronise. Un seul observateur pour toute la session.
    if (!etatGlobal.observateur && FW.MutationObserver) {
      let attente = null;
      etatGlobal.observateur = new FW.MutationObserver(() => {
        if (attente) return;
        attente = setTimeout(() => { attente = null; synchroniser(); }, 200);
      });
      etatGlobal.observateur.observe(DOC.body, { childList: true, subtree: true });
    }
    await synchroniser();
  },
});
