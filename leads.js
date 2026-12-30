// ============================================================================
//  LEADS — module One Data (OD.define 'leads') · v1 (04/12/2026) · v55 (30/12/2026)
//  v55 (30/12/2026, ticket #90) : « Appelez d'abord » propose « Déjà appelé d'un autre
//    téléphone » : le vendeur note Joint / Pas joint d'un appel passé hors de One Data,
//    sans que 3CX compose le numéro (même enregistrement que le résultat d'un appel 3CX).
//  v49 (17/12/2026, ticket #75) : « Vendu sous un autre nom » dans Autres actions — le vendeur
//    rattache à son lead une commande gagnée signée au nom d'un proche ou d'une société
//    (lead_vente_declarer) ; le lead passe Vendu, le lien rejoint l'entourage ; annulable.
//  v50 (17/12/2026) : choix « Aucun » pour le lien avec l'acheteur (pas de lien d'entourage).
//  v51 (19/12/2026, ticket #80) : « Valider le rendez-vous » / « Planifier le rappel » toujours
//    actifs ; s'il manque l'objet ou la date, le clic le dit au lieu de rester sans effet.
//  v53 (30/12/2026, ticket #91) : « Planifier un rappel » — choix « Dans 3 mois » et « Dans 6 mois »,
//    et libellé « Ou une date précise, même lointaine » au-dessus du champ date.
//  v53 (30/12/2026, ticket #98) : la file « Congélateur » (leads abandonnés par la Vroom Team)
//    n'est montrée que si le périmètre affiché compte au moins un site Toyota. Les concessions
//    Lexus ne font pas préqualifier leurs leads BACS par la Vroom Team : chez elles, la file
//    était toujours vide et prêtait à confusion.
//  v52 (22/12/2026) : Pool — chaque lead affiche son univers en toutes lettres (VN, VO) et
//    l'étiquette Pro pour un client professionnel (lead_clienteles) ; filtre Tous / VN / VO / Pro
//    en tête du Pool.
//  Refonte du lead management sur le design system « One Data · Leads »,
//  demandée par le groupe de travail Team Colin (UX proche d'UpYourLeads,
//  aux couleurs One Data). NE REMPLACE PAS lead-mgmt : module à part, ouvert
//  seulement depuis l'aperçu caché tant qu'Antoine n'a pas décidé la mise en
//  production.
//
//  Écran vendeur : files à prendre à gauche (Pool, Campagnes, Congélateur),
//  la liste à droite (six statuts, pastille de délai, trace des contacts),
//  la fiche en pleine page (demande, coordonnées, proposition BACS, Delco,
//  ce que le groupe sait du client, journal) et trois gestes : Appeler (3CX),
//  Rappel, Rendez-vous. Le chef des ventes voit la même liste pour chaque
//  vendeur de son site et attribue le Pool.
//
//  Données : leads_v2_file (liste), poste_lead_contexte (fiche),
//  poste_site_leads (Pool), campagne_libres, poste_congelateur.
//  Gestes : poste_resultat (avant le premier contact), leads_v2_rappel (après),
//  lead_rdv_creer, poste_rendre, poste_clore, passer_main, poste_prendre,
//  poste_attribuer, campagne_prendre, poste_congelateur_prendre.
// ============================================================================
(function () {
  'use strict';
  var CSS = ".odl{--fond:#fafbfd;--surface:#ffffff;--surface-creuse:#f5f8fc;--trait:#eaf0f9;--trait-fort:#d6e2f2;--bord-champ:#6b8bb3;--encre:#1F4A85;--encre-2:#4a6a8a;--encre-3:#7a9cc4;--bleu:#2a5ea9;--bleu-fonce:#1F4A85;--bleu-clair:#acc5e4;--bleu-pale:#e8eff9;--vert:#53bda7;--vert-fonce:#085041;--vert-encre:#0a3d33;--vert-pale:#e3f5f0;--orange:#fac055;--orange-encre:#6b4500;--orange-pale:#fef3dc;--rouge:#c0524f;--rouge-pale:#fbeceb;--rouge-encre:#a63f3f;--statut-a-prendre:var(--vert);--statut-a-traiter:var(--bleu);--statut-a-rappeler:var(--bleu-clair);--statut-rdv:var(--bleu-fonce);--statut-gagne:var(--vert-fonce);--statut-perdu:var(--rouge);--focus:#2a5ea9;--espace-1:4px;--espace-2:8px;--espace-3:12px;--espace-4:16px;--espace-6:24px;--espace-8:32px;--rayon-champ:6px;--rayon-tuile:8px;--rayon-carte:10px;--rayon-rond:999px;--ombre-menu:0 10px 28px rgba(31, 74, 133, 0.18);--ombre-barre:0 -6px 18px rgba(31, 74, 133, 0.10);--font-sans:\"Nunito Sans\", system-ui, -apple-system, \"Segoe UI\", sans-serif}.odl .od-ico{width:18px;height:18px;flex:0 0 auto;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.odl :where(button,.odl a,.odl input,.odl select,.odl [tabindex]):focus-visible{outline:2px solid var(--focus);outline-offset:2px}.odl .od-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:36px;padding:0 14px;border-radius:var(--rayon-champ);border:1.5px solid transparent;font:700 13.5px/18px var(--font-sans);cursor:pointer;white-space:nowrap;text-decoration:none}.odl .od-btn--principal{background:var(--bleu);color:#fff}.odl .od-btn--principal:hover{background:var(--bleu-fonce)}.odl .od-btn--appel{background:var(--vert);color:var(--vert-encre)}.odl .od-btn--appel:hover{background:#47ad98}.odl .od-btn--second{background:var(--surface);color:var(--bleu);border-color:var(--bleu)}.odl .od-btn--second:hover{background:var(--bleu-pale)}.odl .od-btn--discret{background:transparent;color:var(--bleu)}.odl .od-btn--discret:hover{background:var(--bleu-pale)}.odl .od-btn--icone{width:36px;padding:0}.odl .od-btn--grand{min-height:44px;padding:0 18px;font-size:15px}.odl .od-btn[disabled]{opacity:.45;cursor:not-allowed}.odl .od-statut{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:var(--rayon-tuile);font:700 12px/16px var(--font-sans);white-space:nowrap;border:1.5px solid transparent}.odl .od-statut::before{content:\"\";width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.85}.odl .od-statut--a-prendre{background:var(--statut-a-prendre);color:var(--vert-encre)}.odl .od-statut--a-traiter{background:var(--statut-a-traiter);color:#fff}.odl .od-statut--a-rappeler{background:var(--statut-a-rappeler);color:var(--bleu-fonce)}.odl .od-statut--rdv{background:var(--statut-rdv);color:#fff}.odl .od-statut--gagne{background:var(--statut-gagne);color:#fff}.odl .od-statut--perdu{background:var(--statut-perdu);color:#fff}.odl .od-delai{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:var(--rayon-tuile);font:700 12px/16px var(--font-sans);white-space:nowrap;font-variant-numeric:tabular-nums}.odl .od-delai .od-ico{width:14px;height:14px}.odl .od-delai--ok{background:var(--vert-pale);color:var(--vert-fonce)}.odl .od-delai--bientot{background:var(--orange);color:var(--orange-encre)}.odl .od-delai--retard{background:var(--rouge);color:#fff}.odl .od-delai--aucun{color:var(--encre-2);padding-inline:0;font-weight:600}.odl .od-canal{width:32px;height:32px;border-radius:var(--rayon-champ);background:var(--bleu-fonce);color:#fff;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}.odl .od-canal .od-ico{width:17px;height:17px}.odl .od-liste{background:var(--surface);border:1px solid var(--trait);border-radius:var(--rayon-carte);overflow:hidden}.odl .od-liste-tete,.odl .od-ligne{display:grid;grid-template-columns:44px minmax(0,1.6fr) minmax(0,1fr) 92px 118px 170px 40px;align-items:center;gap:var(--espace-3);padding:10px var(--espace-4)}.odl .od-liste-tete{background:var(--surface-creuse);font:700 12px/16px var(--font-sans);color:var(--encre-2)}.odl .od-ligne{border-top:1px solid var(--trait);cursor:pointer}.odl .od-ligne:hover{background:var(--bleu-pale)}.odl .od-ligne__nom{font:800 14px/18px var(--font-sans);color:var(--encre);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.odl .od-ligne__sous{display:block;font:600 12px/16px var(--font-sans);color:var(--encre-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.odl .od-ligne__cell{font:600 13px/18px var(--font-sans);color:var(--encre-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.odl .od-ligne--close{opacity:.7}.odl .od-carte-lead{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:12px var(--espace-4);background:var(--surface);border-top:1px solid var(--trait)}.odl .od-carte-lead__nom{font:800 15px/19px var(--font-sans);color:var(--encre);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.odl .od-carte-lead__quand{font:600 12.5px/16px var(--font-sans);color:var(--encre-2)}.odl .od-carte-lead__pied{grid-column:2/4;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.odl .od-carte-lead__actions{display:flex;gap:6px}.odl .od-fiche-tete{background:var(--surface);border:1px solid var(--trait);border-radius:var(--rayon-carte);padding:var(--espace-4)}.odl .od-fiche-tete__ligne{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.odl .od-fiche-tete__nom{font:800 20px/26px var(--font-sans);color:var(--encre);margin:0}.odl .od-fiche-tete__id{font:700 14px/20px var(--font-sans);color:var(--encre-2)}.odl .od-fiche-tete__meta{margin:6px 0 0 46px;font:600 12.5px/18px var(--font-sans);color:var(--encre-2)}.odl .od-fiche-tete__meta b{color:var(--encre);font-weight:700}.odl .od-fiche-tete__actions{display:flex;flex-wrap:wrap;gap:var(--espace-2);margin-left:auto}.odl .od-bandeau{display:flex;align-items:center;gap:8px;margin:-16px -16px 14px;padding:8px 16px;border-radius:10px 10px 0 0;font:800 12px/16px var(--font-sans);letter-spacing:.06em}.odl .od-bandeau--retard{background:var(--rouge);color:#fff}.odl .od-bandeau--bientot{background:var(--orange);color:var(--orange-encre)}.odl .od-menu{min-width:250px;background:var(--surface);border:1px solid var(--trait-fort);border-radius:var(--rayon-carte);box-shadow:var(--ombre-menu);padding:6px;display:flex;flex-direction:column}.odl .od-menu__item{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:var(--rayon-champ);font:700 13.5px/18px var(--font-sans);color:var(--encre);background:none;border:0;text-align:left;cursor:pointer}.odl .od-menu__item:hover{background:var(--bleu-pale)}.odl .od-menu__item .od-ico{color:var(--bleu)}.odl .od-menu__sep{height:1px;background:var(--trait);margin:4px 6px}.odl .od-menu__item--fin{color:var(--vert-fonce)}.odl .od-menu__item--fin .od-ico{color:var(--vert-fonce)}.odl .od-menu__item--perte{color:var(--rouge-encre)}.odl .od-menu__item--perte .od-ico{color:var(--rouge-encre)}.odl .od-mobile{width:375px;max-width:100%;background:var(--fond);border:1px solid var(--trait-fort);border-radius:18px;overflow:hidden;position:relative}.odl .od-mobile-hero{background:var(--bleu);color:#fff;padding:18px 16px 0;border-radius:0 0 22px 22px}.odl .od-mobile-hero__haut{display:flex;align-items:center;gap:12px}.odl .od-mobile-hero__nom{font:800 19px/24px var(--font-sans);margin:0}.odl .od-mobile-hero__id{font:600 12.5px/16px var(--font-sans);color:#d9e5f5}.odl .od-mobile-hero__info{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 12px;align-items:center;margin:14px 0 0;font:700 12.5px/16px var(--font-sans)}.odl .od-mobile-hero__info dt{color:#d9e5f5}.odl .od-mobile-hero__info dd{margin:0}.odl .od-onglets-hero{display:flex;gap:4px;margin:16px -4px 0;padding-bottom:14px}.odl .od-onglets-hero button{flex:1;border:0;background:transparent;color:#fff;font:800 14px/18px var(--font-sans);padding:9px 6px;border-radius:var(--rayon-rond);cursor:pointer}.odl .od-onglets-hero button[aria-selected=\"true\"]{background:#fff;color:var(--bleu)}.odl .od-mobile__corps{padding:16px 16px 84px;display:flex;flex-direction:column;gap:12px}.odl .od-barre-bas{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(3,1fr);background:var(--surface);box-shadow:var(--ombre-barre);padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px))}.odl .od-barre-bas button{display:flex;flex-direction:column;align-items:center;gap:3px;border:0;background:none;padding:6px 4px;border-radius:var(--rayon-champ);font:700 12px/15px var(--font-sans);color:var(--bleu);cursor:pointer}.odl .od-barre-bas button .od-ico{width:22px;height:22px}.odl .od-barre-bas .od-barre-bas__appel{background:var(--vert);color:var(--vert-encre)}.odl .od-carte{background:var(--surface);border:1px solid var(--trait);border-radius:var(--rayon-carte);padding:var(--espace-4)}.odl .od-carte__titre{margin:0 0 12px;font:800 12.5px/16px var(--font-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--encre)}.odl .od-def{display:grid;grid-template-columns:110px minmax(0,1fr);gap:6px 12px;margin:0;font:600 13.5px/19px var(--font-sans)}.odl .od-def dt{color:var(--encre-2)}.odl .od-def dd{margin:0;color:var(--encre);overflow-wrap:anywhere}.odl .od-journal{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}.odl .od-journal__evt{display:grid;grid-template-columns:14px minmax(0,1fr);gap:0 12px;position:relative;padding-bottom:16px}.odl .od-journal__evt::before{content:\"\";position:absolute;left:6px;top:14px;bottom:0;width:2px;background:var(--trait-fort)}.odl .od-journal__evt:last-child::before{display:none}.odl .od-journal__point{width:14px;height:14px;border-radius:50%;background:var(--surface);border:3px solid var(--bleu);margin-top:3px}.odl .od-journal__evt--fin .od-journal__point{border-color:var(--vert-fonce);background:var(--vert-fonce)}.odl .od-journal__evt--auto .od-journal__point{border-color:var(--encre-3)}.odl .od-journal__evt--alerte .od-journal__point{border-color:var(--rouge)}.odl .od-journal__haut{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}.odl .od-journal__type{font:800 12px/16px var(--font-sans);letter-spacing:.05em;text-transform:uppercase;color:var(--encre)}.odl .od-journal__quand{font:600 12px/16px var(--font-sans);color:var(--encre-2)}.odl .od-journal__note{margin:6px 0 0;padding:8px 10px;background:var(--surface-creuse);border-radius:var(--rayon-champ);font:400 13.5px/19px var(--font-sans);color:var(--encre)}.odl .od-journal__evt--alerte .od-journal__note{background:var(--rouge-pale);color:var(--rouge-encre)}.odl .od-journal__prochain{display:flex;align-items:center;gap:8px;margin-bottom:14px;padding:10px 12px;border:1.5px dashed var(--bleu-clair);border-radius:var(--rayon-champ);font:700 13px/18px var(--font-sans);color:var(--bleu-fonce)}.odl .od-files{width:240px;background:var(--surface);border:1px solid var(--trait);border-radius:var(--rayon-carte);padding:14px;display:flex;flex-direction:column;gap:10px}.odl .od-files__tete{display:flex;justify-content:space-between;align-items:center;font:800 12px/16px var(--font-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--encre)}.odl .od-direct{display:inline-flex;align-items:center;gap:6px;font:700 11.5px/14px var(--font-sans);letter-spacing:0;text-transform:none;color:var(--vert-fonce)}.odl .od-direct::before{content:\"\";width:8px;height:8px;border-radius:50%;background:var(--vert);box-shadow:0 0 0 3px var(--vert-pale)}.odl .od-file{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:2px 8px;border:0;background:var(--surface-creuse);border-radius:var(--rayon-tuile);padding:12px;text-align:left;cursor:pointer;color:inherit}.odl .od-file:hover{background:var(--bleu-pale)}.odl .od-file__nom{font:800 14px/18px var(--font-sans);color:var(--encre)}.odl .od-file__sous{grid-column:1/3;font:600 12px/16px var(--font-sans);color:var(--encre-2)}.odl .od-file__n{font:800 26px/28px var(--font-sans);color:var(--encre);font-variant-numeric:tabular-nums}.odl .od-file--chaud{background:var(--vert);}.odl .od-file--chaud .od-file__nom,.odl .od-file--chaud .od-file__n,.odl .od-file--chaud .od-file__sous{color:var(--vert-encre)}.odl .od-file--chaud:hover{background:#47ad98}.odl .od-puces{display:flex;flex-wrap:wrap;gap:8px}.odl .od-puce{display:inline-flex;align-items:center;gap:8px;padding:6px 6px 6px 12px;border:1.5px solid var(--bord-champ);border-radius:var(--rayon-rond);background:var(--surface);font:700 13px/18px var(--font-sans);color:var(--encre);cursor:pointer}.odl .od-puce__n{min-width:24px;padding:1px 7px;border-radius:var(--rayon-rond);background:var(--surface-creuse);font:800 12px/16px var(--font-sans);text-align:center;font-variant-numeric:tabular-nums}.odl .od-puce[aria-pressed=\"true\"]{background:var(--bleu);border-color:var(--bleu);color:#fff}.odl .od-puce[aria-pressed=\"true\"] .od-puce__n{background:#fff;color:var(--bleu)}.odl .od-puce--alerte .od-puce__n{background:var(--rouge);color:#fff}.odl .od-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));background:var(--bleu);border-radius:var(--rayon-carte);color:#fff;padding:6px}.odl .od-kpi{padding:12px 14px}.odl .od-kpi+.od-kpi{border-left:1px solid rgba(255,255,255,.22)}.odl .od-kpi__n{display:block;font:800 28px/32px var(--font-sans);font-variant-numeric:tabular-nums}.odl .od-kpi__l{display:block;font:600 12.5px/16px var(--font-sans);color:#e3ecf7}.odl .od-kpi--alerte .od-kpi__n{color:var(--orange)}.odl .od-onglets{display:inline-flex;gap:2px;padding:4px;background:var(--surface);border:1px solid var(--trait-fort);border-radius:var(--rayon-rond)}.odl .od-onglets button{border:0;background:transparent;padding:7px 14px;border-radius:var(--rayon-rond);font:700 13.5px/18px var(--font-sans);color:var(--encre-2);cursor:pointer;display:inline-flex;align-items:center;gap:6px}.odl .od-onglets button[aria-selected=\"true\"]{background:var(--bleu);color:#fff}.odl .od-onglets__n{padding:0 7px;border-radius:var(--rayon-rond);background:var(--surface-creuse);color:var(--encre);font:800 11.5px/18px var(--font-sans)}.odl .od-onglets button[aria-selected=\"true\"] .od-onglets__n{background:#fff;color:var(--bleu)}.odl .od-champs{display:grid;grid-template-columns:150px minmax(0,1fr);gap:10px 16px;align-items:center}.odl .od-champs label,.odl .od-champs .od-champs__l{font:700 13px/18px var(--font-sans);color:var(--encre-2)}.odl .od-input{width:100%;min-height:38px;padding:8px 12px;border:1.5px solid var(--bord-champ);border-radius:var(--rayon-champ);background:var(--surface);font:600 14px/20px var(--font-sans);color:var(--encre);box-sizing:border-box}.odl .od-choix{display:inline-flex;border:1.5px solid var(--bord-champ);border-radius:var(--rayon-champ);overflow:hidden}.odl .od-choix button{border:0;background:var(--surface);padding:7px 14px;font:700 13px/18px var(--font-sans);color:var(--encre-2);cursor:pointer;display:inline-flex;align-items:center;gap:6px}.odl .od-choix button+button{border-left:1.5px solid var(--bord-champ)}.odl .od-choix button[aria-pressed=\"true\"]{background:var(--bleu);color:#fff}.odl .od-choix--temp button[aria-pressed=\"true\"][data-t=\"chaud\"]{background:var(--orange);color:var(--orange-encre)}.odl .od-choix--temp button[aria-pressed=\"true\"][data-t=\"froid\"]{background:var(--bleu-clair);color:var(--bleu-fonce)}@media (max-width:520px){.odl .od-champs{grid-template-columns:minmax(0,1fr)}}.odl,.odl *{box-sizing:border-box;min-width:0}.odl html,.odl{margin:0}.odl{font-family:var(--font-sans);color:var(--encre);background:var(--fond);font-size:14px;line-height:20px;-webkit-font-smoothing:antialiased;overflow-x:clip}.odl button{font-family:inherit}.odl .shell{max-width:1440px;margin:0 auto;padding-block:20px 56px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:grid;grid-template-columns:240px minmax(0,1fr);gap:20px;align-items:start}.odl .shell--plein{grid-template-columns:minmax(0,1fr)}.odl .colg{position:sticky;top:12px;display:flex;flex-direction:column;gap:12px}.odl .colg .od-files{width:auto}.odl .page{display:flex;flex-direction:column;gap:16px}.odl .tete{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;justify-content:space-between}.odl .tete h1{margin:0;font:800 22px/28px var(--font-sans);letter-spacing:-.01em;color:var(--encre)}.odl .tete p{margin:2px 0 0;font:600 13px/18px var(--font-sans);color:var(--encre-2)}.odl .resume{margin:0;font:600 14px/20px var(--font-sans);color:var(--encre-2)}.odl .resume b{color:var(--encre);font-weight:800}.odl .barre-liste{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}.odl .recherche{flex:1 1 260px;max-width:360px;position:relative}.odl .recherche .od-input{padding-left:36px}.odl .recherche .od-ico{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--encre-2)}.odl .liste-vide{padding:28px 16px;text-align:center;font:600 14px/20px var(--font-sans);color:var(--encre-2);border-top:1px solid var(--trait)}.odl .jour{padding:10px 16px;background:var(--surface-creuse);border-top:1px solid var(--trait);font:800 12px/16px var(--font-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--encre)}.odl .liste-mobile{display:none}.odl .fiche-grille{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:16px;align-items:start}.odl .fiche-col{display:flex;flex-direction:column;gap:16px}.odl .od-fiche-tete__actions{position:relative}.odl .menu-flottant{position:absolute;right:0;top:calc(100% + 6px);z-index:30}.odl .voile{position:fixed;inset:0;background:rgba(31,74,133,.16);z-index:40}.odl .od-panneau{position:fixed;z-index:41;top:12px;bottom:12px;left:max(16px,calc((100vw - 1440px) / 2 + 16px));width:min(760px,calc(100vw - 32px));background:var(--surface);border:1px solid var(--trait-fort);border-radius:var(--rayon-carte);box-shadow:var(--ombre-menu);display:flex;flex-direction:column;overflow:hidden}.odl .pan-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border-bottom:1px solid var(--trait)}.odl .pan-h h2{margin:0;font:800 18px/24px var(--font-sans);color:var(--encre)}.odl .pan-h p{margin:2px 0 0;font:600 12.5px/17px var(--font-sans);color:var(--encre-2)}.odl .pan-ong{display:flex;gap:8px;padding:12px 16px 0;flex-wrap:wrap}.odl .pan-b{flex:1;overflow:auto;padding:12px 16px 16px}.odl .pan-info{margin:0 0 10px;padding:10px 12px;border-radius:var(--rayon-champ);background:var(--bleu-pale);font:600 13px/18px var(--font-sans);color:var(--bleu-fonce)}.odl .ligne-file{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:12px 4px;border-top:1px solid var(--trait)}.odl .ligne-file:first-child{border-top:0}.odl .ligne-file__pied{grid-column:2/4;display:flex;flex-wrap:wrap;gap:6px}.odl .od-modale{position:fixed;z-index:51;left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;background:var(--surface);border:1px solid var(--trait-fort);border-radius:var(--rayon-carte);box-shadow:var(--ombre-menu);padding:18px}.odl .od-modale h2{margin:0 0 4px;font:800 18px/24px var(--font-sans);color:var(--encre)}.odl .od-modale p{margin:0 0 14px;font:600 13.5px/19px var(--font-sans);color:var(--encre-2)}.odl .od-modale .choix{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:14px}.odl .od-modale .choix button{border:1.5px solid var(--bord-champ);background:var(--surface);border-radius:var(--rayon-champ);padding:10px;font:700 13.5px/18px var(--font-sans);color:var(--encre);cursor:pointer;text-align:left}.odl .od-modale .choix button[aria-pressed=\"true\"]{border-color:var(--bleu);background:var(--bleu-pale);color:var(--bleu-fonce)}.odl .od-modale textarea.od-input{min-height:74px;resize:vertical;margin-bottom:14px}.odl .od-modale .pied{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}.odl .voile-m{position:fixed;inset:0;background:rgba(31,74,133,.24);z-index:50}.odl .appel{display:flex;align-items:center;gap:14px;margin:4px 0 16px}.odl .appel .pulse{width:48px;height:48px;border-radius:50%;background:var(--vert);color:var(--vert-encre);display:flex;align-items:center;justify-content:center;flex:0 0 auto}@media (prefers-reduced-motion:no-preference){.odl .appel .pulse{animation:sonne 1.2s ease-in-out infinite}@keyframes sonne{50%{box-shadow:0 0 0 10px rgba(83,189,167,.22)}}}.odl .appel b{display:block;font:800 16px/22px var(--font-sans);color:var(--encre)}.odl .appel span{font:600 13px/18px var(--font-sans);color:var(--encre-2)}.odl .toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(20px + env(safe-area-inset-bottom,0px));background:var(--bleu-fonce);color:#fff;padding:10px 16px;border-radius:var(--rayon-champ);font:700 13px/18px var(--font-sans);z-index:90;max-width:calc(100% - 32px)}.odl .tw{overflow-x:auto}.odl table.tab{width:100%;border-collapse:collapse;background:var(--surface)}.odl .tab th{text-align:left;padding:10px 12px;background:var(--surface-creuse);font:700 12px/16px var(--font-sans);color:var(--encre-2);white-space:nowrap}.odl .tab td{padding:10px 12px;border-top:1px solid var(--trait);font:600 13.5px/18px var(--font-sans);color:var(--encre);white-space:nowrap}.odl .tab td.n,.odl .tab th.n{text-align:right;font-variant-numeric:tabular-nums}.odl .tab tr.clic{cursor:pointer}.odl .tab tr.clic:hover td{background:var(--bleu-pale)}.odl .tab .nom{font-weight:800}.odl .tab .role{display:block;font:600 12px/16px var(--font-sans);color:var(--encre-2)}.odl .chiffre-alerte{display:inline-block;min-width:26px;padding:1px 8px;border-radius:var(--rayon-rond);text-align:center;font-weight:800}.odl .chiffre-alerte.r{background:var(--rouge);color:#fff}.odl .chiffre-alerte.o{background:var(--orange);color:var(--orange-encre)}.odl .chiffre-alerte.z{color:var(--encre-2)}@media (max-width:860px){.odl .shell{grid-template-columns:minmax(0,1fr);padding-top:12px}.odl .colg{position:static}.odl .colg .od-files{flex-direction:row;flex-wrap:wrap;padding:10px}.odl .colg .od-files__tete{flex-basis:100%}.odl .colg .od-file{flex:1 1 0;padding:10px}.odl .colg .od-file__sous{display:none}.odl .colg .od-file__n{font-size:22px}.odl .fiche-grille{grid-template-columns:minmax(0,1fr)}}@media (max-width:720px){.odl .od-liste{display:none}.odl .liste-mobile{display:block;border:1px solid var(--trait);border-radius:var(--rayon-carte);overflow:hidden;background:var(--surface)}.odl .liste-mobile .od-carte-lead:first-child{border-top:0}.odl .od-panneau{top:8px;bottom:8px;left:8px;width:calc(100vw - 16px)}.odl .tete h1{font-size:20px}.odl .barre-liste .od-puces{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;width:100%}.odl .od-puce{flex:0 0 auto}}.odl .mfiche{min-height:100vh;background:var(--fond);padding-bottom:84px}.odl .mfiche .od-mobile-hero{border-radius:0 0 22px 22px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}.odl .mfiche .od-barre-bas{position:fixed;z-index:20}.odl .mfiche .od-mobile__corps{padding-bottom:16px}.odl .feuille{position:fixed;left:0;right:0;bottom:0;z-index:51;background:var(--surface);border-radius:16px 16px 0 0;box-shadow:var(--ombre-menu);padding:8px 8px calc(12px + env(safe-area-inset-bottom,0px))}.odl .feuille .od-menu{border:0;box-shadow:none;min-width:0}.odl{--vert-trait:#36907d}.odl .od-btn--appel-contour{background:var(--surface);color:var(--vert-fonce);border-color:var(--vert-trait)}.odl .od-btn--appel-contour:hover{background:var(--vert-pale)}.odl .od-liste-tete,.odl .od-ligne{grid-template-columns:44px minmax(0,1.5fr) minmax(0,.8fr) 152px 196px 136px 32px}.odl .od-choix{flex-wrap:wrap}.odl .od-choix button{white-space:nowrap;padding:6px 11px}.odl .od-files__tete{flex-wrap:wrap;gap:4px 8px}.odl .od-onglets button{white-space:nowrap}.odl .fiche-grille{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}@media (max-width:860px){.odl .colg .od-file{display:flex;flex-direction:column;align-items:flex-start;gap:2px}.odl .colg .od-file__n{order:2}}@media (max-width:720px){.odl .tete .od-onglets{width:100%}.odl .tete .od-onglets button{flex:1;justify-content:center;padding:7px 8px;font-size:13px}.odl .od-def{grid-template-columns:minmax(0,1fr);gap:2px 0}.odl .od-def dd{margin-bottom:8px}}.odl .fiche-grille3{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.15fr);gap:16px;align-items:start}@media (max-width:1180px){.odl .fiche-grille3{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.odl .fiche-grille3>.fiche-col:last-child{grid-column:1/3}}@media (max-width:860px){.odl .fiche-grille3{grid-template-columns:minmax(0,1fr)}.odl .fiche-grille3>.fiche-col:last-child{grid-column:auto}}.odl .dmd{border-left:3px solid var(--orange);background:var(--surface-creuse);border-radius:0 var(--rayon-champ) var(--rayon-champ) 0;padding:10px 12px;margin-bottom:12px}.odl .dmd-h{display:flex;align-items:center;gap:8px;font:800 11.5px/16px var(--font-sans);letter-spacing:.05em;text-transform:uppercase;color:var(--encre)}.odl .dmd-u{padding:0 6px;border:1.5px solid var(--orange);border-radius:4px;color:var(--orange-encre);letter-spacing:0}.odl .dmd-q{margin-left:auto;font-weight:600;color:var(--encre-2);letter-spacing:0;text-transform:none}.odl .dmd-veh{margin:6px 0 4px;font:800 14.5px/20px var(--font-sans);color:var(--encre)}.odl .dmd-msg{margin:0;font:400 13.5px/19px var(--font-sans);color:var(--encre)}.odl .coord-tel{margin:0;font:800 18px/24px var(--font-sans);color:var(--encre);font-variant-numeric:tabular-nums}.odl .coord-mail{margin:2px 0 12px;font:600 13px/18px var(--font-sans);color:var(--encre-2);overflow-wrap:anywhere}.odl .coord-act{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}.odl .coord-act .od-btn{min-height:34px;padding:0 12px}.odl .lien{border:0;background:none;padding:0;font:700 13px/18px var(--font-sans);color:var(--bleu);text-decoration:underline;cursor:pointer}.odl .bacs-l{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center}.odl .bacs-l b{display:block;font:800 13.5px/18px var(--font-sans);color:var(--encre)}.odl .bacs-l span{font:600 12.5px/17px var(--font-sans);color:var(--encre-2)}.odl .bacs-l .od-statut{color:inherit}.odl .bacs-l .od-statut--gagne{color:#fff}.odl .bacs-l .od-statut--a-rappeler{color:var(--bleu-fonce)}.odl .od-bacs{width:34px;height:34px;border-radius:var(--rayon-champ);border:1.5px solid var(--bleu-fonce);background:var(--surface);color:var(--bleu-fonce);font:800 16px/1 var(--font-sans);cursor:pointer;display:flex;align-items:center;justify-content:center}.odl .od-bacs:hover{background:var(--bleu-pale)}.odl .delco-t{display:flex;align-items:center;gap:8px;text-transform:none;letter-spacing:0;font-size:14px}.odl .delco-d{width:22px;height:22px;border-radius:6px;background:var(--bleu-fonce);color:#fff;display:inline-flex;align-items:center;justify-content:center;font:800 12px/1 var(--font-sans)}.odl .delco-b{background:var(--orange-pale);border-radius:var(--rayon-champ);padding:10px 12px;font:400 13.5px/19px var(--font-sans);color:var(--encre)}.odl .delco-b b{display:block;font-weight:800;color:var(--orange-encre);margin-bottom:2px}.odl .grp{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:8px}.odl .grp-t{background:var(--surface-creuse);border-radius:var(--rayon-tuile);padding:10px}.odl .grp-l{display:block;font:800 11px/14px var(--font-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--encre-2)}.odl .grp-t b{display:block;margin:6px 0 2px;font:800 14px/18px var(--font-sans);color:var(--encre)}.odl .grp-t span:last-child{font:600 12px/16px var(--font-sans);color:var(--encre-2)}@media (max-width:520px){.odl .grp{grid-template-columns:minmax(0,1fr)}}.odl .od-modale{width:min(520px,calc(100vw - 32px))}.odl .m-lab{display:block;margin:4px 0 6px;font:800 11.5px/16px var(--font-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--encre-2)}.odl .m-puces{margin-bottom:12px}.odl .m-puces .od-puce{padding:6px 12px}.odl .m-ligne{display:flex;gap:8px;margin-bottom:12px}.odl .m-ligne input{flex:1}.odl .m-ligne select{width:110px}.odl .m-case{display:flex;align-items:center;gap:8px;margin:0 0 12px;font:700 13.5px/18px var(--font-sans);color:var(--encre)}.odl .m-case input{width:18px;height:18px;accent-color:var(--bleu)}.odl .ct{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.odl .ct-d{width:11px;height:11px;border-radius:50%;border:2px solid var(--bleu);box-sizing:border-box;flex:0 0 auto}.odl .ct-j{background:var(--bleu)}.odl .ct-n{background:var(--surface)}.odl .ct-m{border-radius:3px;border-color:var(--vert-trait);background:var(--vert-pale)}.odl .ct small{margin-left:4px;font:700 12px/16px var(--font-sans);color:var(--encre-2);font-variant-numeric:tabular-nums}.odl .ct-nouveau{display:inline-flex;align-items:center;padding:3px 9px;border-radius:var(--rayon-rond);background:var(--vert-pale);color:var(--vert-fonce);font:800 11.5px/15px var(--font-sans);letter-spacing:.05em;text-transform:uppercase}.odl .legende-ct{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font:600 12px/16px var(--font-sans);color:var(--encre-2)}.odl .legende-ct span{display:inline-flex;align-items:center;gap:5px}.odl .toast{position:fixed}.odl .chargement{padding:48px 16px;text-align:center;color:var(--encre-2);font:700 14px/20px var(--font-sans)}.odl .erreur-bandeau{background:var(--rouge-pale);color:var(--rouge-encre);border:1px solid #efc9c8;border-radius:var(--rayon-carte);padding:10px 14px;font:700 13px/18px var(--font-sans)}.odl .apercu-bandeau{background:var(--orange-pale);color:var(--orange-encre);border:1px dashed var(--orange);border-radius:var(--rayon-carte);padding:8px 14px;font:700 12.5px/18px var(--font-sans);display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.odl .choix-vendeur{display:flex;gap:8px;align-items:center;font:700 12.5px/16px var(--font-sans);color:var(--encre-2)}.odl .choix-vendeur select{min-height:32px;width:auto}.odl .fil-k{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:1px}.odl .m-aide{font:600 12.5px/18px var(--font-sans);color:var(--encre-2);margin:6px 0 0}.odl .m-err{font:700 12.5px/18px var(--font-sans);color:var(--rouge-encre);margin:8px 0 0}.odl .pm-liste{display:flex;flex-direction:column;border:1px solid var(--trait-fort);border-radius:var(--rayon-champ);max-height:220px;overflow:auto;margin-bottom:8px}.odl .pm-p{display:flex;justify-content:space-between;gap:10px;align-items:center;border:0;border-bottom:1px solid var(--trait);background:var(--surface);padding:8px 12px;font:700 13px/18px var(--font-sans);color:var(--encre);text-align:left;cursor:pointer}.odl .pm-p:last-child{border-bottom:0}.odl .pm-p small{font-weight:600;color:var(--encre-3)}.odl .pm-p[aria-checked=\"true\"]{background:var(--bleu-pale)}.odl .coord-tel a{color:inherit;text-decoration:none}.odl button[disabled]{opacity:.45;cursor:not-allowed}.odl .od-files{gap:10px;padding:14px 12px}.odl .od-files__tete{font-size:12.5px}.odl .od-file{position:relative;grid-template-columns:auto minmax(0,1fr) auto;gap:2px 10px;padding:14px 12px 14px 14px;border:1.5px solid var(--fc-trait);background:var(--fc-fond);box-shadow:inset 4px 0 0 var(--fc)}.odl .od-file:hover{background:var(--fc-fond);filter:brightness(.97)}.odl .od-file__ico{grid-row:1/3;width:36px;height:36px;border-radius:var(--rayon-tuile);background:var(--fc);color:var(--fc-encre);display:inline-flex;align-items:center;justify-content:center}.odl .od-file__ico .od-ico{width:20px;height:20px}.odl .od-file__nom{color:var(--fc-texte);font-size:15px}.odl .od-file__n{grid-row:1/3;grid-column:3;font-size:30px;line-height:32px;color:var(--fc-texte)}.odl .od-file__sous{grid-column:2/3;color:var(--fc-texte);opacity:.85}.odl .od-file--pool{--fc:var(--vert);--fc-encre:var(--vert-encre);--fc-fond:var(--vert-pale);--fc-trait:#b8e4d9;--fc-texte:var(--vert-fonce)}.odl .od-file--camp{--fc:var(--bleu);--fc-encre:#fff;--fc-fond:var(--bleu-pale);--fc-trait:var(--bleu-clair);--fc-texte:var(--bleu-fonce)}.odl .od-file--cong{--fc:var(--bleu-clair);--fc-encre:var(--bleu-fonce);--fc-fond:#f1f7fd;--fc-trait:#cfe0f2;--fc-texte:var(--bleu-fonce)}.odl .od-file--vide{--fc:var(--trait-fort);--fc-encre:var(--encre-3);--fc-fond:var(--surface-creuse);--fc-trait:var(--trait);--fc-texte:var(--encre-2)}.odl .od-file--chaud{background:var(--vert);box-shadow:none;border-color:var(--vert)}.odl .od-file--chaud .od-file__ico{background:#fff;color:var(--vert-fonce)}.odl .od-file--chaud .od-file__nom,.odl .od-file--chaud .od-file__n,.odl .od-file--chaud .od-file__sous{color:var(--vert-encre);opacity:1}.odl .od-file[aria-expanded=\"true\"]{outline:2px solid var(--fc);outline-offset:2px}@media (max-width:1100px){.odl .colg .od-file{display:grid}.odl .colg .od-file__ico{display:none}.odl .colg .od-file__n{grid-column:2;grid-row:1}}.odl .od-puce{--pc:var(--encre-2);--pe:#fff;--pk:var(--encre-2);border-color:var(--pc);color:var(--encre)}.odl .od-puce .od-puce__n{background:var(--pc);color:var(--pe)}.odl .od-puce:hover{background:var(--surface-creuse)}.odl .od-puce[aria-pressed=\"true\"]{background:var(--pc);border-color:var(--pc);color:var(--pe)}.odl .od-puce[aria-pressed=\"true\"] .od-puce__n{background:#fff;color:var(--pk)}.odl .od-puce--a-traiter,.odl .od-puce--relancer{--pc:var(--statut-a-traiter);--pk:var(--bleu)}.odl .od-puce--nouveaux{--pc:var(--statut-a-prendre);--pe:var(--vert-encre);--pk:var(--vert-fonce)}.odl .od-puce--a-rappeler{--pc:var(--statut-a-rappeler);--pe:var(--bleu-fonce);--pk:var(--bleu-fonce)}.odl .od-puce--rdv{--pc:var(--statut-rdv);--pk:var(--bleu-fonce)}.odl .od-puce--retard{--pc:var(--rouge);--pk:var(--rouge-encre)}.odl .od-puce--gagne{--pc:var(--statut-gagne);--pk:var(--vert-fonce)}.odl .od-puce--perdu{--pc:var(--statut-perdu);--pk:var(--rouge-encre)}.odl .m-puces .od-puce{--pc:var(--bord-champ)}.odl .m-puces .od-puce[aria-pressed=\"true\"]{--pc:var(--bleu)}.odl .pan-ong .od-puce{--pc:var(--bleu)}@media (min-width:1101px){.odl .shell{grid-template-columns:280px minmax(0,1fr)}}.odl .od-file__sous{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.odl{--statut-rdv:var(--orange)}.odl .od-statut--rdv{background:var(--statut-rdv);color:var(--orange-encre)}.odl .od-puce--rdv{--pc:var(--statut-rdv);--pe:var(--orange-encre);--pk:var(--orange-encre)}.odl .od-delai--bientot{background:var(--orange-pale);color:var(--orange-encre);box-shadow:inset 0 0 0 1px var(--orange)}.odl .vues{display:inline-flex;gap:4px;padding:4px;border:1px solid var(--trait-fort);border-radius:var(--rayon-rond);background:var(--surface);align-self:flex-start}.odl .vues button{border:0;background:none;border-radius:var(--rayon-rond);padding:7px 16px;font:800 13px/18px var(--font-sans);color:var(--encre-2);cursor:pointer}.odl .vues button:hover{background:var(--bleu-pale);color:var(--encre)}.odl .vues button[aria-selected=\"true\"]{background:var(--encre);color:#fff}.odl .lecture{font:700 12.5px/18px var(--font-sans);color:var(--encre-2);background:var(--surface-creuse);border:1px dashed var(--trait-fort);border-radius:var(--rayon-rond);padding:6px 12px}.odl .eq,.odl .pl{padding:0;overflow:hidden}.odl .eq-defil{overflow-x:auto}.odl .eq-t,.odl .pl-t{width:100%;border-collapse:collapse;font:600 13.5px/18px var(--font-sans);color:var(--encre);font-variant-numeric:tabular-nums}.odl .eq-t th,.odl .eq-t td,.odl .pl-t th,.odl .pl-t td{padding:9px 12px;text-align:right;border-top:1px solid var(--trait);white-space:nowrap}.odl .eq-t thead th,.odl .pl-t thead th{border-top:0;background:var(--surface-creuse);font:700 12px/16px var(--font-sans);color:var(--encre-2)}.odl .eq-t th[scope=\"row\"],.odl .pl-t th[scope=\"row\"],.odl .eq-t thead th:first-child,.odl .pl-t thead th:first-child{text-align:left;font-weight:800}.odl .eq-t th[scope=\"row\"] small{font-weight:600;color:var(--encre-3)}.odl .eq-l,.odl .pl-l[data-a]{cursor:pointer}.odl .eq-l:hover,.odl .pl-l[data-a]:hover{background:var(--bleu-pale)}.odl .eq-l--tous th[scope=\"row\"]{color:var(--encre-2)}.odl .eq-l--sel{background:var(--bleu-pale);box-shadow:inset 4px 0 0 var(--bleu)}.odl .eq-n{display:inline-block;min-width:26px;padding:1px 8px;border-radius:var(--rayon-rond);font:800 12.5px/18px var(--font-sans);text-align:center}.odl .eq-n--nouveaux{background:var(--statut-a-prendre);color:var(--vert-encre)}.odl .eq-n--a-traiter{background:var(--statut-a-traiter);color:#fff}.odl .eq-n--a-rappeler{background:var(--statut-a-rappeler);color:var(--bleu-fonce)}.odl .eq-n--rdv{background:var(--statut-rdv);color:var(--orange-encre)}.odl .eq-n--retard,.odl .eq-n--perdu{background:var(--rouge);color:#fff}.odl .eq-n--gagne{background:var(--statut-gagne);color:#fff}.odl .eq-zero{color:var(--encre-3);font-weight:600}.odl .eq-prev{text-align:center!important;white-space:normal!important}.odl .eq-prev__b{border:0;cursor:pointer;background:var(--rouge);color:#fff;font:800 12px/16px var(--font-sans);padding:4px 8px;border-radius:var(--rayon-rond)}.odl .eq-prev__b:hover{filter:brightness(.92)}.odl .eq-prev small{display:block;margin-top:3px;font:600 11px/14px var(--font-sans);color:var(--encre-3)}.odl .eq-aide{margin:0;padding:10px 14px;border-top:1px solid var(--trait);font:600 12.5px/18px var(--font-sans);color:var(--encre-2)}.odl .pl-t th[scope=\"row\"]{display:flex;gap:8px;align-items:center}.odl .pl-t th[scope=\"row\"] span{display:flex;flex-direction:column}.odl .pl-t th[scope=\"row\"] small{font-weight:600;color:var(--encre-3);font-size:11.5px}.odl .pl-t td small{color:var(--encre-3);font-weight:700}.odl .pl-chev{color:var(--bleu)}.odl .pl-chev .od-ico{width:16px;height:16px}.odl .pl-l--ouv{background:var(--bleu-pale)}.odl .pl-l--vend th[scope=\"row\"]{padding-left:44px;font-weight:700}.odl .pl-l--vend{background:var(--surface-creuse);font-size:13px}.odl .pj{display:inline-flex;align-items:center;gap:8px;justify-content:flex-end}.odl .pj-b{width:70px;height:8px;border-radius:var(--rayon-rond);background:var(--trait);overflow:hidden}.odl .pj-b i{display:block;height:100%;border-radius:inherit}.odl .pj--ok i{background:var(--vert)}.odl .pj--ok b{color:var(--vert-fonce)}.odl .pj--moyen i{background:var(--orange)}.odl .pj--moyen b{color:var(--orange-encre)}.odl .pj--faible i{background:var(--rouge)}.odl .pj--faible b{color:var(--rouge-encre)}.odl .pj b{min-width:42px;text-align:right}.odl .pl-alerte{display:flex;gap:10px;align-items:flex-start;background:var(--orange-pale);border:1px solid var(--orange);border-radius:var(--rayon-carte);padding:10px 14px;font:600 13.5px/20px var(--font-sans);color:var(--orange-encre)}.odl .pl-alerte b{font-weight:800}.odl .od-kpis{gap:0}.odl .shell.shell--plein{grid-template-columns:minmax(0,1fr)}.odl .lf-act{display:flex;gap:8px;align-items:center;justify-content:flex-end;flex-wrap:wrap}.odl .lf-act .od-btn{white-space:nowrap}.odl .pm-rech{display:flex;align-items:center;gap:8px;margin:0 0 8px}.odl .pm-rech .od-ico{color:var(--encre-3)}.odl .pm-rech input{flex:1}.odl .pm-liste--groupes{max-height:340px}.odl .pm-g{position:sticky;top:0;z-index:1;background:var(--bleu-pale);color:var(--encre);font:800 13px/18px var(--font-sans);padding:7px 12px;border-bottom:1px solid var(--trait-fort)}.odl .pm-g small{font-weight:700;color:var(--bleu);margin-left:6px}.odl .pm-sg{font:800 11px/16px var(--font-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--encre-3);padding:8px 12px 4px;background:var(--surface)}.odl .pm-p b{font-weight:800}.odl .pm-p span{font-weight:600}.odl .barre-vues{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.odl .choix-perim select{min-width:220px}.odl button.eq-n{border:0;cursor:pointer;font:800 12.5px/18px var(--font-sans)}.odl button.eq-n:hover{filter:brightness(.92);transform:translateY(-1px)}.odl button.eq-n.eq-n--ouverts{background:var(--surface-creuse);color:var(--encre);box-shadow:inset 0 0 0 1px var(--trait-fort)}.odl .eq-n--actif{outline:2px solid var(--encre);outline-offset:2px}.odl .periode{display:flex;gap:10px 14px;align-items:center;flex-wrap:wrap}.odl .od-delai--solder{background:var(--surface-creuse);color:var(--encre-2);box-shadow:inset 0 0 0 1px var(--trait-fort)}.odl .od-puce--a-solder{--pc:var(--encre-3);--pk:var(--encre-2)}.odl .eq-n--a-solder{background:var(--surface-creuse);color:var(--encre-2);box-shadow:inset 0 0 0 1px var(--trait-fort)}.odl .od-bandeau--solder{background:var(--surface-creuse);color:var(--encre-2);border-bottom:1px solid var(--trait-fort)}.odl .eq-defil{overflow-x:visible}.odl .eq-t,.odl .pl-t{table-layout:fixed}.odl .eq-t th,.odl .eq-t td,.odl .pl-t th,.odl .pl-t td{padding:8px 6px;overflow:hidden;text-overflow:ellipsis}.odl .eq-t thead th,.odl .pl-t thead th{white-space:normal;vertical-align:bottom;line-height:15px}.odl .eq-t thead th:first-child,.odl .pl-t thead th:first-child{width:24%}.odl .eq-t th[scope=\"row\"],.odl .pl-t th[scope=\"row\"]{padding-left:12px}@media (max-width:700px){.odl .eq-defil{overflow-x:auto}.odl .eq-t,.odl .pl-t{table-layout:auto}}.odl .h-barre{display:flex;flex-direction:column;gap:10px;margin:4px 0 12px}.odl .h-per{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.odl .h-filtres{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}.odl .h-f{display:flex;flex-direction:column;gap:4px;font:700 12px/16px var(--font-sans);color:var(--encre-2)}.odl .h-f select{min-width:150px;padding:7px 10px}.odl .h-q{flex:1 1 220px}.odl .h-n{margin:0 0 8px;font:600 13px/18px var(--font-sans);color:var(--encre-2)}.odl .h-carte{padding:0;overflow:hidden}.odl .h-t{width:100%;table-layout:fixed;border-collapse:collapse;font:600 13.5px/18px var(--font-sans);color:var(--encre)}.odl .h-t th,.odl .h-t td{padding:9px 10px;text-align:left;vertical-align:top;border-top:1px solid var(--trait);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.odl .h-t thead th{border-top:0;background:var(--surface-creuse);font:700 12px/16px var(--font-sans);color:var(--encre-2)}.odl .h-t thead th:first-child{width:17%}.odl .h-t thead th:nth-child(2){width:14%}.odl .h-t thead th:last-child{width:15%}.odl .h-t .od-statut{max-width:100%;overflow:hidden;text-overflow:ellipsis}.odl .h-t td small{display:block;font:600 12px/16px var(--font-sans);color:var(--encre-3);overflow:hidden;text-overflow:ellipsis}.odl .h-l{cursor:pointer}.odl .h-l:hover td{background:var(--surface-creuse)}@media (max-width:700px){.odl .h-carte{overflow-x:auto}.odl .h-t{table-layout:auto;min-width:640px}}.odl .od-liste--seul .od-liste-tete,.odl .od-liste--seul .od-ligne{grid-template-columns:44px minmax(0,1fr) 152px 196px 136px 32px}.odl .od-liste-tete,.odl .od-ligne{grid-template-columns:minmax(0,1.7fr) minmax(0,.75fr) 136px 178px 124px 24px;column-gap:10px}.odl .od-liste--seul .od-liste-tete,.odl .od-liste--seul .od-ligne{grid-template-columns:minmax(0,1fr) 152px 196px 136px 32px}.odl .od-ligne,.odl .od-liste-tete{padding-left:14px;border-left:5px solid transparent}.odl .od-ligne.lis-vn,.odl .od-carte-lead.lis-vn{border-left-color:var(--vert)}.odl .od-ligne.lis-vo,.odl .od-carte-lead.lis-vo{border-left-color:var(--orange)}.odl .od-ligne.lis-pro,.odl .od-carte-lead.lis-pro{border-left-color:var(--bleu)}.odl .od-carte-lead{grid-template-columns:minmax(0,1fr) auto;border-left:5px solid transparent}.odl .od-carte-lead__pied{grid-column:1/3}.odl .od-ligne__nom{display:block}.odl .od-multi{display:inline-block;margin-left:6px;padding:0 7px;border-radius:var(--rayon-rond);background:var(--bleu-pale);color:var(--bleu-fonce);font:800 11px/17px var(--font-sans);vertical-align:1px}.odl .od-fiche-tete__autres{display:flex;gap:8px;align-items:flex-start;margin:10px 0 0 46px;padding:8px 12px;border-radius:var(--rayon-champ);background:var(--bleu-pale);font:600 12.5px/18px var(--font-sans);color:var(--bleu-fonce)}.odl .od-fiche-tete__autres .od-ico{width:16px;height:16px;margin-top:1px}.odl .cp-l{grid-template-columns:44px minmax(0,1fr) auto;align-items:start}.odl .cp-l>.od-btn{align-self:start}.odl .cp-c{display:flex;flex-direction:column;gap:5px;min-width:0}.odl .cp-nom{white-space:normal}.odl .cp-sous{white-space:normal}.odl .cp-prio{display:flex;flex-direction:column;align-items:center;justify-content:center;width:44px;height:44px;border-radius:10px;background:var(--bleu);color:#fff;font:800 17px/1 var(--font-sans)}.odl .cp-prio small{font:700 8.5px/1 var(--font-sans);letter-spacing:.06em;margin-top:3px;opacity:.9}.odl .cp-prio--moy{background:var(--encre-3)}.odl .cp-prio--bas{background:var(--bleu-clair);color:var(--bleu-fonce)}.odl .cp-pro{display:inline-block;padding:0 6px;border-radius:4px;background:var(--bleu-pale);color:var(--bleu-fonce);font:800 10.5px/16px var(--font-sans);vertical-align:1px}.odl .cp-pr{display:inline-flex;align-items:center;gap:5px;margin-left:4px;padding:1px 8px 1px 5px;border:1.5px solid var(--vert);border-radius:var(--rayon-rond);background:#fff;color:var(--bleu-fonce);font:800 11px/16px var(--font-sans);vertical-align:1px;white-space:nowrap}.odl .cp-veh{display:block;background:var(--surface-creuse);border-radius:var(--rayon-champ);padding:6px 10px;font:600 12.5px/17px var(--font-sans);color:var(--encre-2)}.odl .cp-veh b{color:var(--encre)}.odl .cp-prl{display:flex;gap:8px;align-items:flex-start;background:var(--vert-pale);border-radius:var(--rayon-champ);padding:6px 10px;font:600 12.5px/17px var(--font-sans);color:var(--bleu-fonce)}.odl .cp-prl b{font-weight:800}.odl .cp-rs{display:flex;flex-wrap:wrap;gap:5px}.odl .cp-r{padding:2px 9px;border:1px solid var(--trait-fort);border-radius:var(--rayon-rond);background:var(--surface);font:600 11.5px/16px var(--font-sans);color:var(--encre-2)}.odl .cp-r--fort{border-color:var(--bleu);color:var(--bleu-fonce);font-weight:800}.odl .cp-r--vigil{border-color:var(--rouge);color:var(--rouge-encre);font-weight:800}.odl .cp-f{font:600 12px/16px var(--font-sans);color:var(--encre-3)}.odl .cp-outils{display:flex;flex-direction:column;gap:8px;margin:0 0 12px}.odl .cp-flt{display:flex;flex-wrap:wrap;gap:6px}.odl .cp-puce-pr{margin-left:auto;border-color:var(--vert)}.odl .cp-champs{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,.8fr);gap:8px}@media (max-width:620px){.odl .cp-champs{grid-template-columns:minmax(0,1fr)}}.odl .ligne-file.cp-l{border:1px solid var(--trait);border-top:3px solid var(--vert);border-radius:var(--rayon-carte);padding:12px;margin-bottom:10px;background:var(--surface)}.odl .cp-flt .od-puce{gap:6px}.odl .od-ligne>span{min-width:0}.odl .od-ligne .ct{max-width:100%;overflow:hidden}.odl .od-rdvq{max-width:100%;overflow:hidden}.odl .od-rdvq b,.odl .od-rdvq small{overflow:hidden;text-overflow:ellipsis}.odl .od-ligne .od-delai{max-width:100%;overflow:hidden;text-overflow:ellipsis}.odl .delco-src{margin:-4px 0 10px}.odl .od-rdvq{display:inline-flex;flex-direction:column;line-height:1.15;white-space:nowrap}.odl .od-rdvq b{font:800 14px/18px var(--font-sans);color:var(--encre);font-variant-numeric:tabular-nums}.odl .od-rdvq small{font:600 12px/16px var(--font-sans);color:var(--encre-2)}.odl .od-rdvq small.od-rdvq--retard{color:var(--rouge-encre,#a63f3f)}.odl .ech{min-width: 0; flex: 1;}.odl .ech .od-journal__haut{align-items: center;}.odl .ech-in{font-weight: 500; color: #2a5ea9; font-size: 11px; margin-left: 4px;}.odl .ech-plus{margin-left: auto; flex: 0 0 auto; width: 24px; height: 24px; border-radius: 50%; border: 1px solid #acc5e4; background: #fff; color: #2a5ea9; font: 600 15px/1 inherit; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; padding: 0;}.odl .ech-plus:hover,.odl .ech-plus[aria-expanded=\"true\"]{background: #eaf1fa;}.odl .ech-ap{margin: 2px 0 0; color: #5b6b80; font-size: 13px; overflow-wrap: anywhere;}.odl .ech-l{margin: 6px 0 0; font-size: 13px; overflow-wrap: anywhere;}.odl .ech-l b{display: block; font-size: 11px; text-transform: uppercase; letter-spacing: .04em; color: #2a5ea9; margin-bottom: 2px;}.odl .ech-pts{margin: 4px 0 0 18px; padding: 0; font-size: 13px;}.odl .ech-txt{margin-top: 6px; padding: 8px 10px; background: #f4f7fb; border-radius: 8px; font-size: 13px; line-height: 1.45; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 320px; overflow-y: auto;}.odl .od-tri{all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; font: inherit; color: inherit; text-transform: inherit; letter-spacing: inherit; border-radius: 4px; white-space: nowrap;}.odl .od-tri i{font-style: normal; display: inline-flex; flex-direction: column; gap: 1px;}.odl .od-tri i b{font-size: 8px; line-height: 7px; font-weight: 400; color: #acc5e4;}.odl .od-tri:hover i b{color: #7a9cc4;}.odl .od-tri i b.on{color: #2a5ea9;}.odl .od-tri--actif{color: #2a5ea9;}.odl .od-tri:focus-visible{outline: 2px solid #2a5ea9; outline-offset: 2px;}.odl .ms{position:relative}.odl .ms-btn{display:inline-flex;align-items:center;justify-content:space-between;gap:8px;min-width:170px;max-width:260px;padding:7px 10px;cursor:pointer;text-align:left;font:500 14px/20px var(--font-sans);background:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.odl .ms-btn svg{width:14px;height:14px;flex:0 0 auto;transform:rotate(90deg);color:#7a9cc4}.odl .ms--ouvert .ms-btn svg{transform:rotate(-90deg)}.odl .ms-btn--filtre{border-color:#2a5ea9;color:#2a5ea9;font-weight:700}.odl .ms-pop{position:absolute;z-index:30;top:100%;left:0;margin-top:4px;min-width:100%;width:max-content;max-width:340px;max-height:320px;overflow-y:auto;background:#fff;border:1px solid #acc5e4;border-radius:10px;box-shadow:0 8px 24px rgba(42,94,169,.16);padding:6px;font:500 14px/20px var(--font-sans);color:#1c3d6e}.odl .ms-raccourcis{display:flex;gap:6px;padding:2px 4px 6px;border-bottom:1px solid #e3ecf6;margin-bottom:4px}.odl .ms-raccourcis button{all:unset;cursor:pointer;font:700 12px/18px var(--font-sans);color:#2a5ea9;padding:2px 8px;border-radius:12px;background:#eaf1fa}.odl .ms-raccourcis button:hover{background:#d6e4f5}.odl .ms-opt{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;width:100%;padding:6px 8px;border-radius:6px}.odl .ms-opt:hover,.odl .ms-opt:focus-visible{background:#f4f7fb}.odl .ms-case{flex:0 0 auto;width:16px;height:16px;border:1.5px solid #7a9cc4;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font:700 11px/1 var(--font-sans);color:#fff}.odl .ms-opt[aria-selected=true] .ms-case{background:#2a5ea9;border-color:#2a5ea9}.odl .ms-lib{flex:1;min-width:0}.odl .ms-n{color:#7a9cc4;font-size:12px}.odl .od-puce--aucun{border-style:dashed}.odl .ech-dlg{white-space:normal;display:flex;flex-direction:column;gap:6px}.odl .ech-r{margin:0;padding:6px 9px;border-radius:8px;max-width:92%;background:#fff;border:1px solid #e3ecf6}.odl .ech-r span{display:block;font:700 10.5px/14px var(--font-sans);text-transform:uppercase;letter-spacing:.04em;margin-bottom:1px}.odl .ech-r--vendeur{align-self:flex-end;background:#eaf1fa;border-color:#d6e4f5}.odl .ech-r--vendeur span{color:#2a5ea9}.odl .ech-r--client{align-self:flex-start}.odl .ech-r--client span{color:#53bda7}.odl .ech-c .ech{background:var(--mp);border-left:3px solid var(--m);border-radius:4px 10px 10px 4px;padding:7px 10px 8px}.odl .ech-c .od-journal__haut{display:flex;align-items:flex-start;gap:8px}.odl .ech-t{font:800 13.5px/18px var(--font-sans);color:var(--encre);flex:1;min-width:0}.odl .ech-m{display:flex;flex-wrap:wrap;gap:2px 8px;font:600 12px/16px var(--font-sans);color:var(--encre-3);margin-top:1px}.odl .ech-cli{color:var(--encre);font-weight:800}.odl .ech-cli:before{content:\"\\2199  \";color:var(--m)}.odl .ech-qui{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.odl .ech-ap{margin:3px 0 0;color:var(--encre-2);font-size:13px;line-height:1.45;overflow-wrap:anywhere}.odl .ech-ap--cli{color:var(--encre);font-weight:600}.odl .ech-det{margin-top:6px;padding:8px 10px;background:#fff;border:1px solid #e3ecf6;border-radius:8px}.odl .ech-det .ech-txt{background:none;padding:0;margin:0;max-height:none}.odl .ech-det .ech-l:first-child{margin-top:0}.odl .ech-c--auto .ech{background:#fdfcf8;border-left-color:#f0d9a8}.odl .ech-c--auto .ech-t,.odl .ech-c--auto .ech-ap,.odl .ech-c--auto .ech-m{color:#9aa9bd}";
  // 08/12 : journal du lead au dessin de l'onglet Contacts (maquette validée le 07/12).
  // v52 : univers du Pool en toutes lettres.
  CSS += ".odl .od-univ{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:var(--rayon-rond);font:800 11px/16px var(--font-sans);letter-spacing:.03em;vertical-align:1px}.odl .od-univ--vn{background:var(--vert-pale);color:var(--vert-fonce)}.odl .od-univ--vo{background:var(--orange-pale);color:var(--orange-encre)}.odl .od-univ--pro{background:var(--bleu);color:#fff}";
  CSS += ".odl .jr-jour{display:flex;align-items:center;gap:8px;margin:14px 0 6px;font:800 11px/14px var(--font-sans);letter-spacing:.06em;text-transform:uppercase;color:var(--encre-2)}"
    + ".odl .jr-jour:first-child{margin-top:4px}.odl .jr-jour:after{content:'';flex:1;height:1px;background:var(--trait)}"
    + ".odl .jr-l{--m:#9E9E9E;--mp:#F8F8F8;display:grid;grid-template-columns:28px minmax(0,1fr) 24px;gap:0 8px;align-items:start;padding:7px 6px 8px 6px;margin:4px 0;border-left:3px solid var(--m);border-radius:4px 10px 10px 4px;background:var(--mp)}"
    + ".odl .jr-ic{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;border:1.5px solid var(--m);color:var(--m)}"
    + ".odl .jr-ic .od-ico{width:14px;height:14px}"
    + ".odl .jr-b{min-width:0;padding-top:3px}"
    + ".odl .jr-l1{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 6px}"
    + ".odl .jr-h{font:700 12px/18px var(--font-sans);color:var(--encre-2);font-variant-numeric:tabular-nums}"
    + ".odl .jr-t{font:800 13.5px/18px var(--font-sans);color:var(--encre)}"
    + ".odl .jr-l2{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 6px;margin-top:1px;font:600 12px/16px var(--font-sans);color:var(--encre-3)}"
    + ".odl .jr-qui{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
    + ".odl .jr-cli{color:var(--encre);font-weight:800}.odl .jr-cli:before{content:'\\2199  ';color:var(--m)}"
    + ".odl .jr-tag{font:700 10.5px/15px var(--font-sans);padding:0 6px;border-radius:6px;background:#fff;border:1px solid var(--trait);color:var(--encre-3)}"
    + ".odl .jr-tag--ok{color:var(--vert-fonce);border-color:#b8e4d9}"
    + ".odl .jr-ap{margin:3px 0 0;color:var(--encre-2);font-size:13px;line-height:1.45;overflow-wrap:anywhere}"
    + ".odl .jr-ap--cli{color:var(--encre);font-weight:600}"
    + ".odl .jr-corps{margin-top:6px;padding:7px 9px;background:#fff;border:1px solid #ddd6fe;border-radius:8px;font-size:13px;line-height:1.4}"
    + ".odl .jr-corps b{display:block;color:var(--encre)}.odl .jr-corps span{display:block;color:var(--encre-2);margin-top:2px}"
    + ".odl .jr-plus{width:24px;height:24px;margin-top:2px;border-radius:50%;border:1px solid var(--bleu-clair);background:#fff;color:var(--bleu);font:700 15px/1 var(--font-sans);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}"
    + ".odl .jr-plus[aria-expanded=true]{background:var(--bleu-pale)}"
    + ".odl .jr-det{grid-column:1/4;margin-top:8px;padding:9px 11px;background:#fff;border:1px solid var(--trait);border-radius:8px;font-size:13px;line-height:1.45;min-width:0}"
    + ".odl .jr-det .ech-l:first-child{margin-top:0}.odl .jr-det .ech-txt{background:none;padding:0;margin:0;max-height:none}"
    + ".odl .jr-l--auto{background:#fdfcf8;border-left-color:#f0d9a8}.odl .jr-l--auto .jr-ic{border-color:#f0d9a8;color:#d9b770}"
    + ".odl .jr-l--auto .jr-t,.odl .jr-l--auto .jr-ap,.odl .jr-l--auto .jr-l2{color:#9aa9bd}";
  var FW = (function () { try { return (window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow()) || window; } catch (e) { return window; } })();
  var URL_BACS = 'https://toyota-france.my.site.com/bacs2/s/';

  // ── Icônes du design system (trait, currentColor) ─────────────────────────
  var I = {
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/>',
    tel: '<path d="M5 3.5h3.2l1.6 4.2-2.1 1.3a11 11 0 0 0 7.3 7.3l1.3-2.1 4.2 1.6V19a1.6 1.6 0 0 1-1.7 1.6C10.6 20 4 13.4 3.4 5.2A1.6 1.6 0 0 1 5 3.5z"/>',
    annonce: '<path d="M4 15l1.6-4.6A2 2 0 0 1 7.5 9h9a2 2 0 0 1 1.9 1.4L20 15v3h-2.5M4 15v3h2.5M4 15h16"/><circle cx="7.5" cy="18" r="1.6"/><circle cx="16.5" cy="18" r="1.6"/>',
    site: '<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>',
    horloge: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    note: '<path d="M5 4h10l4 4v12H5z"/><path d="M8.5 11h7M8.5 15h5"/>',
    rappel: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    rdv: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 14.5l2 2 4-4"/>',
    plus: '<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
    fleche: '<path d="M15 5l-7 7 7 7"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    bas: '<path d="M6 9l6 6 6-6"/>',
    transfert: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
    vendu: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
    perdu: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 15.5l7-7"/>',
    sms: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    wa: '<path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.4 18.6z"/><path d="M9.2 8.8c.2 2.8 2.4 5 5.2 5.4l1.1-1.4-1.8-.9-.8.8c-1-.4-1.9-1.3-2.3-2.3l.8-.8-.9-1.8z"/>',
    pool: '<path d="M4 14c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M4 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M9 11V5.5a1.5 1.5 0 0 1 3 0M15 11V5.5a1.5 1.5 0 0 1 3 0"/>',
    campagne: '<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M17.5 9.5a3.5 3.5 0 0 1 0 5M7 14l1.2 5h2.3l-.9-4.4"/>',
    flocon: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M4 10.4l3.4.9-.9 3.4M20 13.6l-3.4-.9.9-3.4M4 13.6l3.4-.9-.9-3.4M20 10.4l-3.4.9.9 3.4"/>',
    loupe: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    maj: '<path d="M19 8a7.5 7.5 0 1 0 1 5.5M19 3.5V8h-4.5"/>'
  };
  I.client = '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>';
  // 11/12 (retours Lexus) : dernier commentaire du vendeur dans la liste, lien vers la
  // fiche client mis en avant, écoute des appels dans le journal du lead.
  CSS += ".odl .od-liste-tete,.odl .od-ligne{grid-template-columns:minmax(0,1.35fr) minmax(0,.7fr) 128px 168px minmax(0,1.25fr) 124px 24px;column-gap:10px}"
    + ".odl .od-liste--seul .od-liste-tete,.odl .od-liste--seul .od-ligne{grid-template-columns:minmax(0,1.1fr) 140px 180px minmax(0,1.3fr) 130px 28px}"
    + ".odl .od-com{display:flex;align-items:flex-start;gap:6px;min-width:0;font:600 12.5px/17px var(--font-sans);color:var(--encre)}"
    + ".odl .od-com__t{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
    + ".odl .od-com--ouvert{flex-wrap:wrap}.odl .od-com--ouvert .od-com__t{white-space:pre-line;overflow-wrap:anywhere}"
    + ".odl .od-com--vide{color:var(--encre-3)}"
    + ".odl .od-com__plus{flex:0 0 auto;width:20px;height:20px;padding:0;border-radius:50%;border:1px solid var(--bleu-clair);background:var(--surface);color:var(--bleu);font:700 13px/1 var(--font-sans);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}"
    + ".odl .od-com__plus:hover{background:var(--bleu-pale)}"
    + ".odl .od-com__qui{flex-basis:100%;font:600 11.5px/15px var(--font-sans);color:var(--encre-2)}"
    + ".odl .od-carte-lead__com{grid-column:2/4;display:block;margin-top:2px}"
    + ".odl .od-fichecli{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 12px;border-radius:var(--rayon-champ);border:1.5px solid var(--bleu);background:var(--bleu-pale);color:var(--bleu-fonce);font:800 14px/18px var(--font-sans);cursor:pointer;white-space:nowrap;text-decoration:none}"
    + ".odl .od-fichecli:hover{background:var(--bleu);color:#fff}"
    + ".odl .od-fichecli--large{display:flex;width:100%;justify-content:center;min-height:44px;font-size:15px;margin-top:4px}"
    + ".odl .od-mobile-hero .od-fichecli{display:flex;width:100%;justify-content:center;margin-top:12px;background:#fff;border-color:#fff;color:var(--bleu-fonce)}"
    + ".odl .jr-audio{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px 10px 4px 4px;border-radius:var(--rayon-rond);background:#e7f3fb;max-width:300px}"
    + ".odl .jr-play{width:28px;height:28px;padding:0;border-radius:50%;border:0;background:#60AEDF;color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 auto}"
    + ".odl .jr-play:hover{background:var(--bleu)}.odl .jr-play svg{width:12px;height:12px;fill:currentColor}"
    + ".odl .jr-audio__barre{flex:1;height:4px;border-radius:2px;background:rgba(96,174,223,.3);overflow:hidden}"
    + ".odl .jr-audio__barre i{display:block;height:100%;width:0;background:#60AEDF}"
    + ".odl .jr-audio__d{font:700 11.5px/14px var(--font-sans);color:var(--encre-2);font-variant-numeric:tabular-nums;white-space:nowrap}";
  function ico(n) { return '<svg class="od-ico" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; }

  // ── Outils ─────────────────────────────────────────────────────────────────
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n || 0).toLocaleString('fr-FR'); }
  function d2(n) { return (n < 10 ? '0' : '') + n; }
  function hm(d) { return d2(d.getHours()) + ':' + d2(d.getMinutes()); }
  function jm(d) { return d2(d.getDate()) + '/' + d2(d.getMonth() + 1); }
  function dt(s) { if (!s) return null; var d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(s) ? s + 'T00:00:00' : s); return isNaN(d) ? null : d; }
  function maintenant() { return new Date(); }
  function memeJour(a, b) { return a.toDateString() === b.toDateString(); }
  function court(d) { return d ? (memeJour(d, maintenant()) ? hm(d) : jm(d)) : ''; }
  function quand(d) {
    var n = maintenant(), dem = new Date(n), hier = new Date(n);
    dem.setDate(dem.getDate() + 1); hier.setDate(hier.getDate() - 1);
    if (memeJour(d, n)) return "aujourd'hui " + hm(d);
    if (memeJour(d, dem)) return 'demain ' + hm(d);
    if (memeJour(d, hier)) return 'hier ' + hm(d);
    return d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '') + ' ' + jm(d) + ' ' + hm(d);
  }
  function duree(min) {
    min = Math.max(0, Math.round(min));
    if (min < 60) return min + ' min';
    if (min < 1440) { var h = Math.floor(min / 60), m = min % 60; return h + ' h' + (m ? ' ' + d2(m) : ''); }
    var j = Math.floor(min / 1440), hh = Math.floor((min % 1440) / 60); return j + ' j' + (hh && j < 10 ? ' ' + hh + ' h' : '');
  }
  function propre(s) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (!s || s !== s.toUpperCase()) return s;
    return s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, function (m, a, b) { return a + b.toUpperCase(); });
  }
  function siteNom(s) { return propre(String(s || '').replace(/\s+TT\d+$/i, '')); }
  function modeleAff(s) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (!s || s !== s.toUpperCase()) return s;
    return s.split(' ').map(function (w) { return /\d|-/.test(w) || w.length <= 3 ? w : w.charAt(0) + w.slice(1).toLowerCase(); }).join(' ');
  }
  function telAff(t) {
    var d = String(t || '').replace(/[^0-9+]/g, '');
    if (/^\+33\d{9}$/.test(d)) d = '0' + d.slice(3);
    return /^0\d{9}$/.test(d) ? d.replace(/(\d{2})(?=\d)/g, '$1 ') : (t || '');
  }
  function normTel(n) {
    var t = String(n || '').replace(/[^0-9+]/g, '');
    if (!t) return ''; if (t[0] === '+') return t; if (t[0] === '0') return '+33' + t.slice(1); return t;
  }
  function plural(n, s, p) { return n + ' ' + (n > 1 ? (p || s + 's') : s); }
  function sansAccent(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function isoLocal(d) { return d.getFullYear() + '-' + d2(d.getMonth() + 1) + '-' + d2(d.getDate()) + 'T' + hm(d); }
  // Heure locale sans fuseau, comme RDV_CLIENT.StartDate et dt_activation.
  function sqlLocal(d) { return isoLocal(d) + ':00'; }
  function messageErreur(e) {
    var m = (e && (e.message || e.details || e.hint)) || String(e || 'Erreur inconnue');
    m = m.replace(/^.*?ERROR:\s*/i, '');
    if (/rattach/i.test(m)) return 'Ce lead n\'est rattaché à aucune fiche client : ouvrez la fiche client pour le rattacher, puis recommencez.';
    if (/permission|42501|périmètre|perimetre/i.test(m)) return 'Ce geste n\'est pas permis sur ce lead.';
    return m;
  }
  function canal(t) { t = String(t || ''); if (/centrale|leboncoin|annonce|autoscout|paruvendu/i.test(t)) return 'annonce'; if (/appel|t[ée]l[ée]phon|initiative/i.test(t)) return 'tel'; if (/mail/i.test(t)) return 'mail'; if (/showroom|atelier|passage/i.test(t)) return 'site'; return 'web'; }

  // ==========================================================================
  //  SÉLECTEUR DE PÉRIODE — même dessin que la gestion des ventes (kanban) :
  //  un bouton « 📅 01 oct. → 28 oct. ▾ », un calendrier d'un mois, deux clics
  //  (début puis fin). Copie conforme dans chaque module (aucun chargement
  //  externe) : odPeriodeKit(doc, FW) rend { bouton, ouvrir, fermer, moisEnCours }.
  // ==========================================================================
  function odPeriodeKit(doc, FW) {
    var dehors = null;
    var e = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var ymd = function (y, m, d) { return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); };
    function style() {
      if (doc.getElementById('od-dp-style')) return;
      var st = doc.createElement('style'); st.id = 'od-dp-style';
      st.textContent = '.od-range{background:#fff;border:1px solid #ece9e1;border-radius:10px;padding:7px 12px;font-family:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;line-height:1.2}'
        + '.od-range:hover{border-color:#2a5ea9}.od-range:disabled{opacity:.6;cursor:default}'
        + '.od-range .od-caret{font-size:10px;color:#888780}'
        + '#od-dp .kan-dp-box{background:#fff;border:1.5px solid #e8eef7;border-radius:12px;box-shadow:0 8px 30px rgba(42,94,169,.18);padding:13px;width:262px;font-family:"Nunito Sans",system-ui,sans-serif}'
        + '#od-dp .kan-dp-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}'
        + '#od-dp .kan-dp-head span{font-size:12px;font-weight:700;color:#2a5ea9;text-transform:capitalize}'
        + '#od-dp .kan-dp-head button{width:26px;height:26px;border:1.5px solid #e8eef7;background:#fff;border-radius:8px;cursor:pointer;color:#2a5ea9;font-size:13px;line-height:1;padding:0}'
        + '#od-dp .kan-dp-head button:hover{background:#f5f8fc}'
        + '#od-dp .kan-dp-grid{display:grid;grid-template-columns:repeat(7,33px);gap:2px}'
        + '#od-dp .kan-dp-dow{font-size:9px;color:#acc5e4;text-align:center;font-weight:800;padding-bottom:3px}'
        + '#od-dp .kan-dp-day{height:29px;line-height:29px;text-align:center;font-size:11px;color:#1F4A85;border-radius:7px;cursor:pointer}'
        + '#od-dp .kan-dp-day:hover{background:#eef4fc}'
        + '#od-dp .kan-dp-day.today{box-shadow:inset 0 0 0 1.5px #acc5e4}'
        + '#od-dp .kan-dp-day.sel{background:#2a5ea9;color:#fff;font-weight:800}'
        + '#od-dp .kan-dp-day.inr{background:#eef4fc}'
        + '#od-dp .kan-dp-day.off{color:#c9d6e8;cursor:default}#od-dp .kan-dp-day.off:hover{background:transparent}'
        + '#od-dp .kan-dp-foot{margin-top:8px;text-align:center;font-size:10px;color:#9bb3d1;font-style:italic}';
      doc.head.appendChild(st);
    }
    function fmt(du, au) {
      var f = function (s) { if (!s) return '?'; var d = new Date(String(s).slice(0, 10) + 'T12:00:00'); return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }); };
      return f(du) + ' → ' + f(au);
    }
    function bouton(du, au, attrs, titre) {
      style();
      return '<button type="button" class="od-range" ' + (attrs || '') + (titre ? ' title="' + e(titre) + '"' : '') + '>📅 <span class="od-range-t">' + e(fmt(du, au)) + '</span> <span class="od-caret">▾</span></button>';
    }
    function fermer() {
      var p = doc.getElementById('od-dp'); if (p) p.remove();
      if (dehors) { doc.removeEventListener('mousedown', dehors, true); dehors = null; }
    }
    // opts.simple : un seul jour (un clic) ; opts.max : dernier jour cliquable (AAAA-MM-JJ).
    function ouvrir(anchor, debut, surChoix, opts) {
      opts = opts || {};
      if (doc.getElementById('od-dp')) { fermer(); return; }
      style();
      var pk = { mois: null, deb: null, fin: null, survol: null };
      var m0 = new Date(String(debut || '').slice(0, 10) + 'T12:00:00'); if (isNaN(m0)) m0 = new Date();
      pk.mois = new Date(m0.getFullYear(), m0.getMonth(), 1);
      var pop = doc.createElement('div'); pop.id = 'od-dp';
      var r = anchor.getBoundingClientRect();
      var largeur = ((FW && FW.innerWidth) || (doc.defaultView && doc.defaultView.innerWidth) || 1200);
      pop.style.cssText = 'position:fixed;z-index:99999;top:' + (r.bottom + 6) + 'px;left:' + Math.max(8, Math.min(r.left, largeur - 280)) + 'px';
      doc.body.appendChild(pop);
      function cal() {
        var y = pk.mois.getFullYear(), m = pk.mois.getMonth(), p1 = new Date(y, m, 1), dec = (p1.getDay() + 6) % 7, nb = new Date(y, m + 1, 0).getDate();
        var auj = new Date(), today = ymd(auj.getFullYear(), auj.getMonth(), auj.getDate()), a = pk.deb, b = pk.fin || pk.survol;
        var lo = a && b ? (a < b ? a : b) : null, hi = a && b ? (a < b ? b : a) : null;
        var h = '<div class="kan-dp-box"><div class="kan-dp-head"><button type="button" data-nav="-1">‹</button><span>' + e(p1.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })) + '</span><button type="button" data-nav="1">›</button></div><div class="kan-dp-grid">';
        ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function (x) { h += '<span class="kan-dp-dow">' + x + '</span>'; });
        for (var i = 0; i < dec; i++) h += '<span></span>';
        for (var d = 1; d <= nb; d++) {
          var ds = ymd(y, m, d), c = 'kan-dp-day';
          if (ds === today) c += ' today';
          if (opts.max && ds > opts.max) c += ' off';
          if (opts.simple && ds === String(debut || '').slice(0, 10)) c += ' sel';
          if (pk.deb === ds || pk.fin === ds) c += ' sel'; else if (lo && hi && ds > lo && ds < hi) c += ' inr';
          h += '<span class="' + c + '" data-d="' + ds + '">' + d + '</span>';
        }
        return h + '</div><div class="kan-dp-foot">' + (opts.simple ? 'Choisissez un jour' : pk.deb ? 'Cliquez la date de fin' : 'Cliquez la date de début') + '</div></div>';
      }
      function brancher() {
        pop.querySelectorAll('[data-nav]').forEach(function (b) { b.addEventListener('click', function (ev) { ev.stopPropagation(); pk.mois = new Date(pk.mois.getFullYear(), pk.mois.getMonth() + Number(b.getAttribute('data-nav')), 1); peindre(); }); });
        pop.querySelectorAll('.kan-dp-day').forEach(function (c) {
          c.addEventListener('click', function () {
            var ds = c.getAttribute('data-d');
            if (opts.max && ds > opts.max) return;
            if (opts.simple) { fermer(); surChoix(ds, ds); return; }
            if (!pk.deb || pk.fin) { pk.deb = ds; pk.fin = null; pk.survol = null; peindre(); return; }
            pk.fin = ds; var a = pk.deb, b = pk.fin; if (b < a) { var t = a; a = b; b = t; }
            fermer(); surChoix(a, b);
          });
          c.addEventListener('mouseenter', function () { if (opts.simple) return; if (pk.deb && !pk.fin && pk.survol !== c.getAttribute('data-d')) { pk.survol = c.getAttribute('data-d'); peindre(); } });
        });
      }
      function peindre() { pop.innerHTML = cal(); brancher(); }
      peindre();
      dehors = function (ev) { if (!pop.contains(ev.target) && ev.target !== anchor && !anchor.contains(ev.target)) fermer(); };
      setTimeout(function () { doc.addEventListener('mousedown', dehors, true); }, 0);
    }
    function moisEnCours() { var a = new Date(); return { du: ymd(a.getFullYear(), a.getMonth(), 1), au: ymd(a.getFullYear(), a.getMonth(), a.getDate()) }; }
    function boutonJour(libelle, attrs) { style(); return '<button type="button" class="od-range" ' + (attrs || '') + '>📅 <span class="od-range-t">' + e(libelle) + '</span> <span class="od-caret">▾</span></button>'; }
    return { bouton: bouton, boutonJour: boutonJour, ouvrir: ouvrir, fermer: fermer, fmt: fmt, moisEnCours: moisEnCours };
  }

  // ── Montage ────────────────────────────────────────────────────────────────
  function monter(el, ctx) {
    var DP = odPeriodeKit(document, FW);
    var sb = ctx.supabase;
    var root = document.createElement('div');
    root.className = 'odl';
    el.innerHTML = '';
    if (!document.getElementById('odl-css')) {
      var st = document.createElement('style'); st.id = 'odl-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    el.appendChild(root);

    var S = { vue: null, tab: 'leads', filtres: ['tous'], ms: null, fiche: null, ouvert: null, mtab: 'lead', menu: false, modale: null, q: '', tout: false, vend: null, du: null, au: null, siteOuvert: null, perim: null, sel: null, charge: true, erreur: null };
    var M = { moi: null, nom: '', role: null, sites: [], infos: [], bus: null, chef: false, direction: false, equipe: [], L: [], E: [], P: null, pool: [], camp: [], campInf: {}, cong: [], cx: {}, msg: {} };

    function rpc(nom, args) {
      return sb.rpc(nom, args || {}).then(function (r) { if (r.error) throw r.error; return r.data; });
    }
    function toast(t, err) {
      var n = document.createElement('div'); n.className = 'toast'; n.setAttribute('role', 'status');
      if (err) n.style.background = 'var(--rouge-encre)';
      n.textContent = t; root.appendChild(n); setTimeout(function () { n.remove(); }, err ? 6000 : 3400);
    }
    function mobile() { return window.matchMedia('(max-width: 720px)').matches; }

    // ── Chargement ───────────────────────────────────────────────────────────
    function versLead(r) {
      var ct = (r.contacts || []).map(function (c) { return { k: c.k, q: dt(c.q) }; }).filter(function (c) { return c.q; });
      return {
        id: String(r.id_lead), client: propre(r.client_nom || r.nom) || 'Client sans nom', nomLead: propre(r.nom) || '', origine: r.source_libelle || r.source || 'Origine inconnue', source: r.source || '',
        vehicule: modeleAff(r.vehicule || ''), st: r.statut, ech: dt(r.echeance), cree: dt(r.arrive_le) || dt(r.recu_le), recu: dt(r.recu_le),
        ct: ct, contacte: !!r.contacte, statutLead: r.statut_lead, tel: r.telephone, mail: r.email, idClient: r.id_client, idSite: r.id_site,
        site: siteNom(r.site), univers: r.univers || 'VN', pro: r.clientele === 'pro', message: r.message, sf: r.sf_lead_id, prop: r.proposition, rdvPasse: !!r.rdv_passe, closLe: dt(r.clos_le),
        idUser: r.id_user != null ? String(r.id_user) : null, vendeur: propre(r.vendeur) || '', aSolder: !!r.a_solder,
        com: comDe(r.commentaire), venteDecl: r.vente_declaree || null
      };
    }
    // 11/12 (retour Lexus) : dernier commentaire saisi par le vendeur pendant le traitement
    // (notes du lead management et rapports du cycle, calculés en base par lead_dernier_commentaire).
    function comDe(c) { if (!c || !c.t) return null; return { t: String(c.t).trim(), le: dt(c.le), par: propre(c.par) || '' }; }
    // 08/12 : un client revenu par un autre canal (ou dont la marque renvoie la même
    // demande) pendant que son dossier est ouvert chez le même vendeur ne fait plus
    // qu'une ligne : la demande à traiter en premier porte la ligne, les autres sont
    // listées dans « autres demandes » ; les contacts sont cumulés ; clore ou rendre
    // au Pool s'applique à toutes. Rien n'est fusionné en base.
    function regrouper(arr) {
      var RG = { 'a-traiter': 1, 'a-rappeler': 2, rdv: 3 }, g = {}, out = [];
      arr.forEach(function (l) {
        if (!l.idClient || !l.idUser || !RG[l.st]) { out.push(l); return; }
        var k = l.idClient + '|' + l.idUser;
        (g[k] = g[k] || []).push(l);
      });
      Object.keys(g).forEach(function (k) {
        var ls = g[k];
        if (ls.length === 1) { out.push(ls[0]); return; }
        ls.sort(function (a, b) { return (a.aSolder ? 1 : 0) - (b.aSolder ? 1 : 0) || RG[a.st] - RG[b.st] || (a.ech && b.ech ? a.ech - b.ech : a.ech ? -1 : b.ech ? 1 : 0) || (b.cree || 0) - (a.cree || 0); });
        var p = ls[0], vus = {};
        p.autres = ls.slice(1);
        p.ct = ls.reduce(function (t, l) { return t.concat(l.ct); }, []).filter(function (c) { var c2 = c.k + c.q.getTime(); if (vus[c2]) return false; vus[c2] = 1; return true; }).sort(function (a, b) { return a.q - b.q; });
        p.contacte = ls.some(function (l) { return l.contacte; });
        p.aSolder = ls.every(function (l) { return l.aSolder; });
        p.com = ls.reduce(function (m, l) { return l.com && (!m || (l.com.le || 0) > (m.le || 0)) ? l.com : m; }, null);
        out.push(p);
      });
      return out.sort(function (a, b) { return (b.recu || 0) - (a.recu || 0); });
    }
    function idsDe(l) { return [l.id].concat((l.autres || []).map(function (a) { return a.id; })); }
    function chargerFile() {
      return rpc('leads_v2_file', { p_id_user: null }).then(function (rows) {
        M.L = regrouper((rows || []).map(versLead));
      });
    }
    // Périmètre : celui de la barre du haut de One Data (window.oropraSite) ; dans
    // l'aperçu, qui n'a pas de barre, le sélecteur du module la remplace.
    function sitesVus() { return S.sel && S.sel.length ? S.sel : M.sites; }
    function chargerEquipeLeads() {
      return rpc('leads_v2_equipe', { p_sites: sitesVus() }).then(function (rows) { M.E = regrouper((rows || []).map(versLead)); });
    }
    // 08/12 (ticket #54) : « Prévenir » revient sur le tableau d'équipe. Leads en
    // souffrance d'un vendeur = en retard (15/12 : plus les leads à solder) ; poste_prevenir_vendeur envoie
    // la notification One Data, l'e-mail depuis la boîte du chef et la notification
    // sur le téléphone. Le dernier e-mail envoyé (7 jours) s'affiche sous le bouton.
    function cleNom(n) { return String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim(); }
    function chargerPrevenus() {
      M.prev = M.prev || {};
      return sb.from('emails').select('to_emails,subject,created_at,send_status').eq('direction', 'outbound')
        .ilike('subject', '%en souffrance à traiter').gte('created_at', new Date(Date.now() - 7 * 86400000).toISOString())
        .order('created_at', { ascending: false }).limit(300).then(function (r) {
          if (r.error) return;
          var m = {}, auj = new Date().toDateString();
          (r.data || []).forEach(function (e) {
            if (!/^\d+ leads? en souffrance à traiter$/.test(String(e.subject || '').trim())) return;
            var dest = e.to_emails; if (typeof dest === 'string') { try { dest = JSON.parse(dest); } catch (x) { dest = []; } }
            var k = cleNom(((dest || [])[0] || {}).name); if (!k) return;
            var p = m[k] = m[k] || { dernier: e.created_at, statut: e.send_status, auj: 0 };
            if (new Date(e.created_at).toDateString() === auj) p.auj++;
          });
          M.prev = m;
        }).catch(function () {});
    }
    function prevenuTxt(nom) {
      var p = (M.prev || {})[cleNom(nom)]; if (!p) return '';
      var d = new Date(p.dernier), hm = d2(d.getHours()) + ':' + d2(d.getMinutes());
      var q = d.toDateString() === new Date().toDateString() ? hm : d2(d.getDate()) + '/' + d2(d.getMonth() + 1);
      return (p.statut === 'failed' ? 'non parti ' : 'envoyé ') + q + (p.auj > 1 ? ' (' + p.auj + '×)' : '');
    }
    function prevenuTitre(nom) {
      var p = (M.prev || {})[cleNom(nom)]; if (!p) return '';
      var d = new Date(p.dernier);
      return 'Dernier e-mail « Prévenir » le ' + d.toLocaleDateString('fr-FR') + ' à ' + d2(d.getHours()) + ':' + d2(d.getMinutes()) + (p.auj > 1 ? ' (' + p.auj + ' envois aujourd\'hui)' : '') + '. ';
    }
    function prevenir(v) {
      var p = String(v).split('|'), uid = Number(p[0]), ids = (p[1] || '').split(',').map(Number).filter(Boolean);
      var nomV = ((equipeStats().filter(function (x) { return x.id === String(uid); })[0]) || {}).nom || 'Le vendeur';
      return rpc('poste_prevenir_vendeur', { p_id_user: uid, p_ids: ids }).then(function (r) {
        if (r && r.ok === false) { toast(r.motif || 'Impossible de prévenir ce vendeur.', true); return; }
        var mailOk = !!(r && r.email_id && r.envoi_serveur);
        var canaux = ['notification One Data'];
        if (mailOk) canaux.push('e-mail');
        if (r && r.push) canaux.push('téléphone');
        var n = (r && r.leads) || ids.length;
        toast(nomV + ' est prévenu (' + canaux.join(', ') + ') : ' + n + (n > 1 ? ' leads en souffrance.' : ' lead en souffrance.')
          + (r && r.email_motif === 'boite_chef_absente' ? ' Pas d\'e-mail : branchez votre boîte mail dans One Data.' : r && r.email_motif === 'email_vendeur_absent' ? ' Pas d\'e-mail : ce vendeur n\'a pas d\'adresse.' : ''),
          !!(r && r.email_erreur));
        return chargerPrevenus().then(function () { render(); });
      }).catch(function (e) { toast(messageErreur(e), true); });
    }
    function chargerPilotage() {
      return rpc('leads_v2_pilotage', { p_du: S.du, p_au: S.au, p_sites: sitesVus() }).then(function (p) {
        M.P = p || null;
        if (M.P) { S.du = M.P.du; S.au = M.P.au; }
      });
    }
    function chargerVue() {
      if (S.vue === 'direction') return chargerPilotage();
      if (S.vue === 'chef') return Promise.all([chargerEquipeLeads(), chargerFiles(), chargerPrevenus()]);
      return Promise.all([chargerFile(), chargerFiles()]);
    }
    function chargerFiles() {
      var auj = new Date(), dep = new Date(); dep.setDate(dep.getDate() - 7);
      var jour = function (d) { return d.getFullYear() + '-' + d2(d.getMonth() + 1) + '-' + d2(d.getDate()); };
      return Promise.all([
        rpc('poste_site_leads', { p_sites: sitesVus(), p_du: jour(dep), p_au: jour(auj) }).then(function (r) {
          // Ticket #60 : le Pool, c'est la zone « piscine » calculée en base, comme la pastille
          // de la barre du haut (lead_pool_compte). Filtrer sur le statut écartait les leads
          // libres au statut « attribue » sans vendeur (BACS des sites sans Vroom Team).
          M.pool = (r || []).filter(function (x) { return !x.id_user_attribue && x.zone === 'piscine'; });
        }).catch(function () { M.pool = []; }),
        // v52 : particuliers / pros du Pool (même source que l'ancien écran).
        rpc('lead_clienteles').then(function (r) { M.pros = r || {}; }).catch(function () { M.pros = M.pros || {}; }),
        rpc('campagne_libres', { p_viewer_id_user: M.moi, p_site_ids: sitesVus() }).then(function (r) { M.camp = r || []; return chargerCampInfos(); }).catch(function () { M.camp = []; M.campInf = {}; }),
        rpc('poste_congelateur', { p_sites: sitesVus(), p_depuis: null }).then(function (r) { M.cong = Array.isArray(r) ? r : ((r && r.leads) || []); }).catch(function () { M.cong = []; })
      ]);
    }
    // 08/12 : détail des clients de campagne (indice de priorité, PRISME, véhicules,
    // raisons, faits), comme dans l'ancien écran Lead management. RPC campagne_infos.
    function chargerCampInfos() {
      M.campInf = {};
      var ids = M.camp.map(function (o) { return Number(o.id_rapport); }).filter(Boolean);
      if (!ids.length) return Promise.resolve();
      var lots = []; for (var i = 0; i < ids.length; i += 400) lots.push(ids.slice(i, i + 400));
      return Promise.all(lots.map(function (lot) { return rpc('campagne_infos', { p_ids: lot }).catch(function () { return []; }); })).then(function (rs) {
        rs.forEach(function (r) { (r || []).forEach(function (x) { M.campInf[x.id_rapport] = x; }); });
        M.camp.sort(function (a, b) {
          var xa = M.campInf[a.id_rapport] || {}, xb = M.campInf[b.id_rapport] || {};
          return (Number(xb.priorite) || -1) - (Number(xa.priorite) || -1) || prismeTop((xa.infos || {})) - prismeTop((xb.infos || {})) || (b.anciennete_j || 0) - (a.anciennete_j || 0);
        });
      });
    }
    function prismeTop(inf) { var d = Number((inf || {}).prisme_decile); return d >= 1 && d <= 3 ? d * 10 : 0; }
    function prismeSvg(t) {
      return '<svg width="' + Math.round(t * 1.3) + '" height="' + t + '" viewBox="0 0 42 32" aria-hidden="true" style="flex:none"><path d="M1 16 L7.5 16" stroke="#7a9cc4" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="7.5" fill="none" stroke="#32AFA4" stroke-width="4.4"/><circle cx="16" cy="16" r="7.5" fill="none" stroke="#F8BA36" stroke-width="4.4" stroke-dasharray="11.78 35.34"/><path d="M25.5 13.2 L41 7" stroke="#2a5ea9" stroke-width="2" stroke-linecap="round"/><path d="M26 16 L41 16" stroke="#53bda7" stroke-width="2" stroke-linecap="round"/><path d="M25.5 18.8 L41 25" stroke="#fac055" stroke-width="2" stroke-linecap="round"/></svg>';
    }
    function ligneCamp(o) {
      var x = M.campInf[o.id_rapport] || null, inf = (x && x.infos) || {};
      var nbf = function (n) { return Number(n).toLocaleString('fr-FR'); };
      var dj = function (d) { if (!d) return ''; var p = String(d).slice(0, 10).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; };
      var sc = x && x.priorite != null ? Number(x.priorite) : null;
      var gauche = sc != null ? '<span class="cp-prio cp-prio--' + (sc >= 45 ? 'haut' : sc >= 25 ? 'moy' : 'bas') + '" title="Indice de priorité sur 100">' + sc + '<small>PRIO</small></span>' : tuile('web');
      var top = prismeTop(inf);
      var vehs = ((x && x.vehicules) || []).map(function (v) {
        var mod = [String(v.marque || '').toUpperCase() === 'LEXUS' ? 'Lexus' : (v.marque || ''), v.modele || ''].filter(Boolean).join(' ') || 'Véhicule';
        var an = v.achat && String(v.achat_groupe) === 'true' ? 'achetée ' + (v.achat_type || '') + ' dans le groupe le ' + dj(v.achat)
          : v.pmec ? (v.pmec_estimee ? 'mise en circulation ≈ ' : 'mise en circulation ') + String(v.pmec).slice(0, 4) : '';
        var bits = [v.immat, an.replace(/\s+/g, ' '), v.km ? nbf(v.km) + ' km' : ''].filter(Boolean);
        var pass = v.dernier_passage ? (v.nb_passages ? plural(Number(v.nb_passages), 'passage') + ' depuis 01/2025, dernier le ' : 'dernier passage atelier le ') + dj(v.dernier_passage) : 'pas de passage atelier connu';
        return '<span class="cp-veh"><b>' + esc(mod) + '</b>' + (bits.length ? ' · ' + esc(bits.join(' · ')) : '') + ' · ' + esc(pass) + '</span>';
      }).join('');
      var rais = ((x && x.raisons) || []).map(function (r) {
        var c = /^Commande|achat récent/.test(r) ? ' cp-r--vigil' : /^Simulation|^Affaire ouverte|renouvellement/.test(r) ? ' cp-r--fort' : '';
        return '<span class="cp-r' + c + '">' + esc(r) + '</span>';
      }).join('');
      var coord = [inf.a_mobile ? 'mobile' : '', inf.a_fixe ? 'fixe' : '', inf.a_email ? 'e-mail' : ''].filter(Boolean);
      var dejaSimu = ((x && x.raisons) || []).some(function (r) { return /^Simulation/.test(r); });
      var faits = x ? [inf.simulation_bacs && !dejaSimu ? 'Simulation BACS le ' + dj(inf.simulation_bacs) : '', inf.ca_atelier_6m ? nbf(Math.round(Number(inf.ca_atelier_6m))) + ' € HT d\'atelier sur 6 mois' : '',
        coord.length ? 'Joignable par ' + coord.join(', ') : 'Aucune coordonnée'].filter(Boolean).join(' · ') : '';
      var lieu = [o.campagne, siteNom(o.nom_site), [inf.code_postal, propre(o.ville || inf.ville || '')].filter(Boolean).join(' '), o.anciennete_j != null ? 'en file depuis ' + plural(o.anciennete_j, 'jour') : ''].filter(Boolean).join(' · ');
      return '<div class="ligne-file cp-l">' + gauche + '<span class="cp-c"><span class="od-ligne__nom cp-nom">' + esc(propre(o.client_nom)) + (inf.segment === 'pro' ? ' <span class="cp-pro">PRO</span>' : '')
        + (top ? ' <span class="cp-pr" title="Signalé par PRISME by One Data">' + prismeSvg(12) + 'PRISME · top ' + top + ' %</span>' : '') + '</span>'
        + '<span class="od-ligne__sous cp-sous">' + esc(lieu) + '</span>' + vehs
        + (top ? '<span class="cp-prl">' + prismeSvg(16) + '<span><b>PRISME by One Data</b> : parmi les ' + top + ' % de clients du groupe les plus susceptibles d\'acheter un véhicule dans les 6 mois'
          + (inf.prisme_profil ? ' · profil « ' + esc(inf.prisme_profil) + ' »' : '') + (inf.prisme_moment ? ' · ' + esc(inf.prisme_moment) : '') + '.</span></span>' : '')
        + (rais ? '<span class="cp-rs">' + rais + '</span>' : '') + (faits ? '<span class="cp-f">' + esc(faits) + '</span>' : '') + '</span>'
        + '<span class="lf-act">' + (M.chef ? '<button type="button" class="od-btn od-btn--second" data-a="attribuer-camp" data-v="' + esc(o.id_rapport) + '">Attribuer…</button>' : '')
        + '<button type="button" class="od-btn od-btn--second" data-a="prendre" data-v="' + esc('camp:' + o.id_rapport) + '">Je prends</button></span></div>';
    }
    function chargerEquipe() {
      // Collègues des sites de l'utilisateur, par la même lecture que « Passer la main ».
      return rpc('passer_main_contexte', { p_id_client: null, p_id_lead: null, p_id_rapport: null }).then(function (c) {
        c = c || {};
        var sites = M.sites.map(Number);
        M.equipe = (c.collegues || []).filter(function (p) { return (p.sites || []).some(function (s) { return sites.indexOf(Number(s.id)) !== -1; }); })
          .map(function (p) { return { id: p.id_user, nom: propre(p.nom), role: p.role }; })
          .sort(function (a, b) { return a.nom.localeCompare(b.nom); });
      }).catch(function () { M.equipe = []; }).then(function () {
        // Chef des ventes = peut attribuer sur l'un de ses sites (même règle que la base).
        return Promise.all(M.sites.map(function (s) { return rpc('lead_peut_attribuer', { p_id_site: s }).catch(function () { return false; }); }))
          .then(function (r) {
            M.chef = r.some(function (x) { return x === true; });
            // Direction : direction de groupe, directeur commercial ou de sites, marketing, administration.
            M.direction = M.chef && ([1, 2, 5, 8].indexOf(M.role) !== -1 || r.filter(function (x) { return x === true; }).length > 2);
            if (!S.vue) S.vue = M.direction ? 'direction' : M.chef ? 'chef' : 'vendeur';
          });
      });
    }
    function tout() {
      S.charge = true; render();
      return chargerVue()
        .then(function () { S.charge = false; S.erreur = null; render(); })
        .catch(function (e) { S.charge = false; S.erreur = messageErreur(e); render(); });
    }
    function rafraichir() {
      return chargerVue().then(function () { render(); }).catch(function (e) { toast(messageErreur(e), true); });
    }
    function chargerSites() {
      return sb.from('SITE').select('ID_SITE,SITE,AFFAIRE,type_site,RESEAU').in('ID_SITE', M.sites).then(function (r) {
        M.infos = ((r && r.data) || []).map(function (x) { return { id: Number(x.ID_SITE), nom: siteNom(x.SITE), affaire: x.AFFAIRE || '', type: x.type_site || '', reseau: String(x.RESEAU || '').toUpperCase() }; })
          .sort(function (a, b) { return a.affaire.localeCompare(b.affaire) || a.nom.localeCompare(b.nom); });
      }).catch(function () { M.infos = []; });
    }
    function brancherBus() {
      var bus = cible('oropraSite');
      if (bus && typeof bus.onChange === 'function') {
        M.bus = bus;
        var lire = function () {
          var ids = [];
          try { ids = (bus.getSitesDuPerimetre() || []).map(Number); } catch (e) {}
          var p = null; try { p = bus.getPerimetre(); } catch (e) {}
          S.sel = !p || p.level === 'all' ? null : ids.filter(function (x) { return M.sites.indexOf(x) !== -1; });
          S.perim = p && p.label ? p.label : null;
        };
        lire();
        bus.onChange(function () { var avant = JSON.stringify(S.sel); lire(); if (JSON.stringify(S.sel) !== avant && root.isConnected) { S.vend = null; S.fiche = null; S.siteOuvert = null; tout(); } });
        return;
      }
      // Aperçu : pas de barre du haut, tout le périmètre au départ ; le sélecteur du module la remplace.
    }
    function choixPerimetre() {
      if (M.bus || M.sites.length < 2 || !M.infos.length) return '';
      var cle = S.sel ? S.sel.join(',') : '';
      var aff = {}; M.infos.forEach(function (x) { if (x.type === 'vente' || !x.type) (aff[x.affaire] = aff[x.affaire] || []).push(x); });
      var o = '<option value=""' + (cle === '' ? ' selected' : '') + '>Tout mon périmètre</option>';
      Object.keys(aff).forEach(function (k) {
        var ids = aff[k].map(function (x) { return x.id; }).join(',');
        o += '<optgroup label="' + esc(k || 'Autres') + '">' + (aff[k].length > 1 ? '<option value="' + ids + '"' + (cle === ids ? ' selected' : '') + '>Toute l\'affaire ' + esc(k) + '</option>' : '')
          + aff[k].map(function (x) { return '<option value="' + x.id + '"' + (cle === String(x.id) ? ' selected' : '') + '>' + esc(x.nom) + '</option>'; }).join('') + '</optgroup>';
      });
      return '<label class="choix-vendeur choix-perim">Périmètre <select id="perim" class="od-input">' + o + '</select></label>';
    }
    function demarrer() {
      var u = ctx.user || (window.OD && OD.getUser && OD.getUser()) || {};
      if (Array.isArray(u)) u = u[0] || {};
      M.nom = propre(u.nomComplet || [u.prenom, u.nom].filter(Boolean).join(' '));
      M.role = Number(u.ID_Role) || null;
      Promise.all([rpc('lead_moi'), rpc('lead_mes_sites')]).then(function (r) {
        M.moi = Number(r[0]); M.sites = (r[1] || []).map(Number);
        return Promise.all([chargerEquipe(), chargerSites()]);
      }).then(brancherBus).then(tout).catch(function (e) { S.charge = false; S.erreur = messageErreur(e); render(); });
    }

    // ── Règles de lecture ────────────────────────────────────────────────────
    function L() {
      if (S.vue !== 'chef') { var v = sitesVus().map(String); return M.L.filter(function (l) { return v.indexOf(String(l.idSite)) !== -1; }); }
      return S.vend ? M.E.filter(function (l) { return l.idUser === S.vend; }) : M.E;
    }
    function ouvert(l) { return l.st !== 'gagne' && l.st !== 'perdu'; }
    function nouveau(l) { return ouvert(l) && !l.contacte && !l.ct.length; }
    // « À solder » : contacté sans suite depuis plus de 14 jours. Rangé à part, hors retards et hors « Tous ».
    function aSolder(l) { return ouvert(l) && l.aSolder; }
    function raisonSolder(l) {
      if (l.st === 'a-rappeler') return 'rappel promis le ' + jm(l.ech) + ' non fait';
      if (l.st === 'rdv') return 'rendez-vous du ' + jm(l.ech) + ' sans compte rendu';
      return 'contacté, aucune suite décidée';
    }
    function actif(l) { return ouvert(l) && !l.aSolder; }
    function relance(l) { return l.st === 'a-traiter' && !l.aSolder && (l.contacte || l.ct.length > 0); }
    function retard(l) { return actif(l) && l.ech && l.ech < maintenant(); }
    function preContact(l) { return ['recu', 'resolu', 'attribue'].indexOf(l.statutLead) !== -1 && !l.contacte; }
    function trier(a, b) {
      var ra = retard(a), rb = retard(b);
      if (ra !== rb) return ra ? -1 : 1;
      if (a.ech && b.ech) return a.ech - b.ech;
      if (a.ech || b.ech) return a.ech ? -1 : 1;
      return (b.cree || 0) - (a.cree || 0);
    }
    var FILTRES = [
      ['tous', 'Tous', actif],
      ['a-traiter', 'À appeler', function (l) { return l.st === 'a-traiter' && !l.aSolder; }],
      ['nouveaux', 'Nouveaux', nouveau],
      ['relancer', 'À relancer', relance],
      ['a-rappeler', 'À rappeler', function (l) { return aRappeler(l); }],
      ['rdv', 'Rendez-vous', function (l) { return l.st === 'rdv' && !l.aSolder; }],
      ['retard', 'En retard', retard],
      ['a-solder', 'À solder', aSolder],
      ['gagne', 'Gagné', function (l) { return l.st === 'gagne'; }],
      ['perdu', 'Perdu', function (l) { return l.st === 'perdu'; }]
    ];
    // 07/12 (retour des vendeurs) : un seul « À rappeler » = client déjà contacté à
    // rappeler, qu'un rappel soit daté ou non ; moins de puces.
    function aRappeler(l) { return !l.aSolder && (l.st === 'a-rappeler' || relance(l)); }
    var PUCES = ['tous', 'nouveaux', 'a-rappeler', 'rdv', 'retard', 'a-solder'];
    // 07/12 : filtres à choix multiples. « Tous » = les leads en cours (nouveaux, à rappeler,
    // rendez-vous, retards) ; « Aucun » vide la sélection ; les puces se cumulent.
    var SOUS_TOUS = ['nouveaux', 'a-rappeler', 'rdv', 'retard'];
    function aF(k) { return S.filtres.indexOf(k) !== -1; }
    function selF(k) { return aF(k) || (aF('tous') && SOUS_TOUS.indexOf(k) !== -1); }
    function unF(k) { S.filtres = [k || 'tous']; }
    function basculeF(k) {
      var f = S.filtres.slice();
      if (k === 'aucun') f = [];
      else if (k === 'tous') f = aF('tous') ? f.filter(function (x) { return x !== 'tous'; }) : f.filter(function (x) { return SOUS_TOUS.indexOf(x) === -1; }).concat(['tous']);
      else if (aF('tous') && SOUS_TOUS.indexOf(k) !== -1) f = f.filter(function (x) { return x !== 'tous'; }).concat(SOUS_TOUS.filter(function (x) { return x !== k; }));
      else if (f.indexOf(k) !== -1) f = f.filter(function (x) { return x !== k; });
      else { f.push(k); if (SOUS_TOUS.every(function (x) { return f.indexOf(x) !== -1; })) f = f.filter(function (x) { return SOUS_TOUS.indexOf(x) === -1; }).concat(['tous']); }
      S.filtres = f;
    }
    function passeF(l) { return S.filtres.some(function (k) { return filtre(k)[2](l); }); }
    function filtre(k) { return FILTRES.filter(function (f) { return f[0] === k; })[0] || FILTRES[0]; }
    function trouve(id) { id = String(id); return L().filter(function (l) { return l.id === id || (l.autres || []).some(function (x) { return x.id === id; }); })[0]; }
    function vendeurDe(l) { return (l && l.vendeur) || M.nom; }
    // Le chef des ventes lit les leads de son équipe ; il n'agit que sur les siens.
    // 07/12 : le chef des ventes peut aussi agir sur les leads de son équipe
    // (relancer, fixer un rendez-vous, clôturer, passer la main) ; la direction reste en lecture.
    function apercu(l) { l = l || (S.fiche && trouve(S.fiche)); return S.vue === 'chef' && !!l && l.idUser !== String(M.moi) && !M.chef; }

    // ── Composants ───────────────────────────────────────────────────────────
    var LIB = { 'a-prendre': 'À prendre', 'a-traiter': 'À appeler', 'a-rappeler': 'À rappeler', rdv: 'Rendez-vous', gagne: 'Gagné', perdu: 'Perdu' };
    function statut(st, l) { if (l && st === 'a-traiter' && (l.contacte || l.ct.length)) st = 'a-rappeler'; return '<span class="od-statut od-statut--' + st + '">' + LIB[st] + '</span>'; }
    function statutLib(lib, st) { return '<span class="od-statut od-statut--' + st + '">' + esc(lib) + '</span>'; }
    function delai(l, ref) {
      ref = ref || maintenant();
      if (l.aSolder && ouvert(l)) return '<span class="od-delai od-delai--solder" title="' + esc(raisonSolder(l)) + ' : relancez ou clôturez">À solder</span>';
      if (!l.ech || !ouvert(l)) return '<span class="od-delai od-delai--aucun">—</span>';
      var min = (l.ech - ref) / 60000;
      // 07/12 : un rendez-vous s'affiche par sa date et son heure, le délai en petit dessous.
      if (l.st === 'rdv') {
        var jr = l.ech.toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '');
        return '<span class="od-rdvq"><b>' + esc(jr) + ' · ' + d2(l.ech.getHours()) + ':' + d2(l.ech.getMinutes()) + '</b>'
          + (min < 0 ? '<small class="od-rdvq--retard">compte rendu à faire · ' + duree(-min) + '</small>' : '<small>dans ' + duree(min) + '</small>') + '</span>';
      }
      if (min < 0) return '<span class="od-delai od-delai--retard">' + ico('horloge') + 'En retard · ' + duree(-min) + '</span>';
      return '<span class="od-delai od-delai--' + (min < 120 ? 'bientot' : 'ok') + '">' + ico('horloge') + duree(min) + '</span>';
    }
    // 08/12 : l'univers se lit au liseré gauche (vert VN, orange VO, bleu Société) ;
    // la provenance est écrite en toutes lettres sous le nom.
    function liser(l) { return l.pro ? 'lis-pro' : String(l.univers).toUpperCase() === 'VO' ? 'lis-vo' : 'lis-vn'; }
    function univLib(l) { return l.pro ? 'Société · ' + l.univers : l.univers; }
    function tuile(t) { return '<span class="od-canal" title="' + esc(t) + '">' + ico(canal(t)) + '</span>'; }
    function contacts(l) {
      if (!l.ct.length) return nouveau(l) ? '<span class="ct-nouveau">Nouveau</span>' : '<span class="ct" title="Contact noté dans BACS ou hors One Data : aucun appel ni message tracé"><small>' + (l.contacte ? 'contacté, sans trace' : 'aucun contact') + '</small></span>';
      var lib = { j: 'joint', n: 'pas joint', m: 'message' }, der = l.ct[l.ct.length - 1];
      return '<span class="ct" title="' + esc(l.ct.map(function (c) { return jm(c.q) + ' ' + lib[c.k]; }).join(' · ')) + '">' + l.ct.slice(-5).map(function (c) { return '<i class="ct-d ct-' + c.k + '"></i>'; }).join('')
        + '<small>' + l.ct.length + ' · ' + court(der.q) + '</small></span>';
    }
    function sous(l) {
      var bits = [l.origine + (l.autres ? ' + ' + l.autres.map(function (a) { return a.origine; }).join(' + ') : '')];
      if (l.vehicule) bits.push(l.vehicule);
      if (l.aSolder) bits.push(raisonSolder(l) + ' : à solder');
      else if (l.st === 'a-traiter' && relance(l)) bits.push(l.ct.length ? 'dernier contact ' + court(l.ct[l.ct.length - 1].q) + ', à rappeler' : 'contacté, à rappeler');
      else if (l.st === 'rdv' && l.rdvPasse) bits.push('rendez-vous passé, compte rendu à faire');
      else bits.push('reçu ' + court(l.cree));
      return bits.join(' · ');
    }
    // 11/12 (retour Lexus) : colonne « Dernier commentaire » entre Délai et Statut ;
    // « + » l'étend quand il est trop long pour la ligne.
    var COM_MAX = 55;
    function comCell(l) {
      var c = l.com;
      if (!c) return '<span class="od-com od-com--vide">—</span>';
      var long = c.t.length > COM_MAX || /\n/.test(c.t), ouv = !!(S.com && S.com[l.id]);
      var info = [c.par, c.le ? court(c.le) : ''].filter(Boolean).join(' · ');
      return '<span class="od-com' + (ouv ? ' od-com--ouvert' : '') + '" title="' + esc(ouv ? info : (info ? info + ' : ' : '') + c.t) + '"><span class="od-com__t">' + esc(ouv ? c.t : c.t.replace(/\s+/g, ' ')) + '</span>'
        + (long ? '<button type="button" class="od-com__plus" data-a="com" data-v="' + l.id + '" aria-expanded="' + ouv + '" aria-label="' + (ouv ? 'Réduire le commentaire' : 'Lire tout le commentaire') + '">' + (ouv ? '−' : '+') + '</button>' : '')
        + (ouv && info ? '<small class="od-com__qui">' + esc(info) + '</small>' : '') + '</span>';
    }
    function ligne(l) {
      return '<div class="od-ligne ' + liser(l) + (ouvert(l) ? '' : ' od-ligne--close') + '" data-a="fiche" data-v="' + l.id + '" role="button" tabindex="0" title="' + esc(univLib(l) + ' · ' + l.origine) + '">'
        + '<span><span class="od-ligne__nom">' + esc(l.client) + (l.autres ? ' <span class="od-multi" title="' + esc((l.autres.length + 1) + ' demandes de ce client : ' + [l].concat(l.autres).map(function (a) { return a.origine + ' (' + court(a.cree) + ')'; }).join(', ')) + '">' + (l.autres.length + 1) + ' demandes</span>' : '') + '</span><span class="od-ligne__sous">' + esc(sous(l)) + '</span></span>'
        + (S.vue === 'chef' ? '<span class="od-ligne__cell">' + esc(vendeurDe(l)) + '</span>' : '') + '<span>' + contacts(l) + '</span>'
        + '<span>' + delai(l) + '</span><span>' + comCell(l) + '</span><span>' + statut(l.st, l) + '</span><span class="od-btn od-btn--discret od-btn--icone" aria-hidden="true">' + ico('chevron') + '</span></div>';
    }
    function carte(l) {
      var appel = ouvert(l) && l.tel && !apercu(l);
      return '<div class="od-carte-lead ' + liser(l) + '" data-a="fiche" data-v="' + l.id + '" role="button" tabindex="0">'
        + '<span><span class="od-carte-lead__nom" style="display:block">' + esc(l.client) + '</span><span class="od-carte-lead__quand">' + esc(court(l.cree) + ' · ' + l.origine) + '</span></span>'
        + '<span class="od-carte-lead__actions">' + (appel ? '<button type="button" class="od-btn od-btn--appel-contour od-btn--icone" data-a="appeler" data-v="' + l.id + '" aria-label="Appeler par 3CX">' + ico('tel') + '</button>' : '')
        + '<span class="od-btn od-btn--discret od-btn--icone" aria-hidden="true">' + ico('chevron') + '</span></span>'
        + '<span class="od-carte-lead__pied">' + statut(l.st, l) + delai(l) + contacts(l) + '</span>' + (l.com ? '<span class="od-carte-lead__com">' + comCell(l) + '</span>' : '') + '</div>';
    }
    // 07/12 : tri par colonne (clic sur l'en-tête ; second clic = ordre inverse).
    // Sans choix, l'ordre reste celui du délai (retards d'abord, puis échéance la plus proche).
    var ST_ORD = { 'a-traiter': 1, 'a-rappeler': 2, rdv: 3, gagne: 4, perdu: 5 };
    function stEff(l) { return l.st === 'a-traiter' && (l.contacte || l.ct.length) ? 'a-rappeler' : l.st; }
    function derCt(l) { return l.ct.length ? (dt(l.ct[l.ct.length - 1].q) || 0) : 0; }
    function cmpDelai(a, b) {
      var sa = !!(a.aSolder && ouvert(a)), sb = !!(b.aSolder && ouvert(b));
      if (sa !== sb) return sa ? 1 : -1;
      return trier(a, b);
    }
    var TRIS = {
      client: function (a, b) { return String(a.client || '').localeCompare(String(b.client || ''), 'fr', { sensitivity: 'base' }); },
      vendeur: function (a, b) { return String(vendeurDe(a)).localeCompare(String(vendeurDe(b)), 'fr', { sensitivity: 'base' }) || cmpDelai(a, b); },
      contacts: function (a, b) { return (a.ct.length - b.ct.length) || (derCt(a) - derCt(b)) || (Number(!!a.contacte) - Number(!!b.contacte)); },
      delai: cmpDelai,
      statut: function (a, b) { return ((ST_ORD[stEff(a)] || 9) - (ST_ORD[stEff(b)] || 9)) || cmpDelai(a, b); }
    };
    function trie(arr) {
      var t = S.tri; if (!t || !TRIS[t.k]) return arr;
      var f = TRIS[t.k], sens = t.desc ? -1 : 1;
      return arr.slice().sort(function (a, b) { return sens * f(a, b) || TRIS.client(a, b); });
    }
    function th(k, lib) {
      var t = S.tri || { k: 'delai', desc: false }, act = t.k === k;
      return '<span><button type="button" class="od-tri' + (act ? ' od-tri--actif' : '') + '" data-a="tri" data-v="' + k + '" aria-sort="' + (act ? (t.desc ? 'descending' : 'ascending') : 'none') + '" title="Trier par ' + esc(lib.toLowerCase()) + '">' + esc(lib)
        + '<i aria-hidden="true"><b' + (act && !t.desc ? ' class="on"' : '') + '>▲</b><b' + (act && t.desc ? ' class="on"' : '') + '>▼</b></i></button></span>';
    }
    function liste(arr, vide) {
      if (!arr.length) return '<div class="od-liste"><div class="liste-vide">' + esc(vide) + '</div></div><div class="liste-mobile"><div class="liste-vide" style="border:0">' + esc(vide) + '</div></div>';
      arr = trie(arr);
      return '<div class="od-liste' + (S.vue === 'chef' ? '' : ' od-liste--seul') + '"><div class="od-liste-tete">' + th('client', 'Client') + (S.vue === 'chef' ? th('vendeur', 'Vendeur') : '') + th('contacts', 'Contacts') + th('delai', 'Délai') + '<span>Dernier commentaire</span>' + th('statut', 'Statut') + '<span></span></div>' + arr.map(ligne).join('') + '</div>'
        + '<div class="liste-mobile">' + arr.map(carte).join('') + '</div>';
    }
    function puces() {
      if (aF('a-solder') && !L().filter(aSolder).length) { S.filtres = S.filtres.filter(function (x) { return x !== 'a-solder'; }); if (!S.filtres.length) unF('tous'); }
      return '<div class="od-puces" role="group" aria-label="Filtrer (plusieurs choix possibles)">' + FILTRES.map(function (f) {
        var n = L().filter(f[2]).length;
        if (PUCES.indexOf(f[0]) === -1 && !aF(f[0])) return '';
        if ((f[0] === 'retard' || f[0] === 'a-solder') && !n && !aF(f[0])) return '';
        return '<button type="button" class="od-puce od-puce--' + f[0] + '" data-a="filtre" data-v="' + f[0] + '" aria-pressed="' + selF(f[0]) + '">' + f[1] + ' <span class="od-puce__n">' + n + '</span></button>';
      }).join('') + '<button type="button" class="od-puce od-puce--aucun" data-a="filtre" data-v="aucun" aria-pressed="' + !S.filtres.length + '">Aucun</button></div>';
    }
    function onglets() {
      var T = [['leads', S.vue === 'chef' ? (S.vend ? 'Ses leads' : 'Leads de l\'équipe') : 'Mes leads', L().filter(actif).length], ['rdv', 'Rendez-vous', L().filter(function (l) { return l.st === 'rdv'; }).length], ['rechercher', 'Rechercher', ''], ['historique', 'Historique', '']];
      return '<div class="od-onglets" role="tablist">' + T.map(function (t) {
        return '<button type="button" role="tab" data-a="tab" data-v="' + t[0] + '" aria-selected="' + (S.tab === t[0]) + '">' + t[1] + (t[2] !== '' ? ' <span class="od-onglets__n">' + t[2] + '</span>' : '') + '</button>';
      }).join('') + '</div>';
    }
    var FILES = {
      pool: { nom: 'Pool', n: function () { return M.pool.length; }, sous: 'Leads sans vendeur' },
      camp: { nom: 'Campagnes', n: function () { return M.camp.length; }, sous: 'Clients à relancer' },
      cong: { nom: 'Congélateur', n: function () { return M.cong.length; }, sous: 'Abandons Vroom' }
    };
    // v53 : le Congélateur n'existe que là où la Vroom Team préqualifie (sites Toyota).
    // Sites inconnus (liste pas encore lue) : on le montre, comme avant.
    function congActif() {
      var v = sitesVus(), I = M.infos.filter(function (x) { return v.indexOf(x.id) !== -1; });
      return !I.length || I.some(function (x) { return x.reseau !== 'LEXUS'; });
    }
    function filesVues() { return congActif() ? ['pool', 'camp', 'cong'] : ['pool', 'camp']; }
    function nomSites() {
      if (S.perim) return S.perim;
      var v = sitesVus(), noms = M.infos.filter(function (x) { return v.indexOf(x.id) !== -1; }).map(function (x) { return x.nom; });
      if (!S.sel && M.sites.length > 3) return 'tout mon périmètre';
      return noms.length > 3 ? plural(noms.length, 'site') : (noms.join(', ') || 'vos sites');
    }
    function files() {
      return '<aside class="od-files" aria-label="À prendre"><div class="od-files__tete">' + (M.chef ? 'À attribuer' : 'À prendre') + ' · ' + esc(nomSites()) + '<span class="od-direct">en direct</span></div>'
        + filesVues().map(function (k) { var f = FILES[k], n = f.n();
          return '<button type="button" class="od-file od-file--' + (n ? k : 'vide') + (k === 'pool' && n ? ' od-file--chaud' : '') + '" data-a="file" data-v="' + k + '" aria-expanded="' + (S.ouvert === k) + '"><span class="od-file__ico">' + ico(k === 'pool' ? 'pool' : k === 'camp' ? 'campagne' : 'flocon') + '</span><span class="od-file__nom">' + f.nom + '</span><span class="od-file__n">' + fmt(n) + '</span><span class="od-file__sous">' + esc(n ? f.sous : 'Rien à prendre') + '</span></button>'; }).join('')
        + '</aside>';
    }

    // ── Panneau de file ──────────────────────────────────────────────────────
    // v52 : univers du lead du Pool en toutes lettres, et Pro pour un client professionnel.
    function univPoolCle(o) { var u = String(o.univers || '').toUpperCase().replace(/[^A-Z]/g, ''); return u === 'VO' ? 'VO' : u === 'VNVO' ? 'VN/VO' : 'VN'; }
    function poolPro(o) { return (M.pros || {})[String(o.id_lead)] === 'pro'; }
    function poolPasse(o, k) { return k === 'tous' || (k === 'pro' ? poolPro(o) : univPoolCle(o).indexOf(k) !== -1); }
    function univPool(o) {
      var u = univPoolCle(o);
      return '<span class="od-univ od-univ--' + (u === 'VO' ? 'vo' : 'vn') + '" title="Lead ' + u + '">' + u + '</span>'
        + (poolPro(o) ? '<span class="od-univ od-univ--pro" title="Client professionnel (société, SIRET ou demande Entreprise dans BACS)">Pro</span>' : '');
    }
    function panneau() {
      if (!S.ouvert) return '';
      if (S.ouvert === 'cong' && !congActif()) { S.ouvert = null; return ''; }
      var k = S.ouvert, vide = FILES[k].n() === 0, corps = '', info = '';
      var bt = function (lib, a, v) { return '<button type="button" class="od-btn od-btn--second" data-a="' + a + '" data-v="' + esc(v) + '">' + lib + '</button>'; };
      if (vide) corps = '<div class="liste-vide" style="border:0">Rien à prendre dans cette file.</div>';
      else if (k === 'pool') {
        info = 'Leads arrivés sans vendeur. Le premier qui clique « Je le prends » l\'a à son nom.';
        var PF = S.pf || (S.pf = 'tous');
        var nP = function (k) { return M.pool.filter(function (o) { return poolPasse(o, k); }).length; };
        var segP = function (k, lib) { return '<button type="button" class="od-puce" data-a="pf" data-v="' + k + '" aria-pressed="' + (PF === k) + '">' + lib + ' <span class="od-puce__n">' + fmt(nP(k)) + '</span></button>'; };
        var vusP = M.pool.filter(function (o) { return poolPasse(o, PF); });
        corps = '<div class="cp-flt od-puces" style="margin-bottom:8px">' + segP('tous', 'Tous') + segP('VN', 'VN') + segP('VO', 'VO') + segP('pro', 'Pro') + '</div>'
          + (vusP.length ? '' : '<p class="liste-vide">Aucun lead pour ce filtre.</p>') + vusP.map(function (o) {
          var arr = dt(o.arrive_le || o.recu_le), l = { st: 'a-prendre', ech: arr ? new Date(arr.getTime() + (o.sla_min || 15) * 60000) : null };
          return '<div class="ligne-file">' + tuile((o.source || '') + ' ' + (o.source_libelle || '')) + '<span><span class="od-ligne__nom">' + esc(propre(o.nom) || 'Client sans nom') + ' ' + univPool(o) + '</span><span class="od-ligne__sous">' + esc([o.source_libelle, modeleAff(o.vehicule), siteNom(o.site), arr ? 'arrivé ' + quand(arr) : ''].filter(Boolean).join(' · ')) + '</span></span>'
            + '<span class="lf-act">' + (M.chef ? bt('Attribuer…', 'attribuer', o.id_lead) : '') + bt('Je le prends', 'prendre', 'pool:' + o.id_lead) + '</span>'
            + '<span class="ligne-file__pied">' + statut('a-prendre') + delai({ st: 'a-prendre', ech: l.ech }) + '</span></div>'; }).join('');
      } else if (k === 'cong') {
        info = 'Leads abandonnés par la Vroom Team dans BACS. Les reprendre les rouvre à votre nom.';
        corps = M.cong.slice(0, 80).map(function (o) {
          return '<div class="ligne-file">' + tuile(o.source_bacs || '') + '<span><span class="od-ligne__nom">' + esc(propre(o.nom) || 'Client sans nom') + '</span><span class="od-ligne__sous">' + esc([o.source_bacs, modeleAff(o.modele), o.motif, o.recu_le ? 'reçu le ' + jm(dt(o.recu_le)) : ''].filter(Boolean).join(' · ')) + '</span></span>'
            + (o.verrou_nom ? '<span class="od-delai od-delai--aucun">pris par ' + esc(propre(o.verrou_nom)) + '</span>' : bt('Reprendre', 'prendre', 'cong:' + o.sf))
            + '<span class="ligne-file__pied">' + statut('a-prendre') + '</span></div>'; }).join('');
      } else {
        var noms = {}; M.camp.forEach(function (o) { noms[o.campagne] = (noms[o.campagne] || 0) + 1; });
        info = Object.keys(noms).map(function (c) { return '« ' + c + ' » : ' + plural(noms[c], 'client'); }).join(' · ') + '. Classés par indice de priorité. Un client pris arrive dans « Mes leads » : premier appel dans l\'heure, sinon il retourne dans la campagne.' + (M.chef ? ' « Attribuer… » le confie à un vendeur, prévenu aussitôt.' : '');
        var CF = S.cf || (S.cf = { seg: 'tous', prisme: false, q: '', mod: '', tri: 'prio' });
        var infO = function (o) { return M.campInf[o.id_rapport] || {}; };
        var modO = function (o) { var v = (infO(o).vehicules || [])[0]; return v && v.modele ? (String(v.marque || '').toUpperCase() === 'LEXUS' ? 'Lexus' : (v.marque || '')) + ' ' + v.modele : ''; };
        var pro = function (o) { return (infO(o).infos || {}).segment === 'pro'; };
        var nPr = M.camp.filter(function (o) { return prismeTop(infO(o).infos); }).length, nPro = M.camp.filter(pro).length;
        var mods = {}; M.camp.forEach(function (o) { var m = modO(o); if (m) mods[m] = (mods[m] || 0) + 1; });
        var qn = sansAccent(CF.q.trim()).toLowerCase();
        var vus = M.camp.filter(function (o) {
          if (CF.seg === 'part' && pro(o)) return false;
          if (CF.seg === 'pro' && !pro(o)) return false;
          if (CF.prisme && !prismeTop(infO(o).infos)) return false;
          if (CF.mod && modO(o) !== CF.mod) return false;
          if (qn) { var x = infO(o), hay = [o.client_nom, o.ville, (x.infos || {}).code_postal].concat((x.vehicules || []).map(function (v) { return [v.immat, v.marque, v.modele].join(' '); })).join(' '); if (sansAccent(hay).toLowerCase().indexOf(qn) === -1) return false; }
          return true;
        });
        if (CF.tri === 'anc') vus = vus.slice().sort(function (a, b) { return (b.anciennete_j || 0) - (a.anciennete_j || 0); });
        else if (CF.tri === 'prisme') vus = vus.slice().sort(function (a, b) { return (Number((infO(a).infos || {}).prisme_decile) || 99) - (Number((infO(b).infos || {}).prisme_decile) || 99) || (Number(infO(b).priorite) || 0) - (Number(infO(a).priorite) || 0); });
        var seg = function (k, lib, n) { return '<button type="button" class="od-puce" data-a="cf-seg" data-v="' + k + '" aria-pressed="' + (CF.seg === k) + '">' + lib + ' <span class="od-puce__n">' + fmt(n) + '</span></button>'; };
        corps = '<div class="cp-outils"><div class="cp-flt od-puces">' + seg('tous', 'Tous', M.camp.length) + seg('part', 'Particuliers', M.camp.length - nPro) + seg('pro', 'Sociétés', nPro)
          + (nPr ? '<button type="button" class="od-puce cp-puce-pr" data-a="cf-prisme" aria-pressed="' + CF.prisme + '">' + prismeSvg(12) + ' PRISME <span class="od-puce__n">' + fmt(nPr) + '</span></button>' : '') + '</div>'
          + '<div class="cp-champs"><input id="cfq" class="od-input" type="search" placeholder="Nom, immatriculation, ville, modèle…" value="' + esc(CF.q) + '" aria-label="Rechercher un client de campagne">'
          + '<select id="cfmod" class="od-input" aria-label="Modèle"><option value="">Tous modèles</option>' + Object.keys(mods).sort().map(function (m) { return '<option value="' + esc(m) + '"' + (CF.mod === m ? ' selected' : '') + '>' + esc(m) + ' (' + mods[m] + ')</option>'; }).join('') + '</select>'
          + '<select id="cftri" class="od-input" aria-label="Trier"><option value="prio"' + (CF.tri === 'prio' ? ' selected' : '') + '>Priorité</option><option value="prisme"' + (CF.tri === 'prisme' ? ' selected' : '') + '>PRISME</option><option value="anc"' + (CF.tri === 'anc' ? ' selected' : '') + '>Plus anciens en file</option></select></div></div>'
          + (vus.length ? vus.slice(0, 80).map(ligneCamp).join('') : '<p class="liste-vide">Aucun client pour ces filtres.</p>');
        if (vus.length > 80) corps += '<p class="pan-info">Les 80 plus prioritaires sur ' + fmt(vus.length) + '.</p>';
      }
      return '<div class="voile" data-a="fermer-file"></div><section class="od-panneau" role="dialog" aria-label="' + FILES[k].nom + '">'
        + '<div class="pan-h"><div><h2>' + FILES[k].nom + ' · ' + fmt(FILES[k].n()) + '</h2><p>' + esc(FILES[k].sous) + '</p></div><button type="button" class="od-btn od-btn--second od-btn--icone" data-a="fermer-file" aria-label="Fermer">×</button></div>'
        + '<div class="pan-ong od-puces">' + filesVues().map(function (x) { return '<button type="button" class="od-puce" data-a="file" data-v="' + x + '" aria-pressed="' + (x === k) + '">' + FILES[x].nom + ' <span class="od-puce__n">' + fmt(FILES[x].n()) + '</span></button>'; }).join('') + '</div>'
        + '<div class="pan-b">' + (info && !vide ? '<p class="pan-info">' + esc(info) + '</p>' : '') + corps + '</div></section>';
    }

    // ── Vues ─────────────────────────────────────────────────────────────────
    function entete(titre, sousTitre) {
      return '<div class="tete"><div><h1>' + esc(titre) + '</h1><p>' + esc(sousTitre) + '</p></div>' + onglets() + '</div>';
    }
    function vueLeads() {
      var arr = L().filter(passeF).sort(trier);
      var r = L().filter(retard).length, t = L().filter(nouveau).length, rl = L().filter(relance).length, rv = L().filter(function (l) { return l.st === 'rdv'; }).length;
      var chef = S.vue === 'chef', vsel = chef && S.vend ? (M.E.filter(function (x) { return x.idUser === S.vend; })[0] || {}).vendeur : null;
      return entete(chef ? (vsel ? 'Leads de ' + vsel : 'Leads de l\'équipe') : 'Mes leads', (chef ? plural(equipeStats().length, 'vendeur') : M.nom) + ' · ' + nomSites() + ' · 60 derniers jours')
        + (chef ? tableEquipe() : '')
        + '<p class="resume"><b>' + plural(t, 'nouveau', 'nouveaux') + '</b> à appeler · <b>' + L().filter(aRappeler).length + '</b> à rappeler · <b>' + plural(rv, 'rendez-vous', 'rendez-vous') + '</b>' + (r ? ' · <b class="resume-retard">dont ' + r + ' en retard</b>' : '') + '</p>'
        + '<div class="barre-liste">' + puces() + '</div>'
        + liste(arr, S.filtres.length ? 'Aucun lead dans ce filtre.' : 'Aucun filtre choisi : cliquez sur une ou plusieurs pastilles.');
    }
    // ── Écran du chef des ventes : l'équipe ──────────────────────────────────
    function equipeStats() {
      var par = {};
      M.E.forEach(function (l) {
        var k = l.idUser || '?', v = par[k] || (par[k] = { id: k, nom: l.vendeur || 'Sans vendeur', souf: [], ouverts: 0, nouveaux: 0, relances: 0, rappels: 0, rdv: 0, retard: 0, solder: 0, gagnes: 0, perdus: 0 });
        if (actif(l)) v.ouverts++;
        if (aSolder(l)) v.solder++;
        // 15/12 (retour Arcueil) : « Prévenir » n'envoie plus que les leads en retard (décision d'Antoine).
        if (l.idUser && retard(l)) v.souf = v.souf.concat(idsDe(l));
        if (nouveau(l)) v.nouveaux++;
        if (relance(l)) v.relances++;
        if (aRappeler(l)) v.rappels++;
        if (l.st === 'rdv' && !l.aSolder) v.rdv++;
        if (retard(l)) v.retard++;
        if (l.st === 'gagne') v.gagnes++;
        if (l.st === 'perdu') v.perdus++;
      });
      return Object.keys(par).map(function (k) { return par[k]; }).sort(function (a, b) { return b.retard - a.retard || b.ouverts - a.ouverts; });
    }
    var COL_F = { 'a-solder': 'a-solder', ouverts: 'tous', nouveaux: 'nouveaux', 'a-traiter': 'relancer', 'a-rappeler': 'a-rappeler', rdv: 'rdv', retard: 'retard', gagne: 'gagne', perdu: 'perdu' };
    function nb(n, cls, id) {
      if (!n) return '<span class="eq-zero">0</span>';
      var actif = (S.vend || '') === (id || '') && S.filtres.length === 1 && S.filtres[0] === COL_F[cls];
      return '<button type="button" class="eq-n eq-n--' + cls + (actif ? ' eq-n--actif' : '') + '" data-a="vend-f" data-v="' + esc((id || '') + '|' + COL_F[cls]) + '" title="Voir ces leads dans la liste">' + n + '</button>';
    }
    function tableEquipe() {
      var V = equipeStats(), T = V.reduce(function (t, v) { ['ouverts', 'nouveaux', 'relances', 'rappels', 'rdv', 'retard', 'solder', 'gagnes', 'perdus'].forEach(function (k) { t[k] = (t[k] || 0) + v[k]; }); return t; }, {});
      var ligneE = function (v, tous) {
        var sel = tous ? !S.vend : S.vend === v.id, vid = tous ? '' : v.id;
        return '<tr class="eq-l' + (sel ? ' eq-l--sel' : '') + (tous ? ' eq-l--tous' : '') + '" data-a="vend" data-v="' + (tous ? '' : esc(v.id)) + '" tabindex="0" role="button" aria-pressed="' + sel + '">'
          + '<th scope="row" title="' + esc(tous ? 'Toute l\'équipe' : v.nom) + '">' + esc(tous ? 'Toute l\'équipe' : v.nom) + (!tous && v.id === String(M.moi) ? ' <small>(vous)</small>' : '') + '</th>'
          + '<td>' + nb(v.ouverts, 'ouverts', vid) + '</td><td>' + nb(v.nouveaux, 'nouveaux', vid) + '</td><td>' + nb(v.rappels, 'a-rappeler', vid) + '</td><td>' + nb(v.rdv, 'rdv', vid) + '</td>'
          + '<td>' + nb(v.retard, 'retard', vid) + '</td>' + (T.solder ? '<td>' + nb(v.solder, 'a-solder', vid) + '</td>' : '')
          + (M.chef ? '<td class="eq-prev">' + (tous || !v.souf || !v.souf.length ? '' : '<button type="button" class="eq-prev__b" data-a="prevenir" data-v="' + esc(v.id + '|' + v.souf.join(',')) + '" title="' + esc(prevenuTitre(v.nom)) + 'Notification One Data, e-mail depuis votre boîte et notification sur son téléphone, avec ses ' + v.souf.length + ' leads en retard">Prévenir</button>'
            + (prevenuTxt(v.nom) ? '<small>' + esc(prevenuTxt(v.nom)) + '</small>' : '')) + '</td>' : '') + '</tr>';
      };
      return '<div class="od-carte eq"><div class="eq-defil"><table class="eq-t"><thead><tr><th scope="col">Vendeur</th><th scope="col">Tous</th><th scope="col">Nouveaux</th><th scope="col">À rappeler</th><th scope="col">Rendez-vous</th><th scope="col">En retard</th>' + (T.solder ? '<th scope="col">À solder</th>' : '') + (M.chef ? '<th scope="col" class="eq-prev">Prévenir</th>' : '') + '</tr></thead><tbody>'
        + ligneE(T, true) + V.map(function (v) { return ligneE(v, false); }).join('') + '</tbody></table></div>'
        + '<p class="eq-aide">Cliquez un vendeur pour ne voir que ses leads, ou un chiffre pour voir ces leads-là. Vous pouvez relancer, clôturer ou réattribuer les leads de l\'équipe. « Prévenir » envoie au vendeur ses leads en retard (notification, e-mail depuis votre boîte, téléphone). Les leads gagnés et perdus sont dans l\'onglet Historique, et les taux de transformation dans Performances.</p></div>';
    }

    // ── Écran de la direction : le pilotage ──────────────────────────────────
    function pct(a, b) { return b ? Math.round(100 * a / b) : null; }
    function jauge(a, b) {
      var p = pct(a, b); if (p == null) return '<span class="eq-zero">—</span>';
      var c = p >= 80 ? 'ok' : p >= 60 ? 'moyen' : 'faible';
      return '<span class="pj pj--' + c + '"><span class="pj-b"><i style="width:' + p + '%"></i></span><b>' + p + ' %</b></span>';
    }
    function minutesAff(m) { return m == null ? '—' : duree(Number(m)); }
    function vuePilotage() {
      var P = M.P;
      if (!P || !P.total) return '<div class="chargement">Chargement du pilotage…</div>';
      var t = P.total, j = P.jours, du = dt(P.du), au = dt(P.au);
      var auj = new Date(), iso = function (d) { return d.getFullYear() + '-' + d2(d.getMonth() + 1) + '-' + d2(d.getDate()); };
      var raccourci = function (lib, a, b) { var on = P.du === a && P.au === b; return '<button type="button" class="od-puce" data-a="periode" data-v="' + a + '|' + b + '" aria-pressed="' + on + '">' + lib + '</button>'; };
      var moins = function (n) { var d = new Date(auj); d.setDate(d.getDate() - n); return iso(d); };
      var debMois = new Date(auj.getFullYear(), auj.getMonth(), 1), debMoisP = new Date(auj.getFullYear(), auj.getMonth() - 1, 1), finMoisP = new Date(auj.getFullYear(), auj.getMonth(), 0);
      var periode = '<div class="periode"><div class="od-puces" role="group" aria-label="Période">'
        + raccourci('7 jours', moins(6), iso(auj)) + raccourci('30 jours', moins(29), iso(auj)) + raccourci('Ce mois-ci', iso(debMois), iso(auj))
        + raccourci('Mois dernier', iso(debMoisP), iso(finMoisP)) + raccourci('90 jours', moins(89), iso(auj)) + '</div>'
        + DP.bouton(P.du, P.au, 'data-a="dp"', 'Choisir les dates') + '</div>';
      var libPer = 'du ' + du.toLocaleDateString('fr-FR') + ' au ' + au.toLocaleDateString('fr-FR');
      var kpi = function (n, lib, alerte) { return '<div class="od-kpi' + (alerte ? ' od-kpi--alerte' : '') + '"><span class="od-kpi__n">' + n + '</span><span class="od-kpi__l">' + esc(lib) + '</span></div>'; };
      var ligneP = function (o, enfant) {
        var ouv = !enfant && S.siteOuvert === String(o.id_site);
        return '<tr class="pl-l' + (enfant ? ' pl-l--vend' : '') + (ouv ? ' pl-l--ouv' : '') + '"' + (enfant ? '' : ' data-a="site" data-v="' + o.id_site + '" tabindex="0" role="button" aria-expanded="' + ouv + '"') + '>'
          + '<th scope="row">' + (enfant ? esc(propre(o.vendeur)) : '<span class="pl-chev">' + ico(ouv ? 'bas' : 'chevron') + '</span><span><b>' + esc(siteNom(o.site)) + '</b><small>' + esc(o.affaire || '') + '</small></span>') + '</th>'
          + '<td>' + fmt(o.recus) + '</td><td>' + jauge(o.dans_delai, o.recus) + '</td><td>' + minutesAff(o.mediane_min) + '</td>'
          + '<td>' + (o.en_attente_retard ? '<span class="eq-n eq-n--retard">' + o.en_attente_retard + '</span>' : '<span class="eq-zero">0</span>') + '</td>'
          + '<td>' + fmt(o.rdv) + ' <small>' + (pct(o.rdv, o.recus) || 0) + ' %</small></td><td>' + fmt(o.gagnes) + ' <small>' + (pct(o.gagnes, o.recus) || 0) + ' %</small></td><td>' + fmt(o.perdus) + '</td></tr>';
      };
      var corpsT = (P.sites || []).map(function (o) {
        var h = ligneP(o, false);
        if (S.siteOuvert === String(o.id_site)) h += (P.vendeurs || []).filter(function (v) { return String(v.id_site) === String(o.id_site); }).map(function (v) { return ligneP(v, true); }).join('');
        return h;
      }).join('');
      return '<div class="tete"><div><h1>Pilotage des leads</h1><p>' + esc(nomSites() + ' · ' + plural((P.sites || []).length, 'site') + ' · leads reçus ' + libPer) + '</p></div></div>' + periode
        + '<div class="od-kpis">' + kpi(fmt(t.recus), 'leads reçus en ' + plural(j, 'jour')) + kpi((pct(t.dans_delai, t.recus) || 0) + ' %', 'rappelés dans le délai de la source', pct(t.dans_delai, t.recus) < 60)
        + kpi((pct(t.rdv, t.recus) || 0) + ' %', 'ont eu un rendez-vous') + kpi((pct(t.gagnes, t.recus) || 0) + ' %', 'ont signé (bon de commande)') + '</div>'
        + (t.en_attente_retard ? '<div class="pl-alerte">' + ico('horloge') + '<span><b>' + plural(t.en_attente_retard, 'lead attend', 'leads attendent') + ' encore un premier appel</b> au-delà du délai de leur source. Délai médian du premier appel : ' + minutesAff(t.mediane_min) + ' ouvrées.</span></div>' : '')
        + '<div class="od-carte pl"><div class="eq-defil"><table class="pl-t"><thead><tr><th scope="col">Site</th><th scope="col">Reçus</th><th scope="col">Rappelés dans le délai</th><th scope="col">Délai médian</th><th scope="col">Sans appel, hors délai</th><th scope="col">Rendez-vous</th><th scope="col">Signés</th><th scope="col">Perdus</th></tr></thead><tbody>'
        + corpsT + '</tbody></table></div><p class="eq-aide">Cliquez un site pour le détail par vendeur. Délais en heures ouvrées (lundi au samedi), comme l\'écran actuel.</p></div>';
    }
    function bascule() {
      if (!M.chef) return choixPerimetre() ? '<div class="barre-vues">' + choixPerimetre() + '</div>' : '';
      var V = [['vendeur', 'Mes leads']].concat([['chef', 'Mon équipe']]).concat(M.direction ? [['direction', 'Pilotage']] : []);
      return '<div class="barre-vues"><nav class="vues" role="tablist" aria-label="Écran">' + V.map(function (v) { return '<button type="button" role="tab" data-a="vue" data-v="' + v[0] + '" aria-selected="' + (S.vue === v[0]) + '">' + v[1] + '</button>'; }).join('') + '</nav>' + choixPerimetre() + '</div>';
    }
    function vueRdv() {
      var arr = L().filter(function (l) { return l.st === 'rdv' && l.ech; }).sort(function (a, b) { return a.ech - b.ech; });
      var h = '', jour = '';
      arr.forEach(function (l) { var j = l.ech.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); if (j !== jour) { jour = j; h += '<div class="jour">' + esc(j) + '</div>'; } h += ligne(l); });
      return entete('Rendez-vous', 'Rendez-vous à venir, et passés sans compte rendu')
        + (arr.length ? '<div class="od-liste' + (S.vue === 'chef' ? '' : ' od-liste--seul') + '"><div class="od-liste-tete"><span>Client</span>' + (S.vue === 'chef' ? '<span>Vendeur</span>' : '') + '<span>Contacts</span><span>Dans</span><span>Statut</span><span></span></div>' + h + '</div><div class="liste-mobile">' + arr.map(carte).join('') + '</div>' : liste([], 'Aucun rendez-vous prévu.'));
    }
    // ── Historique (repris de l'écran précédent) ─────────────────────────────
    var H_RES = { pas_joint: 'Pas joint', joint: 'Joint', joint_rdv: 'Joint · RDV posé', prise: 'Pris dans le Pool', attribution: 'Attribué',
                  rendu: 'Rendu au Pool', plateau: 'Confié à la Vroom Team', rattachement_client: 'Fiche client rattachée', clos: 'Clos',
                  pas_interesse: 'Clos · pas intéressé', injoignable: 'Clos · injoignable', concurrent: 'Clos · acheté ailleurs',
                  doublon: 'Clos · doublon', spam: 'Clos · fausse demande', autre: 'Clos · autre' };
    var H_ST = { recu: 'Nouveau', resolu: 'Nouveau', attribue: 'En cours', contacte: 'Contacté', perdu: 'Perdu', rejete: 'Écarté', converti: 'En affaire' };
    function H() {
      if (!S.hist) {
        var a = maintenant(), f = function (x) { return x.getFullYear() + '-' + d2(x.getMonth() + 1) + '-' + d2(x.getDate()); };
        S.hist = { du: f(new Date(a.getTime() - 6 * 86400000)), au: f(a), statut: null, res: null, source: null, vend: null, q: '', rows: null, err: null };
      }
      return S.hist;
    }
    function chargerHisto() {
      var h = H(); h.rows = null; h.err = null; render();
      return rpc('poste_historique', { p_du: h.du || null, p_au: h.au || null }).then(function (r) { h.rows = r || []; }, function (e) { h.rows = []; h.err = (e && e.message) || 'Historique indisponible'; })
        .then(function () { if (S.tab === 'historique') render(); });
    }
    function hFamRes(r) { return r == null ? 'fiche' : r === 'pas_joint' ? 'pas_joint' : (r === 'joint' || r === 'joint_rdv') ? 'joint' : r === 'bacs' ? 'bacs' : /^Clos/.test(H_RES[r] || '') ? 'clos' : 'autre'; }
    function hFamSt(x) { if (x.vendu_le) return 'vendu'; return x.statut === 'attribue' && !x.encore_a_moi && !x.hierarchie ? 'collegue' : ({ recu: 'cours', resolu: 'cours', attribue: 'cours', contacte: 'contacte', converti: 'contacte', perdu: 'perdu', rejete: 'perdu' }[x.statut] || 'autre'); }
    function hRes(x) {
      if (x.resultat == null) return 'Contacté depuis la fiche client' + (x.canal ? ' · ' + x.canal : '');
      if (x.resultat === 'bacs') return 'Dans BACS · ' + String(H_ST[x.resultat_statut] || x.resultat_statut || '').toLowerCase();
      return H_RES[x.resultat] || String(x.resultat || '—').replace(/_/g, ' ');
    }
    function hSt(x) {
      if (x.vendu_le) return ['Vendu', 'gagne'];
      if (x.statut === 'attribue' && !x.encore_a_moi) return [x.hierarchie && x.attribue_nom ? 'En cours · ' + propre(x.attribue_nom).split(' ')[0] : 'Chez un collègue', 'a-traiter'];
      return [H_ST[x.statut] || x.statut || '—', { perdu: 'perdu', rejete: 'perdu', contacte: 'a-traiter', converti: 'a-traiter' }[x.statut] || 'a-traiter'];
    }
    // Liste déroulante à cases à cocher, avec « Tous » et « Aucun ». h[k] : null = tout, [] = rien.
    function multiChoix(k, lib, tousLib, opts, h) {
      var cur = h[k], ouv = S.ms === k, ids = opts.map(function (o) { return String(o[0]); });
      if (cur) { cur = cur.filter(function (x) { return ids.indexOf(x) !== -1 || !opts.length; }); h[k] = cur; }
      var coche = function (id) { return cur == null || cur.indexOf(String(id)) !== -1; };
      var resume = cur == null ? tousLib : !cur.length ? 'Aucun' : cur.length === 1 ? (opts.filter(function (o) { return String(o[0]) === cur[0]; })[0] || [0, '1 choix'])[1] : cur.length + ' choix sur ' + opts.length;
      return '<div class="h-f ms' + (ouv ? ' ms--ouvert' : '') + '"><span>' + esc(lib) + '</span>'
        + '<button type="button" class="od-input ms-btn' + (cur != null ? ' ms-btn--filtre' : '') + '" data-a="ms" data-v="' + k + '" aria-expanded="' + ouv + '">' + esc(resume) + ico('chevron') + '</button>'
        + (ouv ? '<div class="ms-pop" role="listbox" aria-multiselectable="true"><div class="ms-raccourcis"><button type="button" data-a="ms-tous" data-v="' + k + '">Tous</button><button type="button" data-a="ms-aucun" data-v="' + k + '">Aucun</button></div>'
          + (opts.length ? opts.map(function (o) { var c = coche(o[0]); return '<button type="button" class="ms-opt" role="option" aria-selected="' + c + '" data-a="ms-opt" data-v="' + esc(k + '|' + o[0]) + '"><span class="ms-case">' + (c ? '✓' : '') + '</span><span class="ms-lib">' + esc(o[1]) + '</span><span class="ms-n">' + o[2] + '</span></button>'; }).join('') : '<p class="m-aide" style="padding:6px 10px">Rien sur la période.</p>')
          + '</div>' : '') + '</div>';
    }
    function vueHistorique() {
      var h = H(), sites = sitesVus().map(Number), tous = (h.rows || []).filter(function (x) { return x.id_site == null || sites.indexOf(Number(x.id_site)) !== -1; });
      var hier = M.chef || tous.some(function (x) { return x.hierarchie; });
      var vends = [];
      if (hier) tous.forEach(function (x) {
        if (x.par_id_user == null) return;
        var v = vends.filter(function (z) { return String(z.id) === String(x.par_id_user); })[0];
        if (v) v.n++; else vends.push({ id: String(x.par_id_user), nom: String(x.par_id_user) === String(M.moi) ? 'Moi' : propre(x.par_nom) || 'Utilisateur', n: 1 });
      });
      vends.sort(function (a, b) { return a.nom === 'Moi' ? -1 : b.nom === 'Moi' ? 1 : a.nom.localeCompare(b.nom, 'fr'); });
      var dans = function (k, val) { return h[k] == null || h[k].indexOf(String(val)) !== -1; };
      var rows = tous.filter(function (x) { return !hier || dans('vend', x.par_id_user); });
      var q = sansAccent(String(h.q || '').toLowerCase().trim());
      var vis = rows.filter(function (x) {
        if (!dans('statut', hFamSt(x))) return false;
        if (!dans('res', hFamRes(x.resultat))) return false;
        if (!dans('source', x.source_libelle || x.source || '')) return false;
        if (q && sansAccent([x.nom, x.telephone, x.email, x.vehicule].join(' ').toLowerCase()).indexOf(q) === -1) return false;
        return true;
      }).sort(function (a, b) { return String(b.resultat_le || '').localeCompare(String(a.resultat_le || '')); });
      var sources = tous.map(function (x) { return x.source_libelle || x.source || ''; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).sort();
      var cnt = function (fn) { return rows.filter(fn).length; };
      var sel = function (k, lib, tousLib, opts) { return multiChoix(k, lib, tousLib, opts, h); };
      var cntT = function (fn) { return tous.filter(fn).length; };
      var auj = maintenant(), f = function (x) { return x.getFullYear() + '-' + d2(x.getMonth() + 1) + '-' + d2(x.getDate()); };
      var raccourcis = [['Aujourd\'hui', f(auj), f(auj)], ['7 jours', f(new Date(auj.getTime() - 6 * 86400000)), f(auj)], ['30 jours', f(new Date(auj.getTime() - 29 * 86400000)), f(auj)]];
      var t = entete('Historique', hier ? 'Les leads traités par votre équipe pendant la période, avec le dernier geste et qui l\'a fait' : 'Les leads sur lesquels vous avez agi pendant la période, avec votre dernier geste')
        + '<div class="h-barre"><div class="h-per">' + raccourcis.map(function (r) { return '<button type="button" class="od-puce" data-a="hist-p" data-v="' + r[1] + '|' + r[2] + '" aria-pressed="' + (h.du === r[1] && h.au === r[2]) + '">' + r[0] + '</button>'; }).join('')
        + DP.bouton(h.du, h.au, 'data-a="hist-dp"', 'Choisir les dates') + '</div>'
        + '<div class="h-filtres">'
        + (hier ? sel('vend', 'Vendeur', 'Toute l\'équipe', vends.map(function (v) { return [v.id, v.nom, v.n]; })) : '')
        + sel('statut', 'Statut', 'Tous', [['cours', 'En cours'], ['vendu', 'Vendus'], ['contacte', 'Contactés'], ['perdu', 'Perdus ou écartés']].concat(hier ? [] : [['collegue', 'Chez un collègue']])
            .map(function (r) { return [r[0], r[1], cnt(function (x) { return hFamSt(x) === r[0]; })]; }))
        + sel('res', hier ? 'Résultat' : 'Mon résultat', 'Tous', [['pas_joint', 'Pas joint'], ['joint', 'Joint'], ['fiche', 'Contact depuis la fiche client'], ['clos', 'Clos'], ['bacs', 'Traité dans BACS'], ['autre', 'Autre geste']]
            .map(function (r) { return [r[0], r[1], cnt(function (x) { return hFamRes(x.resultat) === r[0]; })]; }))
        + sel('source', 'Source', 'Toutes', sources.map(function (x) { return [x, x, cnt(function (y) { return (y.source_libelle || y.source || '') === x; })]; }))
        + '<label class="recherche h-q">' + ico('loupe') + '<input id="hq" class="od-input" type="search" placeholder="Nom, téléphone, véhicule…" value="' + esc(h.q || '') + '" aria-label="Rechercher dans l\'historique"></label>'
        + '</div></div>';
      if (h.err) return t + '<div class="erreur-bandeau">' + esc(h.err) + '</div>';
      if (h.rows == null) return t + '<div class="chargement">Chargement de l\'historique…</div>';
      if (!vis.length) return t + liste([], ['vend', 'statut', 'res', 'source'].some(function (k) { return h[k] && !h[k].length; }) ? 'Un filtre est sur « Aucun » : cochez au moins une valeur.' : rows.length ? 'Aucun lead pour ces filtres.' : 'Aucun lead traité sur cette période.');
      return t + '<p class="h-n">' + plural(vis.length, 'lead') + (vis.length !== rows.length ? ' sur ' + rows.length : '') + ' · un lead encore suivi s\'ouvre ici, un lead clos ouvre la fiche du client</p>'
        + '<div class="od-carte h-carte"><table class="h-t"><thead><tr><th scope="col">' + (hier ? 'Dernier geste' : 'Mon dernier geste') + '</th>' + (hier ? '<th scope="col">Par</th>' : '') + '<th scope="col">Client</th><th scope="col">Demande</th><th scope="col">Résultat</th><th scope="col">Statut</th></tr></thead><tbody>'
        + vis.map(function (x) {
            var st = hSt(x), rl = dt(x.rappel_le), recu = dt(x.recu_le), le = dt(x.resultat_le);
            var suite = x.ouvert && rl ? (rl <= maintenant() ? 'à rappeler' : 'rappel ' + quand(rl)) : x.tentatives ? plural(x.tentatives, 'tentative') : '';
            return '<tr class="h-l" data-a="hist-open" data-v="' + esc(x.id_lead) + '" tabindex="0">'
              + '<td>' + esc(le ? quand(le) : '—') + '</td>'
              + (hier ? '<td title="' + esc(propre(x.par_nom) || '') + '">' + esc(String(x.par_id_user) === String(M.moi) ? 'Moi' : propre(x.par_nom) || '—') + '</td>' : '')
              + '<td title="' + esc(propre(x.nom) || '') + '"><b>' + esc(propre(x.nom) || 'Sans nom') + '</b><small>' + esc([x.telephone, siteNom(x.site)].filter(Boolean).join(' · ')) + '</small></td>'
              + '<td title="' + esc(x.vehicule || '') + '">' + esc(modeleAff(x.vehicule) || x.vehicule || '—') + '<small>' + esc([x.source_libelle || x.source, recu ? 'reçu le ' + jm(recu) : ''].filter(Boolean).join(' · ')) + '</small></td>'
              + '<td>' + esc(hRes(x)) + (x.note ? '<small title="' + esc(x.note) + '">' + esc(String(x.note).slice(0, 70)) + '</small>' : '') + '</td>'
              + '<td>' + statutLib(st[0], st[1]) + (suite ? '<small>' + esc(suite) + '</small>' : x.vendu_le ? '<small>le ' + esc(jm(dt(x.vendu_le))) + '</small>' : '') + '</td></tr>';
          }).join('') + '</tbody></table></div>';
    }
    function vueRecherche() {
      var q = sansAccent(S.q.toLowerCase().trim()), qt = q.replace(/[^0-9]/g, '');
      var arr = q ? L().filter(function (l) { return sansAccent((l.client + ' ' + l.vehicule + ' ' + l.origine + ' ' + (l.mail || '')).toLowerCase()).indexOf(q) !== -1 || (qt.length >= 4 && String(l.tel || '').replace(/[^0-9]/g, '').indexOf(qt) !== -1); }).sort(trier) : [];
      return entete('Rechercher', 'Nom, téléphone, véhicule ou source, dans les leads des 60 derniers jours, clos compris')
        + '<div class="barre-liste"><label class="recherche">' + ico('loupe') + '<input id="q" class="od-input" type="search" placeholder="Rechercher un client…" value="' + esc(S.q) + '" aria-label="Rechercher"></label></div>'
        + (q ? liste(arr, 'Aucun lead ne correspond.') : '');
    }

    // ── Fiche ────────────────────────────────────────────────────────────────
    var FIL_K = { bacs: '#acc5e4', vroom: '#2a5ea9', od: '#7a9cc4', appel: '#60AEDF', msg: '#F5A623', rdv: '#E05252', atelier: '#fac055', affaire: '#085041' };
    var FIL_T = { bacs: 'BACS', vroom: 'Vroom Team', od: 'Suivi du lead', appel: 'Appel', msg: 'Message', rdv: 'Rendez-vous', atelier: 'Atelier', affaire: 'Affaire' };
    var ODLIB = { attribue: 'attribué', contacte: 'contacté', perdu: 'perdu', converti: 'converti en client', rejete: 'écarté' };
    function filClient(cx) {
      var vusOd = {}, attrPar = {};
      // 08/12 : une attribution par le chef des ventes s'écrit en deux lignes à la même seconde :
      // « → attribue » au nom du vendeur qui reçoit le lead, et « attribue → attribue · attribution »
      // au nom du chef. On n'en garde qu'une : « Attribué à <vendeur> », par <chef>.
      (cx.fil || []).forEach(function (e) {
        if (e.k === 'od' && / → attribue · attribution$/.test(e.quoi || '')) attrPar[String(e.le || '').slice(0, 19)] = e.par;
      });
      return (cx.fil || []).filter(function (e) {
        if (e.k !== 'od') return true;
        if (e.__od !== undefined) return e.__od;   // déjà traité (filClient est rappelé à chaque rendu)
        e.__od = garderOd(e);
        return e.__od;
      });
      function garderOd(e) {
        var m = /One Data : (\S+) → (\S+)(?: · (.*))?$/.exec(e.quoi || ''); if (!m) return true;
        if (m[2] === 'recu' && m[1] === '?') { e.quoi = 'Lead reçu'; return true; }
        // 08/12 : « contacté » retiré (l'appel ou le message est déjà dans le journal, et la
        // détection automatique de contact l'écrivait en double) ; une seule ligne par étape.
        if (m[3] === 'retour_pool') { e.quoi = 'Rendu au Pool'; return true; }
        if (m[3] === 'vente_declaree') { e.quoi = 'Vendu sous un autre nom'; return true; }
        if (m[3] === 'vente_declaree_annulee') { e.quoi = 'Rattachement de vente annulé'; return true; }
        if (m[3] === 'campagne_attribuee') { e.quoi = 'Attribué depuis les campagnes'; return true; }
        if (m[1] === m[2] || !ODLIB[m[2]] || m[2] === 'contacte' || m[3] === 'bacs' || m[3] === 'hors_perimetre' || m[3] === 'plateau') return false;
        var chef = m[2] === 'attribue' && !m[3] ? attrPar[String(e.le || '').slice(0, 19)] : null;
        if (chef) { e.quoi = 'Attribué à ' + propre(e.par || 'un vendeur'); e.par = chef; }
        var cleOd = m[2] + '|' + String(e.le || '').slice(0, 16); if (vusOd[cleOd]) return false; vusOd[cleOd] = 1;
        if (chef) return true;
        e.quoi = m[2] === 'attribue' ? (m[3] === 'prise' ? 'Pris dans le Pool' : m[3] === 'campagne' ? 'Pris dans les campagnes' : 'Lead attribué')
          : 'Lead ' + ODLIB[m[2]] + (m[3] && !/^(joint|prise)$/.test(m[3]) ? ' · ' + m[3].replace(/_/g, ' ') : '');
        return true;
      }
    }
    function prochain(l) {
      if (!ouvert(l)) return 'Lead clos' + (l.closLe ? ' le ' + jm(l.closLe) : '');
      if (l.aSolder) return 'À solder : ' + raisonSolder(l) + '. Relancez (rappel ou rendez-vous) ou clôturez.';
      if (!l.ech) return 'Aucune étape prévue';
      if (l.st === 'rdv') return l.rdvPasse ? 'Rendez-vous passé le ' + quand(l.ech) + ' : compte rendu à faire dans l\'agenda' : 'Prochaine étape : rendez-vous ' + quand(l.ech);
      var passe = l.ech < maintenant();
      if (l.st === 'a-rappeler') return passe ? 'Rappel promis pour ' + quand(l.ech) + ', pas encore fait : rappelez le client' : 'Prochaine étape : rappel promis ' + quand(l.ech);
      if (relance(l)) return passe ? 'Client déjà contacté : la relance (rappel ou rendez-vous) était à faire au plus tard ' + quand(l.ech) : 'Client déjà contacté : rappelez-le ou fixez un rendez-vous au plus tard ' + quand(l.ech);
      return passe ? 'Premier appel à faire au plus tard ' + quand(l.ech) + ', pas encore fait : appelez le client' : 'Prochaine étape : premier appel au plus tard ' + quand(l.ech);
    }
    var CANAL = { sms: 'SMS', rcs: 'RCS', whatsapp: 'WhatsApp', wa: 'WhatsApp', 'e-mail': 'E-mail', email: 'E-mail', appel: 'Appel' };
    function canalLib(c) { c = String(c || ''); return CANAL[c.toLowerCase()] || c; }
    // Transcription à deux voix : lignes « Client: » / « Vendeur: » (résumé IA de l'appel).
    function transcription(t) {
      var txt = String(t || '').replace(/\s*(Client|Vendeur|Conseiller)\s*:\s*/g, '\n$1: ');
      var lignes = txt.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      if (!lignes.some(function (x) { return /^(Client|Vendeur|Conseiller): /.test(x); })) return '<div class="ech-txt">' + esc(t) + '</div>';
      return '<div class="ech-txt ech-dlg">' + lignes.map(function (x) {
        var m = /^(Client|Vendeur|Conseiller): (.*)$/.exec(x);
        if (!m) return '<p class="ech-r">' + esc(x) + '</p>';
        var cli = m[1] === 'Client';
        return '<p class="ech-r ech-r--' + (cli ? 'client' : 'vendeur') + '"><span>' + (cli ? 'Client' : 'Vendeur') + '</span>' + esc(m[2]) + '</p>';
      }).join('') + '</div>';
    }
    // 07/12 : même rendu que l'onglet Contacts de la fiche client (couleurs par média).
    var MEDIA_C = { appel: ['#60AEDF', '#F0F9FF'], sms: ['#F5A623', '#FFFBEB'], rcs: ['#F5A623', '#FFFBEB'], whatsapp: ['#4CAF7D', '#F0FDF4'], 'e-mail': ['#9E9E9E', '#F8F8F8'], rdv: ['#E05252', '#FFF5F5'] };
    function mediaDe(m) { return m.k === 'appel' ? 'appel' : String(m.canal || 'sms').toLowerCase(); }
    // 08/12 : chaque événement du journal devient une ligne au dessin de l'onglet Contacts :
    // icône du média dans un rond, heure + ce qui s'est passé, qui, aperçu, « + » pour le détail.
    var JR = { appel: ['#60AEDF', '#F0F9FF', 'tel'], sms: ['#F5A623', '#FFFBEB', 'sms'], rcs: ['#F5A623', '#FFFBEB', 'sms'],
      whatsapp: ['#4CAF7D', '#F0FDF4', 'wa'], 'e-mail': ['#9E9E9E', '#F8F8F8', 'mail'], email: ['#9E9E9E', '#F8F8F8', 'mail'],
      rdv: ['#E05252', '#FFF5F5', 'rdv'], lead: ['#7C3AED', '#F5F3FF', 'annonce'], od: ['#7a9cc4', '#f5f8fc', 'note'],
      vroom: ['#2a5ea9', '#e8eff9', 'tel'], bacs: ['#9E9E9E', '#F8F8F8', 'note'], msg: ['#F5A623', '#FFFBEB', 'sms'] };
    function jrDonnees(e, l) {
      var o = { md: e.k, t: '', qui: '', cli: false, tags: [], ap: '', apCli: false, corps: '', det: '', auto: false, cle: null };
      if (e.m) {
        var m = e.m, md = mediaDe(m), inb = m.sens === 'in', lib = canalLib(m.canal);
        o.md = md === 'appel' ? 'appel' : md; o.auto = !!m.auto; o.cli = inb; o.apCli = inb; o.cle = 'm' + e.i;
        var sujet = md === 'e-mail' ? String(m.titre || '').replace(/^E-mail (reçu|envoyé)( · )?/, '') : '';
        o.t = m.k === 'appel' ? String(m.titre || 'Appel') : o.auto ? 'Message automatique' : md === 'e-mail' ? 'E-mail ' + (inb ? 'reçu' : 'envoyé') : lib + (inb ? ' reçu' : ' envoyé');
        o.qui = inb ? 'Client' : o.auto ? (m.par || '') : (m.par ? 'par ' + propre(m.par) : '');
        var txt = String(m.texte || '').replace(/\s+/g, ' ').trim();
        o.ap = m.k === 'appel' ? [m.resume, m.suite].filter(Boolean).join(' · ') || (m.texte ? 'Transcription disponible' : '') : (sujet ? sujet + (txt ? ' · ' : '') : '') + txt;
        // 11/12 (retour Lexus) : bouton d'écoute visible sur la ligne de l'appel (même règle
        // d'accès que l'onglet Contacts : la base ne donne l'enregistrement qu'au vendeur de
        // l'appel et à sa hiérarchie).
        if (m.k === 'appel' && m.enreg && l) {
          o.audio = { cle: 'au' + l.id + '_' + e.i, d: Number(m.duree) || 0 };
          M.audio = M.audio || {}; M.audio[o.audio.cle] = m.enreg;
        }
        if (m.k === 'appel') {
          if (m.texte || (m.points && m.points.length) || m.suite)
            o.det = (m.points && m.points.length ? '<p class="ech-l"><b>Points clés</b></p><ul class="ech-pts">' + m.points.map(function (x) { return '<li>' + esc(typeof x === 'string' ? x : JSON.stringify(x)) + '</li>'; }).join('') + '</ul>' : '')
              + (m.suite ? '<p class="ech-l"><b>Suite</b>' + esc(m.suite) + '</p>' : '')
              + (m.texte ? '<p class="ech-l"><b>Transcription</b></p>' + transcription(m.texte) : '');
          if (m.reserve && Number(m.duree) > 0) o.det = (o.det || '') + '<p class="m-aide">Transcription et enregistrement réservés au vendeur de l\'appel et à sa hiérarchie.</p>';
        } else if (txt.length > 110 || /\n/.test(String(m.texte || ''))) {
          o.det = (sujet ? '<p class="ech-l"><b>' + esc(sujet) + '</b></p>' : '') + '<div class="ech-txt">' + esc(m.texte || '') + '</div>';
        }
        return o;
      }
      var quoi = String(e.quoi || '').replace(/^(BACS|One Data|Vroom Team) : /, '');
      o.qui = e.par ? 'par ' + propre(e.par) : '';
      if (e.k === 'od' && /^Lead reçu/.test(quoi)) {
        var src = quoi.replace(/^Lead reçu( · )?/, '');
        o.md = 'lead'; o.t = 'Demande reçue' + (src ? ' · ' + src : ''); o.qui = '';
        if (l && src === l.origine && (l.vehicule || l.message))
          o.corps = (l.vehicule ? '<b>' + esc(l.vehicule) + '</b>' : '') + (l.message ? '<span>« ' + esc(String(l.message).replace(/\s+/g, ' ').trim().slice(0, 220)) + ' »</span>' : '');
      } else if (e.k === 'rdv') {
        o.t = 'Rendez-vous'; o.ap = quoi.replace(/^RDV\s*/, '');
      } else if (e.k === 'vroom') {
        o.t = 'Vroom Team · ' + quoi;
      } else if (e.k === 'appel' || e.k === 'msg') {
        o.t = quoi || FIL_T[e.k];
      } else {
        o.t = quoi || FIL_T[e.k] || 'Événement';
      }
      return o;
    }
    function jrLigne(e, l) {
      var o = jrDonnees(e, l), c = JR[o.md] || JR.od, q = dt(e.le), ouvert = !!(o.cle && S.ouv && S.ouv[o.cle]);
      var montrerAp = o.ap && (!ouvert || (e.m && e.m.k === 'appel'));
      var ap = o.ap.length > 160 ? o.ap.slice(0, 160) + '…' : o.ap;
      return '<div class="jr-l' + (o.auto ? ' jr-l--auto' : '') + '" style="--m:' + c[0] + ';--mp:' + c[1] + '">'
        + '<span class="jr-ic">' + ico(c[2]) + '</span>'
        + '<div class="jr-b"><div class="jr-l1">' + (q ? '<span class="jr-h">' + hm(q) + '</span>' : '') + '<span class="jr-t">' + esc(o.t) + '</span></div>'
        + (o.qui || o.tags.length ? '<div class="jr-l2">' + (o.qui ? '<span class="' + (o.cli ? 'jr-cli' : 'jr-qui') + '">' + esc(o.qui) + '</span>' : '') + '</div>' : '')
        + (montrerAp ? '<p class="jr-ap' + (o.apCli ? ' jr-ap--cli' : '') + '">' + esc(ap) + '</p>' : '')
        + (o.corps ? '<div class="jr-corps">' + o.corps + '</div>' : '') + (o.audio ? lecteur(o.audio.cle, o.audio.d) : '') + '</div>'
        + (o.det ? '<button type="button" class="jr-plus" data-a="ech" data-v="' + o.cle + '" aria-expanded="' + ouvert + '" aria-label="' + (ouvert ? 'Masquer le détail' : 'Voir le détail') + '">' + (ouvert ? '−' : '+') + '</button>' : '<span></span>')
        + (o.det && ouvert ? '<div class="jr-det">' + o.det + '</div>' : '')
        + '</div>';
    }
    var JR_JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    var JR_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    function jrJour(d) {
      var a = new Date(); a.setHours(0, 0, 0, 0); var j = new Date(d); j.setHours(0, 0, 0, 0);
      var n = Math.round((a - j) / 86400000), lib = JR_JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + JR_MOIS[d.getMonth()] + (d.getFullYear() !== a.getFullYear() ? ' ' + d.getFullYear() : '');
      return n === 0 ? 'Aujourd’hui · ' + lib : n === 1 ? 'Hier · ' + lib : n === -1 ? 'Demain · ' + lib : lib;
    }
    function jrFil(evs, l) {
      var h = '', jour = '';
      evs.forEach(function (e) {
        var d = dt(e.le), j = d ? jrJour(d) : 'Date inconnue';
        if (j !== jour) { jour = j; h += '<div class="jr-jour">' + esc(j) + '</div>'; }
        h += jrLigne(e, l);
      });
      return h;
    }
    // 11/12 (retour Lexus) : lecteur des enregistrements d'appel du journal. Un seul
    // lecteur pour la page ; l'URL est signée au chargement du journal, pas au clic
    // (Safari refuse play() après une attente réseau).
    var AUD = null, AUD_CLE = null;
    var I_PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z"/></svg>', I_PAUSE = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx=".8"/><rect x="7" y="1.5" width="3" height="9" rx=".8"/></svg>';
    function lecteur(cle, d) {
      var actif = AUD_CLE === cle && AUD && !AUD.paused, pc = AUD_CLE === cle && AUD && AUD.duration ? Math.round(100 * AUD.currentTime / AUD.duration) : 0;
      return '<div class="jr-audio"><button type="button" class="jr-play" data-a="ecoute" data-v="' + cle + '" aria-label="' + (actif ? 'Mettre en pause' : 'Écouter l\'appel') + '">' + (actif ? I_PAUSE : I_PLAY) + '</button>'
        + '<span class="jr-audio__barre"><i data-prog="' + cle + '" style="width:' + pc + '%"></i></span>'
        + (d ? '<span class="jr-audio__d">' + Math.floor(d / 60) + ' min ' + d2(d % 60) + '</span>' : '') + '</div>';
    }
    function ecouter(cle) {
      var url = M.audio && M.audio[cle]; if (!url) return;
      if (!AUD) {
        AUD = new Audio(); AUD.preload = 'none';
        AUD.addEventListener('timeupdate', function () { var b = root.querySelector('[data-prog="' + AUD_CLE + '"]'); if (b && AUD.duration) b.style.width = Math.round(100 * AUD.currentTime / AUD.duration) + '%'; });
        ['play', 'pause', 'ended'].forEach(function (ev) { AUD.addEventListener(ev, function () { render(); }); });
      }
      if (AUD_CLE === cle && !AUD.paused) { AUD.pause(); return; }
      if (AUD_CLE !== cle) { AUD.src = url; AUD_CLE = cle; }
      var p = AUD.play();
      if (p && p.catch) p.catch(function (er) { toast('Lecture impossible : ' + ((er && er.message) || 'enregistrement indisponible'), true); });
    }
    function stopEcoute() { if (AUD && !AUD.paused) try { AUD.pause(); } catch (e) {} }
    // Les enregistrements sont dans un bucket privé : on signe les URL avant le rendu.
    function signerAudio(rows) {
      var RX = /\/storage\/v1\/object\/public\/([^/]+)\/(.+)$/, par = {};
      rows.forEach(function (m) { var x = m && m.enreg && String(m.enreg).match(RX); if (x) { var b = x[1]; (par[b] = par[b] || []).push({ m: m, p: decodeURIComponent(x[2].split('?')[0]) }); } });
      return Promise.all(Object.keys(par).map(function (b) {
        var ps = par[b].map(function (o) { return o.p; }).filter(function (p, i, a) { return a.indexOf(p) === i; });
        return sb.storage.from(b).createSignedUrls(ps, 3600).then(function (r) {
          var s = {}; ((r && r.data) || []).forEach(function (d) { if (d && d.path && d.signedUrl) s[d.path] = d.signedUrl; });
          par[b].forEach(function (o) { o.m.enreg = s[o.p] || null; });
        }).catch(function () { par[b].forEach(function (o) { o.m.enreg = null; }); });
      })).then(function () { return rows; });
    }
    function journal(l) {
      var cx = M.cx[l.id];
      var evs = cx ? filClient(cx) : [], ms = M.msg[l.id];
      // 08/12 : réception du lead avec sa source ; étapes des autres demandes regroupées sur la ligne
      evs.forEach(function (e) { if (e.quoi === 'Lead reçu') e.quoi = 'Lead reçu · ' + l.origine; });
      (l.autres || []).forEach(function (a) {
        var cxa = M.cx[a.id]; if (!cx || !cxa) return;
        evs = evs.concat(filClient(cxa).filter(function (e) { return e.k === 'od' || e.k === 'bacs' || e.k === 'vroom'; })
          .map(function (e) { return e.quoi === 'Lead reçu' ? Object.assign({}, e, { quoi: 'Lead reçu · ' + a.origine }) : e; }));
      });
      // Vroom Team : seules la qualification et la transmission restent
      evs = evs.filter(function (e) {
        if (e.k === 'atelier' || e.k === 'affaire') return false;   // pas d'atelier ni d'affaires dans le journal du lead
        if (e.k === 'vroom') return /qualifi/i.test(e.quoi || '');
        if ((e.k === 'bacs' || e.k === 'od') && /vroom/i.test(e.par || '')) return false;
        return true;
      });
      if (cx && Array.isArray(ms)) {
        // Les échanges détaillés remplacent les lignes « Appel » / « Message » du fil.
        evs = evs.filter(function (e) { return e.k !== 'appel' && e.k !== 'msg'; })
          .concat(ms.map(function (m, i) { return { le: m.le, k: m.k, par: m.sens === 'out' ? m.par : null, m: m, i: i }; }));
      }
      evs = evs.sort(function (a, b) { return (dt(b.le) || 0) - (dt(a.le) || 0); });
      // Tout depuis le lead initial (le plus ancien des demandes regroupées), rien d'antérieur
      var debut = [l].concat(l.autres || []).reduce(function (m, x) { return x.cree && (!m || x.cree < m) ? x.cree : m; }, null);
      if (debut) { var depuis = new Date(debut.getTime() - 3600000); evs = evs.filter(function (e) { var q = dt(e.le); return !q || q >= depuis; }); }
      var vis = evs;
      return '<div class="od-carte"><h2 class="od-carte__titre">Journal du lead</h2>'
        + '<div class="od-journal__prochain">' + ico(l.st === 'rdv' ? 'rdv' : 'rappel') + esc(prochain(l)) + '</div>'
        + (!cx ? '<p class="m-aide">Lecture du dossier…</p>' : !evs.length ? '<p class="m-aide">Rien d\'autre que cette demande.</p>'
          : '<div class="jr-fil">' + jrFil(vis, l) + '</div>')
        + '</div>';
    }
    function carteDemande(l) {
      var msg = l.message ? '« ' + l.message.replace(/\s+/g, ' ').trim() + ' »' : 'Pas de message du client.';
      return '<div class="od-carte"><h2 class="od-carte__titre">La demande</h2><div class="dmd"><div class="dmd-h"><span>' + esc(/initiative|showroom/i.test(l.source) ? 'Initiative du vendeur' : 'Demande du client') + '</span><span class="dmd-u">' + esc(l.univers) + '</span><span class="dmd-q">' + court(l.recu) + '</span></div>'
        + (l.vehicule ? '<p class="dmd-veh">' + esc(l.vehicule) + '</p>' : '') + '<p class="dmd-msg">' + esc(msg) + '</p></div>'
        + '<dl class="od-def"><dt>Source</dt><dd>' + esc(l.origine) + '</dd><dt>Reçu le</dt><dd>' + (l.recu ? jm(l.recu) + ' à ' + hm(l.recu) : '—') + '</dd><dt>Site</dt><dd>' + esc(l.site || '—') + '</dd></dl></div>';
    }
    function carteCoord(l) {
      var ro = apercu();
      return '<div class="od-carte"><h2 class="od-carte__titre">Coordonnées</h2><p class="coord-tel">' + (l.tel ? esc(telAff(l.tel)) : '<small>Numéro absent</small>') + '</p><p class="coord-mail">' + esc(l.mail || 'E-mail absent') + '</p>'
        + (ro ? '' : '<div class="coord-act"><button type="button" class="od-btn od-btn--second" data-a="canal" data-v="sms"' + (l.tel ? '' : ' disabled') + '>' + ico('sms') + 'SMS</button><button type="button" class="od-btn od-btn--second" data-a="canal" data-v="wa"' + (l.tel ? '' : ' disabled') + '>' + ico('wa') + 'WhatsApp</button><button type="button" class="od-btn od-btn--second" data-a="canal" data-v="mail"' + (l.mail ? '' : ' disabled') + '>' + ico('mail') + 'E-mail</button></div>')
        + (l.idClient ? btnFicheCli(l, 'od-fichecli--large') : '<p class="m-aide">Pas encore rattaché à une fiche client.</p>') + '</div>';
    }
    // 11/12 (retour Lexus) : l'accès à la fiche client est un vrai bouton, en tête de fiche
    // et dans Coordonnées, et non plus un lien souligné.
    function btnFicheCli(l, cls) {
      return l && l.idClient ? '<button type="button" class="od-fichecli' + (cls ? ' ' + cls : '') + '" data-a="fiche-client">' + ico('client') + '<span>Ouvrir la fiche client</span>' + ico('chevron') + '</button>' : '';
    }
    function urlBacs(p) { return p && p.sf ? URL_BACS + String(p.objet || 'order').toLowerCase() + '/' + p.sf + '/detail' : null; }
    function carteBacs(l) {
      var p = l.prop; if (!p) return '';
      var signe = p.statut === 'bdc' || p.statut === 'win', le = dt(p.le);
      return '<div class="od-carte"><h2 class="od-carte__titre">Proposition BACS</h2><div class="bacs-l">'
        + (p.sf ? '<button type="button" class="od-bacs" data-a="bacs" aria-label="Ouvrir dans BACS" title="Ouvrir dans BACS">B</button>' : '<span class="od-bacs" aria-hidden="true">B</span>')
        + '<div><b>' + esc([p.vn_vo, p.libelle].filter(Boolean).join(' · ') || 'Proposition') + '</b><span>' + esc([p.montant ? fmt(p.montant) + ' €' : '', le ? jm(le) : '', p.statut_bacs].filter(Boolean).join(' · ')) + '</span></div>'
        + '<span class="od-statut od-statut--' + (signe ? 'gagne">Signé' : 'a-rappeler">Envoyée') + '</span></div></div>';
    }
    function statutAffaire(s) { return { draft: 'en préparation', propale: 'proposition envoyée', bdc: 'bon de commande signé', win: 'gagnée', lose: 'perdue' }[String(s || '').toLowerCase()] || String(s || 'en cours').toLowerCase(); }
    function pointsDelco(l, cx) {
      var out = [], stock = cx.stock || [], ici = stock.filter(function (s) { return Number(s.idsite) === Number(l.idSite); })[0];
      if (ici) out.push(['Stock', ici.n + ' ' + modeleAff(ici.modele) + ' disponible' + (ici.n > 1 ? 's' : '') + ' à ' + siteNom(ici.site) + ' : il peut repartir avec une date de livraison.']);
      var ail = stock.filter(function (s) { return s !== ici; }).slice(0, 2);
      if (ail.length) out.push(['Stock groupe', (ici ? 'Aussi ' : 'Disponible ') + ail.map(function (s) { return s.n + ' à ' + siteNom(s.site); }).join(', ') + ' (' + modeleAff(ail[0].modele) + ').']);
      var p = (cx.parc || [])[0];
      if (p) out.push(['Reprise', 'Il roule en ' + [propre(p.marque), modeleAff(p.modele)].filter(Boolean).join(' ') + (p.mec ? ' de ' + String(p.mec).slice(0, 4) : '') + (p.age != null ? ' (' + plural(p.age, 'an') + ')' : '') + ' : la reprise est un argument.']);
      var aff = (cx.affaires || [])[0];
      if (aff) out.push(['Attention', 'Affaire ' + statutAffaire(aff.statut) + (aff.vendeur ? ' avec ' + propre(aff.vendeur) : '') + (aff.le ? ' (' + jm(dt(aff.le)) + ')' : '') + ' : ne pas le surprendre.']);
      var autres = cx.autres_demandes || [];
      if (autres.length) out.push(['Attention', plural(autres.length, 'autre demande', 'autres demandes') + ' en 18 mois' + (autres[0].le ? ', la dernière le ' + jm(dt(autres[0].le)) : '') + '.']);
      var at = cx.atelier || {};
      if (at.n) out.push(['À savoir', 'Client atelier' + (at.depuis ? ' depuis ' + String(at.depuis).slice(0, 4) : '') + ' (' + plural(at.n, 'passage') + ') : jouer la continuité.']);
      if (!out.length) out.push(['À savoir', cx.id_client ? 'Client connu, sans véhicule ni passage atelier enregistré : qualifier le projet.' : 'Inconnu du groupe : premier contact, qualifier le projet.']);
      return out.slice(0, 3);
    }
    function carteDelco(l) {
      var cx = M.cx[l.id];
      // 07/12 (ticket #52) : « DDelco » prêtait à confusion (pastille D + mot Delco).
      return '<div class="od-carte"><h2 class="od-carte__titre delco-t">À savoir avant d\'appeler</h2><p class="m-aide delco-src">Résumé préparé par Delco à partir du dossier du client : stock, véhicule actuel, affaires en cours.</p>'
        + (cx ? pointsDelco(l, cx).map(function (d) { return '<div class="delco-b"><b>' + esc(d[0]) + '</b>' + esc(d[1]) + '</div>'; }).join('') : '<p class="m-aide">Delco lit le dossier du client…</p>') + '</div>';
    }
    function carteGroupe(l) {
      var cx = M.cx[l.id];
      if (!cx) return '<div class="od-carte"><h2 class="od-carte__titre">Ce que le groupe sait de lui</h2><p class="m-aide">Lecture…</p></div>';
      var p = (cx.parc || [])[0], at = cx.atelier || {}, aff = (cx.affaires || [])[0];
      var T = [
        ['Véhicule', p ? [propre(p.marque), modeleAff(p.modele)].filter(Boolean).join(' ') + (p.mec ? ' ' + String(p.mec).slice(0, 4) : '') : '—', p ? (p.immat || (p.depuis ? 'détenu depuis ' + String(p.depuis).slice(0, 4) : '')) : 'aucun véhicule connu'],
        ['Atelier', at.n ? plural(at.n, 'passage') : '—', at.dernier ? 'dernier : ' + (at.dernier.libelle || 'passage') + (at.dernier.le ? ' · ' + jm(dt(at.dernier.le)) : '') : 'aucun passage connu'],
        ['Achats', cx.achats ? plural(cx.achats, 'véhicule acheté', 'véhicules achetés') + (cx.dernier_achat ? ' · dernier en ' + new Date(cx.dernier_achat).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : '') : 'Aucun achat',
          aff ? 'affaire ' + statutAffaire(aff.statut) + (aff.le ? ' depuis le ' + jm(dt(aff.le)) : '') + (aff.vendeur ? ' · ' + propre(aff.vendeur) : '') : 'aucune affaire en cours']
      ];
      return '<div class="od-carte"><h2 class="od-carte__titre">Ce que le groupe sait de lui</h2><div class="grp">' + T.map(function (g) { return '<div class="grp-t"><span class="grp-l">' + g[0] + '</span><b>' + esc(g[1]) + '</b><span>' + esc(g[2]) + '</span></div>'; }).join('') + '</div></div>';
    }
    function menu() {
      if (!S.menu) return '';
      var l = trouve(S.fiche) || {};
      var pre = preContact(l), clore = ['recu', 'resolu', 'attribue', 'contacte'].indexOf(l.statutLead) !== -1 || (l.statutLead === 'converti' && !!l.idClient);
      return '<div class="od-menu" role="menu">'
        + (l.tel ? '<button type="button" class="od-menu__item" role="menuitem" data-a="canal" data-v="sms">' + ico('sms') + 'Envoyer un SMS</button>' : '')
        + '<button type="button" class="od-menu__item" role="menuitem" data-a="modale" data-v="passer">' + ico('transfert') + 'Passer la main</button>'
        // v49 (ticket #75) : vente signée au nom d'un autre client (conjoint, parent, société…).
        + (l.venteDecl ? '<button type="button" class="od-menu__item" role="menuitem" data-a="modale" data-v="vendu-annuler">' + ico('vendu') + 'Annuler « vendu sous un autre nom »</button>'
          : l.st !== 'gagne' && l.statutLead !== 'rejete' ? '<button type="button" class="od-menu__item od-menu__item--fin" role="menuitem" data-a="modale" data-v="vendu-autre">' + ico('vendu') + 'Vendu sous un autre nom</button>' : '')
        + (pre ? '<button type="button" class="od-menu__item" role="menuitem" data-a="modale" data-v="pool">' + ico('pool') + (l.source === 'campagne' ? 'Rendre à la campagne' : 'Rendre au Pool') + '</button>' : '')
        + '<div class="od-menu__sep"></div>'
        + (clore ? '<button type="button" class="od-menu__item od-menu__item--perte" role="menuitem" data-a="modale" data-v="perdu">' + ico('perdu') + 'Clôturer : perdu</button>'
          : '<button type="button" class="od-menu__item" role="menuitem" data-a="fiche-client">' + ico('perdu') + 'Clôturer depuis la fiche client</button>')
        + '</div>';
    }
    function bandeau(l) {
      if (aSolder(l)) return '<div class="od-bandeau od-bandeau--solder">' + ico('horloge') + ' À SOLDER : ' + raisonSolder(l).toUpperCase() + '. RELANCEZ OU CLÔTUREZ.</div>';
      var n = maintenant(), r = retard(l), bientot = ouvert(l) && l.ech && !r && (l.ech - n) < 2 * 3600000;
      if (r) { var dr = duree((n - l.ech) / 60000);
        return '<div class="od-bandeau od-bandeau--retard">' + ico('horloge') + ' ' + (l.st === 'rdv' ? 'Rendez-vous passé depuis ' + dr + ' : compte rendu à faire'
          : l.st === 'a-rappeler' ? 'Rappel promis : en retard de ' + dr
          : relance(l) ? 'Client à rappeler : en retard de ' + dr
          : 'Premier appel : en retard de ' + dr).toUpperCase() + '</div>'; }
      if (bientot) return '<div class="od-bandeau od-bandeau--bientot">' + ico('horloge') + ' À FAIRE DANS ' + duree((l.ech - n) / 60000).toUpperCase() + '</div>';
      return '';
    }
    function fiche(l) {
      var act = apercu() ? '<div class="od-fiche-tete__actions"><span class="lecture">Lead de ' + esc(vendeurDe(l)) + ' · lecture seule</span></div>' : !ouvert(l) ? '' : '<div class="od-fiche-tete__actions"><button type="button" class="od-btn od-btn--appel" data-a="appeler" data-v="' + l.id + '"' + (l.tel ? '' : ' disabled title="Numéro absent"') + '>' + ico('tel') + 'Appeler</button>'
        + '<button type="button" class="od-btn od-btn--principal" data-a="modale" data-v="rappel">' + ico('rappel') + 'Rappel</button>'
        + '<button type="button" class="od-btn od-btn--second" data-a="modale" data-v="rdv">' + ico('rdv') + 'Rendez-vous</button>'
        + '<button type="button" class="od-btn od-btn--second" data-a="menu" aria-expanded="' + S.menu + '">Autres actions' + ico('bas') + '</button>'
        + (S.menu ? '<div class="menu-flottant">' + menu() + '</div>' : '') + '</div>';
      return '<div class="od-fiche-tete">' + bandeau(l) + '<div class="od-fiche-tete__ligne"><button type="button" class="od-btn od-btn--second od-btn--icone" data-a="retour" aria-label="Retour à la liste">' + ico('fleche') + '</button>'
        + '<h1 class="od-fiche-tete__nom">' + esc(l.client) + '</h1><span class="od-fiche-tete__id">#' + l.id + '</span>' + statut(l.st, l) + delai(l) + btnFicheCli(l) + act + '</div>'
        + '<p class="od-fiche-tete__meta">Univers <b>' + esc(l.univers) + '</b>' + (l.pro ? ' · Client <b>Société</b>' : '') + ' · Vendeur <b>' + esc(vendeurDe(l)) + '</b> · Site <b>' + esc(l.site || '—') + '</b> · Source <b>' + esc(l.origine) + '</b>' + (l.nomLead && sansAccent(l.nomLead).toLowerCase() !== sansAccent(l.client).toLowerCase() ? ' · Nom saisi à la source <b>' + esc(l.nomLead) + '</b>' : '') + '</p>'
        + (l.autres ? '<p class="od-fiche-tete__autres">' + ico('rappel') + '<span><b>' + (l.autres.length + 1) + ' demandes de ce client</b> regroupées sur cette ligne : ' + l.autres.map(function (a) { return esc(a.origine) + ' du ' + esc(court(a.cree)) + ' (#' + a.id + ')'; }).join(', ') + '. Clore ou rendre au Pool s\'applique à toutes.</span></p>' : '') + '</div>'
        + '<div class="fiche-grille3"><div class="fiche-col">' + carteDemande(l) + carteCoord(l) + carteBacs(l) + '</div><div class="fiche-col">' + carteDelco(l) + carteGroupe(l) + '</div><div class="fiche-col">' + journal(l) + '</div></div>';
    }
    function ficheMobile(l) {
      var corps = S.mtab === 'journal' ? journal(l) : S.mtab === 'projet' ? carteDelco(l) + carteGroupe(l) + carteBacs(l) : carteDemande(l) + carteCoord(l);
      var actif = ouvert(l) && !apercu();
      return '<div class="mfiche"><div class="od-mobile-hero"><div class="od-mobile-hero__haut"><button type="button" class="od-btn od-btn--icone" style="background:rgba(255,255,255,.16);color:#fff" data-a="retour" aria-label="Retour">' + ico('fleche') + '</button><div><p class="od-mobile-hero__nom">' + esc(l.client) + '</p><span class="od-mobile-hero__id">#' + l.id + ' · ' + esc(l.origine) + ' · ' + esc(l.univers) + (l.pro ? ' · Société' : '') + '</span></div></div>' + btnFicheCli(l)
        + '<dl class="od-mobile-hero__info"><dt>Statut</dt><dd>' + statut(l.st, l) + '</dd><dt>Délai</dt><dd>' + delai(l) + '</dd></dl>'
        + '<div class="od-onglets-hero" role="tablist">' + [['lead', 'Le lead'], ['projet', 'Le client'], ['journal', 'Journal']].map(function (t) { return '<button type="button" role="tab" data-a="mtab" data-v="' + t[0] + '" aria-selected="' + (S.mtab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div></div>'
        + '<div class="od-mobile__corps">' + corps + '</div>'
        + (actif ? '<nav class="od-barre-bas"><button type="button" class="od-barre-bas__appel" data-a="appeler" data-v="' + l.id + '"' + (l.tel ? '' : ' disabled') + '>' + ico('tel') + 'Appeler</button><button type="button" data-a="modale" data-v="rappel">' + ico('rappel') + 'Rappel</button><button type="button" data-a="menu">' + ico('plus') + 'Actions</button></nav>' : '')
        + (S.menu ? '<div class="voile-m" data-a="menu"></div><div class="feuille">' + menu().replace('<div class="od-menu" role="menu">', '<div class="od-menu" role="menu"><button type="button" class="od-menu__item" role="menuitem" data-a="modale" data-v="rdv">' + ico('rdv') + 'Rendez-vous</button>') + '</div>' : '')
        + '</div>';
    }
    function ouvrirFiche(id) {
      S.fiche = String(id); S.mtab = 'lead'; S.tout = false; S.menu = false;
      try { window.scrollTo(0, 0); } catch (e) {}
      precharger(trouve(id));
      S.ouv = {};
    }
    // 08/12 : « À savoir » et le journal sont demandés dès le survol de la ligne :
    // à l'ouverture de la fiche, ils sont souvent déjà là.
    function precharger(l) {
      if (l && l.autres) l.autres.forEach(function (a) { precharger(a); });
      if (l && !M.cx[l.id]) {
        M.cx[l.id] = null;
        M.cxEnCours = M.cxEnCours || {};
        if (M.cxEnCours[l.id]) return;
        M.cxEnCours[l.id] = 1;
        rpc('poste_lead_contexte', { p_id_lead: Number(l.id), p_id_site: null }).then(function (cx) { M.cx[l.id] = cx || {}; if (S.fiche) render(); })
          .catch(function () { M.cx[l.id] = { fil: [] }; if (S.fiche === l.id) render(); })
          .then(function () { delete M.cxEnCours[l.id]; });
      }
      if (l && !M.msg[l.id]) {
        M.msg[l.id] = 'charge';
        rpc('leads_v2_messages', { p_id_lead: Number(l.id) }).then(function (r) { return signerAudio(Array.isArray(r) ? r : []); }).then(function (r) { M.msg[l.id] = r; if (S.fiche === l.id) render(); })
          .catch(function () { M.msg[l.id] = null; });
      }
    }

    // ── Fenêtres ─────────────────────────────────────────────────────────────
    function jourPlus(h, m, plus) { var d = maintenant(); d.setDate(d.getDate() + (plus == null ? 1 : plus)); d.setHours(h, m || 0, 0, 0); return d; }
    function prochainJour(jsJour, h) { var d = maintenant(); var k = (jsJour - d.getDay() + 7) % 7 || 7; d.setDate(d.getDate() + k); d.setHours(h, 0, 0, 0); return d; }
    // Ticket #91 : rappel lointain (projet à plusieurs mois), même jour du mois à 10:00.
    function moisPlus(n) { var d = maintenant(); d.setMonth(d.getMonth() + n); d.setHours(10, 0, 0, 0); return d; }
    function CHOIX(type) {
      if (type === 'rappel') return [['Dans 2 h', function () { return new Date(maintenant().getTime() + 2 * 3600000); }], ['Demain 10:00', function () { return jourPlus(10); }], ['Demain 18:00', function () { return jourPlus(18); }], ['Lundi 10:00', function () { return prochainJour(1, 10); }], ['Dans 7 jours', function () { return jourPlus(10, 0, 7); }], ['Dans 1 mois', function () { return jourPlus(10, 0, 30); }], ['Dans 3 mois', function () { return moisPlus(3); }], ['Dans 6 mois', function () { return moisPlus(6); }]];
      return [['Demain 10:00', function () { return jourPlus(10); }], ['Demain 15:00', function () { return jourPlus(15); }], ['Samedi 10:00', function () { return prochainJour(6, 10); }], ['Lundi 11:00', function () { return prochainJour(1, 11); }]];
    }
    var OBJETS = ['RDV Vente', 'Essai', 'Estimation de reprise', 'Livraison VN', 'Livraison VO'];
    var DUREES = [['30 min', 30], ['1 h', 60], ['1 h 30', 90], ['2 h', 120]];
    var PERDU = [['pas_interesse', 'Pas intéressé'], ['concurrent', 'Acheté ailleurs'], ['injoignable', 'Injoignable'], ['doublon', 'Doublon'], ['spam', 'Demande fantaisiste'], ['autre', 'Autre']];
    var POOL = ['Pas mon univers (VN / VO)', 'Je suis absent', 'Client d\'un collègue', 'Autre'];
    var VA_LIENS = [['conjoint', 'Conjoint(e)'], ['parent', 'Parent'], ['enfant', 'Enfant'], ['societe', 'Sa société'], ['ami', 'Ami(e)'], ['autre', 'Autre'], ['aucun', 'Aucun']];
    var PM_MOTIFS = [['projet_vn', 'Projet VN'], ['projet_vo', 'Projet VO'], ['deja_suivi', 'Client déjà suivi par ce collègue'], ['absence', 'Absence'], ['autre', 'Autre']];
    function puce(nom, i, sel) { return '<button type="button" class="od-puce" data-a="' + nom + '" data-v="' + i + '" aria-pressed="' + (sel === i) + '">'; }
    function modale() {
      var m = S.modale; if (!m) return '';
      var l = trouve(S.fiche) || {}, h = '', titre = '', p = '';
      var pied = function (lib, ok, annuler) { return (m.err ? '<p class="m-err">' + esc(m.err) + '</p>' : '') + '<div class="pied"><button type="button" class="od-btn od-btn--second" data-a="' + (annuler ? 'annuler-pasjoint' : 'fermer-modale') + '"' + (m.envoi ? ' disabled' : '') + '>' + (annuler || 'Annuler') + '</button><button type="button" class="od-btn od-btn--principal" data-a="valider"' + (ok && !m.envoi ? '' : ' disabled') + '>' + (m.envoi ? 'Enregistrement…' : lib) + '</button></div>'; };
      var lab = function (t) { return '<span class="m-lab">' + t + '</span>'; };
      if (m.type === 'appel') {
        titre = m.externe ? 'Appel d\'un autre téléphone' : 'Appel par 3CX';
        p = m.externe ? 'Vous avez appelé ce client hors de One Data : notez le résultat de l\'appel.' : 'Votre poste sonne : décrochez, 3CX compose le ' + telAff(l.tel) + '. À la fin de l\'appel, notez le résultat.';
        h = '<div class="appel">' + (m.externe ? '' : '<span class="pulse">' + ico('tel') + '</span>') + '<div><b>' + esc(l.client) + '</b><span>' + esc(telAff(l.tel)) + '</span></div></div>'
          + (m.err ? '<p class="m-err">' + esc(m.err) + '</p>' : '')
          + '<div class="pied" style="justify-content:stretch"><button type="button" class="od-btn od-btn--second od-btn--grand" style="flex:1" data-a="issue" data-v="non"' + (m.envoi ? ' disabled' : '') + '>Pas joint</button><button type="button" class="od-btn od-btn--appel od-btn--grand" style="flex:1" data-a="issue" data-v="oui"' + (m.envoi ? ' disabled' : '') + '>Joint</button></div>'
          + '<div class="pied"><button type="button" class="od-btn od-btn--discret" data-a="fermer-modale">Fermer sans noter</button></div>';
      } else if (m.type === 'suite') {
        titre = 'Et maintenant ?'; p = 'Appel noté. Tant qu\'aucune suite n\'est décidée (rappel, rendez-vous, passer la main ou clôture), ' + l.client + ' reste « À rappeler » : 24 h pour le rappeler ou fixer la suite.';
        h = '<div class="pied" style="justify-content:stretch;flex-direction:column"><button type="button" class="od-btn od-btn--principal od-btn--grand" data-a="modale" data-v="rdv">' + ico('rdv') + 'Fixer un rendez-vous</button><button type="button" class="od-btn od-btn--second od-btn--grand" data-a="modale" data-v="rappel">' + ico('rappel') + 'Planifier un rappel</button><button type="button" class="od-btn od-btn--discret" data-a="fermer-modale">Décider plus tard</button></div>';
      } else if (m.type === 'avant-appel') {
        titre = 'Appelez d\'abord'; p = 'Ce lead n\'a jamais été contacté : le rappel se planifie après le premier appel, joint ou pas.';
        h = '<div class="pied"><button type="button" class="od-btn od-btn--second" data-a="fermer-modale">Fermer</button><button type="button" class="od-btn od-btn--appel" data-a="appeler" data-v="' + l.id + '"' + (l.tel ? '' : ' disabled') + '>' + ico('tel') + 'Appeler</button></div>'
          + '<div class="pied"><button type="button" class="od-btn od-btn--discret" data-a="appel-externe">Déjà appelé d\'un autre téléphone</button></div>';
      } else if (m.type === 'rappel' || m.type === 'rdv') {
        var rdv = m.type === 'rdv';
        titre = rdv ? 'Fixer un rendez-vous' : 'Planifier un rappel';
        p = m.pasJoint ? 'Pas joint : choisissez quand le rappeler.' : (rdv ? 'En concession' + (l.site ? ', ' + l.site : '') + '. Le rendez-vous part dans l\'agenda One Data et dans BACS.' : 'Le rappel apparaît dans votre liste et vos notifications à l\'heure dite.');
        h = (rdv ? lab('Objet') + '<div class="od-puces m-puces">' + OBJETS.map(function (o, i) { return puce('objet', i, m.obj) + esc(o) + '</button>'; }).join('') + '</div>' : '')
          + lab('Quand') + '<div class="od-puces m-puces">' + CHOIX(m.type).map(function (c, i) { return puce('choix', i, m.c) + esc(c[0]) + '</button>'; }).join('') + '</div>'
          + (rdv ? '' : lab('Ou une date précise, même lointaine'))
          + '<div class="m-ligne"><input id="quand" class="od-input" type="datetime-local" value="' + esc(m.quand || '') + '" aria-label="Date et heure">' + (rdv ? '<select id="duree" class="od-input" aria-label="Durée">' + DUREES.map(function (d, i) { return '<option value="' + i + '"' + ((m.duree == null ? 1 : m.duree) === i ? ' selected' : '') + '>' + d[0] + '</option>'; }).join('') + '</select>' : '') + '</div>'
          + (rdv && l.tel ? '<label class="m-case"><input type="checkbox" id="sms"' + (m.sms !== false ? ' checked' : '') + '> Prévenir le client par SMS (le message de confirmation s\'ouvre prérempli)</label>' : '')
          + lab('Commentaire') + '<textarea id="note" class="od-input" placeholder="' + (rdv ? 'Ex. vient avec sa voiture pour la reprise' : 'Ce que vous avez promis au client') + '">' + esc(m.note || '') + '</textarea>'
          // Ticket #80 : bouton toujours actif ; l'objet ou la date manquants sont dits au clic.
          + pied(rdv ? 'Valider le rendez-vous' : 'Planifier le rappel', true, m.pasJoint && preContact(l) ? 'Rappel par défaut (dans 2 h)' : null);
      } else if (m.type === 'perdu') {
        titre = 'Clôturer : perdu';
        p = l.statutLead === 'converti' ? 'Pourquoi le client ne donne-t-il pas suite ? Un compte rendu « Abandon » est écrit dans son dossier commercial, qui se ferme ; ses relances à venir sont conservées.' : 'Pourquoi le client ne donne-t-il pas suite ? Le lead se clôt aussi dans BACS.';
        h = '<div class="od-puces m-puces">' + PERDU.map(function (c, i) { return puce('choix', i, m.c) + esc(c[1]) + '</button>'; }).join('') + '</div>'
          + lab('Commentaire') + '<textarea id="note" class="od-input" placeholder="Facultatif">' + esc(m.note || '') + '</textarea>' + pied('Clôturer', m.c != null);
      } else if (m.type === 'pool') {
        // 08/12 : un lead né d'une campagne retourne dans sa campagne, pas dans le Pool
        var camp = l && l.source === 'campagne';
        titre = camp ? 'Rendre à la campagne' : 'Rendre au Pool';
        p = camp ? 'Le client retourne dans la campagne : un collègue pourra le prendre. Il quitte vos leads.' : 'Le lead retourne dans le Pool : le premier collègue disponible le prend. Le journal le suit.';
        h = lab('Pourquoi') + '<div class="od-puces m-puces">' + POOL.map(function (c, i) { return puce('choix', i, m.c) + esc(c) + '</button>'; }).join('') + '</div>' + pied(titre, m.c != null);
      } else if (m.type === 'passer') {
        titre = 'Passer la main'; p = l.client + ' · un collègue, un motif et une note de contexte. Le collègue est prévenu.';
        var cs = (m.ctx && m.ctx.collegues) || null;
        h = lab('Collègue') + (!cs ? '<p class="m-aide">Chargement de l\'équipe…</p>' : '<div class="pm-liste" role="radiogroup">' + cs.slice(0, 60).map(function (c) {
            return '<button type="button" class="pm-p" role="radio" data-a="collegue" data-v="' + c.id_user + '" aria-checked="' + (String(m.vers) === String(c.id_user)) + '"><span>' + esc(propre(c.nom)) + '</span><small>' + esc([c.role, (c.sites || []).map(function (s) { return siteNom(s.nom); }).slice(0, 2).join(', '), c.suit ? 'suit déjà ce client' : ''].filter(Boolean).join(' · ')) + '</small></button>'; }).join('') + '</div>')
          + lab('Motif') + '<div class="od-puces m-puces">' + PM_MOTIFS.map(function (c, i) { return puce('motif', i, m.motif) + esc(c[1]) + '</button>'; }).join('') + '</div>'
          + lab('Note pour le collègue (obligatoire)') + '<textarea id="note" class="od-input" placeholder="Ce qu\'il doit savoir avant d\'appeler">' + esc(m.note || '') + '</textarea>'
          + '<label class="m-case"><input type="checkbox" id="confier"' + (m.confier !== false ? ' checked' : '') + '> Lui confier le suivi : le lead passe dans sa liste</label>'
          // Ticket #69 : bouton toujours actif ; ce qui manque (collègue, motif, note) est dit au clic.
          + pied('Passer la main', true);
      } else if (m.type === 'vendu-autre') {
        titre = 'Vendu sous un autre nom'; p = l.client + ' a acheté au nom d\'un proche ou de sa société ? Choisissez la commande : le lead passe « Vendu ».';
        var vc = m.ctx;
        var vq = String(m.q || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        var vl = (vc || []).filter(function (c) { return !vq || [c.client, c.vehicule, c.vin].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').indexOf(vq) !== -1; });
        h = lab('Commande') + (!vc ? '<p class="m-aide">Chargement de vos commandes…</p>'
            : !vc.length ? '<p class="m-aide">Aucune commande gagnée de votre part sur ce site entre 60 jours avant et 90 jours après la demande.</p>'
            : (vc.length > 6 ? '<label class="pm-rech">' + ico('loupe') + '<input id="va-q" class="od-input" type="search" placeholder="Rechercher : acheteur, véhicule, VIN" value="' + esc(m.q || '') + '" aria-label="Rechercher une commande"></label>' : '')
              + '<div class="pm-liste" role="radiogroup">' + vl.slice(0, 80).map(function (c) {
                return '<button type="button" class="pm-p" role="radio" data-a="va-bdc" data-v="' + esc(c.id) + '" aria-checked="' + (String(m.bdc) === String(c.id)) + '"><span>' + esc(propre(c.client)) + (c.societe ? ' · société' : '') + '</span><small>' + esc([c.vehicule, c.le ? 'commande du ' + jm(new Date(c.le + 'T12:00:00')) : ''].filter(Boolean).join(' · ')) + '</small></button>'; }).join('')
              + (!vl.length ? '<p class="m-aide">Aucune commande ne correspond.</p>' : '') + '</div>')
          + lab('L\'acheteur est') + '<div class="od-puces m-puces">' + VA_LIENS.map(function (c, i) { return puce('va-lien', i, m.lien) + esc(c[1]) + '</button>'; }).join('') + '</div>'
          + '<p class="m-aide">Le lien est aussi ajouté à l\'entourage du client (sauf « Sa société » et « Aucun »). Votre chef des ventes peut annuler.</p>'
          + pied('Passer en vendu', m.bdc != null && m.lien != null);
      } else if (m.type === 'vendu-annuler') {
        var vd = l.venteDecl || {};
        titre = 'Annuler « vendu sous un autre nom »'; p = l.client + ' est rattaché à la commande de ' + propre(vd.acheteur || 'un autre client') + '. Le lead redevient ouvert.';
        h = pied('Annuler le rattachement', true);
      } else if (m.type === 'attribuer') {
        titre = 'Attribuer à'; p = (m.client ? m.client + ' · ' : '') + (m.rap ? 'le client devient un lead du vendeur, prévenu par notification, e-mail et sur son téléphone. Premier appel dans l\'heure, sinon il retourne dans la campagne.' : 'le vendeur reçoit le lead et le délai de premier appel démarre.');
        h = '<label class="pm-rech">' + ico('loupe') + '<input id="pm-q" class="od-input" type="search" placeholder="Rechercher un vendeur" value="' + esc(m.q || '') + '" aria-label="Rechercher un vendeur"></label>'
          + (!m.ctx ? '<p class="m-aide">Chargement des vendeurs…</p>' : '<div class="pm-liste pm-liste--groupes" role="radiogroup">' + listeAttribution(m) + '</div>')
          + pied('Attribuer', m.vers != null);
      }
      return '<div class="voile-m" data-a="fermer-modale"></div><div class="od-modale" role="dialog" aria-modal="true" aria-label="' + esc(titre) + '"><h2>' + esc(titre) + '</h2>' + (p ? '<p>' + esc(p) + '</p>' : '') + h + '</div>';
    }
    // Vendeurs à qui attribuer : par site (celui du lead d'abord), puis VN / VO, puis par nom.
    var TYPES = [['VN', 'VN'], ['VO', 'VO'], ['VNVO', 'VN et VO'], ['', 'Autres']];
    function listeAttribution(m) {
      var q = sansAccent(String(m.q || '').toLowerCase().trim()), cs = (m.ctx && m.ctx.collegues) || [];
      var parSite = {};
      cs.forEach(function (c) {
        var noms = m.noms[c.id_user] || {}, nom = propre(noms.nom) || propre(String(c.nom || '').split(' ').slice(1).join(' ')) || propre(c.nom);
        var prenom = propre(noms.prenom) || propre(String(c.nom || '').split(' ')[0]);
        if (q && sansAccent((prenom + ' ' + nom).toLowerCase()).indexOf(q) === -1) return;
        var t = String(c.vn_vo || '').toUpperCase().replace(/[^A-Z]/g, ''); if (['VN', 'VO', 'VNVO'].indexOf(t) === -1) t = '';
        (c.sites || [{ id: 0, nom: 'Sans site' }]).forEach(function (st) {
          var g = parSite[st.id] || (parSite[st.id] = { id: String(st.id), nom: siteNom(st.nom), gens: [] });
          g.gens.push({ id: c.id_user, nom: nom, prenom: prenom, type: t, role: c.role, suit: c.suit, chef: st.chef });
        });
      });
      var ordre = Object.keys(parSite).map(function (k) { return parSite[k]; }).sort(function (a, b) {
        if (a.id === String(m.site)) return -1; if (b.id === String(m.site)) return 1; return a.nom.localeCompare(b.nom);
      });
      if (!ordre.length) return '<p class="m-aide" style="padding:10px 12px">Aucun vendeur ne correspond.</p>';
      return ordre.map(function (g) {
        return '<div class="pm-g">' + esc(g.nom) + (g.id === String(m.site) ? ' <small>site du lead</small>' : '') + '</div>'
          + TYPES.map(function (t) {
            var gens = g.gens.filter(function (x) { return x.type === t[0]; }).sort(function (a, b) { return a.nom.localeCompare(b.nom) || a.prenom.localeCompare(b.prenom); });
            if (!gens.length) return '';
            return '<div class="pm-sg">' + t[1] + '</div>' + gens.map(function (c) {
              return '<button type="button" class="pm-p" role="radio" data-a="collegue" data-v="' + c.id + '" aria-checked="' + (String(m.vers) === String(c.id)) + '"><span><b>' + esc(c.nom) + '</b> ' + esc(c.prenom) + '</span><small>' + esc([c.chef || /chef/i.test(c.role || '') ? 'Chef des ventes' : '', c.suit ? 'suit déjà ce client' : ''].filter(Boolean).join(' · ')) + '</small></button>';
            }).join('');
          }).join('');
      }).join('');
    }
    // 08/12 : le chef attribue aussi un client de campagne : campagne_attribuer.
    function ouvrirAttribution(idLead, idRap) {
      var o = idRap ? (M.camp.filter(function (x) { return String(x.id_rapport) === String(idRap); })[0] || {})
        : (M.pool.filter(function (x) { return String(x.id_lead) === String(idLead); })[0] || {});
      var m = S.modale = { type: 'attribuer', lead: idLead, rap: idRap || null, vers: null, site: o.id_site, client: propre(idRap ? o.client_nom : o.nom) || '', noms: {}, q: '' };
      (idRap ? rpc('passer_main_contexte', { p_id_client: o.id_client != null ? Number(o.id_client) : null, p_id_lead: null, p_id_rapport: null })
        : rpc('passer_main_contexte', { p_id_client: null, p_id_lead: Number(idLead), p_id_rapport: null })).then(function (c) {
        m.ctx = c || { collegues: [] };
        var ids = (m.ctx.collegues || []).map(function (x) { return x.id_user; });
        if (!ids.length) return;
        return sb.from('USER').select('ID_User,prenom,nom').in('ID_User', ids).then(function (r) {
          ((r && r.data) || []).forEach(function (u) { m.noms[u.ID_User] = { prenom: u.prenom, nom: u.nom }; });
        });
      }).catch(function (e) { m.err = messageErreur(e); m.ctx = m.ctx || { collegues: [] }; })
        .then(function () { if (S.modale === m) render(); });
    }
    function garderSaisie() {
      var m = S.modale; if (!m) return;
      var g = function (id) { return root.querySelector('#' + id); };
      if (g('note')) m.note = g('note').value;
      if (g('quand')) m.quand = g('quand').value;
      if (g('sms')) m.sms = g('sms').checked;
      if (g('confier')) m.confier = g('confier').checked;
      if (g('duree')) m.duree = Number(g('duree').value);
    }
    function apres(msg, garderFiche) {
      S.modale = null; S.menu = false;
      if (!garderFiche) S.fiche = null;
      if (msg) toast(msg);
      var id = S.fiche; if (id) { delete M.cx[id]; delete M.msg[id]; }
      return rafraichir().then(function () { if (S.fiche && !trouve(S.fiche)) S.fiche = null; if (S.fiche) ouvrirFiche(S.fiche); render(); });
    }
    function echec(e) { if (S.modale) { S.modale.envoi = false; S.modale.err = messageErreur(e); render(); } else toast(messageErreur(e), true); }
    function valider() {
      garderSaisie();
      var m = S.modale, l = trouve(S.fiche), note = (m.note || '').trim() || null;
      if (!m || m.envoi) return;
      // Ticket #57 : la note est exigée par passer_main ; on le dit avant l'envoi, curseur dans le champ.
      if (m.type === 'passer' && (m.vers == null || m.motif == null)) {
        m.err = m.vers == null ? 'Choisissez le collègue à qui passer la main.' : 'Choisissez un motif (Projet VN, Projet VO, Absence…).';
        render(); return;
      }
      if (m.type === 'passer' && (note || '').length < 5) {
        m.err = 'Écrivez une note pour votre collègue (quelques mots sur le besoin du client) : elle est obligatoire pour passer la main.';
        render(); var tn = root.querySelector('#note'); if (tn) try { tn.focus(); } catch (e) {}
        return;
      }
      if ((m.type === 'rdv' && m.obj == null) || ((m.type === 'rdv' || m.type === 'rappel') && (!m.quand || isNaN(new Date(m.quand).getTime())))) {
        m.err = m.type === 'rdv' && m.obj == null ? 'Choisissez l\'objet du rendez-vous (RDV Vente, Essai…).' : 'Choisissez quand : un créneau proposé, ou une date et une heure complètes.';
        render(); return;
      }
      m.envoi = true; m.err = null; render();
      if (m.type === 'rappel') {
        var d = new Date(m.quand);
        var p = preContact(l)
          ? rpc('poste_resultat', { p_id_lead: Number(l.id), p_resultat: 'pas_joint', p_note: note, p_rappel_le: d.toISOString() })
          : rpc('leads_v2_rappel', { p_id_lead: Number(l.id), p_le: sqlLocal(d), p_note: note });
        return p.then(function (r) { if (r && r.ok === false) throw new Error(r.motif || 'Refusé'); return apres('Rappel planifié ' + quand(d), true); }).catch(echec);
      }
      if (m.type === 'rdv') {
        var deb = new Date(m.quand), fin = new Date(deb.getTime() + DUREES[m.duree == null ? 1 : m.duree][1] * 60000), objet = OBJETS[m.obj];
        var avant = preContact(l) ? rpc('poste_resultat', { p_id_lead: Number(l.id), p_resultat: 'joint_rdv', p_note: note, p_rappel_le: null }) : Promise.resolve();
        return avant.then(function () {
          return rpc('lead_rdv_creer', { p_id_lead: Number(l.id), p_start: sqlLocal(deb), p_end: sqlLocal(fin), p_sujet: objet, p_commentaire: note, p_invites: null });
        }).then(function () {
          if (m.sms && l.tel) ouvrirSms(l, 'Bonjour, ' + (M.nom.split(' ')[0] || 'votre conseiller') + (l.site ? ' de ' + l.site : '') + '. Je vous confirme notre rendez-vous ' + quand(deb).replace("aujourd'hui", "aujourd'hui à").replace('demain', 'demain à') + ' (' + objet.toLowerCase() + '). À bientôt.');
          return apres('Rendez-vous fixé ' + quand(deb), true);
        }).catch(echec);
      }
      if (m.type === 'perdu') {
        return idsDe(l).reduce(function (pr, id) { return pr.then(function () { return rpc('leads_v2_clore', { p_id_lead: Number(id), p_motif: PERDU[m.c][0], p_note: note }).then(function (r) { if (r && r.ok === false) throw new Error(r.motif || 'Refusé'); }); }); }, Promise.resolve())
          .then(function () { return apres(l.autres ? 'Dossier clôturé : perdu (' + (l.autres.length + 1) + ' demandes)' : 'Lead clôturé : perdu'); }).catch(echec);
      }
      if (m.type === 'pool') {
        return idsDe(l).reduce(function (pr, id) { return pr.then(function () { return rpc('poste_rendre', { p_id_lead: Number(id), p_motif: POOL[m.c] }).then(function (r) { if (r && r.ok === false) throw new Error(r.motif || 'Refusé'); }); }); }, Promise.resolve())
          .then(function () { return apres(l.client + (l.source === 'campagne' ? ' est rendu à la campagne' : ' est rendu au Pool')); }).catch(echec);
      }
      if (m.type === 'vendu-autre') {
        var vc2 = (m.ctx || []).filter(function (x) { return String(x.id) === String(m.bdc); })[0] || {};
        return rpc('lead_vente_declarer', { p_id_lead: Number(l.id), p_id_propale_bdc: Number(m.bdc), p_lien: VA_LIENS[m.lien][0] })
          .then(function (r) { if (r && r.ok === false) throw new Error(r.motif || 'Refusé'); return apres(l.client + ' : vendu sous le nom de ' + propre(vc2.client || 'un autre client')); }).catch(echec);
      }
      if (m.type === 'vendu-annuler') {
        return rpc('lead_vente_annuler', { p_id_lead: Number(l.id) })
          .then(function (r) { if (r && r.ok === false) throw new Error(r.motif || 'Refusé'); return apres('Rattachement annulé : le lead redevient ouvert', true); }).catch(echec);
      }
      if (m.type === 'passer') {
        var c = m.ctx || {};
        return rpc('passer_main', { p_id_vers: Number(m.vers), p_id_client: c.client != null ? Number(c.client) : (l.idClient != null ? Number(l.idClient) : null),
          p_id_leads: [Number(l.id)], p_confier: m.confier !== false, p_motif: PM_MOTIFS[m.motif][0], p_note: note, p_id_rapports: null })
          .then(function (r) { if (r && r.ok === false) throw new Error(r.motif || r.message || 'Refusé'); var qui = ((c.collegues || []).filter(function (x) { return String(x.id_user) === String(m.vers); })[0] || {}).nom;
            var confie = r && r.confies != null ? r.confies > 0 : m.confier !== false;
            return apres(confie ? 'Suivi confié à ' + propre(qui || 'votre collègue') : propre(qui || 'Votre collègue') + ' est invité sur ce client', !confie); }).catch(echec);
      }
      if (m.type === 'attribuer' && m.rap) {
        return rpc('campagne_attribuer', { p_id_rapport: Number(m.rap), p_id_user: Number(m.vers) }).then(function (r) {
          if (r && r.ok === false) throw new Error(r.motif || 'Refusé');
          S.ouvert = 'camp'; return apres(propre((r && r.vers_nom) || 'Le vendeur') + ' a le client dans ses leads et en est prévenu');
        }).catch(echec);
      }
      if (m.type === 'attribuer') {
        return rpc('poste_attribuer', { p_id_lead: Number(m.lead), p_id_user: Number(m.vers) }).then(function (r) { if (r && r.ok === false) throw new Error(r.motif || 'Refusé'); S.ouvert = 'pool'; return apres('Lead attribué'); }).catch(echec);
      }
      m.envoi = false;
    }

    // ── Canaux (modules existants de One Data) ───────────────────────────────
    function cible(nom) { var c = [FW, window]; try { c.push(window.parent, window.top); } catch (e) {} for (var i = 0; i < c.length; i++) { try { if (c[i] && c[i][nom]) return c[i][nom]; } catch (e) {} } return null; }
    // 15/12 : les fenêtres SMS et WhatsApp nomment le client avec NOM / PRENOM
    // (et idmultivu = 1 pour une société). Sans eux, leur en-tête affichait
    // « Client » et un « ? » à la place des initiales.
    function clientCanal(l) {
      var mots = String(l.client || '').trim().split(/\s+/).filter(Boolean);
      var nom = l.pro || mots.length < 2 ? mots.join(' ') : mots[mots.length - 1];
      var prenom = l.pro || mots.length < 2 ? '' : mots.slice(0, -1).join(' ');
      return { IDVu: l.idClient, TEl_MOB: l.tel, EMAIL: l.mail, nom: l.client, prenom: '', NOM: nom, PRENOM: prenom, idmultivu: l.pro ? 1 : 0 };
    }
    function ouvrirSms(l, texte) { var s = cible('__SMS_UI__'); if (s && s.open) s.open({ client: clientCanal(l), text: texte || '' }); else toast('Module SMS indisponible ici.', true); }
    function canalOuvrir(l, k) {
      try {
        if (k === 'sms') return ouvrirSms(l);
        if (k === 'wa') { var w = cible('__WA_UI__'); if (w && w.open) return w.open({ client: clientCanal(l) }); return toast('Module WhatsApp indisponible ici.', true); }
        if (k === 'mail') { var e = cible('__EMAIL_UI__'); if (e && e.open) return e.open({ mode: 'new', client: clientCanal(l) }); FW.open('mailto:' + l.mail, '_blank'); }
      } catch (er) { toast('Canal indisponible : ' + messageErreur(er), true); }
    }
    function lancerAppel(l) {
      var num = normTel(l.tel);
      if (!num) { toast('Numéro absent : ajoutez-le sur la fiche client pour appeler.', true); return false; }
      if (window.OD && typeof OD.peut === 'function' && !OD.peut('appel')) { toast('L\'appel n\'est pas ouvert sur votre compte.', true); return false; }
      var cx = cible('OD3CX');
      if (cx && typeof cx.appeler === 'function') { cx.appeler(num, { nom: l.client, idvu: l.idClient }); return true; }
      var v = cible('__VOIP_UI__');
      if (v && v.call) { v.call(l.tel, clientCanal(l)); return true; }
      try { FW.open('tel:' + num, '_self'); } catch (e) {}
      return true;
    }
    function ficheClient(l) {
      if (!l || !l.idClient) return;
      try { wwLib.wwVariable.updateValue('55490583-c88b-4748-916e-4d203db07742', { IDVu: Number(l.idClient) }); } catch (e) {}
      try { FW.__odFicheTab = 0; } catch (e) {}
      try { wwLib.goTo('/fr/fiche-client'); return; } catch (e) {}
      try { FW.open('/fr/fiche-client', '_blank'); } catch (e) {}
    }

    // ── Rendu ────────────────────────────────────────────────────────────────
    function corps() {
      if (S.charge) return bascule() + '<div class="chargement">Chargement…</div>';
      if (S.vue === 'direction') return bascule() + (S.erreur ? '<div class="erreur-bandeau">' + esc(S.erreur) + '</div>' : vuePilotage());
      if (S.erreur) return '<div class="erreur-bandeau">' + esc(S.erreur) + ' <button type="button" class="od-btn od-btn--second" data-a="recharger">Réessayer</button></div>';
      var l = S.fiche && trouve(S.fiche);
      if (l) return fiche(l);
      if (S.tab === 'rdv') return bascule() + vueRdv();
      if (S.tab === 'rechercher') return bascule() + vueRecherche();
      if (S.tab === 'historique') return bascule() + vueHistorique();
      return bascule() + vueLeads();
    }
    // Hauteur des barres fixes de l'application (barre du haut, recherche) : le panneau
    // de file s'ouvre dessous, pas derrière.
    function hautBarres() {
      var doc = root.ownerDocument, win = doc.defaultView, x = Math.round(win.innerWidth / 2), y = 1, garde = 0;
      while (y < 320 && garde++ < 8) {
        var e = doc.elementFromPoint(x, y), fixe = null;
        for (var n = e; n && n !== doc.body && n !== doc.documentElement; n = n.parentElement) {
          if (root.contains(n)) break;
          var pos = win.getComputedStyle(n).position;
          if (pos === 'fixed' || pos === 'sticky') { fixe = n; }
        }
        if (!fixe) break;
        var b = fixe.getBoundingClientRect().bottom;
        if (b <= y) break;
        y = Math.ceil(b) + 1;
      }
      return y > 1 ? y : 0;
    }
    function render() {
      var act = document.activeElement, focusQ = act && (act.id === 'q' || act.id === 'pm-q' || act.id === 'va-q' || act.id === 'hq' || act.id === 'cfq') && root.contains(act) ? act.id : null, pos = focusQ ? act.selectionStart : 0;
      var l = S.fiche && trouve(S.fiche);
      if (l && mobile()) root.innerHTML = ficheMobile(l) + modale();
      else if (S.vue === 'direction') root.innerHTML = '<div class="shell shell--plein"><main class="page">' + corps() + '</main></div>' + modale();
      else root.innerHTML = '<div class="shell"><div class="colg">' + files() + '</div><main class="page">' + corps() + '</main></div>' + panneau() + modale();
      if (focusQ) { var q = root.querySelector('#' + focusQ); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (e) {} } }
      var pan = root.querySelector('.od-panneau'), voile = root.querySelector('.voile');
      if (pan) {
        pan.style.visibility = 'hidden'; if (voile) voile.style.visibility = 'hidden';
        var hb = hautBarres();
        pan.style.top = (hb + 12) + 'px'; pan.style.visibility = ''; if (voile) voile.style.visibility = '';
      }
    }

    // ── Gestes ───────────────────────────────────────────────────────────────
    root.addEventListener('click', function (e) {
      var el = e.target.closest('[data-a]'); if (!el || !root.contains(el) || el.disabled) return;
      var a = el.getAttribute('data-a'), v = el.getAttribute('data-v'), l = S.fiche && trouve(S.fiche);
      if (a !== 'menu' && !el.closest('.od-menu')) S.menu = false;
      if (S.ms && !el.closest('.ms')) { S.ms = null; render(); }
      if (a === 'ms') { S.ms = S.ms === v ? null : v; render(); return; }
      if (a === 'ms-tous' || a === 'ms-aucun' || a === 'ms-opt') {
        var hh = H(), mk = a === 'ms-opt' ? v.slice(0, v.indexOf('|')) : v, mv = a === 'ms-opt' ? v.slice(v.indexOf('|') + 1) : null;
        if (a === 'ms-tous') hh[mk] = null;
        else if (a === 'ms-aucun') hh[mk] = [];
        else {
          var tousIds = Array.prototype.map.call(el.closest('.ms-pop').querySelectorAll('[data-a=ms-opt]'), function (b) { var x = b.getAttribute('data-v'); return x.slice(x.indexOf('|') + 1); });
          var c = hh[mk] == null ? tousIds.slice() : hh[mk].slice(), i = c.indexOf(mv);
          if (i === -1) c.push(mv); else c.splice(i, 1);
          hh[mk] = c.length === tousIds.length ? null : c;
        }
        render(); return;
      }
      if (a === 'tab') { S.tab = v; S.fiche = null; if (v === 'historique' && !H().rows) chargerHisto(); }
      else if (a === 'hist-dp') {
        var auj3 = new Date(), max3 = auj3.getFullYear() + '-' + d2(auj3.getMonth() + 1) + '-' + d2(auj3.getDate());
        DP.ouvrir(el, H().du, function (deb, fin) {
          if ((new Date(fin) - new Date(deb)) / 86400000 > 400) { toast('Choisissez une période de 400 jours au plus.', true); return; }
          H().du = deb; H().au = fin; chargerHisto();
        }, { max: max3 });
        return;
      }
      else if (a === 'hist-p') { var hp = v.split('|'); H().du = hp[0]; H().au = hp[1]; chargerHisto(); return; }
      else if (a === 'hist-open') {
        var hl = trouve(v);
        if (hl) { S.fiche = hl.id; S.mtab = 'lead'; }
        else { var hx = (H().rows || []).filter(function (x) { return String(x.id_lead) === String(v); })[0]; if (hx && hx.id_client) ficheClient({ idClient: hx.id_client }); return; }
      }
      else if (a === 'filtre') basculeF(v);
      else if (a === 'fiche') ouvrirFiche(v);
      else if (a === 'retour') { S.fiche = null; S.menu = false; stopEcoute(); }
      else if (a === 'file') S.ouvert = v;
      else if (a === 'cf-seg') S.cf.seg = v;
      else if (a === 'pf') S.pf = v;
      else if (a === 'cf-prisme') S.cf.prisme = !S.cf.prisme;
      else if (a === 'fermer-file') S.ouvert = null;
      else if (a === 'recharger') { tout(); return; }
      else if (a === 'vue') { if (S.vue === v) return; S.vue = v; S.fiche = null; S.ouvert = null; unF('tous'); S.tab = 'leads'; S.vend = null; tout(); return; }
      else if (a === 'prevenir') { el.disabled = true; prevenir(v).then(function () { el.disabled = false; }); return; }
      else if (a === 'vend') { S.vend = v || null; unF('tous'); }
      else if (a === 'vend-f') {
        var pv = v.split('|'); S.vend = pv[0] || null; unF(pv[1]); S.tab = 'leads'; S.fiche = null;
        render();
        var cibleL = root.querySelector('.resume'); if (cibleL) { try { cibleL.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (er) {} }
        return;
      }
      else if (a === 'dp') {
        var auj2 = new Date(), max = auj2.getFullYear() + '-' + d2(auj2.getMonth() + 1) + '-' + d2(auj2.getDate());
        DP.ouvrir(el, S.du, function (deb, fin) {
          if ((new Date(fin) - new Date(deb)) / 86400000 > 400) { toast('Choisissez une période de 400 jours au plus.', true); return; }
          S.du = deb; S.au = fin; S.siteOuvert = null; tout();
        }, { max: max });
        return;
      }
      else if (a === 'periode') { var pp = v.split('|'); S.du = pp[0]; S.au = pp[1]; S.siteOuvert = null; tout(); return; }
      else if (a === 'site') S.siteOuvert = S.siteOuvert === v ? null : v;
      else if (a === 'prendre') {
        var p = v.split(':'), src = p[0], id = p.slice(1).join(':');
        el.disabled = true;
        var q = src === 'pool' ? rpc('poste_prendre', { p_id_lead: Number(id) }) : src === 'cong' ? rpc('poste_congelateur_prendre', { p_sf: id }) : rpc('campagne_prendre', { p_id_rapport: Number(id) });
        q.then(function (r) {
          if (r && r.ok === false) throw new Error(r.motif || r.message || 'Déjà pris par un collègue');
          // 08/12 : un client de campagne pris devient un lead de « Mes leads » (premier appel dans l'heure)
          S.ouvert = null;
          var nid = r && (r.id_lead || (src === 'pool' ? id : null));
          return apres(src === 'camp' ? 'Client à vous : premier appel dans l\'heure (sinon il retourne dans la campagne)' : 'Lead à vous : premier appel dans l\'heure', false).then(function () { if (nid && trouve(nid)) { ouvrirFiche(nid); render(); } });
        }).catch(function (er) { toast(messageErreur(er), true); rafraichir(); });
        return;
      }
      else if (a === 'attribuer') ouvrirAttribution(v);
      else if (a === 'attribuer-camp') ouvrirAttribution(null, v);
      else if (a === 'appeler') {
        e.stopPropagation();
        var la = trouve(v); if (!la) return;
        if (S.fiche !== la.id) ouvrirFiche(la.id);
        if (lancerAppel(la)) S.modale = { type: 'appel' };
      }
      else if (a === 'appel-externe') S.modale = { type: 'appel', externe: true };
      else if (a === 'issue') {
        var joint = v === 'oui', m0 = S.modale;
        if (!joint) { S.modale = { type: 'rappel', c: 2, pasJoint: true, quand: isoLocal(jourPlus(18)) }; }
        else if (preContact(l)) {
          m0.envoi = true; render();
          rpc('poste_resultat', { p_id_lead: Number(l.id), p_resultat: 'joint', p_note: null, p_rappel_le: null })
            .then(function (r) { if (r && r.ok === false) throw new Error(r.motif || 'Refusé'); delete M.cx[l.id]; return rafraichir(); })
            .then(function () { S.modale = { type: 'suite' }; ouvrirFiche(l.id); render(); })
            .catch(echec);
          return;
        } else S.modale = { type: 'suite' };
      }
      else if (a === 'annuler-pasjoint') {
        // Avant le premier contact : le « pas joint » se note quand même, rappel dans 2 h.
        S.modale.envoi = true; render();
        rpc('poste_resultat', { p_id_lead: Number(l.id), p_resultat: 'pas_joint', p_note: null, p_rappel_le: null })
          .then(function () { return apres('Pas joint noté : rappel dans 2 h', true); }).catch(echec);
        return;
      }
      else if (a === 'modale') {
        S.menu = false;
        if (v === 'rappel' && l && preContact(l) && !(S.modale && S.modale.type === 'suite')) S.modale = { type: 'avant-appel' };
        else S.modale = { type: v, c: null };
        if (v === 'vendu-autre' && l) {
          var mv = S.modale;
          rpc('lead_vente_candidats', { p_id_lead: Number(l.id) }).then(function (c) { mv.ctx = c || []; if (S.modale === mv) render(); }).catch(echec);
        }
        if (v === 'passer' && l) {
          var mm = S.modale;
          rpc('passer_main_contexte', { p_id_client: l.idClient != null ? Number(l.idClient) : null, p_id_lead: Number(l.id), p_id_rapport: null })
            .then(function (c) { mm.ctx = c || {}; if (S.modale === mm) render(); }).catch(echec);
        }
      }
      else if (a === 'choix') { garderSaisie(); S.modale.c = Number(v); S.modale.err = null; if (S.modale.type === 'rappel' || S.modale.type === 'rdv') S.modale.quand = isoLocal(CHOIX(S.modale.type)[Number(v)][1]()); }
      else if (a === 'objet') { garderSaisie(); S.modale.obj = Number(v); S.modale.err = null; }
      else if (a === 'motif') { garderSaisie(); S.modale.motif = Number(v); S.modale.err = null; }
      else if (a === 'va-bdc') { garderSaisie(); S.modale.bdc = v; S.modale.err = null; }
      else if (a === 'va-lien') { garderSaisie(); S.modale.lien = Number(v); S.modale.err = null; }
      else if (a === 'collegue') { garderSaisie(); S.modale.vers = v; S.modale.err = null; }
      else if (a === 'valider') { valider(); return; }
      else if (a === 'fermer-modale') { if (S.modale && S.modale.envoi) return; S.modale = null; }
      else if (a === 'menu') S.menu = !S.menu;
      else if (a === 'tout') S.tout = !S.tout;
      else if (a === 'tri') { var t0 = S.tri || { k: 'delai', desc: false }; S.tri = t0.k === v ? { k: v, desc: !t0.desc } : { k: v, desc: v === 'contacts' }; }
      else if (a === 'ech') { S.ouv = S.ouv || {}; S.ouv[v] = !S.ouv[v]; }
      else if (a === 'com') { S.com = S.com || {}; S.com[v] = !S.com[v]; }
      else if (a === 'ecoute') { ecouter(v); return; }
      else if (a === 'mtab') S.mtab = v;
      else if (a === 'canal') { if (l) canalOuvrir(l, v); }
      else if (a === 'fiche-client') { ficheClient(l); }
      else if (a === 'bacs') { var u = l && urlBacs(l.prop); if (u) { try { FW.open(u, '_blank', 'noopener'); } catch (er) {} } }
      render();
    });
    root.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-a]')) { e.preventDefault(); e.target.click(); }
    });
    var survol = null;
    root.addEventListener('pointerover', function (e) {
      var r = e.target.closest && e.target.closest('.od-ligne[data-a="fiche"], .od-carte-lead[data-a="fiche"]');
      if (!r || S.fiche) return;
      clearTimeout(survol);
      survol = setTimeout(function () { precharger(trouve(r.getAttribute('data-v'))); }, 150);
    });
    root.addEventListener('input', function (e) {
      if (e.target.id === 'q') { S.q = e.target.value; render(); }
      if (e.target.id === 'pm-q' && S.modale) { S.modale.q = e.target.value; render(); }
      if (e.target.id === 'va-q' && S.modale) { S.modale.q = e.target.value; render(); }
      if (e.target.id === 'hq') { H().q = e.target.value; render(); }
      if (e.target.id === 'cfq' && S.cf) { S.cf.q = e.target.value; render(); }
    });
    root.addEventListener('change', function (e) {
      if (e.target.id === 'quand' && S.modale) { garderSaisie(); S.modale.err = null; render(); }
      if (e.target.id === 'cfmod' && S.cf) { S.cf.mod = e.target.value; render(); }
      if (e.target.id === 'cftri' && S.cf) { S.cf.tri = e.target.value; render(); }
      if (e.target.id === 'perim') { S.sel = e.target.value ? e.target.value.split(',').map(Number) : null; S.vend = null; unF('tous'); S.fiche = null; S.siteOuvert = null; tout(); }
    });
    function echap(e) {
      if (e.key !== 'Escape' || !root.isConnected) return;
      if (S.ms) S.ms = null; else if (S.modale && !S.modale.envoi) S.modale = null; else if (S.menu) S.menu = false; else if (S.ouvert) S.ouvert = null; else return;
      render();
    }
    document.addEventListener('keydown', echap);
    document.addEventListener('click', function (e) { if (S.ms && root.isConnected && !(e.target.closest && e.target.closest('.ms'))) { S.ms = null; render(); } });
    var etaitMobile = mobile();
    function redim() { var m = mobile(); if (m !== etaitMobile) { etaitMobile = m; render(); } }
    window.addEventListener('resize', redim);
    // Les délais tournent : rendu chaque minute, nouvelles données toutes les 2 minutes.
    var tic = 0;
    var minuteur = setInterval(function () {
      if (!root.isConnected) { clearInterval(minuteur); document.removeEventListener('keydown', echap); window.removeEventListener('resize', redim); return; }
      if (S.modale || S.menu) return;
      tic++;
      if (tic % 2 === 0) rafraichir(); else render();
    }, 60000);

    demarrer();
    return { demonter: function () { clearInterval(minuteur); document.removeEventListener('keydown', echap); window.removeEventListener('resize', redim); root.remove(); } };
  }

  if (window.OD && typeof OD.define === 'function') {
    OD.define('leads', { mount: function (el, ctx) { return monter(el, ctx); } });
  }
  window.ODLeads = { monter: monter };
})();
