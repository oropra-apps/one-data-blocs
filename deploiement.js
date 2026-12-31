// ============================================================================
//  DÉPLOIEMENT — module One Data (OD.define)  v7  (31/12/2026)
//  v7 : colonne « Étapes » de la liste des sites — les barres restaient grises
//      quand la prochaine étape était l'une de celles ajoutées en v6.
//  v6 : to-do d'installation de chaque utilisateur dans la fiche site (tâches
//      vérifiées par la base ou cochées à la main, « sans objet » possible).
//  v5 : retour de la connexion Google Meet (?google=ok|erreur) — la fenêtre de
//      connexion prévient la page d'origine puis se ferme.
//  v4 (lot 4) : liens Google Meet créés automatiquement (compte Google connecté
//      une fois par l'admin, edge function dep-google), suivi des e-mails
//      envoyés depuis support@one-data.fr (onglet Journal, admin) avec relance.
//  v3 (lot 3, pilotage) : onglet Cockpit (avancement, projection de fin,
//      adoption mesurée par Pulse via l'edge function dep-adoption du control
//      plane, classement des sites, utilisateurs qui décrochent avec alerte au
//      chef des ventes) et onglet Sujets (registre des sujets, risques et
//      remontées du terrain, commentaires).
//  v2 (lot 2, coaching) : onglet Coaching (sessions, émargement, liste
//      d'attente, suivi des parcours, catalogue et parcours, relevé du
//      prestataire) et vue « Ma formation » pour l'utilisateur coaché
//      (inscription à la carte, désinscription, « prévenez-moi »).
//  v2 : croix de fermeture et textes des boutons centrés horizontalement
//      (la feuille de style de l'hôte alignait les boutons à gauche).
//  Gestion de projet du déploiement de One Data chez un client : sites,
//  étapes par site (timeline), installation utilisateur par utilisateur,
//  planning terrain, facturation par site, intervenants invités, journal.
//
//  Données : tables dep_* du tenant, lues et écrites UNIQUEMENT par les
//  fonctions dep_* (SECURITY DEFINER) — aucune table n'est ouverte au
//  navigateur. Les droits sont tenus en base ; l'écran ne fait que masquer.
//
//  Rôles projet : admin (Oropra) · chef_projet · codir · prestataire · coach ·
//  invite. Lot 2 à venir : coaching (modules, parcours, sessions, Meet).
// ============================================================================
OD.define('deploiement', {
  async mount(__anchor, ctx) {
    const sb = ctx.supabase;
    const doc = __anchor.ownerDocument || document;
    const win = doc.defaultView || window;
    __anchor.classList.add('dep-root');

    // ── état ────────────────────────────────────────────────────────────────
    const S = {
      projets: [], projetId: null, data: null, site: null, siteId: null,
      onglet: 'sites', filtre: 'tous', recherche: '',
      terrainDebut: lundi(new Date()), terrain: [],
      busy: false, err: null, toast: null, invite: null, cherche: [],
      coach: null, coachVue: 'sessions', coachPassees: false, suiviSite: '', suiviIncomplets: false,
      presta: null, prestaMois: ymd(new Date()).slice(0, 7), formation: null, formationOk: false,
      cockpit: null, adoption: null, adoptionErr: null, sujets: null, sujet: null, sujetId: null,
      sujetFiltre: 'ouverts', sujetNouveau: false, google: null, mails: null,
      todo: new Set(),
    };
    const LS_KEY = 'od_dep_projet';

    // ── libellés ────────────────────────────────────────────────────────────
    const ROLE_P = { admin: 'Oropra (admin)', chef_projet: 'Chef de projet', codir: 'CODIR', prestataire: 'Prestataire', coach: 'Coach', invite: 'Invité' };
    const ST_SITE = { a_preparer: 'À préparer', planifie: 'Planifié', en_installation: 'En installation', installe: 'Installé', termine: 'Terminé' };
    const ST_ET = { a_faire: 'À faire', en_cours: 'En cours', fait: 'Fait', sans_objet: 'Sans objet' };
    const ST_P = { a_planifier: 'À planifier', planifie: 'Planifié', installe: 'Installé', absent: 'Absent', rattrapage: 'Rattrapage', exclu: 'Exclu' };
    const PROFIL = { vendeur: 'Vendeur', chef_ventes: 'Chef des ventes', secretaire: 'Secrétaire', expert_produit: 'Expert produit', directeur: 'Directeur / resp. site', autre: 'Autre' };
    const RESP = { oropra: 'Oropra', client: 'Client', prestataire: 'Prestataire', auto: 'Automatique' };
    const PHASES = ['Préparation', 'Installation', 'Coaching', 'Bilan'];
    const ST_SESS = { planifiee: 'Planifiée', tenue: 'Tenue', annulee: 'Annulée' };
    const ST_INS = { inscrit: 'Inscrit', present: 'Présent', absent: 'Absent', excuse: 'Excusé', annule: 'Annulé' };
    const ST_MOD = { fait: 'Suivi', inscrit: 'Inscrit', absent: 'Absent', attente: 'En attente', a_faire: 'À faire' };
    const SUJ_CAT = { donnees: 'Données', adoption: 'Adoption', technique: 'Technique', formation: 'Formation', organisation: 'Organisation', autre: 'Autre' };
    const SUJ_NAT = { sujet: 'Sujet', risque: 'Risque', remontee: 'Remontée terrain' };
    const SUJ_PRIO = { haute: 'Haute', moyenne: 'Moyenne', basse: 'Basse' };
    const SUJ_ST = { ouvert: 'Ouvert', en_cours: 'En cours', resolu: 'Résolu', sans_suite: 'Sans suite' };
    const SEUIL_J30 = 12;   // jours actifs entre J0 et J+30 pour être « adopté » (même seuil que le control plane)
    const ACTIONS = {
      projet_cree: 'Projet créé', projet_maj: 'Paramètres du projet modifiés', site_maj: 'Site modifié', site_ajoute: 'Site ajouté',
      etape: 'Étape', participant: 'Participant', creneau: 'Créneau', synchronisation: 'Liste synchronisée',
      planification: 'Planning terrain', facturation_declenchee: 'Facturation déclenchée', facturation_annulee: 'Facturation annulée',
      membre_ajoute: 'Intervenant ajouté', membre_invite: 'Intervenant invité', membre_maj: 'Intervenant modifié',
      session_creee: 'Session créée', session_maj: 'Session modifiée', module: 'Module de coaching', parcours: 'Parcours',
      inscription: 'Inscription au coaching', desinscription: 'Désinscription du coaching',
      sujet_cree: 'Sujet créé', sujet_statut: 'Sujet', alerte_chef: 'Chef des ventes prévenu',
      google_connecte: 'Google Meet connecté',
    };

    // ── utilitaires ─────────────────────────────────────────────────────────
    function esc(s) { return s == null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function lundi(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); const j = (x.getDay() + 6) % 7; x.setDate(x.getDate() - j); return x; }
    function ymd(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
    function fDate(v) { if (!v) return '—'; const d = new Date(String(v).length === 10 ? v + 'T12:00:00' : v); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
    function fDateCourt(v) { if (!v) return '—'; const d = new Date(String(v).length === 10 ? v + 'T12:00:00' : v); return d.toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: 'short' }); }
    function fHeure(v) { if (!v) return ''; return new Date(v).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); }
    function fDT(v) { return v ? fDateCourt(v) + ' ' + fHeure(v) : '—'; }
    function versLocal(v) { if (!v) return ''; const d = new Date(v); return ymd(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
    function joursAvant(date) { if (!date) return null; const a = new Date(); a.setHours(0, 0, 0, 0); const b = new Date(date + 'T00:00:00'); return Math.round((b - a) / 86400000); }
    function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
    const role = () => S.data?.moi?.role || null;
    const estAdmin = () => role() === 'admin';
    const gere = () => role() === 'admin' || role() === 'chef_projet';
    const peutInviter = () => !!S.data?.moi?.peut_inviter;

    function toast(msg, type) {
      S.toast = { msg, type: type || 'ok' };
      render();
      clearTimeout(S._tt); S._tt = setTimeout(() => { S.toast = null; render(); }, type === 'err' ? 6000 : 3000);
    }

    async function rpc(fn, args) {
      const { data, error } = await sb.rpc(fn, args || {});
      if (error) throw new Error(error.message || String(error));
      return data;
    }

    // ── chargements ─────────────────────────────────────────────────────────
    async function chargerProjets() {
      try {
        try { S.formationOk = !!(await rpc('dep_formation_acces')); } catch (e) { S.formationOk = false; }
        S.projets = await rpc('dep_mes_projets') || [];
        // Vue demandée par la top nav (« Ma formation » ou « Déploiement »).
        let vue = null;
        try { vue = win.__OD_DEP_VUE__ || null; win.__OD_DEP_VUE__ = null; } catch (e) {}
        if ((vue === 'formation' || !S.projets.length) && S.formationOk) { S.onglet = 'formation'; await chargerFormation(true); }
        let id = null;
        try { id = Number(win.localStorage.getItem(LS_KEY)) || null; } catch (e) { id = null; }
        if (!S.projets.some(p => p.id === id)) id = S.projets[0]?.id || null;
        S.projetId = id;
        if (id && S.onglet === 'sites') {
          const r0 = (S.projets.find(p => p.id === id) || {}).role;
          if (r0 === 'codir' || r0 === 'invite' || r0 === 'chef_projet') S.onglet = 'cockpit';
        }
        if (id) await chargerProjet();
        else { S.err = null; render(); }
      } catch (e) { S.err = e.message; render(); }
    }

    async function chargerProjet() {
      S.busy = true; render();
      try {
        S.data = await rpc('dep_projet_lire', { p_projet: S.projetId });
        try { win.localStorage.setItem(LS_KEY, String(S.projetId)); } catch (e) {}
        S.err = null;
        if (S.siteId) await chargerSite(S.siteId, true);
        if (S.onglet === 'terrain') await chargerTerrain(true);
        if (S.onglet === 'coaching') await chargerCoaching(true);
        if (S.onglet === 'cockpit') { await chargerCoaching(true); await chargerCockpit(true); }
        if (S.onglet === 'sujets') await chargerSujets(true);
        if (S.onglet === 'journal') await chargerMails(true);
      } catch (e) { S.err = e.message; }
      S.busy = false; render();
    }

    async function chargerCockpit(silencieux) {
      try { S.cockpit = await rpc('dep_cockpit', { p_projet: S.projetId }); } catch (e) { S.cockpit = null; }
      if (!['coach', 'prestataire'].includes(role())) await chargerAdoption(true);
      if (!silencieux) render();
    }
    async function chargerAdoption(silencieux) {
      try {
        const { data } = await sb.auth.getSession();
        const jeton = data && data.session && data.session.access_token;
        const cp = String((win.OD && OD.cp && OD.cp.url) || 'https://lerofucjmfrrduohnwet.supabase.co').replace(/\/$/, '');
        const r = await fetch(cp + '/functions/v1/dep-adoption', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + jeton },
          body: JSON.stringify({ tenant_id: ctx.tenant && ctx.tenant.id, projet_id: S.projetId }),
        });
        const j = await r.json();
        if (!r.ok || j.error) throw new Error(j.error || ('HTTP ' + r.status));
        S.adoption = new Map((j.utilisateurs || []).map(u => [u.participant_id, u]));
        S.adoptionErr = null;
      } catch (e) { S.adoption = null; S.adoptionErr = e.message; }
      if (!silencieux) render();
    }
    async function chargerMails(silencieux) {
      if (!estAdmin()) { S.mails = null; return; }
      try { S.mails = await rpc('dep_mails_etat', { p_projet: S.projetId }); } catch (e) { S.mails = null; }
      if (!silencieux) render();
    }
    // Crée la salle Google Meet d'une session et l'enregistre (droits vérifiés côté serveur).
    async function creerMeet(sessionId, discret) {
      const res = await ctx.fn('dep-google', { action: 'meet', session_id: sessionId });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.error) { if (!discret) toast(j.error || ('Erreur ' + res.status), 'err'); else toast('Lien Meet non créé : ' + (j.error || res.status), 'err'); return null; }
      return j.lien;
    }
    async function chargerSujets(silencieux) {
      try { S.sujets = await rpc('dep_sujets_lire', { p_projet: S.projetId }) || []; } catch (e) { S.sujets = []; if (!silencieux) toast(e.message, 'err'); }
      if (S.sujetId) { try { S.sujet = await rpc('dep_sujet_lire', { p_sujet: S.sujetId }); } catch (e) { S.sujet = null; S.sujetId = null; } }
      if (!silencieux) render();
    }

    async function chargerCoaching(silencieux) {
      try { S.coach = await rpc('dep_coaching_lire', { p_projet: S.projetId }); }
      catch (e) { S.coach = null; if (!silencieux) toast(e.message, 'err'); }
      if (S.coach && ['admin', 'chef_projet', 'prestataire', 'coach'].includes(S.coach.role)) {
        try { S.google = await rpc('dep_google_etat', { p_projet: S.projetId }); } catch (e) { S.google = null; }
      } else S.google = null;
      if (S.coachVue === 'prestations') await chargerPresta(true);
      if (!silencieux) render();
    }
    async function chargerPresta(silencieux) {
      const [a, m] = S.prestaMois.split('-').map(Number);
      const du = S.prestaMois + '-01', au = ymd(new Date(a, m, 0));
      try { S.presta = await rpc('dep_prestations', { p_projet: S.projetId, p_du: du, p_au: au }); }
      catch (e) { S.presta = null; if (!silencieux) toast(e.message, 'err'); }
      if (!silencieux) render();
    }
    async function chargerFormation(silencieux) {
      try { S.formation = await rpc('dep_ma_formation') || []; }
      catch (e) { S.formation = []; if (!silencieux) toast(e.message, 'err'); }
      if (!silencieux) render();
    }

    async function chargerSite(id, silencieux) {
      if (!silencieux) { S.busy = true; render(); }
      try { S.site = await rpc('dep_site_lire', { p_dep_site: id }); S.siteId = id; }
      catch (e) { toast(e.message, 'err'); S.siteId = null; S.site = null; }
      if (!silencieux) { S.busy = false; render(); }
    }

    async function chargerTerrain(silencieux) {
      const du = S.terrainDebut; const au = new Date(du); au.setDate(au.getDate() + 13);
      try { S.terrain = await rpc('dep_terrain', { p_projet: S.projetId, p_du: ymd(du), p_au: ymd(au) }) || []; }
      catch (e) { S.terrain = []; if (!silencieux) toast(e.message, 'err'); }
      if (!silencieux) render();
    }

    // Applique le retour d'une fonction qui renvoie la fiche du site, puis
    // rafraîchit la vue projet (compteurs) en arrière-plan.
    async function apresSite(siteJson) {
      if (siteJson && siteJson.site) S.site = siteJson;
      render();
      try { S.data = await rpc('dep_projet_lire', { p_projet: S.projetId }); render(); } catch (e) {}
      if (S.onglet === 'terrain') chargerTerrain();
    }

    // ── actions ─────────────────────────────────────────────────────────────
    async function action(fn, args, okMsg, apres) {
      try {
        const r = await rpc(fn, args);
        if (apres) await apres(r); else await apresSite(r);
        if (okMsg) toast(okMsg);
        return r;
      } catch (e) { toast(e.message, 'err'); return null; }
    }

    function exporterCsv() {
      const s = S.site; if (!s) return;
      const lignes = [['Site', 'Nom', 'Prénom', 'Profil', 'Rôle One Data', 'Fonction', 'E-mail', 'Compte', 'Statut installation', 'Créneau', 'Motif exclusion', 'Note']];
      (s.participants || []).forEach(p => lignes.push([
        s.site.nom, p.nom_famille || '', p.prenom || '', PROFIL[p.profil] || p.profil, p.role_od || '', p.fonction || '',
        p.email || '', p.compte ? 'oui' : 'non', ST_P[p.statut_install] || p.statut_install,
        p.creneau_debut ? fDate(p.creneau_debut) + ' ' + fHeure(p.creneau_debut) : '', p.motif_exclusion || '', p.note || '']));
      const csv = '﻿' + lignes.map(l => l.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(';')).join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const a = doc.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'Utilisateurs ' + String(s.site.nom || 'site').replace(/[^\w\s-]/g, ' ').trim() + '.csv';
      doc.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }

    // ── rendu : briques ─────────────────────────────────────────────────────
    function chip(txt, cls) { return '<span class="dep-chip ' + (cls || '') + '">' + esc(txt) + '</span>'; }
    function chipSite(st) { return chip(ST_SITE[st] || st, 'st-' + st); }
    function barre(a, b, cls) {
      const p = pct(a, b);
      return '<div class="dep-bar ' + (cls || '') + '"><i style="width:' + p + '%"></i></div>';
    }
    function sel(name, val, opts, attrs) {
      return '<select class="dep-in" data-f="' + name + '" ' + (attrs || '') + '>' +
        Object.keys(opts).map(k => '<option value="' + esc(k) + '"' + (String(val) === k ? ' selected' : '') + '>' + esc(opts[k]) + '</option>').join('') + '</select>';
    }
    function segments(site) {
      // 4 pastilles de phase : vert = phase faite, bleu = en cours, gris = à venir.
      const prochaine = site.prochaine_etape;
      const phaseCourante = prochaine ? ({ liste_users: 0, referent: 0, comptes: 0, date_install: 0, annonce: 0, perimetre: 0, ids_bacs: 0, telephonie: 0, leads: 0, rcs: 0, standard_3cx: 0, whatsapp: 0, horaires: 0, signature: 0,
        extension: 1, installation: 1, pool: 1, plateau: 1, alertes_site: 1, appels_entrants: 1, agenda_bacs: 1, message_auto: 1, parite: 1, facturation: 1, inscriptions: 2, parcours: 2, adoption: 3, cloture: 3 })[prochaine.code] ?? 0 : 4;
      return '<div class="dep-seg">' + PHASES.map((ph, i) => {
        const c = i < phaseCourante ? 'ok' : (i === phaseCourante ? 'cur' : '');
        return '<i class="' + c + '" title="' + esc(ph) + '"></i>';
      }).join('') + '</div>';
    }

    function enTete() {
      const p = S.data.projet; const k = S.data.kpi || {};
      const j = joursAvant(p.date_butoir);
      const selP = S.projets.length > 1
        ? '<select class="dep-in dep-projet-sel" data-act="projet">' + S.projets.map(x => '<option value="' + x.id + '"' + (x.id === S.projetId ? ' selected' : '') + '>' + esc(x.nom) + '</option>').join('') + '</select>'
        : '';
      return '<div class="dep-head">' +
        '<div class="dep-titre"><div><h1>' + esc(p.nom) + '</h1><div class="dep-sous">' + esc(p.client_libelle || '') +
          ' · votre rôle : <b>' + esc(ROLE_P[role()] || role()) + '</b></div></div>' + selP +
          '<button class="dep-btn ghost" data-act="rafraichir" title="Actualiser">Actualiser</button></div>' +
        '<div class="dep-kpis">' +
          kpi('Échéance', p.date_butoir ? fDate(p.date_butoir) : '—', j == null ? '' : (j >= 0 ? 'J-' + j : 'dépassée de ' + (-j) + ' j'), j != null && j < 15 ? 'warn' : '') +
          kpi('Sites installés', (k.sites_installes || 0) + ' / ' + (k.sites || 0), barre(k.sites_installes || 0, k.sites || 0)) +
          kpi('Utilisateurs installés', (k.installes || 0) + ' / ' + (k.participants || 0), barre(k.installes || 0, k.participants || 0) + '<span class="dep-mini">' + pct(k.installes, k.participants) + ' %</span>') +
          kpi('Parcours de coaching', (k.coaches || 0) + ' / ' + (k.a_coacher || 0), barre(k.coaches || 0, k.a_coacher || 0) + '<span class="dep-mini">' + pct(k.coaches, k.a_coacher) + ' % complets</span>') +
          kpi('Facturation', (k.sites_factures || 0) + ' site(s) déclenché(s)', (k.sites_facturables ? '<b class="dep-attn">' + k.sites_facturables + ' à déclencher</b>' : 'rien en attente'), k.sites_facturables ? 'attn' : '') +
        '</div>' +
        '<div class="dep-tabs">' +
          tab('cockpit', 'Cockpit') +
          tab('sites', 'Sites') +
          (gere() || role() === 'codir' || role() === 'invite' ? tab('terrain', 'Planning terrain') : '') +
          tab('coaching', 'Coaching') +
          tab('sujets', 'Sujets' + (S.cockpit && S.cockpit.sujets && S.cockpit.sujets.ouverts ? ' (' + S.cockpit.sujets.ouverts + ')' : '')) +
          tab('intervenants', 'Intervenants') +
          tab('journal', 'Journal') +
          (S.formationOk ? tab('formation', 'Ma formation') : '') +
        '</div></div>';
    }
    function kpi(t, v, s, cls) { return '<div class="dep-kpi ' + (cls || '') + '"><div class="k">' + esc(t) + '</div><div class="v">' + esc(v) + '</div><div class="s">' + (s || '') + '</div></div>'; }
    function tab(k, t) { return '<button class="dep-tab' + (S.onglet === k ? ' on' : '') + '" data-tab="' + k + '">' + esc(t) + '</button>'; }

    // ── onglet Sites ────────────────────────────────────────────────────────
    function vueSites() {
      const sites = (S.data.sites || []).filter(s => {
        if (S.recherche && !(String(s.nom) + ' ' + String(s.ville) + ' ' + String(s.affaire)).toLowerCase().includes(S.recherche.toLowerCase())) return false;
        if (S.filtre === 'pilotes') return s.est_pilote;
        if (S.filtre === 'a_faire') return !s.est_pilote && ['a_preparer', 'planifie'].includes(s.statut);
        if (S.filtre === 'en_cours') return s.statut === 'en_installation';
        if (S.filtre === 'installes') return ['installe', 'termine'].includes(s.statut);
        if (S.filtre === 'facturables') return s.facturable;
        return true;
      });
      const groupes = new Map();
      sites.forEach(s => {
        const g = s.est_pilote ? 'Sites pilotes' : (s.vague != null ? 'Vague ' + s.vague : 'Sans vague');
        if (!groupes.has(g)) groupes.set(g, []); groupes.get(g).push(s);
      });
      const filtres = { tous: 'Tous', a_faire: 'À faire', en_cours: 'En installation', installes: 'Installés', facturables: 'À facturer', pilotes: 'Pilotes' };
      let h = '<div class="dep-barre-outils"><div class="dep-filtres">' +
        Object.keys(filtres).map(k => '<button class="dep-f' + (S.filtre === k ? ' on' : '') + '" data-filtre="' + k + '">' + filtres[k] + '</button>').join('') +
        '</div><input class="dep-in dep-rech" data-act="recherche" placeholder="Rechercher un site…" value="' + esc(S.recherche) + '"></div>';
      if (!sites.length) return h + '<div class="dep-vide">Aucun site pour ce filtre.</div>';
      groupes.forEach((liste, g) => {
        h += '<div class="dep-groupe"><div class="dep-gtitre">' + esc(g) + ' <span>' + liste.length + ' site(s)</span></div>' +
          '<div class="dep-table"><div class="dep-tr dep-th"><div>Site</div><div>Statut</div><div>Installation</div><div>Étapes</div><div>Prochaine étape</div><div>Date prévue</div><div>Facturation</div></div>';
        liste.forEach(s => {
          const pe = s.prochaine_etape;
          const fact = s.facturation_declenchee_le ? chip('Déclenchée ' + fDate(s.facturation_declenchee_le), 'st-installe')
            : s.est_pilote ? '<span class="dep-gris">Contrat pilote</span>'
            : s.facturable ? (estAdmin() ? '<button class="dep-btn sm attn" data-act="facturer" data-id="' + s.id + '">Déclencher</button>' : chip('Prête', 'st-planifie'))
            : '<span class="dep-gris">' + Math.max(0, s.nb_participants - s.nb_installes - s.nb_exclus) + ' à installer</span>';
          h += '<div class="dep-tr dep-ligne" data-site="' + s.id + '">' +
            '<div><b>' + esc(s.nom) + '</b><span class="dep-sub">' + esc([s.ville, s.reseau].filter(Boolean).join(' · ')) + '</span></div>' +
            '<div>' + chipSite(s.statut) + (s.nb_absents ? '<span class="dep-sub dep-attn">' + s.nb_absents + ' absent(s)</span>' : '') + '</div>' +
            '<div>' + barre(s.nb_installes, s.nb_participants - s.nb_exclus) + '<span class="dep-sub">' + s.nb_installes + ' / ' + (s.nb_participants - s.nb_exclus) +
              (s.nb_planifies ? ' · ' + s.nb_planifies + ' planifié(s)' : '') + '</span></div>' +
            '<div>' + segments(s) + '<span class="dep-sub">' + s.etapes_faites + ' / ' + s.etapes_total + '</span></div>' +
            '<div>' + (pe ? esc(pe.libelle) + '<span class="dep-sub">' + esc(RESP[pe.responsable] || pe.responsable) + (pe.bloquante ? ' · bloquante' : '') + (pe.echeance ? ' · ' + fDate(pe.echeance) : '') + '</span>' : '<span class="dep-gris">—</span>') + '</div>' +
            '<div>' + (s.prochain_creneau ? fDateCourt(s.prochain_creneau) : (s.date_install_prevue ? fDate(s.date_install_prevue) : '<span class="dep-gris">à fixer</span>')) + '</div>' +
            '<div>' + fact + '</div></div>';
        });
        h += '</div></div>';
      });
      return h;
    }

    // ── to-do d'installation d'un utilisateur ───────────────────────────────
    function boutonTodo(p) {
      const l = (p.taches || []).filter(t => t.statut !== 'sans_objet'); if (!l.length) return '';
      const n = l.filter(t => t.statut === 'fait').length, ouvert = S.todo.has(p.id);
      return '<button class="dep-todo-b' + (n === l.length ? ' ok' : '') + '" data-act="todo" data-id="' + p.id + '" aria-expanded="' + ouvert + '">' +
        (ouvert ? '▾' : '▸') + ' To-do ' + n + ' / ' + l.length + '</button>';
    }
    function vueTodo(p, g) {
      if (!S.todo.has(p.id) || !(p.taches || []).length) return '';
      const bloc = (titre, l) => !l.length ? '' : '<div><div class="dep-todo-t">' + titre + '</div>' + l.map(t => {
        const fait = t.statut === 'fait', so = t.statut === 'sans_objet';
        const attrs = 'data-act="tache" data-id="' + p.id + '" data-code="' + esc(t.code) + '"';
        return '<div class="dep-tache' + (fait ? ' fait' : '') + (so ? ' so' : '') + '">' +
          (g && !t.auto && !so
            ? '<button class="dep-coche" ' + attrs + ' data-v="' + (fait ? 'a_faire' : 'fait') + '" role="checkbox" aria-checked="' + fait + '" aria-label="' + esc(t.libelle) + '">' + (fait ? '✓' : '') + '</button>'
            : '<span class="dep-coche auto">' + (fait ? '✓' : (so ? '–' : '')) + '</span>') +
          '<div class="dep-tl"><b>' + esc(t.libelle) + '</b>' + (t.aide && !fait && !so ? '<span class="dep-sub">' + esc(t.aide) + '</span>' : '') + '</div>' +
          '<span class="dep-mini">' + (so ? 'sans objet' : (t.auto ? (fait ? 'vérifié' : 'automatique') : '')) + '</span>' +
          (g && !fait ? '<button class="dep-lien" ' + attrs + ' data-v="' + (so ? 'a_faire' : 'sans_objet') + '">' + (so ? 'Rétablir' : 'Sans objet') + '</button>' : '') + '</div>';
      }).join('') + '</div>';
      return '<div class="dep-todo">' + bloc('Avant le rendez-vous', p.taches.filter(t => t.moment === 'avant')) +
        bloc('Pendant l\'installation', p.taches.filter(t => t.moment !== 'avant')) + '</div>';
    }

    // ── fiche site (panneau) ────────────────────────────────────────────────
    function vueFiche() {
      const d = S.site; if (!d || !d.site) return '';
      const s = d.site; const r = d.role;
      const parts = d.participants || [];
      const nb = parts.length, inst = parts.filter(p => p.statut_install === 'installe').length, excl = parts.filter(p => p.statut_install === 'exclu').length;
      const facturable = !s.facturation_declenchee_le && !s.est_pilote && inst > 0 && inst + excl === nb;
      const g = (r === 'admin' || r === 'chef_projet');
      let h = '<div class="dep-voile" data-act="fermer"></div><aside class="dep-panneau">' +
        '<div class="dep-ph"><div><h2>' + esc(s.nom) + (s.est_pilote ? ' ' + chip('Pilote', 'st-pilote') : '') + '</h2>' +
        '<div class="dep-sous">' + esc([s.affaire, s.reseau, s.ville].filter(Boolean).join(' · ')) + '</div></div>' +
        '<button class="dep-x" data-act="fermer" aria-label="Fermer">×</button></div>';

      // Bandeau état + actions
      h += '<div class="dep-etat">' + chipSite(s.statut) +
        '<span><b>' + inst + '</b> installé(s) · <b>' + excl + '</b> exclu(s) · <b>' + (nb - inst - excl) + '</b> restant(s)</span>' +
        (s.facturation_declenchee_le ? chip('Facturation déclenchée le ' + fDate(s.facturation_declenchee_le), 'st-installe') : '') + '</div>';
      h += '<div class="dep-actions">' +
        (g ? '<button class="dep-btn ghost" data-act="sync">Synchroniser la liste</button>' : '') +
        '<button class="dep-btn ghost" data-act="csv">Exporter la liste (Excel)</button>' +
        (r === 'admin' ? '<span class="dep-planif"><input type="date" class="dep-in" data-f="pl_jour" value="' + esc(s.date_install_prevue || ymd(new Date())) + '">' +
          '<input type="time" class="dep-in" data-f="pl_heure" value="09:00" step="900"><button class="dep-btn" data-act="planifier">Planifier les créneaux</button></span>' : '') +
        (r === 'admin' && facturable ? '<button class="dep-btn attn" data-act="facturer" data-id="' + s.id + '">Déclencher la facturation</button>' : '') +
        (r === 'admin' && s.facturation_declenchee_le ? '<button class="dep-btn ghost danger" data-act="annuler_fact">Annuler la facturation</button>' : '') +
        (r === 'admin' && s.statut !== 'termine' ? '<button class="dep-btn ghost" data-act="cloturer">Clôturer le site</button>' : '') +
        (r === 'admin' && s.statut === 'termine' ? '<button class="dep-btn ghost" data-act="rouvrir">Rouvrir</button>' : '') +
        '</div>';

      // Infos du site
      h += '<section class="dep-bloc"><h3>Organisation</h3><div class="dep-grille">' +
        champ('Vague', g ? '<input class="dep-in" type="number" min="0" data-site-f="vague" value="' + esc(s.vague ?? '') + '">' : esc(s.vague ?? '—')) +
        champ('Ordre', g ? '<input class="dep-in" type="number" min="0" data-site-f="ordre" value="' + esc(s.ordre ?? '') + '">' : esc(s.ordre ?? '—')) +
        champ('Date d\'installation prévue', g ? '<input class="dep-in" type="date" data-site-f="date_install_prevue" value="' + esc(s.date_install_prevue || '') + '">' : fDate(s.date_install_prevue)) +
        champ('Référent du site', g ? '<input class="dep-in" data-site-f="referent_libre" placeholder="Nom, téléphone" value="' + esc(s.referent_libre || s.referent || '') + '">' : esc(s.referent || '—')) +
        champ('Go / no go', g ? sel('go', s.go_nogo || '', { '': '—', go: 'Go', nogo: 'No go' }, 'data-site-f="go_nogo"') : esc(s.go_nogo || '—')) +
        champ('Adresse', esc([s.adresse, s.cp, s.ville].filter(Boolean).join(' ')) + (s.telephone ? '<span class="dep-sub">' + esc(s.telephone) + '</span>' : '')) +
        '</div>' + (g ? '<textarea class="dep-in dep-note" data-site-f="note" placeholder="Note sur le site (accès, contraintes, horaires…)">' + esc(s.note || '') + '</textarea>' : (s.note ? '<p class="dep-noteaff">' + esc(s.note) + '</p>' : '')) + '</section>';

      // Timeline
      h += '<section class="dep-bloc"><h3>Étapes</h3><div class="dep-timeline">';
      const et = d.etapes || [];
      const fait = new Set(et.filter(e => e.statut === 'fait' || e.statut === 'sans_objet').map(e => e.code));
      PHASES.forEach((ph, i) => {
        const l = et.filter(e => e.phase === i); if (!l.length) return;
        const toutes = l.every(e => e.statut === 'fait' || e.statut === 'sans_objet');
        h += '<div class="dep-phase' + (toutes ? ' ok' : '') + '"><div class="dep-phase-t"><span>' + (i + 1) + '</span>' + esc(ph) + '</div>';
        l.forEach(e => {
          const manque = (e.depend_de || []).filter(c => !fait.has(c));
          const libManque = manque.map(c => (et.find(x => x.code === c) || {}).libelle || c);
          h += '<div class="dep-etape et-' + e.statut + '">' +
            '<div class="dep-puce"></div><div class="dep-ecorps">' +
            '<div class="dep-el"><b>' + esc(e.libelle) + '</b>' + chip(RESP[e.responsable] || e.responsable, 'resp-' + e.responsable) +
              (e.bloquante ? chip('bloquante', 'blq') : '') + '</div>' +
            (e.description ? '<div class="dep-desc">' + esc(e.description) + '</div>' : '') +
            (manque.length && e.statut !== 'fait' && e.statut !== 'sans_objet' ? '<div class="dep-desc dep-attn">Attend : ' + esc(libManque.join(', ')) + '</div>' : '') +
            '<div class="dep-eactions">' +
              (e.peut_modifier ? sel('statut', e.statut, ST_ET, 'data-etape="' + e.id + '"') : chip(ST_ET[e.statut] || e.statut, 'st-et-' + e.statut)) +
              (e.peut_modifier ? '<label class="dep-mini">échéance <input type="date" class="dep-in" data-etape-ech="' + e.id + '" value="' + esc(e.echeance || '') + '"></label>' : (e.echeance ? '<span class="dep-mini">échéance ' + fDate(e.echeance) + '</span>' : '')) +
              (e.fait_le && e.statut === 'fait' ? '<span class="dep-mini">fait le ' + fDate(e.fait_le) + (e.fait_par ? ' par ' + esc(e.fait_par) : '') + '</span>' : '') +
            '</div>' +
            (e.peut_modifier ? '<input class="dep-in dep-enote" data-etape-note="' + e.id + '" placeholder="Note…" value="' + esc(e.note || '') + '">' : (e.note ? '<div class="dep-desc">' + esc(e.note) + '</div>' : '')) +
            '</div></div>';
        });
        h += '</div>';
      });
      h += '</div></section>';

      // Participants
      h += '<section class="dep-bloc"><h3>Utilisateurs à installer <span class="dep-gris">(' + nb + ')</span></h3>';
      if (!nb) h += '<div class="dep-vide">Aucun utilisateur. ' + (g ? 'Utilisez « Synchroniser la liste » après la mise à jour des comptes.' : '') + '</div>';
      else {
        h += '<div class="dep-ptable"><div class="dep-pr dep-th"><div>Utilisateur</div><div>Profil</div><div>Créneau</div><div>Statut</div><div></div></div>';
        parts.forEach(p => {
          h += '<div class="dep-pr ps-' + p.statut_install + '">' +
            '<div><b>' + esc(p.nom) + '</b><span class="dep-sub">' + esc([p.fonction || p.role_od, p.vn_vo].filter(Boolean).join(' · ')) +
              (p.compte ? '' : ' · <span class="dep-attn">sans compte</span>') + (p.email ? ' · ' + esc(p.email) : '') + '</span>' +
              (p.motif_exclusion && p.statut_install === 'exclu' ? '<span class="dep-sub">Motif : ' + esc(p.motif_exclusion) + '</span>' : '') + (p.statut_install === 'exclu' ? '' : boutonTodo(p)) + '</div>' +
            '<div>' + (g ? sel('profil', p.profil, PROFIL, 'data-part-profil="' + p.id + '"') : esc(PROFIL[p.profil] || p.profil)) + '</div>' +
            '<div>' + (g && !['installe', 'exclu'].includes(p.statut_install)
              ? '<input type="datetime-local" class="dep-in" step="900" data-part-creneau="' + p.id + '" value="' + esc(versLocal(p.creneau_debut)) + '">'
              : (p.statut_install === 'installe' ? '<span class="dep-mini">installé le ' + fDate(p.installe_le) + '</span>' : esc(p.creneau_debut ? fDT(p.creneau_debut) : '—'))) + '</div>' +
            '<div>' + (g ? sel('statut', p.statut_install, r === 'admin' ? ST_P : Object.fromEntries(Object.entries(ST_P).filter(([k]) => k !== 'installe' || p.statut_install === 'installe')), 'data-part-statut="' + p.id + '"' + (r !== 'admin' && p.statut_install === 'installe' ? ' disabled' : '')) : chip(ST_P[p.statut_install], 'ps-' + p.statut_install)) + '</div>' +
            '<div>' + (r === 'admin' && !['installe', 'exclu'].includes(p.statut_install) ? '<button class="dep-btn sm ok" data-act="installe" data-id="' + p.id + '">Installé</button>' : '') + '</div>' +
            '</div>' + (p.statut_install === 'exclu' ? '' : vueTodo(p, g));
        });
        h += '</div>';
      }
      h += '</section>';

      // Journal du site
      const j = d.journal || [];
      h += '<section class="dep-bloc"><h3>Historique du site</h3>' + (j.length ? '<ul class="dep-journal">' + j.slice(0, 25).map(ligneJournal).join('') + '</ul>' : '<div class="dep-vide">Rien pour l\'instant.</div>') + '</section>';
      h += '</aside>';
      return h;
    }
    function champ(t, v) { return '<div class="dep-champ"><label>' + esc(t) + '</label><div>' + v + '</div></div>'; }

    function ligneJournal(x) {
      const d = x.detail || {};
      let txt = ACTIONS[x.action] || x.action;
      if (x.action === 'etape') txt = 'Étape « ' + (d.etape || '') + ' » : ' + (ST_ET[d.avant] || d.avant || '') + ' → ' + (ST_ET[d.apres] || d.apres || '') + (d.note ? ' — ' + d.note : '');
      else if (x.action === 'participant') txt = (d.nom || 'Participant') + ' : ' + (ST_P[d.avant] || d.avant || '') + ' → ' + (ST_P[d.apres] || d.apres || '') + (d.motif ? ' (' + d.motif + ')' : '') + (d.profil ? ' · profil ' + (PROFIL[d.profil] || d.profil) : '');
      else if (x.action === 'creneau') txt = 'Créneau de ' + (d.nom || '') + ' : ' + (d.debut ? fDT(d.debut) : 'retiré');
      else if (x.action === 'planification') txt = d.creneaux + ' créneau(x) posé(s) à partir du ' + fDate(d.a_partir_de);
      else if (x.action === 'synchronisation') txt = 'Liste synchronisée : ' + (d.ajoutes || 0) + ' ajout(s)';
      else if (x.action === 'facturation_declenchee') txt = 'Facturation déclenchée (' + d.installes + ' installé(s), ' + d.exclus + ' exclu(s))';
      else if (x.action === 'facturation_annulee') txt = 'Facturation annulée : ' + (d.motif || '');
      else if (/^membre/.test(x.action)) txt = (ACTIONS[x.action] || x.action) + ' : ' + (d.nom || '') + (d.role ? ' (' + (ROLE_P[d.role] || d.role) + ')' : '') + (d.actif === false ? ' — retiré' : '');
      else if (x.action === 'site_maj') txt = 'Site modifié : ' + Object.keys(d).join(', ');
      return '<li><span class="dep-jq">' + esc(fDT(x.quand)) + '</span><span>' + (x.site ? '<b>' + esc(x.site) + '</b> · ' : '') + esc(txt) + '</span><span class="dep-gris">' + esc(x.par || '') + '</span></li>';
    }

    // ── onglet Planning terrain ─────────────────────────────────────────────
    function vueTerrain() {
      const du = S.terrainDebut; const jours = [];
      for (let i = 0; i < 14; i++) { const d = new Date(du); d.setDate(d.getDate() + i); if (d.getDay() !== 0) jours.push(d); }
      const parJour = new Map();
      (S.terrain || []).forEach(c => { const k = ymd(new Date(c.debut)); if (!parJour.has(k)) parJour.set(k, []); parJour.get(k).push(c); });
      const fin = new Date(du); fin.setDate(fin.getDate() + 13);
      let h = '<div class="dep-barre-outils"><div class="dep-filtres">' +
        '<button class="dep-f" data-act="terrain_prec">‹ 2 semaines</button><button class="dep-f" data-act="terrain_auj">Cette semaine</button><button class="dep-f" data-act="terrain_suiv">2 semaines ›</button></div>' +
        '<span class="dep-sous">Du ' + fDate(du) + ' au ' + fDate(fin) + ' · ' + (S.terrain || []).length + ' créneau(x)</span></div><div class="dep-cal">';
      jours.forEach(d => {
        const l = parJour.get(ymd(d)) || [];
        const sites = [...new Set(l.map(c => c.site))];
        h += '<div class="dep-jour' + (l.length ? '' : ' vide') + (ymd(d) === ymd(new Date()) ? ' auj' : '') + '"><div class="dep-jt">' + esc(fDateCourt(ymd(d))) +
          (l.length ? '<span>' + l.length + ' · ' + esc(sites.join(', ')) + '</span>' : '') + '</div>';
        l.forEach(c => {
          h += '<div class="dep-cren ps-' + c.statut_install + '" data-site="' + c.dep_site_id + '">' +
            '<span class="dep-ch">' + esc(fHeure(c.debut)) + '</span><span><b>' + esc(c.nom) + '</b><span class="dep-sub">' + esc(PROFIL[c.profil] || c.profil) + ' · ' + esc(c.site) + '</span></span>' +
            (estAdmin() && !['installe', 'exclu'].includes(c.statut_install)
              ? '<span class="dep-cact"><button class="dep-btn sm ok" data-act="installe" data-id="' + c.participant_id + '" data-stop="1">Installé</button><button class="dep-btn sm ghost" data-act="absent" data-id="' + c.participant_id + '" data-stop="1">Absent</button></span>'
              : chip(ST_P[c.statut_install], 'ps-' + c.statut_install)) + '</div>';
        });
        h += '</div>';
      });
      return h + '</div>';
    }

    // ── onglet Intervenants ─────────────────────────────────────────────────
    function vueIntervenants() {
      const m = S.data.membres || [];
      const roles = estAdmin() ? ROLE_P : Object.fromEntries(Object.entries(ROLE_P).filter(([k]) => k !== 'admin'));
      let h = '<section class="dep-bloc"><h3>Intervenants du projet</h3><div class="dep-mtable">';
      m.forEach(x => {
        const modifiable = gere() && x.id_user !== S.data.moi.id_user && (estAdmin() || (peutInviter() && x.role !== 'admin'));
        h += '<div class="dep-mr' + (x.actif === false ? ' inactif' : '') + '"><div><b>' + esc(x.nom || '—') + '</b><span class="dep-sub">' +
          esc([x.organisation, x.email].filter(Boolean).join(' · ')) + (x.compte_actif === false ? ' · <span class="dep-attn">compte inactif</span>' : '') + '</span></div>' +
          '<div>' + (modifiable ? sel('role', x.role, roles, 'data-membre-role="' + x.id + '"') : chip(ROLE_P[x.role] || x.role, 'role-' + x.role)) + '</div>' +
          '<div>' + (estAdmin() && (x.role === 'chef_projet' || x.role === 'admin') && x.id_user !== S.data.moi.id_user
            ? '<label class="dep-mini"><input type="checkbox" data-membre-inv="' + x.id + '"' + (x.peut_inviter ? ' checked' : '') + '> peut inviter</label>'
            : (x.peut_inviter ? '<span class="dep-mini">peut inviter</span>' : '')) + '</div>' +
          '<div>' + (modifiable ? (x.actif === false ? '<button class="dep-btn sm ghost" data-act="membre_actif" data-id="' + x.id + '" data-v="1">Réactiver</button>' : '<button class="dep-btn sm ghost danger" data-act="membre_actif" data-id="' + x.id + '" data-v="0">Retirer</button>') : '') + '</div></div>';
      });
      h += '</div></section>';

      if (peutInviter()) {
        h += '<section class="dep-bloc"><h3>Ajouter quelqu\'un qui a déjà un compte One Data</h3>' +
          '<div class="dep-ligne-form"><input class="dep-in" data-act="cherche_user" placeholder="Nom ou e-mail (2 lettres minimum)">' +
          sel('add_role', 'codir', roles) + '</div>';
        if (S.cherche.length) {
          h += '<div class="dep-res">' + S.cherche.map(u => '<div class="dep-resl"><span><b>' + esc(u.nom) + '</b><span class="dep-sub">' + esc([u.role_od, u.site, u.email].filter(Boolean).join(' · ')) + '</span></span>' +
            (u.membre ? '<span class="dep-gris">déjà dans le projet</span>' : '<button class="dep-btn sm" data-act="ajouter_user" data-id="' + u.id_user + '">Ajouter</button>') + '</div>').join('') + '</div>';
        }
        h += '</section>';

        h += '<section class="dep-bloc"><h3>Inviter une personne extérieure</h3>' +
          '<p class="dep-desc">Un compte One Data sans site est créé : la personne ne voit que ce projet, aucune donnée commerciale. Pour les coachs du prestataire, choisissez « Coach ».</p>' +
          '<div class="dep-grille">' +
          champ('Prénom', '<input class="dep-in" data-inv="prenom">') + champ('Nom', '<input class="dep-in" data-inv="nom">') +
          champ('E-mail', '<input class="dep-in" type="email" data-inv="email">') + champ('Téléphone', '<input class="dep-in" data-inv="telephone">') +
          champ('Organisation', '<input class="dep-in" data-inv="organisation" placeholder="Ex. nom du prestataire">') +
          champ('Rôle dans le projet', sel('inv_role', 'coach', roles, 'data-inv="role_projet"')) +
          '</div>' + (estAdmin() ? '<label class="dep-mini"><input type="checkbox" data-inv="peut_inviter"> peut inviter (chefs de projet)</label>' : '') +
          '<div class="dep-actions"><button class="dep-btn" data-act="inviter">Créer le compte et inviter</button></div>';
        if (S.invite) {
          h += '<div class="dep-invite-ok"><b>' + esc(S.invite.message) + '</b>' +
            (S.invite.mail_prevu ? '<div class="dep-mini">Un e-mail d\'invitation part depuis support@one-data.fr' + (S.invite.temp_password ? ', sans le mot de passe : transmettez-le vous-même.' : '.') + '</div>' : '') +
            (S.invite.temp_password ? '<div>Adresse : <code>' + esc(S.invite.email) + '</code> · mot de passe temporaire : <code>' + esc(S.invite.temp_password) + '</code></div><div class="dep-mini">Affiché une seule fois. La personne le changera à sa première connexion.</div>' : '') +
            '<button class="dep-btn sm ghost" data-act="invite_ok">J\'ai noté</button></div>';
        }
        h += '</section>';
      }
      return h;
    }

    function vueMails() {
      const m = S.mails;
      if (!m) return '';
      const ko = m.erreurs > 0;
      return '<section class="dep-bloc"><h3>E-mails envoyés depuis support@one-data.fr</h3><div class="dep-mails">' +
        '<div><b>' + (m.envoyes_7j || 0) + '</b><span class="dep-sub">envoyé(s) sur 7 jours</span></div>' +
        '<div><b>' + (m.en_attente || 0) + '</b><span class="dep-sub">en attente</span></div>' +
        '<div' + (ko ? ' class="dep-attn"' : '') + '><b>' + (m.erreurs || 0) + '</b><span class="dep-sub">en erreur</span></div>' +
        (ko ? '<button class="dep-btn sm ghost" data-act="mails_relancer">Relancer les envois en erreur</button>' : '') +
        '</div>' + (ko && m.derniere_erreur ? '<div class="dep-mini dep-attn" style="margin-top:8px">Dernière erreur : ' + esc(m.derniere_erreur) + '</div>' : '') +
        (m.mail_actif === false ? '<div class="dep-mini" style="margin-top:8px">Les e-mails sont désactivés pour ce projet.</div>' : '') +
        '<div class="dep-mini dep-gris" style="margin-top:8px">Chaque notification du projet part aussi par e-mail. Les utilisateurs des sites pilotes n\'en reçoivent jamais.</div></section>';
    }
    function vueJournal() {
      const j = S.data.journal || [];
      return vueMails() + '<section class="dep-bloc"><h3>Journal du projet</h3>' + (j.length ? '<ul class="dep-journal">' + j.map(ligneJournal).join('') + '</ul>' : '<div class="dep-vide">Rien pour l\'instant.</div>') + '</section>';
    }

    // ── onglet Coaching ─────────────────────────────────────────────────────
    function vueCoaching() {
      const c = S.coach;
      if (!c) return '<div class="dep-vide">Chargement du coaching…</div>';
      const r = c.role;
      const sous = { sessions: 'Sessions', suivi: 'Suivi des parcours', parcours: 'Modules et parcours' };
      if (['admin', 'prestataire', 'chef_projet'].includes(r)) sous.prestations = 'Relevé du prestataire';
      let h = '<div class="dep-barre-outils"><div class="dep-filtres">' +
        Object.keys(sous).map(k => '<button class="dep-f' + (S.coachVue === k ? ' on' : '') + '" data-coachvue="' + k + '">' + esc(sous[k]) + '</button>').join('') + '</div>' +
        '<span class="dep-sous">Sessions de ' + esc(c.projet.capacite_session) + ' personnes maximum · parcours de ' + esc(c.projet.max_modules_parcours) +
        ' modules maximum · inscriptions ouvertes ' + esc(c.projet.delai_coaching_jours) + ' jours après l\'installation</span></div>';
      // Liste d'attente : alerte quand la demande dépasse l'offre.
      const tendus = (c.modules || []).filter(m => m.attente >= 3 && m.places_libres < m.attente);
      if (tendus.length) {
        h += '<div class="dep-alerte">' + tendus.map(m => '<div><b>' + esc(m.code) + ' ' + esc(m.titre) + '</b> : ' + m.attente + ' personne(s) en attente, ' +
          m.places_libres + ' place(s) libre(s). Ouvrez une session.</div>').join('') + '</div>';
      }
      if (S.coachVue === 'sessions') h += vueSessions(c);
      else if (S.coachVue === 'suivi') h += vueSuivi(c);
      else if (S.coachVue === 'parcours') h += vueParcours(c);
      else h += vuePrestations(c);
      return h;
    }

    function vueSessions(c) {
      const r = c.role;
      const peutCreer = ['admin', 'chef_projet', 'prestataire', 'coach'].includes(r);
      let h = '';
      const g = S.google, auto = !!(g && g.connecte);
      if (auto) h += '<div class="dep-gmeet ok"><span><b>Google Meet connecté</b> · ' + esc(g.email || '') + ' : chaque session reçoit son lien automatiquement, en accès libre.</span>' +
        (estAdmin() ? '<button class="dep-btn sm ghost" data-act="google_connecter">Changer de compte</button>' : '') + '</div>';
      else if (estAdmin()) h += '<div class="dep-gmeet"><span><b>Liens Google Meet automatiques</b> : connectez une fois le compte Google Workspace d\'Oropra pour que chaque session reçoive sa salle Meet.</span>' +
        '<button class="dep-btn sm" data-act="google_connecter">Connecter Google Meet</button></div>';
      if (peutCreer) {
        const mods = Object.fromEntries((c.modules || []).filter(m => m.actif).map(m => [String(m.id), m.code + ' · ' + m.titre]));
        const coachs = Object.fromEntries((c.coachs || []).map(x => [String(x.id_user), x.nom]));
        h += '<section class="dep-bloc"><h3>Ouvrir une session</h3><div class="dep-grille">' +
          champ('Module', sel('ns_module', '', mods, 'data-ns="module"')) +
          champ('Date et heure', '<input type="datetime-local" class="dep-in" step="900" data-ns="debut">') +
          (r !== 'coach' ? champ('Coach', sel('ns_coach', '', Object.assign({ '': '—' }, coachs), 'data-ns="coach"')) : '') +
          champ('Lien Google Meet', auto ? '<input class="dep-in" data-ns="lien" placeholder="Laisser vide : créé automatiquement">'
            : '<input class="dep-in" data-ns="lien" placeholder="https://meet.google.com/…">' +
            '<a class="dep-lien" href="https://meet.google.com/new" target="_blank" rel="noopener">Créer un Meet</a>') +
          champ('Capacité', '<input type="number" min="1" max="50" class="dep-in" data-ns="capacite" value="' + esc(c.projet.capacite_session) + '">') +
          '</div><div class="dep-actions"><button class="dep-btn" data-act="session_creer">Créer la session</button>' +
          '<span class="dep-mini">' + (auto ? 'Le lien Meet est créé à l\'enregistrement. ' : '« Créer un Meet » ouvre une réunion Google Meet vierge : copiez son lien ici. ') +
          'Les personnes en liste d\'attente et le coach sont prévenus, dans One Data et par e-mail.</span></div></section>';
      }
      const maintenant = Date.now();
      const liste = (c.sessions || []).filter(x => S.coachPassees ? new Date(x.debut).getTime() < maintenant - 3600000 : new Date(x.debut).getTime() >= maintenant - 3600000);
      if (S.coachPassees) liste.reverse();
      h += '<div class="dep-barre-outils"><div class="dep-filtres"><button class="dep-f' + (!S.coachPassees ? ' on' : '') + '" data-act="sess_avenir">À venir</button>' +
        '<button class="dep-f' + (S.coachPassees ? ' on' : '') + '" data-act="sess_passees">Passées (45 jours)</button></div><span class="dep-sous">' + liste.length + ' session(s)</span></div>';
      if (!liste.length) return h + '<div class="dep-vide">Aucune session.</div>';
      const parJour = new Map();
      liste.forEach(x => { const k = ymd(new Date(x.debut)); if (!parJour.has(k)) parJour.set(k, []); parJour.get(k).push(x); });
      const candidats = (c.suivi || []);
      parJour.forEach((l, k) => {
        h += '<div class="dep-gtitre">' + esc(fDateCourt(k)) + '</div>';
        l.forEach(x => {
          const plein = x.nb_inscrits >= x.capacite;
          h += '<section class="dep-bloc dep-sess st-s-' + x.statut + '"><div class="dep-sess-t">' +
            '<span class="dep-ch">' + esc(fHeure(x.debut)) + '</span>' +
            '<div class="dep-sess-c"><b>' + esc(x.code + ' · ' + x.module) + '</b><span class="dep-sub">' + esc(x.coach || 'Coach à désigner') + ' · ' + x.duree_min + ' min</span></div>' +
            chip(x.nb_inscrits + ' / ' + x.capacite + ' inscrit(s)', plein ? 'st-installe' : 'st-planifie') + chip(ST_SESS[x.statut] || x.statut, 'st-s-' + x.statut) +
            (x.lien_visio ? '<a class="dep-btn sm" href="' + esc(x.lien_visio) + '" target="_blank" rel="noopener">Rejoindre</a>'
              : (auto && x.peut_modifier && x.statut === 'planifiee' ? '<button class="dep-btn sm" data-act="sess_meet" data-id="' + x.id + '">Créer le lien Meet</button>' : '<span class="dep-attn dep-mini">lien visio manquant</span>')) +
            '</div>';
          if (x.peut_modifier && x.statut === 'planifiee') {
            h += '<div class="dep-sess-edit"><input class="dep-in" data-sess-lien="' + x.id + '" placeholder="Lien Google Meet" value="' + esc(x.lien_visio || '') + '">' +
              '<input type="datetime-local" class="dep-in" step="900" data-sess-debut="' + x.id + '" value="' + esc(versLocal(x.debut)) + '">' +
              '<button class="dep-btn sm ghost danger" data-act="sess_annuler" data-id="' + x.id + '">Annuler la session</button></div>';
          }
          if (x.inscrits) {
            h += '<div class="dep-ins">' + (x.inscrits.length ? x.inscrits.map(i =>
              '<div class="dep-insl ps-' + i.statut + '"><span><b>' + esc(i.nom) + '</b><span class="dep-sub">' + esc([i.site, PROFIL[i.profil] || i.profil, i.hors_parcours ? 'hors parcours' : ''].filter(Boolean).join(' · ')) + '</span></span>' +
              (x.peut_emarger && x.statut !== 'annulee'
                ? '<span class="dep-cact">' + ['present', 'absent', 'excuse'].map(st => '<button class="dep-btn sm ' + (i.statut === st ? (st === 'present' ? 'ok' : 'attn') : 'ghost') + '" data-act="emarger" data-id="' + i.id + '" data-v="' + st + '">' + ST_INS[st] + '</button>').join('') + '</span>'
                  + '<input class="dep-in dep-appr" data-ins-appr="' + i.id + '" placeholder="Appréciation (facultatif)" value="' + esc(i.appreciation || '') + '">'
                : chip(ST_INS[i.statut] || i.statut, 'ps-' + i.statut)) + '</div>').join('') : '<div class="dep-mini">Personne d\'inscrit pour l\'instant.</div>') + '</div>';
            if (x.peut_modifier && x.statut === 'planifiee' && !plein) {
              const deja = new Set(x.inscrits.map(i => i.participant_id));
              const opts = { '': 'Inscrire quelqu\'un…' };
              candidats.filter(p => !deja.has(p.participant_id)).forEach(p => {
                const st = p.modules ? p.modules[x.code] : null;
                if (st === 'fait' || st === 'inscrit') return;
                opts[String(p.participant_id)] = p.nom + ' (' + (p.site || '') + ')' + (st ? '' : ' · hors parcours');
              });
              h += '<div class="dep-sess-edit">' + sel('ajout', '', opts, 'data-sess-ajout="' + x.id + '"') + '</div>';
            }
          }
          h += '</section>';
        });
      });
      return h;
    }

    function vueSuivi(c) {
      const mods = (c.modules || []).filter(m => m.actif);
      let l = c.suivi || [];
      const sites = [...new Set(l.map(p => p.site).filter(Boolean))].sort();
      if (S.suiviSite) l = l.filter(p => p.site === S.suiviSite);
      if (S.suiviIncomplets) l = l.filter(p => p.requis > 0 && p.faits < p.requis);
      const nbReq = (c.suivi || []).filter(p => p.requis > 0).length, nbOk = (c.suivi || []).filter(p => p.requis > 0 && p.faits >= p.requis).length;
      let h = '<div class="dep-barre-outils"><div class="dep-filtres">' +
        sel('suivi_site', S.suiviSite, Object.assign({ '': 'Tous les sites' }, Object.fromEntries(sites.map(x => [x, x]))), 'data-act="suivi_site"') +
        '<label class="dep-mini"><input type="checkbox" data-act="suivi_incomplets"' + (S.suiviIncomplets ? ' checked' : '') + '> parcours incomplets seulement</label></div>' +
        '<span class="dep-sous">' + nbOk + ' parcours complet(s) sur ' + nbReq + ' · ' + l.length + ' affiché(s)</span>' +
        '<button class="dep-btn ghost" data-act="suivi_csv">Exporter (Excel)</button></div>';
      if (!l.length) return h + '<div class="dep-vide">Aucun utilisateur installé pour ce filtre.</div>';
      h += '<div class="dep-table dep-suivi"><div class="dep-tr dep-th" style="grid-template-columns:2fr 1.2fr 1fr ' + mods.map(() => '64px').join(' ') + ' 80px"><div>Utilisateur</div><div>Site</div><div>Inscriptions</div>' +
        mods.map(m => '<div title="' + esc(m.titre) + '">' + esc(m.code) + '</div>').join('') + '<div>Parcours</div></div>';
      l.forEach(p => {
        const ouvert = p.ouvre_le && new Date(p.ouvre_le) <= new Date();
        h += '<div class="dep-tr" style="grid-template-columns:2fr 1.2fr 1fr ' + mods.map(() => '64px').join(' ') + ' 80px"><div><b>' + esc(p.nom) + '</b><span class="dep-sub">' + esc(PROFIL[p.profil] || p.profil) + '</span></div>' +
          '<div>' + esc(p.site || '') + '</div><div class="dep-mini">' + (ouvert ? 'ouvertes' : 'le ' + fDate(p.ouvre_le)) + '</div>' +
          mods.map(m => { const st = p.modules ? p.modules[m.code] : null; return '<div>' + (st ? '<span class="dep-pastille pm-' + st + '" title="' + esc(ST_MOD[st] || st) + '">' + ({ fait: '✓', inscrit: '•', absent: '!', attente: '…', a_faire: '' })[st] + '</span>' : '<span class="dep-gris">—</span>') + '</div>'; }).join('') +
          '<div>' + (p.requis ? '<b class="' + (p.faits >= p.requis ? 'dep-ok' : '') + '">' + p.faits + ' / ' + p.requis + '</b>' : '<span class="dep-gris">—</span>') + '</div></div>';
      });
      h += '</div><div class="dep-legende">' + Object.keys(ST_MOD).map(k => '<span><span class="dep-pastille pm-' + k + '">' + ({ fait: '✓', inscrit: '•', absent: '!', attente: '…', a_faire: '' })[k] + '</span> ' + ST_MOD[k] + '</span>').join('') + '</div>';
      return h;
    }

    function vueParcours(c) {
      const admin = c.role === 'admin';
      const mods = (c.modules || []);
      const profils = ['vendeur', 'chef_ventes', 'secretaire', 'expert_produit', 'directeur', 'autre'];
      let h = '<section class="dep-bloc"><h3>Parcours par profil <span class="dep-gris">(' + c.projet.max_modules_parcours + ' modules maximum)</span></h3>' +
        '<div class="dep-table"><div class="dep-tr dep-th" style="grid-template-columns:1.6fr ' + mods.map(() => '1fr').join(' ') + '"><div>Profil</div>' + mods.map(m => '<div title="' + esc(m.titre) + '">' + esc(m.code) + '</div>').join('') + '</div>';
      profils.forEach(pf => {
        const sel = new Set((c.parcours || {})[pf] || []);
        h += '<div class="dep-tr" style="grid-template-columns:1.6fr ' + mods.map(() => '1fr').join(' ') + '"><div><b>' + esc(PROFIL[pf]) + '</b><span class="dep-sub">' + sel.size + ' module(s)</span></div>' +
          mods.map(m => '<div>' + (admin ? '<input type="checkbox" data-parcours="' + pf + '" data-code="' + esc(m.code) + '"' + (sel.has(m.code) ? ' checked' : '') + '>' : (sel.has(m.code) ? '<span class="dep-pastille pm-fait">✓</span>' : '<span class="dep-gris">—</span>')) + '</div>').join('') + '</div>';
      });
      h += '</div></section><section class="dep-bloc"><h3>Modules</h3>';
      mods.forEach(m => {
        h += '<div class="dep-mod' + (m.actif ? '' : ' inactif') + '">' + (admin
          ? '<input class="dep-in dep-mcode" data-mod="' + m.id + '" data-mf="code" value="' + esc(m.code) + '"><input class="dep-in dep-mtitre" data-mod="' + m.id + '" data-mf="titre" value="' + esc(m.titre) + '">' +
            '<input type="number" class="dep-in dep-mduree" data-mod="' + m.id + '" data-mf="duree_min" value="' + esc(m.duree_min) + '" title="Durée (min)">' +
            '<label class="dep-mini"><input type="checkbox" data-mod="' + m.id + '" data-mf="actif"' + (m.actif ? ' checked' : '') + '> actif</label>' +
            '<textarea class="dep-in dep-mdesc" data-mod="' + m.id + '" data-mf="description">' + esc(m.description || '') + '</textarea>'
          : '<b>' + esc(m.code + ' · ' + m.titre) + '</b> <span class="dep-gris">' + m.duree_min + ' min</span><div class="dep-desc">' + esc(m.description || '') + '</div>') + '</div>';
      });
      if (admin) h += '<div class="dep-mod"><input class="dep-in dep-mcode" data-nm="code" placeholder="M7"><input class="dep-in dep-mtitre" data-nm="titre" placeholder="Titre du module">' +
        '<input type="number" class="dep-in dep-mduree" data-nm="duree_min" value="60"><button class="dep-btn sm" data-act="module_ajouter">Ajouter</button>' +
        '<textarea class="dep-in dep-mdesc" data-nm="description" placeholder="Contenu de la session"></textarea></div>';
      return h + '</section>';
    }

    function vuePrestations(c) {
      const pr = S.presta || { lignes: [] };
      const l = pr.lignes || [];
      const tarif = pr.tarif_session;
      const presents = l.reduce((a, x) => a + x.presents, 0), inscrits = l.reduce((a, x) => a + x.inscrits, 0);
      let h = '<div class="dep-barre-outils"><div class="dep-filtres"><input type="month" class="dep-in" data-act="presta_mois" value="' + esc(S.prestaMois) + '"></div>' +
        (c.role === 'admin' ? '<span class="dep-planif"><label class="dep-mini">Prestataire <input class="dep-in" data-projet-f="prestataire_libelle" value="' + esc(c.projet.prestataire_libelle || '') + '"></label>' +
          '<label class="dep-mini">Tarif par session (€ HT) <input type="number" min="0" step="0.01" class="dep-in" data-projet-f="tarif_session" value="' + esc(c.projet.tarif_session ?? '') + '"></label></span>' : '') +
        '<button class="dep-btn ghost" data-act="presta_csv">Exporter (Excel)</button></div>';
      h += '<div class="dep-kpis">' + kpi('Sessions tenues', String(l.length), '') + kpi('Présents', presents + ' / ' + inscrits, pct(presents, inscrits) + ' % de présence') +
        kpi('Remplissage moyen', l.length ? (presents / l.length).toFixed(1).replace('.', ',') + ' / session' : '—', '') +
        (tarif != null ? kpi('Montant du mois', (l.length * tarif).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }), l.length + ' × ' + Number(tarif).toLocaleString('fr-FR') + ' € HT') : '') +
        kpi('Sessions à 1 présent', String(l.filter(x => x.presents <= 1).length), 'facturées plein tarif', l.some(x => x.presents <= 1) ? 'attn' : '') + '</div>';
      if (!l.length) return h + '<div class="dep-vide">Aucune session tenue sur ce mois.</div>';
      h += '<div class="dep-table"><div class="dep-tr dep-th" style="grid-template-columns:1.2fr 2fr 1.4fr .8fr .8fr .8fr .9fr"><div>Date</div><div>Module</div><div>Coach</div><div>Inscrits</div><div>Présents</div><div>Absents</div><div>Montant</div></div>';
      l.forEach(x => {
        h += '<div class="dep-tr" style="grid-template-columns:1.2fr 2fr 1.4fr .8fr .8fr .8fr .9fr"><div>' + esc(fDT(x.debut)) + '</div><div>' + esc(x.module) + '</div><div>' + esc(x.coach || '—') + '</div>' +
          '<div>' + x.inscrits + '</div><div><b class="' + (x.presents <= 1 ? 'dep-attn' : '') + '">' + x.presents + '</b></div><div>' + x.absents + '</div><div>' + (x.montant != null ? Number(x.montant).toLocaleString('fr-FR') + ' €' : '—') + '</div></div>';
      });
      return h + '</div>';
    }

    // ── onglet Cockpit ──────────────────────────────────────────────────────
    function adoptionDe(pid) { return S.adoption ? S.adoption.get(pid) : null; }
    function etatAdoption(a) {
      if (!a) return null;
      if (a.anciennete_jours > 7 && (!a.derniere_activite || (Date.now() - new Date(a.derniere_activite).getTime()) > 7 * 86400000)) return 'decroche';
      if (a.anciennete_jours >= 30) return a.jours_j30 >= SEUIL_J30 ? 'adopte' : 'irregulier';
      if (a.anciennete_jours >= 7) return a.jours_j7 >= 1 ? 'active' : 'inactif';
      return a.jours_j7 >= 1 ? 'active' : 'demarrage';
    }
    function vueCockpit() {
      const D = S.data, k = D.kpi || {}, C = S.cockpit || {}, p = D.projet;
      const sites = D.sites || [];
      const suivi = (S.coach && S.coach.suivi) || [];
      // Projection de fin : créneaux déjà posés, sinon rythme des 10 derniers jours ouvrés d'installation.
      const restants = C.restants || 0;
      let projection = null, mode = '';
      if (!restants) { projection = null; mode = 'terminé'; }
      else if (C.restants_planifies >= restants && C.dernier_creneau) { projection = new Date(C.dernier_creneau); mode = 'tous les créneaux sont posés'; }
      else {
        const jours = (C.installations_jour || []).slice(-10);
        const total = jours.reduce((a, x) => a + x.n, 0);
        const rythme = jours.length ? total / jours.length : 0;
        if (rythme > 0) {
          let reste = restants, d = new Date();
          while (reste > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) reste -= rythme; }
          projection = d; mode = 'au rythme actuel (' + rythme.toFixed(1).replace('.', ',') + ' installations par jour ouvré)';
        } else mode = 'aucune installation encore : projection impossible';
      }
      const butoir = p.date_butoir ? new Date(p.date_butoir + 'T23:59:59') : null;
      const ecart = projection && butoir ? Math.round((butoir - projection) / 86400000) : null;
      // Adoption sur les utilisateurs installés mesurés.
      let mesures = 0, actives = 0, adoptes = 0, eligJ30 = 0, decrocheurs = [];
      const parSite = new Map();
      suivi.forEach(u => {
        const a = adoptionDe(u.participant_id), e = etatAdoption(a);
        if (!parSite.has(u.dep_site_id)) parSite.set(u.dep_site_id, { n: 0, actifs: 0, j30: 0, adoptes: 0, dec: 0, coach: 0, req: 0 });
        const ps = parSite.get(u.dep_site_id);
        ps.n++; if (u.requis > 0) { ps.req++; if (u.faits >= u.requis) ps.coach++; }
        if (!a) return;
        mesures++; if (a.jours_j7 >= 1) { actives++; ps.actifs++; }
        if (a.anciennete_jours >= 30) { eligJ30++; ps.j30++; if (a.jours_j30 >= SEUIL_J30) { adoptes++; ps.adoptes++; } }
        if (e === 'decroche') { ps.dec++; decrocheurs.push({ u, a }); }
      });
      let h = '<div class="dep-kpis dep-kpis-c">' +
        kpi('Projection de fin', projection ? fDate(projection) : (restants ? '—' : 'Terminé'), mode, ecart != null && ecart < 0 ? 'warn' : '') +
        kpi('Par rapport à l\'échéance', ecart == null ? '—' : (ecart >= 0 ? ecart + ' j d\'avance' : (-ecart) + ' j de retard'), 'échéance ' + fDate(p.date_butoir), ecart != null && ecart < 0 ? 'warn' : '') +
        kpi('Utilisateurs installés', pct(k.installes, k.participants) + ' %', (k.installes || 0) + ' / ' + (k.participants || 0) + ' · ' + restants + ' restant(s)') +
        kpi('Parcours complets', pct(k.coaches, k.a_coacher) + ' %', (k.coaches || 0) + ' / ' + (k.a_coacher || 0) + ' · ' + (C.sessions_a_venir || 0) + ' session(s) à venir') +
        kpi('Activés à J+7', S.adoption ? pct(actives, mesures) + ' %' : '—', S.adoption ? actives + ' / ' + mesures + ' · objectif 80 %' : (S.adoptionErr ? 'mesure indisponible' : 'mesure en cours…'), S.adoption && mesures && pct(actives, mesures) < 80 ? 'attn' : '') +
        kpi('Adoptés à J+30', S.adoption ? (eligJ30 ? pct(adoptes, eligJ30) + ' %' : '—') : '—', S.adoption ? (eligJ30 ? adoptes + ' / ' + eligJ30 + ' · ' + SEUIL_J30 + ' jours actifs sur 30 · objectif 60 %' : 'personne n\'a encore 30 jours') : '', S.adoption && eligJ30 && pct(adoptes, eligJ30) < 60 ? 'attn' : '') +
        '</div>';
      // Alertes
      const al = [];
      if ((C.etapes_en_retard || 0) > 0) al.push(C.etapes_en_retard + ' étape(s) de site en retard sur leur échéance');
      if (C.sujets && C.sujets.hauts) al.push(C.sujets.hauts + ' sujet(s) ouvert(s) en priorité haute');
      if (C.sujets && C.sujets.en_retard) al.push(C.sujets.en_retard + ' sujet(s) en retard');
      if (k.sites_facturables) al.push(k.sites_facturables + ' site(s) prêt(s) à facturer');
      if (decrocheurs.length) al.push(decrocheurs.length + ' utilisateur(s) qui décrochent (aucune activité depuis 7 jours)');
      if (al.length) h += '<div class="dep-alerte">' + al.map(x => '<div>' + esc(x) + '</div>').join('') + '</div>';
      // Rythme des installations (par semaine)
      const sem = new Map();
      (C.installations_jour || []).forEach(x => { const l = ymd(lundi(new Date(x.jour + 'T12:00:00'))); sem.set(l, (sem.get(l) || 0) + x.n); });
      if (sem.size) {
        const max = Math.max(...sem.values());
        h += '<section class="dep-bloc"><h3>Installations par semaine</h3><div class="dep-histo">' +
          [...sem.entries()].sort().map(([d, n]) => '<div class="dep-hb"><span class="dep-hv">' + n + '</span><i style="height:' + Math.max(4, Math.round(90 * n / max)) + 'px"></i><span class="dep-hl">' + esc(fDate(d).slice(0, 5)) + '</span></div>').join('') + '</div></section>';
      }
      // Classement des sites
      const lignes = sites.map(s => {
        const ps = parSite.get(s.id) || { n: 0, actifs: 0, j30: 0, adoptes: 0, dec: 0, coach: 0, req: 0 };
        const base = s.nb_participants - s.nb_exclus;
        const score = (pct(s.nb_installes, base) + pct(ps.coach, ps.req) + (S.adoption ? pct(ps.actifs, ps.n) : 0)) / (S.adoption ? 3 : 2);
        return { s, ps, base, score };
      }).sort((a, b) => b.score - a.score);
      h += '<section class="dep-bloc"><h3>Classement des sites</h3><div class="dep-table"><div class="dep-tr dep-th dep-cl"><div>#</div><div>Site</div><div>Installés</div><div>Parcours complets</div><div>Activés J+7</div><div>Adoptés J+30</div><div>Décrochent</div></div>' +
        lignes.map((l, i) => '<div class="dep-tr dep-cl dep-ligne" data-site="' + l.s.id + '"><div><b>' + (i + 1) + '</b></div><div><b>' + esc(l.s.nom) + '</b>' + (l.s.est_pilote ? ' ' + chip('Pilote', 'st-pilote') : '') + '<span class="dep-sub">' + esc(ST_SITE[l.s.statut] || l.s.statut) + '</span></div>' +
          '<div>' + barre(l.s.nb_installes, l.base) + '<span class="dep-sub">' + l.s.nb_installes + ' / ' + l.base + '</span></div>' +
          '<div>' + barre(l.ps.coach, l.ps.req) + '<span class="dep-sub">' + l.ps.coach + ' / ' + l.ps.req + '</span></div>' +
          '<div>' + (S.adoption && l.ps.n ? barre(l.ps.actifs, l.ps.n) + '<span class="dep-sub">' + l.ps.actifs + ' / ' + l.ps.n + '</span>' : '<span class="dep-gris">—</span>') + '</div>' +
          '<div>' + (S.adoption && l.ps.j30 ? barre(l.ps.adoptes, l.ps.j30) + '<span class="dep-sub">' + l.ps.adoptes + ' / ' + l.ps.j30 + '</span>' : '<span class="dep-gris">—</span>') + '</div>' +
          '<div>' + (l.ps.dec ? '<b class="dep-attn">' + l.ps.dec + '</b>' : '<span class="dep-gris">0</span>') + '</div></div>').join('') + '</div></section>';
      // Décrocheurs
      if (decrocheurs.length && gere()) {
        decrocheurs.sort((x, y) => new Date(x.a.derniere_activite || 0) - new Date(y.a.derniere_activite || 0));
        h += '<section class="dep-bloc"><h3>Utilisateurs qui décrochent</h3>' + decrocheurs.map(({ u, a }) =>
          '<div class="dep-insl"><span><b>' + esc(u.nom) + '</b><span class="dep-sub">' + esc([u.site, PROFIL[u.profil] || u.profil].join(' · ')) + ' · dernière activité ' + (a.derniere_activite ? fDate(a.derniere_activite) : 'jamais') + ' · ' + a.jours_30_derniers + ' jour(s) actif(s) sur 30</span></span>' +
          '<button class="dep-btn sm ghost" data-act="alerter_chef" data-id="' + u.participant_id + '">Prévenir son chef des ventes</button></div>').join('') + '</section>';
      }
      if (S.adoptionErr) h += '<div class="dep-mini dep-gris">Adoption : ' + esc(S.adoptionErr) + '</div>';
      else if (S.adoption) h += '<div class="dep-mini dep-gris">Adoption mesurée par la télémétrie One Data : un jour actif = au moins 2 minutes d\'utilisation. Activé = au moins 1 jour actif dans la semaine qui suit l\'installation ; adopté = au moins ' + SEUIL_J30 + ' jours actifs dans les 30 jours.</div>';
      return h;
    }

    // ── onglet Sujets ───────────────────────────────────────────────────────
    function vueSujets() {
      const L = S.sujets || [];
      const f = S.sujetFiltre;
      const l = L.filter(x => f === 'tous' ? true : f === 'mes' ? x.mien : f === 'risques' ? x.nature === 'risque' && ['ouvert', 'en_cours'].includes(x.statut)
        : f === 'clos' ? ['resolu', 'sans_suite'].includes(x.statut) : ['ouvert', 'en_cours'].includes(x.statut));
      const filtres = { ouverts: 'Ouverts', mes: 'Mes sujets', risques: 'Risques', clos: 'Clos', tous: 'Tous' };
      let h = '<div class="dep-barre-outils"><div class="dep-filtres">' + Object.keys(filtres).map(k => '<button class="dep-f' + (f === k ? ' on' : '') + '" data-act="sujet_filtre" data-v="' + k + '">' + filtres[k] + '</button>').join('') + '</div>' +
        '<button class="dep-btn" data-act="sujet_nouveau">Nouveau sujet</button></div>';
      if (S.sujetNouveau) h += formSujet(null);
      if (!l.length) return h + '<div class="dep-vide">Aucun sujet pour ce filtre.</div>';
      h += '<div class="dep-table"><div class="dep-tr dep-th dep-sj"><div>Sujet</div><div>Nature</div><div>Priorité</div><div>Statut</div><div>Pilote</div><div>Échéance</div></div>';
      l.forEach(x => {
        const retard = x.echeance && ['ouvert', 'en_cours'].includes(x.statut) && new Date(x.echeance + 'T23:59:59') < new Date();
        h += '<div class="dep-tr dep-sj dep-ligne" data-act="sujet_ouvrir" data-id="' + x.id + '"><div><b>' + esc(x.titre) + '</b><span class="dep-sub">' + esc([SUJ_CAT[x.categorie], x.site].filter(Boolean).join(' · ')) + (x.nb_commentaires ? ' · ' + x.nb_commentaires + ' commentaire(s)' : '') + '</span></div>' +
          '<div>' + chip(SUJ_NAT[x.nature], 'nat-' + x.nature) + '</div><div>' + chip(SUJ_PRIO[x.priorite], 'prio-' + x.priorite) + '</div><div>' + chip(SUJ_ST[x.statut], 'sst-' + x.statut) + '</div>' +
          '<div>' + esc(x.pilote || '—') + (x.co_noms && x.co_noms.length ? '<span class="dep-sub">+ ' + x.co_noms.length + ' co-intervenant(s)</span>' : '') + '</div>' +
          '<div' + (retard ? ' class="dep-attn"' : '') + '>' + (x.echeance ? fDate(x.echeance) : '<span class="dep-gris">—</span>') + '</div></div>';
      });
      return h + '</div>';
    }
    function formSujet(x) {
      const membres = Object.fromEntries((S.data.membres || []).filter(m => m.actif !== false && m.id_user).map(m => [String(m.id_user), m.nom]));
      const sites = Object.assign({ '': 'Tout le projet' }, Object.fromEntries((S.data.sites || []).map(s => [String(s.id), s.nom])));
      const v = x || { categorie: 'autre', nature: 'sujet', priorite: 'moyenne', statut: 'ouvert', pilote_id_user: S.data.moi.id_user, co_intervenants: [] };
      const ro = x && !x.peut_modifier ? ' disabled' : '';
      return '<section class="dep-bloc dep-fsujet"' + (x ? '' : ' data-nouveau="1"') + '>' + (x ? '' : '<h3>Nouveau sujet</h3>') +
        '<div class="dep-grille">' +
        champ('Titre', '<input class="dep-in" data-sj="titre" value="' + esc(v.titre || '') + '"' + ro + '>') +
        champ('Nature', sel('sj_nat', v.nature, SUJ_NAT, 'data-sj="nature"' + ro)) +
        champ('Catégorie', sel('sj_cat', v.categorie, SUJ_CAT, 'data-sj="categorie"' + ro)) +
        champ('Priorité', sel('sj_prio', v.priorite, SUJ_PRIO, 'data-sj="priorite"' + ro)) +
        champ('Statut', sel('sj_st', v.statut, SUJ_ST, 'data-sj="statut"' + ro)) +
        champ('Site', sel('sj_site', String(v.dep_site_id || ''), sites, 'data-sj="dep_site_id"' + ro)) +
        champ('Pilote', sel('sj_pil', String(v.pilote_id_user || ''), Object.assign({ '': '—' }, membres), 'data-sj="pilote_id_user"' + ro)) +
        champ('Échéance', '<input type="date" class="dep-in" data-sj="echeance" value="' + esc(v.echeance || '') + '"' + ro + '>') +
        champ('Preuve ou lien', '<input class="dep-in" data-sj="preuve" placeholder="Référence, lien vers un document" value="' + esc(v.preuve || '') + '"' + ro + '>') +
        '</div><div class="dep-champ"><label>Co-intervenants</label><div class="dep-co">' + Object.keys(membres).map(id => '<span class="dep-coi"><input id="sjco' + id + (x ? 'e' : 'n') + '" type="checkbox" data-sjco="' + id + '"' +
          ((v.co_intervenants || []).map(String).includes(id) ? ' checked' : '') + ro + '><label for="sjco' + id + (x ? 'e' : 'n') + '">' + esc(membres[id]) + '</label></span>').join('') + '</div></div>' +
        '<textarea class="dep-in dep-note" data-sj="description" placeholder="Description, contexte, ce qui est attendu"' + ro + '>' + esc(v.description || '') + '</textarea>' +
        (!x || x.peut_modifier ? '<div class="dep-actions"><button class="dep-btn" data-act="sujet_enregistrer"' + (x ? ' data-id="' + x.id + '"' : '') + '>Enregistrer</button>' +
          (x ? '' : '<button class="dep-btn ghost" data-act="sujet_annuler">Annuler</button>') + '</div>' : '') + '</section>';
    }
    function vueSujetFiche() {
      const x = S.sujet;
      return '<div class="dep-voile" data-act="sujet_fermer"></div><aside class="dep-panneau">' +
        '<div class="dep-ph"><div><h2>' + esc(x.titre) + '</h2><div class="dep-sous">' + esc(SUJ_NAT[x.nature] + ' · créé par ' + (x.auteur || '—') + ' le ' + fDate(x.created_at)) + '</div></div>' +
        '<button class="dep-x" data-act="sujet_fermer" aria-label="Fermer">×</button></div>' + formSujet(x) +
        '<section class="dep-bloc"><h3>Commentaires</h3>' + ((x.commentaires || []).length ? '<ul class="dep-journal">' + x.commentaires.map(c => '<li><span class="dep-jq">' + esc(fDT(c.cree_le)) + '</span><span>' + esc(c.texte) + '</span><span class="dep-gris">' + esc(c.par || '') + '</span></li>').join('') + '</ul>' : '<div class="dep-mini">Aucun commentaire.</div>') +
        '<div class="dep-ligne-form" style="margin-top:10px"><input class="dep-in" data-act="sujet_comm_txt" placeholder="Ajouter un commentaire"><button class="dep-btn" data-act="sujet_commenter">Publier</button></div></section></aside>';
    }

    // ── Ma formation (utilisateur coaché) ───────────────────────────────────
    function vueFormation(seule) {
      const F = S.formation || [];
      let h = seule ? '<div class="dep-head dep-head-f"><div class="dep-titre"><div><h1>Ma formation One Data</h1><div class="dep-sous">Choisissez vos séances de coaching en visio (1 h, 3 personnes maximum).</div></div>' +
        '<button class="dep-btn ghost" data-act="formation_rafraichir">Actualiser</button></div></div><div class="dep-corps">' : '';
      if (!F.length) return h + '<div class="dep-vide">Vous n\'avez pas encore de parcours de coaching.</div>' + (seule ? '</div>' : '');
      F.forEach(f => {
        const faits = f.modules.filter(m => m.fait).length;
        h += '<section class="dep-bloc"><h3>' + esc(f.projet) + ' <span class="dep-gris">· ' + esc(f.site || '') + ' · ' + esc(PROFIL[f.profil] || f.profil) + '</span></h3>' +
          '<div class="dep-etat">' + chip(faits + ' / ' + f.modules.length + ' module(s) suivi(s)', faits === f.modules.length ? 'st-installe' : 'st-planifie') +
          (f.ouvert ? '<span>Vos inscriptions sont ouvertes.</span>' : '<span>Vos inscriptions ouvrent le <b>' + esc(fDate(f.ouvre_le)) + '</b> (une semaine après votre installation).</span>') + '</div>';
        f.modules.forEach(m => {
          h += '<div class="dep-fmod' + (m.fait ? ' fait' : '') + '"><div class="dep-fmod-t"><b>' + esc(m.titre) + '</b><span class="dep-gris"> · ' + m.duree_min + ' min</span>' +
            (m.fait ? chip('Suivi', 'st-installe') : '') + '</div>' + (m.description ? '<div class="dep-desc">' + esc(m.description) + '</div>' : '');
          if (m.fait) { h += '</div>'; return; }
          if (m.inscription) {
            const i = m.inscription;
            h += '<div class="dep-finsc"><span>Inscrit le <b>' + esc(fDT(i.debut)) + '</b>' + (i.coach ? ' avec ' + esc(i.coach) : '') + '</span>' +
              (i.lien_visio ? '<a class="dep-btn sm" href="' + esc(i.lien_visio) + '" target="_blank" rel="noopener">Rejoindre la visio</a>' : '<span class="dep-mini">le lien de la visio vous sera envoyé</span>') +
              '<button class="dep-btn sm ghost" data-act="m_desinscrire" data-id="' + i.id + '">Me désinscrire</button></div>';
          } else if (m.creneaux && m.creneaux.length) {
            h += '<div class="dep-fcren">' + m.creneaux.map(c => '<button class="dep-creneau" data-act="m_inscrire" data-id="' + c.session_id + '"><b>' + esc(fDateCourt(c.debut)) + '</b> ' + esc(fHeure(c.debut)) +
              '<span class="dep-sub">' + c.places + ' place(s)' + (c.coach ? ' · ' + esc(c.coach) : '') + '</span></button>').join('') + '</div>';
          } else {
            h += '<div class="dep-finsc"><span class="dep-mini">' + (f.ouvert ? 'Aucun créneau disponible pour l\'instant.' : 'Les créneaux s\'afficheront à l\'ouverture de vos inscriptions.') + '</span>' +
              (m.attente ? '<span class="dep-mini">Vous serez prévenu dès qu\'une session s\'ouvre.</span><button class="dep-btn sm ghost" data-act="m_attente" data-id="' + m.id + '" data-v="0">Ne plus être prévenu</button>'
                : '<button class="dep-btn sm" data-act="m_attente" data-id="' + m.id + '" data-v="1">Prévenez-moi</button>') + '</div>';
          }
          h += '</div>';
        });
        h += '</section>';
      });
      return h + (seule ? '</div>' : '');
    }

    function csv(nom, lignes) {
      const txt = '﻿' + lignes.map(l => l.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(';')).join('\r\n');
      const a = doc.createElement('a');
      a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' }));
      a.download = nom + '.csv'; doc.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }

    // ── rendu principal ─────────────────────────────────────────────────────
    function render() {
      let h = STYLE;
      if (S.err && !S.data) h += '<div class="dep-wrap"><div class="dep-vide dep-err">' + esc(S.err) + '</div></div>';
      else if (!S.projetId && S.onglet === 'formation' && S.formation) h += '<div class="dep-wrap">' + vueFormation(true) + '</div>';
      else if (!S.projetId && S.projets && !S.busy && S._charge) h += '<div class="dep-wrap"><div class="dep-vide">Vous ne faites partie d\'aucun projet de déploiement.</div></div>';
      else if (!S.data) h += '<div class="dep-wrap"><div class="dep-vide">Chargement…</div></div>';
      else {
        h += '<div class="dep-wrap">' + enTete() + '<div class="dep-corps">' +
          (S.onglet === 'sites' ? vueSites() : S.onglet === 'terrain' ? vueTerrain() : S.onglet === 'intervenants' ? vueIntervenants()
            : S.onglet === 'coaching' ? vueCoaching() : S.onglet === 'formation' ? vueFormation(false)
            : S.onglet === 'cockpit' ? vueCockpit() : S.onglet === 'sujets' ? vueSujets() : vueJournal()) +
          '</div></div>' + (S.siteId ? vueFiche() : '') + (S.sujetId && S.sujet ? vueSujetFiche() : '');
      }
      if (S.toast) h += '<div class="dep-toast ' + (S.toast.type === 'err' ? 'err' : '') + '">' + esc(S.toast.msg) + '</div>';
      if (S.busy) h += '<div class="dep-busy"></div>';
      // préserver le défilement du panneau et le focus de la recherche
      const pan = __anchor.querySelector('.dep-panneau'); const top = pan ? pan.scrollTop : 0;
      const focus = doc.activeElement && __anchor.contains(doc.activeElement) ? doc.activeElement.getAttribute('data-act') : null;
      __anchor.innerHTML = h;
      const pan2 = __anchor.querySelector('.dep-panneau'); if (pan2) pan2.scrollTop = top;
      if (focus === 'recherche' || focus === 'cherche_user') {
        const el = __anchor.querySelector('[data-act="' + focus + '"]');
        if (el) { el.focus(); const v = el.value; el.value = ''; el.value = v; }
      }
    }

    // ── événements ──────────────────────────────────────────────────────────
    __anchor.addEventListener('click', async ev => {
      const t = ev.target.closest('[data-act],[data-tab],[data-filtre],[data-site],[data-coachvue]');
      if (!t || !__anchor.contains(t)) return;
      if (t.dataset.stop) ev.stopPropagation();
      if (t.dataset.tab) {
        S.onglet = t.dataset.tab; S.cherche = [];
        if (S.onglet === 'terrain') await chargerTerrain(true);
        if (S.onglet === 'coaching') await chargerCoaching(true);
        if (S.onglet === 'formation') await chargerFormation(true);
        if (S.onglet === 'cockpit') { if (!S.coach) await chargerCoaching(true); await chargerCockpit(true); }
        if (S.onglet === 'sujets') await chargerSujets(true);
        if (S.onglet === 'journal') await chargerMails(true);
        render(); return;
      }
      if (t.dataset.filtre) { S.filtre = t.dataset.filtre; render(); return; }
      if (t.dataset.coachvue) { S.coachVue = t.dataset.coachvue; if (S.coachVue === 'prestations') await chargerPresta(true); render(); return; }
      const a = t.dataset.act;
      if (!a && t.dataset.site) { if (ev.target.closest('button,select,input')) return; await chargerSite(Number(t.dataset.site)); return; }
      const id = Number(t.dataset.id);
      switch (a) {
        case 'rafraichir': await chargerProjet(); toast('Actualisé'); break;
        case 'fermer': S.siteId = null; S.site = null; render(); break;
        case 'sync': {
          const r = await action('dep_participants_synchroniser', { p_dep_site: S.siteId }, null, async r => { await apresSite(r.site); });
          if (r) {
            const v = r.a_verifier || [];
            toast(r.ajoutes + ' utilisateur(s) ajouté(s)' + (v.length ? ' · à vérifier : ' + v.map(x => x.nom + ' (' + x.raison + ')').join(', ') : ''), v.length ? 'err' : 'ok');
          }
          break;
        }
        case 'csv': exporterCsv(); break;
        case 'planifier': {
          const jour = __anchor.querySelector('[data-f="pl_jour"]').value; const heure = __anchor.querySelector('[data-f="pl_heure"]').value || '09:00';
          if (!jour) { toast('Choisissez le premier jour', 'err'); break; }
          await action('dep_terrain_planifier', { p_dep_site: S.siteId, p_jour: jour, p_heure: heure, p_replanifier: false }, null,
            async r => { await apresSite(r.site); toast(r.creneaux + ' créneau(x) posé(s)'); });
          break;
        }
        case 'facturer': {
          const nomSite = (S.data.sites.find(x => x.id === id) || {}).nom || (S.site && S.site.site.nom) || '';
          if (!win.confirm('Déclencher la facturation du site ' + nomSite + ' ?\nTous ses utilisateurs sont installés (ou exclus avec motif).')) break;
          await action('dep_facturation_declencher', { p_dep_site: id }, 'Facturation déclenchée', async r => {
            if (S.siteId === id) S.site = r;
            S.data = await rpc('dep_projet_lire', { p_projet: S.projetId }); render();
          });
          break;
        }
        case 'annuler_fact': {
          const motif = win.prompt('Motif de l\'annulation de la facturation ?'); if (!motif) break;
          await action('dep_facturation_annuler', { p_dep_site: S.siteId, p_motif: motif }, 'Facturation annulée');
          break;
        }
        case 'cloturer':
          if (!win.confirm('Clôturer ce site ? Le déploiement y sera considéré comme terminé.')) break;
          await action('dep_site_maj', { p_dep_site: S.siteId, p_champs: { statut: 'termine' } }, 'Site clôturé'); break;
        case 'rouvrir': await action('dep_site_maj', { p_dep_site: S.siteId, p_champs: { statut: 'rouvrir' } }, 'Site rouvert'); break;
        case 'todo': if (S.todo.has(id)) S.todo.delete(id); else S.todo.add(id); render(); break;
        case 'tache': await action('dep_tache_maj', { p_participant: id, p_code: t.dataset.code, p_statut: t.dataset.v }); break;
        case 'installe': await action('dep_participant_maj', { p_participant: id, p_statut: 'installe' }, 'Installation enregistrée'); break;
        case 'absent': await action('dep_participant_maj', { p_participant: id, p_statut: 'absent' }, 'Absence enregistrée'); break;
        case 'terrain_prec': S.terrainDebut = new Date(S.terrainDebut.getTime() - 14 * 86400000); await chargerTerrain(); break;
        case 'terrain_suiv': S.terrainDebut = new Date(S.terrainDebut.getTime() + 14 * 86400000); await chargerTerrain(); break;
        case 'terrain_auj': S.terrainDebut = lundi(new Date()); await chargerTerrain(); break;
        case 'ajouter_user': {
          const r = __anchor.querySelector('[data-f="add_role"]').value;
          await action('dep_membre_ajouter', { p_projet: S.projetId, p_id_user: id, p_role: r, p_peut_inviter: false, p_organisation: null },
            'Intervenant ajouté', async d => { S.data = d; S.cherche = []; render(); });
          break;
        }
        case 'membre_actif':
          await action('dep_membre_maj', { p_membre: id, p_actif: t.dataset.v === '1' }, t.dataset.v === '1' ? 'Intervenant réactivé' : 'Intervenant retiré',
            async d => { S.data = d; render(); });
          break;
        case 'inviter': {
          const v = k => { const el = __anchor.querySelector('[data-inv="' + k + '"]'); return el ? (el.type === 'checkbox' ? el.checked : el.value.trim()) : ''; };
          const body = { projet_id: S.projetId, prenom: v('prenom'), nom: v('nom'), email: v('email'), telephone: v('telephone') || null,
                         organisation: v('organisation') || null, role_projet: v('role_projet'), peut_inviter: !!v('peut_inviter') };
          if (!body.email || !body.prenom || !body.nom) { toast('Prénom, nom et e-mail sont obligatoires', 'err'); break; }
          t.disabled = true;
          try {
            const res = await ctx.fn('dep-inviter', body); const j = await res.json();
            if (!res.ok || j.error) throw new Error(j.error + (j.detail ? ' (' + j.detail + ')' : ''));
            S.invite = j; S.data = await rpc('dep_projet_lire', { p_projet: S.projetId }); render();
          } catch (e) { toast(e.message, 'err'); t.disabled = false; }
          break;
        }
        case 'invite_ok': S.invite = null; render(); break;
        case 'sess_avenir': S.coachPassees = false; render(); break;
        case 'sess_passees': S.coachPassees = true; render(); break;
        case 'session_creer': {
          const v = k => { const el = __anchor.querySelector('[data-ns="' + k + '"]'); return el ? el.value.trim() : ''; };
          if (!v('module') || !v('debut')) { toast('Choisissez le module, la date et l\'heure', 'err'); break; }
          const debutIso = new Date(v('debut')).toISOString(), modId = Number(v('module')), lienSaisi = v('lien');
          const avant = new Set(((S.coach && S.coach.sessions) || []).map(x => x.id));
          await action('dep_session_creer', { p_projet: S.projetId, p_module_id: modId, p_debut: debutIso,
            p_coach: v('coach') ? Number(v('coach')) : null, p_lien: lienSaisi || null, p_capacite: v('capacite') ? Number(v('capacite')) : null,
            p_duree_min: null, p_note: null }, 'Session créée', async d => { S.coach = d; render(); });
          if (!lienSaisi && S.google && S.google.connecte && S.coach) {
            const nouvelle = (S.coach.sessions || []).find(x => !avant.has(x.id) && x.module_id === modId && !x.lien_visio);
            if (nouvelle && await creerMeet(nouvelle.id, true)) { toast('Lien Google Meet créé'); await chargerCoaching(); }
          }
          break;
        }
        case 'sess_meet': {
          t.disabled = true;
          if (await creerMeet(id)) { toast('Lien Google Meet créé'); await chargerCoaching(); } else t.disabled = false;
          break;
        }
        case 'google_connecter': {
          try {
            const res = await ctx.fn('dep-google', { action: 'connecter', projet_id: S.projetId });
            const j = await res.json().catch(() => ({}));
            if (!res.ok || j.error) throw new Error(j.error || ('Erreur ' + res.status));
            win.open(j.url, 'od_google_meet', 'width=520,height=680');
          } catch (e) { toast(e.message, 'err'); }
          break;
        }
        case 'mails_relancer':
          try { S.mails = await rpc('dep_mails_relancer', { p_projet: S.projetId }); toast((S.mails.relances || 0) + ' e-mail(s) remis dans la file'); } catch (e) { toast(e.message, 'err'); }
          render(); break;
        case 'sess_annuler':
          if (!win.confirm('Annuler cette session ? Les inscrits sont prévenus dans One Data.')) break;
          await action('dep_session_maj', { p_session: id, p_champs: { statut: 'annulee' } }, 'Session annulée', async d => { S.coach = d; render(); });
          break;
        case 'emarger':
          await action('dep_inscription_maj', { p_inscription: id, p_statut: t.dataset.v, p_appreciation: null }, 'Émargement enregistré', async d => { S.coach = d; render(); });
          break;
        case 'suivi_csv': {
          const mods = (S.coach.modules || []).filter(m => m.actif);
          const l = [['Utilisateur', 'Site', 'Profil', 'Inscriptions ouvertes le'].concat(mods.map(m => m.code + ' ' + m.titre)).concat(['Modules suivis', 'Modules requis'])];
          (S.coach.suivi || []).forEach(p => l.push([p.nom, p.site, PROFIL[p.profil] || p.profil, p.ouvre_le ? fDate(p.ouvre_le) : '']
            .concat(mods.map(m => ST_MOD[(p.modules || {})[m.code]] || '')).concat([p.faits, p.requis])));
          csv('Suivi des parcours de coaching', l);
          break;
        }
        case 'presta_csv': {
          const l = [['Date', 'Heure', 'Module', 'Coach', 'Inscrits', 'Présents', 'Absents', 'Montant HT']];
          ((S.presta || {}).lignes || []).forEach(x => l.push([fDate(x.debut), fHeure(x.debut), x.module, x.coach || '', x.inscrits, x.presents, x.absents, x.montant != null ? String(x.montant).replace('.', ',') : '']));
          csv('Relevé prestataire ' + S.prestaMois, l);
          break;
        }
        case 'module_ajouter': {
          const v = k => { const el = __anchor.querySelector('[data-nm="' + k + '"]'); return el ? el.value.trim() : ''; };
          if (!v('code') || !v('titre')) { toast('Code et titre obligatoires', 'err'); break; }
          await action('dep_module_enregistrer', { p_projet: S.projetId, p_id: null, p_code: v('code'), p_titre: v('titre'), p_description: v('description') || null,
            p_duree_min: Number(v('duree_min')) || 60, p_ordre: (S.coach.modules || []).length + 1, p_actif: true }, 'Module ajouté', async d => { S.coach = d; render(); });
          break;
        }
        case 'formation_rafraichir': await chargerFormation(); break;
        case 'alerter_chef': {
          if (!win.confirm('Envoyer une notification à son chef des ventes dans One Data ?')) break;
          try { const n = await rpc('dep_alerter_chef', { p_participant: id, p_message: null }); toast(n + ' chef(s) des ventes prévenu(s)'); } catch (e) { toast(e.message, 'err'); }
          break;
        }
        case 'sujet_filtre': S.sujetFiltre = t.dataset.v; render(); break;
        case 'sujet_nouveau': S.sujetNouveau = true; render(); break;
        case 'sujet_annuler': S.sujetNouveau = false; render(); break;
        case 'sujet_ouvrir': S.sujetId = id; try { S.sujet = await rpc('dep_sujet_lire', { p_sujet: id }); } catch (e) { toast(e.message, 'err'); S.sujetId = null; } render(); break;
        case 'sujet_fermer': S.sujetId = null; S.sujet = null; render(); break;
        case 'sujet_enregistrer': {
          const box = t.closest('.dep-fsujet');
          const champs = {};
          box.querySelectorAll('[data-sj]').forEach(el => { champs[el.dataset.sj] = el.value; });
          champs.co_intervenants = [...box.querySelectorAll('[data-sjco]')].filter(el => el.checked).map(el => Number(el.dataset.sjco));
          if (!String(champs.titre || '').trim()) { toast('Le titre est obligatoire', 'err'); break; }
          try {
            const r = await rpc('dep_sujet_enregistrer', { p_projet: S.projetId, p_id: t.dataset.id ? Number(t.dataset.id) : null, p_champs: champs });
            if (t.dataset.id) S.sujet = r; else S.sujetNouveau = false;
            await chargerSujets(true); try { S.cockpit = await rpc('dep_cockpit', { p_projet: S.projetId }); } catch (e) {}
            toast('Sujet enregistré');
          } catch (e) { toast(e.message, 'err'); }
          render(); break;
        }
        case 'sujet_commenter': {
          const el = __anchor.querySelector('[data-act="sujet_comm_txt"]');
          if (!el || !el.value.trim()) break;
          try { S.sujet = await rpc('dep_sujet_commenter', { p_sujet: S.sujetId, p_texte: el.value }); await chargerSujets(true); } catch (e) { toast(e.message, 'err'); }
          render(); break;
        }
        case 'm_inscrire': {
          t.disabled = true;
          try { S.formation = await rpc('dep_m_inscrire', { p_session: id }); toast('Inscription enregistrée'); } catch (e) { toast(e.message, 'err'); }
          render(); break;
        }
        case 'm_desinscrire': {
          if (!win.confirm('Vous désinscrire de cette séance ?')) break;
          try { S.formation = await rpc('dep_m_desinscrire', { p_inscription: id }); toast('Désinscription enregistrée'); } catch (e) { toast(e.message, 'err'); }
          render(); break;
        }
        case 'm_attente': {
          try { S.formation = await rpc('dep_m_attente', { p_module: id, p_actif: t.dataset.v === '1' }); toast(t.dataset.v === '1' ? 'Vous serez prévenu' : 'C\'est noté'); } catch (e) { toast(e.message, 'err'); }
          render(); break;
        }
      }
    });

    __anchor.addEventListener('change', async ev => {
      const t = ev.target;
      if (t.dataset.act === 'projet') { S.projetId = Number(t.value); S.siteId = null; S.site = null; await chargerProjet(); return; }
      if (t.dataset.siteF) {
        const k = t.dataset.siteF; const val = t.value;
        await action('dep_site_maj', { p_dep_site: S.siteId, p_champs: { [k]: val } }, 'Enregistré');
        return;
      }
      if (t.dataset.etape) { await action('dep_etape_maj', { p_etape: Number(t.dataset.etape), p_statut: t.value }, 'Étape mise à jour'); return; }
      if (t.dataset.etapeEch !== undefined) {
        const v = t.value;
        await action('dep_etape_maj', { p_etape: Number(t.dataset.etapeEch), p_echeance: v || null, p_effacer_echeance: !v }, 'Échéance enregistrée');
        return;
      }
      if (t.dataset.etapeNote !== undefined) { await action('dep_etape_maj', { p_etape: Number(t.dataset.etapeNote), p_note: t.value }, 'Note enregistrée'); return; }
      if (t.dataset.partProfil) { await action('dep_participant_maj', { p_participant: Number(t.dataset.partProfil), p_profil: t.value }, 'Profil enregistré'); return; }
      if (t.dataset.partCreneau) {
        const v = t.value;
        await action('dep_participant_creneau', { p_participant: Number(t.dataset.partCreneau), p_debut: v ? new Date(v).toISOString() : null }, v ? 'Créneau enregistré' : 'Créneau retiré');
        return;
      }
      if (t.dataset.partStatut) {
        let motif = null;
        if (t.value === 'exclu') {
          motif = win.prompt('Motif de l\'exclusion (départ, hors périmètre, congé long…) ?');
          if (!motif) { render(); return; }
        }
        await action('dep_participant_maj', { p_participant: Number(t.dataset.partStatut), p_statut: t.value, p_motif: motif }, 'Statut enregistré');
        return;
      }
      if (t.dataset.membreRole) { await action('dep_membre_maj', { p_membre: Number(t.dataset.membreRole), p_role: t.value }, 'Rôle modifié', async d => { S.data = d; render(); }); return; }
      if (t.dataset.sessLien) { await action('dep_session_maj', { p_session: Number(t.dataset.sessLien), p_champs: { lien_visio: t.value } }, 'Lien enregistré', async d => { S.coach = d; render(); }); return; }
      if (t.dataset.sessDebut) {
        if (!t.value) return;
        if (!win.confirm('Déplacer la session ? Les inscrits sont prévenus.')) { render(); return; }
        await action('dep_session_maj', { p_session: Number(t.dataset.sessDebut), p_champs: { debut: new Date(t.value).toISOString() } }, 'Session déplacée', async d => { S.coach = d; render(); });
        return;
      }
      if (t.dataset.sessAjout) {
        if (!t.value) return;
        const p = (S.coach.suivi || []).find(x => String(x.participant_id) === t.value);
        const sess = (S.coach.sessions || []).find(x => String(x.id) === t.dataset.sessAjout);
        const hors = !(p && p.modules && sess && p.modules[sess.code]);
        await action('dep_inscrire', { p_session: Number(t.dataset.sessAjout), p_participant: Number(t.value), p_hors_parcours: hors }, 'Inscription enregistrée', async d => { S.coach = d; render(); });
        return;
      }
      if (t.dataset.insAppr) { await action('dep_inscription_maj', { p_inscription: Number(t.dataset.insAppr), p_statut: null, p_appreciation: t.value }, 'Appréciation enregistrée', async d => { S.coach = d; render(); }); return; }
      if (t.dataset.act === 'suivi_site') { S.suiviSite = t.value; render(); return; }
      if (t.dataset.act === 'suivi_incomplets') { S.suiviIncomplets = t.checked; render(); return; }
      if (t.dataset.act === 'presta_mois') { S.prestaMois = t.value || S.prestaMois; await chargerPresta(); return; }
      if (t.dataset.projetF) {
        await action('dep_projet_maj', { p_projet: S.projetId, p_champs: { [t.dataset.projetF]: t.value } }, 'Enregistré', async d => { S.data = d; await chargerCoaching(true); render(); });
        return;
      }
      if (t.dataset.parcours) {
        const pf = t.dataset.parcours;
        const codes = [...__anchor.querySelectorAll('[data-parcours="' + pf + '"]')].filter(x => x.checked).map(x => x.dataset.code);
        const max = S.coach.projet.max_modules_parcours;
        if (codes.length > max) { toast('Un parcours compte au plus ' + max + ' modules', 'err'); t.checked = false; return; }
        await action('dep_parcours_definir', { p_projet: S.projetId, p_profil: pf, p_codes: codes }, 'Parcours enregistré', async d => { S.coach = d; render(); });
        return;
      }
      if (t.dataset.mod) {
        const m = (S.coach.modules || []).find(x => String(x.id) === t.dataset.mod); if (!m) return;
        const f = t.dataset.mf; const val = t.type === 'checkbox' ? t.checked : t.value;
        const n = Object.assign({}, m, { [f]: f === 'duree_min' ? Number(val) : val });
        await action('dep_module_enregistrer', { p_projet: S.projetId, p_id: m.id, p_code: n.code, p_titre: n.titre, p_description: n.description,
          p_duree_min: n.duree_min, p_ordre: n.ordre, p_actif: n.actif }, 'Module enregistré', async d => { S.coach = d; render(); });
        return;
      }
      if (t.dataset.membreInv) { await action('dep_membre_maj', { p_membre: Number(t.dataset.membreInv), p_peut_inviter: t.checked }, 'Droit d\'inviter modifié', async d => { S.data = d; render(); }); return; }
    });

    let rechT = null;
    __anchor.addEventListener('input', ev => {
      const t = ev.target;
      if (t.dataset.act === 'recherche') { S.recherche = t.value; clearTimeout(rechT); rechT = setTimeout(render, 200); }
      if (t.dataset.act === 'cherche_user') {
        clearTimeout(rechT);
        const q = t.value;
        rechT = setTimeout(async () => {
          try { S.cherche = q.trim().length >= 2 ? (await rpc('dep_utilisateurs_rechercher', { p_projet: S.projetId, p_q: q }) || []) : []; }
          catch (e) { S.cherche = []; }
          render();
          const el = __anchor.querySelector('[data-act="cherche_user"]'); if (el && el.value !== q) el.value = q;
        }, 300);
      }
    });
    win.addEventListener('message', ev => {
      if (ev && ev.data && typeof ev.data.odGoogleMeet === 'boolean' && __anchor.isConnected && S.projetId) {
        toast(ev.data.msg || (ev.data.odGoogleMeet ? 'Google Meet connecté' : 'Connexion Google Meet impossible'), ev.data.odGoogleMeet ? undefined : 'err');
        if (ev.data.odGoogleMeet) { S.onglet = 'coaching'; S.coachVue = 'sessions'; }
        chargerCoaching();
      }
    });
    // Retour de la connexion Google Meet : /deploiement?google=ok|erreur&msg=…
    try {
      const q = new URLSearchParams(win.location.search);
      const g = q.get('google');
      if (g) {
        const ok = g === 'ok', msg = q.get('msg') || '';
        q.delete('google'); q.delete('msg');
        try { win.history.replaceState(null, '', win.location.pathname + (q.toString() ? '?' + q : '') + win.location.hash); } catch (e) {}
        let relaye = false;
        try { if (win.opener && win.opener !== win) { win.opener.postMessage({ odGoogleMeet: ok, msg }, win.location.origin); relaye = true; } } catch (e) {}
        if (relaye) { try { win.close(); } catch (e) {} }
        setTimeout(() => { toast(msg || (ok ? 'Google Meet connecté' : 'Connexion Google Meet impossible'), ok ? undefined : 'err'); }, 900);
      }
    } catch (e) {}
    doc.addEventListener('keydown', ev => {
      if (ev.key !== 'Escape' || !__anchor.isConnected) return;
      if (S.sujetId) { S.sujetId = null; S.sujet = null; render(); }
      else if (S.siteId) { S.siteId = null; S.site = null; render(); }
    });

    // ── styles (charte One Data : bleus, Nunito Sans, jamais de noir) ──────
    const STYLE = `<style>
.dep-root{font-family:'Nunito Sans',-apple-system,Segoe UI,Roboto,sans-serif;color:#14305A;font-size:14px}
.dep-root *{box-sizing:border-box}
.dep-root button{text-align:center;justify-content:center}
.dep-wrap{max-width:1200px;margin:0 auto;padding:18px 0 40px}
.dep-head{background:#fff;border:1px solid #e3e9f3;border-radius:16px;padding:18px 20px 0;box-shadow:0 4px 18px rgba(31,74,133,.06)}
.dep-titre{display:flex;align-items:flex-start;gap:12px}
.dep-titre>div:first-child{flex:1}
.dep-titre h1{margin:0;font-size:21px;color:#1F4A85;font-weight:800}
.dep-sous{color:#5A72A0;font-size:13px;margin-top:3px}
.dep-kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin:16px 0}
.dep-kpi{background:#f5f8fc;border:1px solid #e6ebf4;border-radius:12px;padding:10px 12px}
.dep-kpi .k{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#7a9cc4;font-weight:700}
.dep-kpi .v{font-size:18px;font-weight:800;color:#1F4A85;margin:3px 0}
.dep-kpi .s{font-size:12px;color:#5A72A0;display:flex;align-items:center;gap:8px}
.dep-kpi.warn .v{color:#B42318}.dep-kpi.attn{background:#faeeda;border-color:#f0d9ae}
.dep-tabs{display:flex;gap:4px;border-top:1px solid #eef2f8;margin:0 -20px;padding:0 14px}
.dep-tab{border:none;background:none;font:inherit;font-weight:700;color:#5A72A0;padding:12px 14px;cursor:pointer;border-bottom:3px solid transparent}
.dep-tab.on{color:#2a5ea9;border-bottom-color:#2a5ea9}
.dep-corps{margin-top:16px}
.dep-barre-outils{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;flex-wrap:wrap}
.dep-filtres{display:flex;gap:6px;flex-wrap:wrap}
.dep-f{border:1px solid #d5dfee;background:#fff;color:#2a5ea9;border-radius:20px;padding:6px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.dep-f.on{background:#2a5ea9;color:#fff;border-color:#2a5ea9}
.dep-in{font:inherit;font-size:13px;color:#14305A;border:1px solid #d5dfee;border-radius:8px;padding:6px 8px;background:#fff;max-width:100%}
.dep-in:focus{outline:2px solid #acc5e4;border-color:#2a5ea9}
.dep-rech{width:240px}
.dep-btn{font:inherit;font-size:13px;font-weight:700;border:1px solid #2a5ea9;background:#2a5ea9;color:#fff;border-radius:9px;padding:7px 13px;cursor:pointer;white-space:nowrap}
.dep-btn:hover{background:#1F4A85}.dep-btn:disabled{opacity:.5;cursor:default}
.dep-btn.ghost{background:#fff;color:#2a5ea9;border-color:#d5dfee}.dep-btn.ghost:hover{background:#eef4fc}
.dep-btn.danger{color:#B42318}.dep-btn.attn{background:#d2941f;border-color:#d2941f}.dep-btn.attn:hover{background:#b07a15}
.dep-btn.ok{background:#3c8f7d;border-color:#3c8f7d}.dep-btn.ok:hover{background:#2c7a68}
.dep-btn.sm{padding:4px 9px;font-size:12px}
.dep-groupe{margin-bottom:18px}
.dep-gtitre{font-weight:800;color:#1F4A85;margin:0 0 8px 4px}.dep-gtitre span{color:#7a9cc4;font-weight:600;font-size:12px;margin-left:6px}
.dep-table{background:#fff;border:1px solid #e3e9f3;border-radius:14px;overflow:hidden}
.dep-tr{display:grid;grid-template-columns:1.5fr 1fr 1.2fr .9fr 1.7fr .9fr 1.1fr;gap:12px;align-items:center;padding:10px 14px;border-top:1px solid #eef2f8}
.dep-th{border-top:none;background:#f5f8fc;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#7a9cc4;font-weight:700}
.dep-ligne{cursor:pointer}.dep-ligne:hover{background:#f7faff}
.dep-sub{display:block;font-size:12px;color:#7282a0;margin-top:2px}
.dep-gris{color:#8b99b0;font-size:12px}.dep-attn{color:#b07a15;font-weight:700}
.dep-mini{font-size:12px;color:#5A72A0}
.dep-chip{display:inline-block;font-size:11.5px;font-weight:700;border-radius:20px;padding:2px 9px;background:#eaf0f9;color:#2a5ea9;margin-right:4px;white-space:nowrap}
.st-a_preparer{background:#eef1f6;color:#5A72A0}.st-planifie{background:#e3ecfa;color:#2a5ea9}.st-en_installation{background:#faeeda;color:#8a5a0c}
.st-installe,.st-termine{background:#e1f5ee;color:#2c7a68}.st-pilote{background:#ece6f8;color:#5b3fa0}
.resp-oropra{background:#e3ecfa;color:#1F4A85}.resp-client{background:#faeeda;color:#8a5a0c}.resp-prestataire{background:#ece6f8;color:#5b3fa0}.resp-auto{background:#eef1f6;color:#5A72A0}
.blq{background:#fdecea;color:#B42318}
.dep-bar{height:7px;background:#e6ebf4;border-radius:4px;overflow:hidden;min-width:70px;flex:1}
.dep-bar i{display:block;height:100%;background:#53bda7;border-radius:4px}
.dep-seg{display:flex;gap:3px}.dep-seg i{width:18px;height:7px;border-radius:3px;background:#e1e7f1}.dep-seg i.ok{background:#53bda7}.dep-seg i.cur{background:#2a5ea9}
.dep-vide{background:#fff;border:1px dashed #d5dfee;border-radius:12px;padding:22px;text-align:center;color:#5A72A0}
.dep-err{color:#B42318}
.dep-voile{position:fixed;inset:0;background:rgba(31,74,133,.28);z-index:900}
.dep-panneau{position:fixed;top:0;right:0;bottom:0;width:min(860px,96vw);background:#f5f8fc;z-index:901;overflow:auto;box-shadow:-12px 0 40px rgba(31,74,133,.2);padding:0 0 30px}
.dep-ph{position:sticky;top:0;z-index:2;background:#2a5ea9;color:#fff;padding:16px 20px;display:flex;align-items:flex-start;gap:10px}
.dep-ph h2{margin:0;font-size:19px}.dep-ph .dep-sous{color:#d6e3f5}.dep-ph>div{flex:1}
.dep-x{background:rgba(255,255,255,.16);border:none;color:#fff;font-size:22px;width:34px;height:34px;border-radius:9px;cursor:pointer;line-height:1;padding:0;display:inline-flex;align-items:center;justify-content:center;text-align:center;flex:0 0 34px}
.dep-etat{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 20px 4px;color:#1F4A85}
.dep-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 20px}
.dep-planif{display:inline-flex;gap:6px;align-items:center;background:#fff;border:1px solid #e3e9f3;border-radius:10px;padding:4px 6px}
.dep-bloc{background:#fff;border:1px solid #e3e9f3;border-radius:14px;margin:12px 20px;padding:14px 16px}
.dep-corps>.dep-bloc{margin:0 0 14px}
.dep-bloc h3{margin:0 0 12px;font-size:15px;color:#1F4A85}
.dep-grille{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.dep-champ label{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#7a9cc4;font-weight:700;margin-bottom:4px}
.dep-champ .dep-in{width:100%}
.dep-note{width:100%;min-height:54px;margin-top:12px;resize:vertical}
.dep-noteaff{margin:10px 0 0;color:#42618f}
.dep-timeline{display:flex;flex-direction:column;gap:10px}
.dep-phase{border-left:3px solid #d5dfee;padding-left:14px}
.dep-phase.ok{border-left-color:#53bda7}
.dep-phase-t{font-weight:800;color:#1F4A85;display:flex;align-items:center;gap:8px;margin-bottom:6px}
.dep-phase-t span{display:inline-flex;width:22px;height:22px;border-radius:50%;background:#2a5ea9;color:#fff;font-size:12px;align-items:center;justify-content:center}
.dep-phase.ok .dep-phase-t span{background:#3c8f7d}
.dep-etape{display:flex;gap:10px;padding:8px 0;border-top:1px dashed #eef2f8}
.dep-etape:first-of-type{border-top:none}
.dep-puce{width:12px;height:12px;border-radius:50%;margin-top:4px;flex:0 0 12px;background:#d5dfee}
.et-fait .dep-puce{background:#53bda7}.et-en_cours .dep-puce{background:#d2941f}.et-sans_objet .dep-puce{background:#e6ebf4;border:1px dashed #acc5e4}
.et-sans_objet .dep-el b,.et-fait .dep-el b{color:#5A72A0}
.dep-ecorps{flex:1;min-width:0}
.dep-el{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dep-desc{font-size:12.5px;color:#5A72A0;margin-top:3px}
.dep-eactions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px}
.dep-enote{width:100%;margin-top:6px}
.st-et-fait{background:#e1f5ee;color:#2c7a68}.st-et-en_cours{background:#faeeda;color:#8a5a0c}.st-et-sans_objet{background:#eef1f6;color:#8b99b0}
.dep-ptable{border:1px solid #eef2f8;border-radius:10px;overflow:hidden}
.dep-pr{display:grid;grid-template-columns:2fr 1.1fr 1.3fr 1fr .6fr;gap:10px;align-items:center;padding:8px 10px;border-top:1px solid #eef2f8}
.dep-pr.dep-th{border-top:none}
.dep-todo-b{display:inline-block;margin-top:5px;font:inherit;font-size:12px;font-weight:700;color:#2a5ea9;background:#eef4fc;border:1px solid #d5dfee;border-radius:8px;padding:3px 9px;cursor:pointer}
.dep-todo-b.ok{color:#2c7a68;background:#eaf6f2;border-color:#c5e4da}
.dep-todo{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 14px 14px;background:#f8fafd;border-top:1px dashed #e3eaf5}
.dep-todo-t{font-size:12px;font-weight:700;color:#5A72A0;margin-bottom:4px}
.dep-tache{display:flex;align-items:center;gap:9px;padding:6px 0;border-top:1px solid #eef2f8;font-size:13px}
.dep-tl{flex:1;min-width:0}.dep-tache.fait .dep-tl b{font-weight:500;color:#5A72A0}.dep-tache.so{opacity:.6}
.dep-coche{flex:none;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:1.5px solid #2a5ea9;border-radius:6px;background:#fff;color:#fff;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
.dep-coche.auto{border-color:#c9d5e8;color:#5A72A0;cursor:default;background:#f1f5fb}
.dep-tache.fait .dep-coche{background:#3c8f7d;border-color:#3c8f7d;color:#fff}
.dep-lien{font:inherit;font-size:12px;color:#2a5ea9;background:none;border:none;padding:4px;cursor:pointer;text-decoration:underline}
.dep-pr.ps-installe{background:#f4fbf8}.dep-pr.ps-exclu{opacity:.6}.dep-pr.ps-absent{background:#fdf7ec}
.ps-installe{background:#e1f5ee;color:#2c7a68}.ps-planifie{background:#e3ecfa;color:#2a5ea9}.ps-absent,.ps-rattrapage{background:#faeeda;color:#8a5a0c}.ps-exclu{background:#eef1f6;color:#8b99b0}
.dep-journal{list-style:none;margin:0;padding:0}
.dep-journal li{display:grid;grid-template-columns:130px 1fr auto;gap:10px;padding:6px 0;border-top:1px solid #f1f5fb;font-size:13px}
.dep-journal li:first-child{border-top:none}
.dep-jq{color:#7a9cc4;font-size:12px}
.dep-cal{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.dep-jour{background:#fff;border:1px solid #e3e9f3;border-radius:12px;padding:10px;min-height:70px}
.dep-jour.vide{background:#fafcfe}.dep-jour.auj{border-color:#2a5ea9;box-shadow:0 0 0 2px #acc5e4}
.dep-jt{font-weight:800;color:#1F4A85;margin-bottom:6px;text-transform:capitalize}.dep-jt span{display:block;font-weight:600;font-size:12px;color:#7a9cc4;text-transform:none}
.dep-cren{display:flex;align-items:center;gap:8px;padding:6px;border-radius:8px;border:1px solid #eef2f8;margin-top:5px;cursor:pointer}
.dep-cren:hover{background:#f7faff}.dep-cren>span:nth-child(2){flex:1;min-width:0}
.dep-cren.ps-installe{background:#f4fbf8;color:#14305A}.dep-cren.ps-absent{background:#fdf7ec;color:#14305A}
.dep-ch{font-weight:800;color:#2a5ea9;font-size:13px;width:42px}
.dep-cact{display:flex;gap:4px}
.dep-mtable{display:flex;flex-direction:column}
.dep-mr{display:grid;grid-template-columns:2fr 1.2fr 1fr auto;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #eef2f8}
.dep-mr:first-child{border-top:none}.dep-mr.inactif{opacity:.55}
.dep-ligne-form{display:flex;gap:8px}.dep-ligne-form .dep-in:first-child{flex:1}
.dep-res{margin-top:8px;border:1px solid #eef2f8;border-radius:10px}
.dep-resl{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-top:1px solid #eef2f8}.dep-resl:first-child{border-top:none}
.dep-invite-ok{margin-top:12px;background:#e1f5ee;border:1px solid #b9e3d4;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:6px;color:#14305A}
.dep-invite-ok code{background:#fff;border:1px solid #b9e3d4;border-radius:5px;padding:1px 6px;font-size:13px}
.dep-toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#1F4A85;color:#fff;padding:10px 18px;border-radius:10px;z-index:1000;box-shadow:0 8px 24px rgba(31,74,133,.3);max-width:80vw}
.dep-toast.err{background:#B42318}
.dep-busy{position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#2a5ea9,#53bda7,#2a5ea9);background-size:200% 100%;animation:depb 1s linear infinite;z-index:1001}
@keyframes depb{to{background-position:-200% 0}}
.dep-alerte{background:#faeeda;border:1px solid #f0d9ae;color:#8a5a0c;border-radius:12px;padding:10px 14px;margin-bottom:12px;display:flex;flex-direction:column;gap:4px}
.dep-lien{display:inline-block;margin-top:5px;font-size:12px;font-weight:700;color:#2a5ea9}
.dep-sess{margin:0 0 10px}
.dep-sess-t{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.dep-sess-c{flex:1;min-width:180px}
.dep-sess-edit{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.dep-sess-edit .dep-in:first-child{flex:1;min-width:220px}
.dep-sess.st-s-annulee{opacity:.6}
.st-s-planifiee{background:#e3ecfa;color:#2a5ea9}.st-s-tenue{background:#e1f5ee;color:#2c7a68}.st-s-annulee{background:#eef1f6;color:#8b99b0}
.dep-ins{margin-top:10px;border-top:1px solid #eef2f8;padding-top:6px}
.dep-insl{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:6px 0;border-top:1px dashed #eef2f8}.dep-insl:first-child{border-top:none}
.dep-insl>span:first-child{flex:1;min-width:180px}.dep-appr{flex:1 1 100%}
.dep-suivi .dep-tr{gap:8px}
.dep-pastille{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;font-size:13px;font-weight:800;border:2px solid #d5dfee;color:#7a9cc4;background:#fff}
.pm-fait{background:#53bda7;border-color:#53bda7;color:#fff}.pm-inscrit{background:#e3ecfa;border-color:#2a5ea9;color:#2a5ea9}
.pm-absent{background:#faeeda;border-color:#d2941f;color:#8a5a0c}.pm-attente{background:#eef1f6;border-color:#acc5e4;color:#5A72A0}
.dep-ok{color:#2c7a68}
.dep-legende{display:flex;gap:16px;flex-wrap:wrap;margin-top:10px;font-size:12px;color:#5A72A0;align-items:center}
.dep-legende>span{display:inline-flex;align-items:center;gap:6px}
.dep-mod{display:grid;grid-template-columns:80px 1fr 90px auto;gap:8px;align-items:center;padding:10px 0;border-top:1px solid #eef2f8}
.dep-mod:first-of-type{border-top:none}.dep-mod.inactif{opacity:.55}.dep-mdesc{grid-column:1/-1;min-height:44px;resize:vertical}
.dep-fmod{border:1px solid #e3e9f3;border-radius:12px;padding:12px 14px;margin-top:10px;background:#fafcfe}
.dep-fmod.fait{background:#f4fbf8;border-color:#b9e3d4}
.dep-fmod-t{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dep-finsc{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px}
.dep-fcren{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.dep-creneau{font:inherit;font-size:13px;color:#1F4A85;background:#fff;border:1px solid #d5dfee;border-radius:10px;padding:8px 12px;cursor:pointer;text-align:left}
.dep-creneau:hover{border-color:#2a5ea9;background:#eef4fc}
.dep-head-f{padding-bottom:18px}
.dep-kpis-c{grid-template-columns:repeat(6,1fr)}
.dep-histo{display:flex;align-items:flex-end;gap:10px;height:130px;padding:6px 4px 0;overflow-x:auto}
.dep-hb{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:38px}
.dep-hb i{display:block;width:26px;background:#53bda7;border-radius:5px 5px 0 0}
.dep-hv{font-size:12px;font-weight:800;color:#1F4A85}.dep-hl{font-size:11px;color:#7a9cc4}
.dep-cl{grid-template-columns:40px 1.6fr 1.2fr 1.2fr 1.2fr 1.2fr .8fr}
.dep-sj{grid-template-columns:2.4fr 1fr .9fr .9fr 1.3fr .9fr}
.nat-risque{background:#fdecea;color:#B42318}.nat-remontee{background:#ece6f8;color:#5b3fa0}
.prio-haute{background:#fdecea;color:#B42318}.prio-moyenne{background:#faeeda;color:#8a5a0c}.prio-basse{background:#eef1f6;color:#5A72A0}
.sst-ouvert{background:#e3ecfa;color:#2a5ea9}.sst-en_cours{background:#faeeda;color:#8a5a0c}.sst-resolu{background:#e1f5ee;color:#2c7a68}.sst-sans_suite{background:#eef1f6;color:#8b99b0}
.dep-gmeet{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;padding:12px 14px;border-radius:10px;background:#f5f8fc;border:1px solid #c9d6ea;color:#14305A;font-size:13.5px}
.dep-gmeet.ok{background:#e1f5ee;border-color:#b9e3d4}
.dep-mails{display:flex;align-items:center;gap:26px;flex-wrap:wrap}
.dep-mails>div b{display:block;font-size:22px;font-weight:800;color:#1F4A85}
.dep-mails>div.dep-attn b{color:#B42318}
.dep-co{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:6px}
.dep-coi{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#14305A}
.dep-coi label{text-transform:none;letter-spacing:0;font-weight:600;font-size:13px;color:#14305A;margin:0;cursor:pointer}
.dep-coi input{accent-color:#2a5ea9}
.dep-fsujet .dep-champ{display:block;margin-top:10px}
@media (max-width:1000px){
 .dep-kpis,.dep-kpis-c{grid-template-columns:repeat(2,1fr)}
 .dep-cl,.dep-sj{grid-template-columns:1fr 1fr}
 .dep-tr{grid-template-columns:1.5fr 1fr 1.2fr;row-gap:6px}.dep-tr.dep-th{display:none}
 .dep-grille{grid-template-columns:1fr 1fr}.dep-cal{grid-template-columns:1fr 1fr}
 .dep-todo{grid-template-columns:1fr}.dep-pr{grid-template-columns:1fr 1fr}.dep-mr{grid-template-columns:1fr 1fr}
}
@media (max-width:600px){.dep-cal,.dep-grille{grid-template-columns:1fr}.dep-rech{width:100%}}
</style>`;

    // La top nav peut demander une vue alors que la page est déjà ouverte.
    try {
      win.__odDepVue = async vue => {
        if (vue === 'formation' && S.formationOk) { S.onglet = 'formation'; S.siteId = null; await chargerFormation(true); }
        else if (S.projetId) { S.onglet = 'sites'; }
        render();
      };
    } catch (e) {}

    render();
    await chargerProjets();
    S._charge = true;
    render();
  }
});
