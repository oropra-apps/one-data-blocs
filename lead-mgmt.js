// ============================================================================
//  LEAD MANAGEMENT — module One Data (OD.define 'lead-mgmt')
//  VERSION TEAM COLIN (v147) — déploiement CIBLÉ (publish-targets :
//  v147 (07/12/2026) : bascule vers le nouveau lead management (module 'leads')
//    quand l'interrupteur leads_v2 du tenant est allumé pour l'utilisateur :
//    vendeurs, chefs des ventes et direction des sites concernés. Éteint, rien
//    ne change. Plateau, supervision et poste opérateur restent ici ;
//    #ancien-lead dans l'adresse rouvre l'écran actuel. Mise en service site par
//    site : seul un utilisateur dont TOUS les sites sont basculés bascule ;
//    les autres (direction, vendeurs multi-sites) ouvrent le nouvel écran,
//    limité aux sites basculés, avec #nouveau-lead.
//  v146 (07/12/2026) : PLATEAU, ticket #50. À l'étape « Qualifié », choix
//    Client : Particulier / Société, présélectionné sur la détection BACS.
//    Un choix différent de la détection est enregistré (plateau_clientele_forcer)
//    avant le transfert : la clientèle forcée passe avant la détection partout
//    (orientation part / pro, ex. Adrien = pros seulement à L'Haÿ).
//  v145 (01/12/2026) : « En souffrance » : sur chaque vendeur, le dernier
//    e-mail « Prévenir » envoyé par le chef (« e-mail envoyé aujourd'hui à
//    18:01 · 3 envois aujourd'hui »), lu dans sa boîte. Demande de J. Faugeras.
//  v144 (01/12/2026) : « Prévenir » : l'e-mail est envoyé par la base
//    (pg_net -> email-send), plus par le navigateur.
//  v143 (01/12/2026) : « Prévenir » (leads en souffrance) : en plus de la
//    notification One Data, e-mail lisible envoyé depuis la boîte du chef
//    (tableau des leads, bouton « Ouvrir mes leads ») et notification sur le
//    téléphone du vendeur (appli installée). SQL poste_prevenir_vendeur.
//  v142 (30/11/2026) : RELANCES lisibles. Le libellé des leads « pas joint »
//    donne la relance en clair : « relance le lun. 30/11 à 14:00 · pas joint
//    ×1 » (accueil, À rappeler, Relances). Onglet Relances : le jour et
//    l'heure de la relance en grand dans la colonne de gauche (tmRelance),
//    créneau manqué signalé dessous. Bâtie sur la v141 (agent/ticket-35 @97cbac8).
//  v135 (26/11/2026) : CAMPAGNES — indicateurs d'avancement ALIGNÉS sur ceux
//    de l'avancement des outils de relance (URL) : à prendre, pris sans
//    résultat noté, traités (%), RDV pris, à rappeler, messagerie, sans suite,
//    commandes après relance, relances effectuées, mes clients. Calcul côté
//    base : RPC campagne_avancement (même lecture des comptes rendus que le
//    suivi de l'outil URL). Barre et onglets : % de la campagne traitée.
//    (Bâtie sur la v134 « Passer la main », branche agent/passer-la-main @13dc8cd.)
//  v134 (26/11/2026) : « Passer la main » dans la fiche d'un lead (vendeur
//    propriétaire) : inviter un collègue du site avec une note, et lui confier
//    le suivi (le lead passe dans sa file, propriétaire BACS mis à jour). Le
//    vendeur qui confie n'est pas crédité de la vente. Demande de J. Faugeras.
//  v133 (25/11/2026) : CAMPAGNES — plus de liseré vert à gauche des clients
//    PRISME : dans One Data, le liseré gauche dit l'univers (vert = VN, jaune
//    = VO) ; sur une campagne VO il se lisait « VN ». PRISME reste signalé par
//    son badge et sa ligne d'explication.
//  v132 (25/11/2026) : CAMPAGNES — délai de traitement d'UNE HEURE (règle
//    d'Antoine) : un client pris en libre-service et non traité dans l'heure
//    est rendu automatiquement (base : campagne_prise + cron
//    campagne_retour_auto toutes les 5 min). À l'écran : échéance sur chaque
//    client « À relancer par vous » (« à traiter avant 18:32 », orange sous
//    15 min) et dans le panneau ; message à la prise ; règle rappelée en tête.
//    RPC campagne_echeances (les clients répartis par un chef n'ont pas de délai).
//  v131 (25/11/2026) : APERÇU VENDEUR (chef « voir l'écran de… ») — l'onglet
//    Campagnes y apparaît : campagnes du ou des sites du vendeur, ses clients
//    pris, la liste à prendre, en lecture seule (Je prends / Traiter refusés
//    comme les autres gestes de l'aperçu ; changer d'onglet de campagne et
//    filtrer restent possibles). Les données de campagne sont relues à l'entrée
//    et à la sortie de l'aperçu.
//  v130 (25/11/2026) : CAMPAGNES — retour de Julien Faugeras (chef, Arcueil) :
//    - l'onglet Campagnes RECHARGE les campagnes à chaque ouverture (avant, la
//      liste lue au premier passage restait en mémoire jusqu'au rechargement de
//      la page : une campagne lancée depuis restait invisible) ;
//    - chef des ventes sur un site : sous le tableau d'avancement, la même vue
//      que le vendeur (un onglet par campagne, pastille du reste à prendre,
//      PRISME, filtres, « Je prends », traitement) : un chef qui vend prend
//      lui-même ses clients de campagne. RPC inchangées.
//  v129 (25/11/2026) : CAMPAGNES (vendeur) — une campagne à la fois.
//    - Bandeau d'onglets, un par campagne : nom + PASTILLE verte du reste à
//      prendre (même pastille que l'onglet Campagnes), vos clients, % traités :
//      on choisit la campagne, seule celle-ci s'affiche (fini l'empilement) ;
//      le choix est gardé dans le navigateur (lmtc-camp).
//    - PRISME by One Data : badge « PRISME · top N % » sur les clients classés
//      dans les 30 % du groupe les plus susceptibles d'acheter sous 6 mois, et
//      ligne d'explication (profil, moment) sur la carte et dans le panneau.
//      Filtre « PRISME : top 30 % ». Données : sollicitation_detail.infos
//      (prisme_decile, prisme_profil, prisme_moment).
//    - Filtre Modèle : la marque vient du véhicule (plus de « Lexus » en dur),
//      et la liste ne propose que les modèles de la campagne affichée.
//  v128 (24/11/2026) : « Injoignable » au plateau Vroom : la case « Envoyer
//    l'e-mail au client » est masquée (l'e-mail BACS part avec l'adresse du
//    compte VROOM TEAM dans BACS, une boîte personnelle). plateau_rappel force
//    aussi p_email à false côté base. Le SMS reste proposé.
//  v127 (16/11/2026) : vendeur restreint à une clientèle sur un site
//    (lead_vendeur_clientele, ex. Adrien = pros seulement à L'Haÿ) : le Pool
//    est filtré en base ; « Prendre » refusé avec un message clair.
//  v126 (16/11/2026) : vendeur multisite, cohérence Historique / Suivis.
//    - Historique suit le site choisi en haut à droite (comme le Pool, les
//      campagnes et les Suivis), et signale les gestes faits sur ses autres sites ;
//    - Suivis : une recherche sans résultat sur le site choisi est relancée sur
//      tout le périmètre, et les demandes trouvées ailleurs sont affichées avec
//      leur site (« Aucune demande à L'Haÿ · trouvée à Arcueil »).
//  v125 (16/11/2026) : vendeur multisite — l'onglet Campagnes (et sa pastille)
//    suit le site choisi en haut à droite, comme le Pool : une campagne de
//    Lexus Sceaux n'apparaît plus quand on est sur L'Haÿ-les-Roses.
//  v124 (16/11/2026) : Pool lisible (retours d'Arnaud Lefebvre, L'Haÿ) :
//    - Accueil chef : les boutons passent SOUS le lead quand la colonne du
//      Pool est étroite (portable ~1280 px) — plus de noms réduits à une
//      lettre ni d'étiquette « Vroom Team » posée sur « suggéré : … » ;
//    - une seule mesure du temps partout : le gros chiffre = attente depuis
//      l'arrivée sur le site ; dessous, « hors délai » ou « reste 2 h » ;
//    - demande lisible : quand le véhicule se réduit à la marque (« Toyota »),
//      on affiche la qualification (Achat VN · Yaris · échéance…) ; le
//      détail complet sous chaque carte du Pool ;
//    - « Sans nom » remplacé par l'e-mail ou le téléphone ; même contact
//      (e-mail / mobile) sur le site = « + 1 autre demande » ;
//    - site en LIBRE-SERVICE : plus de « Tout attribuer » ni de bouton
//      d'attribution en vedette ; « Je le prends » / « Pour moi » d'abord,
//      « Attribuer… » en second ;
//    - Mon équipe / L'équipe : colonne « en souffrance » calculée comme
//      l'onglet « En souffrance », et tous ceux qui ont des leads du site
//      (vous, vendeurs d'une autre équipe) y figurent : les totaux concordent ;
//    - suggestion : charge affichée = celle de l'équipe (même calcul que les
//      listes) ; côté base, poste_suggestions ne propose plus que des
//      vendeurs de l'équipe visible du chef.
//  v123 (16/11/2026) : retours de Julien Faugeras, trois correctifs réunis :
//    - onglet HISTORIQUE : le sélecteur VN / VO du haut de page filtre enfin
//      la liste (colonne univers ajoutée à poste_historique) ;
//    - fiche du lead, carte « Message automatique » sous le bandeau Appeler /
//      SMS / WhatsApp : canal, état, envoyé / remis / lu / lien ouvert /
//      réponse en clair (auparavant seulement dans l'infobulle) — agent, ticket 14 ;
//    - plateau Vroom : le curseur ne sort plus de la note vendeur au re-rendu
//      périodique — agent, ticket 13.
//  v122 (13/11/2026) : listes de leads — DÉTAIL DE LA DEMANDE sous la ligne
//    (qualification de la Vroom Team, ex. date du RDV atelier, sinon message du
//    client), sans ouvrir la fiche. Texte complet au survol (detailDe).
//  v121 (13/11/2026) : le filtre Particuliers / Pros et l'étiquette « Pro »
//    s'appliquent aussi au CONGÉLATEUR (RPC lead_clienteles_sf).
//  v120 (13/11/2026) : PARTICULIER / PRO — étiquette « Pro » sur les leads
//    professionnels (Nature Entreprise, SIRET, société, compte Entreprise :
//    LEADS_EXTERNES.clientele via lead_clienteles()) et filtre
//    « Particuliers + Pros / Particuliers / Pros » à côté de VN / VO.
//    Aucune affectation : tous les leads restent dans le Pool, filtrable.
//  v119 (13/11/2026) : la pastille de l'onglet Campagnes reprend EXACTEMENT celle de la
//    barre de navigation (vert #00997f, texte blanc, 18 px) — la règle t-b l'écrasait.
//    « Affaire ouverte dans BACS » (opportunité sans simulation) distinguée d'une
//    simulation : puce, filtre dédié, et explication dans le panneau.
//  v118 (13/11/2026) : CAMPAGNES — PANNEAU DE TRAITEMENT à droite, comme un lead.
//    « Je prends » ouvre le panneau ; un clic sur un client « À relancer par vous »
//    aussi. On y trouve les numéros (appel 3CX / One Data / tel:), l'e-mail, le
//    véhicule, les raisons, puis le résultat : RDV pris (pose le RDV dans l'agenda),
//    à rappeler (relance datée), messagerie (relance le lendemain 10 h), pas
//    intéressé, déjà équipé, ne plus appeler. « Rendre » passe dans le panneau.
//    RPC campagne_contact, campagne_traiter.
//  v117 (13/11/2026) : la pastille de l'onglet « Campagnes » passe en VERT (comme
//    la nouvelle pastille campagnes de la barre de navigation, topnav v45).
//  v116 (13/11/2026) : CAMPAGNES (vendeur) — indicateurs de suivi en tête de chaque
//    campagne (à prendre, pris, traités, propositions, commandes, mes clients, barre
//    d'avancement) et filtres : recherche (nom, ville, immatriculation), modèle,
//    critère (simulation BACS, renouvellement, 100 000 km, passage atelier récent,
//    joignable sur mobile, sans commande récente). Seule la liste se redessine.
//  v115 (13/11/2026) : CAMPAGNES — fiche de décision avant « Je prends » : indice de
//    priorité, véhicule(s) (modèle, immatriculation, année, km, passages atelier),
//    raisons de la priorité, dernier passage atelier, coordonnées disponibles.
//    Liste « À prendre » triée par priorité. RPC campagne_infos (sollicitation_detail).
//  v114 (13/11/2026) : CAMPAGNES EN LIBRE-SERVICE côté vendeur — une campagne lancée
//    sans répartition (sollicitations sans vendeur, ex. « Lexus Black Friday » à Sceaux)
//    s'affiche dans l'onglet Campagnes avec « Je prends » : comme un lead du Pool, le
//    vendeur prend le client, qui passe dans ses relances ; « Rendre » le remet en commun.
//    RPC campagne_libres, campagne_prendre, campagne_rendre.
//  v113 (13/11/2026) : Pool — le CRÉNEAU DE RAPPEL choisi par le client
//    (« demain 09:00–09:30 ») débordait de sa colonne de 76 px et chevauchait le
//    nom du client. Le jour passe au-dessus de l'heure, la plage peut revenir à
//    la ligne, la légende devient « choisi par le client » sur deux lignes.
//  v112 (13/11/2026) : Vroom Team, vue liste — DEMANDES DU MÊME CLIENT : case
//    « Clore aussi les N autres demandes » (cochée) au transfert et à l'abandon quand le
//    client a d'autres demandes ouvertes sur le site (doublon / même motif, One Data et
//    BACS). Nouveau lead : « Traiter cette demande » sur les demandes déjà ouvertes.
//  v111 (13/11/2026) : menu « Vendeur » (aperçu du chef) ouvert vers la DROITE : il
//    sortait de l'écran à gauche (signalé par Alan, ticket support n°6). Reprise du
//    correctif de l'agent (branche agent/ticket-6), perdu à la v104 faute de fusion.
//  v110 (13/11/2026) : écrans vendeur et chef — le STATUT BACS s'affiche tel quel sur
//    chaque lead BACS (Nouveau, Accepté, Injoignable, Projet long terme…) ; un lead
//    dont le client a d'autres demandes ouvertes dans le même cycle (client × site)
//    porte « + N autre(s) demande(s) » ; « converti » se lit « Transformé en affaire ».
//  v109 (13/11/2026) : écrans vendeur et chef des ventes — ALERTE BACS EN GRAND :
//    les gestes refusés par BACS (RDV dans l'agenda, statut, attribution…) s'affichent
//    comme chez la Vroom Team : le vendeur voit les siens, le chef ceux de ses sites ;
//    bouton « Signaler au support ». RPC lead_refus_bacs_site.
//  v108 (13/11/2026) : accueil du chef des ventes — le bloc « La Vroom Team et vous »
//    ne s'affiche que lorsque plus de 10 leads transmis par la Vroom Team sont en
//    attente (demande d'Antoine ; il affichait 0 / 0 en début de pilote).
//  v107 (13/11/2026) : republication de la v106 (la v106 publiée était une ancienne copie, v83).
//  v106 (13/11/2026) : Vroom Team (poste et supervision) — ALERTE BACS EN GRAND :
//    quand BACS refuse un geste de la Vroom Team (création, statut, propriétaire…),
//    grand bandeau rouge avec le client, le geste, la raison et un bouton
//    « Signaler au support » (ouvre le O « Ça bug », détails copiés) + le mail
//    du support. RPC plateau_bacs_etat (champ refus).
//  v105 (12/11/2026) : FILTRES Vroom Team.
//    · Vue liste (Pool, Rappels dus, Transferts, Mes actions) : barre commune —
//      concession, type de traitement, source / campagne, délai, statut BACS,
//      opératrice ; la période (bouton dates) s'applique aussi aux rappels.
//      Les filtres sont gardés dans le navigateur (lmtc-flt).
//    · Supervision : mêmes filtres sur les listes (1 h, 48 h, rappels dus) et
//      les alertes (+ famille d'alerte) ; tableau des opératrices filtrable par
//      opératrice et par période (plateau_supervision(p_du, p_au)).
//  v104 (12/11/2026) : Vroom Team, vue liste — champ « Rechercher un lead »
//    (nom, téléphone, e-mail, identifiant BACS) au-dessus des onglets : un
//    client rappelle ou un lead est signalé → l'opératrice le trouve dans le
//    Pool (ou voit où il en est) et le prend. RPC plateau_chercher.
//  v103 (10/11/2026) : Vroom Team —
//    · ABANDON : champ « Commentaire pour BACS » sous le motif ; il part dans la
//      Description du lead BACS (plateau_abandonner, note SQL 23).
//    · NOUVEAU LEAD : 1re étape « Le client » = la recherche client habituelle
//      (onglets Particulier / Société, module client-search v29 en mode
//      sélecteur) ; si personne n'est trouvé, création d'un particulier ou d'une
//      société comme d'habitude (One Data + BACS). Le client choisi pré-remplit
//      la demande, rattachée à sa fiche (id_client).
//  v102 (09/11/2026) : onglet Rappels — section « Arriéré BACS » : rappels promis
//    avant l'arrivée de la Vroom Team dans One Data (06/11), sortis des rappels dus
//    et du compteur (plateau_base vue 'arriere').
//  v101 (09/11/2026) : Pool BACS Vroom — TRAFIC ATELIER regroupé et classé par
//    date de RDV atelier (à venir d'abord, puis RDV passés) ; à gauche « RDV atelier
//    jeu. 13/11 8h · dans 3 j » au lieu d'un compte à rebours en heures ; étiquette
//    « Trafic atelier » (plateau_file2 : traitement 'atelier', rdv_atelier).
//    « Stock accepté » ne reste plus bloqué sur « Chargement du stock… ».
//  v100 (09/11/2026) : onglet « Suivis » (demande d'Arnaud Lefebvre) : quand un
//    client rappelle, chacun retrouve sa demande et voit où elle en est, même
//    si un collègue la suit — vendeur, dernier geste, statut One Data et BACS,
//    prochain rappel. En lecture : on ouvre la fiche du client, on ne prend
//    pas le lead d'un collègue. Sans recherche : les leads du site déjà pris
//    en charge (60 jours, ou encore ouverts) ; la recherche (nom, téléphone,
//    e-mail, véhicule) porte sur TOUS les leads du site. RPC poste_site_suivis.
//  v98 (05/11/2026) : ACCUEIL DES LEADS. Un message automatique (RCS, SMS
//    ou e-mail) part au client, qui choisit l'heure de son rappel. Postes
//    vendeur, chef des ventes et direction (posteSite) :
//    * pastille d'état sur chaque lead (Envoyé, Lu, Attend un appel, Créneau
//      choisi…), infobulle avec l'historique horodaté (envoyé, remis, lu,
//      lien ouvert, réponse) ;
//    * un créneau choisi par le client REMPLACE le compte à rebours du délai
//      (« Rappel 14:30–15:00 », orange à moins de 30 min, rouge s'il est
//      passé) ; la fiche du lead l'affiche aussi en tête ;
//    * tri du Pool : « Attend un appel maintenant » d'abord, puis les
//      créneaux à moins de 30 min, puis les leads sans créneau (ordre
//      habituel), puis les créneaux plus lointains ;
//    * filtre « Rappels programmés » (rappel aujourd'hui ou demain).
//    Données : vue v_lead_accueil_carte (security_invoker), lue par lots
//    d'identifiants. Si la vue n'existe pas, échoue ou ne renvoie rien,
//    l'écran reste exactement celui de la v97 (pas de pastille, pas de
//    filtre, tri inchangé). Le poste Vroom Team (posteVroom) n'est pas touché.
//    v99 (06/11/2026) : « Remettre au congélateur » (poste_congelateur_remettre, SQL 13)
//    sur la fiche d'un lead repris du congélateur ; liste triée par date de
//    réception ; plus de délai ni d'échéance affichés pour ces leads.
//    v98 (06/11/2026) : onglet « CONGÉLATEUR » (vendeur, chef des ventes) — les
//    leads BACS abandonnés par la Vroom Team, avec le motif d'abandon
//    (poste_congelateur, 30 jours par défaut, 90 / 120 / date choisie). « Prendre » (poste_congelateur_prendre)
//    met le lead au nom du vendeur, sans retour au Pool au bout de 15 min,
//    sans délai affiché ni mail. SQL : 09_congelateur.sql + 10_congelateur_periode.sql.
//    v98 = accueil des leads reporté sur la v97 publiée (encart Client de la
//    Vroom Team) ; fonction d'accueil renommée creneauAcc (elle masquait
//    creneau(j, hr) du formulaire de RDV : « Invalid time value »).
//  v97 (04/11/2026) : Vroom Team — encart « Client » dans la fiche du lead :
//    le client One Data retrouvé par le téléphone (nom, ville, véhicules,
//    accès à sa fiche). Quand le numéro est inconnu de One Data, One Data
//    lance seul une recherche dans BACS (VM) et l'encart l'indique ; la
//    fiche et le parc arrivent sans action de l'agent (plateau_file2 :
//    client_tel, recherche_bacs).
//  v96 (04/11/2026) : heures d'ouverture côté Vroom Team. Ses délais
//    (attente avant prise, « hors délai » des leads frais, temps de
//    transmission au site) comptent sur ses heures (lun-sam, réglage
//    plateau_heures, 8 h-20 h) ; le délai du site après transmission compte
//    sur les heures du site. Une « Demande client (1h) » reçue samedi soir
//    reste dans le chrono le lundi matin (fraîcheur en heures BACS :
//    lun-sam 9 h-12 h 30 / 14 h-19 h, calendrier des échéances BACS).
//  v95 (04/11/2026) : tous les comptes à rebours des leads (Pool, accueil,
//    fiche, relais, retour au Pool) comptent en HEURES D'OUVERTURE : lundi au
//    samedi, 8 h 30-12 h 30 et 14 h-19 h, heure de Paris, comme la réactivité
//    en base (od_minutes_ouvrees). Un lead arrivé à 22 h n'est plus « hors
//    délai » à l'ouverture ; « À rappeler avant » donne l'échéance réelle.
//    L'ancienneté « ouvert depuis plus de 24 h » reste en temps calendaire.
//  v94 (03/11/2026) : « Nouveau lead » de la Vroom Team aligné sur celui des
//    Appels entrants : seules les CONCESSIONS PILOTES sont proposées (réglage
//    appel_entrant_sites, contrôlé aussi par plateau_lead_creer), chacune avec
//    sa règle d'attribution ; le choix « Pool de la concession » (règle réelle
//    du site : libre-service, automatique, chef des ventes) ou un vendeur
//    avec ses leads en attente. Une seule concession pour la marque : elle
//    est choisie d'office. Bouton « Créer et envoyer à la concession » /
//    « … au vendeur ».
//    Orienter un lead existant : le site du lead d'abord (choisi d'office),
//    puis les autres concessions pilotes, puis celles où le client a déjà un
//    dossier, puis les autres (plateau_sites) ; « Attribution » affiche la
//    règle réelle du site choisi au lieu de « Tour de rôle du site ».
//  v93 (02/11/2026) : tuiles au design One Data (fond bleu très pâle, sans
//    bordure ni ombre, coins 8 px, chiffres en bleu, aucun rouge ni beige).
//    Liseré bleu à gauche au survol, seulement sur une tuile cliquable ;
//    la tuile choisie garde son liseré en bleu foncé.
//  v92 (02/11/2026) : le chef des ventes peut s'attribuer un lead : « Moi »
//  en tête de la liste des vendeurs, et bouton « Pour moi » sur le Pool de
//  son accueil. Le lead passe dans son onglet « Mes leads ».
//  v91 (02/11/2026) : retours vendeurs. Historique : un lead dont le client a
//  acheté est « Vendu » (même s'il était rangé « écarté ») ; le contact fait
//  depuis la fiche client (appel, SMS, e-mail, WhatsApp, compte rendu) y
//  figure avec son canal. « Joint · RDV » : plus de raccourcis « Demain
//  10:00… », seulement le choix de la date et de l'heure.
//  v90 (02/11/2026) : Historique par rôle. Le vendeur ne voit que ses leads ;
//  le chef des ventes et la direction voient ceux de toute l'équipe des sites
//  qu'ils gèrent (site de la barre du haut), avec un filtre « Vendeur » et
//  une colonne « Par ». Données : poste_historique (hiérarchie en base).
//  v89 (02/11/2026) : republication du contenu prévu en v88 (la v88 publiée
//  contenait par erreur une ancienne v86).
//  v88 (02/11/2026) : retours vendeurs. « Pas joint » demande la date et
//  l'heure de la prochaine tentative (raccourcis ou saisie libre) ; le lead
//  reste dans les leads à rappeler, classé à l'heure de son rappel, avec
//  « rappel prévu … » (rouge quand l'heure est passée). Avant, l'appel de la
//  tentative faisait passer le lead en « contacté » et il disparaissait
//  (corrigé en base : lead_detecter_contacts). Le fil du client ne montre que
//  les contacts avec l'affaire du site choisi dans la barre du haut. Nouvel
//  onglet « Historique » : les leads que j'ai traités, filtres période,
//  statut, résultat, source et recherche.
//  v87 (31/10/2026) : sur téléphone, la liste « Vendeur » s'ouvrait hors de
//  l'écran (ancrée à droite d'un bouton placé à gauche) : elle s'ancre à
//  gauche et tient dans la largeur de l'écran.
//  v86 (30/10/2026) : la Vroom Team crée un lead depuis le mode flux
//  (« + Nouveau lead », touche N, plateau v3) et l'envoie au vendeur choisi ;
//  il le reçoit « Qualifié par la Vroom Team » dans ses leads à rappeler
//  (rattachement côté base : _plateau_cree_lier). Sans vendeur : tour de rôle.
//  v85 (30/10/2026) : les fenêtres SMS et WhatsApp (niveau 9990) s'ouvraient
//  DERRIÈRE la fiche plein écran du lead (9991). La fiche, son voile et ses
//  fenêtres passent sous elles (9980-9982), toujours au-dessus de la barre de
//  navigation (1200). E-mail (10001), modèles et 3CX étaient déjà devant.
//  v84 (30/10/2026) : PAGES D'ACCUEIL du vendeur (« ma journée ») et du chef
//  des ventes (« mon site »), maquettes 6 et 7, onglet « Accueil » ouvert par
//  défaut. Le Pool y tient la place centrale : à partir du 31/10, les
//  demandes Leboncoin, La Centrale et teamcolin.fr y arrivent (fin
//  d'UpYourLeads) ; les demandes BACS des sites Toyota arrivent par la Vroom
//  Team. Vendeur : le prochain lead à appeler, À rappeler, le Pool du site,
//  « aussi à faire ». Chef : indicateurs, « à traiter maintenant », le Pool
//  avec le vendeur suggéré (Attribuer en un clic), l'équipe, la Vroom Team.
//  Les autres onglets restent (Pool, À rappeler, Relances, Campagnes…).
//  v83 (30/10/2026) : FICHE DE TRAITEMENT DU VENDEUR ET DU CHEF DES VENTES,
//  plein écran et aérée (maquette « Vendeur » validée par Antoine). Trois
//  colonnes : la demande et ce que la Vroom Team a appris (avis Juste / À
//  moitié / Fausse) ; l'appel (boutons aux couleurs de la fiche client),
//  « Delco · ce qu'il faut savoir », ce que le groupe sait du client et le
//  fil complet du client ; le résultat (gestes du vendeur, ou du chef :
//  attribuer, résultat, autre site, clore). Délai de rappel en tête, « Lead
//  suivant » pour enchaîner. Données : poste_lead_contexte (nouvelle).
//  Le plateau s'appelle désormais « Vroom Team » dans tous les libellés.
//  Vendeur rattaché à plusieurs sites : le Pool suit le site choisi dans le
//  sélecteur de site (avant : Pool de tous ses sites, d'où les leads de
//  Sceaux affichés à un vendeur connecté sur Arcueil). En base
//  (poste_site_leads) : sur un site avec Vroom Team, une demande BACS non
//  transmise et sans vendeur reste à la Vroom Team, jamais dans le Pool.
//  v82 (30/10/2026) : PLATEAU VROOM « mode flux » (maquettes validées par
//  Antoine). Le poste de l'opérateur et l'écran du superviseur viennent du
//  module `plateau` (plateau.js v1, chargé par OD.manifest.plateau.cdn_url,
//  API window.__OD_PLATEAU__) :
//  * opérateur : le lead suivant est servi et réservé automatiquement, avec
//    contexte client, guide d'appel, issue au clavier ; « Vue liste » ramène
//    l'écran v81 (nouveau lead, mes actions, Pool), « Mode flux » y revient ;
//  * superviseur : tour de contrôle (file en direct, équipe, charge prévue,
//    contrôle qualité, corrections) et rapport mensuel au client ; « Écran
//    détaillé » ramène la supervision v81.
//  Si le module n'est pas publié ou ne se charge pas, les écrans v81 restent.
//  #plateau-liste et #supervision-detail forcent les écrans v81.
//  * Vendeur et chef des ventes : sur un lead qualifié par le plateau, « La
//    qualification était… Juste / À moitié / Fausse » (lead_avis_qualif) ;
//    l'avis remonte au contrôle qualité du superviseur.
//  v81 (30/10/2026) : PLATEAU VROOM, demandes de Magali Castets.
//  * « + Nouveau lead » : l'opérateur crée une demande de contact (champs du
//    formulaire BACS « Nouveau Contact Local »), choisit la concession (et le
//    vendeur, ou la file du site) ; One Data signale les doublons, puis la
//    demande est créée dans BACS par l'extension de l'opérateur (geste
//    lead_creer, édition utilisateurs v3.3.0) ; l'écran suit la création.
//  * Onglet « Mes actions » : ce que l'opérateur a fait (dans One Data et
//    directement dans BACS, d'après l'historique collecté) ; « Corriger »
//    reporte la correction dans BACS. Si un vendeur a déjà la main sur le
//    lead, la correction attend la validation du superviseur, qui la valide
//    ou la refuse depuis son écran de supervision (« Corrections à valider »).
//  * Compte à rebours des leads 1h / 48h sur l'échéance calculée par BACS
//    (heures ouvrées) quand BACS la fournit (plateau_file2).
//  v80 (29/10/2026) : CHEF DES VENTES QUI VEND AUSSI (Elio Bailleul, Lexus
//  Sceaux). Sur un site Lexus — ou dès qu'un lead est à son nom — le chef :
//  * prend un lead du Pool lui-même (« Je le prends », sur la carte du Pool
//    et dans la fiche du lead), comme un vendeur ;
//  * retrouve ses leads dans un onglet « Mes leads » et les traite : la fiche
//    s'ouvre directement sur « Résultat d'appel ».
//  Le retour au Pool après 15 minutes sans traitement s'applique à lui aussi.
//  v79 (29/10/2026) : concessions Lexus sans plateau VROOM. Le bouton
//  « Confier au plateau VROOM » n'apparaît plus sur leurs leads (la base le
//  refuse aussi : poste_confier_plateau). Leur Pool reçoit tous les leads BACS
//  qui ne sont pas au nom d'un vrai vendeur ; ceux d'un vendeur lui arrivent
//  directement (bacs_lead_ingerer, lead_site_sans_plateau).
//  v78 (28/10/2026) : sur la base de la v77 publiée (modèles de messages).
//  * LEADS « DEMANDE CLIENT (1h) » (pénalité constructeur hors délai) : toujours
//    en tête du Pool BACS, quels que soient les filtres, liseret rouge, compte
//    à rebours à la seconde, « Prendre le suivant » les sert d'abord ; rappel
//    des leads 1h en attente en haut des autres onglets ; son, notification
//    du navigateur et nombre dans le titre de l'onglet à chaque arrivée.
//    « Relance concession (48h) » ensuite, en orange. Type de traitement :
//    champ BACS, sinon déduit de la source (marqué « ? »), via la file enrichie.
//  * ÉCRAN DE SUPERVISION du chef du plateau (plateau_superviseurs, ID 323
//    Magali Castets ; admin et directeur de groupe avec #supervision) :
//    situation, leads 1h en direct (Confier à…), rappels dus, alertes,
//    l'équipe (état, prises, part prise dans l'heure, délai, abandons
//    rapides, activité), arrivées / prises par heure, transmissions aux
//    sites, motifs d'abandon. plateau_supervision, plateau_attribuer,
//    plateau_prevenir. Le chef garde le poste opérateur (#poste-operateur).
//  v76 (28/10/2026) : les modèles SMS / WhatsApp / e-mail de la fiche d'un
//  lead viennent de Administration › Modèles de messages (module `modeles`,
//  fonction modele_rendus : variables du lead remplacées en base, modèles VN
//  ou VO selon le lead, version du site si le site en a une). Les textes
//  écrits en dur restent le repli d'un locataire sans ce module. La fenêtre
//  SMS / WhatsApp / e-mail reçoit l'identifiant du lead (son bouton
//  « Modèles » propose alors les mêmes modèles) et les [données manquantes].
//  v75 (28/10/2026) : règle affichée (Pool du vendeur, règle du site côté
//  chef) : un lead pris et non traité dans les 15 minutes revient dans le
//  Pool (lead_retour_pool, en base, toutes les minutes). Sur la ligne d'un
//  lead pris : « à traiter : retour au Pool dans N min ».
//  v74 (28/10/2026) : plateau VROOM, MODE DÉMONSTRATION (bouton dans le
//  bandeau « BACS fermé ») : Prendre / ouvrir un lead montre la fiche comme
//  après la prise, avec qualification, transfert, rappel et abandon, sans
//  rien réserver ni écrire (One Data comme BACS). Pour présenter l'outil.
//  v73 (28/10/2026) : plateau VROOM, bandeau BACS corrigé — ce qui bloque
//  est l'absence de BACS ouvert sur le poste, pas l'identifiant BACS du compte
//  (facultatif : il sert seulement à nommer l'opérateur propriétaire du lead).
//  v72 (28/10/2026) : PLATEAU VROOM revu.
//  * « Prendre le suivant » : le lead FRAIS (moins de 24 h) le plus en
//    retard sur son délai ; plus jamais un lead de trois semaines quand des
//    leads du jour attendent. Pool BACS en trois files : Moins de 24 h (par
//    défaut), Plus de 24 h, Stock accepté. Hors délai = leads frais.
//  * Bandeau BACS réduit à une ligne (« BACS fermé sur ce poste ») ; boutons
//    grisés avec la raison en infobulle.
//  * Onglet « Rappels dus » (compteur = rappels dus, comme l'en-tête), liste
//    triée par échéance. Trafic atelier retiré (pastille et signal).
//  * Une étiquette par lead (campagne, sinon source) ; le site BACS passe
//    à côté du nom. Liseret VN / VO (champ Nature de BACS), filtre VN / VO,
//    sélecteur de période (même calendrier que la gestion des ventes),
//    onglets aux couleurs One Data, demande du client en tête de fiche.
//  v71 (28/10/2026) : onglets dans l'ordre Pool (vert One Data), À rappeler
//  (rouge), Relances et Campagnes (bleu) ; le Pool s'ouvre en premier. Chef :
//  Pool (vert), En souffrance (rouge), Campagnes (bleu). Fiche d'un lead :
//  un seul défilement (le volet entier), plus de zones qui défilent seules.
//  VN / VO distingués comme dans la gestion des ventes,
//  par un liseret à gauche (vert VN, orange VO) sur les lignes, les cartes
//  du Pool et la demande du client ; plus de pastille. Invités au rendez-vous
//  choisis dans le menu de la gestion des ventes (recherche, groupes Chef des ventes
//  / Secrétariat / VN / VO / VN-VO) ; les invités choisis s'affichent en
//  étiquettes retirables. La DEMANDE DU CLIENT (type, véhicule, message) est
//  en tête de la fiche du lead, sous le téléphone, visible sans défiler.
//  v69 (28/10/2026) : invités au rendez-vous = l'équipe du site du lead
//  seulement (lead_invitables), plus tous les utilisateurs.
//  v68 (28/10/2026) : la « Vue vendeur » du chef utilise le même menu de
//  vendeurs que la gestion des ventes (bouton VENDEUR / nom, recherche,
//  groupes VN / VO / VN-VO, le chef en tête = sa propre vue). Les vendeurs
//  grands comptes sont retirés du lead management (en base : équipe, règle
//  d'attribution, Pool).
//  v67 (28/10/2026) : leads segmentés VN / VO (pastille sur chaque lead,
//  filtre Tous / VN / VO ; un vendeur VN ou VO ne voit que son univers dans
//  le Pool, un VNVO voit les deux — filtrage fait en base, poste_site_leads).
//  Période de réception choisie avec le même calendrier que la gestion des
//  ventes (30 derniers jours par défaut). Le chef des ventes peut afficher
//  l'écran d'un de ses vendeurs (aperçu en lecture seule). La confirmation du
//  rendez-vous par SMS est retirée (coût).
//  v66 (28/10/2026) : cartes de l'équipe, badge sous le nom (plus de
//  débordement).
//  v65 (27/10/2026) : nouveau dessin, plus aéré. « En souffrance » est
//  groupé par VENDEUR (une carte par personne : avatar, nom, nombre de leads,
//  ancienneté ; « Le prévenir » = poste_prevenir_vendeur, « Tout
//  réattribuer… » vers un collègue ou le Pool). Pool : une carte par lead,
//  âge en pastille, un seul bouton « Attribuer à Prénom » avec la raison
//  dessous, ▾ pour choisir un autre vendeur. Onglets soulignés.
//  v64 (27/10/2026) : le site choisi dans la barre du haut devient le
//  périmètre de la page (et l'inverse) ; « Bloqués chez un vendeur » devient
//  « En souffrance », et le vendeur qui garde le lead s'affiche en grand sur
//  chaque ligne ; le lien « Analyses détaillées » est retiré (les indicateurs
//  sont dans Leads performances).
//  v63 (27/10/2026) : le lien « Tableaux détaillés » est retiré : il ouvrait
//  l'ancienne version sans chemin de retour. Le mur et le relais restent sous
//  « Analyses détaillées », la règle d'attribution sous « Modifier la règle ».
//  v62 (27/10/2026) : LEAD MANAGEMENT ALLÉGÉ (« simplicité, rapidité,
//  efficacité »). Plus de colonne de signaux ni de bandeau de compteurs :
//  une phrase, un gros bouton « suivant », des filtres-pastilles au-dessus
//  d'UNE liste triée par urgence, un compte à rebours et un seul bouton par
//  ligne. La « piscine » devient le POOL. Vendeur : À rappeler · Relances ·
//  Campagnes · Pool. Chef des ventes et direction : Pool (vendeur suggéré
//  et sa raison, poste_suggestions) · Bloqués chez un vendeur · Campagnes,
//  l'équipe en cartes, la règle d'attribution du site affichée et
//  modifiable ; la direction a le sélecteur de périmètre marque › affaire ›
//  site. Le mur et le relais restent accessibles (« Analyses détaillées »),
//  en attendant leur place dans Performances. Fiche du lead : Appeler, SMS,
//  WhatsApp, E-mail avec des MODÈLES adaptés au lead (pré-remplis dans les
//  modules sms v12, whatsapp v17, email v9) ; rendez-vous avec l'objet BACS,
//  des collègues invités et un commentaire (lead_rdv_creer à 6 paramètres).
//  v61 (25/10/2026) : « Injoignable » — deux cases, comme dans BACS : envoyer
//  l'e-mail au client, envoyer le SMS au client (décochées par défaut). Le
//  geste rejoue le bouton BACS « Injoignable temporairement » : statut, date
//  de rappel, Event de rappel dans l'agenda BACS de l'opérateur, et les
//  messages cochés. Nécessite l'extension utilisateurs v3.1.0.
//  v60 (22/10/2026) : BACS doit être ouvert CHEZ L'UTILISATEUR pour tout geste
//  reporté dans BACS (règle d'Antoine). Plateau : les gestes BACS sont bloqués
//  tant que la session BACS de l'opérateur lui-même ne bat pas (avant : bloqués
//  seulement si aucun poste n'avait BACS ouvert). La base refuse de toute façon
//  le geste (bacs_session_exiger) ; l'écran l'annonce avant. Postes site : un
//  signal prévient quand BACS n'est pas ouvert sur ce poste.
//  v59 (22/10/2026) : le canal « Appeler » n'apparait qu'aux licences Connect
//  et Full (OD.peut('appel'), socle v29) ; ailleurs, les verbes de la file
//  deviennent Prendre, Traiter, Relancer, Ouvrir.
//  v58 (07/10/2026) : le délai de premier contact par site est une MÉDIANE
//  (poste_site_stats, migration 20261007440000). La moyenne affichait
//  « 5 j à Arcueil » pour une médiane de 13 min : un seul lead rappelé au
//  bout de 21 jours. Libellés alignés. Même mesure que l'accueil marketing.
//  lead-mgmt = teamcolin). Le reste de la flotte reste sur la v48.
//
//  Refonte du lead management de Team Colin. Un poste de travail à deux
//  zones, le même pour tous les profils :
//    · à gauche, les SIGNAUX : ce qui arrive, chacun avec son action ;
//    · à droite, les ACTIONS : quelques onglets, chacun répond à une question.
//
//  LES POSTES (v52) :
//    · rôle 10 (opérateur plateau)     : le poste VROOM (piscine BACS, rappels,
//                                         transferts, campagnes BACS) ;
//    · rôle 4  (vendeur)               : À faire · Piscine du site · Mes campagnes ;
//    · rôle 3  (chef des ventes)       : Le mur · À relayer · Campagnes ;
//    · rôles 1, 2, 6, 7, 8 (direction) : Le mur des sites · Le relais · Campagnes,
//                                         et le mur d'un site en l'ouvrant ;
//    · rôles 5 (marketing) et 9 (secrétariat) : la version 48, inchangée.
//  Rôles 1 et 8 : le poste VROOM en aperçu avec #plateau dans l'adresse.
//  Chaque poste garde un lien « Tableaux détaillés » vers la version 48
//  (cycles, kanban, synthèse, règles d'attribution).
//  v53 : un lead s'ouvre directement depuis le tableau de bord (« Ouvrir »)
//  ou par l'adresse (#lead=123) ; « À faire » signale les leads plus anciens
//  que la fenêtre de 30 jours, encore attribués au vendeur.
//  v54 : sur le mur (chef des ventes, direction), un clic sur un chiffre ouvre
//  la liste des leads dans le volet de droite ; une fiche ouverte depuis cette
//  liste y revient par « Retour à la liste ».
//  v55 : visites guidées (« Montre-moi en vrai ») : chaque poste expose
//  window.__lmtcTour (fiche d'exemple où aucun geste n'est enregistré).
//  v56 (07/10/2026, recette A-48) : un lead sans fiche client (identité
//  douteuse en attente d'arbitrage, ou fiche disparue) ne peut plus être
//  marqué « joint » sans client. Le vendeur choisit la fiche parmi celles que
//  propose le résolveur (poste_lead_candidats), ou en crée une
//  (poste_lead_rattacher) : il a le client au téléphone, c'est lui qui
//  tranche. La base refuse aussi « joint » sans fiche.
//
//  DONNÉES : fonctions plateau_* (teamcolin_plateau_vroom.sql,
//  teamcolin_plateau_bacs.sql) et poste_* (teamcolin_poste_site.sql) du
//  tenant Team Colin, plus les fonctions de lead et de campagne existantes.
//
//  ÉCRITURE DANS BACS : chaque geste du plateau part dans la file
//  bacs_sortant, que l'extension applique par la session BACS ouverte.
//  L'opérateur ne touche plus à BACS. Côté site, le rendez-vous, l'attribution,
//  le renvoi vers un autre site, la clôture et le retour au plateau d'un lead
//  BACS sont aussi reportés dans BACS.
//
//  CHARTE : celle de One Data (Nunito Sans seule, bleu #2a5ea9, bleu foncé
//  #1F4A85, vert de validation #53bda7, texte bleu nuit — jamais de noir).
//
//  ⚠️ CE FICHIER EST DÉSORMAIS CELUI DE TEAM COLIN (comme objectifs.js).
//  La version de flotte vit au tag lead-mgmt-v48. Pour la corriger :
//  repartir de `git show lead-mgmt-v48:lead-mgmt.js`, jamais de ce fichier.
//  Retour arrière Team Colin : ré-épingler la v52, la v51 (plateau seul) ou la v48.
// ============================================================================
(function () {
  'use strict';

  // Version d'origine, servie aux rôles qui n'ont pas encore leur poste.
  var LEGACY_URL = 'https://cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@6383ae37cc242b32685fd155feefae361f23e9f6/lead-mgmt.js';
  var ROLES_PLATEAU = [10];
  var ROLES_APERCU = [1, 8];
  // Rôle → poste des sites. Le marketing (5) a le poste de direction : il
  // traite et transfère les leads de ses réseaux et crée des campagnes comme
  // un directeur de groupe (décision d'Antoine, recette Team Colin 07/10/2026).
  // Le secrétariat (9) garde la version 48 (lead management fermé).
  var POSTE_DU_ROLE = { 4: 'vendeur', 3: 'chef', 1: 'direction', 2: 'direction', 5: 'direction', 6: 'direction', 7: 'direction', 8: 'direction' };

  function frontWindow() {
    try { var w = window.wwLib && wwLib.getFrontWindow && wwLib.getFrontWindow(); if (w) return w; } catch (e) {}
    return window;
  }

  // ── La version 48, pour les autres rôles ─────────────────────────────────
  // Elle se déclare elle aussi sous la clé « lead-mgmt » : on la charge, on
  // garde sa définition à part, et on remet la nôtre en place.
  var legacyPromise = null;
  function chargerLegacy() {
    if (legacyPromise) return legacyPromise;
    legacyPromise = new Promise(function (resolve, reject) {
      var mienne = OD.modules['lead-mgmt'];
      var s = document.createElement('script');
      s.src = LEGACY_URL; s.async = true;
      s.onload = function () {
        var legacy = OD.modules['lead-mgmt'];
        OD.modules['lead-mgmt'] = mienne;
        if (!legacy || legacy === mienne || typeof legacy.mount !== 'function') {
          legacyPromise = null; reject(new Error('lead-mgmt v48 : définition introuvable')); return;
        }
        resolve(legacy);
      };
      s.onerror = function () { legacyPromise = null; reject(new Error('lead-mgmt v48 : chargement CDN KO')); };
      document.head.appendChild(s);
    });
    return legacyPromise;
  }

  async function utilisateur(ctx) {
    var u = ctx.user || (OD.getUser && OD.getUser());
    if (!u) {
      var FW = frontWindow();
      try { if (typeof FW.oropraLoadUser === 'function') u = await FW.oropraLoadUser(); } catch (e) {}
    }
    if (Array.isArray(u)) u = u[0];
    return u || null;
  }

  function demandeApercu() {
    var FW = frontWindow();
    try { return /plateau/i.test(FW.location.hash || '') || /[?&]plateau=1/.test(FW.location.search || ''); }
    catch (e) { return false; }
  }

  // ── Outils communs aux postes ─────────────────────────────────────────────
  // v106 : alerte BACS en grand (refus de BACS sur un geste de la Vroom Team).
  var GESTE_LIB = { lead_creer: 'Création du lead dans BACS', statut: 'Mise à jour du lead dans BACS', injoignable: 'Injoignable dans BACS',
    rdv: 'RDV dans BACS', evt_creer: 'RDV dans l\'agenda BACS', evt_maj: 'Modification de RDV dans BACS', relance: 'Relance dans BACS' };
  function alerteBacsRefus(b) {
    var ls = (b && b.refus) || [];
    if (!ls.length) return '';
    var mail = (b && b.support_email) || '';
    var h = '<section class="bacs-alerte" role="alert"><div class="ba-t"><span class="ba-i">!</span><div><b>'
      + (ls.length > 1 ? ls.length + ' gestes refusés par BACS' : '1 geste refusé par BACS')
      + '</b><span>Ces leads ne sont PAS à jour dans BACS. Ne les retraitez pas : signalez-les au support, il les corrige.</span></div></div><ul>';
    ls.slice(0, 5).forEach(function (x) {
      h += '<li><b>' + esc(x.client || 'Client') + '</b>' + (x.site ? ' · ' + esc(x.site) : '') + ' · ' + esc(GESTE_LIB[x.geste] || x.geste)
        + (x.le ? ' · ' + esc(new Date(x.le).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })) : '')
        + (x.par ? ' · par ' + esc(x.par) : '') + (x.erreur ? '<small>' + esc(x.erreur) + '</small>' : '') + '</li>';
    });
    if (ls.length > 5) h += '<li><small>… et ' + (ls.length - 5) + ' autre(s).</small></li>';
    return h + '</ul><div class="ba-a"><button type="button" class="btn ba-b" data-a="bacs-signaler">Signaler au support</button>'
      + (mail ? '<span>ou écrivez à <a href="mailto:' + esc(mail) + '?subject=' + encodeURIComponent('Refus BACS (One Data)') + '&body=' + encodeURIComponent(texteRefus(b)) + '">' + esc(mail) + '</a></span>' : '')
      + '</div></section>';
  }
  function texteRefus(b) {
    return 'Gestes refusés par BACS :\n' + ((b && b.refus) || []).map(function (x) {
      return '- ' + (x.client || 'Client') + (x.site ? ' (' + x.site + ')' : '') + ' : ' + (GESTE_LIB[x.geste] || x.geste)
        + ' · envoi n°' + x.id + (x.sf ? ' · lead BACS ' + x.sf : '') + (x.erreur ? ' · ' + x.erreur : '');
    }).join('\n');
  }
  function signalerRefus(b, toast) {
    var FW = frontWindow(), txt = texteRefus(b), o = null;
    try { FW.navigator.clipboard.writeText(txt); } catch (e) {}
    try { o = FW.OD || window.OD; } catch (e) { o = window.OD; }
    if (o && o.retours && typeof o.retours.ouvrir === 'function') {
      try { o.retours.ouvrir('bug'); toast('Le détail des refus est copié : collez-le dans le message (Ctrl+V), puis Envoyer.'); return; } catch (e) {}
    }
    var mail = (b && b.support_email) || '';
    if (mail) { try { FW.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Refus BACS (One Data)') + '&body=' + encodeURIComponent(txt); } catch (e) {} }
    else toast('Le détail des refus est copié dans le presse-papiers.');
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ts(v) { return v ? new Date(v).getTime() : null; }
  function mins(v) { return (Date.now() - ts(v)) / 60000; }
  function duree(m) {
    m = Math.max(0, m);
    if (m < 1) return 'à l\'instant';
    if (m < 60) return Math.floor(m) + ' min';
    if (m < 1440) { var h = Math.floor(m / 60), r = Math.floor(m % 60); return h + ' h ' + String(r).padStart(2, '0'); }
    return Math.floor(m / 1440) + ' j';
  }
  function slaTxt(s) { return s < 60 ? s + ' min' : (Math.round(s / 6) / 10) + ' h'; }
  function niv(m, sla) { return m >= sla ? 'crit' : (m >= sla * 0.6 ? 'warn' : 'ok'); }
  function hh(v) { var d = new Date(v); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function jour(v) { var d = new Date(v); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + (d.getFullYear() !== new Date().getFullYear() ? '/' + String(d.getFullYear()).slice(2) : ''); }
  function quand(v) {
    if (!v) return '';
    var d = new Date(v), n = new Date();
    return d.toDateString() === n.toDateString() ? hh(v) : jour(v) + ' ' + hh(v);
  }
  function plural(n, s, p) { return n + ' ' + (n > 1 ? (p || s + 's') : s); }
  // BACS écrit souvent en capitales : « MOHAMED KEITA » → « Mohamed Keita ».
  function propre(s) {
    s = String(s || '').trim();
    if (!s || s !== s.toUpperCase()) return s;
    return s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, function (m, a, b) { return a + b.toUpperCase(); });
  }
  function siteNom(s) { return propre(String(s || '').replace(/\s+TT\d+$/i, '')); }
  function nomLead(l) { return propre(l.nom) || 'Sans nom'; }
  function telAff(t) {
    var d = String(t || '').replace(/[^0-9+]/g, '');
    if (/^\+33\d{9}$/.test(d)) d = '0' + d.slice(3);
    return /^0\d{9}$/.test(d) ? d.replace(/(\d{2})(?=\d)/g, '$1 ') : (t || '');
  }
  function normTel(n) {
    var t = String(n || '').replace(/[^0-9+]/g, '');
    if (!t) return ''; if (t[0] === '+') return t; if (t[0] === '0') return '+33' + t.slice(1); return t;
  }
  // v95 : minutes en heures d'ouverture (lun-sam 08:30-12:30, 14:00-19:00, Paris).
  var OUV = [[510, 750], [840, 1140]];
  var OUV_BACS = [[540, 750], [840, 1140]];   // v96 : calendrier des échéances BACS
  var OUV_VROOM = [[480, 1200]];               // v96 : Vroom Team (plateau_heures 08-20)
  var __fmtP = null;
  function partsP(ms) {
    if (!__fmtP) __fmtP = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    var o = {}; __fmtP.formatToParts(new Date(ms)).forEach(function (x) { o[x.type] = x.value; });
    return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second };
  }
  function msP(y, mo, d, minute) {   // instant d'une heure de Paris (minutes depuis minuit)
    var g = Date.UTC(y, mo - 1, d, 0, minute), p = partsP(g);
    var off = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s) - g;
    var r = g - off, q = partsP(r);
    var off2 = Date.UTC(q.y, q.mo - 1, q.d, q.h, q.mi, q.s) - r;
    return off2 === off ? r : g - off2;
  }
  function plagesJour(y, mo, d, pl) {   // plages ouvrées [début, fin] en ms d'un jour de Paris
    var dow = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
    if (dow === 0) return [];
    return (pl || OUV).map(function (p) { return [msP(y, mo, d, p[0]), msP(y, mo, d, p[1])]; });
  }
  function ouvrees(a, b, pl) {      // minutes ouvrées entre deux instants (ms)
    if (a == null || b == null || isNaN(a) || isNaN(b) || b <= a) return 0;
    var p = partsP(a), t = 0, j = Date.UTC(p.y, p.mo - 1, p.d);
    for (var k = 0; k < 93; k++) {
      var dd = new Date(j + k * 86400000), pj = plagesJour(dd.getUTCFullYear(), dd.getUTCMonth() + 1, dd.getUTCDate(), pl);
      if (pj.length && pj[0][0] >= b) break;
      pj.forEach(function (x) { t += Math.max(0, Math.min(b, x[1]) - Math.max(a, x[0])); });
    }
    return t / 60000;
  }
  function finOuvree(a, m, plg) {   // instant atteint après m minutes ouvrées à partir de a (ms)
    var p = partsP(a), j = Date.UTC(p.y, p.mo - 1, p.d), r = m * 60000;
    for (var k = 0; k < 93; k++) {
      var dd = new Date(j + k * 86400000), pl = plagesJour(dd.getUTCFullYear(), dd.getUTCMonth() + 1, dd.getUTCDate(), plg);
      for (var i = 0; i < pl.length; i++) {
        var deb = Math.max(a, pl[i][0]), dur = pl[i][1] - deb;
        if (dur <= 0) continue;
        if (r <= dur) return deb + r;
        r -= dur;
      }
    }
    return a + m * 60000;
  }
  function minsO(v) { return v ? ouvrees(ts(v), Date.now()) : 0; }
  function minsV(v) { return v ? ouvrees(ts(v), Date.now(), OUV_VROOM) : 0; }
  function minsB(v) { return v ? ouvrees(ts(v), Date.now(), OUV_BACS) : 0; }
  function tmV(v, sla, cap) {
    var m = minsV(v);
    return '<span class="tm ' + niv(m, sla) + '"><b>' + duree(m) + '</b><small>' + esc(cap || ('SLA ' + slaTxt(sla))) + '</small></span>';
  }
  function ouvert() { var n = Date.now(), p = partsP(n); return plagesJour(p.y, p.mo, p.d).some(function (x) { return n >= x[0] && n < x[1]; }); }
  function tmO(v, sla, cap) {
    var m = minsO(v);
    return '<span class="tm ' + niv(m, sla) + '"><b>' + duree(m) + '</b><small>' + esc(cap || ('SLA ' + slaTxt(sla))) + '</small></span>';
  }
  function tm(v, sla, cap) {
    var m = mins(v);
    return '<span class="tm ' + niv(m, sla) + '"><b>' + duree(m) + '</b><small>' + esc(cap || ('SLA ' + slaTxt(sla))) + '</small></span>';
  }
  // Icônes des canaux : celles de la fiche client (fiche-shell), à l'identique.
  var IC = {
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.3A9 9 0 1 0 12 3z"/><path d="M8.5 8.8c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .6.4l.7 1.6c0 .2.1.3 0 .5l-.4.5c-.1.2-.2.3 0 .5.6 1 1.4 1.6 2.3 2 .2.1.4.1.5 0l.5-.6c.1-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .5-.7 1.3-1.2 1.4-1.3.2-2.9-.7-4-1.7-.8-.8-1.6-1.9-1.7-3 0-.4 0-.8.2-1z" fill="currentColor" stroke="none"/>',
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 6.5L21 6"/>',
    sms: '<path d="M4 4.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H8l-4 3.5v-3.5H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/>',
    fiche: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17c.8-1.8 2.2-2.6 4-2.6s3.2.8 4 2.6"/>'
  };
  function svgIc(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }

  // v59 : téléphonie incluse dans les licences Connect et Full (socle v29).
  function __lmPeutAppeler() { return (typeof OD === 'undefined' || typeof OD.peut !== 'function' || OD.peut('appel')); }

  // v82 : module « plateau » (mode flux, tour de contrôle, rapport client).
  var __plateauP = null;
  function plateauApi() {
    var FW = frontWindow();
    var api = (FW && FW.__OD_PLATEAU__) || window.__OD_PLATEAU__;
    if (api) return Promise.resolve(api);
    if (__plateauP) return __plateauP;
    var o = null; try { o = FW.OD || window.OD; } catch (e) { o = window.OD; }
    var e = o && o.manifest && o.manifest.plateau;
    if (!e || !e.cdn_url) return Promise.resolve(null);
    __plateauP = new Promise(function (res) {
      var fini = false, sc = document.createElement('script');
      var fin = function (v) { if (fini) return; fini = true; if (!v) __plateauP = null; res(v); };
      sc.src = e.cdn_url; sc.async = true;
      sc.onload = function () { fin(window.__OD_PLATEAU__ || (FW && FW.__OD_PLATEAU__) || null); };
      sc.onerror = function () { fin(null); };
      setTimeout(function () { fin(null); }, 10000);
      document.head.appendChild(sc);
    });
    return __plateauP;
  }
  function hashCourant() { try { return frontWindow().location.hash || ''; } catch (e) { return ''; } }
  // Bouton discret posé au-dessus d'un écran v81 pour revenir au mode flux.
  function boutonRetour(el, libelle, fn) {
    var doc = el.ownerDocument || document;
    var b = doc.createElement('button'); b.type = 'button'; b.textContent = '← ' + libelle;
    b.style.cssText = 'font:800 13px "Nunito Sans",system-ui,sans-serif;margin:10px 16px 0;padding:8px 14px;border-radius:10px;border:1.5px solid #c9daf1;background:#fff;color:#1f4a85;cursor:pointer;min-height:38px';
    b.addEventListener('click', fn);
    el.insertBefore(b, el.firstChild);
  }
  async function lancerPosteFlux(el, ctx, u, opt) {
    var api = /plateau-liste/i.test(hashCourant()) ? null : await plateauApi();
    if (!api) return posteVroom(el, ctx, u, opt);
    var retour = function () { lancerPosteFlux(el, ctx, u, opt); };
    return api.poste(el, ctx, { user: u,
      liste: async function () {
        await posteVroom(el, ctx, u, opt);
        boutonRetour(el, 'Mode flux', retour);
      },
      // v86 : créer un lead et l'envoyer à un vendeur, puis revenir au flux.
      creer: async function () {
        await posteVroom(el, ctx, u, Object.assign({}, opt, { creer: true, retourFlux: retour }));
        boutonRetour(el, 'Mode flux', retour);
      } });
  }
  async function lancerSupervision(el, ctx, u, opt) {
    var api = /supervision-detail/i.test(hashCourant()) ? null : await plateauApi();
    if (!api) return posteSupervision(el, ctx, u, opt);
    return api.superviser(el, ctx, { user: u,
      ancien: async function () { await posteSupervision(el, ctx, u, opt); boutonRetour(el, 'Tour de contrôle', function () { lancerSupervision(el, ctx, u, opt); }); },
      poste: function () { return lancerPosteFlux(el, ctx, u, { apercu: false, role: opt.role }); } });
  }

  OD.define('lead-mgmt', {
    async mount(el, ctx) {
      var u = await utilisateur(ctx);
      var role = Number(u && u.ID_Role);
      var apercu = ROLES_APERCU.indexOf(role) !== -1 && demandeApercu();
      // v77 : le chef du plateau ouvre la supervision (le poste opérateur
      // reste accessible par #poste-operateur) ; admin et directeur de
      // groupe y viennent par #supervision.
      if (ROLES_PLATEAU.indexOf(role) !== -1 || ROLES_APERCU.indexOf(role) !== -1) {
        var hashSup = '';
        try { hashSup = frontWindow().location.hash || ''; } catch (e) {}
        var veutSup = ROLES_PLATEAU.indexOf(role) !== -1 ? !/poste-operateur/i.test(hashSup) : /supervision/i.test(hashSup);
        if (veutSup) {
          var estSup = false;
          try { var rs = await ctx.supabase.rpc('plateau_superviseur'); estSup = !rs.error && rs.data === true; } catch (e) {}
          if (estSup) return lancerSupervision(el, ctx, u, { role: role });
        }
      }
      if (ROLES_PLATEAU.indexOf(role) !== -1 || apercu) {
        return lancerPosteFlux(el, ctx, u, { apercu: apercu, role: role });
      }
      // v146 : nouveau lead management (refonte de décembre 2026), derrière
      // l'interrupteur leads_v2 du tenant. Vendeurs, chefs des ventes et
      // direction seulement ; le plateau, la supervision et le poste opérateur
      // restent ici. #ancien-lead dans l'adresse rouvre l'écran actuel.
      if (ROLES_LEADS_V2.indexOf(role) !== -1) {
        var hashV2 = '';
        try { hashV2 = frontWindow().location.hash || ''; } catch (e) {}
        if (!/ancien-lead|supervision|poste-operateur/i.test(hashV2)) {
          var v2 = false;
          try { var ra = await ctx.supabase.rpc(/nouveau-lead/i.test(hashV2) ? 'leads_v2_partiel' : 'leads_v2_actif'); v2 = !ra.error && ra.data === true; } catch (e) {}
          if (v2) {
            try {
              await chargerLeadsV2();
              return window.OD.modules.leads.mount(el, ctx);
            } catch (e) { console.error('[lead-mgmt] nouveau lead management indisponible, écran actuel', e); }
          }
        }
      }
      var poste = POSTE_DU_ROLE[role];
      if (poste) return posteSite(el, ctx, u, { poste: poste, role: role });
      var legacy = await chargerLegacy();
      return legacy.mount(el, ctx);
    }
  });

  // v146 : charge le module 'leads' (manifeste du tenant) s'il n'est pas déjà là.
  var ROLES_LEADS_V2 = [1, 2, 3, 4, 8];
  function chargerLeadsV2() {
    var OD = window.OD || {};
    if (OD.modules && OD.modules.leads) return Promise.resolve();
    var entree = OD.manifest && OD.manifest.leads;
    if (!entree || entree.source !== 'cdn' || !entree.cdn_url) return Promise.reject(new Error("module 'leads' absent du manifeste"));
    return new Promise(function (ok, ko) {
      var sc = document.createElement('script');
      sc.src = entree.cdn_url; sc.async = true;
      sc.onload = function () { (OD.modules && OD.modules.leads) ? ok() : ko(new Error("module 'leads' chargé sans définition")); };
      sc.onerror = function () { ko(new Error('chargement de leads.js impossible')); };
      document.head.appendChild(sc);
    });
  }


  // ==========================================================================
  //  Calendrier de période (même dessin que la gestion des ventes : un mois,
  //  deux clics). Partagé par le poste site et le poste VROOM.
  // ==========================================================================
  var __calDehors = null;
  function fermerCalendrier(doc) {
    var e = doc.getElementById('lm-dp'); if (e) e.remove();
    if (__calDehors) { doc.removeEventListener('mousedown', __calDehors, true); __calDehors = null; }
  }
  function ouvrirCalendrier(doc, FW, anchor, debut, surChoix) {
    if (doc.getElementById('lm-dp')) { fermerCalendrier(doc); return; }
    var pk = { mois: null, deb: null, fin: null, survol: null };
    var m0 = new Date(String(debut) + 'T12:00:00'); if (isNaN(m0)) m0 = new Date(); pk.mois = new Date(m0.getFullYear(), m0.getMonth(), 1);
    var pop = doc.createElement('div'); pop.id = 'lm-dp';
    var r = anchor.getBoundingClientRect();
    pop.style.cssText = 'position:fixed;z-index:99999;top:' + (r.bottom + 6) + 'px;left:' + Math.max(8, Math.min(r.left, ((FW && FW.innerWidth) || 1200) - 280)) + 'px';
    styleCalendrier(doc); doc.body.appendChild(pop);
    var ymd = function (y, m, d) { return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); };
    function choisir(a, b) { fermerCalendrier(doc); surChoix(a, b); }
    function cal() {
      var y = pk.mois.getFullYear(), m = pk.mois.getMonth(), p1 = new Date(y, m, 1), dec = (p1.getDay() + 6) % 7, nb = new Date(y, m + 1, 0).getDate();
      var auj = new Date(), today = ymd(auj.getFullYear(), auj.getMonth(), auj.getDate()), a = pk.deb, b = pk.fin || pk.survol;
      var lo = a && b ? (a < b ? a : b) : null, hi = a && b ? (a < b ? b : a) : null;
      var h = '<div class="kan-dp-box"><div class="kan-dp-head"><button type="button" data-nav="-1">‹</button><span>' + esc(p1.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })) + '</span><button type="button" data-nav="1">›</button></div><div class="kan-dp-grid">';
      ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function (x) { h += '<span class="kan-dp-dow">' + x + '</span>'; });
      for (var i = 0; i < dec; i++) h += '<span></span>';
      for (var d = 1; d <= nb; d++) {
        var ds = ymd(y, m, d), c = 'kan-dp-day';
        if (ds === today) c += ' today';
        if (pk.deb === ds || pk.fin === ds) c += ' sel'; else if (lo && hi && ds > lo && ds < hi) c += ' inr';
        h += '<span class="' + c + '" data-d="' + ds + '">' + d + '</span>';
      }
      return h + '</div><div class="kan-dp-foot">' + (pk.deb ? 'Cliquez la date de fin' : 'Cliquez la date de début') + '</div></div>';
    }
    function brancher() {
      pop.querySelectorAll('[data-nav]').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); pk.mois = new Date(pk.mois.getFullYear(), pk.mois.getMonth() + Number(b.getAttribute('data-nav')), 1); peindre(); }); });
      pop.querySelectorAll('.kan-dp-day').forEach(function (c) {
        c.addEventListener('click', function () { var ds = c.getAttribute('data-d'); if (!pk.deb || pk.fin) { pk.deb = ds; pk.fin = null; pk.survol = null; peindre(); return; } pk.fin = ds; var a = pk.deb, b = pk.fin; if (b < a) { var t = a; a = b; b = t; } choisir(a, b); });
        c.addEventListener('mouseenter', function () { if (pk.deb && !pk.fin && pk.survol !== c.getAttribute('data-d')) { pk.survol = c.getAttribute('data-d'); peindre(); } });
      });
    }
    function peindre() { pop.innerHTML = cal(); brancher(); }
    peindre();
    __calDehors = function (e) { if (!pop.contains(e.target) && e.target !== anchor && !anchor.contains(e.target)) fermerCalendrier(doc); };
    setTimeout(function () { doc.addEventListener('mousedown', __calDehors, true); }, 0);
  }
  function periodeDefaut() { var a = new Date(), d = new Date(Date.now() - 29 * 86400000); var f = function (x) { return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }; return { du: f(d), au: f(a) }; }
  function fmtPeriode(per) { var f = function (x) { return new Date(x + 'T12:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }); }; return f(per.du) + ' → ' + f(per.au); }
  function boutonPeriode(per) { return '<button type="button" class="k-range" data-a="dates" title="Leads reçus sur la période">📅 <span class="k-range-t">' + esc(fmtPeriode(per)) + '</span> <span class="k-caret">▾</span></button>'; }
  function styleCalendrier(doc) {
    if (doc.getElementById('lm-dp-style')) return;
    var st = doc.createElement('style'); st.id = 'lm-dp-style';
    st.textContent = '#lm-dp .kan-dp-box{background:#fff;border:1.5px solid #e8eef7;border-radius:12px;box-shadow:0 8px 30px rgba(42,94,169,.18);padding:13px;width:262px;font-family:"Nunito Sans",system-ui,sans-serif}'
      + '#lm-dp .kan-dp-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}'
      + '#lm-dp .kan-dp-head span{font-size:12px;font-weight:700;color:#2a5ea9;text-transform:capitalize}'
      + '#lm-dp .kan-dp-head button{width:26px;height:26px;border:1.5px solid #e8eef7;background:#fff;border-radius:8px;cursor:pointer;color:#2a5ea9;font-size:13px;line-height:1;padding:0}'
      + '#lm-dp .kan-dp-head button:hover{background:#f5f8fc}'
      + '#lm-dp .kan-dp-grid{display:grid;grid-template-columns:repeat(7,33px);gap:2px}'
      + '#lm-dp .kan-dp-dow{font-size:9px;color:#acc5e4;text-align:center;font-weight:800;padding-bottom:3px}'
      + '#lm-dp .kan-dp-day{height:29px;line-height:29px;text-align:center;font-size:11px;color:#2c2c2a;border-radius:7px;cursor:pointer}'
      + '#lm-dp .kan-dp-day:hover{background:#eef4fc}'
      + '#lm-dp .kan-dp-day.today{box-shadow:inset 0 0 0 1.5px #acc5e4}'
      + '#lm-dp .kan-dp-day.sel{background:#2a5ea9;color:#fff;font-weight:800}'
      + '#lm-dp .kan-dp-day.inr{background:#eef4fc}'
      + '#lm-dp .kan-dp-foot{margin-top:8px;text-align:center;font-size:10px;color:#9bb3d1;font-style:italic}';
    doc.head.appendChild(st);
  }

  // ==========================================================================
  //  LE POSTE DU PLATEAU VROOM
  // ==========================================================================
  async function posteVroom(el, ctx, user, opt) {
    var doc = el.ownerDocument || document;
    var sb = ctx.supabase;
    var FW = frontWindow();

    // ── Référentiels ──────────────────────────────────────────────────────
    var MOTIFS_ABANDON = ['Non intéressé par l\'offre', 'Non intéressé par le produit', 'Injoignable permanent',
      'Erreur du client', 'Doublon', 'Conserve son véhicule', 'Trop tôt', 'Véhicule réservé déjà vendu',
      'Délai de livraison trop important', 'Clôture manuelle'];
    var SLA_SITE = 120;          // un transfert du plateau doit être pris par le site en 2 h
    var REFRESH_MS = 60000;

    // ── État ──────────────────────────────────────────────────────────────
    var S = {
      tab: 'piscine', stock: false, age: 'frais', demoMode: false, univ: 'tous', per: periodeDefaut(), sources: null, campagne: null, miens: false,
      actions: null, actJours: 1, sitesCreation: null,   // v81
      kpis: null, piscine: [], rappels: [], arriere: [], transferts: [], campagnes: null, stockListe: null,
      ack: new Set(), vus: new Set(), frais: new Set(), premier: true,
      bacs: null,
      dr: null, // { sf, fiche, sites, vendeurs, site, envois }
      charge: false, erreur: null,
      rq: { q: '', res: null, err: null, seq: 0, t: null, focus: false },   // v104 : recherche
      flt: {}, equipe: null   // v105 : filtres
    };
    try { S.flt = JSON.parse(FW.localStorage.getItem('lmtc-flt') || '{}') || {}; } catch (e) { S.flt = {}; }
    try { (JSON.parse(FW.localStorage.getItem('lmtc-ack') || '[]') || []).forEach(function (x) { S.ack.add(x); }); } catch (e) {}
    var MOI = null;

    // ── Outils ────────────────────────────────────────────────────────────
    function libStatut(s) {
      return ({ 'A affecter': 'À affecter', 'Injoignable temporairement': 'Injoignable', 'Projet Long Terme': 'Projet long terme',
                'Abandonned': 'Abandonné', 'Interesse': 'Intéressé' })[s] || s || '';
    }
    function tagsLead(l) {
      var src = l.source_libelle || l.source_bacs || 'BACS';
      var h = tagTraitement(l) + (l.campagne ? '<span class="tag camp" title="' + esc(src + ' · ' + l.campagne) + '">' + esc(l.campagne.length > 52 ? l.campagne.slice(0, 50) + '…' : l.campagne) + '</span>'
                         : '<span class="tag">' + esc(src) + '</span>');
      if (l.statut_eff === 'Accepté') h += '<span class="tag warn">Accepté</span>';
      if (l.tentatives > 0) h += '<span class="tag warn">' + plural(l.tentatives, 'tentative') + '</span>';
      return h;
    }
    // v71 : univers VN / VO (champ Nature de BACS ; « Entreprise » = VN),
    // fraîcheur (moins de 24 h) et période de réception.
    function univ(l) {
      var n = String(l.nature || '').toUpperCase(), t = String(l.type_demande || '');
      if (n === 'VO' || /réservation vo/i.test(t)) return 'VO';
      if (n === 'VN' || n === 'ENTREPRISE' || /réservation vn/i.test(t)) return 'VN';
      return null;
    }
    function univCls(l) { var u = univ(l); return u === 'VN' ? ' vt-vn' : u === 'VO' ? ' vt-vo' : ''; }
    // v101 : un lead atelier n'est jamais « frais » : son délai est le RDV atelier.
    function frais(l) { if (l && l.traitement === 'atelier') return false; return mins(l.recu_le) < 1440 || minsB(l.recu_le) < 510; }
    // v77 : le chef du plateau revient à sa supervision depuis le poste opérateur.
    function aSupervision() { try { return /poste-operateur/i.test(FW.location.hash || '') && S.superviseur === true; } catch (e) { return false; } }
    // v77 : type de traitement BACS. ch1 = « Demande client (1h) » pas encore
    // traité, reçu il y a moins de 24 h ; ch48 = « Relance concession (48h) ».
    function ch1(l) { return !!(l && l.chrono && l.traitement === '1h' && frais(l)); }
    function ch48(l) { return !!(l && l.chrono && l.traitement === '48h' && mins(l.recu_le) < 4320); }
    // v101 : trafic atelier — l'échéance est le RDV d'atelier du client.
    function chAt(l) { return !!(l && l.traitement === 'atelier'); }
    function rdvAt(l) { return l.rdv_atelier || l.echeance || null; }
    function ordreAt(a, b) {
      var n = Date.now(), ta = ts(rdvAt(a)) || 0, tb = ts(rdvAt(b)) || 0, fa = ta >= n, fb = tb >= n;
      if (fa !== fb) return fa ? -1 : 1;
      return fa ? ta - tb : tb - ta;
    }
    function jourRdv(v) {
      var d = new Date(v), j = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'][d.getDay()];
      return j + ' ' + String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + ' ' + d.getHours() + 'h' + (d.getMinutes() ? String(d.getMinutes()).padStart(2, '0') : '');
    }
    function gaucheAtelier(l) {
      var r = rdvAt(l);
      if (!r) return '<span class="tm at"><b>RDV atelier ?</b><small>reçu le ' + esc(jour(l.recu_le)) + '</small></span>';
      var m = (ts(r) - Date.now()) / 60000, q;
      if (m >= 0) q = m < 60 ? 'dans ' + Math.max(1, Math.round(m)) + ' min' : m < 1440 ? 'dans ' + Math.round(m / 60) + ' h' : 'dans ' + Math.round(m / 1440) + ' j';
      else q = -m < 1440 ? 'passé auj.' : 'passé (' + Math.round(-m / 1440) + ' j)';
      return '<span class="tm at' + (m < 0 ? ' passe' : m < 1440 ? ' proche' : '') + '"><b>' + esc(jourRdv(r)) + '</b><small>RDV atelier · ' + esc(q) + '</small></span>';
    }
    function reste(l) { return l.echeance ? (ts(l.echeance) - Date.now()) / 60000 : null; }
    function hms(m) {
      m = Math.max(0, m);
      if (m >= 60) { var h = Math.floor(m / 60), r = Math.floor(m % 60); return h + ' h ' + String(r).padStart(2, '0'); }
      return Math.floor(m) + ' min ' + String(Math.floor((m % 1) * 60)).padStart(2, '0') + ' s';
    }
    function texteChrono(l) { var r = reste(l); return r == null ? '' : r > 0 ? 'reste ' + hms(r) : 'hors délai · ' + duree(-r); }
    function clsChrono(l) { var r = reste(l); return r == null ? '' : r <= 0 ? 'hors' : (l.traitement === '1h' ? (r <= 15 ? 'urg' : 'c1') : (r <= 12 * 60 ? 'urg48' : 'c48')); }
    function gaucheChrono(l) {
      return '<span class="tm chr ' + clsChrono(l) + '" data-ech="' + esc(l.echeance) + '" data-tr="' + esc(l.traitement) + '"><b>' + esc(texteChrono(l)) + '</b><small>'
        + 'échéance ' + esc(quand(l.echeance)) + '</small></span>';
    }
    function tagTraitement(l) {
      if (!l || !l.traitement) return '';
      if (l.traitement === 'atelier') return '<span class="tag at">Trafic atelier' + (l.rdv_atelier_type ? ' · ' + esc(String(l.rdv_atelier_type).toLowerCase()) : '') + '</span>';
      var t = l.traitement === '1h' ? 'Demande client (1h)' : 'Relance concession (48h)';
      return '<span class="tag ' + (l.traitement === '1h' ? 'crit' : 'warn') + '"' + (l.traitement_deduit ? ' title="Type de traitement déduit de la source : BACS ne l\'a pas encore transmis"' : '') + '>' + t + (l.traitement_deduit ? ' ?' : '') + '</span>';
    }
    function chronoLibres() { return S.piscine.filter(function (l) { return ch1(l) && verrouLibre(l); }).sort(function (a, b) { return ordreChrono(a) - ordreChrono(b); }); }
    // D'abord ceux qu'on peut encore sauver (échéance à venir, la plus proche),
    // puis ceux déjà hors délai (le plus récent d'abord).
    function ordreChrono(l) { var r = reste(l); return r > 0 ? r : 100000 - r; }
    function dansPeriode(l) {
      var d = l.recu_le ? new Date(l.recu_le) : null; if (!d) return true;
      var j = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      return j >= S.per.du && j <= S.per.au;
    }
    function okUniv(l) { var u = univ(l); return S.univ === 'tous' || !u || u === S.univ; }
    function vus(list) { return fc(list).filter(function (l) { return okUniv(l) && dansPeriode(l); }); }
    function libresTous() { return S.piscine.filter(function (l) { return verrouLibre(l) && okUniv(l); }); }
    function demande(l) {
      var p = [l.type_demande, l.modele].filter(Boolean);
      return p.length ? p.join(' · ') : (l.nature || 'Demande BACS');
    }
    function resumeQualif(q) {
      if (!q) return '';
      return [q.projet, q.modele, q.echeance ? 'échéance ' + String(q.echeance).toLowerCase() : null,
              q.reprise ? 'reprise ' + String(q.reprise).toLowerCase() : null, q.financement].filter(Boolean).join(' · ');
    }
    function verrouLibre(l) { return !l.verrou_par || (l.verrou_jusqu && ts(l.verrou_jusqu) < Date.now()); }
    function estMien(l) { return !verrouLibre(l) && Number(l.verrou_par) === Number(MOI); }
    // null = sources suivies par le groupe (choix serveur) ; [] = aucune, qu'on
    // ne peut pas envoyer telle quelle (le serveur la lirait comme « par défaut »).
    // ── Canal BACS ────────────────────────────────────────────────────────
    function ecritBacs() { return !!(S.bacs && S.bacs.ecrire_bacs); }
    // v60 : BACS doit être ouvert sur CE poste (session de l'opérateur). On
    // bloque AVANT le geste ; la base le refuserait de toute façon.
    function bloque() { return !S.demoMode && ecritBacs() && S.bacs.canal !== 'moi'; }
    function dis() { return bloque() ? ' disabled title="Ouvrez BACS dans un onglet de ce navigateur pour agir"' : ''; }
    var GESTES_BACS = ['prendre', 'qualifier', 'injoignable', 'long-terme', 'abandonner'];
    // Réveille l'extension pour qu'elle vide la file tout de suite (sans
    // effet si elle ne connaît pas encore ce signal : elle la videra au
    // prochain passage).
    function reveillerBacs() {
      try { if (OD.bacs && typeof OD.bacs.demander === 'function') OD.bacs.demander('vider_file', {}, 4000); } catch (e) {}
    }
    async function rafraichirBacs() {
      try { var b = await rpc('plateau_bacs_etat'); var avant = JSON.stringify(S.bacs); S.bacs = b; return avant !== JSON.stringify(b); }
      catch (e) { return false; }
    }
    function bandeauBacs() {
      var b = S.bacs; if (!b || !b.ecrire_bacs) return '';
      // v71 : une ligne discrète (les boutons sont grisés, avec la raison en infobulle).
      // Ce qui bloque, c'est l'absence de session BACS sur CE poste (règle du
      // 22/10 : un geste qui touche BACS exige BACS ouvert chez l'utilisateur).
      // L'identifiant BACS du compte n'est pas requis : il sert seulement à
      // mettre l'opérateur propriétaire du lead dans BACS.
      if (S.demoMode) return '<div class="demo-l" role="status"><b>Mode démonstration.</b><span>Tout est consultable et chaque geste se joue sur la fiche, mais rien n\'est enregistré, ni dans One Data ni dans BACS.</span><button type="button" class="btn sm" data-a="demo-off">Quitter la démonstration</button></div>';
      if (b.canal !== 'moi') return '<div class="bacs-l" role="status"><b>BACS fermé sur ce poste.</b><span>Prendre, transférer ou abandonner un lead s\'écrit dans BACS : ouvrez BACS dans un onglet de ce navigateur, avec l\'extension One Data. Les gestes se débloquent dès qu\'il répond.</span>'
        + '<button type="button" class="btn sm" data-a="demo-on">Mode démonstration</button></div>';
      var h = '';
      if (b.en_attente_vieux > 0) h += '<div class="bd warn"><b>' + plural(b.en_attente_vieux, 'geste attend', 'gestes attendent') + ' d\'être appliqué' + (b.en_attente_vieux > 1 ? 's' : '') + ' dans BACS.</b>'
        + '<span>Ils partent au prochain passage de l\'extension. Si cela dure, rechargez l\'onglet BACS.</span></div>';
      return h;
    }
    function sourcesArg() { return S.sources == null ? null : (S.sources.length ? S.sources : ['__aucune__']); }

    async function rpc(nom, args) {
      var r = await sb.rpc(nom, args || {});
      if (r.error) { var e = new Error(r.error.message || nom); e.code = r.error.code; throw e; }
      return r.data;
    }
    function messageErreur(e) {
      var m = String((e && e.message) || e || '');
      if (/Réservé au plateau/.test(m)) return 'Votre rôle n\'a pas accès au plateau.';
      if (/Failed to fetch|NetworkError/i.test(m)) return 'Connexion perdue. Réessayez dans un instant.';
      return m || 'Erreur inattendue';
    }

    // ── Cadre ─────────────────────────────────────────────────────────────
    injecterCss(doc);
    el.innerHTML = '';
    var root = doc.createElement('div');
    root.className = 'lmtc';
    el.appendChild(root);
    var ov = doc.createElement('div');           // panneau, fenêtres, toast : hors du flux de la page
    ov.className = 'lmtc lmtc-ov';
    ov.innerHTML = '<div class="scrim" hidden></div><aside class="drawer" hidden aria-label="Détail du lead"></aside><div class="toast" role="status" aria-live="polite"></div>';
    doc.body.appendChild(ov);
    var $scrim = ov.querySelector('.scrim'), $drawer = ov.querySelector('.drawer'), $toast = ov.querySelector('.toast');

    function toast(msg, err) {
      $toast.textContent = msg; $toast.classList.toggle('err', !!err); $toast.classList.add('on');
      clearTimeout(toast._t); toast._t = setTimeout(function () { $toast.classList.remove('on'); }, err ? 5200 : 3200);
    }

    root.innerHTML = '<section class="situ"><p class="situ-l"><span class="vr">Vroom Team</span></p><p class="situ-t">Chargement de le Pool BACS…</p></section>';

    // ── Chargement ────────────────────────────────────────────────────────
    async function charger() {
      // Le filtre de campagne n'est PAS envoyé au serveur : il ne s'applique qu'à
      // l'affichage des files. Les signaux et la situation restent ceux du plateau entier.
      var args = { p_sources: sourcesArg() };
      var res = await Promise.all([
        rpc('plateau_kpis'),
        rpc('plateau_file2', Object.assign({ p_vue: 'piscine' }, args)),
        rpc('plateau_file2', { p_vue: 'rappels' }),
        rpc('plateau_file2', { p_vue: 'transferts' }),
        S.stock ? rpc('plateau_file2', { p_vue: 'stock' }) : Promise.resolve(S.stockListe),
        S.tab === 'campagnes' ? rpc('plateau_campagnes', { p_jours: 90 }) : Promise.resolve(S.campagnes),
        rpc('plateau_bacs_etat').catch(function () { return S.bacs; }),
        S.superviseur == null ? rpc('plateau_superviseur').catch(function () { return false; }) : Promise.resolve(S.superviseur),
        rpc('plateau_file2', { p_vue: 'arriere' }).catch(function () { return null; })
      ]);
      if (Array.isArray(res[8])) S.arriere = res[8];
      S.superviseur = res[7] === true;
      S.bacs = res[6] || S.bacs;
      S.kpis = res[0] || {}; MOI = S.kpis.moi;
      S.piscine = res[1] || []; S.rappels = res[2] || []; S.transferts = res[3] || [];
      signalerArrivees();
      // v101 : un rafraîchissement lancé avant le clic sur « Stock accepté » ne doit
      // pas effacer le stock chargé entre-temps (restait sur « Chargement du stock… »).
      S.stockListe = res[4] || S.stockListe || null; S.campagnes = res[5] || S.campagnes || null;
      S.erreur = null; S.charge = true;
    }
    // v77 : un nouveau lead « Demande client (1h) » se signale (son,
    // notification du navigateur) ; le titre de l'onglet porte leur nombre.
    var connus1h = null, titreBase = null, audio = null;
    function bip() {
      try {
        if (!audio) { var AC = FW.AudioContext || FW.webkitAudioContext; if (!AC) return; audio = new AC(); }
        if (audio.state === 'suspended') audio.resume();
        [0, 0.22].forEach(function (d) {
          var o = audio.createOscillator(), g = audio.createGain();
          o.type = 'sine'; o.frequency.value = 880; g.gain.value = 0.0001;
          o.connect(g); g.connect(audio.destination);
          var t = audio.currentTime + d; g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
          o.start(t); o.stop(t + 0.2);
        });
      } catch (e) {}
    }
    function signalerArrivees() {
      var ids = S.piscine.filter(ch1).map(function (l) { return l.sf_lead_id; });
      if (connus1h) {
        var nv = S.piscine.filter(function (l) { return ch1(l) && !connus1h.has(l.sf_lead_id); });
        if (nv.length) {
          bip();
          var t = nv.length > 1 ? nv.length + ' nouveaux leads « Demande client (1h) »' : 'Nouveau lead « Demande client (1h) »';
          var b = nv.map(function (l) { return nomLead(l) + ' · ' + demande(l); }).slice(0, 3).join('\n');
          try { if (FW.Notification && FW.Notification.permission === 'granted') new FW.Notification(t, { body: b, tag: 'od-1h' }); } catch (e) {}
          toast(t + ' : ' + nomLead(nv[0]));
        }
      }
      connus1h = new Set(ids);
      try {
        var d = FW.document; if (titreBase == null) titreBase = d.title.replace(/^\(\d+ · 1 h\) /, '');
        var n = chronoLibres().length; d.title = (n ? '(' + n + ' · 1 h) ' : '') + titreBase;
      } catch (e) {}
    }
    function premierGeste() {
      try { if (FW.Notification && FW.Notification.permission === 'default') FW.Notification.requestPermission(); } catch (e) {}
      try { if (!audio) { var AC = FW.AudioContext || FW.webkitAudioContext; if (AC) audio = new AC(); } } catch (e) {}
      root.removeEventListener('click', premierGeste, true);
    }
    root.addEventListener('click', premierGeste, true);
    async function rafraichir(silencieux) {
      try { await charger(); }
      catch (e) { S.erreur = messageErreur(e); if (!silencieux) toast(S.erreur, true); }
      render();
    }

    // ── Signaux ───────────────────────────────────────────────────────────
    function signaux() {
      var out = [], k = S.kpis || {};
      if (S.bacs && S.bacs.echecs > 0) {
        var el0 = (S.bacs.echecs_leads || [])[0];
        out.push({ id: 'bacs-echec-' + S.bacs.echecs, niv: 'crit', k: 'Report BACS', t: null,
          titre: plural((S.bacs.echecs_leads || []).length || S.bacs.echecs, 'lead n\'a pas pu être mis à jour', 'leads n\'ont pas pu être mis à jour') + ' dans BACS',
          d: 'BACS a refusé le geste ou n\'a pas répondu après cinq essais. La fiche donne la raison et permet de relancer l\'envoi.',
          a: el0 ? [['Ouvrir la fiche', 'open', el0]] : [] });
      }
      // 1. Fraîcheur de la copie BACS : tout le reste en dépend.
      if (k.derniere_synchro) {
        var age = mins(k.derniere_synchro);
        if (age > 120) out.push({ id: 'sync-' + jour(k.derniere_synchro), niv: age > 1440 ? 'crit' : 'warn', k: 'Copie BACS', t: k.derniere_synchro,
          titre: 'BACS n\'a pas été relu depuis ' + duree(age),
          d: 'Les leads arrivés depuis le ' + quand(k.derniere_synchro) + ' ne sont pas encore ici. Ouvrez BACS avec l\'extension One Data pour relancer la synchronisation.', a: [] });
      }
      // 2. Nouveaux leads libres.
      var libres = S.piscine.filter(function (l) { return verrouLibre(l) && (l.statut_eff === 'A affecter' || l.statut_eff === 'Nouveau'); });
      libres.filter(function (l) { return mins(l.recu_le) < 15; }).forEach(function (l) {
        out.push({ id: 'new-' + l.sf_lead_id, niv: 'new', k: 'Nouveau lead', t: l.recu_le, titre: nomLead(l) + ' · ' + (l.source_libelle || l.source_bacs || 'BACS'),
          d: demande(l) + (l.site ? ' · ' + siteNom(l.site) : ''), a: [['Prendre', 'prendre', l.sf_lead_id]] });
      });
      // 3. Hors délai dans la piscine.
      var hd = libres.filter(function (l) { return frais(l) && minsV(l.recu_le) >= (l.sla_min || 120); })
        .sort(function (a, b) { return ts(a.recu_le) - ts(b.recu_le); });
      if (hd.length) out.push({ id: 'hd-' + hd.length + '-' + hd[0].sf_lead_id, niv: 'crit', k: 'Hors délai', t: hd[0].recu_le,
        titre: plural(hd.length, 'lead frais hors délai', 'leads frais hors délai') + ' dans le Pool',
        d: 'Le plus ancien : ' + nomLead(hd[0]) + ', ' + duree(mins(hd[0].recu_le)) + ' (' + (hd[0].source_libelle || 'BACS') + ', SLA ' + slaTxt(hd[0].sla_min || 120) + ').',
        a: [['Prendre le plus ancien', 'prendre', hd[0].sf_lead_id]] });
      // 4. Rappels : ceux de l'heure, un par un ; le retard, en un seul signal.
      var dus = S.rappels.filter(function (l) { return l.rappel_le && ts(l.rappel_le) <= Date.now() + 10 * 60000; });
      dus.filter(function (l) { return Math.abs(ts(l.rappel_le) - Date.now()) < 30 * 60000 && verrouLibre(l); }).slice(0, 4).forEach(function (l) {
        out.push({ id: 'rap-' + l.sf_lead_id + '-' + l.rappel_le, niv: 'warn', k: 'Rappel', t: l.rappel_le, titre: 'Rappeler ' + nomLead(l),
          d: libStatut(l.statut_eff) + (l.tentatives ? ' · ' + plural(l.tentatives, 'tentative') : '') + ' · ' + demande(l), a: [[__lmPeutAppeler() ? 'Appeler' : 'Prendre', 'prendre', l.sf_lead_id]] });
      });
      var retard = dus.filter(function (l) { return ts(l.rappel_le) < Date.now() - 30 * 60000; });
      if (retard.length) {
        var r0 = retard.slice().sort(function (a, b) { return ts(a.rappel_le) - ts(b.rappel_le); })[0];
        out.push({ id: 'retard-' + retard.length, niv: 'warn', k: 'Rappels en retard', t: r0.rappel_le,
          titre: plural(retard.length, 'rappel dépassé', 'rappels dépassés'),
          d: 'Le plus ancien : ' + nomLead(r0) + ', prévu le ' + quand(r0.rappel_le) + '. Rappelez, reprogrammez ou abandonnez.',
          a: [['Voir les rappels', 'tab', 'rappels']] });
      }
      // 5. Relais bloqué : transferts non pris par le site au-delà de 2 h.
      var bloques = S.transferts.filter(function (l) {
        var depuis = l.transfere_le || l.derniere_action_le;
        return l.id_lead && !l.od_contact_le && ['recu', 'resolu', 'attribue'].indexOf(l.od_statut) !== -1
          && depuis && mins(depuis) >= SLA_SITE && l.derniere_action !== 'relance_site';
      });
      var parSite = {};
      bloques.forEach(function (l) { var s = l.site || 'Site inconnu'; (parSite[s] = parSite[s] || []).push(l); });
      Object.keys(parSite).forEach(function (s) {
        var ls = parSite[s];
        out.push({ id: 'bloque-' + s + '-' + ls.length, niv: 'vr', k: 'Relais bloqué', t: ls[0].transfere_le || ls[0].derniere_action_le,
          titre: siteNom(s) + ' n\'a pas pris ' + (ls.length > 1 ? ls.length + ' transferts' : 'un transfert'),
          d: ls.slice(0, 4).map(function (l) { return nomLead(l) + ' (' + duree(minsO(l.transfere_le || l.derniere_action_le)) + ')'; }).join(', ') + '. SLA du site : 2 h.',
          a: [['Relancer le chef', 'relancer', ls.map(function (l) { return l.sf_lead_id; }).join(',')]] });
      });
      // 6. Les collègues au travail.
      S.piscine.concat(S.rappels).filter(function (l) { return !verrouLibre(l) && !estMien(l); }).slice(0, 3).forEach(function (l) {
        out.push({ id: 'resa-' + l.sf_lead_id + '-' + l.verrou_jusqu, niv: 'info', k: 'Plateau', t: l.verrou_jusqu,
          titre: propre(l.verrou_nom || 'Un collègue') + ' traite ' + nomLead(l), d: 'Réservé jusqu\'à ' + hh(l.verrou_jusqu) + ', puis libéré automatiquement.', a: [] });
      });
      // 7. Ce qui n'est dans aucune file par défaut.
      if (k.stock_acceptes_anciens > 0) out.push({ id: 'stock-' + k.stock_acceptes_anciens, niv: 'info', k: 'Stock', t: null,
        titre: plural(k.stock_acceptes_anciens, 'lead accepté', 'leads acceptés') + ' sans suite depuis plus de 14 j',
        d: 'Acceptés dans BACS par le plateau, jamais qualifiés ni abandonnés. Rappelez-les ou abandonnez-les avec un motif.',
        a: [['Voir le stock', 'stock', '1']] });
      return out.filter(function (s) { return !S.ack.has(s.id); });
    }

    function renderSignaux(list) {
      var h = '<div class="zh"><h2>Signaux <span class="cnt">' + list.length + '</span></h2><p>Ce qui vous arrive. Chaque signal porte son action.</p></div>';
      if (!list.length) return h + '<div class="sig-empty">Aucun signal en attente. Les nouveaux leads, les rappels dus et les transferts non pris apparaîtront ici.</div>';
      list.forEach(function (s) {
        h += '<div class="sg ' + s.niv + (S.frais.has(s.id) ? ' fresh' : '') + '"><span class="sg-m"></span><div>'
          + '<div class="sg-top"><span class="sg-k">' + esc(s.k) + '</span><span class="sg-h">' + (s.t ? esc(quand(s.t)) : '') + '</span></div>'
          + '<p class="sg-t">' + esc(s.titre) + '</p><p class="sg-d">' + esc(s.d) + '</p>'
          + '<div class="sg-a">' + s.a.map(function (a, i) { return '<button type="button" class="btn sm' + (i === 0 ? (s.niv === 'vr' ? ' vr' : ' pri') : '') + '" data-a="' + a[1] + '" data-id="' + esc(a[2]) + '">' + esc(a[0]) + '</button>'; }).join('')
          + '<button type="button" class="btn sm ghost" data-a="ack" data-id="' + esc(s.id) + '">Vu</button></div></div></div>';
      });
      return h;
    }

    // ── En-tête : une phrase et le bouton « suivant » (v62) ───────────────
    // v71 : le suivant = le lead FRAIS (moins de 24 h) le plus en retard sur
    // son délai. Sans lead frais, le plus récent des plus anciens : un lead de
    // trois semaines n'est plus le premier à appeler.
    function prochainVroom() {
      var c1 = chronoLibres(); if (c1.length) return c1[0];
      var libres = libresTous().filter(function (l) { return l.statut_eff === 'A affecter' || l.statut_eff === 'Nouveau'; });
      var fr = libres.filter(frais);
      if (fr.length) return fr.slice().sort(function (a, b) { return (mins(b.recu_le) - (b.sla_min || 120)) - (mins(a.recu_le) - (a.sla_min || 120)); })[0];
      var at = libres.filter(chAt).sort(ordreAt); if (at.length) return at[0];
      return libres.slice().sort(function (a, b) { return ts(b.recu_le) - ts(a.recu_le); })[0] || null;
    }
    function renderSituation() {
      var k = S.kpis || {};
      var libres = libresTous(), fr = libres.filter(frais), vieux = libres.length - fr.length;
      var hd = fr.filter(function (l) { return (l.statut_eff === 'A affecter' || l.statut_eff === 'Nouveau') && minsV(l.recu_le) >= (l.sla_min || 120); });
      var nom = propre([user && user.prenom, user && user.nom].filter(Boolean).join(' ')) || (user && user.nomComplet) || '';
      var c1 = chronoLibres(), c1ok = c1.filter(function (l) { return reste(l) > 0; });
      var p = (c1.length ? '<b class="t-crit">' + plural(c1.length, 'lead « Demande client (1h) »', 'leads « Demande client (1h) »') + '</b> à prendre'
          + (c1ok.length ? ', le prochain échoit dans <b class="t-crit" data-ech-txt="' + esc(c1ok[0].echeance) + '">' + esc(hms(reste(c1ok[0]))) + '</b>' : ', tous hors délai') + ' · ' : '')
        + '<b>' + plural(fr.length, 'lead frais', 'leads frais') + '</b> (moins de 24 h) dans le Pool BACS'
        + (hd.length ? ', dont <b class="t-crit">' + hd.length + ' hors délai</b>' : '')
        + (vieux ? ' · ' + plural(vieux, 'plus ancien', 'plus anciens') : '')
        + (nbDus() ? ' · <b class="t-warn">' + plural(nbDus(), 'rappel dû', 'rappels dus') + '</b>' : '')
        + ' · Aujourd\'hui : <b>' + (k.pris || 0) + ' pris</b>, <b>' + (k.qualifies || 0) + ' transférés</b>, <b>' + (k.abandonnes || 0) + ' abandonnés</b>.';
      var syncAge = k.derniere_synchro ? mins(k.derniere_synchro) : null;
      if (syncAge != null && syncAge > 120) p += ' <span class="' + (syncAge > 1440 ? 't-crit' : 't-warn') + '">BACS relu il y a ' + duree(syncAge) + '.</span>';
      var s = prochainVroom(), cta = '';
      if (s) {
        var m = mins(s.recu_le), sla = s.sla_min || 120;
        cta = '<button type="button" class="cta' + (ch1(s) ? ' cta1' : '') + '" data-a="prendre" data-id="' + esc(s.sf_lead_id) + '"' + dis() + '>Prendre le suivant<small>'
          + esc(nomLead(s)) + ' · ' + (ch1(s) ? 'Demande client (1h) · ' + texteChrono(s) : chAt(s) ? 'Trafic atelier · RDV ' + jourRdv(rdvAt(s)) : !frais(s) ? 'reçu le ' + jour(s.recu_le) : m >= sla ? 'hors délai de ' + duree(m - sla) : 'attend depuis ' + duree(m)) + '</small></button>';
      }
      var b = S.bacs || {};
      var voyant = !b.ecrire_bacs ? '' : '<span class="voyant ' + (b.canal !== 'moi' || b.echecs ? 'crit' : b.en_attente ? 'warn' : 'ok') + '">'
        + (b.canal !== 'moi' ? 'BACS fermé' : b.echecs ? plural(b.echecs, 'échec BACS', 'échecs BACS') : b.en_attente ? b.en_attente + ' en attente BACS' : 'BACS connecté') + '</span>';
      return '<section class="hello"><div class="hello-t"><p class="hello-l">Vroom Team' + (nom ? ' · ' + esc(nom) : '') + voyant
        + (opt.apercu ? ' · aperçu <button type="button" class="lien" data-a="quitter-apercu">revenir à la vue habituelle</button>' : '')
        + (aSupervision() ? ' · <button type="button" class="lien" data-a="supervision">supervision du plateau</button>' : '') + '</p>'
        + '<h1>' + (nom ? 'Bonjour ' + esc(nom.split(' ')[0]) : 'Vroom Team') + '</h1><p class="hello-p">' + p + '</p></div>' + cta + '</section>';
    }

    // ── Onglets ───────────────────────────────────────────────────────────
    function rappelsDus() { return fc(S.rappels).filter(function (l) { return okUniv(l) && l.rappel_le && ts(l.rappel_le) <= Date.now(); }); }
    function nbDus() { return rappelsDus().length; }
    function onglets() {
      var fr = vus(libresTous()).filter(frais);
      var hd = chronoLibres().length > 0 || fr.some(function (l) { return (l.statut_eff === 'A affecter' || l.statut_eff === 'Nouveau') && minsV(l.recu_le) >= (l.sla_min || 120); });
      var tr = vus(S.transferts);
      return [['piscine', 'Pool BACS', fr.length, hd, 'v'],
              ['rappels', 'Rappels dus', nbDus(), nbDus() > 0, 'r'],
              ['transferts', 'Transferts', tr.length, false, 'b'],
              ['campagnes', 'Campagnes', null, false, 'b'],
              ['actions', 'Mes actions', null, false, 'b']];
    }
    function outilsVroom() {
      return '<div class="outils"><input type="search" data-x="vr-q" autocomplete="off" aria-label="Rechercher un lead" placeholder="Rechercher un lead : nom, téléphone, e-mail…" value="' + esc(S.rq.q) + '" style="flex:1 1 260px;min-width:220px;font:inherit;font-size:13.5px;font-weight:700;color:#1F4A85;padding:8px 12px;border:1.5px solid #d6e2f2;border-radius:10px;background:#fff;outline:none">'
        + '<button type="button" class="btn sm pri" data-a="nouveau">+ Nouveau lead</button><div class="seg-u" role="group" aria-label="Univers">' + [['tous', 'VN + VO'], ['VN', 'VN'], ['VO', 'VO']].map(function (o) {
        return '<button type="button" class="' + (S.univ === o[0] ? 'on' : '') + '" data-a="univ" data-id="' + o[0] + '" aria-pressed="' + (S.univ === o[0]) + '">' + (o[0] !== 'tous' ? '<i class="pt vt-' + o[0].toLowerCase() + '"></i>' : '') + o[1] + '</button>'; }).join('') + '</div>'
        + boutonPeriode(S.per) + '</div>';
    }
    function renderTabs() {
      return '<div class="tabs" role="tablist">' + onglets().map(function (o) {
        var on = o[0] === S.tab;
        return '<button type="button" role="tab" aria-selected="' + on + '" class="' + (on ? 'on' : '') + (o[4] ? ' t-' + o[4] : '') + '" data-a="tab" data-id="' + o[0] + '">' + esc(o[1])
          + (o[2] != null ? ' <span class="cnt ' + (o[2] === 0 ? 'z' : (o[0] === 'campagnes' ? 'g' : (o[3] ? 'c' : ''))) + '">' + o[2] + '</span>' : '') + '</button>';
      }).join('') + '</div>';
    }
    function fc(list) { return S.campagne ? (list || []).filter(function (l) { return l.campagne === S.campagne; }) : (list || []); }
    // Bandeau visible sur TOUS les onglets tant qu'un filtre de campagne est actif.
    function bandeau1h() {
      if (S.tab === 'piscine' && !S.stock && S.age === 'frais') return '';
      var c1 = chronoLibres(); if (!c1.length) return '';
      return '<div class="b1h" role="status"><div class="b1h-t"><b>' + plural(c1.length, 'lead « Demande client (1h) » attend', 'leads « Demande client (1h) » attendent') + '</b><span>Pénalité constructeur au-delà d\'une heure.</span></div><div class="b1h-l">'
        + c1.slice(0, 3).map(function (l) {
          return '<div class="b1h-i"><span class="tm chr ' + clsChrono(l) + '" data-ech="' + esc(l.echeance) + '" data-tr="1h"><b>' + esc(texteChrono(l)) + '</b></span><span class="b1h-n">' + esc(nomLead(l)) + '<small>' + esc(demande(l)) + '</small></span>'
            + '<button type="button" class="btn sm pri" data-a="prendre" data-id="' + esc(l.sf_lead_id) + '"' + dis() + '>Prendre</button></div>';
        }).join('') + '</div>' + (c1.length > 3 ? '<button type="button" class="lien" data-a="age" data-id="frais">Voir les ' + c1.length + '</button>' : '') + '</div>';
    }
    function bandeauFiltre() {
      if (!S.campagne) return '';
      var n = [[fc(S.piscine).length, 'à traiter'], [fc(S.rappels).length, 'en rappel'], [fc(S.transferts).length, 'transféré', 'transférés']];
      return '<div class="filtre-actif"><span><b>Filtre campagne</b> ' + esc(S.campagne) + '</span><span class="fa-n">'
        + n.map(function (x) { return x[0] + ' ' + (x[0] > 1 && x[2] ? x[2] : x[1]); }).join(' · ')
        + '</span><button type="button" class="btn sm" data-a="campagne" data-id="">Retirer le filtre</button></div>';
    }

    // ── Vues ──────────────────────────────────────────────────────────────
    function actionLigne(l, verbe) {
      if (estMien(l)) return '<button type="button" class="btn pri" data-a="open" data-id="' + esc(l.sf_lead_id) + '">Reprendre</button>';
      if (!verrouLibre(l)) return '<span class="resa-l">Réservé par ' + esc(propre(l.verrou_nom || 'un collègue')) + '<br>jusqu\'à ' + hh(l.verrou_jusqu) + '</span>';
      return '<button type="button" class="btn pri" data-a="prendre" data-id="' + esc(l.sf_lead_id) + '"' + dis() + '>' + esc(verbe || 'Prendre') + '</button>';
    }
    function ligneLead(l, gauche, verbe) {
      return '<div class="lr' + (!verrouLibre(l) && !estMien(l) ? ' resa' : '') + (ch1(l) ? ' ch1' : ch48(l) ? ' ch48' : univCls(l)) + '" data-a="open" data-id="' + esc(l.sf_lead_id) + '" tabindex="0">'
        + '<div>' + gauche + '</div>'
        + '<div><span class="lr-n">' + esc(nomLead(l)) + '</span> <span class="lr-v">' + esc(l.site ? siteNom(l.site) : (l.ville || '')) + '</span><p class="lr-d">' + esc(demande(l)) + '</p><div class="tags">' + tagsLead(l) + '</div></div>'
        + '<div class="lr-a">' + actionLigne(l, verbe) + '</div></div>';
    }
    function chipsSources() {
      var k = S.kpis || {}, src = (k.sources || []).filter(function (s) { return s.code !== 'bacs_atelier'; });
      if (!src.length) return '';
      var actives = S.sources || src.filter(function (s) { return s.suivi; }).map(function (s) { return s.code; });
      return '<div class="chips filtres" aria-label="Sources">' + src.map(function (s) {
        var on = actives.indexOf(s.code) !== -1;
        return '<button type="button" class="fchip' + (on ? ' on' : '') + '" data-a="source" data-id="' + esc(s.code) + '" aria-pressed="' + on + '">' + esc(s.libelle) + ' <span class="num">' + s.n + '</span></button>';
      }).join('') + '</div>';
    }
    function vuePiscine() {
      var k = S.kpis || {};
      var base = F(vus(S.piscine).filter(okUniv), 'pool'), nFr = base.filter(frais).length;
      var h = '<div class="barre"><div class="seg"><button type="button" class="' + (!S.stock && S.age === 'frais' ? 'on' : '') + '" data-a="age" data-id="frais">Moins de 24 h <span class="num">' + nFr + '</span></button>'
        + '<button type="button" class="' + (!S.stock && S.age === 'vieux' ? 'on' : '') + '" data-a="age" data-id="vieux">Plus de 24 h <span class="num">' + (base.length - nFr) + '</span></button>'
        + '<button type="button" class="' + (S.stock ? 'on' : '') + '" data-a="stock" data-id="1">Stock accepté <span class="num">' + (S.stockListe ? vus(S.stockListe).length : (k.stock_acceptes_anciens || 0)) + '</span></button></div>'
        + (!S.stock ? chipsSources() : '') + '</div><div class="list">';
      var ls = S.stock ? F(vus(S.stockListe || []), 'pool') : base.filter(function (l) { return S.age === 'frais' ? frais(l) : !frais(l); });
      if (!S.stock) ls.sort(S.age === 'frais' ? function (a, b) { return (mins(b.recu_le) - (b.sla_min || 120)) - (mins(a.recu_le) - (a.sla_min || 120)); } : function (a, b) { return ts(b.recu_le) - ts(a.recu_le); });
      // v101 : trafic atelier regroupé, par date de RDV atelier (à venir d'abord).
      var gAt = S.stock ? [] : ls.filter(chAt).sort(ordreAt);
      if (gAt.length) ls = ls.filter(function (l) { return !chAt(l); });
      function blocAtelier() {
        if (!gAt.length) return '';
        var t = '<p class="grp gat">Trafic atelier · par date de RDV atelier <span class="num">' + gAt.length + '</span></p>';
        gAt.forEach(function (l) { t += ligneLead(l, gaucheAtelier(l), l.statut_eff === 'Accepté' ? 'Rappeler' : 'Prendre'); });
        return t;
      }
      if (!S.stock && S.age === 'vieux' && gAt.length) {
        h += blocAtelier();
        if (ls.length) h += '<p class="grp g0">Autres leads de plus de 24 h</p>';
        gAt = [];
      }
      // v77 : les leads « Demande client (1h) » d'abord, quels que soient les
      // filtres VN / VO et la période ; puis les « Relance concession (48h) ».
      if (!S.stock && S.age === 'frais') {
        var g1 = F(S.piscine, 'pool').filter(ch1).sort(function (a, b) { return ordreChrono(a) - ordreChrono(b); });
        var g48 = ls.filter(function (l) { return !ch1(l) && ch48(l); }).sort(function (a, b) { return ts(a.echeance) - ts(b.echeance); });
        var reste0 = ls.filter(function (l) { return !ch1(l) && !ch48(l); });
        if (g1.length) {
          h += '<p class="grp g1">Demande client (1h) · à prendre maintenant <span class="num">' + g1.length + '</span></p>';
          g1.forEach(function (l) { h += ligneLead(l, gaucheChrono(l), l.statut_eff === 'Accepté' ? 'Rappeler' : 'Prendre'); });
        }
        if (g48.length) {
          h += '<p class="grp g48">Relance concession (48h) <span class="num">' + g48.length + '</span></p>';
          g48.forEach(function (l) { h += ligneLead(l, gaucheChrono(l), l.statut_eff === 'Accepté' ? 'Rappeler' : 'Prendre'); });
        }
        h += blocAtelier();
        if ((g1.length || g48.length || gAt.length) && reste0.length) h += '<p class="grp g0">Autres leads de moins de 24 h</p>';
        ls = reste0;
        if (!ls.length && (g1.length || g48.length || gAt.length)) return h + '</div><p class="foot">Prendre réserve le lead à votre nom ' + (k.verrou_minutes || 5) + ' min. Les leads « Demande client (1h) » sont pénalisés par le constructeur au-delà d\'une heure.</p>';
      }
      if (S.stock && !S.stockListe) h += '<div class="empty">Chargement du stock…</div>';
      else if (!ls.length && !(S.age === 'vieux' && h.indexOf('grp gat') > -1)) h += '<div class="empty">' + (S.campagne ? 'Aucun lead de cette campagne à traiter.' : S.stock ? 'Aucun lead en stock.' : S.age === 'frais' ? 'Aucun lead de moins de 24 h à prendre.' : 'Aucun lead de plus de 24 h dans le Pool BACS.') + '</div>';
      ls.forEach(function (l) {
        var gauche = S.stock || !frais(l)
          ? '<span class="tm crit"><b>' + duree(mins(l.recu_le)) + '</b><small>reçu le ' + jour(l.recu_le) + '</small></span>'
          : tmV(l.recu_le, l.sla_min || 120);
        h += ligneLead(l, gauche, S.stock || l.statut_eff === 'Accepté' ? 'Rappeler' : 'Prendre');
      });
      return h + '</div><p class="foot">Prendre réserve le lead à votre nom ' + (k.verrou_minutes || 5) + ' min.' + (S.stock ? ' Stock : leads acceptés il y a plus de 14 jours, sans suite.' : '') + '</p>';
    }
    function vueRappels() {
      var ls = F(fc(S.rappels), 'rappel').filter(function (l) { return okUniv(l) && (!S.miens || Number(l.derniere_action_par) === Number(MOI)); })
        .sort(function (a, b) { return ts(a.rappel_le) - ts(b.rappel_le); });
      var h = '<div class="barre"><span class="lbl-s">' + plural(nbDus(), 'rappel dû', 'rappels dus') + ' sur ' + plural(fc(S.rappels).filter(okUniv).length, 'programmé', 'programmés') + '.</span><div class="ph-r"><div class="seg"><button type="button" class="' + (!S.miens ? 'on' : '') + '" data-a="miens" data-id="">Tout le plateau</button><button type="button" class="' + (S.miens ? 'on' : '') + '" data-a="miens" data-id="1">Les miens</button></div></div></div><div class="list">';
      if (!ls.length) h += '<div class="empty">' + (S.campagne ? 'Aucun rappel pour cette campagne.' : 'Aucun rappel programmé.') + '</div>';
      ls.forEach(function (l) {
        var due = ts(l.rappel_le) - Date.now();
        var cls = due <= 0 ? 'crit' : (due < 15 * 60000 ? 'warn' : 'ok');
        var b = due <= 0 ? (due > -15 * 60000 ? 'Maintenant' : 'retard ' + duree(-due / 60000)) : 'dans ' + duree(due / 60000);
        var gauche = '<span class="tm ' + cls + '"><b>' + b + '</b><small>prévu ' + (quand(l.rappel_le).length > 5 ? 'le ' : 'à ') + esc(quand(l.rappel_le)) + '</small></span>';
        h += ligneLead(l, gauche, __lmPeutAppeler() ? 'Appeler' : 'Traiter').replace('<div class="tags">', '<div class="tags"><span class="tag ' + (l.statut_eff === 'Projet Long Terme' ? 'vr' : 'warn') + '">' + esc(libStatut(l.statut_eff)) + '</span>');
      });
      // v102 : arriéré BACS — rappels promis avant l'arrivée de la Vroom Team dans
      // One Data (06/11), hors compteur, servis en dernier par « Lead suivant ».
      var arr = F(fc(S.arriere || []), 'rappel').filter(function (l) { return okUniv(l) && (!S.miens || Number(l.derniere_action_par) === Number(MOI)); })
        .sort(function (a, b) { return ts(a.rappel_le) - ts(b.rappel_le); });
      if (arr.length) {
        h += '<p class="grp garr">Arriéré BACS · rappels promis avant le 06/11 <span class="num">' + arr.length + '</span></p>';
        arr.forEach(function (l) {
          var gauche = '<span class="tm arr"><b>' + esc(jour(l.rappel_le)) + '</b><small>promis il y a ' + esc(duree(mins(l.rappel_le))) + '</small></span>';
          h += ligneLead(l, gauche, __lmPeutAppeler() ? 'Appeler' : 'Traiter').replace('<div class="tags">', '<div class="tags"><span class="tag">' + esc(libStatut(l.statut_eff)) + '</span>');
        });
      }
      return h + '</div>';
    }
    function etatTransfert(l) {
      var depuis = l.transfere_le || l.derniere_action_le;
      if (l.od_contact_le) return '<span class="tag ok">Contacté' + (l.od_vendeur ? ' par ' + esc(propre(l.od_vendeur)) : '') + (depuis && ts(l.od_contact_le) > ts(depuis) ? ' en ' + duree((ts(l.od_contact_le) - ts(depuis)) / 60000) : '') + '</span>';
      if (l.od_statut === 'converti') return '<span class="tag ok">Converti</span>';
      if (l.od_statut === 'perdu' || l.od_statut === 'rejete') return '<span class="tag">Clos par le site</span>';
      if (!l.id_lead) return '<span class="tag">Suivi dans BACS</span>';
      if (l.derniere_action === 'relance_site') return '<span class="tag vr">Chef relancé</span>';
      if (depuis && mins(depuis) >= SLA_SITE) return '<button type="button" class="btn sm vr" data-a="relancer" data-id="' + esc(l.sf_lead_id) + '">Relancer le chef</button>';
      return '<span class="tag">En attente' + (l.od_vendeur ? ' chez ' + esc(propre(l.od_vendeur)) : ' sur le site') + '</span>';
    }
    function vueTransferts() {
      var ls = F(vus(S.transferts), 'transfert').filter(function (l) { return !S.miens || Number(l.derniere_action_par) === Number(MOI); });
      var h = '<div class="barre"><span class="lbl-s">Le site a 2 h pour prendre un transfert.</span><div class="ph-r"><div class="seg"><button type="button" class="' + (!S.miens ? 'on' : '') + '" data-a="miens" data-id="">Tout le plateau</button><button type="button" class="' + (S.miens ? 'on' : '') + '" data-a="miens" data-id="1">Les miens</button></div></div></div><div class="list">';
      if (!ls.length) h += '<div class="empty">' + (S.campagne ? 'Aucun transfert pour cette campagne sur la période.' : 'Aucun transfert sur la période.') + '</div>';
      ls.forEach(function (l) {
        var depuis = l.transfere_le || l.derniere_action_le;
        var attente = l.id_lead && !l.od_contact_le && ['recu', 'resolu', 'attribue'].indexOf(l.od_statut) !== -1 && depuis;
        var gauche = attente ? tmO(depuis, SLA_SITE, 'sur le site · SLA 2 h')
          : '<span class="tm neutre"><b>' + esc(depuis ? jour(depuis) : jour(l.recu_le)) + '</b><small>' + (depuis ? 'transféré' : 'reçu') + '</small></span>';
        var q = resumeQualif(l.qualification);
        h += '<div class="lr' + univCls(l) + '" data-a="open" data-id="' + esc(l.sf_lead_id) + '" tabindex="0"><div>' + gauche + '</div>'
          + '<div><span class="lr-n">' + esc(nomLead(l)) + '</span> <span class="lr-v">→ ' + esc(siteNom(l.site) || 'site non renseigné') + '</span><p class="lr-d">' + esc(q || demande(l)) + '</p><div class="tags">' + tagsLead(l) + '</div></div>'
          + '<div class="lr-a">' + etatTransfert(l) + '</div></div>';
      });
      return h + '</div>';
    }
    function vueCampagnes() {
      var h = '';
      if (!S.campagnes) return h + '<div class="empty">Chargement des campagnes…</div>';
      if (!S.campagnes.length) return h + '<div class="empty">Aucune campagne sur la période.</div>';
      h += '<div class="scroll"><table class="camp-t"><thead><tr><th>Campagne</th><th>Reçus</th><th>À prendre</th><th>Acceptés</th><th>En rappel</th><th>Qualifiés</th><th>Aban&shy;donnés</th><th>Taux de qualif.</th><th></th></tr></thead><tbody>';
      S.campagnes.forEach(function (c) {
        var taux = c.recus ? Math.round(100 * c.qualifies / c.recus) : 0;
        var ouverts = Number(c.a_prendre) + Number(c.acceptes) + Number(c.rappels);
        var sans = c.campagne === '(sans nom de campagne)';
        var actif = S.campagne === c.campagne;
        h += '<tr' + (actif ? ' class="actif"' : '') + '><td class="l">' + esc(c.campagne) + '<small>dernier lead le ' + esc(jour(c.dernier)) + '</small></td>'
          + '<td class="num">' + c.recus + '</td><td class="num">' + (c.a_prendre || '<span class="na">0</span>') + '</td>'
          + '<td class="num">' + (c.acceptes || '<span class="na">0</span>') + '</td><td class="num">' + (c.rappels || '<span class="na">0</span>') + '</td>'
          + '<td class="num">' + (c.qualifies || '<span class="na">0</span>') + '</td><td class="num">' + (c.abandonnes || '<span class="na">0</span>') + '</td>'
          + '<td><span class="prog"><span class="num">' + taux + ' %</span><span class="bar' + (taux < 10 ? ' low' : '') + '"><i style="width:' + Math.min(100, taux) + '%"></i></span></span></td>'
          + '<td class="act-c">' + (actif ? '<button type="button" class="btn sm" data-a="campagne" data-id="">Retirer</button>'
              : ouverts && !sans ? '<button type="button" class="btn sm" data-a="campagne" data-id="' + esc(c.campagne) + '">Filtrer</button>' : '') + '</td></tr>';
      });
      return h + '</tbody></table></div><p class="foot">Un lead est compté dans la colonne de son statut actuel : statut BACS, ou celui du dernier geste One Data s\'il est plus récent que la copie BACS. « Filtrer » restreint le Pool, les rappels et les transferts à la campagne ; les signaux restent ceux de tout le plateau.</p>';
    }
    // v81 : ce que l'opérateur a fait, dans One Data et directement dans BACS.
    function vueActions() {
      var h = '<div class="barre"><span class="lbl-s">Vos gestes, dans One Data et directement dans BACS. Une erreur : « Corriger » la reporte dans BACS.</span><div class="ph-r"><div class="seg">'
        + [[1, 'Aujourd\'hui'], [2, 'Depuis hier'], [7, '7 jours']].map(function (o) {
            return '<button type="button" class="' + (S.actJours === o[0] ? 'on' : '') + '" data-a="act-jours" data-id="' + o[0] + '">' + o[1] + '</button>'; }).join('')
        + '</div></div></div><div class="list">';
      if (!S.actions) return h + '<div class="empty">Chargement de vos actions…</div></div>';
      if (!S.actions.length) return h + '<div class="empty">Aucune action sur la période.</div></div>';
      var actF = F(S.actions, 'action');
      if (!actF.length) h += '<div class="empty">Aucune action ne correspond aux filtres.</div>';
      actF.forEach(function (a) {
        var et = a.correction_attente ? '<span class="tag warn">Correction en attente du superviseur</span>'
          : a.etat_bacs === 'fait' ? '<span class="tag ok">Reporté dans BACS</span>'
          : a.etat_bacs === 'echec' ? '<span class="tag crit" title="' + esc(a.erreur_bacs || '') + '">Refusé par BACS</span>'
          : a.etat_bacs === 'abandonne' ? '<span class="tag">Non reporté</span>'
          : a.etat_bacs ? '<span class="tag warn">En route vers BACS</span>'
          : a.origine === 'BACS' ? '<span class="tag">Fait dans BACS</span>' : '';
        h += '<div class="lr"><div><span class="tm neutre"><b>' + esc(hh(a.le)) + '</b><small>' + esc(jour(a.le)) + '</small></span></div>'
          + '<div><span class="lr-n">' + esc(propre(a.nom) || 'Client') + '</span> <span class="lr-v">' + esc(a.site ? siteNom(a.site) : '') + '</span>'
          + '<p class="lr-d">' + esc(a.libelle || '') + '</p><div class="tags">' + et
          + (a.statut_actuel ? '<span class="tag">BACS : ' + esc(libStatut(a.statut_actuel)) + '</span>' : '')
          + (a.etat_bacs === 'echec' && a.erreur_bacs ? '<span class="tag crit">' + esc(String(a.erreur_bacs).slice(0, 120)) + '</span>' : '') + '</div></div>'
          + '<div class="lr-a">' + (a.corrigeable && !a.correction_attente ? '<button type="button" class="btn" data-a="corriger" data-id="' + esc(a.sf_lead_id) + '"' + dis() + '>Corriger</button>' : '') + '</div></div>';
      });
      return h + '</div><p class="foot">Les gestes faits directement dans BACS apparaissent quelques minutes après (collecte de l\'historique BACS).</p>';
    }
    async function chargerActions() {
      try { S.actions = await rpc('plateau_mes_actions', { p_jours: S.actJours }) || []; }
      catch (e) { S.actions = S.actions || []; toast(messageErreur(e), true); }
      render();
    }

    // ── v104 : recherche d'un lead ─────────────────────────────────────────
    var RQ_PRENABLE = { piscine: 1, rappels: 1, arriere: 1, stock: 1 };
    function rqEtat(x) {
      var st = libStatut(x.statut_eff || x.statut_bacs || '');
      if (x.vue === 'piscine') return 'Pool BACS · ' + st;
      if (x.vue === 'rappels') return 'Rappel promis ' + quand(x.rappel_le);
      if (x.vue === 'arriere') return 'Arriéré BACS';
      if (x.vue === 'stock') return 'Stock accepté';
      if (x.vue === 'transferts') return 'Transmis' + (x.site ? ' à ' + siteNom(x.site) : '');
      return 'Hors Pool · BACS : ' + (st || '?') + (x.proprio_bacs ? ' · ' + propre(x.proprio_bacs) : '');
    }
    function vueRecherche() {
      var X = S.rq, ls = X.res || [];
      var h = '<div class="barre"><span class="lbl-s">' + (X.err ? esc(X.err) : X.res == null ? 'Recherche en cours…'
        : ls.length ? plural(ls.length, 'lead trouvé', 'leads trouvés') + ' pour « ' + esc(X.q.trim()) + ' » · dans le Pool et ailleurs' : 'Aucun lead ne correspond à « ' + esc(X.q.trim()) + ' ».')
        + '</span><div class="ph-r"><button type="button" class="btn sm" data-a="rq-effacer">Effacer la recherche</button></div></div><div class="list">';
      ls.forEach(function (x) {
        var dem = [x.source_bacs, x.modele, x.site ? siteNom(x.site) : ''].filter(Boolean).join(' · ');
        var act = RQ_PRENABLE[x.vue] ? actionLigne(x, x.vue === 'rappels' || x.vue === 'arriere' || x.vue === 'stock' || x.statut_eff === 'Accepté' ? 'Rappeler' : 'Prendre')
          : '<button type="button" class="btn" data-a="open" data-id="' + esc(x.sf_lead_id) + '">Voir</button>';
        h += '<div class="lr" data-a="open" data-id="' + esc(x.sf_lead_id) + '" tabindex="0">'
          + '<div><span class="tm neutre"><b>' + esc(x.recu_le ? jour(x.recu_le) : '—') + '</b><small>reçu</small></span></div>'
          + '<div><span class="lr-n">' + esc(nomLead(x)) + '</span> <span class="lr-v">' + esc(x.telephone || '') + '</span>'
          + '<p class="lr-d">' + esc(dem) + '</p><div class="tags"><span class="tag' + (RQ_PRENABLE[x.vue] ? ' camp' : '') + '">' + esc(rqEtat(x)) + '</span>'
          + (x.campagne ? '<span class="tag">' + esc(x.campagne.length > 52 ? x.campagne.slice(0, 50) + '…' : x.campagne) + '</span>' : '') + '</div></div>'
          + '<div class="lr-a">' + act + '</div></div>';
      });
      return h + '</div><p class="foot">La recherche porte sur tous les leads BACS de la copie One Data (nom, téléphone, e-mail, identifiant BACS), quels que soient les filtres.</p>';
    }
    async function chercherRq() {
      var X = S.rq, seq = ++X.seq, q = X.q.trim();
      if (q.length < 2) { X.res = null; X.err = null; render(); return; }
      X.res = null; X.err = null; render();
      try { var r = await rpc('plateau_chercher', { p_q: q }); if (seq !== X.seq) return; X.res = Array.isArray(r) ? r : []; }
      catch (e) { if (seq !== X.seq) return; X.res = []; X.err = messageErreur(e); }
      render();
    }
    // ── v105 : filtres de la vue liste ──────────────────────────────────────
    function perDefaut() { var p0 = periodeDefaut(); return S.per && S.per.du === p0.du && S.per.au === p0.au; }
    function fActif() { var f = S.flt || {}; return !!(f.site || f.trt || f.src || f.delai || f.statut || f.op); }
    function trtDe(l) { return l.traitement === '1h' ? '1h' : l.traitement === '48h' ? '48h' : l.traitement === 'atelier' ? 'atelier' : 'autre'; }
    function delaiDe(l, kind) {
      if (kind === 'rappel') return l.rappel_le && ts(l.rappel_le) <= Date.now() ? 'retard' : 'temps';
      if (kind === 'transfert') {
        var dep = l.transfere_le || l.derniere_action_le;
        var att = l.id_lead && !l.od_contact_le && ['recu', 'resolu', 'attribue'].indexOf(l.od_statut) !== -1 && dep;
        return !att ? 'sans' : mins(dep) >= SLA_SITE ? 'retard' : 'temps';
      }
      if (l.echeance) return ts(l.echeance) < Date.now() ? 'retard' : 'temps';
      if (l.recu_le && l.sla_min) return minsV(l.recu_le) >= l.sla_min ? 'retard' : 'temps';
      return 'sans';
    }
    function F(list, kind) {
      var f = S.flt || {};
      return (list || []).filter(function (l) {
        if (kind === 'rappel' && !perDefaut() && !dansPeriode(l)) return false;
        if (f.site && siteNom(l.site) !== f.site) return false;
        if (f.statut && (kind === 'action' ? l.statut_actuel : l.statut_eff) !== f.statut) return false;
        if (kind === 'action') return true;
        if (f.trt && trtDe(l) !== f.trt) return false;
        if (f.src) {
          var k = f.src.slice(0, 2), val = f.src.slice(2);
          if (k === 's:' && (l.source_libelle || l.source_bacs || '') !== val) return false;
          if (k === 'c:' && (l.campagne || '') !== val) return false;
        }
        if (f.delai && delaiDe(l, kind) !== f.delai) return false;
        if (f.op && String(l.derniere_action_par || '') !== f.op && String(l.verrou_par || '') !== f.op) return false;
        return true;
      });
    }
    function memoFlt() { try { FW.localStorage.setItem('lmtc-flt', JSON.stringify(S.flt || {})); } catch (e) {} }
    function barreFiltres() {
      if (['piscine', 'rappels', 'transferts', 'actions'].indexOf(S.tab) === -1 || S.rq.q.trim().length >= 2) return '';
      var f = S.flt || {}, act = S.tab === 'actions';
      var tout = (S.piscine || []).concat(S.rappels || [], S.arriere || [], S.transferts || [], S.stockListe || []);
      var uniq = function (a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }).sort(function (x, y) { return String(x).localeCompare(String(y), 'fr'); }); };
      var sites = uniq(tout.map(function (l) { return siteNom(l.site); }).concat((S.actions || []).map(function (a) { return siteNom(a.site); })));
      var srcs = uniq(tout.map(function (l) { return l.source_libelle || l.source_bacs; }));
      var camps = uniq(tout.map(function (l) { return l.campagne; }));
      var sts = uniq(act ? (S.actions || []).map(function (a) { return a.statut_actuel; }) : tout.map(function (l) { return l.statut_eff; }));
      function sel(k, lab, opts) {
        return '<select data-f="' + k + '" aria-label="' + esc(lab) + '"' + (f[k] ? ' class="on"' : '') + '><option value="">' + esc(lab) + '</option>'
          + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (f[k] === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
      }
      var h = '<div class="fbar" role="group" aria-label="Filtres">' + sel('site', 'Toutes les concessions', sites.map(function (x) { return [x, x]; }));
      if (!act) {
        h += sel('trt', 'Tous les traitements', [['1h', 'Demande client (1h)'], ['48h', 'Relance concession (48h)'], ['atelier', 'Trafic atelier'], ['autre', 'Autres demandes']])
          + '<select data-f="src" aria-label="Source ou campagne"' + (f.src ? ' class="on"' : '') + '><option value="">Toutes les sources et campagnes</option>'
          + (srcs.length ? '<optgroup label="Sources">' + srcs.map(function (x) { return '<option value="s:' + esc(x) + '"' + (f.src === 's:' + x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</optgroup>' : '')
          + (camps.length ? '<optgroup label="Campagnes">' + camps.map(function (x) { return '<option value="c:' + esc(x) + '"' + (f.src === 'c:' + x ? ' selected' : '') + '>' + esc(x.length > 60 ? x.slice(0, 58) + '…' : x) + '</option>'; }).join('') + '</optgroup>' : '') + '</select>'
          + sel('delai', 'Tous les délais', [['retard', 'En retard'], ['temps', 'Dans les temps'], ['sans', 'Sans échéance']]);
      }
      h += sel('statut', 'Tous les statuts BACS', sts.map(function (x) { return [x, libStatut(x)]; }));
      if (!act) h += sel('op', 'Toutes les opératrices', (S.equipe || []).map(function (e) { return [String(e.id), propre(e.nom)]; }));
      if (fActif()) h += '<button type="button" class="btn sm" data-a="flt-raz">Effacer les filtres</button>';
      return h + (act ? '<span class="fn">Période : boutons ci-dessous</span>' : '<span class="fn">Période : bouton dates en haut à droite</span>') + '</div>';
    }
    function renderPanel() {
      if (S.rq.q.trim().length >= 2) return vueRecherche();
      if (S.tab === 'rappels') return vueRappels();
      if (S.tab === 'transferts') return vueTransferts();
      if (S.tab === 'campagnes') return vueCampagnes();
      if (S.tab === 'actions') return vueActions();
      return vuePiscine();
    }

    function render() {
      if (!el.isConnected) return;
      if (!S.charge) {
        root.innerHTML = '<section class="situ"><p class="situ-l"><span class="vr">Vroom Team</span></p><p class="situ-t">' + esc(S.erreur || 'Chargement…') + '</p>'
          + (S.erreur ? '<div><button type="button" class="btn pri" data-a="reessayer">Réessayer</button></div>' : '') + '</section>';
        return;
      }
      var y = (FW.scrollY || 0);
      var ae = doc.activeElement, rqF = S.rq.focus || !!(ae && ae.getAttribute && ae.getAttribute('data-x') === 'vr-q');
      root.innerHTML = renderSituation() + alerteBacsRefus(S.bacs) + bandeauBacs()
        + (S.erreur ? '<p class="alerte">' + esc(S.erreur) + ' Les données affichées datent du dernier chargement réussi.</p>' : '')
        + bandeau1h() + '<div class="barre-o">' + renderTabs() + outilsVroom() + '</div>' + bandeauFiltre() + barreFiltres()
        + '<section class="act" aria-label="Leads"><div class="panel">' + renderPanel() + '</div></section>';
      if (rqF) { var qi = root.querySelector('[data-x="vr-q"]'); if (qi) { try { qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); } catch (e) {} } }
      try { if (FW.scrollY !== y) FW.scrollTo(0, y); } catch (e) {}
      setTimeout(function () { S.frais.clear(); }, 7000);
    }

    // ── Panneau latéral : la fiche du lead ────────────────────────────────
    function itemConnu(sf) {
      return S.piscine.concat(S.rappels, S.arriere || [], S.transferts, S.stockListe || []).find(function (x) { return x.sf_lead_id === sf; }) || null;
    }
    function chipGroup(name, opts, val) {
      return '<div class="chips">' + opts.map(function (o, i) {
        return '<label class="chip"><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (o === val ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
      }).join('') + '</div>';
    }
    function parcours(f) {
      var ev = [];
      (f.historique_bacs || []).forEach(function (e) {
        var a = String(e.action || '');
        var txt = a === 'created' ? 'Reçu dans BACS' : a.replace(/^Statut\s*:?\s*/i, 'Statut : ').replace(/^Owner\s*:?\s*/i, 'Propriétaire : ');
        ev.push(['', e.le, txt + (e.par ? ' · ' + propre(e.par) : ''), /VROOM/i.test(e.par || '') ? 'v' : '']);
      });
      var LIB = { prendre: 'Pris dans One Data', qualifie: 'Qualifié et orienté', injoignable: 'Injoignable, rappel programmé',
                  long_terme: 'Projet long terme, rappel programmé', abandonne: 'Abandonné', relance_site: 'Chef des ventes relancé' };
      (f.actions_od || []).forEach(function (a) {
        var d = a.detail || {};
        var plus = a.action === 'abandonne' && d.motif ? ' · ' + d.motif
          : (a.action === 'injoignable' || a.action === 'long_terme') && d.rappel_le ? ' le ' + quand(d.rappel_le)
          : a.action === 'relance_site' && d.chefs_prevenus != null ? ' (' + plural(d.chefs_prevenus, 'chef prévenu', 'chefs prévenus') + ')' : '';
        ev.push(['', a.le, (LIB[a.action] || a.action) + plus + (a.par ? ' · ' + propre(a.par) : ''), 'v']);
      });
      if (!ev.length) return '<p class="hint">Aucun historique synchronisé pour ce lead.</p>';
      ev.sort(function (a, b) { return ts(a[1]) - ts(b[1]); });
      return '<ol class="tl">' + ev.map(function (e) { return '<li class="' + e[3] + '"><b>' + esc(quand(e[1])) + '</b><span>' + esc(e[2]) + '</span></li>'; }).join('') + '</ol>';
    }
    function dateLocale(d) {
      var p = function (n) { return String(n).padStart(2, '0'); };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
    }
    function demainA(h, j) { var d = new Date(); d.setDate(d.getDate() + (j || 1)); d.setHours(h, 0, 0, 0); return d; }

    // v71 : la demande initiale du client, visible du premier coup d'œil.
    function demandeHautVr(l, fb) {
      var type = fb.type_demande || l.type_demande || '', veh = [fb.marque, fb.modele || l.modele].filter(Boolean).join(' ');
      var msg = String(l.commentaire || '').trim(), u = univ(l);
      if (!type && !veh && !msg && !l.campagne) return '';
      var long = msg.length > 220, ouvert = S.dr && S.dr.demOuverte;
      return '<div class="dem-h' + univCls(l) + '"><div class="dem-t"><span>Demande du client</span>' + (u ? '<em class="u' + univCls(l) + '">' + u + '</em>' : '') + (type ? '<em>' + esc(type) + '</em>' : '') + '<small>' + esc(quand(l.recu_le)) + '</small></div>'
        + (veh ? '<p class="dem-v">' + esc(veh) + '</p>' : '')
        + (msg ? '<p class="dem-m' + (long && !ouvert ? ' court' : '') + '">« ' + esc(msg) + ' »</p>' + (long ? '<button type="button" class="lien" data-a="dem-plus">' + (ouvert ? 'Réduire' : 'Lire toute la demande') + '</button>' : '')
          : (l.campagne ? '<p class="dem-m">' + esc(l.campagne) + '</p>' : ''))
        + '</div>';
    }
    // v97 : le client derrière le numéro (One Data, ou rapatrié de BACS)
    function sectionClientVr(l) {
      if (!l.telephone) return '';
      var c = l.client_tel, rb = l.recherche_bacs;
      if (c && c.idvu) {
        var vs = (c.vehicules || []).slice(0, 4);
        return '<section><h3>Client</h3><div class="clvr"><b>' + esc(propre(c.nom || 'Client')) + '</b>' + (c.ville ? '<small>' + esc(c.ville) + '</small>' : '')
          + (vs.length ? '<ul>' + vs.map(function (v) { return '<li><em>' + esc(v.immat || '—') + '</em>' + esc(v.vehicule || '') + '</li>'; }).join('') + '</ul>'
                       : '<p class="hint">Aucun véhicule connu.</p>')
          + '<button type="button" class="btn sm ghost" data-a="fiche-vr" data-id="' + c.idvu + '">Ouvrir la fiche client</button></div></section>';
      }
      if (rb === 'a_faire' || rb === 'en_cours') return '<section><h3>Client</h3><p class="hint clvr-att">Numéro inconnu de One Data : recherche dans BACS en cours, la fiche s\'affichera ici d\'elle-même.</p></section>';
      if (rb === 'rien') return '<section><h3>Client</h3><p class="hint">Inconnu de One Data et de BACS : nouveau client.</p></section>';
      if (rb === 'erreur') return '<section><h3>Client</h3><p class="hint">Numéro inconnu de One Data ; la recherche dans BACS n\'a pas abouti.</p></section>';
      return '<section><h3>Client</h3><p class="hint">Numéro inconnu de One Data.</p></section>';
    }
    function ficheClientVr(idClient) {
      if (!idClient) return;
      try { wwLib.wwVariable.updateValue('55490583-c88b-4748-916e-4d203db07742', { IDVu: Number(idClient) }); } catch (e) {}
      try { FW.__odFicheTab = 0; } catch (e) {}
      var edit = false; try { edit = (window.self !== window.top) || /-editor\.weweb\.io|weweb\.io/i.test(location.hostname); } catch (e) { edit = true; }
      if (edit) { try { wwLib.wwApp.goTo('259f1951-a2d4-4b90-ac83-0b3febe1d4ec'); return; } catch (e) {} }
      try { wwLib.goTo('/fr/fiche-client'); return; } catch (e) {}
      try { FW.location.href = '/fr/fiche-client'; } catch (e) {}
    }
    function renderDrawer() {
      var D = S.dr; if (!D) return;
      if (D.mode === 'creer') return renderCreer();     // v81
      if (D.mode === 'corriger') return renderCorriger(); // v81
      var f = D.fiche;
      if (!f) { $drawer.innerHTML = '<header class="dr-h"><div><h2>Chargement…</h2></div><button type="button" class="x" data-a="close" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>'; return; }
      var it = itemConnu(D.sf) || {};
      var l = Object.assign({}, it, f);
      l.source_libelle = it.source_libelle || f.source_bacs; l.sla_min = it.sla_min || 120;
      var mien = estMien(l), libre = verrouLibre(l);
      var actif = ['A affecter', 'Nouveau', 'Accepté', 'Injoignable temporairement', 'Projet Long Terme', 'Interesse', 'Intéressé'].indexOf(l.statut_eff) !== -1;
      var fb = f.fiche_bacs || {};
      var h = '<header class="dr-h"><div><div class="tags" style="margin:0 0 6px">' + tagsLead(l).replace(/<span class="tag">BACS : [^<]*<\/span>/, '')
        + '<span class="tag ' + (l.statut_eff === 'Qualifié' ? 'ok' : l.statut_eff === 'Abandonned' ? 'crit' : '') + '">' + esc(libStatut(l.statut_eff)) + '</span></div>'
        + '<h2>' + esc(nomLead(l)) + '</h2><p class="dr-s">' + esc([l.ville, l.site ? 'site BACS : ' + siteNom(l.site) : null].filter(Boolean).join(' · ')) + '</p>' + demandeHautVr(l, fb) + '</div>'
        + '<button type="button" class="x" data-a="close" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><div class="dr-b">';
      // Délais
      h += '<section><h3>Délai</h3><div class="delais"><div><span>Depuis la réception BACS</span>' + (actif && l.statut_eff !== 'Accepté' && !l.rappel_le ? tmV(l.recu_le, l.sla_min) : '<span class="tm neutre"><b>' + duree(mins(l.recu_le)) + '</b><small>reçu le ' + esc(quand(l.recu_le)) + '</small></span>') + '</div>';
      if (l.rappel_le && actif) { var due = ts(l.rappel_le) - Date.now(); h += '<div><span>Rappel prévu</span><span class="tm ' + (due <= 0 ? 'crit' : 'ok') + '"><b>' + esc(quand(l.rappel_le)) + '</b><small>' + (due <= 0 ? 'retard ' + duree(-due / 60000) : 'dans ' + duree(due / 60000)) + '</small></span></div>'; }
      if (l.transfere_le) h += '<div><span>Sur le site</span>' + (l.od_contact_le ? '<span class="tm ok"><b>' + duree(ouvrees(ts(l.transfere_le), ts(l.od_contact_le))) + '</b><small>avant contact</small></span>' : tmO(l.transfere_le, SLA_SITE, 'sans contact · SLA 2 h')) + '</div>';
      if (mien) h += '<div><span>Réservé à votre nom</span><span class="tm ok"><b>jusqu\'à ' + hh(l.verrou_jusqu) + '</b><small>prolongé tant que la fiche est ouverte</small></span></div>';
      h += '</div></section>';
      // Contact
      h += '<section><h3>Contact</h3>' + (l.telephone ? '<div class="tel"><b>' + esc(telAff(l.telephone)) + '</b><button type="button" class="btn sm" data-a="copier" data-id="' + esc(telAff(l.telephone)) + '">Copier</button></div>' : '<p class="hint">Aucun numéro dans BACS.</p>')
        + (l.email ? '<p class="mail">' + esc(l.email) + '</p>' : '')
        + '<div class="canaux">' + [['Appeler', 'appel', 'call', IC.phone], ['WhatsApp', 'wa', 'wa', IC.wa], ['Email', 'mail', 'mail', IC.mail], ['SMS', 'sms', 'sms', IC.sms]].filter(function (c) { return c[1] !== 'appel' || __lmPeutAppeler(); }).map(function (c) {
            return '<button type="button" class="fs-btn ' + c[2] + '" data-a="canal" data-id="' + c[1] + '"' + ((c[1] === 'mail' ? !l.email : !l.telephone) ? ' disabled' : '') + '>' + svgIc(c[3]) + c[0] + '</button>'; }).join('') + '</div></section>';
      h += sectionClientVr(l);
      // Demande
      var oui = function (v) { return v === 'true' || v === true ? 'Oui' : v === 'false' || v === false ? 'Non' : v; };
      var dl = [['Type', fb.type_demande], ['Modèle', fb.modele], ['Marque', fb.marque], ['Échéance', fb.echeance], ['Reprise', oui(fb.reprise)],
                ['Financement', fb.financement], ['Budget', fb.budget], ['Canal préféré', fb.canal_prefere],
                ['À accepter avant', fb.limite_acceptation ? quand(fb.limite_acceptation) : null]].filter(function (x) { return x[1]; });
      h += '<section><h3>Demande</h3>' + (dl.length ? '<dl class="dl">' + dl.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>' : '<p style="font-weight:700">' + esc(demande(l)) + '</p>')
        + (fb.campagne_description ? '<p class="hint">' + esc(fb.campagne_description) + '</p>' : '') + '</section>';
      // Qualification et orientation (lead réservé à mon nom)
      if (mien && actif) {
        var q = l.qualification || {};
        h += '<section><h3>Qualification</h3><div class="qf">'
          + '<div class="q"><span>Client</span>' + chipGroup('q-client', ['Particulier', 'Société'], q.client || (D.cli === 'pro' ? 'Société' : 'Particulier'))
            + (D.cliSociete ? '<small class="hint">BACS : ' + esc(D.cliSociete) + '</small>' : '') + '</div>'   // v146 : ticket #50
          + '<div class="q"><span>Projet</span>' + chipGroup('q-projet', ['Achat VN', 'Achat VO', 'Atelier', 'Simple information'], q.projet || (univ(l) === 'VO' || (!univ(l) && /VO|occasion/i.test(fb.type_demande || l.campagne || '')) ? 'Achat VO' : 'Achat VN')) + '</div>'
          + '<div class="q"><span>Modèle visé</span><input type="text" id="q-modele" value="' + esc(q.modele || fb.modele || l.modele || '') + '"></div>'
          + '<div class="q"><span>Échéance</span>' + chipGroup('q-echeance', ['Moins d\'un mois', '1 à 3 mois', '3 mois et plus'], q.echeance || '') + '</div>'
          + '<div class="q"><span>Reprise</span>' + chipGroup('q-reprise', ['Oui', 'Non', 'Ne sait pas'], q.reprise || '') + '</div>'
          + '<div class="q"><span>Financement</span>' + chipGroup('q-fin', ['Comptant', 'Crédit', 'LOA', 'LLD', 'Ne sait pas'], q.financement || '') + '</div>'
          + '<div class="q"><span>Note pour le vendeur</span><textarea id="q-note" rows="2" placeholder="Ce que le vendeur doit savoir avant d\'appeler">' + esc(q.note || '') + '</textarea></div></div></section>';
        h += '<section><h3>Orienter vers</h3>';
        if (!D.sites) h += '<p class="hint">Chargement des sites…</p>';
        else if (!D.sites.length) h += '<p class="hint">Aucun site de vente trouvé pour cette marque.</p>';
        else {
          var montrer = D.tousSites ? D.sites : D.sites.filter(function (s, i) { return s.rang < 4 || i < 3 || Number(s.id_site) === Number(D.site); });
          h += '<div class="sites">' + montrer.map(function (s) {
            return '<label class="site-o"><input type="radio" name="q-site" value="' + s.id_site + '"' + (Number(D.site) === Number(s.id_site) ? ' checked' : '') + '><span><b>' + esc(siteNom(s.site)) + '</b><small>' + esc(s.raison) + '</small></span><em>' + plural(Number(s.en_attente) || 0, 'lead', 'leads') + ' en attente</em></label>';
          }).join('') + '</div>' + (!D.tousSites && montrer.length < D.sites.length ? '<button type="button" class="btn sm ghost" data-a="tous-sites">Voir les ' + D.sites.length + ' sites</button>' : '');
          var siteQ = D.sites.filter(function (s) { return Number(s.id_site) === Number(D.site); })[0] || {};
          h += '<label class="q vend"><span>Attribution</span><select id="q-vendeur"><option value="">' + esc(siteQ.mode_libelle || 'Pool de la concession (règle d\'attribution du site)') + '</option>'
            + (D.vendeurs || []).map(function (v) { return '<option value="' + v.id_user + '">' + esc(propre(v.nom)) + (Number(v.en_attente) ? ' · ' + v.en_attente + ' en attente' : '') + '</option>'; }).join('')
            + '</select></label>';
        }
        h += '</section>';
      } else if (l.qualification && Object.keys(l.qualification).length) {
        var qq = l.qualification;
        h += '<section><h3>Qualification du plateau</h3><dl class="dl">' + [['Projet', qq.projet], ['Modèle', qq.modele], ['Échéance', qq.echeance], ['Reprise', qq.reprise], ['Financement', qq.financement], ['Note', qq.note]]
          .filter(function (x) { return x[1]; }).map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl></section>';
      }
      if (l.id_lead && (l.od_statut || l.od_vendeur)) {
        h += '<section><h3>Sur le site</h3><dl class="dl"><dt>Statut One Data</dt><dd>' + esc(({ recu: 'Reçu', resolu: 'En attente', attribue: 'Attribué', contacte: 'Contacté', converti: 'Converti', perdu: 'Perdu', rejete: 'Rejeté' })[l.od_statut] || l.od_statut || '—') + '</dd>'
          + (l.od_vendeur ? '<dt>Vendeur</dt><dd>' + esc(propre(l.od_vendeur)) + '</dd>' : '')
          + (l.od_contact_le ? '<dt>Premier contact</dt><dd>' + esc(quand(l.od_contact_le)) + '</dd>' : '') + '</dl></section>';
      }
      h += sectionBacs();
      h += '<section><h3>Parcours</h3>' + parcours(f) + '</section></div>';

      // Pied : les gestes
      h += '<footer class="dr-f">';
      if (!actif) {
        h += '<p class="hint">' + (l.statut_eff === 'Qualifié' ? 'Transféré : le site a la main.' : 'Lead clos (' + esc(libStatut(l.statut_eff)) + ').') + '</p>';
        if (l.statut_eff === 'Qualifié' && l.id_lead && !l.od_contact_le && ['recu', 'resolu', 'attribue'].indexOf(l.od_statut) !== -1)
          h += '<div class="row"><button type="button" class="btn vr" data-a="relancer" data-id="' + esc(l.sf_lead_id) + '">Relancer le chef des ventes</button></div>';
      } else if (!libre && !mien) {
        h += '<p class="hint">' + esc(propre(l.verrou_nom || 'Un collègue')) + ' traite ce lead. Il redevient libre à ' + hh(l.verrou_jusqu) + ' sans action.</p>';
      } else if (!mien) {
        h += '<div class="row"><button type="button" class="btn pri" data-a="prendre" data-id="' + esc(l.sf_lead_id) + '"' + dis() + '>Prendre ce lead</button><span class="hint">Il sera réservé à votre nom ' + ((S.kpis || {}).verrou_minutes || 5) + ' min.</span></div>';
      } else {
        var issue = D.issue || 'qualifier';
        var ISSUES = [['qualifier', 'Qualifié'], ['injoignable', 'Injoignable'], ['long_terme', 'Projet long terme'], ['abandon', 'Abandonner']];
        h += '<div class="issues" role="radiogroup" aria-label="Issue de l\'appel">' + ISSUES.map(function (x) {
          return '<button type="button" role="radio" aria-checked="' + (x[0] === issue) + '" class="' + (x[0] === issue ? 'on ' + x[0] : '') + '" data-a="issue" data-id="' + x[0] + '">' + x[1] + '</button>';
        }).join('') + '</div><div class="row">';
        if (issue === 'qualifier') {
          var cible = (D.sites || []).find(function (s) { return Number(s.id_site) === Number(D.site); });
          h += cible ? '<button type="button" class="btn vr" data-a="qualifier"' + dis() + '>Transférer à ' + esc(siteNom(cible.site)) + '</button><span class="hint">avec la qualification ci-dessus</span>'
                     : '<button type="button" class="btn vr" disabled>Transférer</button><span class="hint">Choisissez d\'abord le site, plus haut.</span>';
        } else if (issue === 'injoignable') {
          h += '<select id="r-quand" aria-label="Quand rappeler"><option value="2h">Dans 2 h</option><option value="demain">Demain 9 h</option><option value="apres">Après-demain 9 h</option><option value="autre">Autre date…</option></select>'
            + '<input type="datetime-local" id="r-date" value="' + dateLocale(new Date(Date.now() + 2 * 3600000)) + '" hidden>'
            + '<button type="button" class="btn pri" data-a="injoignable"' + dis() + '>Programmer le rappel</button>'
            // v128 : plus d'e-mail BACS depuis le plateau (adresse BACS des comptes Vroom = boîte perso).
            + (ecritBacs() ? '</div><div class="row inj-msg"><label class="hint"><input type="checkbox" id="r-sms"> Envoyer le SMS au client</label>' : '');
        } else if (issue === 'long_terme') {
          h += '<label class="hint" for="lt-date">Rappeler le</label><input type="date" id="lt-date" value="' + dateLocale(demainA(9, 30)).slice(0, 10) + '">'
            + '<button type="button" class="btn pri" data-a="long-terme"' + dis() + '>Programmer</button>';
        } else {
          h += '<textarea id="a-com" rows="2" aria-label="Commentaire pour BACS" placeholder="Commentaire pour BACS : ce que le client a dit, pourquoi on arrête…" style="flex:1 1 100%;min-width:0;font:inherit;font-size:13px;border:1px solid #c9daf1;border-radius:8px;padding:8px 10px;resize:vertical">' + esc(D.comAb || '') + '</textarea>'
            + '<select id="a-motif" aria-label="Motif d\'abandon BACS">' + MOTIFS_ABANDON.map(function (m) { return '<option>' + esc(m) + '</option>'; }).join('') + '</select>'
            + '<button type="button" class="btn dang" data-a="abandonner"' + dis() + '>Abandonner</button>';
        }
        if ((issue === 'qualifier' || issue === 'abandon') && (D.soeurs || []).length) {   // v112
          var nS = D.soeurs.length;
          h += '</div><div class="row"><label class="hint" style="font-weight:700;display:block"><input type="checkbox" id="x-soeurs" checked> '
            + (issue === 'abandon' ? 'Abandonner aussi (même motif) ' : 'Clore aussi comme doublon ') + (nS > 1 ? 'les ' + nS + ' autres demandes' : 'l\'autre demande') + ' de ce client sur le site'
            + D.soeurs.map(function (x) { return '<small style="display:block;font-weight:600">' + esc((x.source || 'Demande') + (x.recu_le ? ' · reçue le ' + jour(x.recu_le) : '') + (x.statut_bacs ? ' · BACS : ' + x.statut_bacs : '') + (x.vendeur ? ' · ' + propre(x.vendeur) : '')) + '</small>'; }).join('') + '</label>';
        }
        h += '</div><div class="row pied"><span class="hint">' + (bloque() ? 'Bloqué : ouvrez BACS dans un onglet et connectez-vous.' : ecritBacs() ? 'Le geste est reporté automatiquement dans BACS.' : 'Reportez aussi le statut dans BACS : l\'écriture automatique n\'est pas activée.') + '</span>'
          + '<button type="button" class="btn sm ghost" data-a="liberer">Libérer</button></div>';
      }
      h += '</footer>';
      var top = $drawer.scrollTop;
      if (D.demo) h = h.replace('<div class="dr-b">', '<p class="demo">' + (S.demoMode ? 'Démonstration : la fiche est montrée comme après la prise du lead. Rien n\'est enregistré, rien ne part dans BACS.' : 'Fiche d\'exemple de la visite guidée : rien n\'est enregistré, rien ne part dans BACS.') + '</p><div class="dr-b">');
      $drawer.innerHTML = h;
      $drawer.scrollTop = top;
    }

    // ── v81 : CRÉER UN LEAD ───────────────────────────────────────────────
    var ORIGINES_LOCALES = ['Prospection', 'Showroom', 'Evénement', 'Trafic atelier', 'Restart', 'TRS-i', 'Réparateur Agréé'];
    var XICON = '<button type="button" class="x" data-a="close" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    function fSel(id, opts, val) {
      return '<select id="' + id + '">' + opts.map(function (o) {
        var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o;
        return '<option value="' + esc(v) + '"' + (String(val == null ? '' : val) === String(v) ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select>';
    }
    function fInp(id, val, ph, type) { return '<input type="' + (type || 'text') + '" id="' + id + '" value="' + esc(val == null ? '' : val) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>'; }
    function lireCreer() {
      var g = function (id) { var x = $drawer.querySelector('#' + id); return x ? x.value : null; };
      var r = $drawer.querySelector('input[name="c-site"]:checked');
      var f = S.dr && S.dr.form || {};
      return { civilite: g('c-civ') || f.civilite, prenom: g('c-prenom'), nom: g('c-nom'), entreprise: g('c-ent'),
               mobile: g('c-tel'), email: g('c-mail'), origine: g('c-orig'), nature: g('c-nat'), type_demande: g('c-type'),
               marque: g('c-marque') || f.marque, modele: g('c-modele'), rappel: g('c-rappel'), commentaire: g('c-com'),
               statut: g('c-statut'), id_site: r ? r.value : (f.id_site || null), id_vendeur: g('c-vend') };
    }
    async function ouvrirCreer() {
      fermerDrawer(true);
      S.dr = { mode: 'creer', etape: 'client', form: { civilite: 'M.', origine: 'Prospection', nature: 'VN', type_demande: 'Essai', marque: 'Toyota', statut: 'Qualifié' }, vendeurs: [] };
      $scrim.hidden = false; $drawer.hidden = false;
      renderDrawer();
      if (!S.sitesCreation) {
        try { S.sitesCreation = await rpc('plateau_sites_creation') || []; } catch (e) { S.sitesCreation = []; toast(messageErreur(e), true); }
        if (S.dr && S.dr.mode === 'creer') renderCreer();
      }
      if (siteUniqueCreer()) { renderCreer(); chargerVendeursCreer(); }
    }
    function renderCreer() {
      var D = S.dr, f = D.form || {};
      $drawer.classList.toggle('pick', D.etape === 'client');
      if (D.etape === 'client') {                       // v103 : recherche / création du client
        if ($drawer.querySelector('.lm-pick')) return;  // déjà monté : ne pas perdre la recherche en cours
        $drawer.innerHTML = '<header class="dr-h"><div><h2>Nouveau lead · le client</h2><p class="dr-s">Cherchez le client (particulier ou société). Introuvable ? Créez-le : il est créé dans One Data et dans BACS, puis vous saisissez sa demande.</p></div>' + XICON + '</header>'
          + '<div class="dr-b"><div class="lm-pick" data-od-module="client-search" data-od-props="{&quot;picker&quot;:true}"></div></div>'
          + '<footer class="dr-f"><div class="row"><button type="button" class="btn" data-a="close">Annuler</button></div></footer>';
        try { var OD_ = (doc.defaultView || window).OD || window.OD; if (OD_ && OD_.mountAll) OD_.mountAll(); } catch (e) {}
        return;
      }
      var h = '<header class="dr-h"><div><h2>Nouveau lead</h2><p class="dr-s">Créé dans BACS sur la concession choisie, par votre onglet BACS.</p></div>' + XICON + '</header><div class="dr-b">';
      if (D.etape === 'suivi') {
        var e = D.etat || {}, st = e.statut || 'en_attente';
        var lig = function (ok, txt, sous) { return '<li class="' + (ok === true ? 'v' : '') + '"><b>' + (ok === true ? '✓' : ok === false ? '✕' : '…') + '</b><span>' + esc(txt) + (sous ? ' · ' + esc(sous) : '') + '</span></li>'; };
        h += '<section><h3>Suivi de la création</h3><ol class="tl">'
          + lig(true, 'Demande enregistrée dans One Data', D.siteNom ? 'concession ' + siteNom(D.siteNom) : '')
          + lig(e.pris_le ? true : (st === 'echec' ? false : null), 'Prise par votre onglet BACS', e.pris_le ? quand(e.pris_le) : 'BACS doit être ouvert dans ce navigateur')
          + lig(st === 'fait' ? true : (st === 'echec' || st === 'abandonne') ? false : null, st === 'fait' ? 'Créée dans BACS' : (st === 'echec' || st === 'abandonne') ? 'BACS a refusé la création' : 'Création dans BACS', st === 'fait' ? quand(e.fait_le) : (e.erreur || ''))
          + '</ol>'
          + (st === 'fait' ? '<p class="hint">' + (D.vendeurNom ? esc(propre(D.vendeurNom)) + ' la recevra' : 'La concession la recevra (tour de rôle des vendeurs)')
              + ' « Qualifiée par la Vroom Team », avec votre commentaire, d\'ici deux minutes (collecte BACS). Elle apparaît aussi dans « Mes actions ».</p>' : '')
          + ((st === 'echec' || st === 'abandonne') ? '<p class="hint">Corrigez la saisie puis recommencez : rien n\'a été créé dans BACS.</p>' : '')
          + (st === 'en_attente' && e.tentatives > 1 ? '<p class="hint">Nouvel essai en cours (' + e.tentatives + ').</p>' : '')
          + '</section></div><footer class="dr-f"><div class="row">'
          + ((st === 'echec' || st === 'abandonne') ? '<button type="button" class="btn pri" data-a="creer-retour">Reprendre la saisie</button>' : '')
          + (opt && typeof opt.retourFlux === 'function' ? '<button type="button" class="btn' + (st === 'fait' ? ' pri' : '') + '" data-a="retour-flux">Revenir au flux</button>' : '<button type="button" class="btn" data-a="close">Fermer</button>')
          + '<button type="button" class="btn ghost" data-a="nouveau">Créer un autre lead</button></div></footer>';
        $drawer.innerHTML = h; return;
      }
      h += '<section><h3>Client</h3>'
        + (D.client ? '<div class="row" style="display:flex;align-items:center;gap:10px;margin:0 0 10px"><span class="tag">' + (D.client.soc ? 'Société' : 'Particulier') + '</span><b>' + esc(propre(D.client.nom) || 'Client') + '</b><small class="hint">fiche One Data n° ' + esc(D.client.id) + '</small><button type="button" class="btn sm ghost" data-a="creer-client" style="margin-left:auto">Changer de client</button></div>' : '')
        + '<div class="qf">'
        + '<div class="q2"><label class="q"><span>Civilité *</span>' + fSel('c-civ', [['M.', 'M.'], ['MME.', 'Mme']], f.civilite) + '</label>'
        + '<label class="q"><span>Entreprise</span>' + fInp('c-ent', f.entreprise) + '</label></div>'
        + '<div class="q2"><label class="q"><span>Prénom *</span>' + fInp('c-prenom', f.prenom) + '</label><label class="q"><span>Nom *</span>' + fInp('c-nom', f.nom) + '</label></div>'
        + '<div class="q2"><label class="q"><span>Portable</span>' + fInp('c-tel', f.mobile, '06 12 34 56 78') + '</label><label class="q"><span>E-mail</span>' + fInp('c-mail', f.email, 'nom@exemple.fr') + '</label></div>'
        + '<p class="hint">Au moins l\'un des deux : portable ou e-mail (règle BACS).</p></div></section>';
      h += '<section><h3>Demande</h3><div class="qf">'
        + '<div class="q2"><label class="q"><span>Origine *</span>' + fSel('c-orig', ORIGINES_LOCALES, f.origine) + '</label><label class="q"><span>Nature *</span>' + fSel('c-nat', ['VN', 'VO', 'Entreprise'], f.nature) + '</label></div>'
        + '<div class="q2"><label class="q"><span>Type de demande *</span>' + fSel('c-type', ['Essai', 'Info', 'Offre'], f.type_demande) + '</label><label class="q"><span>Marque *</span>' + fSel('c-marque', ['Toyota', 'Lexus'], f.marque) + '</label></div>'
        + '<div class="q2"><label class="q"><span>Modèle souhaité *</span>' + fInp('c-modele', f.modele, 'Yaris Cross, NX…') + '</label><label class="q"><span>Rappel</span>' + fInp('c-rappel', f.rappel, '', 'datetime-local') + '</label></div>'
        + '<label class="q"><span>Qualification pour le vendeur</span><textarea id="c-com" rows="3" placeholder="Projet, échéance, reprise, financement, disponibilités du client">' + esc(f.commentaire || '') + '</textarea></label>'
        + '<label class="q"><span>Statut de départ</span>' + fSel('c-statut', [['Qualifié', 'Qualifié : projet confirmé au téléphone'], ['Nouveau', 'Nouveau : à traiter par la concession']], f.statut) + '</label></div></section>';
      h += '<section><h3>Concession *</h3>';
      var ss = (S.sitesCreation || []).filter(function (s) { return String(s.marque || '').toUpperCase() === String(f.marque || '').toUpperCase(); });
      if (!S.sitesCreation) h += '<p class="hint">Chargement des concessions…</p>';
      else if (!ss.length) h += '<p class="hint">Aucune concession pilote ' + esc(f.marque || '') + ' : la Vroom Team ne crée des leads que pour les concessions pilotes.</p>';
      else {
        h += '<div class="sites">' + ss.map(function (s) {
          return '<label class="site-o"><input type="radio" name="c-site" value="' + s.id_site + '"' + (String(f.id_site) === String(s.id_site) ? ' checked' : '') + '><span><b>' + esc(siteNom(s.site)) + '</b><small>' + plural(Number(s.vendeurs) || 0, 'vendeur', 'vendeurs') + (s.mode_attribution === 'libre' ? ' · Pool libre-service' : s.mode_attribution === 'auto' ? ' · attribution automatique' : s.mode_attribution === 'manuel' ? ' · attribution par le chef des ventes' : '') + (s.file_bacs ? '' : ' · file BACS inconnue : choisir un vendeur') + '</small></span><em>' + plural(Number(s.en_attente) || 0, 'lead', 'leads') + ' en attente</em></label>';
        }).join('') + '</div>';
        var siteC = ss.filter(function (s) { return String(s.id_site) === String(f.id_site); })[0] || {};
        if (f.id_site) h += '<label class="q vend"><span>Attribution</span><select id="c-vend"><option value="">' + esc(siteC.mode_libelle || 'Pool de la concession (règle d\'attribution du site)') + '</option>'
          + (D.vendeurs || []).map(function (v) { return '<option value="' + v.id_user + '"' + (String(f.id_vendeur) === String(v.id_user) ? ' selected' : '') + '>' + esc(propre(v.nom)) + (Number(v.en_attente) ? ' · ' + v.en_attente + ' en attente' : '') + '</option>'; }).join('') + '</select></label>';
      }
      h += '</section>';
      if (D.doublons && D.doublons.length) {
        h += '<section class="dbl"><h3>Ce client a déjà une demande ouverte</h3><ul class="env">' + D.doublons.map(function (d) {
          return '<li><div><b>' + esc(propre(d.nom) || 'Client') + '</b><small>' + esc([d.source, d.site ? siteNom(d.site) : null, d.cree_le ? 'reçue le ' + jour(d.cree_le) : null].filter(Boolean).join(' · ')) + '</small></div>'
            + '<span class="tag">' + esc(libStatut(d.statut)) + '</span><button type="button" class="btn sm pri" data-a="open" data-id="' + esc(d.sf_lead_id) + '">Traiter cette demande</button></li>'; }).join('') + '</ul>'
          + '<p class="hint">Traitez plutôt la demande existante. Si c\'est bien une nouvelle demande, créez-la quand même.</p></section>';
      }
      h += '</div><footer class="dr-f"><div class="row">'
        + (D.doublons && D.doublons.length ? '<button type="button" class="btn pri" data-a="creer-forcer"' + dis() + '>Créer quand même</button>'
          : '<button type="button" class="btn pri" data-a="creer-envoyer"' + dis() + '>' + (f.id_vendeur ? 'Créer et envoyer au vendeur' : 'Créer et envoyer à la concession') + '</button>')
        + '<button type="button" class="btn" data-a="close">Annuler</button></div>'
        + '<div class="row pied"><span class="hint">' + (bloque() ? 'Bloqué : ouvrez BACS dans un onglet de ce navigateur.' : 'Votre onglet BACS passe sur la concession le temps de la création, puis revient.') + '</span></div></footer>';
      var top = $drawer.scrollTop; $drawer.innerHTML = h; $drawer.scrollTop = top;
    }
    // v94 : une seule concession pilote pour la marque -> choisie d'office.
    function siteUniqueCreer() {
      var D = S.dr; if (!D || D.mode !== 'creer' || !S.sitesCreation) return false;
      var f = D.form || {};
      var ss = S.sitesCreation.filter(function (s) { return String(s.marque || '').toUpperCase() === String(f.marque || '').toUpperCase(); });
      if (ss.length === 1 && String(f.id_site) !== String(ss[0].id_site)) { f.id_site = String(ss[0].id_site); f.id_vendeur = null; return true; }
      return false;
    }
    function memoCreer() { if (S.dr && S.dr.mode === 'creer' && S.dr.etape !== 'suivi' && S.dr.etape !== 'client') S.dr.form = lireCreer(); }
    // v103 : client choisi (ou créé) dans la recherche -> la demande est pré-remplie.
    function clientChoisi(c) {
      var D = S.dr; if (!D || D.mode !== 'creer' || D.etape !== 'client' || !c || c.IDVu == null) return;
      var soc = String(c.idmultivu) === '1', f = D.form || {};
      var civ = String(c.CIVILITE || '').toUpperCase().replace(/\s/g, '');
      var tel = c.TEl_MOB || c.TEL_MOB || c.tel_mob || c.mobile || '';
      f.mobile = tel ? String(tel) : ''; f.email = c.EMAIL || '';
      if (soc) { f.entreprise = c.NOM || ''; f.prenom = ''; f.nom = ''; f.nature = 'Entreprise'; }
      else {
        f.entreprise = ''; f.prenom = c.PRENOM || ''; f.nom = c.NOM || '';
        f.civilite = /^(MME|MADAME|MLLE|MELLE|MADEMOISELLE)/.test(civ) ? 'MME.' : 'M.';
        if (f.nature === 'Entreprise') f.nature = 'VN';
      }
      D.form = f;
      D.client = { id: c.IDVu, soc: soc, nom: soc ? (c.NOM || '') : [c.PRENOM, c.NOM].filter(Boolean).join(' ') };
      D.etape = null; D.doublons = null;
      renderCreer();
      if (soc) toast('Société choisie : saisissez le nom de votre interlocuteur.');
    }
    async function chargerVendeursCreer() {
      var D = S.dr; if (!D || D.mode !== 'creer' || !D.form.id_site) return;
      var site = D.form.id_site;
      try { var v = await rpc('plateau_vendeurs', { p_id_site: Number(site) }); if (S.dr && S.dr.form && S.dr.form.id_site === site) S.dr.vendeurs = v || []; }
      catch (e) { if (S.dr) S.dr.vendeurs = []; }
      if (S.dr && S.dr.mode === 'creer') renderCreer();
    }
    function envoyerCreer(forcer) {
      memoCreer();
      if (S.demoMode) { toast('Démonstration : en situation réelle, la demande serait créée dans BACS sur la concession choisie.'); return; }
      var D = S.dr, f = D.form;
      if (!f.prenom || !f.nom) { toast('Prénom et nom obligatoires.', true); return; }
      if (!f.mobile && !f.email) { toast('Renseignez le portable ou l\'e-mail.', true); return; }
      if (!f.modele) { toast('Le modèle souhaité est obligatoire dans BACS.', true); return; }
      if (!f.id_site) { toast('Choisissez la concession.', true); return; }
      var rappel = f.rappel ? new Date(f.rappel) : null;
      if (rappel && (isNaN(rappel.getTime()) || rappel.getTime() < Date.now() - 60000)) { toast('La date de rappel doit être dans le futur.', true); return; }
      var p = { civilite: f.civilite, prenom: f.prenom, nom: f.nom, entreprise: f.entreprise, mobile: f.mobile, email: f.email,
                origine: f.origine, nature: f.nature, type_demande: f.type_demande, marque: f.marque, modele: f.modele,
                rappel_le: rappel ? rappel.toISOString() : null, commentaire: f.commentaire, statut: f.statut,
                id_site: Number(f.id_site), id_vendeur: f.id_vendeur ? Number(f.id_vendeur) : null,
                id_client: D.client ? Number(D.client.id) : null };
      return geste(async function () {
        var r = await rpc('plateau_lead_creer', { p: p, p_forcer: !!forcer });
        if (r && r.ok === false && r.doublons) { D.doublons = r.doublons; renderCreer(); toast('Ce client a déjà une demande ouverte.', true); return; }
        D.etape = 'suivi'; D.idSortant = r.id_sortant; D.siteNom = r.site; D.etat = { statut: 'en_attente' };
        D.vendeurNom = p.id_vendeur ? ((D.vendeurs || []).filter(function (v) { return Number(v.id_user) === p.id_vendeur; })[0] || {}).nom : null;
        renderCreer(); reveillerBacs(); suivreCreation();
        S.actions = null; if (S.tab === 'actions') chargerActions();
      });
    }
    var suiviCreation = null;
    function suivreCreation() {
      clearInterval(suiviCreation);
      var debut = Date.now();
      suiviCreation = setInterval(async function () {
        var D = S.dr;
        if (!D || D.mode !== 'creer' || D.etape !== 'suivi' || Date.now() - debut > 5 * 60000) { clearInterval(suiviCreation); return; }
        try { var e = await rpc('plateau_creation_etat', { p_id_sortant: D.idSortant }); if (e && S.dr === D) { D.etat = e; renderCreer(); } } catch (er) {}
        if (D.etat && ['fait', 'echec', 'abandonne'].indexOf(D.etat.statut) !== -1) {
          clearInterval(suiviCreation);
          toast(D.etat.statut === 'fait' ? 'Lead créé dans BACS' : 'BACS a refusé la création', D.etat.statut !== 'fait');
          if (S.tab === 'actions') chargerActions();
        }
      }, 3000);
    }

    // ── v81 : CORRIGER UNE ACTION ─────────────────────────────────────────
    var STATUTS_CORR = [['Qualifié', 'Qualifié : transférer à une concession'], ['Injoignable temporairement', 'Injoignable : programmer un rappel'],
                        ['Projet Long Terme', 'Projet long terme : rappel à date'], ['Accepté', 'Remettre à traiter'], ['Abandonned', 'Abandonner']];
    async function ouvrirCorriger(sf) {
      var it = (S.actions || []).find(function (a) { return a.sf_lead_id === sf; }) || {};
      fermerDrawer(true);
      S.dr = { mode: 'corriger', sf: sf, item: it, form: { statut: 'Qualifié', motif: MOTIFS_ABANDON[0] } };
      $scrim.hidden = false; $drawer.hidden = false;
      renderDrawer();
      if (!S.sitesCreation) { try { S.sitesCreation = await rpc('plateau_sites_creation') || []; } catch (e) { S.sitesCreation = []; } if (S.dr && S.dr.mode === 'corriger') renderCorriger(); }
    }
    function lireCorriger() {
      var g = function (id) { var x = $drawer.querySelector('#' + id); return x ? x.value : null; };
      var f = S.dr.form || {};
      return { statut: g('k-statut') || f.statut, motif: g('k-motif') || f.motif, id_site: g('k-site'), rappel: g('k-rappel'), raison: g('k-raison') };
    }
    function renderCorriger() {
      var D = S.dr, f = D.form || {}, it = D.item || {};
      var h = '<header class="dr-h"><div><h2>Corriger · ' + esc(propre(it.nom) || 'Client') + '</h2><p class="dr-s">' + esc([it.libelle, it.site ? siteNom(it.site) : null].filter(Boolean).join(' · ')) + '</p></div>' + XICON + '</header><div class="dr-b">'
        + '<section><h3>Ce qui doit être</h3><div class="qf">'
        + '<label class="q"><span>Nouveau statut</span>' + fSel('k-statut', STATUTS_CORR, f.statut) + '</label>';
      if (f.statut === 'Abandonned') h += '<label class="q"><span>Motif d\'abandon (BACS)</span>' + fSel('k-motif', MOTIFS_ABANDON, f.motif) + '</label>';
      if (f.statut === 'Injoignable temporairement' || f.statut === 'Projet Long Terme')
        h += '<label class="q"><span>Rappel</span>' + fInp('k-rappel', f.rappel || dateLocale(f.statut === 'Projet Long Terme' ? demainA(9, 30) : new Date(Date.now() + 2 * 3600000)), '', 'datetime-local') + '</label>';
      h += '<label class="q"><span>Concession</span><select id="k-site"><option value="">' + (f.statut === 'Qualifié' ? 'Celle du lead' : 'Inchangée') + '</option>'
        + (S.sitesCreation || []).map(function (s) { return '<option value="' + s.id_site + '"' + (String(f.id_site) === String(s.id_site) ? ' selected' : '') + '>' + esc(siteNom(s.site)) + ' · ' + esc(s.marque || '') + '</option>'; }).join('') + '</select></label>'
        + '<label class="q"><span>Raison de la correction *</span><input type="text" id="k-raison" value="' + esc(f.raison || '') + '" placeholder="Le client a rappelé, erreur de saisie…"></label></div></section>'
        + '<section><h3>Dans BACS</h3><p class="hint">La correction part dans BACS par votre onglet, tracée à votre nom avec sa raison. Si un vendeur a déjà la main sur ce lead, elle attend la validation du superviseur du plateau.</p></section></div>'
        + '<footer class="dr-f"><div class="row"><button type="button" class="btn pri" data-a="corr-envoyer"' + dis() + '>Appliquer la correction</button><button type="button" class="btn" data-a="close">Annuler</button></div></footer>';
      $drawer.innerHTML = h;
    }
    function envoyerCorriger() {
      var D = S.dr; if (!D || D.mode !== 'corriger') return;
      var f = lireCorriger(); D.form = f;
      if (S.demoMode) { toast('Démonstration : en situation réelle, la correction serait reportée dans BACS.'); return; }
      if (!f.raison || !f.raison.trim()) { toast('Indiquez la raison de la correction.', true); return; }
      var dem = { statut: f.statut };
      if (f.statut === 'Abandonned') dem.motif = f.motif;
      if (f.id_site) dem.id_site = Number(f.id_site);
      if (f.rappel && (f.statut === 'Injoignable temporairement' || f.statut === 'Projet Long Terme')) {
        var d = new Date(f.rappel); if (isNaN(d.getTime()) || d.getTime() < Date.now() - 60000) { toast('La date de rappel doit être dans le futur.', true); return; }
        dem.rappel_le = d.toISOString();
      }
      return geste(async function () {
        var r = await rpc('plateau_corriger', { p_sf_lead_id: D.sf, p_demande: dem, p_raison: f.raison.trim() });
        reveillerBacs();
        toast(r && r.attente ? 'Correction envoyée au superviseur : ' + (r.motif || 'un vendeur a la main') : 'Correction appliquée, reportée dans BACS');
        fermerDrawer(true); chargerActions(); rafraichir(true);
      });
    }

    // Ce que One Data a envoyé à BACS pour ce lead, et ce qu'il en est advenu.
    function sectionBacs() {
      var D = S.dr; if (!D || !D.envois || !D.envois.length) return '';
      var ech = false;
      var lis = D.envois.map(function (e) {
        var st = e.statut === 'fait' ? '<span class="tag ok">Fait à ' + esc(quand(e.fait_le)) + '</span>'
          : e.statut === 'echec' ? (ech = true, '<span class="tag crit">Échec</span>')
          : '<span class="tag warn">En attente</span>';
        return '<li><div><b>' + esc(e.resume || e.geste) + '</b><small>déposé ' + esc(quand(e.cree_le)) + (e.tentatives > 1 ? ' · ' + e.tentatives + ' essais' : '') + '</small>'
          + (e.statut === 'echec' && e.erreur ? '<small class="err">' + esc(e.erreur) + '</small>' : '') + '</div>' + st + '</li>';
      }).join('');
      return '<section><h3>Dans BACS</h3><ul class="env">' + lis + '</ul>'
        + (ech ? '<div class="row"><button type="button" class="btn" data-a="bacs-relancer"' + dis() + '>Relancer l\'envoi</button><span class="hint">Les gestes en échec repartent pour cinq essais.</span></div>' : '')
        + '</section>';
    }
    async function chargerEnvois() {
      var D = S.dr; if (!D) return;
      try { D.envois = await rpc('plateau_bacs_envois', { p_sf_lead_id: D.sf }) || []; } catch (e) { D.envois = []; }
    }
    async function chargerSites() {
      var D = S.dr; if (!D) return;
      try {
        D.sites = await rpc('plateau_sites', { p_sf_lead_id: D.sf }) || [];
        if (D.site == null && D.sites.length && D.sites[0].rang < 3) D.site = D.sites[0].id_site;
        await chargerVendeurs();
      } catch (e) { D.sites = []; toast(messageErreur(e), true); }
      renderDrawer();
    }
    async function chargerVendeurs() {
      var D = S.dr; if (!D || D.site == null) return;
      var site = D.site;
      try { var v = await rpc('plateau_vendeurs', { p_id_site: site }); if (S.dr && S.dr.site === site) S.dr.vendeurs = v || []; }
      catch (e) { if (S.dr) S.dr.vendeurs = []; }
    }

    var renouvellement = null;
    // Visite guidée : la fiche d'un vrai lead, présentée comme réservée à
    // l'opérateur pour montrer la qualification, l'orientation et les issues.
    // Aucun geste n'est enregistré (geste() et canal() refusent), rien n'est
    // réservé ni libéré dans BACS.
    async function ouvrirExemple(sfVoulu) {
      var tous = [].concat(S.piscine || [], S.stockListe || [], S.rappels || [], S.arriere || [], S.transferts || []).filter(function (x) { return x && x.sf_lead_id; });
      var cand = (sfVoulu && tous.find(function (x) { return x.sf_lead_id === sfVoulu; })) || tous[0];
      var fiche = null;
      if (cand) { try { fiche = await rpc('plateau_fiche', { p_sf_lead_id: cand.sf_lead_id }); } catch (e) { fiche = null; } }
      if (!fiche) fiche = { sf_lead_id: 'exemple', prenom: 'Client', nom: 'Exemple', recu_le: new Date(Date.now() - 1200000).toISOString(), fiche_bacs: { type_demande: 'Demande d\'essai', modele: 'Yaris Cross' } };
      fiche = JSON.parse(JSON.stringify(fiche));
      fiche.statut_eff = 'Accepté'; fiche.verrou_par = MOI; fiche.verrou_nom = null;
      fiche.verrou_jusqu = new Date(Date.now() + 3600000).toISOString();
      fermerDrawer(true);
      S.dr = { sf: fiche.sf_lead_id, fiche: fiche, sites: null, vendeurs: null, site: null, envois: [], demo: true };
      $scrim.hidden = false; $drawer.hidden = false;
      renderDrawer();
      if (fiche.sf_lead_id !== 'exemple') { await chargerEnvois(); await chargerSites(); }
      else if (S.dr) { S.dr.sites = []; renderDrawer(); }
    }
    async function ouvrir(sf) {
      fermerDrawer(true);
      S.dr = { sf: sf, fiche: null, sites: null, vendeurs: null, site: null };
      $scrim.hidden = false; $drawer.hidden = false;
      renderDrawer();
      try {
        S.dr.fiche = await rpc('plateau_fiche', { p_sf_lead_id: sf });
        if (!S.dr.fiche) { toast('Lead introuvable dans la copie BACS.', true); fermerDrawer(); return; }
      } catch (e) { toast(messageErreur(e), true); fermerDrawer(); return; }
      try { S.dr.soeurs = await rpc('plateau_soeurs', { p_sf_lead_id: sf }) || []; } catch (e) { if (S.dr) S.dr.soeurs = []; }   // v112
      try { var cl = await rpc('plateau_clientele', { p_sf_lead_id: sf }) || {}; if (S.dr) { S.dr.cli = cl.clientele || 'part'; S.dr.cliSociete = cl.societe || null; } } catch (e) { if (S.dr) S.dr.cli = 'part'; }   // v146
      await chargerEnvois();
      renderDrawer();
      if (estMien(S.dr.fiche)) { chargerSites(); armerRenouvellement(); }
    }
    function armerRenouvellement() {
      clearInterval(renouvellement);
      var min = ((S.kpis || {}).verrou_minutes || 5);
      renouvellement = setInterval(async function () {
        if (!S.dr || !S.dr.fiche || !estMien(S.dr.fiche) || !el.isConnected) { clearInterval(renouvellement); return; }
        try {
          var r = await rpc('plateau_prendre', { p_sf_lead_id: S.dr.sf });
          if (r && r.action === 'reserve') { S.dr.fiche.verrou_jusqu = r.jusqu; renderDrawerPreserve(); }
        } catch (e) {}
      }, Math.max(60000, (min - 1) * 60000));
    }
    // Re-rendu du panneau sans perdre la saisie en cours.
    function lireForm() {
      var g = function (s) { var x = $drawer.querySelector(s); return x ? x.value : null; };
      var r = function (n) { var x = $drawer.querySelector('input[name="' + n + '"]:checked'); return x ? x.value : null; };
      return { client: r('q-client'), projet: r('q-projet'), modele: g('#q-modele'), echeance: r('q-echeance'), reprise: r('q-reprise'),
               financement: r('q-fin'), note: g('#q-note'), site: r('q-site'), vendeur: g('#q-vendeur') };
    }
    function renderDrawerPreserve() {
      var D = S.dr; if (!D || !D.fiche) return;
      var v = lireForm();
      if (v.projet || v.modele != null) {
        D.fiche.qualification = Object.assign({}, D.fiche.qualification || {}, {
          client: v.client, projet: v.projet, modele: v.modele, echeance: v.echeance, reprise: v.reprise, financement: v.financement, note: v.note });
      }
      if (v.site) D.site = Number(v.site);
      var vend = v.vendeur;
      // v123 : le re-rendu périodique (état BACS, verrou) ne fait plus sortir
      // le curseur du champ en cours de saisie (note pour le vendeur…).
      var act = doc.activeElement, fid = act && $drawer.contains(act) && act.id ? act.id : null, s0 = null, s1 = null;
      if (fid) { try { s0 = act.selectionStart; s1 = act.selectionEnd; } catch (e) {} }
      renderDrawer();
      var sel = $drawer.querySelector('#q-vendeur'); if (sel && vend) sel.value = vend;
      if (fid) {
        var nf = $drawer.querySelector('#' + fid);
        if (nf) { try { nf.focus({ preventScroll: true }); if (s0 != null) nf.setSelectionRange(s0, s1); } catch (e) {} }
      }
    }
    async function fermerDrawer(silencieux) {
      clearInterval(renouvellement); clearInterval(suiviCreation);
      var D = S.dr; S.dr = null;
      $scrim.hidden = true; $drawer.hidden = true; $drawer.innerHTML = ''; $drawer.classList.remove('pick');
      // Fermer sans geste rend le lead aux collègues tout de suite.
      if (D && D.fiche && estMien(D.fiche) && !silencieux && !D.demo) {
        try { await rpc('plateau_liberer', { p_sf_lead_id: D.sf }); } catch (e) {}
        rafraichir(true);
      }
    }

    // ── Gestes ────────────────────────────────────────────────────────────
    var occupe = false;
    async function geste(fn) {
      if (S.dr && S.dr.demo) { toast(S.demoMode ? 'Démonstration : en situation réelle, ce geste serait enregistré dans One Data et reporté dans BACS.' : 'Visite guidée : rien n\'est enregistré sur la fiche d\'exemple.'); return; }
      if (occupe) return; occupe = true;
      ov.classList.add('busy'); root.classList.add('busy');
      try { await fn(); }
      catch (e) { toast(messageErreur(e), true); }
      finally { occupe = false; ov.classList.remove('busy'); root.classList.remove('busy'); }
    }
    function prendre(sf) {
      return geste(async function () {
        var r = await rpc('plateau_prendre', { p_sf_lead_id: sf });
        if (r && r.action === 'reserve') { reveillerBacs(); await ouvrir(sf); rafraichir(true); return; }
        if (r && r.action === 'occupe') { toast('Déjà pris par ' + propre(r.par_nom || 'un collègue') + '.', true); }
        else if (r && r.action === 'clos') toast('Ce lead est déjà traité (' + libStatut(r.statut) + ').', true);
        else toast('Lead introuvable dans la copie BACS.', true);
        rafraichir(true);
      });
    }
    function apresGeste(msg) { reveillerBacs(); toast(msg); fermerDrawer(true); rafraichir(true); }
    function qualifier() {
      var D = S.dr; if (!D) return;
      var v = lireForm();
      if (!v.site) { toast('Choisissez le site vers lequel orienter le lead.', true); return; }
      var qualif = {};
      ['projet', 'modele', 'echeance', 'reprise', 'financement', 'note'].forEach(function (k) { if (v[k] && String(v[k]).trim()) qualif[k] = String(v[k]).trim(); });
      var soeurs = !!($drawer.querySelector('#x-soeurs') || {}).checked;   // v112
      var cli = v.client === 'Société' ? 'pro' : 'part';   // v146 : ticket #50
      return geste(async function () {
        if (cli !== (D.cli || 'part')) { await rpc('plateau_clientele_forcer', { p_sf_lead_id: D.sf, p_clientele: cli }); D.cli = cli; }
        var r = await rpc('plateau_qualifier', { p_sf_lead_id: D.sf, p_id_site: Number(v.site), p_qualif: qualif, p_id_user_cible: v.vendeur ? Number(v.vendeur) : null });
        if (soeurs && !(r && r.ok === false)) { try { await rpc('plateau_cloturer_soeurs', { p_sf_lead_id: D.sf, p_motif: 'Doublon' }); } catch (e) { toast('Les autres demandes du client n\'ont pas pu être closes : ' + messageErreur(e), true); } }
        var site = (D.sites || []).find(function (s) { return Number(s.id_site) === Number(v.site); });
        if (r && r.ok === false) { toast('Qualifié, mais le transfert a échoué : ' + (r.motif || r.erreur || 'raison inconnue') + '.', true); fermerDrawer(true); rafraichir(true); return; }
        var vend = v.vendeur ? (D.vendeurs || []).find(function (x) { return String(x.id_user) === String(v.vendeur); }) : null;
        apresGeste('Transféré à ' + siteNom(site ? site.site : 'site') + (vend ? ' · ' + propre(vend.nom) : (r && r.id_user_attribue ? ' · tour de rôle' : '')));
      });
    }
    function rappel(type) {
      var D = S.dr; if (!D) return;
      var quandR;
      if (type === 'injoignable') {
        var choix = ($drawer.querySelector('#r-quand') || {}).value;
        quandR = choix === 'demain' ? demainA(9, 1) : choix === 'apres' ? demainA(9, 2)
          : choix === 'autre' ? new Date(($drawer.querySelector('#r-date') || {}).value) : new Date(Date.now() + 2 * 3600000);
      } else {
        var d = ($drawer.querySelector('#lt-date') || {}).value;
        quandR = d ? new Date(d + 'T09:00') : demainA(9, 30);
      }
      if (!quandR || isNaN(quandR.getTime()) || quandR.getTime() < Date.now() - 60000) { toast('Choisissez une date de rappel dans le futur.', true); return; }
      var note = (($drawer.querySelector('#q-note') || {}).value || '').trim() || null;
      var email = type === 'injoignable' && !!($drawer.querySelector('#r-email') || {}).checked;
      var sms = type === 'injoignable' && !!($drawer.querySelector('#r-sms') || {}).checked;
      return geste(async function () {
        await rpc('plateau_rappel', { p_sf_lead_id: D.sf, p_type: type, p_rappel_le: quandR.toISOString(), p_note: note, p_email: email, p_sms: sms });
        apresGeste((type === 'injoignable' ? 'Rappel programmé ' : 'Projet long terme, rappel ') + (quand(quandR).length > 5 ? 'le ' : 'à ') + quand(quandR));
      });
    }
    function abandonner() {
      var D = S.dr; if (!D) return;
      var motif = ($drawer.querySelector('#a-motif') || {}).value;
      // v103 : le commentaire d'abandon part dans BACS (Description du lead).
      var note = (($drawer.querySelector('#a-com') || {}).value || '').trim()
              || (($drawer.querySelector('#q-note') || {}).value || '').trim() || null;
      var soeurs = !!($drawer.querySelector('#x-soeurs') || {}).checked;   // v112
      return geste(async function () {
        await rpc('plateau_abandonner', { p_sf_lead_id: D.sf, p_motif: motif, p_note: note });
        if (soeurs) { try { await rpc('plateau_cloturer_soeurs', { p_sf_lead_id: D.sf, p_motif: motif }); } catch (e) { toast('Les autres demandes du client n\'ont pas pu être closes : ' + messageErreur(e), true); } }
        apresGeste('Lead abandonné · ' + motif);
      });
    }
    function relancer(ids) {
      var liste = String(ids || '').split(',').filter(Boolean);
      return geste(async function () {
        var n = 0, ok = 0;
        for (var i = 0; i < liste.length; i++) {
          var r = await rpc('plateau_relancer_site', { p_sf_lead_id: liste[i] });
          if (r && r.ok) ok++; n += (r && r.chefs_prevenus) || 0;
        }
        toast(ok ? 'Chef des ventes prévenu' + (n > 1 ? ' (' + n + ' alertes)' : '') : 'Aucun chef des ventes rattaché à ce site.', !ok);
        if (S.dr) { fermerDrawer(true); }
        rafraichir(true);
      });
    }
    function pick3cx() {
      var c = [FW, window]; try { c.push(window.parent); } catch (e) {} try { c.push(window.top); } catch (e) {}
      for (var i = 0; i < c.length; i++) { try { if (c[i] && c[i].OD3CX && typeof c[i].OD3CX.appeler === 'function') return c[i].OD3CX; } catch (e) {} }
      return null;
    }
    function canal(act) {
      var D = S.dr; if (!D || !D.fiche) return;
      if (D.demo) { toast('Visite guidée : les boutons de contact ne font rien sur la fiche d\'exemple.'); return; }
      var f = D.fiche;
      var nom = propre(f.nom || '');
      var client = { IDVu: f.id_client, TEl_MOB: f.telephone, EMAIL: f.email, nom: nom, prenom: '' };
      try {
        if (act === 'appel') {
          if (!__lmPeutAppeler()) return;
          var cx = pick3cx(), num = normTel(f.telephone);
          if (cx && num) { cx.appeler(num, { nom: nom, idvu: f.id_client }); return; }
          var w = (window.parent && window.parent.__VOIP_UI__) || window.__VOIP_UI__ || FW.__VOIP_UI__;
          if (w && w.call) { w.call(f.telephone, client); return; }
          FW.open('tel:' + String(f.telephone || '').replace(/[^0-9+]/g, ''), '_self');
        } else if (act === 'sms') { var s = FW.__SMS_UI__ || window.__SMS_UI__; if (s && s.open) s.open({ client: client }); else toast('Module SMS indisponible.', true); }
        else if (act === 'wa') { var wa = FW.__WA_UI__ || window.__WA_UI__; if (wa && wa.open) wa.open({ client: client }); else toast('Module WhatsApp indisponible.', true); }
        else if (act === 'mail') { var m = FW.__EMAIL_UI__ || window.__EMAIL_UI__; if (m && m.open) m.open({ mode: 'new', client: client }); else FW.open('mailto:' + f.email, '_blank'); }
      } catch (e) { toast('Canal indisponible : ' + messageErreur(e), true); }
    }

    // ── Événements ────────────────────────────────────────────────────────
    function memoAck() { try { FW.localStorage.setItem('lmtc-ack', JSON.stringify(Array.from(S.ack).slice(-200))); } catch (e) {} }
    async function action(a, id, ev) {
      if (GESTES_BACS.indexOf(a) !== -1 && bloque()) {
        toast('BACS n\'est pas ouvert sur votre poste : ouvrez-le dans un onglet de ce navigateur et connectez-vous.', true); return;
      }
      // v74 : mode démonstration — « Prendre » et l'ouverture d'un lead
      // montrent la fiche telle qu'après la prise (qualification, transfert,
      // rappel, abandon), sans rien réserver ni écrire ; les gestes qui
      // écriraient sont refusés.
      if (S.demoMode) {
        if (a === 'prendre' || a === 'open') return ouvrirExemple(id);
        if (a === 'relancer' || a === 'bacs-relancer') { toast('Démonstration : en situation réelle, le chef des ventes du site serait relancé.'); return; }
      }
      switch (a) {
        case 'supervision':
          try { FW.history.replaceState(null, '', FW.location.pathname + FW.location.search); } catch (e) { try { FW.location.hash = ''; } catch (e2) {} }
          detruire();
          return posteSupervision(el, ctx, user, { role: opt.role });
        case 'bacs-signaler': signalerRefus(S.bacs, toast); return;   // v106
        case 'demo-on': S.demoMode = true; render(); toast('Mode démonstration : rien n\'est enregistré.'); return;
        case 'demo-off': S.demoMode = false; if (S.dr && S.dr.demo) fermerDrawer(true); render(); return;
        case 'age': S.tab = 'piscine'; S.stock = false; S.age = id === 'vieux' ? 'vieux' : 'frais'; render(); return;
        case 'univ': S.univ = id || 'tous'; render(); return;
        case 'dem-plus': if (S.dr) { S.dr.demOuverte = !S.dr.demOuverte; renderDrawerPreserve(); } return;
        case 'bacs-relancer':
          return geste(async function () {
            var r = await rpc('plateau_bacs_relancer', { p_sf_lead_id: S.dr.sf });
            reveillerBacs(); toast(plural((r && r.relances) || 0, 'envoi relancé', 'envois relancés'));
            await chargerEnvois(); renderDrawerPreserve(); rafraichirBacs().then(render);
          });
        // v81
        case 'nouveau': return ouvrirCreer();
        case 'creer-client': if (S.dr && S.dr.mode === 'creer') { memoCreer(); S.dr.etape = 'client'; renderCreer(); } return;
        case 'creer-envoyer': return envoyerCreer(false);
        case 'creer-forcer': return envoyerCreer(true);
        case 'retour-flux': if (opt && typeof opt.retourFlux === 'function') { clearInterval(suiviCreation); fermerDrawer(true); opt.retourFlux(); } return;
        case 'creer-retour': if (S.dr) { S.dr.etape = null; S.dr.doublons = null; renderCreer(); } return;
        case 'corriger': return ouvrirCorriger(id);
        case 'corr-envoyer': return envoyerCorriger();
        case 'act-jours': S.actJours = Number(id) || 1; S.actions = null; render(); return chargerActions();
        case 'tab':
          S.tab = id;
          if (id === 'actions') { render(); return chargerActions(); }
          if (id === 'campagnes' && !S.campagnes) { render(); try { S.campagnes = await rpc('plateau_campagnes', { p_jours: 90 }); } catch (e) { toast(messageErreur(e), true); S.campagnes = []; } }
          render(); return;
        case 'ack': S.ack.add(id); memoAck(); render(); return;
        case 'flt-raz': S.flt = {}; memoFlt(); render(); return;
        case 'rq-effacer': S.rq = { q: '', res: null, err: null, seq: S.rq.seq + 1, t: null, focus: false }; render(); return;
        case 'prendre': return prendre(id);
        case 'open': return ouvrir(id);
        case 'relancer': return relancer(id);
        case 'stock':
          S.tab = 'piscine'; S.stock = !!id; render();
          if (S.stock && !S.stockListe) { try { S.stockListe = (await rpc('plateau_file2', { p_vue: 'stock' })) || []; } catch (e) { toast(messageErreur(e), true); S.stockListe = []; } render(); }
          return;
        case 'source': {
          var src = (S.kpis && S.kpis.sources) || [];
          var actives = S.sources || src.filter(function (x) { return x.suivi; }).map(function (x) { return x.code; });
          S.sources = actives.indexOf(id) !== -1 ? actives.filter(function (c) { return c !== id; }) : actives.concat([id]);
          S.tab = 'piscine'; S.stock = false;
          return geste(async function () {
            S.piscine = await rpc('plateau_file2', { p_vue: 'piscine', p_sources: sourcesArg() }) || [];
            render();
          });
        }
        case 'campagne':
          S.campagne = id || null;
          if (S.campagne) {
            var c = (S.campagnes || []).find(function (x) { return x.campagne === S.campagne; }) || {};
            S.stock = false;
            S.tab = (Number(c.a_prendre) + Number(c.acceptes)) > 0 ? 'piscine' : Number(c.rappels) > 0 ? 'rappels' : 'transferts';
          }
          render(); return;
        case 'miens': S.miens = !!id; render(); return;
        case 'quitter-apercu':
          try { FW.history.replaceState(null, '', FW.location.pathname + FW.location.search.replace(/([?&])plateau=1&?/, '$1').replace(/[?&]$/, '')); } catch (e) { try { FW.location.hash = ''; } catch (e2) {} }
          detruire();
          var legacy = await chargerLegacy();
          return legacy.mount(el, ctx);
        case 'reessayer': S.erreur = null; render(); return rafraichir();
        // Panneau
        case 'close': return fermerDrawer();
        case 'copier': try { await (FW.navigator || navigator).clipboard.writeText(id); toast('Numéro copié'); } catch (e) { toast(id); } return;
        case 'fiche-vr': return ficheClientVr(id);
        case 'canal': return canal(id);
        case 'tous-sites': if (S.dr) { S.dr.tousSites = true; renderDrawerPreserve(); } return;
        case 'issue': if (S.dr) { S.dr.issue = id; renderDrawerPreserve(); } return;
        case 'qualifier': return qualifier();
        case 'injoignable': return rappel('injoignable');
        case 'long-terme': return rappel('long_terme');
        case 'abandonner': return abandonner();
        case 'liberer':
          return geste(async function () { var D = S.dr; await rpc('plateau_liberer', { p_sf_lead_id: D.sf }); apresGeste('Lead libéré'); });
      }
    }
    function surClic(ev) {
      var t = ev.target.closest('[data-a]');
      if (!t || t.disabled) return;
      var a = t.getAttribute('data-a');
      if (t.classList.contains('lr') && ev.target.closest('button,select,input,a')) return;
      ev.preventDefault(); ev.stopPropagation();
      if (a === 'dates') { ouvrirCalendrier(doc, FW, t, S.per.du, function (du, au) { S.per = { du: du, au: au }; render(); }); return; }
      action(a, t.getAttribute('data-id') || '', ev);
    }
    root.addEventListener('click', surClic);
    ov.addEventListener('click', surClic);
    ov.addEventListener('od:client-choisi', function (ev) { clientChoisi(ev && ev.detail); });   // v103
    root.addEventListener('input', function (ev) {   // v104 : recherche
      var t = ev.target; if (!t || !t.getAttribute || t.getAttribute('data-x') !== 'vr-q') return;
      S.rq.q = t.value; S.rq.focus = true; clearTimeout(S.rq.t); S.rq.t = setTimeout(chercherRq, 350);
    });
    root.addEventListener('focusout', function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-x') === 'vr-q') S.rq.focus = false; });
    root.addEventListener('change', function (ev) {   // v105 : filtres
      var t = ev.target, k = t && t.getAttribute && t.getAttribute('data-f'); if (!k) return;
      if (t.value) S.flt[k] = t.value; else delete S.flt[k];
      memoFlt(); render();
    });
    rpc('plateau_equipe_noms').then(function (r) { S.equipe = Array.isArray(r) ? r : []; if (S.charge) render(); }).catch(function () { S.equipe = []; });
    ov.addEventListener('input', function (ev) {   // v103 : commentaire d'abandon conservé au re-rendu
      var t = ev.target; if (t && t.id === 'a-com' && S.dr) S.dr.comAb = t.value;
    });
    $scrim.addEventListener('click', function () { fermerDrawer(); });
    root.addEventListener('keydown', function (ev) {
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('lr')) { ev.preventDefault(); ouvrir(ev.target.getAttribute('data-id')); }
    });
    ov.addEventListener('change', async function (ev) {
      var t = ev.target;
      if (t.name === 'q-site' && S.dr) {
        S.dr.site = Number(t.value); S.dr.vendeurs = null;
        renderDrawerPreserve();
        await chargerVendeurs(); renderDrawerPreserve();
      } else if (t.id === 'r-quand') {
        var d = $drawer.querySelector('#r-date'); if (d) d.hidden = t.value !== 'autre';
      } else if (S.dr && S.dr.mode === 'creer' && (t.name === 'c-site' || t.id === 'c-marque')) {   // v81
        memoCreer();
        if (t.id === 'c-marque') { S.dr.form.id_site = null; S.dr.form.id_vendeur = null; siteUniqueCreer(); }
        S.dr.vendeurs = []; S.dr.doublons = null; renderCreer();
        if (t.name === 'c-site' || S.dr.form.id_site) await chargerVendeursCreer();
      } else if (S.dr && S.dr.mode === 'creer' && t.id === 'c-vend') {   // v94 : libellé du bouton
        memoCreer(); renderCreer();
      } else if (S.dr && S.dr.mode === 'creer' && /^c-(tel|mail|prenom|nom)$/.test(t.id)) {
        memoCreer(); if (S.dr.doublons) { S.dr.doublons = null; renderCreer(); }
      } else if (S.dr && S.dr.mode === 'corriger' && t.id === 'k-statut') {
        S.dr.form = lireCorriger(); S.dr.form.rappel = null; renderCorriger();
      }
    });
    function surTouche(ev) {
      if (ev.key !== 'Escape' || !S.dr) return;
      // v103 : Échap dans la fiche de création client (ou le panneau BACS) ne ferme pas tout.
      if ($drawer.querySelector('.crs-modal-overlay') || doc.querySelector('.obc-ov')) return;
      fermerDrawer();
    }
    doc.addEventListener('keydown', surTouche);
    // Accès des visites guidées (module tours) : fiche d'exemple et fermeture.
    try { FW.__lmtcTour = { poste: 'vroom', exemple: ouvrirExemple, fermer: function () { if (S.dr) fermerDrawer(); } }; } catch (e) {}

    // ── Cycle de vie ──────────────────────────────────────────────────────
    var minuteur = null, horloge = null, trotteuse = null;
    function detruire() {
      clearInterval(minuteur); clearInterval(horloge); clearInterval(renouvellement); clearInterval(trotteuse);
      try { if (titreBase != null) FW.document.title = titreBase; } catch (e) {}
      doc.removeEventListener('keydown', surTouche);
      if (S.dr && S.dr.fiche && estMien(S.dr.fiche) && !S.dr.demo) { try { rpc('plateau_liberer', { p_sf_lead_id: S.dr.sf }); } catch (e) {} }
      S.dr = null;
      try { if (FW.__lmtcTour && FW.__lmtcTour.poste === 'vroom') delete FW.__lmtcTour; } catch (e) {}
      try { ov.remove(); } catch (e) {}
      try { root.remove(); } catch (e) {}
    }
    minuteur = setInterval(function () {
      if (!el.isConnected || !root.isConnected) { detruire(); return; }
      if (doc.visibilityState === 'hidden' || occupe) return;
      rafraichir(true);
    }, REFRESH_MS);
    // Les minuteurs affichés vieillissent sans attendre le rechargement.
    horloge = setInterval(function () {
      if (!el.isConnected) { detruire(); return; }
      if (doc.visibilityState === 'hidden' || occupe || !S.charge) return;
      rafraichirBacs().then(function (change) {
        if (change && S.dr && S.dr.fiche) renderDrawerPreserve();
      });
      var act = doc.activeElement;
      if (act && root.contains(act) && /INPUT|SELECT|TEXTAREA/.test(act.tagName)) return;
      render();
    }, 15000);

    // v77 : les comptes à rebours des leads 1h / 48h avancent à la seconde.
    trotteuse = setInterval(function () {
      if (!root.isConnected) return;
      tictac(root);
    }, 1000);

    await rafraichir();
    if (opt && opt.creer) ouvrirCreer();
  }

  // Met à jour les comptes à rebours d'un écran (data-ech = échéance ISO).
  function texteReste(r) {
    if (r > 0) return 'reste ' + (r >= 60 ? Math.floor(r / 60) + ' h ' + String(Math.floor(r % 60)).padStart(2, '0') : Math.floor(r) + ' min ' + String(Math.floor((r % 1) * 60)).padStart(2, '0') + ' s');
    var m = -r; return 'hors délai · ' + (m < 60 ? Math.floor(m) + ' min' : Math.floor(m / 60) + ' h ' + String(Math.floor(m % 60)).padStart(2, '0'));
  }
  function tictac(scope) {
    var now = Date.now();
    scope.querySelectorAll('[data-ech]').forEach(function (n) {
      var r = (new Date(n.getAttribute('data-ech')).getTime() - now) / 60000, tr = n.getAttribute('data-tr');
      var b = n.querySelector('b'); if (!b || isNaN(r)) return;
      var txt = texteReste(r);
      if (b.textContent !== txt) b.textContent = txt;
      var cls = r <= 0 ? 'hors' : tr === '1h' ? (r <= 15 ? 'urg' : 'c1') : (r <= 720 ? 'urg48' : 'c48');
      ['hors', 'urg', 'c1', 'urg48', 'c48'].forEach(function (c) { n.classList.toggle(c, c === cls); });
      var bar = n.querySelector('.jg i'); if (bar) bar.style.width = Math.max(0, Math.min(100, 100 - r / (tr === '1h' ? 60 : 2880) * 100)) + '%';
    });
    scope.querySelectorAll('[data-ech-txt]').forEach(function (n) {
      var r = (new Date(n.getAttribute('data-ech-txt')).getTime() - now) / 60000;
      n.textContent = r > 0 ? texteReste(r).replace(/^reste /, '') : 'maintenant';
    });
  }

  // ==========================================================================
  //  LA SUPERVISION DU PLATEAU VROOM (v77)
  //
  //  L'écran du chef du plateau : la situation en une phrase, six chiffres du
  //  jour, les leads « Demande client (1h) » en direct (Confier à…), les
  //  rappels dus, les alertes sur l'équipe, le tableau des opératrices, puis
  //  ce qui se passe après le plateau (transmissions aux sites, motifs).
  //  Données : plateau_supervision (une lecture par minute). Gestes :
  //  plateau_attribuer, plateau_prevenir. Les seuils des alertes viennent de
  //  lead_collecte_config (plateau_*), modifiables sans toucher au code.
  // ==========================================================================
  async function posteSupervision(el, ctx, user, opt) {
    var doc = el.ownerDocument || document;
    var sb = ctx.supabase;
    var FW = frontWindow();
    var S = { d: null, erreur: null, charge: false, ack: new Set(), pop: null, flt: {}, eper: null };   // v105 : flt, eper
    try { S.flt = JSON.parse(FW.localStorage.getItem('lmsv-flt') || '{}') || {}; } catch (e) { S.flt = {}; }
    try { (JSON.parse(FW.localStorage.getItem('lmsv-ack') || '[]') || []).forEach(function (x) { S.ack.add(x); }); } catch (e) {}

    injecterCss(doc); injecterCssSup(doc);
    el.innerHTML = '';
    var root = doc.createElement('div'); root.className = 'lmtc lmsv'; el.appendChild(root);
    var ov = doc.createElement('div'); ov.className = 'lmtc lmtc-ov lmsv-ov';
    ov.innerHTML = '<div class="toast" role="status" aria-live="polite"></div><div class="sv-scrim" hidden></div><div class="sv-pop" role="dialog" aria-modal="true" hidden></div>';
    doc.body.appendChild(ov);
    var $toast = ov.querySelector('.toast'), $pop = ov.querySelector('.sv-pop'), $scrim = ov.querySelector('.sv-scrim');

    function toast(msg, err) {
      $toast.textContent = msg; $toast.classList.toggle('err', !!err); $toast.classList.add('on');
      clearTimeout(toast._t); toast._t = setTimeout(function () { $toast.classList.remove('on'); }, err ? 5200 : 3200);
    }
    async function rpc(nom, args) {
      var r = await sb.rpc(nom, args || {});
      if (r.error) { var e = new Error(r.error.message || nom); e.code = r.error.code; throw e; }
      return r.data;
    }
    function msgErr(e) {
      var m = String((e && e.message) || e || '');
      if (/Could not find the function|does not exist/i.test(m)) return 'Cette fonction n\'est pas encore installée sur la base. Prévenez l\'administrateur.';
      if (/Failed to fetch|NetworkError/i.test(m)) return 'Connexion perdue. Réessayez dans un instant.';
      return m || 'Erreur inattendue';
    }
    function cfg(k, def) { var v = S.d && S.d.reglages && S.d.reglages[k]; var n = Number(v); return (v !== '' && v != null && isFinite(n)) ? n : def; }
    function reste(l) { return l.echeance ? (ts(l.echeance) - Date.now()) / 60000 : null; }
    function nomL(l) { return propre(l.nom) || 'Client sans nom'; }
    function dem(l) { var p = [l.type_demande, l.modele].filter(Boolean); return p.length ? p.join(' · ') : (l.nature || 'Demande BACS'); }
    function initiales(n) { return String(n || '?').split(/\s+/).filter(Boolean).map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase(); }
    function pct(a, b) { return b ? Math.round(100 * a / b) : null; }

    // ── État d'une opératrice ─────────────────────────────────────────────
    function etat(e) {
      var bacs = e.bacs_vu && mins(e.bacs_vu) < 3;
      var depuis = e.dernier ? mins(e.dernier) : null;
      if (e.sur_fiche) return { k: 'fiche', t: 'sur une fiche', actif: true };
      if (bacs && (depuis == null || depuis >= cfg('inactif_min', 20))) return { k: 'inactif', t: depuis == null ? 'connectée, aucun geste' : 'inactive · ' + duree(depuis), actif: true, inactif: true };
      if (bacs) return { k: 'travail', t: 'au travail', actif: true };
      if (depuis != null && depuis < 30) return { k: 'bacs', t: 'BACS fermé', actif: false, bacsFerme: true };
      return { k: 'off', t: 'hors ligne', actif: false };
    }

    // ── Les alertes, recalculées à chaque lecture ─────────────────────────
    // ── v105 : filtres de la supervision ───────────────────────────────────
    function svActif() { var f = S.flt || {}; return !!(f.site || f.trt || f.src || f.delai || f.statut || f.op || f.du || f.au || f.fam); }
    function jourDe(v) { var d = new Date(v); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
    function FS(list, kind) {
      var f = S.flt || {};
      return (list || []).filter(function (l) {
        if (f.site && siteNom(l.site) !== f.site) return false;
        var tr = kind === 'rappel' ? (l.tr || 'autre') : kind;
        if (f.trt && tr !== f.trt) return false;
        if (f.src) { var k = f.src.slice(0, 2), val = f.src.slice(2); if (k === 's:' && (l.source || '') !== val) return false; if (k === 'c:' && (l.campagne || '') !== val) return false; }
        if (f.delai) { var r = kind === 'rappel' ? (ts(l.rappel_le) <= Date.now() ? 'retard' : 'temps') : (reste(l) != null && reste(l) <= 0 ? 'retard' : 'temps'); if (r !== f.delai) return false; }
        if (f.statut && (l.statut || '') !== f.statut) return false;
        if (f.op && propre(kind === 'rappel' ? l.operateur : l.pris_par) !== f.op) return false;
        if ((f.du || f.au) && l.recu_le) { var j = jourDe(l.recu_le); if ((f.du && j < f.du) || (f.au && j > f.au)) return false; }
        return true;
      });
    }
    function Sf() {
      var d = S.d || {}, f = S.flt || {}, o = Object.assign({}, d);
      o.chrono = FS(d.chrono, '1h'); o.chrono_48h = FS(d.chrono_48h, '48h'); o.rappels_dus = FS(d.rappels_dus, 'rappel');
      o.equipe = (d.equipe || []).filter(function (e) { return !f.op || propre(e.nom) === f.op; });
      return o;
    }
    function memoSv() { try { FW.localStorage.setItem('lmsv-flt', JSON.stringify(S.flt || {})); } catch (e) {} }
    function barreSv() {
      var d = S.d || {}, f = S.flt || {};
      var tout = (d.chrono || []).concat(d.chrono_48h || [], d.rappels_dus || []);
      var uniq = function (a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }).sort(function (x, y) { return String(x).localeCompare(String(y), 'fr'); }); };
      function sel(k, lab, opts) {
        return '<select data-sf="' + k + '" aria-label="' + esc(lab) + '"' + (f[k] ? ' class="on"' : '') + '><option value="">' + esc(lab) + '</option>'
          + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (f[k] === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
      }
      var srcs = uniq(tout.map(function (l) { return l.source; })), camps = uniq(tout.map(function (l) { return l.campagne; }));
      var fams = uniq(['Réactivité', 'Présence', 'Charge', 'Qualité', 'Transmission', 'BACS'].concat((S.famsVues || [])));
      return '<div class="fbar" role="group" aria-label="Filtres">'
        + sel('site', 'Toutes les concessions', uniq(tout.map(function (l) { return siteNom(l.site); })).map(function (x) { return [x, x]; }))
        + sel('trt', 'Tous les traitements', [['1h', 'Demande client (1h)'], ['48h', 'Relance concession (48h)'], ['atelier', 'Trafic atelier'], ['autre', 'Autres demandes']])
        + '<select data-sf="src" aria-label="Source ou campagne"' + (f.src ? ' class="on"' : '') + '><option value="">Toutes les sources et campagnes</option>'
        + (srcs.length ? '<optgroup label="Sources">' + srcs.map(function (x) { return '<option value="s:' + esc(x) + '"' + (f.src === 's:' + x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</optgroup>' : '')
        + (camps.length ? '<optgroup label="Campagnes">' + camps.map(function (x) { return '<option value="c:' + esc(x) + '"' + (f.src === 'c:' + x ? ' selected' : '') + '>' + esc(x.length > 60 ? x.slice(0, 58) + '…' : x) + '</option>'; }).join('') + '</optgroup>' : '') + '</select>'
        + sel('delai', 'Tous les délais', [['retard', 'En retard'], ['temps', 'Dans les temps']])
        + sel('statut', 'Tous les statuts BACS', uniq(tout.map(function (l) { return l.statut; })).map(function (x) { return [x, x]; }))
        + sel('op', 'Toutes les opératrices', (d.equipe || []).map(function (e) { return [propre(e.nom), propre(e.nom)]; }))
        + sel('fam', 'Toutes les alertes', fams.map(function (x) { return [x, x]; }))
        + '<label>Reçus du <input type="date" data-sf="du" value="' + esc(f.du || '') + '"' + (f.du ? ' class="on"' : '') + '></label>'
        + '<label>au <input type="date" data-sf="au" value="' + esc(f.au || '') + '"' + (f.au ? ' class="on"' : '') + '></label>'
        + (svActif() ? '<button type="button" class="btn sm" data-a="sv-raz">Effacer les filtres</button>' : '') + '</div>';
    }
    function alertes() {
      var d = Sf(), j = d.jour || {}, out = [];
      var libres = (d.chrono || []).filter(function (l) { return !l.pris_par; });
      var att = cfg('1h_attention_min', 30), grave = cfg('1h_grave_min', 45);
      var hors1 = libres.filter(function (l) { return reste(l) <= 0; });
      if (hors1.length > 3) {
        out.push({ id: 'hors-n-' + hors1.length, niv: 'r', fam: 'Réactivité', t: null, titre: plural(hors1.length, 'lead « Demande client (1h) » hors délai', 'leads « Demande client (1h) » hors délai') + ', toujours pas pris',
          d: hors1.slice(0, 3).map(nomL).join(', ') + '… Pénalité constructeur.', a: [['Confier le premier à…', 'confier', hors1[0].sf]] });
        libres = libres.filter(function (l) { return reste(l) > 0; });
      }
      libres.forEach(function (l) {
        var age = mins(l.recu_le), r = reste(l);
        if (r <= 0) out.push({ id: 'hors-' + l.sf, niv: 'r', fam: 'Réactivité', t: l.echeance, titre: 'Hors délai : ' + nomL(l),
          d: 'Reçu à ' + hh(l.recu_le) + ', toujours pas pris après ' + duree(age) + '. Pénalité constructeur.', a: [['Confier à…', 'confier', l.sf]] });
        else if (age >= grave) out.push({ id: 'grave-' + l.sf, niv: 'r', fam: 'Réactivité', t: l.recu_le, titre: 'Sans opératrice depuis ' + Math.floor(age) + ' min : ' + nomL(l),
          d: dem(l) + '. Échéance ' + hh(l.echeance) + '.', a: [['Confier à…', 'confier', l.sf]] });
        else if (age >= att) out.push({ id: 'att-' + l.sf, niv: 'o', fam: 'Réactivité', t: l.recu_le, titre: 'Pas encore pris après ' + Math.floor(age) + ' min : ' + nomL(l),
          d: dem(l) + '. Échéance ' + hh(l.echeance) + '.', a: [['Confier à…', 'confier', l.sf]] });
      });
      var vivants = libres.filter(function (l) { return reste(l) > 0; });
      if (vivants.length >= cfg('surcharge', 5)) out.push({ id: 'surcharge-' + new Date().getHours(), niv: 'r', fam: 'Charge', t: null,
        titre: vivants.length + ' leads « Demande client (1h) » attendent une opératrice', d: 'Mobilisez un renfort ou suspendez les relances sortantes.', a: [] });
      var eq = d.equipe || [], actives = 0;
      eq.forEach(function (e) {
        var s = etat(e); if (s.actif) actives++;
        if (s.inactif && libres.length) out.push({ id: 'inactif-' + e.id + '-' + (e.dernier || 'x'), niv: 'o', fam: 'Présence', t: e.dernier,
          titre: propre(e.nom) + ' ' + s.t, d: plural(libres.length, 'lead 1h attend', 'leads 1h attendent') + ' dans le Pool.', a: [['La prévenir', 'prevenir', e.id]] });
        if (s.bacsFerme) out.push({ id: 'bacs-' + e.id + '-' + (e.dernier || 'x'), niv: 'o', fam: 'Présence', t: e.dernier,
          titre: 'BACS fermé sur le poste de ' + propre(e.nom), d: 'Ses prises et ses qualifications ne partent pas dans BACS.', a: [['La prévenir', 'prevenir', e.id]] });
        if (e.pris >= 3 && e.prise_mediane_min != null && e.prise_mediane_min > cfg('lent_min', 30)) out.push({ id: 'lent-' + e.id + '-' + e.pris, niv: 'o', fam: 'Réactivité', t: null,
          titre: propre(e.nom) + ' prend ses leads en ' + e.prise_mediane_min + ' min', d: 'Délai médian du jour, sur ' + e.pris + ' leads pris.', a: [['La prévenir', 'prevenir', e.id]] });
        if (e.abandons_rapides > 0) out.push({ id: 'abr-' + e.id + '-' + e.abandons_rapides, niv: 'b', fam: 'Qualité', t: null,
          titre: plural(e.abandons_rapides, 'abandon', 'abandons') + ' avant 3 tentatives : ' + propre(e.nom), d: 'La règle : trois tentatives avant d\'abandonner un lead.', a: [['La prévenir', 'prevenir', e.id]] });
        var traites = (e.qualifies || 0) + (e.abandons || 0) + (e.rappels || 0);
        if (traites >= 6 && pct(e.abandons, traites) > cfg('abandon_max_pct', 50)) out.push({ id: 'tab-' + e.id + '-' + e.abandons, niv: 'o', fam: 'Qualité', t: null,
          titre: propre(e.nom) + ' abandonne ' + pct(e.abandons, traites) + ' % de ses leads', d: e.abandons + ' abandons sur ' + traites + ' leads traités aujourd\'hui.', a: [['La prévenir', 'prevenir', e.id]] });
      });
      if (libres.length && eq.length && !actives) out.push({ id: 'personne-' + new Date().getHours(), niv: 'r', fam: 'Présence', t: null,
        titre: 'Aucune opératrice connectée', d: plural(libres.length, 'lead « Demande client (1h) » attend', 'leads « Demande client (1h) » attendent') + ' dans le Pool.', a: [] });
      var mesures = (j.un_h_ok || 0) + (j.un_h_hors || 0);
      if (mesures >= 3 && pct(j.un_h_ok, mesures) < cfg('objectif_1h', 90)) out.push({ id: 'obj-' + mesures, niv: 'o', fam: 'Réactivité', t: null,
        titre: pct(j.un_h_ok, mesures) + ' % des leads 1h pris dans l\'heure aujourd\'hui', d: 'Objectif : ' + cfg('objectif_1h', 90) + ' %. ' + plural(j.un_h_hors, 'lead hors délai', 'leads hors délai') + '.', a: [] });
      var l48 = (d.chrono_48h || []).filter(function (l) { return !l.pris_par; });
      var g48 = l48.filter(function (l) { return reste(l) > 0 && mins(l.recu_le) / 60 >= cfg('48h_grave_h', 46); });
      var a48 = l48.filter(function (l) { var h = mins(l.recu_le) / 60; return reste(l) > 0 && h >= cfg('48h_attention_h', 36) && h < cfg('48h_grave_h', 46); });
      var d48 = l48.filter(function (l) { return reste(l) <= 0; });
      [[g48, 'r', 'à moins de ' + (48 - cfg('48h_grave_h', 46)) + ' h de l\'échéance'], [a48, 'o', 'à moins de ' + (48 - cfg('48h_attention_h', 36)) + ' h de l\'échéance'], [d48, 'o', 'ont dépassé l\'échéance']].forEach(function (x) {
        if (!x[0].length) return;
        out.push({ id: '48-' + x[1] + '-' + x[2].length + '-' + x[0].length, niv: x[1], fam: 'Réactivité', t: null,
          titre: plural(x[0].length, 'relance concession (48h)', 'relances concession (48h)') + ' ' + x[2],
          d: x[0].slice(0, 3).map(nomL).join(', ') + (x[0].length > 3 ? '…' : '') + ' Sans opératrice.', a: [['Confier la première à…', 'confier', x[0][0].sf]] });
      });
      if (j.transferts_sans_contact > 0) out.push({ id: 'trans-' + j.transferts_sans_contact, niv: 'b', fam: 'Transmission', t: null,
        titre: plural(j.transferts_sans_contact, 'lead transmis', 'leads transmis') + ' sans rappel du site depuis plus de 2 h', d: 'Le détail par site est en bas de l\'écran.', a: [] });
      if (j.rappels_retard > 0) out.push({ id: 'rap-' + j.rappels_retard, niv: 'o', fam: 'Qualité', t: null,
        titre: plural(j.rappels_retard, 'rappel en retard', 'rappels en retard') + ' de plus de 2 h', d: 'Ils sont dans l\'onglet « Rappels dus » du poste opérateur.', a: [] });
      if (d.derniere_synchro && mins(d.derniere_synchro) > 30) out.push({ id: 'sync-' + d.derniere_synchro, niv: 'o', fam: 'BACS', t: d.derniere_synchro,
        titre: 'BACS n\'a pas été relu depuis ' + duree(mins(d.derniere_synchro)), d: 'Les leads arrivés depuis ne sont pas encore ici. Une opératrice doit ouvrir BACS avec l\'extension One Data.', a: [] });
      var ordre = { r: 0, o: 1, b: 2 };
      S.famsVues = out.map(function (a) { return a.fam; });
      return out.filter(function (a) { return !S.ack.has(a.id) && (!S.flt.fam || a.fam === S.flt.fam); }).sort(function (a, b) { return ordre[a.niv] - ordre[b.niv]; });
    }

    // ── Rendu ─────────────────────────────────────────────────────────────
    function jauge(l, tr) {
      return '<span class="sv-tm" data-ech="' + esc(l.echeance) + '" data-tr="' + tr + '"><b>' + esc(texteReste(reste(l))) + '</b><span class="jg"><i style="width:' + Math.max(0, Math.min(100, 100 - reste(l) / (tr === '1h' ? 60 : 2880) * 100)) + '%"></i></span></span>';
    }
    function renderHaut() {
      var d = S.d, j = d.jour || {}, ch = d.chrono || [], libres = ch.filter(function (l) { return !l.pris_par; });
      var urg = libres.filter(function (l) { var r = reste(l); return r > 0 && r <= 15; }).length, hors = libres.filter(function (l) { return reste(l) <= 0; }).length;
      var eq = d.equipe || [], act = eq.filter(function (e) { return etat(e).actif; }).length;
      var titre = libres.length ? plural(libres.length, 'lead « Demande client (1h) » à prendre', 'leads « Demande client (1h) » à prendre')
          + (urg ? ', dont <span class="t-crit">' + urg + ' à moins de 15 minutes de l\'échéance</span>' : '') + (hors ? ', <span class="t-crit">' + hors + ' hors délai</span>' : '')
        : 'Aucun lead « Demande client (1h) » en attente';
      var nb = eq.filter(function (e) { return etat(e).inactif; }).map(function (e) { return propre(e.nom); });
      var ferme = eq.filter(function (e) { return etat(e).bacsFerme; }).map(function (e) { return propre(e.nom); });
      var sous = act + ' opératrice' + (act > 1 ? 's' : '') + ' active' + (act > 1 ? 's' : '') + ' sur ' + eq.length + '.'
        + (nb.length ? ' <b>Inactive' + (nb.length > 1 ? 's' : '') + ' : ' + esc(nb.slice(0, 3).join(', ')) + (nb.length > 3 ? '…' : '') + '.</b>' : '')
        + (ferme.length ? ' <b>BACS fermé : ' + esc(ferme.slice(0, 3).join(', ')) + '.</b>' : '');
      var mes = (j.un_h_ok || 0) + (j.un_h_hors || 0), taux = pct(j.un_h_ok, mes), obj = cfg('objectif_1h', 90);
      var k = function (cls, lab, val, sm) { return '<div class="sv-k ' + cls + '"><span>' + lab + '</span><b>' + val + '</b><small>' + sm + '</small></div>'; };
      var nom = propre([user && user.prenom, user && user.nom].filter(Boolean).join(' '));
      return '<section class="hello sv-hello"><div class="hello-t"><p class="hello-l">Vroom Team · supervision' + (d.chef_nom && d.chef_nom !== nom ? ' · équipe de ' + esc(propre(d.chef_nom)) : '')
          + ' · ' + esc(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })) + '</p>'
          + '<h1 class="sv-h1">' + titre + '</h1><p class="hello-p">' + sous + '</p></div>'
          + '<div class="sv-acts"><button type="button" class="btn" data-a="poste">Poste opérateur</button><button type="button" class="btn pri" data-a="maj">Actualiser</button></div></section>'
        + '<div class="sv-kpis">'
        + k('', 'Reçus aujourd\'hui', j.recus || 0, (j.recus_1h || 0) + ' « Demande client (1h) »')
        + k(taux == null ? '' : taux >= obj ? 'good' : taux >= obj - 15 ? 'warn' : 'bad', 'Leads 1h pris dans l\'heure', taux == null ? '—' : taux + ' %', mes ? j.un_h_ok + ' sur ' + mes + ' · objectif ' + obj + ' %' : 'objectif ' + obj + ' %')
        + k(j.prise_mediane_min == null ? '' : j.prise_mediane_min <= 30 ? 'good' : j.prise_mediane_min <= 60 ? 'warn' : 'bad', 'Prise médiane', j.prise_mediane_min == null ? '—' : j.prise_mediane_min + ' min', 'leads reçus aujourd\'hui')
        + k('', 'Qualifiés et transmis', j.qualifies || 0, (j.abandons || 0) + ' abandons · ' + (j.rappels || 0) + ' en rappel')
        + k(j.rappels_retard ? 'warn' : '', 'Rappels dus', j.rappels_dus || 0, (j.rappels_retard || 0) + ' en retard de plus de 2 h')
        + k(j.un_h_hors ? 'bad' : 'good', 'Leads 1h hors délai', j.un_h_hors || 0, 'aujourd\'hui · pénalité constructeur')
        + '</div>';
    }
    function renderChrono() {
      var d = Sf(), ch = d.chrono || [], c48 = d.chrono_48h || [];
      var h = '<div class="sv-pan"><div class="sv-ph"><h2>Demande client (1h), en direct <span class="cnt">' + ch.length + '</span></h2><small>se met à jour seul</small></div>';
      if (!ch.length) h += '<p class="sv-vide">Aucun lead « Demande client (1h) » en attente. Les nouveaux s\'affichent ici dès que BACS est relu.</p>';
      ch.slice().sort(function (a, b) { return (a.pris_par ? 1 : 0) - (b.pris_par ? 1 : 0) || ts(a.echeance) - ts(b.echeance); }).forEach(function (l) {
        h += '<div class="sv-lv' + (l.pris_par ? ' pris' : '') + (reste(l) <= 0 ? ' hors' : '') + '"><div class="n"><b>' + esc(nomL(l)) + (l.nature ? ' · ' + esc(l.nature) : '') + (l.deduit ? ' <span class="ded" title="Type de traitement déduit de la source">?</span>' : '') + '</b>'
          + '<span>' + esc(dem(l)) + (l.site ? ' · ' + esc(siteNom(l.site)) : '') + ' · ' + (l.pris_par ? 'pris par ' + esc(propre(l.pris_par)) : 'reçu à ' + hh(l.recu_le) + ', personne ne l\'a pris') + '</span></div>'
          + jauge(l, '1h')
          + (l.pris_par ? '<span class="sv-pp">' + esc(propre(l.pris_par)) + '</span>' : '<button type="button" class="btn sm pri" data-a="confier" data-id="' + esc(l.sf) + '">Confier à…</button>') + '</div>';
      });
      if (c48.length) {
        var libres48 = c48.filter(function (l) { return !l.pris_par; });
        h += '<div class="sv-ph sv-ph2"><h3>Relance concession (48h) <span class="cnt">' + c48.length + '</span></h3><small>' + libres48.length + ' sans opératrice</small></div>';
        c48.slice(0, 4).forEach(function (l) {
          h += '<div class="sv-lv l48"><div class="n"><b>' + esc(nomL(l)) + '</b><span>' + esc(dem(l)) + (l.site ? ' · ' + esc(siteNom(l.site)) : '') + '</span></div>' + jauge(l, '48h')
            + (l.pris_par ? '<span class="sv-pp">' + esc(propre(l.pris_par)) + '</span>' : '<button type="button" class="btn sm" data-a="confier" data-id="' + esc(l.sf) + '">Confier à…</button>') + '</div>';
        });
        if (c48.length > 4) h += '<p class="sv-plus">et ' + (c48.length - 4) + ' autres dans le Pool BACS.</p>';
      }
      var rd = (d.rappels_dus || []).slice(0, svActif() ? 30 : 8);
      h += '<div class="sv-ph sv-ph2"><h3>Rappels dus <span class="cnt">' + (svActif() ? (d.rappels_dus || []).length : ((d.jour || {}).rappels_dus || 0)) + '</span></h3><small>' + (svActif() ? 'selon les filtres' : 'les plus anciens') + '</small></div>';
      if (!rd.length) h += '<p class="sv-vide">Aucun rappel dû.</p>';
      else h += '<div class="scroll"><table class="sv-t"><thead><tr><th>Client</th><th>Opératrice</th><th>Prévu</th><th>Tentatives</th></tr></thead><tbody>'
        + rd.map(function (r) { var ret = mins(r.rappel_le); return '<tr><td>' + esc(propre(r.nom) || 'Sans nom') + (r.nature ? ' · ' + esc(r.nature) : '') + '</td><td>' + esc(propre(r.operateur) || '—') + '</td><td class="' + (ret > 120 ? 'bad' : 'warn') + '">' + esc(quand(r.rappel_le)) + '</td><td>' + (r.tentatives || 0) + ' / 3</td></tr>'; }).join('')
        + '</tbody></table></div>';
      return h + '</div>';
    }
    function renderAlertes() {
      var al = alertes();
      var h = '<div class="sv-pan"><div class="sv-ph"><h2>Alertes <span class="cnt' + (al.some(function (a) { return a.niv === 'r'; }) ? ' c' : '') + '">' + al.length + '</span></h2><small>les graves arrivent aussi dans votre cloche</small></div>';
      if (!al.length) return h + '<p class="sv-vide">Rien à signaler pour l\'instant.</p></div>';
      h += '<div class="sv-feed">';
      al.forEach(function (a) {
        h += '<div class="sv-al ' + a.niv + '"><i></i><div><b>' + esc(a.titre) + '</b><span>' + esc(a.d) + '</span><small>' + esc(a.fam) + (a.t ? ' · ' + esc(quand(a.t)) : '') + '</small>'
          + '<div class="sv-aa">' + a.a.map(function (x, i) { return '<button type="button" class="btn sm' + (i === 0 && a.niv === 'r' ? ' pri' : '') + '" data-a="' + x[1] + '" data-id="' + esc(x[2]) + '">' + esc(x[0]) + '</button>'; }).join('')
          + '<button type="button" class="btn sm ghost" data-a="ack" data-id="' + esc(a.id) + '">Vu</button></div></div></div>';
      });
      return h + '</div></div>';
    }
    // v81 : corrections demandées par les opératrices sur un lead qu'un vendeur a déjà en main.
    function renderCorrections() {
      var cs = S.corr || [];
      if (!cs.length) return '';
      var LIB = { 'Qualifié': 'Qualifié', 'Abandonned': 'Abandon', 'Injoignable temporairement': 'Injoignable', 'Projet Long Terme': 'Projet long terme', 'Accepté': 'Remis à traiter' };
      var h = '<div class="sv-pan"><div class="sv-ph"><h2>Corrections à valider <span class="cnt c">' + cs.length + '</span></h2><small>un vendeur a déjà la main sur ces leads</small></div><div class="sv-feed">';
      cs.forEach(function (c) {
        var d = c.demande || {}, av = c.avant || {};
        h += '<div class="sv-al o"><i></i><div><b>' + esc(propre(c.nom) || 'Client') + ' · ' + esc(LIB[av.statut] || av.statut || '?') + ' → ' + esc(LIB[d.statut] || d.statut) + (d.motif ? ' (' + esc(d.motif) + ')' : '') + '</b>'
          + '<span>' + esc(propre(c.demande_par) || 'Opératrice') + ' : « ' + esc(c.raison) + ' »' + (av.vendeur ? ' · lead chez ' + esc(propre(av.vendeur)) : '') + (c.site ? ' · ' + esc(siteNom(c.site)) : '') + '</span>'
          + '<small>demandée ' + esc(quand(c.demande_le)) + '</small>'
          + '<div class="sv-aa"><button type="button" class="btn sm pri" data-a="corr-ok" data-id="' + c.id + '">Valider</button><button type="button" class="btn sm" data-a="corr-ko" data-id="' + c.id + '">Refuser</button></div></div></div>';
      });
      return h + '</div></div>';
    }
    function spark(v) {
      v = v || []; if (v.length < 2) v = [0].concat(v.length ? v : [0]);
      var w = 96, ht = 22, mx = Math.max(2, Math.max.apply(null, v));
      var pts = v.map(function (x, i) { return [(i / (v.length - 1)) * (w - 4) + 2, ht - 2 - (x / mx) * (ht - 4)]; });
      var dd = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
      var last = pts[pts.length - 1];
      return '<svg class="sv-sp" width="' + w + '" height="' + ht + '" viewBox="0 0 ' + w + ' ' + ht + '" aria-hidden="true"><path d="' + dd + ' L' + (w - 2) + ' ' + (ht - 2) + ' L2 ' + (ht - 2) + ' Z" fill="#eaf1fa"/><path d="' + dd + '" fill="none" stroke="#2a5ea9" stroke-width="1.6"/><circle cx="' + last[0] + '" cy="' + last[1] + '" r="2.6" fill="#2a5ea9"/></svg>';
    }
    function renderEquipe() {
      var eq = (Sf().equipe || []).slice().sort(function (a, b) {
        var ea = etat(a), eb = etat(b); return (eb.actif ? 1 : 0) - (ea.actif ? 1 : 0) || (b.pris || 0) - (a.pris || 0) || String(a.nom).localeCompare(String(b.nom));
      });
      var pe = S.eper, titreEq = pe ? 'L\'équipe du ' + pe.du.split('-').reverse().join('/') + ' au ' + pe.au.split('-').reverse().join('/') : 'L\'équipe aujourd\'hui';
      var h = '<div class="sv-pan"><div class="sv-ph"><h2>' + esc(titreEq) + ' <span class="cnt">' + eq.length + '</span></h2><small><span class="fbar" style="margin:0;display:inline-flex">'
        + '<label>Période du <input type="date" data-sf="edu" value="' + esc(pe ? pe.du : '') + '"></label><label>au <input type="date" data-sf="eau" value="' + esc(pe ? pe.au : '') + '"></label>'
        + (pe ? '<button type="button" class="btn sm" data-a="eper-raz">Aujourd\'hui</button>' : '') + '</span></small></div>';
      if (!eq.length) return h + '<p class="sv-vide">Aucune opératrice rattachée à cette équipe.</p></div>';
      h += '<div class="scroll"><table class="sv-t sv-eq"><thead><tr><th>Opératrice</th><th>Maintenant</th><th>Pris</th><th>Leads 1h dans l\'heure</th><th>Prise médiane</th><th>Qualifiés</th><th>Rappels</th><th>Abandons</th><th>Activité depuis 8 h</th><th></th></tr></thead><tbody>';
      eq.forEach(function (e) {
        var s = etat(e), lent = e.prise_mediane_min != null && e.prise_mediane_min > cfg('lent_min', 30);
        var t1 = e.un_h_total ? e.un_h_ok + ' / ' + e.un_h_total : '—', c1 = !e.un_h_total ? '' : e.un_h_ok === e.un_h_total ? 'good' : 'warn';
        h += '<tr><td><span class="sv-op"><span class="sv-av">' + esc(initiales(propre(e.nom))) + '</span><span><b>' + esc(propre(e.nom)) + '</b><small>' + (e.dernier ? 'dernier geste à ' + hh(e.dernier) : 'aucun geste aujourd\'hui') + '</small></span></span></td>'
          + '<td><span class="sv-et e-' + s.k + '">' + esc(s.t) + '</span></td>'
          + '<td class="n">' + (e.pris || 0) + '</td><td class="n ' + c1 + '">' + t1 + '</td>'
          + '<td class="n' + (lent ? ' warn' : '') + '">' + (e.prise_mediane_min == null ? '—' : e.prise_mediane_min + ' min') + '</td>'
          + '<td class="n">' + (e.qualifies || 0) + '</td><td class="n">' + (e.rappels || 0) + '</td>'
          + '<td class="n' + (e.abandons_rapides ? ' bad' : '') + '">' + (e.abandons || 0) + (e.abandons_rapides ? ' <small>(' + e.abandons_rapides + ' trop tôt)</small>' : '') + '</td>'
          + '<td>' + spark(e.activite) + '</td>'
          + '<td><button type="button" class="btn sm' + (s.inactif || s.bacsFerme ? ' pri' : '') + '" data-a="prevenir" data-id="' + e.id + '">La prévenir</button></td></tr>';
      });
      return h + '</tbody></table></div></div>';
    }
    function renderFlux() {
      var f = S.d.flux || [], mx = Math.max(4, Math.max.apply(null, f.map(function (x) { return Math.max(x.arrives, x.pris); }).concat([0])));
      var W = 340, H = 170, L = 26, B = 138, T = 12, g = (W - L - 6) / Math.max(1, f.length), bw = Math.max(4, Math.min(14, g / 2 - 2));
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sv-flux" role="img" aria-label="Leads arrivés et pris par heure aujourd\'hui">';
      var pas = mx <= 6 ? 2 : mx <= 12 ? 4 : Math.ceil(mx / 4);
      for (var v = 0; v <= mx; v += pas) { var y = B - (v / mx) * (B - T); s += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" stroke="#e3e9f3"/><text x="' + (L - 5) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="#8b99b0">' + v + '</text>'; }
      f.forEach(function (x, i) {
        var cx = L + i * g + g / 2, ha = (x.arrives / mx) * (B - T), hp = (x.pris / mx) * (B - T);
        s += '<rect x="' + (cx - bw - 1) + '" y="' + (B - ha) + '" width="' + bw + '" height="' + ha + '" rx="2" fill="#acc5e4"/>'
          + '<rect x="' + (cx + 1) + '" y="' + (B - hp) + '" width="' + bw + '" height="' + hp + '" rx="2" fill="' + (x.pris < x.arrives ? '#c0524f' : '#53bda7') + '"/>';
        if (f.length <= 14 || i % 2 === 0) s += '<text x="' + cx + '" y="' + (B + 13) + '" text-anchor="middle" font-size="10" fill="#5a6b86">' + x.h + 'h</text>';
      });
      s += '<rect x="' + L + '" y="' + (H - 10) + '" width="9" height="8" rx="2" fill="#acc5e4"/><text x="' + (L + 13) + '" y="' + (H - 3) + '" font-size="10" fill="#5a6b86">arrivés</text>'
        + '<rect x="' + (L + 62) + '" y="' + (H - 10) + '" width="9" height="8" rx="2" fill="#53bda7"/><text x="' + (L + 75) + '" y="' + (H - 3) + '" font-size="10" fill="#5a6b86">pris</text>'
        + '<rect x="' + (L + 104) + '" y="' + (H - 10) + '" width="9" height="8" rx="2" fill="#c0524f"/><text x="' + (L + 117) + '" y="' + (H - 3) + '" font-size="10" fill="#5a6b86">moins de prises que d\'arrivées</text></svg>';
      return '<div class="sv-pan"><div class="sv-ph"><h3>Arrivées et prises par heure</h3><small>aujourd\'hui</small></div>' + s + '</div>';
    }
    function renderSites() {
      var ps = S.d.par_site || [], t = S.d.transferts || {};
      var h = '<div class="sv-pan"><div class="sv-ph"><h3>Transmissions aux sites</h3><small>7 derniers jours</small></div>';
      if (!ps.length) return h + '<p class="sv-vide">Aucun lead transmis sur la période.</p></div>';
      h += '<div class="scroll"><table class="sv-t"><thead><tr><th>Site</th><th>Transmis</th><th>Rappelés</th><th>Retard</th><th>Délai</th></tr></thead><tbody>'
        + ps.slice(0, 8).map(function (s) { return '<tr><td>' + esc(siteNom(s.site)) + '</td><td class="n">' + s.n + '</td><td class="n">' + (s.contactes || 0) + '</td><td class="n' + (s.en_retard ? ' bad' : '') + '">' + (s.en_retard || 0) + '</td><td class="n">' + (s.median_min == null ? '—' : duree(s.median_min)) + '</td></tr>'; }).join('')
        + '</tbody></table></div>';
      if (ps.length > 8) h += '<p class="sv-plus">et ' + (ps.length - 8) + ' autres sites.</p>';
      if (t.n) h += '<p class="sv-plus">' + (t.dans_2h || 0) + ' sur ' + t.n + ' rappelés par le site dans les 2 h.</p>';
      return h + '</div>';
    }
    function renderMotifs() {
      var m = S.d.motifs || [], sem = (S.d.semaine || {}).periode || {};
      var h = '<div class="sv-pan"><div class="sv-ph"><h3>Pourquoi les leads s\'arrêtent</h3><small>abandons dans One Data, 7 jours</small></div>';
      if (!m.length) h += '<p class="sv-vide">Aucun abandon enregistré dans One Data sur la période.</p>';
      else { var mx = Math.max.apply(null, m.map(function (x) { return x.n; })); h += '<div class="sv-mo">' + m.slice(0, 6).map(function (x) { return '<div><span>' + esc(x.motif || 'Sans motif') + '</span><span class="jg"><i style="width:' + Math.round(100 * x.n / mx) + '%"></i></span><b>' + x.n + '</b></div>'; }).join('') + '</div>'; }
      if (sem.traites) h += '<p class="sv-plus">Sur 7 jours : ' + (sem.qualifies || 0) + ' leads qualifiés et transmis pour ' + sem.traites + ' traités (' + pct(sem.qualifies || 0, sem.traites) + ' %).</p>';
      return h + '</div>';
    }
    function renderNote() {
      var c = S.d.champ_bacs || {};
      if (!c.recus_48h || c.connus >= c.recus_48h) return '';
      return '<p class="sv-note">Le type de traitement vient de BACS pour ' + (c.connus || 0) + ' des ' + c.recus_48h + ' leads des dernières 48 h ; pour les autres, il est déduit de la source (Toyota.fr, Lexus.fr, campagnes « sous 1h » → 1 h) et marqué « ? ».</p>';
    }
    function render() {
      if (!root.isConnected) return;
      if (!S.charge) {
        root.innerHTML = '<section class="situ"><p class="situ-l"><span class="vr">Vroom Team · supervision</span></p><p class="situ-t">' + esc(S.erreur || 'Chargement…') + '</p>'
          + (S.erreur ? '<div><button type="button" class="btn pri" data-a="maj">Réessayer</button> <button type="button" class="btn" data-a="poste">Poste opérateur</button></div>' : '') + '</section>';
        return;
      }
      var y = FW.scrollY || 0;
      root.innerHTML = renderHaut() + alerteBacsRefus(S.bacs)
        + (S.erreur ? '<p class="alerte">' + esc(S.erreur) + ' Les données affichées datent du dernier chargement réussi.</p>' : '')
        + barreSv() + '<div class="sv-g2">' + renderChrono() + renderAlertes() + '</div>'
        + renderCorrections()
        + renderEquipe()
        + '<div class="sv-g3">' + renderFlux() + renderSites() + renderMotifs() + '</div>' + renderNote();
      try { if (FW.scrollY !== y) FW.scrollTo(0, y); } catch (e) {}
      try {
        var n = (S.d.chrono || []).filter(function (l) { return !l.pris_par; }).length, d0 = FW.document;
        if (S.titre == null) S.titre = d0.title.replace(/^\(\d+ · 1 h\) /, '');
        d0.title = (n ? '(' + n + ' · 1 h) ' : '') + S.titre;
      } catch (e) {}
    }

    // ── Fenêtres : confier, prévenir ──────────────────────────────────────
    function fermerPop() { $pop.hidden = true; $scrim.hidden = true; $pop.innerHTML = ''; S.pop = null; }
    function ouvrirPop(html) { $pop.innerHTML = html; $pop.hidden = false; $scrim.hidden = false; var f = $pop.querySelector('textarea,button'); if (f) try { f.focus(); } catch (e) {} }
    function chercherLead(sf) { return (S.d.chrono || []).concat(S.d.chrono_48h || []).find(function (l) { return l.sf === sf; }) || null; }
    function popConfier(sf) {
      var l = chercherLead(sf); S.pop = { type: 'confier', sf: sf };
      var eq = (S.d.equipe || []).slice().sort(function (a, b) { var ea = etat(a), eb = etat(b); return (eb.actif ? 1 : 0) - (ea.actif ? 1 : 0) || (a.pris || 0) - (b.pris || 0); });
      ouvrirPop('<div class="sv-ph"><h2>Confier ' + esc(l ? nomL(l) : 'ce lead') + '</h2><button type="button" class="x" data-a="fermer" aria-label="Fermer">×</button></div>'
        + (l ? '<p class="sv-pd">' + esc(dem(l)) + (l.echeance ? ' · échéance ' + esc(quand(l.echeance)) : '') + '</p>' : '')
        + '<p class="sv-pd">Le lead lui est réservé ' + cfg('confie_minutes', 15) + ' min et elle est prévenue dans sa cloche.</p><div class="sv-choix">'
        + eq.map(function (e) { var s = etat(e); return '<button type="button" class="sv-ch" data-a="confier-a" data-id="' + e.id + '"><span class="sv-av">' + esc(initiales(propre(e.nom))) + '</span><span><b>' + esc(propre(e.nom)) + '</b><small>' + esc(s.t) + ' · ' + (e.pris || 0) + ' pris aujourd\'hui</small></span></button>'; }).join('')
        + '</div>');
    }
    function popPrevenir(id) {
      var e = (S.d.equipe || []).find(function (x) { return String(x.id) === String(id); }) || {}; S.pop = { type: 'prevenir', id: id };
      var proposes = ['Des leads « Demande client (1h) » attendent dans le Pool BACS.', 'BACS est fermé sur ton poste : rouvre-le pour que tes gestes y partent.', 'Pense à tenter trois appels avant d\'abandonner un lead.', 'Tes rappels dus attendent dans l\'onglet « Rappels dus ».'];
      ouvrirPop('<div class="sv-ph"><h2>Prévenir ' + esc(propre(e.nom) || 'l\'opératrice') + '</h2><button type="button" class="x" data-a="fermer" aria-label="Fermer">×</button></div>'
        + '<p class="sv-pd">Le message arrive dans sa cloche One Data.</p><div class="sv-props">'
        + proposes.map(function (p) { return '<button type="button" class="fchip" data-a="prop" data-id="' + esc(p) + '">' + esc(p) + '</button>'; }).join('') + '</div>'
        + '<label class="sv-lab" for="sv-msg">Message</label><textarea id="sv-msg" rows="3" maxlength="500"></textarea>'
        + '<div class="sv-pf"><button type="button" class="btn" data-a="fermer">Annuler</button><button type="button" class="btn pri" data-a="envoyer">Envoyer</button></div>');
    }

    // ── Actions ───────────────────────────────────────────────────────────
    var occupe = false;
    async function action(a, id) {
      switch (a) {
        case 'maj': return charger(false);
        case 'bacs-signaler': signalerRefus(S.bacs, toast); return;   // v106
        case 'poste':
          try { FW.location.hash = 'poste-operateur'; } catch (e) {}
          detruire();
          return posteVroom(el, ctx, user, { apercu: ROLES_APERCU.indexOf(opt.role) !== -1, role: opt.role });
        case 'ack': S.ack.add(id); try { FW.localStorage.setItem('lmsv-ack', JSON.stringify(Array.from(S.ack).slice(-300))); } catch (e) {} render(); return;
        case 'sv-raz': S.flt = {}; memoSv(); render(); return;
        case 'eper-raz': S.eper = null; render(); return charger(false);
        case 'confier': return popConfier(id);
        case 'prevenir': return popPrevenir(id);
        case 'corr-ok': case 'corr-ko':   // v81
          if (occupe) return; occupe = true;
          try {
            await rpc('plateau_correction_decider', { p_id: Number(id), p_valider: a === 'corr-ok', p_note: null });
            toast(a === 'corr-ok' ? 'Correction validée, reportée dans BACS' : 'Correction refusée');
            await charger(true);
          } catch (er) { toast(msgErr(er), true); } finally { occupe = false; }
          return;
        case 'fermer': return fermerPop();
        case 'prop': { var t = $pop.querySelector('#sv-msg'); if (t) t.value = id; return; }
        case 'confier-a':
          if (occupe || !S.pop) return; occupe = true;
          try {
            var r = await rpc('plateau_attribuer', { p_sf_lead_id: S.pop.sf, p_id_user: Number(id) });
            if (r && r.ok === false) toast('Impossible : ' + (r.motif || 'refusé'), true);
            else { var e = (S.d.equipe || []).find(function (x) { return String(x.id) === String(id); }); toast('Lead confié à ' + propre((e && e.nom) || 'l\'opératrice')); fermerPop(); await charger(true); }
          } catch (er) { toast(msgErr(er), true); } finally { occupe = false; }
          return;
        case 'envoyer':
          if (occupe || !S.pop) return;
          var msg = ($pop.querySelector('#sv-msg') || {}).value || '';
          if (!msg.trim()) { toast('Écrivez un message ou choisissez-en un.', true); return; }
          occupe = true;
          try {
            var r2 = await rpc('plateau_prevenir', { p_id_user: Number(S.pop.id), p_message: msg.trim() });
            if (r2 && r2.ok === false) toast('Impossible : ' + (r2.motif || 'refusé'), true); else { toast('Message envoyé'); fermerPop(); }
          } catch (er) { toast(msgErr(er), true); } finally { occupe = false; }
          return;
      }
    }
    function surClic(ev) {
      var t = ev.target.closest('[data-a]'); if (!t || t.disabled) return;
      ev.preventDefault(); action(t.getAttribute('data-a'), t.getAttribute('data-id') || '');
    }
    root.addEventListener('click', surClic);
    ov.addEventListener('click', surClic);
    $scrim.addEventListener('click', fermerPop);
    root.addEventListener('change', function (ev) {   // v105 : filtres supervision
      var t = ev.target, k = t && t.getAttribute && t.getAttribute('data-sf'); if (!k) return;
      if (k === 'edu' || k === 'eau') {
        var pe = S.eper || { du: '', au: '' }; pe[k === 'edu' ? 'du' : 'au'] = t.value;
        if (pe.du && !pe.au) pe.au = pe.du; if (pe.au && !pe.du) pe.du = pe.au;
        if (pe.du > pe.au) { var x = pe.du; pe.du = pe.au; pe.au = x; }
        S.eper = pe.du ? pe : null; render(); return charger(false);
      }
      if (t.value) S.flt[k] = t.value; else delete S.flt[k];
      memoSv(); render();
    });
    function surTouche(ev) { if (ev.key === 'Escape' && S.pop) fermerPop(); }
    doc.addEventListener('keydown', surTouche);

    // ── Chargement et cycle de vie ────────────────────────────────────────
    async function charger(silencieux) {
      try { S.d = await rpc('plateau_supervision', S.eper ? { p_du: S.eper.du, p_au: S.eper.au } : {}); S.charge = true; S.erreur = null; }
      catch (e) { S.erreur = msgErr(e); if (!silencieux && S.charge) toast(S.erreur, true); }
      try { S.corr = await rpc('plateau_corrections_attente') || []; } catch (e) { S.corr = S.corr || []; }   // v81
      try { S.bacs = await rpc('plateau_bacs_etat'); } catch (e) { }   // v106 : refus BACS
      if (!S.pop) render();
    }
    var minuteur = null, trotteuse = null;
    function detruire() {
      clearInterval(minuteur); clearInterval(trotteuse);
      doc.removeEventListener('keydown', surTouche);
      try { if (S.titre != null) FW.document.title = S.titre; } catch (e) {}
      try { ov.remove(); } catch (e) {}
      try { root.remove(); } catch (e) {}
    }
    minuteur = setInterval(function () {
      if (!el.isConnected || !root.isConnected) { detruire(); return; }
      if (doc.visibilityState === 'hidden' || occupe || S.pop) return;
      charger(true);
    }, 60000);
    trotteuse = setInterval(function () { if (root.isConnected) tictac(root); }, 1000);
    render();
    await charger(false);
  }

  function injecterCssSup(doc) {
    if (doc.getElementById('lmsv-css')) return;
    var st = doc.createElement('style'); st.id = 'lmsv-css';
    st.textContent = `
/* Supervision du plateau (v77) — charte One Data, jamais de noir. */
.lmsv .sv-hello{align-items:flex-start}
.lmsv .sv-h1{font-size:clamp(19px,2.3vw,24px);font-weight:800;color:var(--bleu-dk);line-height:1.25;text-wrap:balance;margin:2px 0 4px}
.lmsv .hello-p b{color:var(--m-orange)}
.lmsv .sv-acts{display:flex;gap:8px;flex-wrap:wrap}
.lmsv .sv-kpis{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin:14px 0}
.lmsv .sv-k{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;display:grid;gap:2px;min-width:0}
.lmsv .sv-k span{font-size:11.5px;font-weight:700;color:var(--ink-2)}
.lmsv .sv-k b{font-size:22px;font-weight:800;color:var(--bleu-dk);line-height:1.15;font-variant-numeric:tabular-nums}
.lmsv .sv-k small{font-size:11px;color:var(--ink-3);font-weight:600}
.lmsv .sv-k.good b{color:var(--m-vert)}
.lmsv .sv-k.warn{background:var(--alerte-bg);border-color:#f0d9a0}.lmsv .sv-k.warn b{color:var(--m-orange)}
.lmsv .sv-k.bad{background:var(--chaud-bg);border-color:#f2c4c4}.lmsv .sv-k.bad b{color:var(--m-rouge)}
.lmsv .sv-k,.lmsv .sv-k.warn,.lmsv .sv-k.bad{background:#f5f8fc;border:0;border-radius:8px;box-shadow:none}
.lmsv .sv-k span{color:#7a9cc4}.lmsv .sv-k b{color:#2a5ea9}.lmsv .sv-k.good b{color:#53bda7}.lmsv .sv-k.warn b,.lmsv .sv-k.bad b{color:#c7820a}
.lmsv .sv-g2{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:14px;align-items:start;margin-bottom:14px}
.lmsv .sv-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:start;margin-top:14px}
.lmsv .sv-pan{background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--ombre);padding:14px;display:grid;gap:8px;min-width:0;align-content:start}
.lmsv-ov .sv-ph,.lmsv .sv-ph{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.lmsv .sv-ph h2,.lmsv-ov .sv-ph h2{font-size:15px;font-weight:800;color:var(--bleu-dk);display:flex;align-items:center;gap:8px;margin:0}
.lmsv .sv-ph h3{font-size:14px;font-weight:800;color:var(--bleu-dk);display:flex;align-items:center;gap:8px;margin:0}
.lmsv .sv-ph small{font-size:11.5px;color:var(--ink-3);font-weight:600}
.lmsv .sv-ph2{margin-top:8px;padding-top:10px;border-top:1px solid var(--line)}
.lmsv .cnt.c{background:var(--m-rouge);color:#fff}
.lmsv .sv-vide{font-size:12.5px;color:var(--mut);font-weight:600;padding:6px 0}
.lmsv .sv-plus{font-size:12px;color:var(--ink-2);font-weight:600}
.lmsv .sv-lv{display:grid;grid-template-columns:minmax(0,1fr) 150px auto;gap:12px;align-items:center;padding:9px 10px;border-radius:10px;background:var(--chaud-bg);box-shadow:inset 4px 0 0 var(--m-rouge)}
.lmsv .sv-lv.pris{background:var(--calme-bg);box-shadow:inset 4px 0 0 var(--bleu)}
.lmsv .sv-lv.hors{box-shadow:inset 4px 0 0 #d8433f}
.lmsv .sv-lv.l48{background:var(--alerte-bg);box-shadow:inset 4px 0 0 var(--orange)}
.lmsv .sv-lv .n{display:grid;min-width:0}
.lmsv .sv-lv .n b{font-size:13.5px;color:var(--ink);font-weight:800}
.lmsv .sv-lv .n span{font-size:12px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lmsv .ded{display:inline-grid;place-items:center;width:15px;height:15px;border-radius:50%;background:var(--card);color:var(--ink-3);font-size:10px;font-weight:800;vertical-align:1px}
.lmsv .sv-pp{font-size:12px;font-weight:800;color:var(--bleu);white-space:nowrap}
.lmsv .sv-tm{display:grid;gap:4px}
.lmsv .sv-tm b{font-size:12.5px;font-weight:800;color:var(--m-rouge);font-variant-numeric:tabular-nums;white-space:nowrap}
.lmsv .sv-lv.pris .sv-tm b{color:var(--bleu-dk)}
.lmsv .sv-lv.l48 .sv-tm b{color:var(--m-orange)}
.lmsv .sv-tm.urg b{color:#fff;background:#d8433f;border-radius:6px;padding:0 6px;justify-self:start}
.lmsv .sv-tm.hors b{color:#d8433f}
.lmsv .jg{display:block;width:100%;height:5px;border-radius:3px;background:var(--line);overflow:hidden}
.lmsv .jg i{display:block;height:100%;background:var(--m-rouge);border-radius:3px}
.lmsv .sv-lv.pris .jg i{background:var(--bleu)}
.lmsv .sv-lv.l48 .jg i{background:var(--orange)}
.lmsv .sv-feed{display:grid;gap:8px;max-height:720px;overflow:auto;padding-right:2px}
.lmsv .sv-t td{font-size:13px;padding:7px 6px}
.lmsv .sv-al{display:grid;grid-template-columns:8px minmax(0,1fr);gap:10px;padding:9px 10px;border:1px solid var(--line);border-radius:10px;font-size:13px}
.lmsv .sv-al i{width:8px;height:8px;border-radius:50%;margin-top:6px;background:var(--bleu)}
.lmsv .sv-al.r{background:var(--chaud-bg);border-color:#f2c4c4}.lmsv .sv-al.r i{background:#d8433f}
.lmsv .sv-al.o i{background:var(--orange)}
.lmsv .sv-al > div{display:grid;gap:2px;min-width:0}
.lmsv .sv-al b{color:var(--ink);font-weight:800}
.lmsv .sv-al span{color:var(--ink-2)}
.lmsv .sv-al small{color:var(--ink-3);font-size:11px;font-weight:600}
.lmsv .sv-aa{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
.lmsv .sv-t{min-width:0}
.lmsv .sv-t td,.lmsv .sv-t th{text-align:left;white-space:nowrap}
.lmsv .sv-t td.n{text-align:right;font-variant-numeric:tabular-nums}
.lmsv .sv-t td.bad{color:var(--m-rouge);font-weight:800}
.lmsv .sv-t td.warn{color:var(--m-orange);font-weight:800}
.lmsv .sv-t td.good{color:var(--m-vert);font-weight:800}
.lmsv .sv-t td small{font-size:11px;color:var(--ink-3);font-weight:600}
.lmsv .sv-eq{min-width:860px}
.lmsv .sv-op{display:flex;align-items:center;gap:9px}
.lmsv .sv-op b{display:block;color:var(--ink);font-weight:800}
.lmsv .sv-op small{display:block;font-size:11px;color:var(--ink-3)}
.lmsv .sv-av,.lmsv-ov .sv-av{width:28px;height:28px;flex:0 0 28px;border-radius:50%;background:#eaf1fa;color:var(--bleu-dk);display:inline-grid;place-items:center;font-size:11px;font-weight:800}
.lmsv .sv-et{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;border-radius:999px;padding:2px 9px;background:var(--calme-bg);color:var(--ink-3)}
.lmsv .sv-et::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
.lmsv .sv-et.e-travail{background:var(--ok-bg);color:var(--m-vert)}
.lmsv .sv-et.e-fiche{background:#eaf1fa;color:var(--bleu)}
.lmsv .sv-et.e-inactif{background:var(--alerte-bg);color:var(--m-orange)}
.lmsv .sv-et.e-bacs{background:var(--chaud-bg);color:var(--m-rouge)}
.lmsv .sv-sp{display:block}
.lmsv .sv-flux{width:100%;height:auto;display:block;font-family:var(--ui)}
.lmsv .sv-mo{display:grid;gap:7px;font-size:12.5px}
.lmsv .sv-mo div{display:grid;grid-template-columns:minmax(0,1fr) 80px 26px;gap:8px;align-items:center}
.lmsv .sv-mo .jg i{background:var(--bleu-clair)}
.lmsv .sv-mo b{text-align:right;font-variant-numeric:tabular-nums}
.lmsv .sv-note{font-size:12px;color:var(--mut);font-weight:600;margin-top:12px;max-width:90ch}
.lmsv-ov .sv-scrim{position:fixed;inset:0;background:rgba(42,94,169,.18);z-index:9990}
.lmsv-ov .sv-pop{position:fixed;z-index:9991;left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 48px);overflow:auto;background:#fff;border-radius:16px;box-shadow:0 16px 50px rgba(42,94,169,.22);padding:16px 18px;display:grid;gap:10px}
.lmsv-ov .sv-pd{font-size:12.5px;color:var(--ink-2);font-weight:600}
.lmsv-ov .sv-choix{display:grid;gap:6px}
.lmsv-ov .sv-ch{display:flex;align-items:center;gap:10px;text-align:left;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:8px 10px;cursor:pointer;font:inherit}
.lmsv-ov .sv-ch:hover{border-color:var(--bleu-clair);background:var(--hov)}
.lmsv-ov .sv-ch b{display:block;color:var(--ink);font-size:13.5px}
.lmsv-ov .sv-ch small{display:block;color:var(--ink-3);font-size:11.5px;font-weight:600}
.lmsv-ov .sv-props{display:flex;flex-wrap:wrap;gap:6px}
.lmsv-ov .sv-props .fchip{text-align:left}
.lmsv-ov .sv-lab{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--lbl)}
.lmsv-ov textarea{width:100%;box-sizing:border-box;resize:vertical}
.lmsv-ov .sv-pf{display:flex;justify-content:flex-end;gap:8px}
.lmsv-ov .x{font-size:18px;line-height:1}
@media (max-width:1100px){.lmsv .sv-kpis{grid-template-columns:repeat(3,minmax(0,1fr))}.lmsv .sv-g2,.lmsv .sv-g3{grid-template-columns:minmax(0,1fr)}}
@media (max-width:620px){.lmsv .sv-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.lmsv .sv-lv{grid-template-columns:minmax(0,1fr) auto}.lmsv .sv-lv .sv-tm{grid-column:1/-1;grid-row:2}}
@media (prefers-reduced-motion:no-preference){.lmsv .sv-tm.urg b{animation:lmsvPouls 1.6s ease-in-out infinite}}
@keyframes lmsvPouls{50%{opacity:.6}}
`;
    (doc.head || doc.documentElement).appendChild(st);
  }

  // ==========================================================================
  //  LE POSTE DES SITES : VENDEUR, CHEF DES VENTES, DIRECTION
  //
  //  Même grammaire que le plateau : la situation en une phrase, les signaux à
  //  gauche (chacun porte son action), les onglets à droite.
  //    · vendeur   : À faire · Piscine du site · Mes campagnes
  //    · chef      : Le mur · À relayer · Campagnes
  //    · direction : Le mur des sites · Le relais · Campagnes ; « Ouvrir » un
  //                  site montre le mur de son chef des ventes.
  //  Données : poste_site_leads (leads ouverts du périmètre), poste_site_stats
  //  (sites, vendeurs, mesures 30 j), poste_relais, et les fonctions de
  //  campagne existantes. Gestes : poste_* (teamcolin_poste_site.sql),
  //  lead_rdv_creer, lead_transferer_site.
  // ==========================================================================
  async function posteSite(el, ctx, user, opt) {
    var doc = el.ownerDocument || document;
    var sb = ctx.supabase;
    var FW = frontWindow();
    var POSTE = opt.poste;                       // 'vendeur' | 'chef' | 'direction'
    var REFRESH_MS = 60000;
    var MOTIFS_CLORE = [['pas_interesse', 'Pas intéressé'], ['injoignable', 'Injoignable'], ['concurrent', 'Parti à la concurrence'],
                        ['doublon', 'Doublon'], ['spam', 'Fausse demande'], ['autre', 'Autre']];
    var COLS = [['ok', 'Dans les temps'], ['warn', 'À risque'], ['crit', 'Hors délai'], ['stock', 'Ouverts + 24 h']];

    var S = {
      tab: (POSTE === 'vendeur' || POSTE === 'chef') ? 'accueil' : 'pool',
      sugg: {}, suggKey: null, regle: {}, perimOuvert: false, invitables: {},
      leads: [], stats: null, bacs: null, charge: false, erreur: null,
      site: null,              // site affiché (chef, direction après « Ouvrir »)
      vueSite: null,           // direction : site ouvert
      depuis: 'site', cell: null, autresVendeurs: false, autresSites: false,
      campagnes: null, campVend: null, campOuverte: null, mesSollis: null, campLibres: null, campInfos: {}, campTot: [], cf: { q: '', mod: '', flt: '' },
      relais: null,
      ack: new Set(), vus: new Set(), frais: new Set(), premier: true,
      dr: null, modal: null,
      tous: [], univ: 'tous', cli: 'tous', pros: {}, comme: null, poste0: null,
      // v97 : accueil des leads (vue v_lead_accueil_carte). accueil : id_lead
      // → ligne de la vue ; accKO : heure du dernier échec (la vue n'existe
      // pas encore, ou refuse) ; rappels : filtre « Rappels programmés ».
      accueil: {}, accKO: null, rappels: false,
      prev: {},                // v145 : e-mails « Prévenir » envoyés par le chef, par vendeur
      per: (function () { var a = new Date(), d = new Date(Date.now() - 29 * 86400000); var f = function (x) { return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }; return { du: f(d), au: f(a) }; })()
    };
    try { (JSON.parse(FW.localStorage.getItem('lmtc-ack-site') || '[]') || []).forEach(function (x) { S.ack.add(x); }); } catch (e) {}
    var MOI = null;

    // ── Lecture de la donnée ──────────────────────────────────────────────
    // v124 : sans nom, on montre l'e-mail ou le téléphone plutôt que « Sans nom ».
    function nomLead(l) {
      var n = propre(l.nom); if (n) return n;
      var e = String(l.email || '').trim(); if (e) return e;
      var t = String(l.telephone || '').trim(); return t || 'Client sans coordonnées';
    }
    // v124 : clés de contact normalisées (e-mail, 9 derniers chiffres du téléphone).
    function clesContact(l) {
      var k = [], e = String(l.email || '').trim().toLowerCase(), t = String(l.telephone || '').replace(/\D/g, '');
      if (e) k.push('e:' + e);
      if (t.length >= 9) k.push('t:' + t.slice(-9));
      return k;
    }
    function memeContact(l) {
      var k = clesContact(l); if (!k.length) return 0;
      return S.leads.filter(function (x) {
        return x !== l && x.zone !== 'plateau' && Number(x.id_site) === Number(l.id_site) && Number(x.id_lead) !== Number(l.id_lead)
          && clesContact(x).some(function (c) { return k.indexOf(c) !== -1; });
      }).length;
    }
    // Une mesure (médiane, moyenne) : « moins d'une minute » plutôt que « à l'instant ».
    function dureeMes(m) { return m == null ? '—' : Number(m) < 1 ? '< 1 min' : duree(Number(m)); }
    function prenom(n) { return String(propre(n) || '').split(' ')[0]; }
    function arrive(l) { return S.depuis === 'bacs' ? l.recu_le : l.arrive_le; }
    function slaDe(l) { return S.depuis === 'bacs' ? (l.sla_min || 60) : (l.sla_site || l.sla_min || 60); }
    // v97 : un lead dont le client a choisi un créneau n'est plus jugé sur le
    // délai de rappel du site, mais sur son créneau : dans les temps jusqu'à
    // la fin du créneau, hors délai ensuite.
    function estCongele(l) { return l && l.attribution_regle === 'congelateur'; }
    function niveau(l) {
      if (estCongele(l)) return 'ok';   // v98 : repris du congélateur, aucun délai
      var cr = creneauAcc(l);
      if (cr) return cr.fin >= Date.now() ? 'ok' : 'crit';
      return mins(arrive(l)) >= 1440 ? 'stock' : niv(minsO(arrive(l)), slaDe(l));
    }
    function verrouAutre(l) { return l.verrou_par && Number(l.verrou_par) !== Number(MOI) && l.verrou_jusqu && ts(l.verrou_jusqu) > Date.now(); }
    function estMien(l) { return l.zone === 'vendeur' && Number(l.id_user_attribue) === Number(MOI); }
    function sitesStats() { return (S.stats && S.stats.sites) || []; }
    function siteInfo(id) { return sitesStats().find(function (s) { return Number(s.id_site) === Number(id); }) || null; }
    function manager(id) { var s = siteInfo(id); return !!(s && s.manager); }
    function vendeursDu(id) { return ((S.stats && S.stats.vendeurs) || []).filter(function (v) { return Number(v.id_site) === Number(id); }); }
    function leadsDu(id) { return S.leads.filter(function (l) { return Number(l.id_site) === Number(id); }); }
    // v83 : le vendeur rattaché à plusieurs sites ne voit que le Pool du site
    // choisi dans le sélecteur de site (en haut à droite).
    function poolVendeurSite() { return POSTE === 'vendeur' && S.site != null && sitesVendeur().length > 1 ? Number(S.site) : null; }
    function piscine(id) { if (id == null) id = poolVendeurSite(); return S.leads.filter(function (l) { return l.zone === 'piscine' && (id == null || Number(l.id_site) === Number(id)) && (!S.comme || S.comme.sites.indexOf(Number(l.id_site)) !== -1); }); }
    // ── v67 : univers VN / VO, vue d'un vendeur, période ──────────────────
    function sitesVendeur() { return S.comme ? sitesStats().filter(function (x) { return S.comme.sites.indexOf(Number(x.id_site)) !== -1; }) : sitesStats(); }
    function univDe(v) { var t = String(v || '').toUpperCase(); return t === 'VN' ? 'VN' : t === 'VO' ? 'VO' : 'tous'; }
    function univActif() { return S.comme ? univDe(S.comme.vnvo) : S.univ; }
    function filtrerUniv(ls) {
      var u = univActif();
      var r = (ls || []).filter(function (l) { return u === 'tous' || !l.univers || l.univers === u || (S.comme && l.zone !== 'piscine'); });
      if (S.cli !== 'tous') r = r.filter(function (l) { return (estPro(l) ? 'pro' : 'part') === S.cli; });   // v120
      // v97 : filtre « Rappels programmés » (aujourd'hui et demain), appliqué
      // comme le filtre VN / VO : toute la page (compteurs compris) le suit.
      return S.rappels && accDispo() ? r.filter(rappelProgramme) : r;
    }
    // v70 : VN / VO comme dans la gestion des ventes : un liseret à gauche,
    // vert pour le VN, orange pour le VO (plus de pastille).
    // v120 : particulier / pro — seule l'étiquette « Pro » s'affiche.
    function estPro(l) { return !!l && (l.clientele === 'pro' || (S.pros || {})[String(l.id_lead)] === 'pro' || (!!l.sf && (S.prosSf || {})[String(l.sf)] === 'pro')); }
    function univTag(l) { return estPro(l) ? '<span class="tag pro" title="Client professionnel (société, SIRET ou demande Entreprise dans BACS)">Pro</span>' : ''; }
    function univCls(l) { return l && l.univers === 'VN' ? ' vt-vn' : l && l.univers === 'VO' ? ' vt-vo' : ''; }
    function segCli() {
      if (S.comme) return '';
      return '<div class="seg-u" role="group" aria-label="Clientèle">' + [['tous', 'Particuliers + Pros'], ['part', 'Particuliers'], ['pro', 'Pros']].map(function (o) {
        return '<button type="button" class="' + (S.cli === o[0] ? 'on' : '') + '" data-a="cli" data-id="' + o[0] + '" aria-pressed="' + (S.cli === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
    }
    function segUniv() {
      if (S.comme) return '';
      if (POSTE === 'vendeur' && univDe(S.stats && S.stats.mon_univers) !== 'tous') return '';
      return '<div class="seg-u" role="group" aria-label="Univers">' + [['tous', 'VN + VO'], ['VN', 'VN'], ['VO', 'VO']].map(function (o) {
        return '<button type="button" class="' + (S.univ === o[0] ? 'on' : '') + '" data-a="univ" data-id="' + o[0] + '" aria-pressed="' + (S.univ === o[0]) + '">' + (o[0] !== 'tous' ? '<i class="pt vt-' + o[0].toLowerCase() + '"></i>' : '') + o[1] + '</button>'; }).join('') + '</div>';
    }
    // Même sélecteur que la gestion des ventes : bouton « VENDEUR / nom ▾ »,
    // recherche, groupes VN / VO / VN-VO, le chef en tête (= sa propre vue).
    function vnvoLbl(t) { var n = String(t || '').toUpperCase().replace(/[^A-Z]/g, ''); return n === 'VN' ? 'VN' : n === 'VO' ? 'VO' : n === 'VNVO' ? 'VN/VO' : 'Autres'; }
    function vnvoRang(t) { var n = String(t || '').toUpperCase().replace(/[^A-Z]/g, ''); return n === 'VN' ? 0 : n === 'VO' ? 1 : n === 'VNVO' ? 2 : 3; }
    function vendeursComme() {
      var sid = S.comme ? S.comme.site : sitePoste();
      var vus = {};
      return vendeursDu(sid).filter(function (v) { if (vus[v.id_user] || Number(v.id_user) === Number(S.stats && S.stats.moi)) return false; vus[v.id_user] = 1; return true; })
        .sort(function (a, b) { return (vnvoRang(a.vn_vo) - vnvoRang(b.vn_vo)) || String(propre(a.nom)).localeCompare(String(propre(b.nom)), 'fr', { sensitivity: 'base' }); });
    }
    function listeComme() {
      var q = String(S.commeQ || '').toLowerCase().trim();
      var moiNom = propre((S.stats && S.stats.nom) || '') || 'Moi';
      var h = '', last = null;
      var p0 = S.comme ? S.poste0 : POSTE;
      if (!q || moiNom.toLowerCase().indexOf(q) !== -1) h += '<div class="k-vgroup">' + (p0 === 'chef' ? 'Chef des ventes' : 'Direction') + '</div><button type="button" class="k-vitem' + (!S.comme ? ' on' : '') + '" data-a="comme-off">' + esc(moiNom) + '</button>';
      var ls = vendeursComme().filter(function (v) { return !q || String(propre(v.nom)).toLowerCase().indexOf(q) !== -1; });
      ls.forEach(function (v) {
        var t = vnvoLbl(v.vn_vo);
        if (t !== last) { h += '<div class="k-vgroup">' + esc(t) + '</div>'; last = t; }
        h += '<button type="button" class="k-vitem' + (S.comme && Number(S.comme.id) === Number(v.id_user) ? ' on' : '') + '" data-a="comme" data-id="' + v.id_user + '">' + esc(propre(v.nom)) + '</button>';
      });
      return h || '<div class="k-vempty">Aucun vendeur sur ce site.</div>';
    }
    function selComme() {
      var p0 = S.comme ? S.poste0 : POSTE;
      if (p0 === 'vendeur') return '';
      var sid = S.comme ? S.comme.site : sitePoste();
      if (sid == null || !vendeursComme().length) return '';
      var nom = S.comme ? propre(S.comme.nom) : (propre((S.stats && S.stats.nom) || '') || 'Moi');
      return '<div class="k-vend-sel"><button type="button" class="k-vend k-vend-btn" data-a="comme-menu" aria-expanded="' + !!S.commeMenu + '"><span class="k-vend-l">Vendeur</span><span class="k-vend-n">' + esc(nom) + ' <span class="k-caret">\u25be</span></span></button>'
        + (S.commeMenu ? '<div class="k-vpanel"><input type="text" class="k-vsearch" data-x="comme-q" placeholder="Rechercher un vendeur…" value="' + esc(S.commeQ || '') + '"><div class="k-vlist">' + listeComme() + '</div></div>' : '') + '</div>';
    }
    function fmtPer() { return fmtPeriode(S.per); }
    function outils() {
      return '<div class="outils">' + selComme() + segUniv() + segCli() + boutonRappels()
        + '<button type="button" class="k-range" data-a="dates" title="Leads reçus sur la période">\ud83d\udcc5 <span class="k-range-t">' + esc(fmtPer()) + '</span> <span class="k-caret">\u25be</span></button></div>';
    }
    function bandeauComme() {
      if (!S.comme) return '';
      var u = S.comme.vnvo === 'VNVO' ? 'VN et VO' : S.comme.vnvo ? S.comme.vnvo : 'VN et VO';
      return '<div class="comme-b" role="status"><span>Vous voyez l\'écran de <b>' + esc(propre(S.comme.nom)) + '</b> (vendeur ' + esc(u) + ') : son Pool, ses leads à rappeler, ses relances et ses campagnes. Aperçu en lecture seule.</span>'
        + '<button type="button" class="btn sm" data-a="comme-off">Revenir à ma vue</button></div>';
    }
    function entrerComme(id) {
      var sid = sitePoste();
      var v = ((S.stats && S.stats.vendeurs) || []).find(function (x) { return Number(x.id_user) === Number(id); });
      if (!v) return;
      var sites = ((S.stats && S.stats.vendeurs) || []).filter(function (x) { return Number(x.id_user) === Number(id); }).map(function (x) { return Number(x.id_site); });
      if (!S.comme) S.poste0 = POSTE;
      S.comme = { id: Number(id), nom: v.nom, vnvo: v.vn_vo || '', sites: sites, site: sid };
      POSTE = 'vendeur'; MOI = Number(id); S.tab = 'pool'; S.cell = null;
      if (S.dr || !$drawer.hidden) fermerTout();
      S.campagnes = null; S.campLibres = null; S.mesSollis = null; S.campMes = null; S.campInfos = {};   // v131
      S.leads = filtrerUniv(S.tous); render();
      chargerCampagnes().then(render);
      try { FW.scrollTo(0, 0); } catch (e) {}
    }
    function sortirComme() {
      if (!S.comme) return;
      POSTE = S.poste0 || POSTE; S.comme = null; S.poste0 = null; MOI = S.stats ? S.stats.moi : MOI;
      S.campagnes = null; S.campLibres = null; S.mesSollis = null; S.campMes = null; S.campInfos = {};   // v131
      S.tab = 'pool'; S.cell = null; S.leads = filtrerUniv(S.tous); render(); chargerAide();
    }
    var ACTIONS_APERCU = ['cp-camp', 'cp-raz', 'rappels', 'hist-open', 'tab', 'comme-off', 'comme', 'comme-menu', 'univ', 'cli', 'dates', 'dem-plus', 'open', 'close', 'retour-liste', 'ack', 'reessayer', 'cell', 'fermer'];
    function fermerDates() { fermerCalendrier(doc); }
    function appliquerDates(du, au) {
      fermerDates();
      if (!du || !au || (du === S.per.du && au === S.per.au)) return;
      S.per = { du: du, au: au }; S.suggKey = null;
      rafraichir();
    }
    function ouvrirDates(anchor) { ouvrirCalendrier(doc, FW, anchor, S.per.du, appliquerDates); }
    function libres(id) { return piscine(id).filter(function (l) { return !verrouAutre(l); }); }
    function mesLeads() {
      return S.leads.filter(estMien).sort(function (a, b) { return cleUrgence(a) - cleUrgence(b); });
    }
    // v88 : minutes avant d'agir. Un lead « pas joint » attend son rappel ;
    // les autres, la fin de leur délai.
    function cleUrgence(l) {
      if (estAsap(l)) return -1e9;                                   // v97 : le client attend l'appel
      var cr = creneauAcc(l); if (cr) return (cr.deb - Date.now()) / 60000; // v97 : créneau choisi
      return l.rappel_le ? (ts(l.rappel_le) - Date.now()) / 60000 : slaDe(l) - minsO(arrive(l));
    }
    function rappelDu(l) { return !!l.rappel_le && ts(l.rappel_le) <= Date.now(); }
    function quandRappel(v) {
      var d = new Date(v), n = new Date(), dem = new Date(); dem.setDate(n.getDate() + 1);
      if (d.toDateString() === n.toDateString()) return 'aujourd\'hui ' + hh(v);
      if (d.toDateString() === dem.toDateString()) return 'demain ' + hh(v);
      return d.toLocaleDateString('fr-FR', { weekday: 'short' }) + ' ' + jour(v) + ' ' + hh(v);
    }
    function texteRappel(l) {
      if (!l.rappel_le) return '';
      return rappelDu(l) ? 'à rappeler depuis ' + duree(Math.max(1, mins(l.rappel_le))) : 'rappel prévu ' + quandRappel(l.rappel_le);
    }
    // v142 : moment de la relance (rappel programmé, sinon début du créneau
    // choisi par le client) écrit en toutes lettres : « lun. 30/11 à 14:00 ».
    function momentRelance(l) {
      if (l.rappel_le) return ts(l.rappel_le);
      var cr = creneauAcc(l); return cr ? cr.deb : null;
    }
    function jourRelance(ms) {
      var d = new Date(ms);
      return d.toLocaleDateString('fr-FR', { weekday: 'short' }) + ' ' + jour(d.toISOString());
    }
    function texteRelance(l) {
      var m = momentRelance(l); if (m == null) return '';
      return 'relance le ' + jourRelance(m) + ' à ' + hhMs(m);
    }
    // v142 : onglet Relances — date et heure de la relance en grand.
    function tmRelance(l) {
      var m = momentRelance(l); if (m == null) return tmRappel(l);
      var cr = creneauAcc(l), n = Date.now(), manque = cr && n > cr.fin && !l.rappel_le;
      var du = m <= n, cl = manque || du ? 'crit' : (m - n) <= 30 * 60000 ? 'warn' : 'rap';
      var j = memeJour(m, 0) ? 'aujourd\'hui' : memeJour(m, 1) ? 'demain' : jourRelance(m);
      var sous = manque ? 'créneau manqué' : cr && !l.rappel_le ? 'créneau ' + plageCreneau(cr) : du ? 'relance à faire' : 'relance prévue';
      return '<span class="tm rl ' + cl + '" title="' + esc(texteRelance(l) + (cr ? ' · créneau choisi par le client : ' + plageCreneau(cr) : '')) + '"><i>' + esc(j) + '</i><b>' + esc(hhMs(m)) + '</b><small>' + esc(sous) + '</small></span>';
    }
    function tmRappel(l) {
      if (creneauAcc(l)) return tmCreneau(l);   // v97
      var du = rappelDu(l), d = new Date(l.rappel_le), auj = d.toDateString() === new Date().toDateString();
      return '<span class="tm ' + (du ? 'crit' : 'rap') + '"><b>' + esc(auj ? hh(l.rappel_le) : jour(l.rappel_le) + ' ' + hh(l.rappel_le)) + '</b><small>' + (du ? 'rappel à faire' : 'rappel prévu') + '</small></span>';
    }
    function prisSansAppel(l) { return l.zone === 'vendeur' && l.attribution_regle === 'prise_directe' && !l.tentatives && l.attribue_le && mins(l.attribue_le) > 20; }
    function marqueNorm(s) { return String(s || '').toUpperCase().replace(/[^A-Z]/g, ''); }
    // Seules les deux marques du groupe comptent : BACS met parfois un code (« 01 ») dans ce champ.
    function horsMarque(l) {
      var m = marqueNorm(l.marque_lead), r = marqueNorm(l.reseau);
      return (m === 'TOYOTA' || m === 'LEXUS') && (r === 'TOYOTA' || r === 'LEXUS') && m !== r;
    }
    function aussiPlateau(l) { return l.zone === 'vendeur' && !l.transfere_le && (l.statut_bacs === 'A affecter' || l.statut_bacs === 'Nouveau'); }
    function charge(idUser, idSite) { return S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_user_attribue) === Number(idUser) && (idSite == null || Number(l.id_site) === Number(idSite)); }).length; }
    function sitePoste() { return POSTE === 'direction' ? S.vueSite : S.site; }
    function monStat() { return ((S.stats && S.stats.vendeurs) || []).filter(function (v) { return Number(v.id_user) === Number(MOI); }); }
    function stockDu(id) { return S.leads.filter(function (l) { return l.zone !== 'plateau' && Number(l.id_site) === Number(id) && mins(l.arrive_le) >= 1440; }).length; }
    // v124 : « Toyota » seul ne dit rien. Quand le véhicule se réduit à la
    // marque, la demande lisible est la qualification (projet · modèle · échéance).
    function vehiculeVague(l) { var v = String(l.vehicule || '').trim().toLowerCase(); return !v || /^(toyota|lexus)$/.test(v) || v === String(l.marque_lead || '').trim().toLowerCase(); }
    function qualifCourte(l) { return l.qualification ? String(l.qualification).replace(/[\s·]+$/, '').trim() : ''; }
    function demandeDe(l) {
      var q = qualifCourte(l);
      if (q && vehiculeVague(l)) return q.length > 90 ? q.slice(0, 89) + '…' : q;
      return l.vehicule || (l.message ? String(l.message).replace(/^\[[^\]]*\]\s*/, '').slice(0, 90) : '') || l.source_libelle || 'Demande';
    }
    // v122 : détail de la demande affiché dans les listes (qualification de la
    // Vroom Team, sinon message du client s'il n'est pas déjà la ligne demande).
    function detailDe(l) {
      var q = l.qualification ? String(l.qualification).trim() : '';
      if (q && vehiculeVague(l)) return '';   // v124 : la qualification EST la demande (affichée en entier sur la carte, au survol ailleurs)
      var m = l.message && l.vehicule ? String(l.message).replace(/^\[[^\]]*\]\s*/, '').trim() : '';
      var t = q || m;
      if (!t) return '';
      var max = q ? 280 : 200;
      var court = t.length > max ? t.slice(0, max - 1) + '…' : t;
      return '<p class="lr-dt" title="' + esc(t) + '">' + esc(court) + '</p>';
    }
    var BACS_LIB = { Abandonned: 'Abandonné', Interesse: 'Intéressé', 'A affecter': 'À affecter' };   // v110
    function autresDemandes(l) { return Math.max(Number((S.autres || {})[String(l.id_lead)] || 0), memeContact(l)); }
    function tagsLead(l) {
      var h = univTag(l) + '<span class="tag">' + esc(l.source_libelle || l.source || 'Lead') + '</span>';
      if (l.statut_bacs && l.statut_bacs !== 'Abandonned') h += '<span class="tag" title="Statut du lead dans BACS">BACS : ' + esc(BACS_LIB[l.statut_bacs] || l.statut_bacs) + '</span>';
      var nAutres = autresDemandes(l);
      if (nAutres) h += '<span class="tag warn" title="Même client, même site : d\'autres demandes sont ouvertes">+ ' + nAutres + (nAutres > 1 ? ' autres demandes' : ' autre demande') + '</span>';
      if (l.par_plateau) h += '<span class="tag vr">Qualifié par la Vroom Team</span>';
      if (l.campagne) h += '<span class="tag camp" title="' + esc(l.campagne) + '">' + esc(l.campagne.length > 40 ? l.campagne.slice(0, 38) + '…' : l.campagne) + '</span>';
      if (l.tentatives > 0) h += '<span class="tag warn">' + plural(l.tentatives, 'tentative') + '</span>';
      if (horsMarque(l)) h += '<span class="tag warn">Demande ' + esc(propre(l.marque_lead)) + '</span>';
      if (aussiPlateau(l)) h += '<span class="tag">Aussi dans le Pool BACS</span>';
      if (l.statut_bacs === 'Abandonned') h += '<span class="tag crit">Abandonné dans BACS</span>';
      return h;
    }

    // ── v97 : accueil des leads (message automatique, créneau choisi) ─────
    // Une ligne de v_lead_accueil_carte par lead (S.accueil). Tant que la vue
    // ne répond pas, accDispo() est faux et chaque fonction ci-dessous rend
    // la main au comportement v96 (chaîne vide, null, tri d'origine).
    var ACC_COLS = 'id_lead,etat,canal,pastille_libelle,pastille_ton,creneau_debut,creneau_fin,envoye_le,remis_le,lu_le,lien_ouvert_le,repondu_le,choix_type,texte_reponse';
    var ACC_TONS = { gris: 1, orange: 1, bleu: 1, rouge: 1, vert: 1 };
    var ACC_CANAL = { rcs: 'RCS', sms: 'SMS', mail: 'e-mail' };
    var ACC_CHOIX = { creneau: 'a choisi un créneau', asap: 'attend un appel maintenant', refus: 'ne souhaite pas être rappelé',
                      texte_libre: 'a répondu par écrit', stop: 'a demandé à ne plus recevoir de message (STOP)' };
    var ACC_PROCHE_MIN = 30;           // « créneau à moins de 30 min »
    var ACC_PAUSE_MS = 10 * 60000;     // vue absente : on réessaie dans 10 min
    function accDispo() { for (var k in S.accueil) { if (Object.prototype.hasOwnProperty.call(S.accueil, k)) return true; } return false; }
    function accDe(l) { return (l && S.accueil[String(l.id_lead)]) || null; }
    // Le créneau choisi par le client : { deb, fin } en ms, sinon null. Sans
    // fin connue, le créneau dure 30 minutes.
    function creneauAcc(l) {
      var a = accDe(l);
      if (!a || a.choix_type !== 'creneau' || !a.creneau_debut) return null;
      var d = ts(a.creneau_debut);
      if (d == null || isNaN(d)) return null;
      var f = a.creneau_fin ? ts(a.creneau_fin) : null;
      return { deb: d, fin: f != null && !isNaN(f) && f > d ? f : d + 30 * 60000 };
    }
    function estAsap(l) { var a = accDe(l); return !!(a && a.choix_type === 'asap'); }
    function memeJour(ms, decalage) { var n = new Date(); n.setDate(n.getDate() + (decalage || 0)); return new Date(ms).toDateString() === n.toDateString(); }
    // Filtre « Rappels programmés » : un créneau choisi par le client, ou un
    // rappel daté par le vendeur (LEADS_EXTERNES.rappel_le), aujourd'hui ou demain.
    function rappelProgramme(l) {
      var cr = creneauAcc(l), t = cr ? cr.deb : (l.rappel_le ? ts(l.rappel_le) : null);
      return t != null && !isNaN(t) && (memeJour(t, 0) || memeJour(t, 1));
    }
    function hhMs(ms) { var d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
    function plageCreneau(cr) {
      var j = memeJour(cr.deb, 0) ? '' : memeJour(cr.deb, 1) ? 'demain ' : jour(new Date(cr.deb).toISOString()) + ' ';
      return j + hhMs(cr.deb) + '–' + hhMs(cr.fin);
    }
    // Ton du créneau : bleu s'il est loin, orange à moins de 30 min ou en
    // cours, rouge une fois passé.
    function tonCreneau(cr) {
      var n = Date.now();
      if (n > cr.fin) return 'rouge';
      return (cr.deb - n) <= ACC_PROCHE_MIN * 60000 ? 'orange' : 'bleu';
    }
    function sousCreneau(cr) {
      var n = Date.now();
      if (n > cr.fin) return 'créneau manqué';
      if (n >= cr.deb) return 'créneau en cours';
      return 'choisi par le client';
    }
    // Remplace le compte à rebours du délai : même gabarit (.tm), trois tons.
    function tmCreneau(l) {
      var cr = creneauAcc(l); if (!cr) return '';
      // v113 : jour au-dessus, plage sécable après le tiret (colonne de 76 px).
      var j = memeJour(cr.deb, 0) ? '' : memeJour(cr.deb, 1) ? 'demain' : jour(new Date(cr.deb).toISOString());
      return '<span class="tm acr acr-' + tonCreneau(cr) + '" title="Le client a choisi d\'être rappelé ' + esc(plageCreneau(cr)) + '"><b>' + (j ? '<i>' + esc(j) + '</i>' : '') + esc(hhMs(cr.deb)) + '–<wbr>' + esc(hhMs(cr.fin)) + '</b><small>' + esc(sousCreneau(cr)) + '</small></span>';
    }
    // Pastille des pages d'accueil (.ac-p, 72 px) : l'heure du créneau seule.
    function acCreneau(l) {
      var cr = creneauAcc(l); if (!cr) return '';
      return '<span class="ac-p acr-' + tonCreneau(cr) + '" title="Rappel choisi par le client : ' + esc(plageCreneau(cr)) + '">' + esc(hhMs(cr.deb)) + '</span>';
    }
    function quandAcc(v) {
      if (!v) return '';
      var d = new Date(v);
      return (memeJour(d.getTime(), 0) ? 'aujourd\'hui' : memeJour(d.getTime(), -1) ? 'hier' : jour(v)) + ' à ' + hh(v);
    }
    // L'infobulle : l'historique horodaté du message automatique.
    function infobulleAcc(a) {
      var c = ACC_CANAL[a.canal] || null, t = [];
      t.push('Message automatique' + (c ? ' (' + c + ')' : ''));
      if (a.envoye_le) t.push('Envoyé ' + quandAcc(a.envoye_le));
      if (a.remis_le) t.push('Remis ' + quandAcc(a.remis_le));
      if (a.lu_le) t.push('Lu ' + quandAcc(a.lu_le));
      if (a.lien_ouvert_le) t.push('Lien ouvert ' + quandAcc(a.lien_ouvert_le));
      if (a.repondu_le) {
        var r = 'Réponse ' + quandAcc(a.repondu_le);
        if (a.choix_type && ACC_CHOIX[a.choix_type]) r += ' : le client ' + ACC_CHOIX[a.choix_type];
        if (a.choix_type === 'creneau' && a.creneau_debut) { var cr = creneauAcc({ id_lead: a.id_lead }); if (cr) r += ' (' + plageCreneau(cr) + ')'; }
        t.push(r);
        if (a.texte_reponse) t.push('« ' + String(a.texte_reponse).replace(/\s+/g, ' ').trim().slice(0, 240) + ' »');
      }
      if (t.length === 1) t.push('Pas encore envoyé');
      return t.join('\n');
    }
    function pastilleAcc(l) {
      var a = accDe(l);
      if (!a || !a.pastille_libelle) return '';
      var ton = ACC_TONS[a.pastille_ton] ? a.pastille_ton : 'gris', tip = infobulleAcc(a);
      return ' <span class="acc-p acc-' + ton + '" title="' + esc(tip) + '" aria-label="' + esc(a.pastille_libelle + '. ' + tip.replace(/\n/g, '. ')) + '">' + esc(a.pastille_libelle) + '</span>';
    }
    // v123 (demande de Julien Faugeras) : sur la fiche du lead, le suivi du
    // message automatique en clair, sous le bandeau Appeler / SMS / WhatsApp
    // (même contenu que l'infobulle de la pastille, une étape par ligne).
    function carteAcc(l) {
      var a = accDe(l);
      if (!a || !a.pastille_libelle) return '';
      var c = ACC_CANAL[a.canal] || null, rows = [];
      if (a.envoye_le) rows.push(['Envoyé', quandAcc(a.envoye_le)]);
      if (a.remis_le) rows.push(['Remis', quandAcc(a.remis_le)]);
      if (a.lu_le) rows.push(['Lu', quandAcc(a.lu_le)]);
      if (a.lien_ouvert_le) rows.push(['Lien ouvert', quandAcc(a.lien_ouvert_le)]);
      var rep = '';
      if (a.repondu_le) {
        rep = 'Le client ' + (ACC_CHOIX[a.choix_type] || 'a répondu');
        if (a.choix_type === 'creneau') { var cr = creneauAcc(l); if (cr) rep += ' : ' + plageCreneau(cr); }
        rows.push(['Réponse', quandAcc(a.repondu_le)]);
      }
      if (!rows.length) rows.push(['Envoi', 'pas encore envoyé']);
      return '<div class="fx-card"><div class="fx-lab">Message automatique' + (c ? ' (' + esc(c) + ')' : '') + ' · ' + esc(a.pastille_libelle) + '</div>'
        + rows.map(function (r) { return '<div class="fx-row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('')
        + (rep ? '<p class="fx-note"><b>' + esc(rep) + '</b></p>' : '')
        + (a.texte_reponse ? '<p class="fx-note">« ' + esc(String(a.texte_reponse).replace(/\s+/g, ' ').trim().slice(0, 240)) + ' »</p>' : '')
        + '</div>';
    }
    // Tri du Pool (v97) : 0 « attend un appel maintenant », 1 créneau à moins
    // de 30 min (ou en cours, ou manqué), 2 sans créneau, 3 créneau plus loin.
    function rangPool(l) {
      if (estAsap(l)) return 0;
      var cr = creneauAcc(l); if (!cr) return 2;
      return (cr.deb - Date.now()) <= ACC_PROCHE_MIN * 60000 ? 1 : 3;
    }
    function parReste(a, b) { return reste(a) - reste(b); }
    function trierPool(ls, defaut) {
      var c = (ls || []).slice();
      if (!accDispo()) return c.sort(defaut || parReste);
      return c.sort(function (a, b) {
        var ra = rangPool(a), rb = rangPool(b);
        if (ra !== rb) return ra - rb;
        if (ra === 0) { var x = accDe(a), y = accDe(b); return (ts(x.repondu_le || x.envoye_le) || 0) - (ts(y.repondu_le || y.envoye_le) || 0); }
        if (ra === 1 || ra === 3) return creneauAcc(a).deb - creneauAcc(b).deb;
        // Sans créneau : par ancienneté, le plus ancien d'abord.
        return (ts(arrive(a)) || 0) - (ts(arrive(b)) || 0);
      });
    }
    function boutonRappels() {
      if (!accDispo() && !S.rappels) return '';
      var n = filtrerUnivBrut(S.tous).filter(rappelProgramme).length;
      return '<button type="button" class="k-range acc-f' + (S.rappels ? ' on' : '') + '" data-a="rappels" aria-pressed="' + !!S.rappels + '" title="Leads avec un rappel aujourd\'hui ou demain (créneau choisi par le client ou rappel daté)">Rappels programmés <span class="num">' + n + '</span></button>';
    }
    // L'univers VN / VO seul, sans le filtre « Rappels programmés » (pour son compteur).
    function filtrerUnivBrut(ls) { var s = S.rappels; S.rappels = false; try { return filtrerUniv(ls); } finally { S.rappels = s; } }
    var __accPause = 0;
    async function chargerAccueil() {
      if (__accPause && Date.now() < __accPause) return false;
      var ids = (S.tous || []).filter(function (l) { return l.zone !== 'plateau' && l.id_lead != null; }).map(function (l) { return Number(l.id_lead); });
      var avant = S.__accSig || '';
      if (!ids.length) { S.accueil = {}; S.__accSig = ''; return avant !== ''; }
      var nouv = {}, ok = true;
      for (var i = 0; i < ids.length && ok; i += 200) {
        try {
          var r = await sb.from('v_lead_accueil_carte').select(ACC_COLS).in('id_lead', ids.slice(i, i + 200));
          if (r.error) {
            ok = false;
            // Vue absente (pas encore livrée) : pause, sans bruit dans la console à chaque minute.
            if (/PGRST205|42P01|does not exist|not find/i.test(String(r.error.code || '') + ' ' + String(r.error.message || ''))) __accPause = Date.now() + ACC_PAUSE_MS;
            else { __accPause = Date.now() + 60000; try { console.warn('[lead-mgmt] v_lead_accueil_carte', r.error.message || r.error); } catch (e) {} }
          } else (r.data || []).forEach(function (x) { if (x && x.id_lead != null) nouv[String(x.id_lead)] = x; });
        } catch (e) { ok = false; __accPause = Date.now() + 60000; }
      }
      if (!ok) { S.accKO = Date.now(); nouv = {}; }
      var sig = JSON.stringify(nouv);
      S.accueil = nouv; S.__accSig = sig;
      if (!accDispo() && S.rappels) S.rappels = false;
      return sig !== avant;
    }

    async function rpc(nom, args) {
      var r = await sb.rpc(nom, args || {});
      if (r.error) { var e = new Error(r.error.message || nom); e.code = r.error.code; throw e; }
      return r.data;
    }
    function messageErreur(e) {
      var m = String((e && e.message) || e || '');
      if (/Failed to fetch|NetworkError/i.test(m)) return 'Connexion perdue. Réessayez dans un instant.';
      return m.replace(/^\[lead\]\s*/, '') || 'Erreur inattendue';
    }

    // ── Cadre ─────────────────────────────────────────────────────────────
    injecterCss(doc);
    el.innerHTML = '';
    var root = doc.createElement('div');
    root.className = 'lmtc';
    el.appendChild(root);
    var ov = doc.createElement('div');
    ov.className = 'lmtc lmtc-ov';
    ov.innerHTML = '<div class="scrim" hidden></div><aside class="drawer" hidden aria-label="Détail du lead"></aside><div class="modal" hidden></div><div class="toast" role="status" aria-live="polite"></div>';
    doc.body.appendChild(ov);
    var $scrim = ov.querySelector('.scrim'), $drawer = ov.querySelector('.drawer'), $modal = ov.querySelector('.modal'), $toast = ov.querySelector('.toast');
    function toast(msg, err) {
      $toast.textContent = msg; $toast.classList.toggle('err', !!err); $toast.classList.add('on');
      clearTimeout(toast._t); toast._t = setTimeout(function () { $toast.classList.remove('on'); }, err ? 5200 : 3200);
    }
    var LIB_POSTE = { vendeur: 'Vendeur', chef: 'Chef des ventes', direction: 'Direction' };
    root.innerHTML = '<section class="situ"><p class="situ-l">' + LIB_POSTE[POSTE] + '</p><p class="situ-t">Chargement des leads…</p></section>';

    // ── Chargement ────────────────────────────────────────────────────────
    async function charger() {
      var res = await Promise.all([
        rpc('poste_site_leads', { p_sites: null, p_du: S.per.du, p_au: S.per.au }),
        rpc('poste_site_stats', { p_sites: null }),
        rpc('bacs_canal_etat').catch(function () { return S.bacs; })
      ]);
      S.tous = res[0] || []; S.stats = res[1] || {}; S.bacs = res[2] || null;
      try { S.refus = await rpc('lead_refus_bacs_site'); } catch (e) { }   // v109 : refus BACS
      try { S.autres = await rpc('lead_autres_demandes') || {}; } catch (e) { S.autres = S.autres || {}; }   // v110 : même cycle
      try { S.pros = await rpc('lead_clienteles') || {}; } catch (e) { S.pros = S.pros || {}; }   // v120 : particulier / pro
      // v98 : le congélateur (leads abandonnés par la Vroom Team). Un échec ne bloque jamais la page.
      try { await chargerCong(); } catch (e) { S.cong = S.cong || null; }
      MOI = S.comme ? S.comme.id : S.stats.moi;
      // v97 : état de l'accueil des leads. Un échec ne bloque jamais la page.
      try { await chargerAccueil(); } catch (e) { S.accueil = {}; }
      try { await chargerPrevenus(); } catch (e) { S.prev = S.prev || {}; }   // v145
      S.leads = filtrerUniv(S.tous);
      if (POSTE === 'chef' && (S.site == null || !siteInfo(S.site))) {
        var gere = sitesStats().filter(function (s) { return s.manager; });
        var avecLeads = gere.slice().sort(function (a, b) { return leadsDu(b.id_site).length - leadsDu(a.id_site).length; });
        S.site = (avecLeads[0] || sitesStats()[0] || {}).id_site || null;
      }
      if (POSTE === 'vendeur' && S.site == null) S.site = (sitesStats()[0] || {}).id_site || null;
      if (!S._busLu) { S._busLu = true; adopterSite(siteDuBus()); }
      S.erreur = null; S.charge = true;
    }
    async function rafraichir(silencieux) {
      try { await charger(); }
      catch (e) { S.erreur = messageErreur(e); if (!silencieux) toast(S.erreur, true); }
      render();
      if (POSTE !== 'vendeur') chargerAide();
      if (S.dr && S.dr.id && !S.dr.demo) { var l = S.leads.find(function (x) { return Number(x.id_lead) === Number(S.dr.id); }); if (l) { S.dr.l = l; renderDrawerPreserve(); } }
      else if (S.cell && !$drawer.hidden) renderVolet();
    }
    // v145 : e-mails « Prévenir » déjà envoyés (demande de J. Faugeras). Lus
    // dans la boîte du chef (ses propres envois, 7 derniers jours) et rangés
    // par vendeur destinataire : dernier envoi, nombre aujourd'hui, statut.
    function cleNom(s) { return String(s || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
    async function chargerPrevenus() {
      if (POSTE === 'vendeur' || S.comme) { S.prev = {}; return; }
      var r = await sb.from('emails').select('to_emails,subject,created_at,send_status').eq('direction', 'outbound')
        .ilike('subject', '%en souffrance à traiter').gte('created_at', new Date(Date.now() - 7 * 86400000).toISOString())
        .order('created_at', { ascending: false }).limit(300);
      if (r.error) throw r.error;
      var m = {}, auj = new Date().toDateString();
      (r.data || []).forEach(function (e) {
        if (!/^\d+ leads? en souffrance à traiter$/.test(String(e.subject || '').trim())) return;
        var dest = e.to_emails; if (typeof dest === 'string') { try { dest = JSON.parse(dest); } catch (x) { dest = []; } }
        var k = cleNom(((dest || [])[0] || {}).name); if (!k) return;
        var p = m[k] = m[k] || { dernier: e.created_at, statut: e.send_status, auj: 0 };
        if (new Date(e.created_at).toDateString() === auj) p.auj++;
      });
      S.prev = m;
    }
    function prevenuHtml(x) {
      var p = S.prev[cleNom(nomVendeur(x.uid))] || S.prev[cleNom(x.nom)];
      if (!p) return '';
      var d = new Date(p.dernier), q = d.toDateString() === new Date().toDateString() ? 'aujourd\'hui à ' + hh(d) : 'le ' + jour(d) + ' à ' + hh(d);
      return ' · <b title="E-mails « Prévenir » envoyés depuis votre boîte">e-mail envoyé ' + q
        + (p.statut === 'queued' && Date.now() - d.getTime() > 5 * 60000 ? ' (en attente d\'envoi)' : p.statut === 'failed' ? ' (non parti)' : '')
        + (p.auj > 1 ? ' · ' + p.auj + ' envois aujourd\'hui' : '') + '</b>';
    }
    // v132 : échéance d'une heure des clients pris en libre-service (lecture seule en aperçu)
    async function chargerEcheances() {
      S.campEch = {};
      var ids = (S.mesSollis || []).map(function (t) { return Number(t.id_rapport); }).filter(Boolean);
      if (!ids.length || S.comme) return;
      try { (await rpc('campagne_echeances', { p_ids: ids }) || []).forEach(function (x) { S.campEch[x.id_rapport] = x.rendu_le; }); }
      catch (e) { S.campEch = {}; }
    }
    // v134 : avancement de chaque campagne, mêmes indicateurs que l'outil de relance (URL)
    async function chargerAvancements(sites) {
      S.campAv = {};
      var noms = campNoms();
      await Promise.all(noms.map(function (nom) {
        return rpc('campagne_avancement', { p_campagne: nom, p_site_ids: sites || null, p_viewer_id_user: Number(MOI) })
          .then(function (r) { if (r) S.campAv[nom] = r; }).catch(function () {});
      }));
    }
    function echeanceTxt(id) {
      var r = (S.campEch || {})[id]; if (!r) return null;
      var d = new Date(r), reste = Math.round((d - Date.now()) / 60000);
      var hh = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      return { txt: reste > 0 ? 'à traiter avant ' + hh + ' (reste ' + (reste >= 60 ? '1 h' : reste + ' min') + ')' : 'délai dépassé : rendu à l\'équipe sous 5 min', urgent: reste < 15 };
    }
    async function chargerCampagnes() {
      var de = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10), a = new Date().toISOString().slice(0, 10);
      var sites = POSTE === 'direction' && !S.vueSite ? null : (sitePoste() != null ? [Number(sitePoste())] : null);
      try {
        if (POSTE === 'vendeur') {
          // v125 : vendeur multisite — les campagnes suivent le site choisi en haut à droite, comme le Pool.
          var sitesV = poolVendeurSite() != null ? [Number(poolVendeurSite())] : (S.comme && S.comme.sites && S.comme.sites.length ? S.comme.sites.map(Number) : null);
          var r = await Promise.all([
            rpc('get_campagnes_sollicitation', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: a, p_site_ids: sitesV, p_id_user: Number(MOI) }),
            rpc('get_campagne_detail', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: a, p_campagne: null, p_filtre: 'a_traiter', p_site_ids: sitesV, p_id_user: Number(MOI), p_limit: 300 })
          ]);
          S.campagnes = r[0] || []; S.mesSollis = r[1] || [];
          try { S.campLibres = await rpc('campagne_libres', { p_viewer_id_user: Number(MOI), p_site_ids: sitesV }) || []; }
          catch (e2) { S.campLibres = []; }
          try { S.campTot = await rpc('get_campagnes_sollicitation', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: a, p_site_ids: sitesV, p_id_user: null }) || []; }
          catch (e4) { S.campTot = []; }
          var idsInfos = S.campLibres.concat(S.mesSollis).map(function (t) { return Number(t.id_rapport); }).filter(Boolean);
          S.campInfos = {};
          if (idsInfos.length) {
            try { (await rpc('campagne_infos', { p_ids: idsInfos }) || []).forEach(function (x) { S.campInfos[x.id_rapport] = x; }); }
            catch (e3) { S.campInfos = {}; }
          }
          await chargerEcheances();
          await chargerAvancements(sitesV);
        } else {
          var r2 = await Promise.all([
            rpc('get_campagnes_sollicitation', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: a, p_site_ids: sites, p_id_user: null }),
            rpc('get_campagnes_par_vendeur', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: a, p_campagne: null, p_site_ids: sites })
          ]);
          S.campagnes = r2[0] || []; S.campVend = r2[1] || [];
          // v130 : chef des ventes sur un site — clients de campagne à prendre et les siens
          if (POSTE === 'chef' && sites) {
            var r3 = await Promise.all([
              rpc('get_campagnes_sollicitation', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: a, p_site_ids: sites, p_id_user: Number(MOI) }).catch(function () { return []; }),
              rpc('get_campagne_detail', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: a, p_campagne: null, p_filtre: 'a_traiter', p_site_ids: sites, p_id_user: Number(MOI), p_limit: 300 }).catch(function () { return []; }),
              rpc('campagne_libres', { p_viewer_id_user: Number(MOI), p_site_ids: sites }).catch(function () { return []; })
            ]);
            S.campMes = r3[0] || []; S.mesSollis = r3[1] || []; S.campLibres = r3[2] || []; S.campTot = S.campagnes;
            var ids3 = S.campLibres.concat(S.mesSollis).map(function (t) { return Number(t.id_rapport); }).filter(Boolean);
            S.campInfos = {};
            if (ids3.length) {
              try { (await rpc('campagne_infos', { p_ids: ids3 }) || []).forEach(function (x) { S.campInfos[x.id_rapport] = x; }); }
              catch (e5) { S.campInfos = {}; }
            }
            await chargerEcheances();
            await chargerAvancements(sites);
          } else { S.campMes = null; S.campLibres = null; S.mesSollis = null; }
        }
      } catch (e) { S.campagnes = S.campagnes || []; toast(messageErreur(e), true); }
    }

    // ── v62 : suggestion d'attribution et règle du site ───────────────────
    // poste_suggestions : pour chaque lead du Pool, le vendeur que la règle
    // désignerait et POURQUOI (lecture seule). poste_regle_site : la règle,
    // affichée au chef pour qu'il la connaisse.
    async function chargerAide() {
      var sid = sitePoste();
      var ids = libres(sid).map(function (l) { return Number(l.id_lead); }).sort(function (a, b) { return a - b; });
      var key = ids.join(',');
      var fait = false;
      if (key !== S.suggKey) {
        S.suggKey = key;
        if (ids.length) {
          try {
            var r = await rpc('poste_suggestions', { p_ids: ids });
            var m = {}; ((r && r.leads) || []).forEach(function (x) { m[x.id_lead] = x; });
            S.sugg = m; fait = true;
          } catch (e) { S.sugg = {}; }
        } else { S.sugg = {}; }
      }
      if (sid != null && !S.regle[sid]) {
        try { S.regle[sid] = await rpc('poste_regle_site', { p_id_site: Number(sid) }) || { vide: true }; fait = true; }
        catch (e) { S.regle[sid] = { vide: true }; }
      }
      if (fait) render();
    }
    function suggestion(l) { return S.sugg[l.id_lead] || null; }
    // v124 : site en libre-service (règle du site, sinon mode des stats).
    function libreService(sid) { var r = S.regle[sid]; var m = (r && !r.vide && r.mode) || (siteInfo(sid) || {}).mode; return m === 'libre'; }
    // v124 : la charge affichée est celle des listes (leads ouverts du vendeur sur le site).
    function raisonSugg(g, l) {
      var r = String((g && g.raison) || ''), n = charge(g.id_user, l.id_site);
      if (/^(le moins chargé|aucun lead en cours)/.test(r)) return 'le moins chargé · ' + n + ' en cours';
      if (/^répartition du Pool/.test(r)) return 'répartition du Pool · ' + n + ' en cours';
      return r;
    }

    // ── v64 : le site de la barre du haut EST le périmètre de la page ─────
    function busApi() { try { return FW.oropraSite || window.oropraSite || null; } catch (e) { return window.oropraSite || null; } }
    function siteDuBus() { var b = busApi(); try { var v = b && b.getSiteId ? b.getSiteId() : null; return v == null ? null : Number(v); } catch (e) { return null; } }
    // Rend vrai si le périmètre a changé.
    function adopterSite(id) {
      if (POSTE === 'vendeur') {
        if (id == null || !sitesVendeur().some(function (s) { return Number(s.id_site) === Number(id); })) return false;
        if (Number(S.site) === Number(id)) return false;
        S.site = Number(id); S.cell = null; S.campagnes = null; S.suggKey = null;
        return true;
      }
      if (POSTE === 'chef') {
        if (id == null || !sitesStats().some(function (s) { return s.manager && Number(s.id_site) === Number(id); })) return false;
        if (Number(S.site) === Number(id)) return false;
        S.site = Number(id);
      } else {
        var v = id == null ? null : (siteInfo(id) ? Number(id) : null);
        if (id != null && v == null) return false;
        if (S.vueSite === v) return false;
        S.vueSite = v;
      }
      S.cell = null; S.campagnes = null; S.suggKey = null;
      return true;
    }
    var __busEcrit = false;
    function ecrireBus(id) {
      var b = busApi(); if (!b || !b.setSiteId || id == null) return;
      if (siteDuBus() === Number(id)) return;
      __busEcrit = true; try { b.setSiteId(Number(id)); } catch (e) {} setTimeout(function () { __busEcrit = false; }, 800);
    }
    function surBus() {
      if (__busEcrit || !S.charge) return;
      if (S.dr && S.dr.id) rechargerFil();
      if (adopterSite(siteDuBus())) { render(); chargerAide(); if (S.tab === 'campagnes') chargerCampagnes().then(render); if (S.tab === 'suivis') chargerSuivis(); }
    }

    // ── Signaux ───────────────────────────────────────────────────────────
    function signaux() {
      var out = [];
      var b = S.bacs || {};
      // v60 : BACS doit être ouvert sur CE poste pour agir sur un lead BACS.
      if (b && b.joignable !== undefined && !b.par_moi) out.push({ id: 'bacs-moi', niv: 'crit', k: 'BACS', titre: 'BACS n\'est pas ouvert sur votre poste', d: 'Rendez-vous, attributions, transferts et clôtures des leads BACS, ainsi que la création d\'un client, sont refusés tant que BACS n\'est pas ouvert dans un onglet de ce navigateur, avec l\'extension One Data.', a: [] });
      if (POSTE === 'vendeur') {
        piscine(null).filter(function (l) { return l.par_plateau && !verrouAutre(l); }).slice(0, 4).forEach(function (l) {
          out.push({ id: 'vr-' + l.id_lead, niv: 'vr', k: 'Qualifié par la Vroom Team', t: l.arrive_le, titre: nomLead(l) + ' · ' + demandeDe(l),
            d: (l.qualification || 'Transmis par la Vroom Team') + (l.transfere_par_nom ? ' (' + propre(l.transfere_par_nom) + ')' : ''), a: [['Prendre', 'prendre', l.id_lead]] });
        });
        piscine(null).filter(function (l) { return !l.par_plateau && !verrouAutre(l) && mins(l.arrive_le) < 20; }).slice(0, 4).forEach(function (l) {
          out.push({ id: 'np-' + l.id_lead, niv: 'new', k: 'Nouveau dans le Pool', t: l.arrive_le, titre: nomLead(l) + ' · ' + (l.source_libelle || ''), d: demandeDe(l), a: [['Prendre', 'prendre', l.id_lead]] });
        });
        mesLeads().filter(function (l) { return l.attribue_par_nom && l.attribue_le && mins(l.attribue_le) < 1440; }).slice(0, 4).forEach(function (l) {
          out.push({ id: 'att-' + l.id_lead + '-' + l.attribue_le, niv: 'warn', k: 'Attribué par votre chef', t: l.attribue_le, titre: propre(l.attribue_par_nom) + ' vous confie ' + nomLead(l),
            d: demandeDe(l) + ' · arrivé il y a ' + duree(mins(l.arrive_le)), a: [['Ouvrir', 'open', l.id_lead]] });
        });
        var hd = mesLeads().filter(function (l) { return niveau(l) === 'crit'; });
        if (hd.length) out.push({ id: 'vhd-' + hd.length + '-' + hd[0].id_lead, niv: 'crit', k: 'Hors délai', t: hd[0].arrive_le, titre: plural(hd.length, 'lead attend', 'leads attendent') + ' votre appel au-delà du délai',
          d: 'Le plus pressé : ' + nomLead(hd[0]) + ', arrivé il y a ' + duree(mins(hd[0].arrive_le)) + ' (délai ' + slaTxt(slaDe(hd[0])) + ').', a: [['Ouvrir', 'open', hd[0].id_lead]] });
        mesLeads().filter(function (l) { return l.tentatives > 0 && l.tentatives < 3 && l.dernier_essai && mins(l.dernier_essai) >= 120; }).slice(0, 3).forEach(function (l) {
          out.push({ id: 'rap-' + l.id_lead + '-' + l.tentatives, niv: 'warn', k: 'Rappel', t: l.dernier_essai, titre: 'Rappeler ' + nomLead(l),
            d: 'Tentative ' + (l.tentatives + 1) + ' sur 3 · dernier essai ' + quand(l.dernier_essai) + '.', a: [[__lmPeutAppeler() ? 'Appeler' : 'Ouvrir', 'open', l.id_lead]] });
        });
        var sol = (S.mesSollis || []).length;
        if (sol) out.push({ id: 'camp-' + sol, niv: 'info', k: 'Campagne', titre: plural(sol, 'relance de campagne', 'relances de campagne') + ' pour vous', d: 'Des clients que votre chef vous a confiés. Ils comptent dans votre travail, pas dans vos leads entrants.', a: [['Voir', 'tab', 'campagnes']] });
      } else {
        var sid = sitePoste();
        if (POSTE === 'direction' && sid == null) return signauxDirection(out);
        var p = libres(sid);
        var gere = manager(sid);
        p.filter(function (l) { return mins(l.arrive_le) < 15; }).slice(0, 3).forEach(function (l) {
          out.push({ id: 'cnew-' + l.id_lead, niv: l.par_plateau ? 'vr' : 'new', k: l.par_plateau ? 'Transféré par la Vroom Team' : 'Nouveau lead', t: l.arrive_le, titre: nomLead(l) + ' · ' + (l.source_libelle || ''),
            d: demandeDe(l) + '. Dans le Pool, personne ne l\'a encore pris.', a: gere ? [['Attribuer', 'open', l.id_lead]] : [['Ouvrir', 'open', l.id_lead]] });
        });
        var hd2 = p.filter(function (l) { return niveau(l) === 'crit'; }).sort(function (a, b2) { return ts(a.arrive_le) - ts(b2.arrive_le); });
        if (hd2.length) out.push({ id: 'chd-' + hd2.length + '-' + hd2[0].id_lead, niv: 'crit', k: 'Hors délai', t: hd2[0].arrive_le,
          titre: plural(hd2.length, 'lead hors délai', 'leads hors délai') + ' dans le Pool', d: hd2.slice(0, 4).map(function (l) { return nomLead(l) + ' (' + duree(mins(l.arrive_le)) + ')'; }).join(', ') + '. Personne ne les a pris.',
          a: [['Attribuer', 'tab', 'relayer']] });
        var vrp = p.filter(function (l) { return l.par_plateau && mins(l.arrive_le) >= 120; });
        if (vrp.length) out.push({ id: 'cvr-' + vrp.length, niv: 'vr', k: 'Transferts Vroom Team non pris', t: vrp[0].arrive_le, titre: plural(vrp.length, 'lead qualifié', 'leads qualifiés') + ' par le plateau attend' + (vrp.length > 1 ? 'ent' : '') + ' depuis plus de 2 h',
          d: vrp.slice(0, 4).map(function (l) { return nomLead(l); }).join(', ') + '. Le plateau peut vous relancer.', a: [['Attribuer', 'tab', 'relayer']] });
        var rs = S.leads.filter(function (l) { return Number(l.id_site) === Number(sid) && prisSansAppel(l); });
        if (rs.length) {
          var parV = {}; rs.forEach(function (l) { (parV[l.vendeur_nom] = parV[l.vendeur_nom] || []).push(l); });
          var v0 = Object.keys(parV).sort(function (a, b2) { return parV[b2].length - parV[a].length; })[0];
          out.push({ id: 'crs-' + rs.length, niv: 'warn', k: 'Pris sans appel', t: rs[0].attribue_le, titre: propre(v0) + ' garde ' + plural(parV[v0].length, 'lead', 'leads') + ' sans appeler' + (rs.length > parV[v0].length ? ', ' + (rs.length - parV[v0].length) + ' autres chez l\'équipe' : ''),
            d: rs.slice(0, 4).map(function (l) { return nomLead(l) + ' depuis ' + duree(mins(l.attribue_le)); }).join(', ') + '.', a: [['Voir', 'tab', 'relayer']] });
        }
        var hs = leadsDu(sid).filter(function (l) { return l.zone !== 'plateau' && horsMarque(l); });
        if (hs.length) out.push({ id: 'chs-' + hs.length, niv: 'warn', k: 'Pas pour ce site', t: hs[0].arrive_le, titre: plural(hs.length, 'lead demande', 'leads demandent') + ' une autre marque',
          d: hs.slice(0, 4).map(function (l) { return nomLead(l) + ' → ' + propre(l.marque_lead); }).join(', ') + '.', a: [['Renvoyer', 'tab', 'relayer']] });
        var inj = leadsDu(sid).filter(function (l) { return l.zone === 'vendeur' && l.tentatives >= 3; });
        if (inj.length) out.push({ id: 'cinj-' + inj.length, niv: 'warn', k: 'Injoignables', t: inj[0].dernier_essai, titre: plural(inj.length, 'lead injoignable', 'leads injoignables') + ' après 3 tentatives',
          d: 'La Vroom Team peut reprendre la relance, ou le lead peut être clos.', a: [['Voir', 'tab', 'relayer']] });
        var vs = vendeursDu(sid).filter(function (v) { return v.contacts_jour > 0; }).sort(function (a, b2) { return b2.contacts_jour - a.contacts_jour; });
        if (vs.length) out.push({ id: 'cact-' + vs[0].id_user + '-' + vs[0].contacts_jour, niv: 'info', k: 'Activité', t: null, titre: propre(vs[0].nom) + ' : ' + plural(vs[0].contacts_jour, 'premier contact', 'premiers contacts') + ' aujourd\'hui',
          d: 'L\'équipe en est à ' + plural(vs.reduce(function (a, v) { return a + v.contacts_jour; }, 0), 'premier contact', 'premiers contacts') + ' sur la journée.', a: [['Voir le mur', 'tab', 'mur']] });
      }
      return out.filter(function (s) { return !S.ack.has(s.id); });
    }
    function signauxDirection(out) {
      var sites = sitesStats().filter(function (s) { return s.d30_min != null && s.nc30 >= 2; }).sort(function (a, b) { return b.d30_min - a.d30_min; });
      if (sites.length) {
        var w = sites[0];
        out.push({ id: 'd-pire-' + w.id_site + '-' + w.d30_min, niv: w.d30_min > 240 ? 'crit' : 'warn', k: 'Site', t: null, titre: siteNom(w.site) + ' : premier contact en ' + dureeMes(w.d30_min),
          d: 'Moyenne des 30 derniers jours, sur ' + plural(w.nc30, 'lead contacté', 'leads contactés') + '. Le délai le plus long du périmètre.', a: [['Ouvrir', 'voir-site', w.id_site]] });
      }
      var st = S.leads.filter(function (l) { return l.zone !== 'plateau' && mins(l.arrive_le) >= 1440; }).length;
      var arch = sitesStats().reduce(function (a, s) { return a + (Number(s.archives) || 0); }, 0);
      if (st + arch) out.push({ id: 'd-stock-' + (st + arch), niv: 'warn', k: 'Stock', t: null, titre: plural(st + arch, 'lead ouvert', 'leads ouverts') + ' depuis plus de 24 h',
        d: 'Dont ' + arch + ' de plus de ' + ((S.stats && S.stats.arriere_jours) || 30) + ' jours. Ils faussent les délais tant qu\'ils restent ouverts.', a: [['Voir le mur des sites', 'tab', 'mur']] });
      var pl = S.leads.filter(function (l) { return l.zone === 'plateau'; });
      if (pl.length) {
        var old = pl.reduce(function (a, b) { return ts(a.recu_le) < ts(b.recu_le) ? a : b; });
        out.push({ id: 'd-plateau-' + pl.length, niv: 'vr', k: 'Vroom Team', t: old.recu_le, titre: plural(pl.length, 'lead attend', 'leads attendent') + ' à la Vroom Team',
          d: 'Le plus ancien depuis ' + duree(mins(old.recu_le)) + ' (' + siteNom(old.site) + ').', a: [['Voir le relais', 'tab', 'relais']] });
      }
      var parSite = {};
      S.leads.filter(function (l) { return l.zone === 'piscine' && niveau(l) === 'crit'; }).forEach(function (l) { parSite[l.id_site] = (parSite[l.id_site] || 0) + 1; });
      Object.keys(parSite).sort(function (a, b) { return parSite[b] - parSite[a]; }).slice(0, 2).forEach(function (sid) {
        var s = siteInfo(sid) || {};
        out.push({ id: 'd-hd-' + sid + '-' + parSite[sid], niv: 'crit', k: 'Hors délai', t: null, titre: siteNom(s.site) + ' : ' + plural(parSite[sid], 'lead hors délai', 'leads hors délai') + ' dans le Pool',
          d: 'Personne ne les a pris.' + (s.chefs ? ' Chef des ventes : ' + propre(s.chefs) + '.' : ''), a: [['Ouvrir', 'voir-site', sid]] });
      });
      return out.filter(function (s) { return !S.ack.has(s.id); });
    }
    function renderSignaux(list) {
      var h = '<div class="zh"><h2>Signaux <span class="cnt">' + list.length + '</span></h2><p>Ce qui vous arrive. Chaque signal porte son action.</p></div>';
      if (!list.length) return h + '<div class="sig-empty">Aucun signal en attente. Les nouveaux leads et les retards apparaîtront ici dès qu\'ils se produisent.</div>';
      list.forEach(function (s) {
        h += '<div class="sg ' + s.niv + (S.frais.has(s.id) ? ' fresh' : '') + '"><span class="sg-m"></span><div>'
          + '<div class="sg-top"><span class="sg-k">' + esc(s.k) + '</span><span class="sg-h">' + (s.t ? esc(quand(s.t)) : '') + '</span></div>'
          + '<p class="sg-t">' + esc(s.titre) + '</p><p class="sg-d">' + esc(s.d) + '</p>'
          + '<div class="sg-a">' + s.a.map(function (a, i) { return '<button type="button" class="btn sm' + (i === 0 ? (s.niv === 'vr' ? ' vr' : ' pri') : '') + '" data-a="' + a[1] + '" data-id="' + esc(a[2]) + '">' + esc(a[0]) + '</button>'; }).join('')
          + '<button type="button" class="btn sm ghost" data-a="ack" data-id="' + esc(s.id) + '">Vu</button></div></div></div>';
      });
      return h;
    }

    // ── En-tête : une phrase et le bouton « suivant » (v62) ───────────────
    function lienAncien() { return ' <button type="button" class="lien" data-a="ancien">Tableaux détaillés</button>'; }
    function aRappeler() { return mesLeads().filter(function (l) { return !l.tentatives; }); }
    function aRelancer() { return mesLeads().filter(function (l) { return l.tentatives > 0; }); }
    function poolNom(sid) {
      if (sid == null) sid = poolVendeurSite();
      if (sid != null) return 'Pool ' + siteNom((siteInfo(sid) || {}).site);
      var ss = sitesVendeur();
      return ss.length === 1 ? 'Pool ' + siteNom(ss[0].site) : 'Pool de vos sites';
    }
    // v97 : avec un créneau choisi par le client, le temps qui reste est celui
    // qui sépare de la fin du créneau.
    function reste(l) { var cr = creneauAcc(l); if (cr) return (cr.fin - Date.now()) / 60000; return slaDe(l) - minsO(arrive(l)); }
    // v124 : tous ceux qui ont des leads ouverts sur le site — l'équipe du chef,
    // le chef lui-même, un vendeur d'une autre équipe — pour que les totaux
    // de « Mon équipe » rejoignent l'en-tête et l'onglet « En souffrance ».
    function porteursDu(sid) {
      var vs = vendeursDu(sid).map(function (v) { return Object.assign({ equipe: true }, v); }), vus = {};
      vs.forEach(function (v) { vus[v.id_user] = 1; });
      S.leads.forEach(function (l) {
        var u = l.id_user_attribue;
        if (l.zone !== 'vendeur' || u == null || Number(l.id_site) !== Number(sid) || vus[u]) return;
        vus[u] = 1;
        vs.push({ id_user: u, id_site: sid, nom: l.vendeur_nom || 'Vendeur', equipe: false, moi: Number(u) === Number(MOI) });
      });
      return vs;
    }
    function souffranceDe(uid, sid) { return bloques(sid).filter(function (l) { return Number(l.id_user_attribue) === Number(uid); }).length; }
    function retardsEquipe(sid) { return S.leads.filter(function (l) { return l.zone === 'vendeur' && (sid == null || Number(l.id_site) === Number(sid)) && niveau(l) === 'crit'; }).length; }
    function libPerim() {
      var sid = sitePoste();
      return sid == null ? 'Tous mes sites' : siteNom((siteInfo(sid) || {}).site);
    }
    function sitesSelecteur() { return POSTE === 'chef' ? sitesStats().filter(function (s) { return s.manager; }) : sitesStats(); }
    // Le sélecteur de périmètre : le même arbre que le Suivi activité
    // (marque › affaire › site). Direction : « Tous mes sites » en tête.
    function perimetreHtml() {
      var ss = sitesSelecteur();
      if (POSTE === 'chef' && ss.length < 2) return '';
      var sid = sitePoste();
      var h = '<div class="perim"><button type="button" class="perim-btn" data-a="perim-ouvrir" aria-expanded="' + !!S.perimOuvert + '">Périmètre : ' + esc(libPerim()) + ' <span aria-hidden="true">▾</span></button>';
      if (S.perimOuvert) {
        var arbre = {};
        ss.forEach(function (s) {
          var m = propre(s.reseau || 'Autres'), a = propre(s.affaire || '');
          ((arbre[m] = arbre[m] || {})[a] = arbre[m][a] || []).push(s);
        });
        h += '<div class="perim-pop" role="menu"><p class="perim-cap">Marque › affaire › site</p>';
        if (POSTE === 'direction') h += '<button type="button" class="l0' + (sid == null ? ' on' : '') + '" data-a="perim" data-id="">Tous mes sites</button>';
        Object.keys(arbre).sort().forEach(function (m) {
          h += '<p class="perim-m">' + esc(m) + '</p>';
          Object.keys(arbre[m]).sort().forEach(function (a) {
            if (a && Object.keys(arbre[m]).length > 1) h += '<p class="perim-a">' + esc(a) + '</p>';
            arbre[m][a].forEach(function (s) {
              h += '<button type="button" class="l2' + (Number(s.id_site) === Number(sid) ? ' on' : '') + '" data-a="perim" data-id="' + s.id_site + '">' + esc(siteNom(s.site)) + '</button>';
            });
          });
        });
        h += '</div>';
      }
      return h + '</div>';
    }
    function renderSituation() {
      var nom = S.comme ? propre(S.comme.nom) : propre((S.stats && S.stats.nom) || [user && user.prenom, user && user.nom].filter(Boolean).join(' '));
      var pre = prenom(nom);
      var cta = '', p = '', lbl = '';
      if (POSTE === 'vendeur') {
        var ml = mesLeads(), crit = ml.filter(function (x) { return niveau(x) === 'crit'; }).length;
        var li = libres(null).length, s = ml[0];
        lbl = esc(sitesVendeur().length === 1 ? siteNom(sitesVendeur()[0].site) : plural(sitesVendeur().length, 'site')) + ' · ' + esc(nom);
        p = '<b>' + plural(ml.length, 'lead à rappeler', 'leads à rappeler') + '</b>'
          + (crit ? ' · <b class="t-crit">' + crit + ' en retard</b>' : '')
          + (s && !estCongele(s) && reste(s) > 0 ? ' · le prochain expire dans <b>' + duree(reste(s)) + '</b>' : '')
          + ' · <b>' + plural(li, 'lead libre', 'leads libres') + '</b> dans le ' + esc(poolNom()) + '.';
        if (s) {
          var rs = reste(s);
          cta = '<button type="button" class="cta" data-a="appeler" data-id="' + s.id_lead + '">' + (__lmPeutAppeler() ? 'Appeler le suivant' : 'Traiter le suivant')
            + '<small>' + esc(nomLead(s)) + ' · ' + (estCongele(s) ? 'repris du congélateur' : rs < 0 ? 'en retard de ' + duree(-rs) : 'expire dans ' + duree(rs)) + '</small></button>';
        } else if (li) {
          var o = trierPool(libres(null))[0];
          cta = '<button type="button" class="cta" data-a="prendre" data-id="' + o.id_lead + '">Prendre dans le Pool<small>' + esc(nomLead(o)) + ' · ' + esc(demandeDe(o)) + '</small></button>';
        }
      } else {
        var sid = sitePoste();
        var pool = libres(sid), hd = pool.filter(function (x) { return niveau(x) === 'crit'; }).length;
        var bl = bloques(sid).length, ret = retardsEquipe(sid);
        lbl = (POSTE === 'chef' ? 'Chef des ventes' : 'Direction') + ' · ' + esc(nom);
        var nbV = {}; bloques(sid).forEach(function (l) { nbV[l.id_user_attribue] = 1; });
        p = (pool.length ? '<b>' + plural(pool.length, 'lead', 'leads') + '</b> ' + (pool.length > 1 ? 'attendent' : 'attend') + ' dans le Pool' + (hd ? ', dont <b class="t-crit">' + hd + ' hors délai</b>' : '') : 'Le Pool est vide')
          + (bl ? ' · <b class="t-crit">' + bl + ' en souffrance</b> chez ' + plural(Object.keys(nbV).length, 'vendeur') : ' · aucun lead en souffrance') + '.';
        if (sid != null && !manager(sid)) p += ' <span class="t-mut">Vue de pilotage : le chef des ventes du site agit sur ses leads.</span>';
        var aAttr = pool.filter(function (l) { var g = suggestion(l); return manager(l.id_site) && g && g.id_user; });
        if (aAttr.length && !libreService(sid)) cta = '<button type="button" class="cta" data-a="tout-attribuer">Attribuer ' + (aAttr.length > 1 ? 'les ' + aAttr.length + ' leads du Pool' : 'le lead du Pool') + '<small>' + (aAttr.length > 1 ? 'chacun au vendeur suggéré' : 'au vendeur suggéré') + '</small></button>';
      }
      var analyses = '';
      return '<section class="hello"><div class="hello-t">' + (POSTE !== 'vendeur' ? perimetreHtml() : '')
        + '<p class="hello-l">' + lbl + analyses + '</p>'
        + '<h1>' + (POSTE === 'vendeur' ? 'Bonjour ' + esc(pre || '') : esc(libPerim()) + ' · aujourd\'hui') + '</h1><p class="hello-p">' + p + '</p></div>' + cta + '</section>';
    }
    function bandeauBacsSite() {
      var b = S.bacs || {};
      if (b.joignable === undefined || b.par_moi) return '';
      return '<div class="bacs-l" role="alert"><b>BACS fermé sur ce poste.</b><span>Les gestes sur les leads BACS (attribution, rendez-vous, clôture) sont refusés tant que BACS n\'est pas ouvert dans un onglet de ce navigateur.</span></div>';
    }

    // ── Filtres-pastilles ─────────────────────────────────────────────────
    function onglets() {
      if (POSTE === 'vendeur') {
        return [['accueil', 'Accueil', null, false, 'b'], ['pool', poolNom(), libres(null).length, false, 'v'],
                ['congelateur', 'Congélateur', congeles().length, false, 'b'],
                ['arappeler', 'À rappeler', aRappeler().length, aRappeler().some(function (l) { return niveau(l) === 'crit'; }), 'r'],
                ['relances', 'Relances', aRelancer().length, aRelancer().some(rappelDu), 'b'],
                ['campagnes', 'Campagnes', S.mesSollis ? S.mesSollis.length + (S.campLibres || []).length : null, false, 'b'],
                ['suivis', 'Suivis', null, false, 'b'],
                ['historique', 'Historique', null, false, 'b']].filter(function (o) { return !(S.comme && o[0] === 'historique'); });   // v131 : Campagnes visible en aperçu
      }
      var sid = sitePoste(), pool = libres(sid);
      var t = [['pool', sid == null ? 'Pool' : poolNom(sid), pool.length, pool.some(function (l) { return niveau(l) === 'crit'; }), 'v']];
      if (POSTE === 'chef' && sid != null) t.unshift(['accueil', 'Accueil', null, false, 'b']);
      t.push(['congelateur', 'Congélateur', congeles(sid).length, false, 'b']);
      if (chefVend(sid)) { var mes = mesLeadsDu(sid); t.push(['mes', 'Mes leads', mes.length, mes.some(function (l) { return niveau(l) === 'crit'; }), 'r']); }
      t = t.concat([['bloques', 'En souffrance', bloques(sid).length, bloques(sid).length > 0, 'r'],
              ['campagnes', 'Campagnes', null, false, 'b']]);
      t.push(['suivis', 'Suivis', null, false, 'b']);
      if (!S.comme) t.push(['historique', 'Historique', null, false, 'b']);
      return t;
    }
    function renderTabs() {
      var analyse = ['mur', 'mursites', 'relais'].indexOf(S.tab) !== -1;
      return '<div class="tabs" role="tablist">' + (analyse ? '<button type="button" data-a="tab" data-id="pool">← Retour au Pool</button>' : '') + onglets().map(function (o) {
        var on = o[0] === S.tab;
        return '<button type="button" role="tab" aria-selected="' + on + '" class="' + (on ? 'on' : '') + (o[4] ? ' t-' + o[4] : '') + '" data-a="tab" data-id="' + o[0] + '">' + esc(o[1])
          + (o[2] != null ? ' <span class="cnt ' + (o[2] === 0 ? 'z' : (o[0] === 'campagnes' ? 'g' : (o[3] ? 'c' : ''))) + '">' + o[2] + '</span>' : '') + '</button>';
      }).join('') + '</div>';
    }

    // ── Lignes v62 : compte à rebours, qui, source, UN bouton ─────────────
    function rebours(l) {
      if (estCongele(l)) return '<span class="tm froid"><b>Congélateur</b><small>sans délai</small></span>';
      if (creneauAcc(l)) return tmCreneau(l);   // v97 : l'heure de rappel remplace le chronomètre
      var m = mins(arrive(l));
      if (m >= 1440) return '<span class="tm crit"><b>' + duree(m) + '</b><small>arrivé le ' + jour(arrive(l)) + '</small></span>';
      var r = slaDe(l) - minsO(arrive(l));
      if (r <= 0) return '<span class="tm crit"><b>+' + duree(-r) + '</b><small>hors délai</small></span>';
      return '<span class="tm ' + (r <= slaDe(l) * 0.4 ? 'warn' : 'ok') + '"><b>' + duree(r) + '</b><small>avant le délai</small></span>';
    }
    // v75 : un lead pris dans le Pool et non traité revient au Pool au bout
    // de N minutes (lead_retour_pool, en base). N = stats.pool_retour_minutes.
    function minRetour() { return Number((S.stats && S.stats.pool_retour_minutes) || 15); }
    function texteRetour() { return 'Un lead pris et non traité (ni appel, ni geste) dans les ' + minRetour() + ' minutes revient automatiquement dans le Pool.'; }
    function retourDans(l) {
      if (l.zone !== 'vendeur' || l.tentatives || l.attribue_par_nom || !l.attribue_le) return null;
      if (['libre', 'prise_directe', 'rendu', 'retour_pool', null, undefined, ''].indexOf(l.attribution_regle) === -1) return null;
      var r = minRetour() - minsO(l.attribue_le);
      return r > 0 && r <= minRetour() ? r : null;
    }
    function etatCourt(l) {
      // v142 : la relance en clair (date et heure), puis le nombre d'essais.
      if (l.tentatives) { var tr = texteRelance(l); return (tr ? tr + ' · ' : '') + 'pas joint ×' + l.tentatives + (!tr && l.dernier_essai ? ', ' + quand(l.dernier_essai) : ''); }
      if (estCongele(l)) return 'repris du congélateur';
      var rt = retourDans(l); if (rt != null) return 'à traiter : retour au Pool dans ' + Math.ceil(rt) + ' min';
      if (l.par_plateau) return 'qualifié par la Vroom Team';
      if (l.zone === 'piscine') return 'libre';
      return 'nouveau';
    }
    function ligneAction(l, act) {
      var a;
      if (act === 'prendre') a = verrouAutre(l) ? '<span class="resa-l">Réservé par ' + esc(propre(l.verrou_nom || 'un collègue')) + '</span>' : '<button type="button" class="btn vr" data-a="prendre" data-id="' + l.id_lead + '">Prendre</button>';
      else a = '<button type="button" class="btn pri" data-a="appeler" data-id="' + l.id_lead + '">' + (__lmPeutAppeler() ? (l.tentatives ? 'Rappeler' : 'Appeler') : 'Traiter') + '</button>';
      return '<div class="lr v2' + univCls(l) + (rappelDu(l) ? ' rap-du' : '') + '" data-a="open" data-id="' + l.id_lead + '" tabindex="0"><div>' + (act !== 'prendre' && l.tentatives && momentRelance(l) != null ? tmRelance(l) : (l.rappel_le || creneauAcc(l)) && act !== 'prendre' ? tmRappel(l) : rebours(l)) + '</div>'
        + '<div class="who"><span class="lr-n">' + esc(nomLead(l)) + '</span>' + pastilleAcc(l) + '<p class="lr-d">' + esc(demandeDe(l)) + ' · ' + esc(etatCourt(l)) + '</p>' + detailDe(l) + '</div>'
        + '<div class="src">' + univTag(l) + '<span class="tag">' + esc(l.source_libelle || l.source || 'Lead') + '</span></div>'
        + '<div class="lr-a">' + a + '</div></div>';
    }
    function ligneAttrib(l, bloque) {
      var g = suggestion(l), gere = manager(l.id_site);
      var why = bloque ? (l.vendeur_nom ? 'Chez ' + propre(l.vendeur_nom) + (l.attribue_le ? ' depuis ' + duree(mins(l.attribue_le)) : '') + (l.tentatives ? ' · ' + plural(l.tentatives, 'tentative') : ' · pas encore appelé') : '')
        : g ? (g.id_user ? 'Suggéré : ' + propre(g.nom) + ' — ' + g.raison : 'Aucun vendeur disponible') : '';
      var a;
      if (!gere) a = '<button type="button" class="btn" data-a="open" data-id="' + l.id_lead + '">Ouvrir</button>';
      else a = '<select id="sel-' + l.id_lead + '" aria-label="Vendeur">' + optionsVendeurs(l.id_site, bloque ? l.id_user_attribue : null, g && g.id_user) + '</select>'
        + '<button type="button" class="btn pri" data-a="attribuer" data-id="' + l.id_lead + '">' + (bloque ? 'Réattribuer' : 'Attribuer') + '</button>';
      if (bloque) {
        var vn = propre(l.vendeur_nom || 'Un vendeur');
        var ini = vn.split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x[0]; }).join('').toUpperCase();
        var depuis = (l.attribue_le ? 'depuis ' + duree(mins(l.attribue_le)) : '') + (l.tentatives ? ' · ' + plural(l.tentatives, 'tentative') : ' · pas encore appelé');
        return '<div class="lr v2 attr souf' + univCls(l) + '" data-a="open" data-id="' + l.id_lead + '" tabindex="0"><div>' + rebours(l) + '</div>'
          + '<div class="who"><span class="lr-n">' + esc(nomLead(l)) + '</span>' + pastilleAcc(l) + (sitePoste() == null ? ' <span class="lr-v">' + esc(siteNom(l.site)) + '</span>' : '')
          + '<p class="lr-d">' + esc(demandeDe(l)) + ' · ' + esc(l.source_libelle || l.source || 'Lead') + '</p></div>'
          + '<div class="chez"><span class="av">' + esc(ini) + '</span><span class="chez-t"><small>En souffrance chez</small><b>' + esc(vn) + '</b><em>' + esc(depuis) + '</em></span></div>'
          + '<div class="lr-a">' + a + '</div></div>';
      }
      return '<div class="lr v2 attr' + univCls(l) + '" data-a="open" data-id="' + l.id_lead + '" tabindex="0"><div>' + rebours(l) + '</div>'
        + '<div class="who"><span class="lr-n">' + esc(nomLead(l)) + '</span>' + pastilleAcc(l) + (sitePoste() == null ? ' <span class="lr-v">' + esc(siteNom(l.site)) + '</span>' : '')
        + '<p class="lr-d">' + esc(demandeDe(l)) + '</p>' + (why ? '<p class="why">' + esc(why) + '</p>' : '') + '</div>'
        + '<div class="src">' + univTag(l) + '<span class="tag">' + esc(l.source_libelle || l.source || 'Lead') + '</span></div>'
        + '<div class="lr-a">' + a + '</div></div>';
    }

    // ── Vues : vendeur ────────────────────────────────────────────────────
    function vueListeVendeur() {
      var rel = S.tab === 'relances';
      var ls = rel ? aRelancer() : aRappeler();
      var h = '<div class="list">';
      if (!ls.length) h += '<div class="empty">' + (rel ? 'Aucune relance en attente.' : 'Rien à rappeler.' + (libres(null).length ? ' Des leads attendent dans le ' + esc(poolNom()) + '.' : '')) + '</div>';
      ls.forEach(function (l) { h += ligneAction(l, 'appeler'); });
      h += '</div>';
      var arch = Number((S.stats || {}).mes_archives) || 0;
      if (arch && !rel) h += '<p class="foot">' + (arch > 1 ? arch + ' autres leads vous sont encore attribués' : 'Un autre lead vous est encore attribué') + ', reçu' + (arch > 1 ? 's' : '') + ' il y a plus de ' + ((S.stats && S.stats.arriere_jours) || 30) + ' jours : votre chef des ventes les solde.</p>';
      return h;
    }
    function vuePiscineVendeur() {
      var ls = trierPool(piscine(null));
      var h = '<div class="list">';
      if (!ls.length) h += '<div class="empty">Le Pool est vide.</div>';
      ls.forEach(function (l) { h += ligneAction(l, 'prendre'); });
      return h + '</div><p class="foot">Libre-service : premier arrivé, premier servi. Un lead pris passe dans « À rappeler » ; s\'il ne vous concerne pas, rendez-le au Pool. ' + texteRetour() + '</p>';
    }
    function vueCampagnesVendeur() {
      var h = '';
      if (!S.campagnes) return '<div class="empty">Chargement des campagnes…</div>';
      if (!S.campagnes.length) return '<div class="empty">Aucune campagne ne vous a été confiée ces 90 derniers jours.</div>';
      S.campagnes.forEach(function (c) {
        var cibles = (S.mesSollis || []).filter(function (t2) { return t2.campagne === c.campagne; });
        var n = Number(c.nb_sollicitations) || 0, tr = Number(c.nb_traitees) || 0, pct = n ? Math.round(100 * tr / n) : 0;
        h += '<div class="sub"><div class="sub-h"><h3>' + esc(c.campagne) + '</h3><span class="prog"><span class="num">' + tr + ' / ' + n + ' traités</span><span class="bar' + (pct < 40 ? ' low' : '') + '"><i style="width:' + pct + '%"></i></span></span></div><div class="list">';
        if (!cibles.length) h += '<div class="empty">Tous les clients de cette campagne sont traités.</div>';
        cibles.slice(0, 80).forEach(function (t2) {
          h += '<div class="lr v2" data-a="fiche" data-id="' + esc(t2.id_client) + '" tabindex="0"><div><span class="tm ' + (t2.anciennete_j >= 3 ? 'warn' : 'ok') + '"><b>' + (t2.anciennete_j ? plural(t2.anciennete_j, 'jour') : 'aujourd\'hui') + '</b><small>depuis le lancement</small></span></div>'
            + '<div class="who"><span class="lr-n">' + esc(propre(t2.client_nom)) + '</span><p class="lr-d">' + esc(siteNom(t2.nom_site)) + '</p></div><div class="src"><span class="tag camp">Campagne</span></div>'
            + '<div class="lr-a"><button type="button" class="btn pri" data-a="fiche" data-id="' + esc(t2.id_client) + '">Ouvrir la fiche</button></div></div>';
        });
        h += '</div></div>';
      });
      return h + '<p class="foot">Une relance est comptée comme traitée quand vous faites votre compte rendu sur la fiche du client.</p>';
    }

    // ── Vues : chef des ventes et direction ───────────────────────────────
    function bloques(sid) {
      return S.leads.filter(function (l) {
        if (l.zone !== 'vendeur' || (sid != null && Number(l.id_site) !== Number(sid))) return false;
        if (estCongele(l)) return l.tentatives >= 3;
        return prisSansAppel(l) || niveau(l) === 'crit' || niveau(l) === 'stock' || l.tentatives >= 3;
      }).sort(function (a, b) { return reste(a) - reste(b); });
    }
    function texteRegle(r) {
      if (!r || r.vide) return '';
      var crit = [];
      if (r.priorite_cycle) crit.push('le vendeur qui suit déjà le client');
      if (r.vendeur_habituel) crit.push('son vendeur habituel (' + (r.vendeur_habituel_mois || 12) + ' derniers mois)');
      crit.push(r.repartition === 'sequentiel' ? 'le suivant du tour de rôle'
        : r.repartition === 'conversion' ? 'le vendeur le moins chargé, et à charge égale celui qui convertit le mieux'
        : 'le vendeur le moins chargé');
      var c = crit.join(', sinon ');
      var h = r.mode === 'libre' ? '<b>Libre-service</b> : les vendeurs prennent eux-mêmes leurs leads dans le Pool. ' + texteRetour() + ' Quand vous attribuez, One Data suggère ' + c + '.'
        : r.mode === 'manuel' ? '<b>Attribution par le chef des ventes</b> : vous attribuez chaque lead. One Data suggère ' + c + '.'
        : '<b>Attribution automatique</b> : chaque lead part aussitôt chez ' + c + '. Le Pool ne garde que ceux qu\'aucun vendeur ne peut prendre.';
      if (r.filtre_vn_vo) h += ' Un lead VN va aux vendeurs VN, un lead VO aux vendeurs VO ; les vendeurs VN/VO reçoivent les deux.';
      var ex = (r.exclus || []).filter(function (e) { return !/recette|administration/i.test(e.motif || ''); });
      if (ex.length) h += ' Écartés du tour de rôle : ' + ex.map(function (e) { return esc(propre(e.nom)) + (e.au ? ' (jusqu\'au ' + jour(e.au) + ')' : ''); }).join(', ') + '.';
      return h;
    }
    function regleHtml(sid) {
      if (sid == null) return '<div class="regle"><span class="i" aria-hidden="true">i</span><div>Chaque site applique sa propre règle d\'attribution. Choisissez un site dans le périmètre pour la voir.</div></div>';
      var r = S.regle[sid];
      if (!r || r.vide) return '';
      return '<div class="regle"><span class="i" aria-hidden="true">i</span><div><b>Règle d\'attribution de ' + esc(siteNom((siteInfo(sid) || {}).site)) + '.</b> ' + texteRegle(r)
        + (r.peut_modifier ? ' <button type="button" class="lien" data-a="regle-modifier" data-id="' + sid + '">Modifier la règle</button>' : '') + '</div></div>';
    }
    // v124 : UNE mesure du temps. Gros chiffre = attente depuis l'arrivée sur
    // le site ; dessous, la situation face au délai de rappel. Rouge : hors
    // délai ; orange : moins de 40 % du délai restant ; vert : dans les temps.
    function attente(l) {
      var m = mins(arrive(l)), sla = slaDe(l), r = sla - minsO(arrive(l));
      var cl = (m >= 1440 || r <= 0) ? 'crit' : r <= sla * 0.4 ? 'warn' : 'ok';
      return { m: m, cl: cl, sous: (m >= 1440 || r <= 0) ? 'hors délai' : 'reste ' + duree(r),
               titre: 'Attend depuis ' + duree(m) + ' (arrivé sur le site ' + quand(arrive(l)) + ') · délai de rappel ' + slaTxt(sla) };
    }
    var LEGENDE_TEMPS = '<p class="lg-t">Temps : attente depuis l\'arrivée sur le site · dessous, la situation face au délai de rappel.</p>';
    function ageLead(l) {
      var cr = creneauAcc(l);   // v97 : créneau choisi par le client
      if (cr) { var tn = tonCreneau(cr); return '<div class="age acr-' + tn + '" title="Rappel choisi par le client : ' + esc(plageCreneau(cr)) + '"><b>' + esc(hhMs(cr.deb)) + '</b><small>' + esc(tn === 'rouge' ? 'créneau manqué' : 'rappel ' + hhMs(cr.fin)) + '</small></div>'; }
      var a = attente(l);
      return '<div class="age ' + (a.cl === 'crit' ? 'r' : a.cl === 'warn' ? 'o' : 'v') + '" title="' + esc(a.titre) + '"><b>' + duree(a.m) + '</b><small>' + esc(a.sous) + '</small></div>';
    }
    function carteLead(l) {
      var g = suggestion(l), gere = manager(l.id_site), ch = S.choix && S.choix[l.id_lead];
      var act;
      if (!gere) act = '<button type="button" class="btn" data-a="open" data-id="' + l.id_lead + '">Ouvrir</button>';
      else if (libreService(l.id_site) && !ch) {   // v124 : libre-service, l'attribution passe au second plan
        act = '<div class="act-c">' + (chefVend(l.id_site) && !verrouAutre(l) ? '<button type="button" class="btn vr sm moi" data-a="prendre" data-id="' + l.id_lead + '" title="Le lead passe à votre nom, dans « Mes leads »">Je le prends</button>' : '')
          + '<button type="button" class="btn ghost sm moi" data-a="choix" data-id="' + l.id_lead + '" title="' + esc(g && g.id_user ? 'Suggestion : ' + propre(g.nom) + ', ' + raisonSugg(g, l) : 'Choisir le vendeur') + '">Attribuer…</button></div>';
        return carteHtml(l, act);
      }
      else if (ch || !(g && g.id_user)) act = '<div class="choix"><select id="sel-' + l.id_lead + '" aria-label="Vendeur">' + optionsVendeurs(l.id_site, null, g && g.id_user) + '</select><button type="button" class="btn pri" data-a="attribuer" data-id="' + l.id_lead + '">Attribuer</button>'
        + (g && g.id_user ? '<button type="button" class="btn ghost sm" data-a="choix" data-id="' + l.id_lead + '">Annuler</button>' : '') + '</div>';
      else act = '<div class="go"><button type="button" class="main" data-a="attribuer-sugg" data-id="' + l.id_lead + '">Attribuer à ' + esc(prenom(g.nom)) + '<small>' + esc(raisonSugg(g, l)) + '</small></button>'
        + '<button type="button" class="alt" data-a="choix" data-id="' + l.id_lead + '" title="Choisir un autre vendeur" aria-label="Choisir un autre vendeur">▾</button></div>';
      if (gere && chefVend(l.id_site) && !verrouAutre(l)) act = '<div class="act-c">' + act + '<button type="button" class="btn vr sm moi" data-a="prendre" data-id="' + l.id_lead + '" title="Le lead passe à votre nom, dans « Mes leads »">Je le prends</button></div>';
      return carteHtml(l, act);
    }
    function carteHtml(l, act) {
      var nA = autresDemandes(l);
      return '<div class="carte-l' + univCls(l) + '" data-a="open" data-id="' + l.id_lead + '" tabindex="0">' + ageLead(l)
        + '<div class="qui"><b>' + esc(nomLead(l)) + (sitePoste() == null ? ' <span class="lr-v">' + esc(siteNom(l.site)) + '</span>' : '') + pastilleAcc(l) + '</b>' + (qualifCourte(l) && vehiculeVague(l)
          ? '<p class="dq" title="' + esc(qualifCourte(l)) + '">' + esc(qualifCourte(l).length > 280 ? qualifCourte(l).slice(0, 279) + '…' : qualifCourte(l)) + '</p>'
          : '<p>' + esc(demandeDe(l)) + '</p>' + detailDe(l))
        + univTag(l) + '<span class="src">' + esc(l.source_libelle || l.source || 'Lead') + '</span>'
        + (l.par_plateau ? '<span class="src vr">Qualifié par la Vroom Team</span>' : '')
        + (nA ? '<span class="src warn" title="Même client (e-mail ou téléphone) sur ce site">+ ' + plural(nA, 'autre demande', 'autres demandes') + '</span>' : '') + '</div>'
        + act + '</div>';
    }
    function vuePool() {
      var sid = sitePoste();
      var ls = trierPool(libres(sid));
      var h = regleHtml(sid) + LEGENDE_TEMPS + '<div class="cartes">';
      if (!ls.length) h += '<div class="vide">Le Pool est vide : chaque lead a son vendeur.</div>';
      ls.slice(0, 150).forEach(function (l) { h += carteLead(l); });
      if (ls.length > 150) h += '<div class="vide">… et ' + (ls.length - 150) + ' autres.</div>';
      h += '</div>';
      var st = sid != null ? stockDu(sid) + (Number((siteInfo(sid) || {}).archives) || 0) : 0;
      if (st && manager(sid)) h += '<div class="stock-l"><span>' + plural(st, 'lead ouvert', 'leads ouverts') + ' depuis plus de 24 h faussent les délais du site.</span><button type="button" class="btn" data-a="solder" data-id="' + sid + '">Solder le stock</button></div>';
      return h + equipeHtml(sid);
    }
    function groupesSouffrance(sid) {
      var g = {};
      bloques(sid).forEach(function (l) {
        var k = l.id_user_attribue + '|' + l.id_site;
        (g[k] = g[k] || { uid: l.id_user_attribue, site: l.id_site, nom: propre(l.vendeur_nom || 'Vendeur'), ls: [] }).ls.push(l);
      });
      return Object.keys(g).map(function (k) {
        var x = g[k];
        x.ls.sort(function (a, b) { return ts(a.attribue_le || a.arrive_le) - ts(b.attribue_le || b.arrive_le); });
        x.vieux = Math.max.apply(null, x.ls.map(function (l) { return mins(l.attribue_le || arrive(l)); }));
        x.appels = x.ls.reduce(function (a, l) { return a + (l.tentatives || 0); }, 0);
        return x;
      }).sort(function (a, b) { return (b.ls.length - a.ls.length) || (b.vieux - a.vieux); });
    }
    function vueBloques() {
      var sid = sitePoste();
      var gs = groupesSouffrance(sid);
      if (!gs.length) return '<div class="vide">Aucun lead en souffrance : chaque vendeur traite les siens dans le délai.</div>';
      var h = '';
      gs.forEach(function (x) {
        var ini = x.nom.split(/\s+/).filter(Boolean).slice(0, 2).map(function (s) { return s[0]; }).join('').toUpperCase();
        var gere = manager(x.site), ids = x.ls.map(function (l) { return l.id_lead; }).join(',');
        h += '<section class="vend"><header class="vend-h"><span class="av' + (x.vieux >= 1440 ? '' : ' o') + '">' + esc(ini) + '</span>'
          + '<div class="nm"><b>' + esc(x.nom) + (sitePoste() == null ? ' <span class="lr-v">' + esc(siteNom((siteInfo(x.site) || {}).site)) + '</span>' : '') + '</b>'
          + '<span><em>' + plural(x.ls.length, 'lead en souffrance', 'leads en souffrance') + '</em> · le plus ancien depuis ' + duree(x.vieux) + ' · ' + (x.appels ? plural(x.appels, 'appel sans réponse', 'appels sans réponse') : 'aucun appel') + prevenuHtml(x) + '</span></div>'
          + (gere ? '<div class="acts"><button type="button" class="btn" data-a="prevenir" data-id="' + x.uid + '|' + ids + '">Prévenir</button><button type="button" class="btn pri" data-a="tout-reattr" data-id="' + x.uid + '|' + x.site + '|' + ids + '">Tout réattribuer…</button></div>' : '')
          + '</header><div class="ls">';
        x.ls.forEach(function (l) {
          var m = mins(l.attribue_le || arrive(l));
          var sous = l.tentatives ? plural(l.tentatives, 'essai') : niveau(l) === 'crit' && m < 1440 ? 'hors délai' : 'sans appel';
          h += '<div class="l" data-a="open" data-id="' + l.id_lead + '" tabindex="0"><div class="d">' + duree(m) + '<small>' + sous + '</small></div>'
            + '<div class="qui"><b>' + esc(nomLead(l)) + '</b><p>' + esc(demandeDe(l)) + ' · ' + esc(l.source_libelle || l.source || 'Lead') + '</p></div>'
            + (gere ? '<button type="button" class="lien-r" data-a="open" data-id="' + l.id_lead + '">Réattribuer ›</button>' : '') + '</div>';
        });
        h += '</div></section>';
      });
      return h + '<p class="foot">En souffrance : pris sans appel depuis plus de 20 min, délai dépassé, gardé plus de 24 h, ou trois essais sans joindre le client.</p>';
    }
    function prevenir(v) {
      var p = String(v).split('|'), uid = Number(p[0]), ids = (p[1] || '').split(',').map(Number).filter(Boolean);
      return geste(async function () {
        var r = await rpc('poste_prevenir_vendeur', { p_id_user: uid, p_ids: ids });
        if (r && r.ok === false) { toast(r.motif || 'Impossible de prévenir ce vendeur.', true); return; }
        // v143 : en plus de la notification One Data, un e-mail part depuis la
        // boîte du chef (préparé par la base, envoyé par email-send) et une
        // notification arrive sur le téléphone si l'appli est installée.
        // v144 : l'envoi est déclenché par la base (envoi_serveur) ; le module
        // ne l'appelle plus que pour une base qui ne le ferait pas.
        var mailOk = !!(r && r.email_id && r.envoi_serveur);
        if (r && r.email_id && !r.envoi_serveur) {
          try { var se = await sb.functions.invoke('email-send', { body: { email_id: r.email_id } }); mailOk = !se.error; } catch (e) { mailOk = false; }
        }
        var canaux = ['notification One Data'];
        if (mailOk) canaux.push('e-mail');
        if (r && r.push) canaux.push('téléphone');
        toast(nomVendeur(uid) + ' est prévenu (' + canaux.join(', ') + ') : ' + plural((r && r.leads) || ids.length, 'lead en souffrance', 'leads en souffrance') + '.'
          + (r && r.email_id && !mailOk ? ' L\'e-mail n\'a pas pu partir.' : r && r.email_motif === 'boite_chef_absente' ? ' Pas d\'e-mail : branchez votre boîte mail dans One Data.' : ''), !!(r && r.email_id && !mailOk));
        try { await chargerPrevenus(); render(); } catch (e) {}   // v145 : l'envoi apparaît aussitôt sur le vendeur
      });
    }
    function modalToutReattr(v) {
      var p = String(v).split('|'), uid = p[0], site = p[1], ids = p[2];
      var n = ids.split(',').filter(Boolean).length;
      ouvrirModal('<div class="mb-h"><div><h2>Réattribuer les ' + plural(n, 'lead', 'leads') + ' de ' + esc(nomVendeur(uid)) + '</h2><p>Ils partent tous chez le même collègue, ou retournent dans le Pool.</p></div><button type="button" class="x" data-a="modal-close" aria-label="Fermer">' + X_SVG + '</button></div>'
        + '<div class="mb-b"><label class="opt"><input type="radio" name="tr" value="pool" checked><span><b>Les rendre au Pool</b><small>Libres pour tous les vendeurs du site.</small></span></label>'
        + '<label class="opt"><input type="radio" name="tr" value="vend"><span><b>Les confier à un collègue</b><small><select id="tr-vend">' + optionsVendeurs(site, uid) + '</select></small></span></label></div>'
        + '<div class="mb-f"><button type="button" class="btn ghost" data-a="modal-close">Annuler</button><button type="button" class="btn pri" data-a="tout-reattr-ok" data-id="' + esc(ids) + '">Réattribuer</button></div>');
    }
    function toutReattrOk(ids) {
      var mode = ($modal.querySelector('input[name="tr"]:checked') || {}).value, vend = ($modal.querySelector('#tr-vend') || {}).value;
      var liste = String(ids).split(',').map(Number).filter(Boolean);
      return geste(async function () {
        var ok = 0;
        for (var i = 0; i < liste.length; i++) {
          try {
            if (mode === 'vend' && vend) await rpc('poste_attribuer', { p_id_lead: liste[i], p_id_user: Number(vend) });
            else await rpc('poste_rendre', { p_id_lead: liste[i], p_motif: 'en souffrance' });
            ok++;
          } catch (e) {}
        }
        fermerModal(); S.suggKey = null;
        apres(plural(ok, 'lead réattribué', 'leads réattribués') + (mode === 'vend' && vend ? ' à ' + nomVendeur(vend) : ' au Pool') + '.', true);
      });
    }
    function attribuerSugg(id) {
      var l = leadDe(id), g = suggestion(l);
      if (!g || !g.id_user) return;
      return geste(async function () {
        await rpc('poste_attribuer', { p_id_lead: Number(id), p_id_user: Number(g.id_user) });
        S.suggKey = null;
        apres(nomLead(l) + ' attribué à ' + propre(g.nom) + '.', true);
      });
    }
    function equipeHtml(sid) {
      if (sid == null) {
        var cartes = sitesStats().map(function (s) {
          var pool = libres(s.id_site), hd = pool.filter(function (l) { return niveau(l) === 'crit'; }).length;
          return { s: s, pool: pool.length, hd: hd, ret: retardsEquipe(s.id_site), vend: S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_site) === Number(s.id_site); }).length };
        }).filter(function (c) { return c.pool || c.vend || c.s.n7; })
          .sort(function (a, b) { return (b.hd + b.ret) - (a.hd + a.ret) || b.pool - a.pool; });
        if (!cartes.length) return '';
        return '<h3 class="sec-t">Les sites</h3><div class="team">' + cartes.map(function (c) {
          return '<button type="button" class="mate" data-a="perim" data-id="' + c.s.id_site + '"><span class="nm">' + esc(siteNom(c.s.site))
            + (c.hd + c.ret ? '<span class="pill crit">' + (c.hd + c.ret) + ' en retard</span>' : '<span class="pill ok">à jour</span>') + '</span>'
            + '<span class="st"><span><b>' + c.pool + '</b>dans le Pool</span><span><b>' + c.vend + '</b>chez les vendeurs</span></span>'
            + '<span class="mate-lg">1er contact médian, 30 j : ' + (c.s.d30_min != null ? dureeMes(c.s.d30_min) : '—') + '</span></button>';
        }).join('') + '</div>';
      }
      var vs = porteursDu(sid).map(function (v) {   // v124 : mêmes porteurs et même « en souffrance » que l'onglet
        var ls = S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_site) === Number(sid) && Number(l.id_user_attribue) === Number(v.id_user); });
        var vieux = ls.reduce(function (a, l) { return Math.max(a, mins(arrive(l))); }, 0), ret = souffranceDe(v.id_user, sid);
        return { v: v, n: ls.length, ret: ret, vieux: vieux, critV: ls.some(function (l) { return niveau(l) === 'crit' || niveau(l) === 'stock'; }) };
      });
      var actifs = vs.filter(function (x) { return x.n || x.v.contacts_jour || x.v.pris_jour; })
        .sort(function (a, b) { return (b.ret - a.ret) || (b.n - a.n); });
      var autres = vs.filter(function (x) { return actifs.indexOf(x) === -1; });
      var carte = function (x) {
        return '<button type="button" class="mate" data-a="cell" data-id="' + x.v.id_user + '|tous"><span class="nm">' + esc(x.v.moi ? 'Vous' : propre(x.v.nom)) + (x.v.equipe || x.v.moi ? '' : ' <small class="mate-ae">autre équipe</small>')
          + (x.ret ? '<span class="pill crit">' + x.ret + ' en souffrance</span>' : '<span class="pill ok">à jour</span>') + '</span>'
          + '<span class="st"><span><b>' + x.n + '</b>en cours</span><span><b class="' + (x.critV ? 't-crit' : '') + '">' + (x.n ? duree(x.vieux) : '—') + '</b>plus ancien</span></span>'
          + '<span class="mate-lg">' + plural(x.v.contacts_jour || 0, 'premier contact', 'premiers contacts') + ' · ' + (x.v.pris_jour || 0) + ' pris aujourd\'hui' + (x.v.exclu ? ' · écarté du tour de rôle' : '') + '</span></button>';
      };
      var h = '<h3 class="sec-t">L\'équipe</h3>';
      if (!actifs.length && !autres.length) return h + '<div class="empty">Aucun vendeur rattaché à ce site.</div>';
      h += '<div class="team">' + actifs.map(carte).join('') + (S.autresVendeurs ? autres.map(carte).join('') : '') + '</div>';
      if (autres.length) h += '<button type="button" class="btn ghost sm" data-a="autres-vendeurs">' + (S.autresVendeurs ? 'Masquer' : 'Afficher') + ' les ' + plural(autres.length, 'autre vendeur', 'autres vendeurs') + ', sans lead en cours</button>';
      return h;
    }

    // ── Lignes ────────────────────────────────────────────────────────────
    function ligneLead(l, opt2) {
      opt2 = opt2 || {};
      var a = '';
      if (opt2.action === 'attribuer') a = '<button type="button" class="btn sm pri" data-a="open" data-id="' + l.id_lead + '">' + (l.id_user_attribue ? 'Réattribuer' : 'Attribuer') + '</button>';
      else if (opt2.action === 'voir') a = '<button type="button" class="btn sm" data-a="open" data-id="' + l.id_lead + '">Ouvrir</button>';
      else if (verrouAutre(l)) a = '<span class="resa-l">Réservé par ' + esc(propre(l.verrou_nom || 'un collègue')) + '<br>jusqu\'à ' + hh(l.verrou_jusqu) + '</span>';
      else if (l.zone === 'piscine') a = '<button type="button" class="btn pri" data-a="prendre" data-id="' + l.id_lead + '">Prendre</button>';
      else a = '<button type="button" class="btn" data-a="open" data-id="' + l.id_lead + '">Ouvrir</button>';
      var qui = opt2.qui && l.vendeur_nom ? ' · chez ' + propre(l.vendeur_nom) : '';
      var gauche = l.zone === 'plateau'
        ? '<span class="tm neutre"><b>' + duree(mins(l.recu_le)) + '</b><small>au plateau · ' + esc(l.statut_bacs || '') + '</small></span>'
        : creneauAcc(l) ? tmCreneau(l)
        : mins(arrive(l)) >= 1440 ? '<span class="tm crit"><b>' + duree(mins(arrive(l))) + '</b><small>arrivé le ' + jour(arrive(l)) + '</small></span>'
        : tmO(arrive(l), slaDe(l), (S.depuis === 'bacs' ? 'depuis la réception' : 'sur le site') + ' · SLA ' + slaTxt(slaDe(l)));
      return '<div class="lr' + (verrouAutre(l) ? ' resa' : '') + univCls(l) + '" data-a="open" data-id="' + l.id_lead + '" tabindex="0">'
        + '<div>' + gauche + '</div>'
        + '<div><span class="lr-n">' + esc(nomLead(l)) + '</span>' + pastilleAcc(l) + ' <span class="lr-v">' + esc(siteNom(l.site) + qui) + '</span><p class="lr-d">' + esc(demandeDe(l)) + '</p>' + detailDe(l) + '<div class="tags">' + tagsLead(l) + '</div></div>'
        + '<div class="lr-a">' + a + '</div></div>';
    }

    // ── Vues : vendeur ────────────────────────────────────────────────────
    function vueAFaire() {
      var ls = mesLeads();
      var h = '<div class="ph"><div><h2>À faire maintenant</h2><p>Dans l\'ordre où il faut le faire : vos leads d\'abord, le plus pressé en tête, puis les relances de campagne.</p></div></div><div class="list">';
      if (!ls.length && !(S.mesSollis || []).length) h += '<div class="empty">Rien en attente. Prenez un lead dans le Pool du site.</div>';
      ls.forEach(function (l) {
        var verbe = __lmPeutAppeler() ? (l.tentatives ? 'Rappeler' : 'Appeler') : (l.tentatives ? 'Relancer' : 'Traiter');
        var sous = l.tentatives ? 'tentative ' + (l.tentatives + 1) + ' sur 3' : 'premier contact';
        var why = l.par_plateau ? 'Qualifié par ' + (l.transfere_par_nom ? propre(l.transfere_par_nom) + ' (Vroom Team)' : 'la Vroom Team') + (l.qualification ? ' : ' + l.qualification : '')
          : l.attribue_par_nom ? 'Attribué par ' + propre(l.attribue_par_nom) + (l.attribue_le ? ' il y a ' + duree(mins(l.attribue_le)) : '')
          : l.tentatives ? 'Pas joint ×' + l.tentatives + (l.rappel_le ? ' · ' + texteRappel(l) : ', dernier essai ' + quand(l.dernier_essai)) : (l.message ? String(l.message).replace(/^\[[^\]]*\]\s*/, '').slice(0, 140) : (l.source_libelle || ''));
        var gauche = (l.rappel_le || creneauAcc(l)) ? tmRappel(l) : mins(arrive(l)) >= 1440 ? '<span class="tm crit"><b>' + duree(mins(arrive(l))) + '</b><small>arrivé le ' + jour(arrive(l)) + '</small></span>' : tmO(arrive(l), slaDe(l), 'depuis l\'arrivée · SLA ' + slaTxt(slaDe(l)));
        h += '<div class="todo" data-a="open" data-id="' + l.id_lead + '" tabindex="0"><div class="todo-v">' + verbe + '<small>' + sous + '</small></div>'
          + '<div><span class="lr-n">' + esc(nomLead(l)) + '</span>' + pastilleAcc(l) + ' <span class="lr-v">' + esc(demandeDe(l)) + '</span><p class="why">' + esc(why) + '</p><div class="tags">' + tagsLead(l) + '</div></div>'
          + '<div>' + gauche + '</div></div>';
      });
      (S.mesSollis || []).slice(0, 60).forEach(function (t) {
        h += '<div class="todo" data-a="fiche" data-id="' + esc(t.id_client) + '" tabindex="0"><div class="todo-v">Relancer<small>campagne</small></div>'
          + '<div><span class="lr-n">' + esc(propre(t.client_nom)) + '</span><p class="why">' + esc(siteNom(t.nom_site)) + '</p><div class="tags"><span class="tag camp">' + esc(t.campagne) + '</span></div></div>'
          + '<div><span class="tm ' + (t.anciennete_j >= 3 ? 'warn' : 'ok') + '"><b>' + (t.anciennete_j ? plural(t.anciennete_j, 'jour') : 'aujourd\'hui') + '</b><small>depuis le lancement</small></span></div></div>';
      });
      h += '</div>';
      var arch = Number((S.stats || {}).mes_archives) || 0;
      if (arch) h += '<p class="foot">' + (arch > 1 ? arch + ' autres leads vous sont encore attribués' : 'Un autre lead vous est encore attribué') + ', reçu' + (arch > 1 ? 's' : '') + ' il y a plus de ' + ((S.stats && S.stats.arriere_jours) || 30) + ' jours. Ils ne sont plus à appeler en priorité : votre chef des ventes les solde.</p>';
      return h;
    }
    function vuePiscineVendeur() {
      var ls = trierPool(piscine(null), function (a, b) { return (slaDe(a) - minsO(arrive(a))) - (slaDe(b) - minsO(arrive(b))); });
      var h = '<div class="ph"><div><h2>' + esc(poolNom()) + '</h2><p>Libre-service : premier arrivé, premier servi. Prendre met le lead à votre nom ; s\'il ne vous concerne pas, rendez-le au Pool.<br><b>' + esc(texteRetour()) + '</b></p></div></div><div class="list">';
      if (!ls.length) h += '<div class="empty">Le Pool est vide.</div>';
      ls.forEach(function (l) { h += ligneLead(l); });
      return h + '</div>';
    }
    function ligneCamp(t, actions, cliquable) {
      var x = (S.campInfos || {})[t.id_rapport] || null, inf = (x && x.infos) || {};
      var dt = function (d) { if (!d) return ''; var p = String(d).slice(0, 10).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; };
      var nb = function (n) { return Number(n).toLocaleString('fr-FR'); };
      var gauche;
      if (x && x.priorite != null) {
        var sc = Number(x.priorite);
        gauche = '<div class="cp-prio ' + (sc >= 45 ? 'haut' : sc >= 25 ? 'moy' : 'bas') + '" title="Indice de priorité sur 100">' + sc + '<small>PRIO</small></div>';
      } else {
        gauche = '<span class="tm ' + (t.anciennete_j >= 3 ? 'warn' : 'ok') + '"><b>' + (t.anciennete_j ? plural(t.anciennete_j, 'jour') : 'aujourd\'hui') + '</b><small>depuis le lancement</small></span>';
      }
      var vehs = ((x && x.vehicules) || []).map(function (v) {
        var mod = [String(v.marque || '').toUpperCase() === 'LEXUS' ? 'Lexus' : (v.marque || ''), v.modele || ''].filter(Boolean).join(' ') || 'Véhicule';
        var an = v.pmec ? (v.pmec_estimee ? '≈ ' : '') + String(v.pmec).slice(0, 4) : '';
        var bits = [v.immat, an, v.km ? nb(v.km) + ' km' : ''].filter(Boolean);
        var pass = v.dernier_passage ? (v.nb_passages ? plural(Number(v.nb_passages), 'passage') + ' atelier depuis 01/2025, dernier le ' : 'dernier passage atelier le ') + dt(v.dernier_passage) : 'pas de passage atelier connu';
        return '<div class="cp-veh"><b>' + esc(mod) + '</b>' + (bits.length ? ' · ' + esc(bits.join(' · ')) : '') + ' · ' + esc(pass) + '</div>';
      }).join('');
      var rais = ((x && x.raisons) || []).map(function (r) {
        var cls = /^Commande|achat récent/.test(r) ? ' vigil' : /^Simulation|^Affaire ouverte|renouvellement/.test(r) ? ' fort' : '';
        return '<span class="cp-r' + cls + '">' + esc(r) + '</span>';
      }).join('');
      var coord = [inf.a_mobile ? 'mobile' : '', inf.a_fixe ? 'fixe' : '', inf.a_email ? 'e-mail' : ''].filter(Boolean);
      var lieu = [siteNom(t.nom_site), [inf.code_postal, t.ville || inf.ville].filter(Boolean).join(' ')].filter(Boolean).join(' · ');
      var dejaSimu = ((x && x.raisons) || []).some(function (r) { return /^Simulation/.test(r); });
      var faits = [inf.simulation_bacs && !dejaSimu ? 'Simulation BACS le ' + dt(inf.simulation_bacs) : '', inf.ca_atelier_6m ? nb(Math.round(Number(inf.ca_atelier_6m))) + ' € HT d\'atelier sur 6 mois' : '',
                   coord.length ? 'Joignable par ' + coord.join(', ') : 'Aucune coordonnée'].filter(Boolean).join(' · ');
      return '<div class="lr cp-l"' + (cliquable ? ' data-a="' + (cliquable === true ? 'fiche' : cliquable) + '" data-id="' + esc(cliquable === true ? t.id_client : t.id_rapport) + '"' : '') + ' tabindex="0"><div>' + gauche + '</div>'
        + '<div><span class="lr-n">' + esc(propre(t.client_nom)) + '</span>' + (inf.segment === 'pro' ? ' <span class="tag">PRO</span>' : '') + prismeBadge(inf) + '<p class="lr-d">' + esc(lieu) + '</p>'
        + vehs + prismeLigne(inf) + (rais ? '<div class="cp-rs">' + rais + '</div>' : '') + (x ? '<p class="cp-f">' + esc(faits) + '</p>' : '') + '</div>'
        + '<div class="lr-a">' + actions + '</div></div>';
    }

    function campInfo(t) { return (S.campInfos || {})[t.id_rapport] || null; }
    function campModele(t) {
      var x = campInfo(t), v = x && x.vehicules && x.vehicules[0];
      if (!v || !v.modele) return '';
      var m = String(v.marque || '').toLowerCase();
      return (m ? m.charAt(0).toUpperCase() + m.slice(1) + ' ' : '') + v.modele;
    }
    // v129 : PRISME by One Data (logo = le « O » de One Data)
    function prismeSvg(t) {
      return '<svg width="' + Math.round(t * 1.3) + '" height="' + t + '" viewBox="0 0 42 32" aria-hidden="true" style="flex:none"><path d="M1 16 L7.5 16" stroke="#7a9cc4" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="7.5" fill="none" stroke="#32AFA4" stroke-width="4.4"/><circle cx="16" cy="16" r="7.5" fill="none" stroke="#F8BA36" stroke-width="4.4" stroke-dasharray="11.78 35.34"/><path d="M25.5 13.2 L41 7" stroke="#2a5ea9" stroke-width="2" stroke-linecap="round"/><path d="M26 16 L41 16" stroke="#53bda7" stroke-width="2" stroke-linecap="round"/><path d="M25.5 18.8 L41 25" stroke="#fac055" stroke-width="2" stroke-linecap="round"/></svg>';
    }
    function prismeTop(inf) { var d = Number((inf || {}).prisme_decile); return d >= 1 && d <= 3 ? d * 10 : 0; }
    function prismeBadge(inf) { var top = prismeTop(inf); return top ? ' <span class="cp-pr" title="Signalé par PRISME by One Data">' + prismeSvg(12) + 'PRISME · top ' + top + ' %</span>' : ''; }
    function prismeLigne(inf) {
      var top = prismeTop(inf); if (!top) return '';
      return '<div class="cp-prl">' + prismeSvg(16) + '<div><b>PRISME by One Data</b> : parmi les ' + top + ' % de clients du groupe les plus susceptibles d\'acheter un véhicule dans les 6 mois'
        + (inf.prisme_profil ? ' · profil « ' + esc(inf.prisme_profil) + ' »' : '') + (inf.prisme_moment ? ' · ' + esc(inf.prisme_moment) : '') + '.</div></div>';
    }
    function campPasse(t) {
      var f = S.cf || {}, x = campInfo(t), inf = (x && x.infos) || {}, rs = (x && x.raisons) || [], vs = (x && x.vehicules) || [];
      if (f.mod && campModele(t) !== f.mod) return false;
      if (f.q) {
        var q = f.q.toLowerCase().trim(), qi = q.replace(/[\s-]/g, '');
        var h = [t.client_nom, t.ville, inf.ville, inf.code_postal].concat(vs.map(function (v) { return (v.modele || '') + ' ' + (v.immat || ''); })).join(' ').toLowerCase();
        var im = vs.map(function (v) { return String(v.immat || '').replace(/-/g, '').toLowerCase(); }).join(' ');
        if (h.indexOf(q) < 0 && !(qi.length >= 3 && im.indexOf(qi) >= 0)) return false;
      }
      var a = function (re) { return rs.some(function (r) { return re.test(r); }); };
      switch (f.flt) {
        case 'simu': return a(/^Simulation/);
        case 'affaire': return a(/^Affaire ouverte/);
        case 'reno': return a(/renouvellement/);
        case 'km': return vs.some(function (v) { return Number(v.km) >= 100000; });
        case 'atelier': return !!inf.dernier_passage && (Date.now() - new Date(inf.dernier_passage)) / 86400000 <= 90;
        case 'mobile': return !!inf.a_mobile;
        case 'sans': return !a(/^Commande|achat récent/);
        case 'prisme': return !!prismeTop(inf);
      }
      return true;
    }
    function campBlocs() {
      var libres = S.campLibres || [], noms = [], h = '', mesStats = S.campMes || S.campagnes || [];
      mesStats.forEach(function (c) { if (noms.indexOf(c.campagne) < 0) noms.push(c.campagne); });
      libres.forEach(function (t) { if (noms.indexOf(t.campagne) < 0) noms.push(t.campagne); });
      if (!noms.length) return '<div class="empty">Aucune campagne en cours sur votre site ces 90 derniers jours.</div>';
      var prio = function (t) { var x = campInfo(t); return x && x.priorite != null ? Number(x.priorite) : -1; };
      var sel = campChoisie(noms);
      noms.filter(function (nom) { return nom === sel; }).forEach(function (nom) {
        var c = mesStats.find(function (x) { return x.campagne === nom; }) || {};
        var tot = (S.campTot || []).find(function (x) { return x.campagne === nom; }) || {};
        var toutesMiennes = (S.mesSollis || []).filter(function (t) { return t.campagne === nom; });
        var toutesDispo = libres.filter(function (t) { return t.campagne === nom; });
        var n = Number(tot.nb_sollicitations) || (toutesDispo.length + (Number(c.nb_sollicitations) || 0));
        var tr = Number(tot.nb_traitees) || 0, pris = Math.max(0, n - toutesDispo.length), pct = n ? Math.round(100 * tr / n) : 0;
        var k = function (val, lib, cls) { return '<div class="cp-k' + (cls ? ' ' + cls : '') + '"><b>' + val + '</b><small>' + lib + '</small></div>'; };
        var av = (S.campAv || {})[nom];
        var kpis;
        if (av) {
          // v134 : mêmes indicateurs que l'avancement de l'outil de relance (URL)
          n = Number(av.clients) || n; tr = Number(av.traites) || 0; pct = n ? Math.round(100 * tr / n) : 0;
          var mes = S.comme ? (Number(c.nb_sollicitations) || 0) : Number(av.mes_clients) || 0;
          kpis = k(toutesDispo.length, 'à prendre', toutesDispo.length ? 'alerte' : '')
            + k(Number(av.sans_resultat) || 0, 'pris, sans résultat noté', Number(av.sans_resultat) ? 'alerte' : '')
            + k(tr + ' <span class="cp-kp">' + pct + ' %</span>', 'traités')
            + k(Number(av.rdv) || 0, 'RDV pris', Number(av.rdv) ? 'ok' : '')
            + k(Number(av.rappeler) || 0, 'à rappeler')
            + k(Number(av.messagerie) || 0, 'messagerie')
            + k(Number(av.sans_suite) || 0, 'sans suite')
            + k(Number(av.commandes) || 0, 'commandes après relance', Number(av.commandes) ? 'ok' : '')
            + k(Number(av.relances) || 0, 'relances effectuées')
            + k(mes, 'mes clients');
        } else {
          kpis = k(toutesDispo.length, 'à prendre', toutesDispo.length ? 'alerte' : '') + k(pris, 'pris par l\'équipe') + k(tr, 'traités')
            + k(Number(tot.nb_propales) || 0, 'propositions') + k((Number(tot.nb_bdc) || 0), 'commandes', Number(tot.nb_bdc) ? 'ok' : '')
            + k((Number(c.nb_sollicitations) || 0) + (Number(c.nb_traitees) ? ' · ' + c.nb_traitees + ' traités' : ''), 'mes clients');
        }
        h += '<div class="sub">'
          + '<div class="cp-kpis">' + kpis + '</div>'
          + '<div class="cp-av"><span class="bar' + (pct < 40 ? ' low' : '') + '"><i style="width:' + pct + '%"></i></span><span>' + pct + ' % de la campagne traitée · ' + plural(n, 'client') + ' au total</span></div>';
        var cibles = toutesMiennes.filter(campPasse).sort(function (a, b) { return prio(b) - prio(a); });
        var dispo = toutesDispo.filter(campPasse).sort(function (a, b) { return prio(b) - prio(a) || Number(a.id_rapport) - Number(b.id_rapport); });
        var filtre = (S.cf.q || S.cf.mod || S.cf.flt);
        if (toutesMiennes.length) {
          h += '<h4 class="camp-st">À relancer par vous' + (filtre ? ' · ' + cibles.length + ' sur ' + toutesMiennes.length : '') + '</h4><div class="list">';
          if (!cibles.length) h += '<div class="empty">Aucun de vos clients ne correspond aux filtres.</div>';
          cibles.slice(0, 80).forEach(function (t) {
            var ech = echeanceTxt(t.id_rapport);
            h += ligneCamp(t, (ech ? '<span class="cp-ech' + (ech.urgent ? ' urg' : '') + '">' + esc(ech.txt) + '</span>' : '')
              + '<button type="button" class="btn pri" data-a="camp-traiter" data-id="' + esc(t.id_rapport) + '">Traiter</button>', 'camp-traiter');
          });
          h += '</div>';
        }
        h += '<h4 class="camp-st">À prendre' + (filtre ? ' · ' + dispo.length + ' sur ' + toutesDispo.length : '') + '</h4><div class="list">';
        if (!toutesDispo.length) h += '<div class="empty">Tous les clients de cette campagne ont été pris.</div>';
        else if (!dispo.length) h += '<div class="empty">Aucun client à prendre ne correspond aux filtres.</div>';
        dispo.slice(0, 150).forEach(function (t) {
          h += ligneCamp(t, '<button type="button" class="btn pri" data-a="camp-prendre" data-id="' + esc(t.id_rapport) + '">Je prends</button>', false);
        });
        h += '</div></div>';
      });
      return h;
    }
    function campMajListe() { var z = root.querySelector('#cp-zone'); if (z) z.innerHTML = campBlocs(); }
    // v129 : une campagne à la fois — liste des campagnes et campagne choisie
    function campNoms() {
      var noms = [];
      (S.campMes || S.campagnes || []).forEach(function (c) { if (noms.indexOf(c.campagne) < 0) noms.push(c.campagne); });
      (S.campLibres || []).forEach(function (t) { if (noms.indexOf(t.campagne) < 0) noms.push(t.campagne); });
      return noms;
    }
    function campChoisie(noms) {
      noms = noms || campNoms();
      if (!S.campSel) { try { S.campSel = FW.localStorage.getItem('lmtc-camp') || null; } catch (e) { S.campSel = null; } }
      if (S.campSel && noms.indexOf(S.campSel) >= 0) return S.campSel;
      // par défaut : la campagne qui a le plus de clients à prendre, sinon la plus récente (en tête de liste)
      var best = noms[0], n = -1;
      noms.forEach(function (nom) {
        var d = (S.campLibres || []).filter(function (t) { return t.campagne === nom; }).length
              + (S.mesSollis || []).filter(function (t) { return t.campagne === nom; }).length;
        if (d > n) { n = d; best = nom; }
      });
      return best;
    }
    function campOnglets(noms) {
      var sel = campChoisie(noms);
      return '<div class="cp-tabs" role="tablist">' + noms.map(function (nom) {
        var tot = (S.campTot || []).find(function (x) { return x.campagne === nom; }) || {};
        var dispo = (S.campLibres || []).filter(function (t) { return t.campagne === nom; }).length;
        var miens = (S.mesSollis || []).filter(function (t) { return t.campagne === nom; }).length;
        var av = (S.campAv || {})[nom];
        var n = av ? Number(av.clients) || 0 : Number(tot.nb_sollicitations) || 0, tr = av ? Number(av.traites) || 0 : Number(tot.nb_traitees) || 0, pct = n ? Math.round(100 * tr / n) : 0;
        var bits = [dispo ? 'à prendre' : 'tout est pris', miens ? miens + ' à vous' : '', n ? pct + ' % traités' : ''].filter(Boolean).join(' · ');
        // pastille = reste à prendre, même pastille verte que l'onglet Campagnes et la barre de navigation
        return '<button type="button" role="tab" aria-selected="' + (nom === sel) + '" class="cp-tab' + (nom === sel ? ' on' : '') + '" data-a="cp-camp" data-id="' + esc(nom) + '"'
          + ' title="' + esc(nom + ' : ' + (dispo ? plural(dispo, 'client') + ' à prendre' : 'tous les clients ont été pris')) + '">'
          + '<span class="cp-tt"><b>' + esc(nom) + '</b>' + (dispo ? '<span class="cp-pa">' + dispo + '</span>' : '') + '</span><small>' + esc(bits) + '</small></button>';
      }).join('') + '</div>';
    }
    function vueCampagnesVendeur() {
      var h = '<div class="ph"><div><h2>Mes campagnes</h2><p>Libre-service, comme le Pool : prenez un client à relancer, il passe à votre nom. Appelez-le et enregistrez le résultat : la relance est alors comptée comme traitée. S\'il ne vous concerne pas, rendez-le.<br><b>Un client pris et non traité dans l\'heure revient automatiquement à l\'équipe.</b></p></div></div>';
      if (!S.campagnes) return h + '<div class="empty">Chargement des campagnes…</div>';
      return h + campCorps();
    }
    function campCorps() {
      var h = '';
      var noms = campNoms(), sel = noms.length ? campChoisie(noms) : null;
      if (noms.length) h += campOnglets(noms);
      var tous = (S.campLibres || []).concat(S.mesSollis || []).filter(function (t) { return t.campagne === sel; }), mods = [];
      tous.forEach(function (t) { var m = campModele(t); if (m && mods.indexOf(m) < 0) mods.push(m); });
      var avecPrisme = tous.some(function (t) { return !!prismeTop((campInfo(t) || {}).infos); });
      mods.sort();
      var f = S.cf, opt = function (v, l, cur) { return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(l) + '</option>'; };
      if (tous.length) {
        h += '<div class="cp-flt"><input type="search" data-x="cp-q" placeholder="Nom, ville, immatriculation…" value="' + esc(f.q) + '" autocomplete="off">'
          + '<select data-x="cp-mod">' + opt('', 'Tous les modèles', f.mod) + mods.map(function (m) { return opt(m, m, f.mod); }).join('') + '</select>'
          + '<select data-x="cp-flt">' + opt('', 'Tous les clients', f.flt) + opt('simu', 'Simulation BACS sans commande', f.flt) + opt('affaire', 'Affaire ouverte dans BACS', f.flt) + opt('reno', 'Fenêtre de renouvellement', f.flt)
          + opt('km', '100 000 km et plus', f.flt) + opt('atelier', 'Passé à l\'atelier depuis 90 jours', f.flt) + opt('mobile', 'Joignable sur mobile', f.flt) + opt('sans', 'Sans commande ni achat récent', f.flt)
          + (avecPrisme || f.flt === 'prisme' ? opt('prisme', 'PRISME : top 30 %', f.flt) : '') + '</select>'
          + ((f.q || f.mod || f.flt) ? '<button type="button" class="btn ghost sm" data-a="cp-raz">Effacer les filtres</button>' : '') + '</div>';
      }
      return h + '<div id="cp-zone">' + campBlocs() + '</div>';
    }

    async function campagneGeste(fn, id, okMsg) {
      var ok = false;
      try {
        var r = await rpc(fn, { p_id_rapport: Number(id) }) || {};
        if (r.ok === false) toast(r.motif ? r.motif.charAt(0).toUpperCase() + r.motif.slice(1) + '.' : 'Action impossible.', true);
        else { toast(okMsg); ok = true; }
      } catch (e) { toast(messageErreur(e), true); }
      if (fn === 'campagne_rendre' && S.cdr) fermerTout();
      await chargerCampagnes(); render();
      if (ok && fn === 'campagne_prendre') await campOuvrir(id);
    }

    // ── v118 : panneau de traitement d'un client de campagne ──────────────
    var CD_RES = [['rdv', 'RDV pris', 'ok'], ['rappeler', 'À rappeler', ''], ['messagerie', 'Messagerie', ''],
                  ['pas_interesse', 'Pas intéressé', 'neg'], ['deja_equipe', 'Déjà équipé', 'neg'], ['ne_plus_appeler', 'Ne plus appeler', 'neg']];
    function cdDate(d) { var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
    async function campOuvrir(id) {
      var t = (S.mesSollis || []).find(function (x) { return Number(x.id_rapport) === Number(id); });
      if (!t) { toast('Ce client n\'est plus dans vos relances.', true); return; }
      fermerTout();
      S.cdr = { id: Number(id), t: t, ct: null, mode: null, com: '', busy: false };
      $scrim.hidden = false; $drawer.hidden = false;
      renderCampDrawer();
      try {
        var ct = await rpc('campagne_contact', { p_id_rapport: Number(id) }) || {};
        if (S.cdr && S.cdr.id === Number(id)) { S.cdr.ct = ct; renderCampDrawer(); }
      } catch (e) { if (S.cdr) { S.cdr.ct = { ok: false, motif: messageErreur(e) }; renderCampDrawer(); } }
    }
    function renderCampDrawer() {
      var D = S.cdr; if (!D) return;
      var t = D.t, x = campInfo(t) || {}, inf = x.infos || {}, ct = D.ct || {};
      var X = '<button type="button" class="x" data-a="close" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
      var sc = x.priorite != null ? Number(x.priorite) : null;
      var h = '<header class="dr-h"><div class="cd-hd">' + (sc != null ? '<div class="cp-prio ' + (sc >= 45 ? 'haut' : sc >= 25 ? 'moy' : 'bas') + '">' + sc + '<small>PRIO</small></div>' : '')
        + '<div><h2>' + esc(propre(t.client_nom)) + prismeBadge(inf) + '</h2>' + (function () { var e = echeanceTxt(D.id); return e ? '<p class="cp-ech' + (e.urgent ? ' urg' : '') + '">' + esc(e.txt.charAt(0).toUpperCase() + e.txt.slice(1)) + '</p>' : ''; })() + '<p class="cd-sous">' + esc(t.campagne) + ' · ' + esc(siteNom(t.nom_site)) + (inf.segment === 'pro' ? ' · PRO' : '') + '</p></div></div>' + X + '</header><div class="dr-b">';
      // Joindre
      h += '<section><h3>Joindre le client</h3>';
      if (!D.ct) h += '<p class="cd-mut">Chargement des coordonnées…</p>';
      else if (ct.ok === false) h += '<p class="cd-mut">' + esc(ct.motif || 'Coordonnées indisponibles') + '</p>';
      else {
        var b = '';
        if (ct.mobile) b += '<button type="button" class="btn pri" data-a="cd-appel" data-id="' + esc(ct.mobile) + '">Appeler le mobile · ' + esc(fTelCd(ct.mobile)) + '</button>';
        if (ct.fixe) b += '<button type="button" class="btn" data-a="cd-appel" data-id="' + esc(ct.fixe) + '">Appeler le fixe · ' + esc(fTelCd(ct.fixe)) + '</button>';
        if (ct.email) b += '<a class="btn ghost" href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + '</a>';
        h += '<div class="cd-btns">' + (b || '<span class="cd-mut">Aucune coordonnée.</span>') + '</div>'
          + '<button type="button" class="lien" data-a="fiche" data-id="' + esc(t.id_client) + '">Ouvrir la fiche client ›</button>';
      }
      h += '</section>';
      // Pourquoi
      var vehs = (x.vehicules || []).map(function (v) {
        var mod = [String(v.marque || '').toUpperCase() === 'LEXUS' ? 'Lexus' : (v.marque || ''), v.modele || ''].filter(Boolean).join(' ') || 'Véhicule';
        var an = v.pmec ? (v.pmec_estimee ? '≈ ' : '') + String(v.pmec).slice(0, 4) : '';
        return '<div class="cp-veh"><b>' + esc(mod) + '</b> · ' + esc([v.immat, an, v.km ? Number(v.km).toLocaleString('fr-FR') + ' km' : ''].filter(Boolean).join(' · ')) + '</div>';
      }).join('');
      var rais = (x.raisons || []).map(function (r) {
        var cls = /^Commande|achat récent/.test(r) ? ' vigil' : /^Simulation|^Affaire ouverte|renouvellement/.test(r) ? ' fort' : '';
        return '<span class="cp-r' + cls + '">' + esc(r) + '</span>';
      }).join('');
      var prl = prismeLigne(inf);
      if (vehs || rais || prl) h += '<section><h3>Pourquoi l\'appeler</h3>' + vehs + prl + (rais ? '<div class="cp-rs">' + rais + '</div>' : '')
        + ((x.raisons || []).some(function (r) { return /^Simulation BACS .* par /.test(r); }) ? '<p class="cd-mut">Une simulation faite par un collègue apparaît sans détail dans P.Commerciales, rubrique « Chez vos collègues ».</p>' : '')
        + ((x.raisons || []).some(function (r) { return /^Affaire ouverte/.test(r); }) ? '<p class="cd-mut">L\'affaire existe dans BACS mais sans simulation ni commande : elle n\'apparaît pas dans P.Commerciales.</p>' : '') + '</section>';
      // Résultat
      h += '<section><h3>Résultat de l\'appel</h3><div class="cd-res">' + CD_RES.map(function (r) {
        return '<button type="button" class="cd-r ' + r[2] + (D.mode === r[0] ? ' on' : '') + '" data-a="cd-res" data-id="' + r[0] + '">' + r[1] + '</button>';
      }).join('') + '</div>';
      if (D.mode) {
        var demain = new Date(Date.now() + 86400000);
        if (D.mode === 'rdv' || D.mode === 'rappeler') {
          h += '<div class="cd-form"><label>' + (D.mode === 'rdv' ? 'Date du rendez-vous' : 'Rappeler le') + '<input type="date" id="cd-date" value="' + esc(D.date || cdDate(demain)) + '" min="' + cdDate(new Date()) + '"></label>'
            + '<label>' + (D.mode === 'rdv' ? 'Début' : 'Heure') + '<input type="time" id="cd-h1" value="' + esc(D.h1 || '10:00') + '" step="900"></label>'
            + (D.mode === 'rdv' ? '<label>Fin<input type="time" id="cd-h2" value="' + esc(D.h2 || '11:00') + '" step="900"></label>' : '') + '</div>';
        } else if (D.mode === 'messagerie') {
          h += '<p class="cd-mut">Une relance est programmée demain à 10 h dans votre onglet « Relances ».</p>';
        }
        h += '<label class="cd-lab">Commentaire (facultatif)<textarea id="cd-com" rows="2" placeholder="Ce que le client a dit…">' + esc(D.com || '') + '</textarea></label>'
          + '<div class="cd-btns"><button type="button" class="btn pri" data-a="cd-valider"' + (D.busy ? ' disabled' : '') + '>' + (D.busy ? 'Enregistrement…' : 'Enregistrer') + '</button></div>';
      }
      h += '</section></div><footer class="dr-f"><div class="row pied"><span class="cd-mut">Pas pour vous ? Confiez-le à un collègue ou remettez-le à l\'équipe.</span><span class="cd-pied-btns"><button type="button" class="fs-btn passer" data-a="camp-passer" data-id="' + D.id + '">' + svgIc(PM_ICONE) + 'Passer la main</button><button type="button" class="btn ghost sm" data-a="camp-rendre" data-id="' + D.id + '">Rendre</button></span></div></footer>';
      $drawer.innerHTML = h;
    }
    function fTelCd(n) {
      var s2 = String(n || '').replace(/\s/g, '');
      if (/^\+33\d{9}$/.test(s2)) s2 = '0' + s2.slice(3);
      return /^0\d{9}$/.test(s2) ? s2.replace(/(\d{2})(?=\d)/g, '$1 ') : String(n || '');
    }
    function campAppeler(num) {
      var D = S.cdr; if (!D) return;
      var nom = propre(D.t.client_nom), client = { IDVu: D.t.id_client, TEl_MOB: num, EMAIL: (D.ct || {}).email, nom: nom, prenom: '' };
      try {
        if (__lmPeutAppeler()) {
          var cx = pick3cx(), n = normTel(num);
          if (cx && n) { cx.appeler(n, { nom: nom, idvu: D.t.id_client }); return; }
          var w = (window.parent && window.parent.__VOIP_UI__) || window.__VOIP_UI__ || FW.__VOIP_UI__;
          if (w && w.call) { w.call(num, client); return; }
        }
        FW.open('tel:' + String(num || '').replace(/[^0-9+]/g, ''), '_self');
      } catch (e) { toast('Appel impossible : ' + messageErreur(e), true); }
    }
    function cdLire() {
      var D = S.cdr; if (!D) return;
      var q = function (sel) { var e = $drawer.querySelector(sel); return e ? e.value : null; };
      if (q('#cd-com') != null) D.com = q('#cd-com');
      if (q('#cd-date') != null) D.date = q('#cd-date');
      if (q('#cd-h1') != null) D.h1 = q('#cd-h1');
      if (q('#cd-h2') != null) D.h2 = q('#cd-h2');
    }
    async function cdValider() {
      var D = S.cdr; if (!D || !D.mode || D.busy) return;
      cdLire();
      var deb = null, fin = null;
      if (D.mode === 'rdv' || D.mode === 'rappeler') {
        if (!D.date || !D.h1) { toast('Indiquez la date et l\'heure.', true); return; }
        deb = D.date + ' ' + D.h1 + ':00';
        if (D.mode === 'rdv') { fin = D.date + ' ' + (D.h2 || D.h1) + ':00'; if (fin <= deb) { toast('La fin du rendez-vous doit suivre son début.', true); return; } }
        if (new Date(D.date + 'T' + D.h1 + ':00') < new Date()) { toast('Choisissez une date à venir.', true); return; }
      }
      D.busy = true; renderCampDrawer();
      try {
        var r = await rpc('campagne_traiter', { p_id_rapport: D.id, p_resultat: D.mode, p_debut: deb, p_fin: fin, p_commentaire: D.com || null }) || {};
        if (r.ok === false) { D.busy = false; renderCampDrawer(); toast(r.motif ? r.motif.charAt(0).toUpperCase() + r.motif.slice(1) + '.' : 'Enregistrement impossible.', true); return; }
        var lib = { rdv: 'Rendez-vous posé dans votre agenda.', rappeler: 'Relance programmée dans « Relances ».', messagerie: 'Relance programmée demain à 10 h.' }[D.mode] || 'Résultat enregistré.';
        fermerTout(); toast(lib);
        await chargerCampagnes(); render();
      } catch (e) { D.busy = false; renderCampDrawer(); toast(messageErreur(e), true); }
    }
    ov.addEventListener('input', function (ev) { if (S.cdr && ev.target && ev.target.id === 'cd-com') S.cdr.com = ev.target.value; });

    // ── Vues : chef des ventes (et direction sur un site) ─────────────────
    function compter(liste) {
      var c = { ok: [], warn: [], crit: [], stock: [] };
      liste.forEach(function (l) { c[niveau(l)].push(l); });
      return c;
    }
    function vueMur() {
      var sid = sitePoste(), si = siteInfo(sid) || {};
      var gere = manager(sid);
      var pisc = compter(piscine(sid));
      var h = '<div class="ph"><div><h2>Le mur · ' + esc(siteNom(si.site)) + '</h2><p>Qui a la main sur quoi, et depuis combien de temps. Le Pool en tête : personne n\'y a la main. Cliquez un chiffre : la liste des leads s\'ouvre dans le volet de droite.</p></div>'
        + '<div class="ph-r"><span class="lbl-s">Compter depuis</span><div class="seg"><button type="button" class="' + (S.depuis === 'site' ? 'on' : '') + '" data-a="depuis" data-id="site">L\'arrivée sur le site</button><button type="button" class="' + (S.depuis === 'bacs' ? 'on' : '') + '" data-a="depuis" data-id="bacs">La réception</button></div></div></div>';
      h += '<div class="scroll"><table class="mur"><thead><tr><th>Qui a la main</th>' + COLS.map(function (c) { return '<th>' + c[1] + '</th>'; }).join('') + '<th>Premiers contacts aujourd\'hui</th></tr></thead><tbody>';
      var cell = function (r, c, n) {
        var sel = S.cell && S.cell.r === String(r) && S.cell.c === c;
        if (!n) return '<td><span class="cell zero" aria-label="aucun">·</span></td>';
        return '<td><button type="button" class="cell ' + c + (sel ? ' sel' : '') + '" data-a="cell" data-id="' + esc(r) + '|' + c + '">' + n + '</button></td>';
      };
      h += '<tr class="pisc"><td class="who"><b>Pool · personne</b><small>libre-service, premier arrivé</small></td>'
        + cell('piscine', 'ok', pisc.ok.length) + cell('piscine', 'warn', pisc.warn.length) + cell('piscine', 'crit', pisc.crit.length) + cell('piscine', 'stock', pisc.stock.length) + '<td><span class="na">—</span></td></tr>';
      var vs = vendeursDu(sid).map(function (v) { return Object.assign({ c: compter(S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_site) === Number(sid) && Number(l.id_user_attribue) === Number(v.id_user); })) }, v); });
      // Leads attribués à quelqu'un qui n'est pas vendeur du site (chef, ancien vendeur) : une ligne chacun.
      var connus = {}; vs.forEach(function (v) { connus[v.id_user] = 1; });
      S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_site) === Number(sid); }).forEach(function (l) {
        if (connus[l.id_user_attribue]) return;
        connus[l.id_user_attribue] = 1;
        vs.push({ id_user: l.id_user_attribue, nom: l.vendeur_nom, contacts_jour: 0, hors: true, c: compter(S.leads.filter(function (x) { return x.zone === 'vendeur' && Number(x.id_site) === Number(sid) && Number(x.id_user_attribue) === Number(l.id_user_attribue); })) });
      });
      var actifs = vs.filter(function (v) { return v.contacts_jour || v.c.ok.length + v.c.warn.length + v.c.crit.length + v.c.stock.length; })
        .sort(function (a, b) { return (b.c.crit.length - a.c.crit.length) || ((b.c.ok.length + b.c.warn.length + b.c.crit.length + b.c.stock.length) - (a.c.ok.length + a.c.warn.length + a.c.crit.length + a.c.stock.length)); });
      var autres = vs.filter(function (v) { return actifs.indexOf(v) === -1; });
      var ligneV = function (v) {
        return '<tr><td class="who"><b>' + esc(propre(v.nom)) + '</b>' + (v.exclu ? '<small>écarté de l\'attribution</small>' : v.hors ? '<small>' + (Number(v.id_user) === Number(MOI) ? 'vous' : 'pas vendeur du site') + '</small>' : '') + '</td>'
          + cell(v.id_user, 'ok', v.c.ok.length) + cell(v.id_user, 'warn', v.c.warn.length) + cell(v.id_user, 'crit', v.c.crit.length) + cell(v.id_user, 'stock', v.c.stock.length)
          + '<td class="num"><span class="ctc">' + (v.contacts_jour || '<span class="na">0</span>') + '</span></td></tr>';
      };
      actifs.forEach(function (v) { h += ligneV(v); });
      if (autres.length) {
        h += '<tr><td colspan="6" class="plus"><button type="button" class="btn sm ghost" data-a="autres-vendeurs">' + (S.autresVendeurs ? 'Masquer' : 'Afficher') + ' les ' + plural(autres.length, 'autre vendeur', 'autres vendeurs') + ' du site, sans lead en cours</button></td></tr>';
        if (S.autresVendeurs) autres.forEach(function (v) { h += ligneV(v); });
      }
      var pl = leadsDu(sid).filter(function (l) { return l.zone === 'plateau'; });
      if (pl.length) h += '<tr class="vroom"><td class="who"><b>À la Vroom Team</b><small>pas encore transmis au site</small></td><td colspan="4"><button type="button" class="cell vr" data-a="cell" data-id="plateau|tous">' + pl.length + '</button></td><td><span class="na">—</span></td></tr>';
      h += '</tbody></table></div>';
      h += '<p class="foot">Chaque lead ouvert (pas encore contacté) est compté une fois, chez la personne qui l\'a en main. « À risque » : plus de 60 % du délai consommé. Délai : celui de la source pour un lead direct, 2 h pour un lead transmis par la Vroom Team. « Ouverts + 24 h » : leads de moins de ' + ((S.stats && S.stats.arriere_jours) || 30) + ' jours ; les plus anciens sont comptés à part, en archives.</p>';
      return h;
    }
    // La case cliquée du mur → ses leads (affichés dans le volet de droite).
    function listeCellule() {
      if (!S.cell) return null;
      var sid = sitePoste(), r = S.cell.r, c = S.cell.c, ls;
      if (r === 'piscine') ls = compter(piscine(sid))[c] || [];
      else if (r === 'plateau') ls = leadsDu(sid).filter(function (l) { return l.zone === 'plateau'; });
      else if (c === 'tous') ls = S.leads.filter(function (l) { return l.zone === 'vendeur' && (sid == null || Number(l.id_site) === Number(sid)) && String(l.id_user_attribue) === String(r); });
      else ls = compter(S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_site) === Number(sid) && String(l.id_user_attribue) === String(r); }))[c] || [];
      var lib = r === 'plateau' ? 'Pas encore transmis au site' : c === 'tous' ? 'Ses leads en cours' : (COLS.find(function (x) { return x[0] === c; }) || ['', ''])[1];
      var nom = '';
      if (r !== 'piscine' && r !== 'plateau') {
        var v = vendeursDu(sid).find(function (x) { return String(x.id_user) === String(r); });
        var lv = S.leads.find(function (x) { return String(x.id_user_attribue) === String(r) && x.vendeur_nom; });
        nom = propre((v && v.nom) || (lv && lv.vendeur_nom) || 'Vendeur');
      }
      var qui = r === 'piscine' ? 'Pool · personne' : r === 'plateau' ? 'À la Vroom Team' : nom;
      return { sid: sid, r: r, c: c, gere: manager(sid), qui: qui, lib: lib, leads: ls.slice().sort(function (a, b) { return ts(arrive(a)) - ts(arrive(b)); }) };
    }
    function renderVolet() {
      $drawer.classList.remove('composing'); $drawer.classList.remove('full');
      var z = listeCellule();
      if (!z) return fermerTout();
      var si = siteInfo(z.sid) || {};
      var x = '<button type="button" class="x" data-a="close" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
      var h = '<header class="dr-h"><div><h2>' + esc(z.qui) + '</h2><p class="dr-s">' + esc(z.lib) + ' · ' + plural(z.leads.length, 'lead') + ' · ' + esc(siteNom(si.site)) + '</p></div>' + x + '</header>'
        + '<div class="dr-b vol"><div class="list">';
      if (!z.leads.length) h += '<div class="empty">Plus aucun lead dans cette case.</div>';
      z.leads.slice(0, 150).forEach(function (l) { h += ligneLead(l, { action: z.r === 'plateau' ? 'voir' : z.gere ? 'attribuer' : 'voir' }); });
      if (z.leads.length > 150) h += '<div class="empty">… et ' + (z.leads.length - 150) + ' autres.</div>';
      h += '</div></div>';
      if (z.r === 'piscine' && z.c === 'stock' && z.gere && z.leads.length) h += '<footer class="dr-f"><div class="row pied"><span class="hint">Leads sans contact depuis plus de 24 h.</span><button type="button" class="btn pri" data-a="solder" data-id="' + z.sid + '">Solder le stock</button></div></footer>';
      var top = $drawer.querySelector('.dr-b.vol') ? $drawer.scrollTop : 0;
      $drawer.innerHTML = h;
      $drawer.scrollTop = top;
      $scrim.hidden = false; $drawer.hidden = false;
    }
    function groupesRelais() {
      var sid = sitePoste();
      var mine = leadsDu(sid).filter(function (l) { return l.zone !== 'plateau'; });
      return [
        { k: 'hd', titre: 'Hors délai dans le Pool', why: 'Personne ne les a pris dans le temps prévu. Confiez-les à quelqu\'un.', items: mine.filter(function (l) { return l.zone === 'piscine' && !verrouAutre(l) && niveau(l) === 'crit'; }), act: 'attribuer' },
        { k: 'rs', titre: 'Pris sans appel depuis plus de 20 min', why: 'Un vendeur les a pris puis n\'a pas appelé. Rendez-les au Pool ou confiez-les à un autre.', items: mine.filter(prisSansAppel), act: 'liberer' },
        { k: 'hs', titre: 'Autre marque demandée', why: 'La demande vise une marque que le site ne vend pas. Renvoyez-les avant qu\'ils ne vieillissent ici.', items: mine.filter(horsMarque), act: 'renvoyer' },
        { k: 'inj', titre: 'Injoignables après 3 tentatives', why: 'La Vroom Team peut reprendre la relance (leads BACS), ou le lead peut être clos.', items: mine.filter(function (l) { return l.zone === 'vendeur' && l.tentatives >= 3; }), act: 'injoignable' }
      ];
    }
    function optionsVendeurs(sid, exclu, choisi) {
      var vs = vendeursDu(sid).filter(function (v) { return String(v.id_user) !== String(exclu); })
        .map(function (v) { return [v, charge(v.id_user, sid)]; })
        .sort(function (a, b) { return (a[0].exclu - b[0].exclu) || (a[1] - b[1]) || String(a[0].nom).localeCompare(String(b[0].nom), 'fr'); });
      if (choisi == null && vs.length) choisi = vs[0][0].id_user;
      // v92 : le chef des ventes peut se l'attribuer.
      var moi = '';
      if (POSTE !== 'vendeur' && !S.comme && MOI != null && manager(sid) && String(MOI) !== String(exclu)
          && !vs.some(function (x) { return String(x[0].id_user) === String(MOI); }))
        moi = '<option value="' + MOI + '"' + (String(MOI) === String(choisi) ? ' selected' : '') + '>Moi · ' + charge(MOI, sid) + ' en cours</option>';
      return moi + vs.map(function (x) { return '<option value="' + x[0].id_user + '"' + (String(x[0].id_user) === String(choisi) ? ' selected' : '') + '>' + esc(propre(x[0].nom)) + ' · ' + x[1] + ' en cours' + (x[0].exclu ? ' · écarté' : String(x[0].id_user) === String(choisi) ? ' · suggéré' : '') + '</option>'; }).join('');
    }
    function sitesRenvoi(l) {
      var m = marqueNorm(l.marque_lead);
      return sitesStats().filter(function (s) { return Number(s.id_site) !== Number(l.id_site); })
        .sort(function (a, b) { return ((marqueNorm(b.reseau) === m) - (marqueNorm(a.reseau) === m)) || String(a.site).localeCompare(String(b.site), 'fr'); });
    }
    function vueRelayer() {
      var sid = sitePoste(), gere = manager(sid);
      var gs = groupesRelais();
      var h = '<div class="ph"><div><h2>À relayer</h2><p>Ce qui ne doit pas rester où c\'est. Chaque groupe a une seule action. La suggestion suit la règle du site : le moins chargé d\'abord.</p></div>'
        + (gs[0].items.length && gere ? '<div class="ph-r"><button type="button" class="btn pri" data-a="attribuer-regle">Tout attribuer selon la règle</button></div>' : '') + '</div>';
      gs.forEach(function (g) {
        h += '<div class="grp"><div class="grp-h"><h3>' + esc(g.titre) + ' <span class="cnt' + (g.items.length ? (g.k === 'hd' ? ' c' : '') : ' z') + '">' + g.items.length + '</span></h3><p>' + esc(g.why) + '</p></div>';
        if (!g.items.length) h += '<div class="empty">Rien à relayer ici.</div>';
        g.items.slice(0, 60).forEach(function (l) {
          var a = '';
          if (!gere) a = '<button type="button" class="btn sm" data-a="open" data-id="' + l.id_lead + '">Ouvrir</button>';
          else if (g.act === 'attribuer') a = '<select id="sel-' + l.id_lead + '" aria-label="Vendeur">' + optionsVendeurs(l.id_site) + '</select><button type="button" class="btn sm pri" data-a="attribuer" data-id="' + l.id_lead + '">Attribuer</button>';
          else if (g.act === 'liberer') a = '<button type="button" class="btn sm" data-a="rendre" data-id="' + l.id_lead + '">' + libRendre(l) + '</button><select id="sel-' + l.id_lead + '" aria-label="Vendeur">' + optionsVendeurs(l.id_site, l.id_user_attribue) + '</select><button type="button" class="btn sm pri" data-a="attribuer" data-id="' + l.id_lead + '">Attribuer</button>';
          else if (g.act === 'renvoyer') a = '<select id="sit-' + l.id_lead + '" aria-label="Site">' + sitesRenvoi(l).map(function (s) { return '<option value="' + s.id_site + '">' + esc(siteNom(s.site)) + ' · ' + esc(propre(s.reseau || '')) + '</option>'; }).join('') + '</select><button type="button" class="btn sm pri" data-a="renvoyer" data-id="' + l.id_lead + '">Renvoyer</button>';
          else if (g.act === 'injoignable') a = (l.sf_lead_id && !sansPlateau(l) ? '<button type="button" class="btn sm vr" data-a="confier" data-id="' + l.id_lead + '">Confier à la Vroom Team</button>' : '') + '<button type="button" class="btn sm dang" data-a="clore-inj" data-id="' + l.id_lead + '">Clore</button>';
          var tsv = g.act === 'liberer' ? tm(l.attribue_le, 20, 'pris par ' + prenom(l.vendeur_nom)) : tm(arrive(l), slaDe(l));
          h += '<div class="rel"><div>' + tsv + '</div><div><span class="lr-n lien-n" data-a="open" data-id="' + l.id_lead + '">' + esc(nomLead(l)) + '</span> <span class="lr-v">' + esc(demandeDe(l)) + '</span>'
            + (l.vendeur_nom && g.act !== 'liberer' ? '<p class="why">Chez ' + esc(propre(l.vendeur_nom)) + (l.dernier_essai ? ' · dernier essai ' + esc(quand(l.dernier_essai)) : '') + '</p>' : '') + '<div class="tags">' + tagsLead(l) + '</div></div><div class="rel-a">' + a + '</div></div>';
        });
        if (g.items.length > 60) h += '<div class="empty">… et ' + (g.items.length - 60) + ' autres.</div>';
        h += '</div>';
      });
      var si = siteInfo(sid) || {}, st = stockDu(sid) + (Number(si.archives) || 0);
      h += '<div class="grp"><div class="grp-h"><h3>Stock de plus de 24 h <span class="cnt' + (st ? '' : ' z') + '">' + st + '</span></h3><p>Les leads ouverts depuis plus d\'un jour, dont ' + (si.archives || 0) + ' de plus de ' + ((S.stats && S.stats.arriere_jours) || 30) + ' jours. Tant qu\'ils restent ouverts, ils faussent les délais du site.</p></div>'
        + (st ? '<div class="rel"><div><span class="tm crit"><b>+ 24 h</b><small>tous</small></span></div><div><span class="lr-n">' + plural(st, 'lead', 'leads') + ' à solder en une fois</span><p class="why">Confiez-les au plateau, répartissez-les sur l\'équipe ou classez-les sans suite.</p></div><div class="rel-a">'
          + (gere ? '<button type="button" class="btn sm pri" data-a="solder" data-id="' + sid + '">Solder le stock</button>' : '<span class="na">réservé au chef des ventes</span>') + '</div></div>' : '<div class="empty">Stock soldé.</div>') + '</div>';
      return h;
    }

    // ── Vues : direction ──────────────────────────────────────────────────
    function vueMurSites() {
      var rows = sitesStats().map(function (s) {
        var ls = S.leads.filter(function (l) { return l.zone !== 'plateau' && Number(l.id_site) === Number(s.id_site); });
        return { s: s, c: compter(ls), pl: S.leads.filter(function (l) { return l.zone === 'plateau' && Number(l.id_site) === Number(s.id_site); }).length };
      });
      var actifs = rows.filter(function (r) { return r.s.n7 || r.c.ok.length + r.c.warn.length + r.c.crit.length + r.c.stock.length || r.pl; })
        .sort(function (a, b) { return (b.c.crit.length - a.c.crit.length) || (b.s.n7 - a.s.n7); });
      var autres = rows.filter(function (r) { return actifs.indexOf(r) === -1; });
      var h = '<div class="ph"><div><h2>Le mur des sites</h2><p>Une ligne par site. Les quatre premières colonnes disent où en sont les leads maintenant, les suivantes ce qui s\'est passé sur la durée.</p></div></div>';
      h += '<div class="scroll"><table class="mur sites"><thead><tr><th>Site</th><th>Dans les temps</th><th>À risque</th><th>Hors délai</th><th>Ouverts + 24 h</th><th>Au plateau</th><th>1er contact, médiane 30 j</th><th>Dans le délai, 30 j</th><th>Leads 7 j</th><th></th></tr></thead><tbody>';
      var ligne = function (r) {
        var s = r.s, n = function (x, c) { return x ? '<span class="cell ' + c + ' fixe">' + x + '</span>' : '<span class="cell zero">·</span>'; };
        var taux = s.nc30 ? Math.round(100 * s.dans_sla30 / s.nc30) : null;
        return '<tr><td class="who"><b>' + esc(siteNom(s.site)) + '</b><small>' + esc(s.chefs ? propre(s.chefs) : (propre(s.affaire || '') || '')) + '</small></td>'
          + '<td>' + n(r.c.ok.length, 'ok') + '</td><td>' + n(r.c.warn.length, 'warn') + '</td><td>' + n(r.c.crit.length, 'crit') + '</td>'
          + '<td>' + n(r.c.stock.length, 'stock') + (s.archives ? '<small class="arch">+ ' + s.archives + ' archives</small>' : '') + '</td>'
          + '<td>' + (r.pl ? '<span class="cell vr fixe">' + r.pl + '</span>' : '<span class="na">0</span>') + '</td>'
          + '<td class="num"><b class="' + (s.d30_min == null ? '' : s.d30_min > 240 ? 't-crit' : s.d30_min > 60 ? 't-warn' : 't-ok') + '">' + (s.d30_min != null ? dureeMes(s.d30_min) : '<span class="na">—</span>') + '</b>' + (s.nc30 ? '<small class="arch">' + plural(s.nc30, 'contact') + '</small>' : '') + '</td>'
          + '<td class="num">' + (taux != null ? taux + ' %' : '<span class="na">—</span>') + '</td><td class="num">' + (s.n7 || '<span class="na">0</span>') + '</td>'
          + '<td><button type="button" class="btn sm" data-a="voir-site" data-id="' + s.id_site + '">Ouvrir</button></td></tr>';
      };
      actifs.forEach(function (r) { h += ligne(r); });
      if (autres.length) {
        h += '<tr><td colspan="10" class="plus"><button type="button" class="btn sm ghost" data-a="autres-sites">' + (S.autresSites ? 'Masquer' : 'Afficher') + ' les ' + plural(autres.length, 'autre site', 'autres sites') + ' sans lead récent</button></td></tr>';
        if (S.autresSites) autres.forEach(function (r) { h += ligne(r); });
      }
      h += '</tbody></table></div><p class="foot">Colonnes « maintenant » : leads ouverts, pas encore contactés, comptés depuis leur arrivée sur le site. « 1er contact » : délai médian entre l\'arrivée sur le site et le premier contact, sur les leads reçus ces 30 derniers jours et contactés. « Dans le délai » : part de ces contacts faits dans le délai de la source (2 h pour un lead du plateau).</p>';
      return h;
    }
    function vueRelais() {
      var h = '<div class="ph"><div><h2>Le relais</h2><p>Le chemin d\'un lead, de BACS au premier appel du vendeur, en temps médian sur 30 jours. Les segments hachurés n\'appartiennent à personne : c\'est là que le temps se perd.</p></div></div>';
      if (!S.relais) return h + '<div class="empty">Chargement du relais…</div>';
      var rows = S.relais.filter(function (r) { return r.att_bacs_min != null || r.att_site_min != null || r.vendeur_min != null; })
        .map(function (r) {
          var seg = [['u', 'Attente dans le Pool BACS', r.att_bacs_min], ['v', 'Traitement Vroom Team', r.vroom_min], ['u', 'Attente sur le site', r.att_site_min], ['s', 'Vendeur, avant l\'appel', r.vendeur_min]]
            .filter(function (x) { return x[2] != null; }).map(function (x) { return [x[0], x[1], Math.max(0, Number(x[2]))]; });
          return { r: r, seg: seg, tot: seg.reduce(function (a, s) { return a + s[2]; }, 0) };
        }).sort(function (a, b) { return b.tot - a.tot; });
      h += '<div class="lg"><span><i class="u"></i>Attente, personne n\'a la main</span><span><i class="v"></i>Vroom Team</span><span><i class="s"></i>Vendeur</span></div><div class="rl">';
      if (!rows.length) h += '<div class="empty">Pas encore assez de leads contactés sur 30 jours pour mesurer le relais.</div>';
      rows.forEach(function (x) {
        var tot = x.tot || 1;
        h += '<div class="rl-r"><div class="rl-h"><b>' + esc(siteNom(x.r.site)) + '</b><span>' + dureeMes(x.tot) + ' en médiane · ' + plural(Number(x.r.n) || 0, 'lead') + ', ' + (x.r.n_contact || 0) + ' contactés</span></div><div class="rb">'
          + x.seg.map(function (s) { return '<i class="' + s[0] + '" style="width:' + Math.max(1.5, 100 * s[2] / tot).toFixed(2) + '%" title="' + esc(s[1]) + ' : ' + dureeMes(s[2]) + '"></i>'; }).join('') + '</div><div class="rl-d">'
          + x.seg.map(function (s) { return '<span>' + esc(s[1]) + ' <b>' + dureeMes(s[2]) + '</b></span>'; }).join('') + '</div></div>';
      });
      return h + '</div><p class="foot">Médianes calculées séparément pour chaque segment : leur somme donne un ordre de grandeur, pas un parcours réel. Pool BACS et traitement Vroom Team : historique BACS des comptes Vroom Team et gestes de la Vroom Team dans One Data. Site : de l\'arrivée sur le site à la prise par un vendeur, puis de la prise au premier contact.</p>';
    }

    // ── Campagnes : chef et direction ─────────────────────────────────────
    function vueCampagnesManager() {
      var sid = sitePoste();
      var peutCreer = POSTE === 'direction' ? sitesStats().some(function (s) { return s.manager; }) || [1, 2, 5, 6, 7, 8].indexOf(opt.role) !== -1 : true;
      var h = '<div class="ph"><div><h2>Campagnes</h2><p>L\'avancement se lit avant le résultat : une campagne à moitié traitée n\'a pas un mauvais taux, elle a du retard.' + (sid != null ? ' Site : ' + esc(siteNom((siteInfo(sid) || {}).site)) + '.' : '') + '</p></div>'
        + (peutCreer ? '<div class="ph-r"><button type="button" class="btn pri" data-a="creer-camp">Créer une campagne</button></div>' : '') + '</div>';
      if (!S.campagnes) return h + '<div class="empty">Chargement des campagnes…</div>';
      if (!S.campagnes.length) return h + '<div class="empty">Aucune campagne lancée ces 90 derniers jours. Une campagne choisit des clients par critères, les répartit entre les vendeurs, et suit leurs relances.</div>';
      h += '<div class="scroll"><table class="camp-t"><thead><tr><th>Campagne</th><th>Cibles</th><th>Traitées</th><th>À relancer</th><th>Propositions</th><th>Commandes</th><th>Vendeurs</th></tr></thead><tbody>';
      S.campagnes.forEach(function (c) {
        var n = Number(c.nb_sollicitations) || 0, tr = Number(c.nb_traitees) || 0, pct = n ? Math.round(100 * tr / n) : 0;
        var ouverte = S.campOuverte === c.campagne;
        h += '<tr class="clic' + (ouverte ? ' actif' : '') + '" data-a="camp-ouvrir" data-id="' + esc(c.campagne) + '" tabindex="0"><td class="l">' + esc(c.campagne) + '<small>' + plural(Number(c.nb_sites) || 0, 'site') + (c.delai_median_h != null ? ' · traitée en ' + duree(Number(c.delai_median_h) * 60) + ' en médiane' : '') + '</small></td><td class="num">' + n + '</td>'
          + '<td><span class="prog"><span class="num">' + tr + ' · ' + pct + ' %</span><span class="bar' + (pct < 40 ? ' low' : '') + '"><i style="width:' + pct + '%"></i></span></span></td>'
          + '<td class="num">' + (Number(c.nb_a_traiter) ? '<span class="tag ' + (Number(c.nb_a_traiter) > 10 ? 'crit' : 'warn') + '">' + c.nb_a_traiter + '</span>' : '<span class="na">0</span>') + '</td>'
          + '<td class="num">' + (Number(c.nb_propales) || '<span class="na">0</span>') + '</td><td class="num">' + (Number(c.nb_bdc) || '<span class="na">0</span>') + '</td><td class="num">' + (c.nb_vendeurs || 0) + '</td></tr>';
        if (ouverte) {
          var vs = (S.campVend || []).filter(function (v) { return v.campagne == null || true; });
          if (S.campVendDe !== c.campagne) h += '<tr class="vdet"><td colspan="7">Chargement de la répartition…</td></tr>';
          else if (!vs.length) h += '<tr class="vdet"><td colspan="7">Répartition par vendeur indisponible.</td></tr>';
          else vs.forEach(function (v) {
            var p2 = Math.round(Number(v.taux_traite) || 0);
            h += '<tr class="vdet"><td class="l">' + esc(propre(v.vendeur_nom)) + '<small>' + esc(siteNom(v.nom_site)) + '</small></td><td class="num">' + v.nb_cibles + '</td><td><span class="prog"><span class="num">' + v.nb_traitees + ' · ' + p2 + ' %</span><span class="bar' + (p2 < 40 ? ' low' : '') + '"><i style="width:' + p2 + '%"></i></span></span></td><td class="num">' + (v.nb_a_traiter || '<span class="na">0</span>') + '</td><td></td><td></td><td></td></tr>';
          });
        }
      });
      h += '</tbody></table></div><p class="foot">Campagnes internes des 90 derniers jours. Une cible est « traitée » quand le vendeur a fait son compte rendu sur la fiche du client.</p>';
      // v130 : chef sur un site — clients de campagne en libre-service, comme le vendeur
      if (S.campLibres && ((S.campLibres.length) || (S.mesSollis || []).length)) {
        h += '<div class="ph" style="margin-top:18px"><div><h2>Clients à prendre</h2><p>Libre-service : prenez un client, il passe à votre nom ; rendez-le s\'il ne vous concerne pas.<br><b>Un client pris et non traité dans l\'heure revient automatiquement à l\'équipe.</b></p></div></div>' + campCorps();
      }
      return h;
    }

    function renderPanel() {
      if (S.tab === 'suivis') return vueSuivis();
      if (S.tab === 'historique') return vueHistorique();
      if (S.tab === 'accueil' && POSTE === 'vendeur') return accueilVendeur();
      if (S.tab === 'accueil' && POSTE === 'chef' && sitePoste() != null) return accueilChef();
      if (S.tab === 'accueil') S.tab = 'pool';
      if (S.tab === 'congelateur') return vueCongelateur();
      if (POSTE === 'vendeur') return S.tab === 'pool' ? vuePiscineVendeur() : S.tab === 'campagnes' ? vueCampagnesVendeur() : vueListeVendeur();
      if (S.tab === 'mes') return vueMesLeadsChef();
      if (S.tab === 'bloques') return vueBloques();
      if (S.tab === 'campagnes') return vueCampagnesManager();
      if (S.tab === 'mur') return sitePoste() == null ? vueMurSites() : vueMur();
      if (S.tab === 'mursites') return '<div class="seg-a"><button type="button" class="on" data-a="tab" data-id="mursites">Le mur des sites</button><button type="button" data-a="tab" data-id="relais">Le relais</button></div>' + vueMurSites();
      if (S.tab === 'relais') return '<div class="seg-a"><button type="button" data-a="tab" data-id="mursites">Le mur des sites</button><button type="button" class="on" data-a="tab" data-id="relais">Le relais</button></div>' + vueRelais();
      return vuePool();
    }
    // ── v88 : historique des leads traités par l'utilisateur ──────────────
    var RES_LIB = { pas_joint: 'Pas joint', joint: 'Joint', joint_rdv: 'Joint · RDV posé', prise: 'Pris dans le Pool', attribution: 'Attribué',
                    rendu: 'Rendu au Pool', plateau: 'Confié à la Vroom Team', rattachement_client: 'Fiche client rattachée', clos: 'Clos',
                    pas_interesse: 'Clos · pas intéressé', injoignable: 'Clos · injoignable', concurrent: 'Clos · concurrence',
                    doublon: 'Clos · doublon', spam: 'Clos · fausse demande', autre: 'Clos · autre' };
    var ST_LIB = { recu: 'Nouveau', resolu: 'Nouveau', attribue: 'En cours', contacte: 'Contacté', perdu: 'Perdu', rejete: 'Écarté', converti: 'Transformé en affaire' };
    var CANAL_LIB = { 'appel': 'appel', 'SMS': 'SMS', 'e-mail': 'e-mail', 'WhatsApp': 'WhatsApp', 'compte rendu': 'compte rendu' };
    function resLib(h) {
      if (h.resultat == null) return 'Contacté depuis la fiche client' + (h.canal ? ' · ' + (CANAL_LIB[h.canal] || h.canal) : '');
      if (h.resultat === 'bacs') return 'Dans BACS · ' + (ST_LIB[h.resultat_statut] || h.resultat_statut || '').toLowerCase();
      return RES_LIB[h.resultat] || String(h.resultat || '—').replace(/_/g, ' ');
    }
    function stLib(h) {
      if (h.vendu_le) return 'Vendu';
      if (h.statut === 'attribue' && !h.encore_a_moi) return h.hierarchie && h.attribue_nom ? 'En cours · ' + prenom(h.attribue_nom) : 'Chez un collègue';
      return ST_LIB[h.statut] || h.statut || '—';
    }
    function stCls(h) { if (h.vendu_le) return 'ok'; return { attribue: 'enc', recu: 'enc', resolu: 'enc', contacte: 'ok', converti: 'ok', perdu: 'ko', rejete: 'ko' }[h.statut] || ''; }
    function histEtat() {
      if (!S.hist) {
        var f = function (x) { return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
        S.hist = { du: f(new Date(Date.now() - 6 * 86400000)), au: f(new Date()), statut: '', res: '', source: '', vend: '', q: '', rows: null, err: null };
      }
      return S.hist;
    }
    async function chargerHistorique() {
      var H = histEtat(); H.rows = null; H.err = null; render();
      try { H.rows = await rpc('poste_historique', { p_du: H.du || null, p_au: H.au || null }) || []; }
      catch (e) { H.rows = []; H.err = messageErreur(e); }
      if (S.tab === 'historique') render();
    }
    function famRes(r) { return r == null ? 'fiche' : r === 'pas_joint' ? 'pas_joint' : (r === 'joint' || r === 'joint_rdv') ? 'joint' : r === 'bacs' ? 'bacs' : RES_LIB[r] && /^Clos/.test(RES_LIB[r]) ? 'clos' : 'autre'; }
    function famSt(h) { if (h.vendu_le) return 'vendu'; return h.statut === 'attribue' && !h.encore_a_moi && !h.hierarchie ? 'collegue' : ({ recu: 'cours', resolu: 'cours', attribue: 'cours', contacte: 'contacte', converti: 'contacte', perdu: 'perdu', rejete: 'perdu' }[h.statut] || 'autre'); }
    function vueHistorique() {
      var H = histEtat(), tous = H.rows || [];
      var hier = POSTE !== 'vendeur' || tous.some(function (x) { return x.hierarchie; });
      // La hiérarchie lit le site de la barre du haut ; sans site : tout son périmètre.
      // v126 : le vendeur multisite suit aussi le site choisi (comme le Pool, les campagnes, les Suivis).
      var sidH = hier ? sitePoste() : poolVendeurSite();
      var rows = sidH == null ? tous : tous.filter(function (x) { return Number(x.id_site) === Number(sidH); });
      var nAilleurs = sidH == null ? 0 : tous.length - rows.length;
      var vends = [];
      if (hier) rows.forEach(function (x) {
        if (x.par_id_user == null) return;
        var v = vends.find(function (z) { return Number(z.id) === Number(x.par_id_user); });
        if (v) v.n++; else vends.push({ id: x.par_id_user, nom: propre(x.par_nom) || 'Utilisateur ' + x.par_id_user, n: 1 });
      });
      vends.sort(function (a, b) { return Number(b.id) === Number(MOI) ? 1 : Number(a.id) === Number(MOI) ? -1 : a.nom.localeCompare(b.nom, 'fr'); });
      if (H.vend && !vends.some(function (v) { return String(v.id) === String(H.vend); })) H.vend = '';
      if (H.vend) rows = rows.filter(function (x) { return String(x.par_id_user) === String(H.vend); });
      // v123 (16/11/2026) : le sélecteur VN / VO du haut de page s'applique aussi
      // à l'historique (poste_historique renvoie désormais l'univers du lead).
      var uH = univActif();
      if (uH !== 'tous') rows = rows.filter(function (x) { return !x.univers || x.univers === uH; });
      var q = String(H.q || '').trim().toLowerCase();
      var vis = rows.filter(function (h) {
        if (H.statut && famSt(h) !== H.statut) return false;
        if (H.res && famRes(h.resultat) !== H.res) return false;
        if (H.source && (h.source_libelle || h.source || '') !== H.source) return false;
        if (q && [h.nom, h.telephone, h.email, h.vehicule].join(' ').toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var sources = rows.map(function (h) { return h.source_libelle || h.source || ''; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).sort();
      var cnt = function (fn) { return rows.filter(fn).length; };
      var opt = function (v, lib, cur) { return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(lib) + '</option>'; };
      var h = '<div class="ph"><div><h2>Historique</h2><p>' + (hier
          ? 'Les leads traités par votre équipe pendant la période' + (sidH != null ? ' sur ' + esc(siteNom((siteInfo(sidH) || {}).site)) : '') + ', avec le dernier geste et qui l\'a fait.'
          : 'Les leads sur lesquels vous avez agi pendant la période' + (sidH != null ? ' à ' + esc(siteNom((siteInfo(sidH) || {}).site)) : '') + ', avec votre dernier geste.'
            + (nAilleurs && !hier ? ' <b>' + plural(nAilleurs, 'autre lead', 'autres leads') + ' sur vos autres sites</b> : changez de site en haut à droite pour les voir.' : '')) + ' Un lead encore ouvert s\'ouvre ici ; un lead clos ouvre la fiche du client.</p></div></div>'
        + '<div class="hist-f">'
        + (hier ? '<label>Vendeur<select data-x="hist-vend">' + opt('', 'Toute l\'équipe', H.vend) + vends.map(function (v) { return opt(String(v.id), (Number(v.id) === Number(MOI) ? 'Moi' : v.nom) + ' · ' + v.n, H.vend); }).join('') + '</select></label>' : '')
        + '<label>Du<input type="date" data-x="hist-du" value="' + esc(H.du || '') + '"></label>'
        + '<label>Au<input type="date" data-x="hist-au" value="' + esc(H.au || '') + '"></label>'
        + '<label>Statut<select data-x="hist-statut">' + opt('', 'Tous', H.statut) + opt('cours', (hier ? 'En cours · ' : 'En cours chez moi · ') + cnt(function (x) { return famSt(x) === 'cours'; }), H.statut)
          + opt('vendu', 'Vendus · ' + cnt(function (x) { return famSt(x) === 'vendu'; }), H.statut)
          + opt('contacte', 'Contactés · ' + cnt(function (x) { return famSt(x) === 'contacte'; }), H.statut) + opt('perdu', 'Perdus ou écartés · ' + cnt(function (x) { return famSt(x) === 'perdu'; }), H.statut)
          + (hier ? '' : opt('collegue', 'Chez un collègue · ' + cnt(function (x) { return famSt(x) === 'collegue'; }), H.statut)) + '</select></label>'
        + '<label>' + (hier ? 'Résultat' : 'Mon résultat') + '<select data-x="hist-res">' + opt('', 'Tous', H.res) + opt('pas_joint', 'Pas joint · ' + cnt(function (x) { return famRes(x.resultat) === 'pas_joint'; }), H.res)
          + opt('joint', 'Joint · ' + cnt(function (x) { return famRes(x.resultat) === 'joint'; }), H.res)
          + opt('fiche', 'Contact depuis la fiche client · ' + cnt(function (x) { return famRes(x.resultat) === 'fiche'; }), H.res) + opt('clos', 'Clos · ' + cnt(function (x) { return famRes(x.resultat) === 'clos'; }), H.res)
          + opt('bacs', 'Traité dans BACS · ' + cnt(function (x) { return x.resultat === 'bacs'; }), H.res) + opt('autre', 'Autre geste · ' + cnt(function (x) { return famRes(x.resultat) === 'autre'; }), H.res) + '</select></label>'
        + '<label>Source<select data-x="hist-source">' + opt('', 'Toutes', H.source) + sources.map(function (x) { return opt(x, x, H.source); }).join('') + '</select></label>'
        + '<label class="q">Rechercher<input type="text" data-x="hist-q" placeholder="Nom, téléphone, véhicule…" value="' + esc(H.q || '') + '"></label>'
        + '</div>';
      if (H.err) return h + '<p class="alerte">' + esc(H.err) + '</p>';
      if (H.rows == null) return h + '<div class="empty">Chargement de l\'historique…</div>';
      if (!vis.length) return h + '<div class="empty">' + (rows.length ? 'Aucun lead pour ces filtres.' : 'Aucun lead traité sur cette période.') + '</div>';
      h += '<p class="hist-n">' + plural(vis.length, 'lead') + (vis.length !== rows.length ? ' sur ' + rows.length : '') + '</p>'
        + '<div class="hist-w"><table class="hist"><thead><tr><th>' + (hier ? 'Dernier geste' : 'Mon dernier geste') + '</th>' + (hier ? '<th>Par</th>' : '') + '<th>Client</th><th>Demande</th><th>Source</th><th>Site</th><th>Résultat</th><th>Statut du lead</th><th>Suite</th></tr></thead><tbody>';
      vis.forEach(function (x) {
        var suite = x.ouvert && (x.encore_a_moi || hier) && x.rappel_le ? '<span class="h-rap' + (ts(x.rappel_le) <= Date.now() ? ' du' : '') + '">' + esc(ts(x.rappel_le) <= Date.now() ? 'à rappeler' : 'rappel ' + quandRappel(x.rappel_le)) + '</span>'
          : x.tentatives ? plural(x.tentatives, 'tentative') : '';
        h += '<tr class="clic" data-a="hist-open" data-id="' + x.id_lead + '" tabindex="0">'
          + '<td>' + esc(quand(x.resultat_le)) + '</td>'
          + (hier ? '<td class="l">' + esc(Number(x.par_id_user) === Number(MOI) ? 'Moi' : propre(x.par_nom) || '—') + '</td>' : '')
          + '<td class="l"><b>' + esc(propre(x.nom) || 'Sans nom') + '</b>' + (x.telephone ? '<small>' + esc(x.telephone) + '</small>' : '') + '</td>'
          + '<td class="l">' + esc(x.vehicule || '—') + '<small>reçu le ' + esc(jour(x.recu_le)) + '</small></td>'
          + '<td>' + esc(x.source_libelle || x.source || '—') + '</td>'
          + '<td>' + esc(siteNom(x.site) || '—') + '</td>'
          + '<td class="l">' + esc(resLib(x)) + (x.note ? '<small title="' + esc(x.note) + '">' + esc(String(x.note).slice(0, 60)) + '</small>' : '') + '</td>'
          + '<td><span class="h-st ' + stCls(x) + '"' + (x.vendu_le ? ' title="Vente du ' + esc(jour(x.vendu_le)) + '"' : '') + '>' + esc(stLib(x)) + '</span>' + (x.vendu_le ? '<small>le ' + esc(jour(x.vendu_le)) + '</small>' : '') + '</td>'
          + '<td>' + suite + '</td></tr>';
      });
      return h + '</tbody></table></div>';
    }
    // ── v100 : SUIVIS — où en est la demande d'un client, quel que soit le vendeur ──
    var SUIVI_GESTE = { bacs: 'Mis à jour dans BACS', bacs_activite: 'Activité dans BACS', contact_detecte: 'Contact détecté', retour_pool: 'Revenu au Pool',
                        congelateur: 'Mis au congélateur', congelateur_retour: 'Sorti du congélateur', apv: 'Orienté après-vente', reaffectation: 'Réattribué', passation: 'Confié à un collègue', stock_equipe: 'Réparti dans l\'équipe' };
    function suiviEtat() { if (!S.suivis) S.suivis = { rows: null, err: null, q: '', t: null, seq: 0 }; return S.suivis; }
    async function chargerSuivis() {
      var X = suiviEtat(), seq = ++X.seq, sid = sitePoste();
      X.err = null; if (X.rows == null || X.q) X.rows = null; render(); suiviFocus();
      try {
        var r = await rpc('poste_site_suivis', { p_sites: sid != null ? [Number(sid)] : null, p_q: X.q ? X.q : null }) || [];
        if (seq !== X.seq) return;
        // v126 : rien sur ce site ? on cherche sur tout le périmètre (le client a pu appeler un autre site).
        var ail = [];
        if (!r.length && X.q && sid != null && sitesStats().length > 1) {
          ail = (await rpc('poste_site_suivis', { p_sites: null, p_q: X.q }) || []).filter(function (x) { return Number(x.id_site) !== Number(sid); });
          if (seq !== X.seq) return;
        }
        X.ailleurs = ail.length ? ail : null;
        X.rows = ail.length ? ail : r;
      } catch (e) { if (seq !== X.seq) return; X.rows = []; X.err = messageErreur(e); }
      if (S.tab === 'suivis') { render(); suiviFocus(); }
    }
    function suiviFocus() {
      var X = suiviEtat(); if (!X.focus) return;
      var qi = root.querySelector('[data-x="suivi-q"]'); if (qi) { try { qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); } catch (e) {} }
    }
    function suiviRecherche(v) {
      var X = suiviEtat(); X.q = String(v || '').trim(); X.focus = true;
      clearTimeout(X.t); X.t = setTimeout(chargerSuivis, 350);
    }
    function suiviOuvrir(id) {
      var x = ((S.suivis && S.suivis.rows) || []).find(function (r) { return Number(r.id_lead) === Number(id); });
      if (!x) return;
      if (x.id_client) return ficheClient(x.id_client);
      if (S.leads.some(function (l) { return Number(l.id_lead) === Number(id); })) return ouvrir(id);
      toast('Pas encore de fiche client rattachée à cette demande.', true);
    }
    function suiviGeste(x) {
      if (!x.dernier_geste) return x.premier_contact_le ? 'Premier contact' : '—';
      return RES_LIB[x.dernier_geste] || SUIVI_GESTE[x.dernier_geste] || String(x.dernier_geste).replace(/_/g, ' ');
    }
    function suiviStCls(x) {
      return x.statut === 'converti' ? 'vendu' : (x.statut === 'perdu' || x.statut === 'rejete') ? 'perdu' : x.statut === 'contacte' ? 'contacte' : 'cours';
    }
    function vueSuivis() {
      var X = suiviEtat(), sid = sitePoste(), rows = X.rows || [];
      var h = '<div class="ph"><div><h2>Suivis</h2><p>Quand un client rappelle : retrouvez sa demande et voyez où elle en est, même si un collègue la suit. '
        + (X.q ? 'La recherche porte sur toutes les demandes' : 'Les demandes déjà prises en charge (60 derniers jours, ou encore ouvertes)')
        + (sid != null ? ' de ' + esc(siteNom((siteInfo(sid) || {}).site)) : ' de votre périmètre') + '. Un clic ouvre la fiche du client.</p></div></div>'
        + '<div class="hist-f"><label class="q">Rechercher un client<input type="search" data-x="suivi-q" placeholder="Nom, téléphone, e-mail, véhicule…" value="' + esc(X.q || '') + '"></label></div>';
      if (X.err) return h + '<p class="alerte">' + esc(X.err) + '</p>';
      if (X.rows == null) return h + '<div class="empty">Recherche des demandes…</div>';
      if (!rows.length) return h + '<div class="empty">' + (X.q ? 'Aucune demande ne correspond à « ' + esc(X.q) + ' »' + (sid != null && sitesStats().length > 1 ? ', ni ici ni sur vos autres sites' : '') + '.' : 'Aucune demande prise en charge sur cette période.') + '</div>';
      var ailleurs = !!X.ailleurs;   // v126 : résultats trouvés sur un autre site
      if (ailleurs) h += '<p class="alerte-i">Aucune demande à ' + esc(siteNom((siteInfo(sid) || {}).site)) + ' pour « ' + esc(X.q) + ' ». Trouvée sur un autre de vos sites :</p>';
      h += '<p class="hist-n">' + plural(rows.length, 'demande') + (rows.length >= 300 ? ' (les 300 plus récentes : précisez la recherche)' : '') + '</p>'
        + '<div class="hist-w"><table class="hist"><thead><tr><th>Client</th><th>Demande</th><th>Suivi par</th><th>Dernier geste</th><th>Statut</th><th>Suite</th></tr></thead><tbody>';
      rows.forEach(function (x) {
        var moi = Number(x.id_user_attribue) === Number(MOI);
        var suite = x.rappel_le && ['converti', 'perdu', 'rejete'].indexOf(x.statut) === -1
          ? '<span class="h-rap' + (ts(x.rappel_le) <= Date.now() ? ' du' : '') + '">' + esc(ts(x.rappel_le) <= Date.now() ? 'rappel en retard' : 'rappel ' + quandRappel(x.rappel_le)) + '</span>'
          : (x.clos_le && ['perdu', 'rejete', 'converti'].indexOf(x.statut) !== -1 ? '<small>clos le ' + esc(jour(x.clos_le)) + '</small>' : '');
        h += '<tr class="clic" data-a="suivi-open" data-id="' + x.id_lead + '" tabindex="0">'
          + '<td class="l"><b>' + esc(propre(x.nom) || 'Sans nom') + '</b>' + (x.telephone ? '<small>' + esc(x.telephone) + '</small>' : '') + '</td>'
          + '<td class="l">' + esc(x.vehicule || x.source_libelle || '—') + '<small>' + esc([x.vehicule ? x.source_libelle : null, 'reçu le ' + jour(x.recu_le), (sid == null || ailleurs) ? siteNom(x.site) : null].filter(Boolean).join(' · ')) + '</small></td>'
          + '<td class="l">' + (x.vendeur_nom ? '<b>' + esc(moi ? 'Moi' : propre(x.vendeur_nom)) + '</b>' : '<span>Pool</span>') + '</td>'
          + '<td class="l">' + esc(suiviGeste(x)) + '<small>' + esc([x.dernier_geste_le ? quand(x.dernier_geste_le) : (x.premier_contact_le ? quand(x.premier_contact_le) : ''), x.dernier_geste_par ? propre(x.dernier_geste_par) : ''].filter(Boolean).join(' · ')) + '</small></td>'
          + '<td><span class="h-st ' + suiviStCls(x) + '">' + esc(ST_LIB[x.statut] || x.statut || '—') + '</span>' + (x.statut_bacs ? '<small>BACS : ' + esc(x.statut_bacs) + '</small>' : '') + '</td>'
          + '<td>' + suite + '</td></tr>';
      });
      return h + '</tbody></table></div>';
    }
    function histOuvrir(id) {
      var x = ((S.hist && S.hist.rows) || []).find(function (r) { return Number(r.id_lead) === Number(id); });
      if (S.leads.some(function (l) { return Number(l.id_lead) === Number(id); })) return ouvrir(id);
      if (x && x.id_client) return ficheClient(x.id_client);
      toast('Ce lead est clos et n\'a pas de fiche client rattachée.', true);
    }
    function histFiltre(t) {
      var H = histEtat(), k = t.getAttribute('data-x'), v = t.value;
      if (k === 'hist-du' || k === 'hist-au') { H[k === 'hist-du' ? 'du' : 'au'] = v; if (H.du && H.au && H.du > H.au) { if (k === 'hist-du') H.au = v; else H.du = v; } chargerHistorique(); return; }
      if (k === 'hist-q') { H.q = v; var y = FW.scrollY || 0; render(); var qi = root.querySelector('[data-x="hist-q"]'); if (qi) { try { qi.focus(); qi.setSelectionRange(v.length, v.length); } catch (e) {} } try { FW.scrollTo(0, y); } catch (e) {} return; }
      H[{ 'hist-statut': 'statut', 'hist-res': 'res', 'hist-source': 'source', 'hist-vend': 'vend' }[k]] = v; render();
    }
    function render() {
      if (!el.isConnected) return;
      if (!S.charge) {
        root.innerHTML = '<section class="situ"><p class="situ-l">' + LIB_POSTE[POSTE] + '</p><p class="situ-t">' + esc(S.erreur || 'Chargement…') + '</p>'
          + (S.erreur ? '<div><button type="button" class="btn pri" data-a="reessayer">Réessayer</button></div>' : '') + '</section>';
        return;
      }
      var y = (FW.scrollY || 0);
      var acc = S.tab === 'accueil' && (POSTE === 'vendeur' || (POSTE === 'chef' && sitePoste() != null));
      root.innerHTML = bandeauComme() + alerteBacsRefus(S.refus) + (acc ? enteteAccueil() : renderSituation()) + bandeauBacsSite()
        + (S.erreur ? '<p class="alerte">' + esc(S.erreur) + ' Les données affichées datent du dernier chargement réussi.</p>' : '')
        + '<div class="barre-o">' + renderTabs() + outils() + '</div>'
        + '<section class="act" aria-label="Leads"><div class="panel">' + renderPanel() + '</div></section>';
      try { if (FW.scrollY !== y) FW.scrollTo(0, y); } catch (e) {}
      setTimeout(function () { S.frais.clear(); }, 7000);
    }

    // ── v84 : pages d'accueil (vendeur « ma journée », chef « mon site ») ──
    function sansPlateauSite(sid) { var si = siteInfo(sid); return !!si && /^LEXUS$/i.test(String(si.reseau || '').trim()); }
    function dureeC(m) { return m < 1 ? '1 min' : duree(m); }
    function pastille(l) {
      // v142 : lead déjà essayé avec une relance programmée : c'est la relance qui compte.
      if (l.tentatives && l.rappel_le) {
        var mR = ts(l.rappel_le), aujR = memeJour(mR, 0);
        return '<span class="ac-p ' + (rappelDu(l) ? 'crit' : 'rap') + '" title="' + esc(texteRelance(l)) + '">' + esc(aujR ? hh(l.rappel_le) : jour(l.rappel_le)) + '</span>';
      }
      if (creneauAcc(l)) return acCreneau(l);   // v97
      if (l.rappel_le) {
        var auj = new Date(l.rappel_le).toDateString() === new Date().toDateString();
        return '<span class="ac-p ' + (rappelDu(l) ? 'crit' : 'rap') + '" title="' + esc(texteRappel(l)) + '">' + esc(auj ? hh(l.rappel_le) : jour(l.rappel_le)) + '</span>';
      }
      var a = attente(l);   // v124 : même mesure que l'onglet Pool
      return '<span class="ac-p ' + a.cl + '" title="' + esc(a.titre) + '"><b>' + esc(dureeC(a.m)) + '</b><small>' + esc(a.sous) + '</small></span>';
    }
    function acLigne(l, bouton, avant) {
      return '<div class="ac-l" data-a="open" data-id="' + l.id_lead + '" tabindex="0">' + pastille(l)
        + '<div class="ac-x"><b>' + esc(nomLead(l)) + '</b><span>' + esc([avant, demandeDe(l), l.source_libelle].filter(Boolean).join(' · ')) + '</span>'
        + (l.par_plateau ? '<em class="vr">Qualifié par la Vroom Team</em>' : l.tentatives ? '<em>' + esc(etatCourt(l)) + '</em>' : '')
        + (autresDemandes(l) ? '<em class="wn" title="Même client (e-mail ou téléphone) sur ce site">+ ' + plural(autresDemandes(l), 'autre demande', 'autres demandes') + '</em>' : '')
        + (accDe(l) && accDe(l).pastille_libelle ? '<div class="acc-w">' + pastilleAcc(l) + '</div>' : '') + '</div>'
        + (bouton || '') + '</div>';
    }
    function kpiTuile(v, l, cl) { return '<div class="ac-k"><b class="' + (cl || '') + '">' + esc(String(v)) + '</b><span>' + esc(l) + '</span></div>'; }
    function enteteAccueil() {
      var nom = S.comme ? propre(S.comme.nom) : propre((S.stats && S.stats.nom) || [user && user.prenom, user && user.nom].filter(Boolean).join(' '));
      var auj = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      if (POSTE === 'vendeur') {
        var ml = mesLeads(), crit = ml.filter(function (x) { return niveau(x) === 'crit'; }).length, pool = libres(null);
        var vr = ml.filter(function (x) { return x.par_plateau; }).length;
        var sid = poolVendeurSite() != null ? poolVendeurSite() : (sitesVendeur()[0] || {}).id_site;
        return '<section class="ac-h"><div class="ac-ht"><p class="ac-sup">' + esc((sid != null ? siteNom((siteInfo(sid) || {}).site) + ' · ' : '') + auj) + '</p>'
          + '<h1>Bonjour ' + esc(prenom(nom) || '') + '</h1><p class="ac-sub">' + plural(ml.length, 'client à rappeler', 'clients à rappeler') + (crit ? ', dont ' + crit + ' en retard' : '') + ' · ' + plural(pool.length, 'lead libre', 'leads libres') + ' dans le ' + esc(poolNom()) + '</p></div>'
          + '<div class="ac-ks">' + kpiTuile(ml.length, 'à rappeler') + kpiTuile(crit, 'en retard', crit ? 'r' : '') + kpiTuile(pool.length, 'dans le Pool', pool.length ? 'v' : '') + kpiTuile(vr, 'de la Vroom Team') + '</div></section>';
      }
      var s = sitePoste(), si = siteInfo(s) || {}, p = libres(s), hd = p.filter(function (x) { return niveau(x) === 'crit'; }).length;
      var ouv = S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_site) === Number(s); }), bl = bloques(s).length;
      var vr2 = S.leads.filter(function (l) { return l.par_plateau && Number(l.id_site) === Number(s); }).length;
      var pct = si.n30 ? Math.round(100 * (si.dans_sla30 || 0) / si.n30) : null;
      return '<section class="ac-h"><div class="ac-ht">' + perimetreHtml() + '<p class="ac-sup">Chef des ventes · ' + esc(auj) + '</p>'
        + '<h1>' + esc(siteNom(si.site)) + ' · aujourd\'hui</h1><p class="ac-sub">' + (p.length ? plural(p.length, 'lead attend', 'leads attendent') + ' un vendeur dans le Pool' : 'Le Pool est vide') + (bl ? ' · ' + plural(bl, 'lead demande', 'leads demandent') + ' votre intervention' : '') + '</p></div>'
        + '<div class="ac-ks">' + kpiTuile(p.length, 'dans le Pool' + (hd ? ' · ' + hd + ' hors délai' : ''), hd ? 'r' : '') + kpiTuile(ouv.length, 'chez les vendeurs') + kpiTuile(bl, 'en souffrance', bl ? 'r' : '')
        + (sansPlateauSite(s) ? '' : kpiTuile(vr2, 'de la Vroom Team')) + kpiTuile(pct == null ? '—' : pct + ' %', 'dans le délai · 30 j', pct == null ? '' : pct >= 80 ? 'v' : 'o') + '</div></section>';
    }
    function accueilVendeur() {
      var ml = mesLeads(), s = ml[0], pool = trierPool(libres(null));
      var h = '';
      var cible = s || pool.filter(function (l) { return !verrouAutre(l); })[0];
      if (cible) {
        var rs = reste(cible), libre = cible.zone === 'piscine';
        h += '<section class="ac-next"><div class="ac-nt"><p>' + (libre ? 'À prendre dans le Pool' : 'À appeler maintenant') + '</p><h2>' + esc(nomLead(cible)) + '</h2>'
          + '<span>' + esc([demandeDe(cible), cible.par_plateau ? 'qualifié par la Vroom Team' : cible.source_libelle, rs < 0 ? 'en retard de ' + dureeC(-rs) : 'délai dans ' + dureeC(rs)].filter(Boolean).join(' · ')) + '</span></div>'
          + '<div class="ac-nb">' + (libre ? '<button type="button" class="ac-go" data-a="prendre" data-id="' + cible.id_lead + '">Prendre</button>'
            : ((__lmPeutAppeler() && cible.telephone ? '<button type="button" class="fs-btn call" data-a="appeler" data-id="' + cible.id_lead + '">' + svgIc(IC.phone) + 'Appeler</button>' : '')
              + '<button type="button" class="ac-go" data-a="open" data-id="' + cible.id_lead + '">Ouvrir la fiche</button>')) + '</div></section>';
      }
      h += '<div class="ac-g v">';
      h += '<section class="ac-c"><div class="ac-ch"><b>À rappeler · ' + ml.length + '</b><span>le plus urgent en haut · les « pas joint » à l\'heure de leur rappel</span></div>'
        + (ml.length ? ml.slice(0, 8).map(function (l) { return acLigne(l); }).join('') + (ml.length > 8 ? '<button type="button" class="ac-plus" data-a="tab" data-id="arappeler">Voir les ' + ml.length + ' leads</button>' : '')
          : '<p class="ac-vide">Rien à rappeler pour l\'instant.</p>') + '</section>';
      var sidP = poolVendeurSite() != null ? poolVendeurSite() : (sitesVendeur().length === 1 ? sitesVendeur()[0].id_site : null);
      h += '<section class="ac-c pool"><div class="ac-ch"><b>' + esc(poolNom()) + ' · ' + pool.length + '</b><span>premier arrivé, premier servi · les plus urgents en haut</span></div>'
        + (pool.length ? pool.slice(0, 12).map(function (l) {
            return acLigne(l, verrouAutre(l) ? '<span class="resa-l">Réservé par ' + esc(propre(l.verrou_nom || 'un collègue')) + '</span>' : '<button type="button" class="btn pri" data-a="prendre" data-id="' + l.id_lead + '">Prendre</button>'); }).join('')
          + (pool.length > 12 ? '<button type="button" class="ac-plus" data-a="tab" data-id="pool">Voir les ' + pool.length + ' leads du Pool</button>' : '')
          : '<p class="ac-vide">Le Pool est vide.</p>')
        + '<p class="ac-pied">' + (sidP != null && !sansPlateauSite(sidP) ? 'Les demandes BACS de ce site vous arrivent par la Vroom Team ; le Pool reçoit le site web, Leboncoin, La Centrale et les e-mails. ' : '') + texteRetour() + '</p></section>';
      var rel = aRelancer().length, camp = S.mesSollis ? S.mesSollis.length : null, avis = ml.filter(function (l) { return l.par_plateau; }).length;
      h += '<aside class="ac-side"><section class="ac-c"><div class="ac-ch"><b>Aussi à faire</b></div>'
        + '<button type="button" class="ac-r" data-a="tab" data-id="relances"><span>Relances (déjà essayé)</span><b>' + rel + '</b></button>'
        + (S.comme ? '' : '<button type="button" class="ac-r" data-a="tab" data-id="campagnes"><span>Campagnes</span><b>' + (camp == null ? '›' : camp) + '</b></button>')
        + (avis ? '<div class="ac-r"><span>Leads de la Vroom Team : donnez votre avis sur la qualification dans la fiche</span><b class="o">' + avis + '</b></div>' : '')
        + '</section></aside>';
      return h + '</div>';
    }
    // ── Passations de main (26/11/2026) : ce que les vendeurs du site se sont confié ou signalé
    // sur 7 jours, et la suite donnée (rappelé, en attente, lu…). RPC passations_site.
    var PASS_MOTIF = { projet_vn: 'projet VN', projet_vo: 'projet VO', deja_suivi: 'client déjà suivi', absence: 'absence', autre: 'autre' };
    var PASS_SUITE = { traite: ['Traité', 'ok'], attente: ['En attente', 'o'], repasse: ['Repassé', ''], lu: ['Prévenu · lu', ''], non_lu: ['Prévenu · non lu', 'o'] };
    function chargerPassations(sid) {
      S.passSite = sid; S.passLe = Date.now();
      rpc('passations_site', { p_id_site: Number(sid), p_jours: 7 })
        .then(function (r) { if (S.passSite === sid) { S.pass = r || []; if (S.tab === 'accueil') render(); } })
        .catch(function () { if (S.passSite === sid) { S.pass = []; } });
    }
    function blocPassations(sid) {
      if (S.passSite !== sid || !S.passLe || Date.now() - S.passLe > 60000) { if (S.passSite !== sid) S.pass = null; chargerPassations(sid); }
      var ps = S.pass;
      var h = '<section class="ac-c pass"><div class="ac-ch"><b>Passations · 7 jours' + (ps && ps.length ? ' · ' + ps.length : '') + '</b><span>qui a confié quoi à qui</span></div>';
      if (ps == null) return h + '<p class="ac-vide">Chargement…</p></section>';
      if (!ps.length) return h + '<p class="ac-vide">Aucune passation cette semaine.</p></section>';
      return h + ps.slice(0, 8).map(function (p) {
        var su = PASS_SUITE[p.suite] || ['', ''];
        var quoi = p.confie ? [p.nb_leads ? plural(p.nb_leads, 'lead') : '', p.nb_relances ? plural(p.nb_relances, 'relance') : ''].filter(Boolean).join(' + ') + ' confié' + ((p.nb_leads + p.nb_relances) > 1 ? 's' : '') : 'prévenu';
        return '<div class="ac-p"' + (p.id_client ? ' data-a="fiche" data-id="' + esc(p.id_client) + '" tabindex="0" role="button"' : '') + '>'
          + '<div class="ac-p-h"><b>' + esc(prenom(propre(p.de))) + ' → ' + esc(prenom(propre(p.vers))) + '</b><span class="ac-p-s ' + su[1] + '">' + esc(su[0]) + '</span></div>'
          + '<div class="ac-p-c">' + esc(propre(p.client || 'Client')) + ' · ' + esc(PASS_MOTIF[p.motif] || p.motif || '') + ' · ' + esc(quoi) + ' · ' + esc(quand(p.cree_le)) + '</div>'
          + (p.note ? '<div class="ac-p-n">« ' + esc(p.note) + ' »</div>' : '') + '</div>';
      }).join('') + (ps.length > 8 ? '<p class="ac-vide">Et ' + (ps.length - 8) + ' autres cette semaine.</p>' : '') + '</section>';
    }
    function accueilChef() {
      var sid = sitePoste(), gere = manager(sid);
      var pool = trierPool(libres(sid));
      var urg = bloques(sid).slice().sort(function (a, b) { return reste(a) - reste(b); });
      var filtre = S.acFiltre || 'tous';
      var estU = function (l, u) { return String(l.univers || '').toUpperCase().indexOf(u) !== -1; };
      var vis = pool.filter(function (l) { return filtre === 'tous' || (filtre === 'hd' ? niveau(l) === 'crit' : filtre === 'vn' ? estU(l, 'VN') : estU(l, 'VO')); });
      var n = function (f) { return pool.filter(f).length; };
      var h = '<div class="ac-g c">';
      h += '<section class="ac-c urg"><div class="ac-ch"><b>À traiter maintenant · ' + urg.length + '</b></div>'
        + (urg.length ? urg.slice(0, 8).map(function (l) { return acLigne(l, '<button type="button" class="btn sm pri" data-a="open" data-id="' + l.id_lead + '">Agir</button>', l.vendeur_nom ? 'chez ' + propre(l.vendeur_nom) : ''); }).join('')
            + (urg.length > 8 ? '<button type="button" class="ac-plus" data-a="tab" data-id="bloques">Voir les ' + urg.length + ' leads</button>' : '')
          : '<p class="ac-vide">Aucun lead en souffrance chez vos vendeurs.</p>') + '</section>';
      var aAttr = pool.filter(function (l) { var g = suggestion(l); return gere && g && g.id_user; }).length;
      var libre = libreService(sid);
      h += '<section class="ac-c pool"><div class="ac-ch wrap"><div><b>' + esc(poolNom(sid)) + ' · ' + pool.length + '</b><span>' + (sansPlateauSite(sid) ? 'site sans Vroom Team : toutes les demandes BACS arrivent ici' : 'site web, Leboncoin, La Centrale, e-mails · les demandes BACS passent par la Vroom Team') + '</span></div>'
        + '<div class="ac-f">' + [['tous', 'Tous', pool.length], ['hd', 'Hors délai', n(function (l) { return niveau(l) === 'crit'; })], ['vn', 'VN', n(function (l) { return estU(l, 'VN'); })], ['vo', 'VO', n(function (l) { return estU(l, 'VO'); })]]
            .map(function (x) { return '<button type="button" class="' + (filtre === x[0] ? 'on' : '') + (x[0] === 'hd' && x[2] ? ' r' : '') + '" data-a="ac-filtre" data-id="' + x[0] + '">' + x[1] + ' · ' + x[2] + '</button>'; }).join('') + '</div>'
        + (aAttr > 1 && !libre ? '<button type="button" class="ac-go" data-a="tout-attribuer">Tout attribuer au vendeur suggéré</button>' : '') + '</div>'
        + LEGENDE_TEMPS
        + (vis.length ? vis.slice(0, 15).map(function (l) {
            var g = suggestion(l), act;
            if (!gere) act = '';
            else if (verrouAutre(l)) act = '<span class="resa-l">Réservé par ' + esc(propre(l.verrou_nom || 'un collègue')) + '</span>';
            else if (libre) act = (!S.comme ? '<button type="button" class="btn sm vr" data-a="pour-moi" data-id="' + l.id_lead + '">Pour moi</button>' : '')
              + '<button type="button" class="btn sm" data-a="open" data-id="' + l.id_lead + '" title="' + esc(g && g.id_user ? 'Suggestion : ' + propre(g.nom) + ', ' + raisonSugg(g, l) : 'Choisir le vendeur') + '">Attribuer…</button>';
            else if (g && g.id_user) act = '<span class="ac-sg" title="' + esc(raisonSugg(g, l)) + '">suggéré : <b>' + esc(prenom(g.nom)) + '</b></span><button type="button" class="btn sm pri" data-a="attribuer-sugg" data-id="' + l.id_lead + '">Attribuer</button><button type="button" class="btn sm" data-a="open" data-id="' + l.id_lead + '">Autre…</button>';
            else act = '<button type="button" class="btn sm pri" data-a="open" data-id="' + l.id_lead + '">Attribuer</button>';
            if (gere && !libre && !verrouAutre(l) && !S.comme) act += '<button type="button" class="btn sm" data-a="pour-moi" data-id="' + l.id_lead + '">Pour moi</button>';
            return acLigne(l, '<div class="ac-act">' + act + '</div>'); }).join('')
          + (vis.length > 15 ? '<button type="button" class="ac-plus" data-a="tab" data-id="pool">Voir les ' + vis.length + ' leads</button>' : '')
          : '<p class="ac-vide">' + (pool.length ? 'Aucun lead pour ce filtre.' : 'Le Pool est vide : chaque lead a son vendeur.') + '</p>') + '</section>';
      var vs = porteursDu(sid).map(function (v) {
        var mesL = S.leads.filter(function (l) { return l.zone === 'vendeur' && Number(l.id_user_attribue) === Number(v.id_user) && Number(l.id_site) === Number(sid); });
        return { v: v, o: mesL.length, r: souffranceDe(v.id_user, sid) };
      }).filter(function (x) { return !x.v.exclu || x.o; }).sort(function (a, b) { return b.r - a.r || b.o - a.o; });
      var vrs = S.leads.filter(function (l) { return l.par_plateau && Number(l.id_site) === Number(sid); });
      var st = stockDu(sid), r = S.regle[sid] || {}, MODES = { libre: 'libre-service', manuel: 'par le chef', auto: 'automatique' };
      h += '<aside class="ac-side"><section class="ac-c"><div class="ac-ch"><b>Mon équipe</b><span>ouverts · en souffrance</span></div>'
        + (vs.length ? vs.map(function (x) { return '<div class="ac-v"><i>' + esc(String(propre(x.v.nom) || '?').split(' ').map(function (w) { return w.charAt(0); }).slice(0, 2).join('')) + '</i><span>' + esc(x.v.moi ? 'Vous' : propre(x.v.nom)) + (x.v.equipe || x.v.moi ? '' : '<small>autre équipe</small>') + '</span><b>' + x.o + '</b><b class="' + (x.r ? 'r' : 'z') + '">' + x.r + '</b></div>'; }).join('')
          : '<p class="ac-vide">Aucun vendeur rattaché à ce site.</p>') + '</section>'
        + blocPassations(sid)
        + (!sansPlateauSite(sid) && vrs.length > 10 ? '<section class="ac-c"><div class="ac-ch"><b>La Vroom Team et vous</b></div>'
            + '<div class="ac-r"><span>Transmis par la Vroom Team</span><b>' + vrs.length + '</b></div>'
            + '<div class="ac-r"><span>dont pas encore rappelés</span><b class="' + (vrs.filter(function (l) { return !l.tentatives; }).length ? 'o' : '') + '">' + vrs.filter(function (l) { return !l.tentatives; }).length + '</b></div></section>' : '')
        + '<section class="ac-c"><div class="ac-ch"><b>Pilotage</b></div>'
        + '<div class="ac-r"><span>Règle d\'attribution</span><b>' + esc(MODES[r.mode] || MODES[(siteInfo(sid) || {}).mode] || '—') + '</b></div>'
        + '<button type="button" class="ac-r" data-a="tab" data-id="campagnes"><span>Campagnes</span><b>›</b></button>'
        + (st && gere ? '<button type="button" class="ac-r" data-a="solder" data-id="' + sid + '"><span>Ouverts depuis plus de 24 h</span><b class="o">' + st + ' · solder</b></button>' : '')
        + '</section></aside>';
      return h + '</div>';
    }
    // ── La fiche de traitement du lead (v83 : plein écran) ─────────────────
    function leadSuivant() {
      var D = S.dr; if (!D) return null;
      var ls = mesLeads().filter(function (x) { return Number(x.id_lead) !== Number(D.id); });
      if (!ls.length && POSTE !== 'vendeur' && D.l) ls = S.leads.filter(function (x) { return Number(x.id_lead) !== Number(D.id) && Number(x.id_site) === Number(D.l.id_site) && x.zone !== 'plateau' && manager(x.id_site); })
        .sort(function (a, b) { return ts(arrive(a)) - ts(arrive(b)); });
      return ls[0] || null;
    }
    function modeleAff(s) {
      s = String(s || '').replace(/\s+/g, ' ').trim();
      if (!s || s !== s.toUpperCase()) return s;
      return s.split(' ').map(function (w) { return /\d|-/.test(w) || w.length <= 3 ? w : w.charAt(0) + w.slice(1).toLowerCase(); }).join(' ');
    }
    function delaiTete(l) {
      if (l.zone === 'plateau') return '<div class="fx-del neutre"><b>À la Vroom Team</b><small>reçu ' + esc(quand(l.recu_le)) + '</small></div>';
      if (estCongele(l)) return '<div class="fx-del neutre"><span><b>Repris du congélateur</b><small>sans délai · ' + (l.tentatives ? plural(l.tentatives, 'tentative') : 'pas encore appelé') + '</small></span></div>';
      var crn = creneauAcc(l);   // v97 : le client a choisi l'heure de son rappel
      if (crn) {
        var tcr = tonCreneau(crn), clc = tcr === 'rouge' ? 'crit' : tcr === 'orange' ? 'warn' : 'neutre';
        return '<div class="fx-del ' + clc + '"><span><b>' + (tcr === 'rouge' ? 'Créneau manqué : ' : 'Rappel ') + esc(plageCreneau(crn)) + '</b><small>créneau choisi par le client' + (accDe(l).repondu_le ? ' ' + esc(quandAcc(accDe(l).repondu_le)) : '') + '</small></span></div>';
      }
      if (estAsap(l)) return '<div class="fx-del warn"><span><b>Le client attend un appel maintenant</b><small>réponse au message automatique' + (accDe(l).repondu_le ? ' ' + esc(quandAcc(accDe(l).repondu_le)) : '') + '</small></span></div>';
      var dep = arrive(l); if (!dep) return '';
      var sla = slaDe(l), fin = finOuvree(ts(dep), sla), now = Date.now(), rest = fin > now ? ouvrees(now, fin) : -ouvrees(fin, now);
      if (l.tentatives > 0) return '<div class="fx-del ok"><b>' + plural(l.tentatives, 'tentative') + '</b><small>arrivé ' + esc(quand(dep)) + '</small></div>';
      var part = Math.max(0, Math.min(1, 1 - rest / sla)), cl = rest <= 0 ? 'crit' : part > 0.6 ? 'warn' : 'ok';
      var coul = cl === 'crit' ? '#e24b4a' : cl === 'warn' ? '#fac055' : '#53bda7', fond = cl === 'crit' ? '#f3d6d6' : cl === 'warn' ? '#f6e6bd' : '#dcefe9';
      var txt = rest > 0 ? (rest < 60 ? Math.ceil(rest) + "'" : Math.floor(rest / 60) + 'h' + String(Math.floor(rest % 60)).padStart(2, '0')) : '!';
      return '<div class="fx-del ' + cl + '"><i style="background:conic-gradient(' + coul + ' 0 ' + Math.round(part * 100) + '%,' + fond + ' ' + Math.round(part * 100) + '% 100%)"><em>' + txt + '</em></i>'
        + '<span><b>' + (rest > 0 ? 'À rappeler avant ' + quand(fin) : -rest < 1 ? 'Délai dépassé' : 'Délai dépassé de ' + duree(-rest)) + '</b><small>délai de rappel du site : ' + slaTxt(sla) + ' ouvrées' + (POSTE === 'vendeur' ? ' · ensuite votre chef est prévenu' : '') + '</small></span></div>';
    }
    var QLIB = { projet: 'Projet', echeance: 'Échéance', reprise: 'Reprise', financement: 'Financement', modele: 'Modèle' };
    function carteVroom(l, cx) {
      var v = cx && cx.vroom;
      if (!v && !l.par_plateau && !l.qualification) return '';
      var q = (v && v.qualif) || {}, rows = Object.keys(QLIB).filter(function (k) { return q[k]; }).map(function (k) { return [QLIB[k], k === 'modele' ? modeleAff(q[k]) : q[k]]; });
      if (v && v.rdv_debut) rows.push(['RDV', quand(v.rdv_debut) + (v.rdv_vendeur ? ' avec ' + propre(v.rdv_vendeur) : '') + (v.rdv_ok === false ? ' (non posé)' : '')]);
      var note = (v && v.note) || (!rows.length ? l.qualification : '');
      var qui = v ? propre(v.agent || '') + ' · ' + quand(v.le) : (l.transfere_par_nom ? propre(l.transfere_par_nom) + ' · ' + quand(l.transfere_le) : '');
      return '<div class="fx-card vr"><div class="fx-lab vr">' + (l.par_plateau || v ? 'Ce que la Vroom Team a appris' : 'Qualification') + '</div>'
        + rows.map(function (r) { return '<div class="fx-row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('')
        + (note ? '<p class="fx-note">« ' + esc(note) + ' »</p>' : '')
        + (qui ? '<p class="fx-qui">' + esc(qui) + '</p>' : '')
        + avisPlateau(l) + '</div>';
    }
    function pointsDelco(l, cx) {
      var out = [], stock = cx.stock || [], ici = stock.filter(function (s) { return Number(s.idsite) === Number(l.id_site); })[0];
      if (ici) out.push(['Stock', 'v', ici.n + ' ' + modeleAff(ici.modele) + ' disponible' + (ici.n > 1 ? 's' : '') + ' à ' + siteNom(ici.site) + ' : il peut repartir avec une date de livraison.']);
      var ail = stock.filter(function (s) { return s !== ici; }).slice(0, 2);
      if (ail.length) out.push(['Stock groupe', 'b', (ici ? 'Aussi ' : 'Disponible ') + ail.map(function (s) { return s.n + ' à ' + siteNom(s.site); }).join(', ') + ' (' + modeleAff(ail[0].modele) + ').']);
      var p = (cx.parc || [])[0];
      if (p) out.push(['Reprise', 'b', 'Il roule en ' + [propre(p.marque), modeleAff(p.modele)].filter(Boolean).join(' ') + (p.mec ? ' de ' + String(p.mec).slice(0, 4) : '') + (p.age != null ? ' (' + p.age + ' an' + (p.age > 1 ? 's' : '') + ')' : '') + ' : la reprise est un argument.']);
      var aff = (cx.affaires || [])[0];
      if (aff) out.push(['Attention', 'o', 'Affaire ' + String(aff.statut || 'en cours').toLowerCase() + (aff.vendeur ? ' avec ' + propre(aff.vendeur) : '') + (aff.le ? ' (' + jour(aff.le) + ')' : '') + ' : ne pas le surprendre.']);
      var autres = cx.autres_demandes || [];
      if (autres.length) out.push(['Attention', 'o', plural(autres.length, 'autre demande', 'autres demandes') + ' en 18 mois, dont ' + (autres[0].vehicule ? modeleAff(autres[0].vehicule) + ' ' : '') + (autres[0].site ? 'à ' + siteNom(autres[0].site) + ' ' : '') + 'le ' + jour(autres[0].le) + '.']);
      var at = cx.atelier || {};
      if (at.n) out.push(['Angle', 'b', 'Client atelier' + (at.depuis ? ' depuis ' + String(at.depuis).slice(0, 4) : '') + ' (' + plural(at.n, 'passage') + ') : jouer la continuité, même concession, même atelier.']);
      if (!out.length) out.push(['Angle', 'b', cx.id_client ? 'Client connu, sans véhicule ni passage atelier enregistré : qualifier le projet.' : 'Inconnu du groupe : premier contact, qualifier le projet.']);
      return out.slice(0, 4);
    }
    function carteConnu(cx) {
      var p = (cx.parc || [])[0], at = cx.atelier || {}, aff = (cx.affaires || [])[0];
      var T = [
        ['Véhicule', p ? [propre(p.marque), modeleAff(p.modele)].filter(Boolean).join(' ') + (p.mec ? ' ' + String(p.mec).slice(0, 4) : '') : '—', p ? (p.immat || (p.depuis ? 'détenu depuis ' + String(p.depuis).slice(0, 4) : '')) : 'aucun véhicule connu'],
        ['Atelier', at.n ? plural(at.n, 'passage') : '—', at.dernier ? 'dernier : ' + (at.dernier.libelle || 'passage') + ' · ' + jour(at.dernier.le) : 'aucun passage connu'],
        ['Achats', cx.achats ? plural(cx.achats, 'achat') : '—', aff ? 'en cours : ' + (aff.statut || '') + (aff.vendeur ? ' · ' + propre(aff.vendeur) : '') : 'aucune affaire en cours']
      ];
      return '<div class="fx-card"><h3 class="fx-t">Ce que le groupe sait de lui</h3><div class="fx-tiles">' + T.map(function (t) {
        return '<div><span>' + t[0] + '</span><b>' + esc(t[1]) + '</b><small>' + esc(t[2]) + '</small></div>'; }).join('') + '</div></div>';
    }
    var FIL_K = { bacs: '#acc5e4', vroom: '#2a5ea9', od: '#7a98c5', appel: '#53bda7', msg: '#e6a817', rdv: '#2a5ea9', atelier: '#fac055', affaire: '#2c7a68' };
    var ODLIB = { attribue: 'attribué', contacte: 'contacté', perdu: 'perdu', converti: 'vendu', rejete: 'écarté' };
    function filClient(cx) {
      var f = (cx.fil || []).filter(function (e) {
        if (e.k !== 'od') return true;
        var m = /One Data : (\S+) → (\S+)(?: · (.*))?$/.exec(e.quoi || ''); if (!m) return true;
        if (m[1] === m[2] || !ODLIB[m[2]] || m[3] === 'bacs' || m[3] === 'hors_perimetre' || m[3] === 'plateau') return false;
        e.quoi = 'Lead ' + ODLIB[m[2]] + (m[3] && !/^(joint|prise)$/.test(m[3]) ? ' · ' + m[3].replace(/_/g, ' ') : '');
        return true;
      });
      var sf = (cx.sites_fil || []).map(function (i) { var si = siteInfo(i); return si ? siteNom(si.site) : null; }).filter(Boolean);
      return '<div class="fx-card"><div class="fx-th"><h3 class="fx-t">Fil du client</h3><small>' + (sf.length ? 'Contacts avec ' + esc(sf.join(', ')) + ' · ' : '') + 'BACS, One Data, Vroom Team, appels, messages, RDV, atelier</small></div>'
        + (f.length ? f.slice(0, 12).map(function (e) {
            return '<div class="fx-fil"><span class="q">' + esc(quand(e.le)) + '</span><i style="background:' + (FIL_K[e.k] || '#acc5e4') + '"></i><span class="t">' + esc(e.quoi) + (e.par ? '<small>' + esc(propre(e.par)) + '</small>' : '') + '</span></div>'; }).join('')
          : '<p class="hint">' + (cx.fil ? 'Rien d\'autre que cette demande.' : 'Chargement…') + '</p>') + '</div>';
    }
    function renderDrawer() {
      var D = S.dr; if (!D) return;
      var l = D.l;
      var x = '<button type="button" class="x" data-a="close" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
      $drawer.classList.add('full');
      if (!l) { $drawer.innerHTML = '<header class="dr-h"><div><h2>Chargement…</h2></div>' + x + '</header>'; return; }
      var gere = manager(l.id_site);
      var mien = estMien(l);
      var cx = D.cx || {};
      var retour = S.cell ? '<button type="button" class="fx-ret" data-a="retour-liste"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Retour à la liste</button>'
        : '<button type="button" class="fx-ret" data-a="close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>' + (POSTE === 'vendeur' ? 'Mes leads' : 'Les leads') + '</button>';
      var canaux = [['Appeler', 'appel', 'call', IC.phone], ['SMS', 'sms', 'sms', IC.sms], ['WhatsApp', 'wa', 'wa', IC.wa], ['E-mail', 'mail', 'mail', IC.mail]]
        .filter(function (c) { return c[1] !== 'appel' || __lmPeutAppeler(); }).map(function (c) {
          return '<button type="button" class="fs-btn ' + c[2] + (D.canal === c[1] ? ' on' : '') + '" data-a="canal" data-id="' + c[1] + '"' + ((c[1] === 'mail' ? !l.email : !l.telephone) ? ' disabled' : '') + '>' + svgIc(c[3]) + c[0] + '</button>'; }).join('')
        + (mien ? '<button type="button" class="fs-btn passer" data-a="passer" data-id="' + l.id_lead + '" title="Inviter un collègue sur ce client, ou lui confier le suivi">' + svgIc(PM_ICONE) + 'Passer la main</button>' : '');
      var ml = mesLeads(), pos = ml.findIndex(function (z) { return Number(z.id_lead) === Number(l.id_lead); });
      var sv = leadSuivant();
      var chez = l.vendeur_nom ? 'chez ' + propre(l.vendeur_nom) : l.zone === 'piscine' ? 'dans le Pool' : l.zone === 'plateau' ? 'à la Vroom Team' : '';
      var h = '<header class="fx-h">' + retour
        + '<div class="fx-id"><p class="fx-sup">' + esc([pos !== -1 ? 'Lead ' + (pos + 1) + ' sur ' + ml.length + ' à traiter' : null, siteNom(l.site), chez].filter(Boolean).join(' · ')) + '</p>'
        + '<h2>' + esc(nomLead(l)) + (l.par_plateau ? ' <span class="fx-pill">Qualifié par la Vroom Team</span>' : '') + pastilleAcc(l) + '</h2></div>'
        + delaiTete(l)
        + (sv ? '<button type="button" class="fx-ret" data-a="suivant">Lead suivant<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>' : '')
        + x + '</header>';
      // colonne 1 : la demande
      var c1 = '<div class="fx-card"><div class="fx-lab">La demande</div>' + demandeHaut(l)
        + '<dl class="dl">' + [['Source', l.source_libelle], ['Campagne', l.campagne], ['Reçu le', quand(l.recu_le)], ['Statut BACS', l.statut_bacs]]
          .filter(function (y) { return y[1]; }).map(function (y) { return '<dt>' + y[0] + '</dt><dd>' + esc(y[1]) + '</dd>'; }).join('') + '</dl></div>'
        + carteVroom(l, cx)
        + '<div class="fx-card"><div class="fx-lab">Coordonnées</div><p class="fx-tel">' + (l.telephone ? esc(telAff(l.telephone)) : 'Aucun numéro') + '</p>'
        + (l.email ? '<p class="hint" style="word-break:break-word">' + esc(l.email) + '</p>' : '')
        + (cx.consentement ? '<p class="fx-ok">' + (cx.consentement.valide ? 'Consentements recueillis ✓' : 'Consentements à recueillir') + '</p>' : '')
        + (l.id_client ? '<button type="button" class="lien fiche-l" data-a="fiche" data-id="' + l.id_client + '">Ouvrir la fiche client ›</button>' : '') + '</div>'
        + (D.envois && D.envois.length ? '<div class="fx-card">' + sectionBacs() + '</div>' : '');
      // colonne 2 : l'appel et le contexte
      var prochain = POSTE === 'vendeur' || mien ? (l.tentatives ? 'Rappeler ' + prenom(nomLead(l)) : 'Appeler ' + prenom(nomLead(l))) : 'Contacter ' + prenom(nomLead(l));
      var v = cx.vroom, sous = v && v.rdv_debut && v.rdv_ok !== false ? 'RDV déjà posé par la Vroom Team : ' + quand(v.rdv_debut) + (v.rdv_vendeur ? ' avec ' + propre(v.rdv_vendeur) : '') + ' · à confirmer'
        : (l.telephone ? telAff(l.telephone) : 'Aucun numéro dans la demande');
      var c2 = '<div class="fx-call"><div class="t"><b>' + esc(prochain) + '</b><small>' + esc(sous) + '</small></div><div class="canaux">' + canaux + '</div></div>'
        + carteAcc(l)
        + composeHtml(l)
        + '<div class="fx-card"><div class="fx-th"><h3 class="fx-t"><span class="fx-d">D</span>Delco · ce qu\'il faut savoir avant d\'appeler</h3></div>'
        + (D.cx ? '<div class="fx-delco">' + pointsDelco(l, cx).map(function (p) { return '<div><b class="' + p[1] + '">' + esc(p[0]) + '</b><p>' + esc(p[2]) + '</p></div>'; }).join('') + '</div>' : '<p class="hint">Delco lit le dossier du client…</p>') + '</div>'
        + (D.cx ? carteConnu(cx) : '') + filClient(cx);
      // colonne 3 : délais et gestes
      var del = '';
      if (l.zone !== 'plateau' && !estCongele(l)) {
        if (l.transfere_le) del += '<div><span>Vroom Team</span><span class="tm ok"><b>transmis en ' + duree(ouvrees(ts(l.recu_le), ts(l.transfere_le), OUV_VROOM)) + '</b><small>après réception</small></span></div>';
        del += '<div><span>Sur le site</span>' + (mins(l.arrive_le) >= 1440 ? '<span class="tm crit"><b>' + duree(mins(l.arrive_le)) + '</b><small>arrivé le ' + esc(quand(l.arrive_le)) + '</small></span>' : tmO(l.arrive_le, l.sla_site || 60, 'sans contact · SLA ' + slaTxt(l.sla_site || 60))) + '</div>';
        if (l.zone === 'vendeur' && l.attribue_le) del += '<div><span>Chez ' + esc(prenom(l.vendeur_nom)) + ' depuis</span>' + tmO(l.attribue_le, 30, l.tentatives ? plural(l.tentatives, 'tentative') : 'sans appel') + '</div>';
      }
      var c3 = '<div class="fx-card"><h3 class="fx-t">' + (POSTE === 'vendeur' || (mien && !gere) ? 'Résultat de l\'appel' : 'Que faire de ce lead ?') + '</h3>'
        + '<div class="dr-f fx-act">' + piedDrawer(l, gere, mien) + '</div></div>'
        + (del ? '<div class="fx-card"><div class="fx-lab">Délais</div><div class="delais">' + del + '</div></div>' : '')
        + (estCongele(l) && (mien || gere) ? '<div class="fx-card"><div class="fx-lab">Congélateur</div><p class="hint">Lead repris du congélateur : aucun délai, aucune alerte. S\'il n\'aboutit pas, remettez-le pour un collègue.</p><div class="row"><button type="button" class="btn" data-a="rendre" data-id="' + l.id_lead + '">Remettre au congélateur</button></div></div>' : '');
      h += '<div class="dr-b fx-g"><aside class="fx-c1">' + c1 + '</aside><section class="fx-c2">' + c2 + '</section><aside class="fx-c3">' + c3 + '</aside></div>';
      if (D.demo) h = h.replace('<div class="dr-b fx-g">', '<p class="demo">Fiche d\'exemple de la visite guidée : rien n\'est enregistré.</p><div class="dr-b fx-g">');
      var top = $drawer.scrollTop;
      $drawer.innerHTML = h;
      $drawer.classList.toggle('composing', !!(D.canal && D.canal !== 'appel'));
      $drawer.scrollTop = top;
    }
    // v69 : la demande initiale du client, visible du premier coup d'œil.
    function demandeHaut(l) {
      var brut = String(l.message || ''), m = brut.match(/^\s*\[([^\]]*)\]\s*/), type = m ? m[1] : '';
      var msg = brut.replace(/^\s*\[[^\]]*\]\s*/, '').trim();
      var veh = l.vehicule || '';
      if (!msg && !veh && !l.campagne) return '';
      var long = msg.length > 220, ouvert = S.dr && S.dr.demOuverte;
      return '<div class="dem-h' + univCls(l) + '"><div class="dem-t"><span>Demande du client</span>' + (l.univers ? '<em class="u' + univCls(l) + '">' + l.univers + '</em>' : '') + (type ? '<em>' + esc(type) + '</em>' : '') + '<small>' + esc(quand(l.recu_le)) + '</small></div>'
        + (veh ? '<p class="dem-v">' + esc(veh) + '</p>' : '')
        + (msg ? '<p class="dem-m' + (long && !ouvert ? ' court' : '') + '">« ' + esc(msg) + ' »</p>' + (long ? '<button type="button" class="lien" data-a="dem-plus">' + (ouvert ? 'Réduire' : 'Lire toute la demande') + '</button>' : '')
          : (l.campagne ? '<p class="dem-m">' + esc(l.campagne) + '</p>' : ''))
        + '</div>';
    }
    function piedDrawer(l, gere, mien) {
      var D = S.dr, h = '';
      if (l.zone === 'plateau') return '<p class="hint">Ce lead est encore à la Vroom Team : il arrivera sur le site une fois qualifié.</p>';
      var libre = l.zone === 'piscine' && !verrouAutre(l);
      if (POSTE === 'vendeur' || (mien && !gere)) {
        if (l.zone === 'piscine') {
          if (!libre) return '<p class="hint">' + esc(propre(l.verrou_nom || 'Un collègue')) + ' regarde ce lead, jusqu\'à ' + hh(l.verrou_jusqu) + '.</p>';
          return '<div class="row"><button type="button" class="btn pri" data-a="prendre" data-id="' + l.id_lead + '">Prendre ce lead</button><span class="hint">Il passe à votre nom, dans « À faire ».</span></div>';
        }
        if (!mien) return '<p class="hint">Ce lead est suivi par ' + esc(propre(l.vendeur_nom || 'un collègue')) + '.</p>';
        return piedResultat(l);
      }
      // Chef des ventes (ou direction qui encadre le site)
      if (!gere) return '<p class="hint">Vue de pilotage. Le chef des ventes du site agit sur ce lead.</p>';
      var mode = D.mode || (mien ? 'resultat' : 'attribuer');
      var MODES = [['attribuer', l.id_user_attribue ? 'Réattribuer' : 'Attribuer'], ['resultat', 'Résultat d\'appel'], ['renvoyer', 'Autre site'], ['clore', 'Clore']];
      h += '<div class="issues" role="radiogroup" aria-label="Geste">' + MODES.map(function (m) { return '<button type="button" role="radio" aria-checked="' + (m[0] === mode) + '" class="' + (m[0] === mode ? 'on' : '') + '" data-a="mode" data-id="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>';
      if (mode === 'attribuer') {
        h += '<div class="row"><select id="dr-vendeur" aria-label="Vendeur">' + optionsVendeurs(l.id_site, l.id_user_attribue) + '</select><button type="button" class="btn pri" data-a="attribuer" data-id="' + l.id_lead + '|dr">' + (l.id_user_attribue ? 'Réattribuer' : 'Attribuer') + '</button></div>'
          + '<div class="row">' + (l.sf_lead_id && !sansPlateau(l) ? '<button type="button" class="btn vr" data-a="confier" data-id="' + l.id_lead + '">Confier à la Vroom Team</button>' : '')
          + (l.id_user_attribue ? '<button type="button" class="btn" data-a="rendre" data-id="' + l.id_lead + '">' + libRendre(l) + '</button>' : '')
          + (!l.id_user_attribue && libre && chefVend(l.id_site) ? '<button type="button" class="btn vr" data-a="prendre" data-id="' + l.id_lead + '">Je le prends</button>' : '') + '</div>';
      } else if (mode === 'resultat') {
        h += piedResultat(l, true);
      } else if (mode === 'renvoyer') {
        h += '<div class="row"><select id="dr-site" aria-label="Site">' + sitesRenvoi(l).map(function (s) { return '<option value="' + s.id_site + '">' + esc(siteNom(s.site)) + ' · ' + esc(propre(s.reseau || '')) + '</option>'; }).join('') + '</select><button type="button" class="btn pri" data-a="renvoyer" data-id="' + l.id_lead + '|dr">Renvoyer</button></div>'
          + '<p class="hint">Le lead part dans le Pool du site choisi (ou chez le vendeur du tour de rôle), avec son délai remis à zéro.' + (l.sf_lead_id ? ' BACS reçoit le nouveau site.' : '') + '</p>';
      } else {
        h += piedClore(l);
      }
      return h;
    }
    function piedResultat(l, dansChef) {
      var D = S.dr, r = D.res || 'rdv';
      var RES = [['rdv', 'Joint · RDV'], ['joint', 'Joint · sans RDV'], ['pasjoint', 'Pas joint'], ['clore', 'Clore']];
      var h = '<p class="hint">Après l\'appel, dites ce qui s\'est passé :</p><div class="issues" role="radiogroup" aria-label="Résultat de l\'appel">' + RES.map(function (x) {
        return '<button type="button" role="radio" aria-checked="' + (x[0] === r) + '" class="' + (x[0] === r ? 'on ' + x[0] : '') + '" data-a="res" data-id="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
      // v56 : client joint mais lead sans fiche -> d'abord la fiche.
      if ((r === 'rdv' || r === 'joint') && sansFiche(l)) return h + blocRattacher(l);
      h += '<div class="row">';
      if (r === 'rdv') {
        if (!l.id_client) h += '<span class="hint">Pas de fiche client rattachée : le rendez-vous ne peut pas être posé ici.</span>';
        else return h + '</div>' + formRdv(l);
      } else if (r === 'joint') {
        h += '<input type="text" id="res-note" placeholder="Ce qui a été dit (facultatif)" aria-label="Note"><button type="button" class="btn pri" data-a="joint" data-id="' + l.id_lead + '">Enregistrer le contact</button>';
      } else if (r === 'pasjoint') {
        h += '</div>' + formRappel(l) + '<div class="row">';
        h += '<input type="text" id="res-note" placeholder="Messagerie, numéro erroné…" aria-label="Note"><button type="button" class="btn pri" data-a="pasjoint" data-id="' + l.id_lead + '">Noter la tentative ' + ((l.tentatives || 0) + 1) + ' sur 3</button>';
      } else {
        return h + '</div>' + piedClore(l);
      }
      h += '</div>';
      if (!dansChef) h += '<div class="row pied"><span class="hint">' + (l.sf_lead_id ? 'Lead BACS : le RDV et la clôture partent aussi dans BACS.' : 'Lead hors BACS : tout est enregistré dans One Data.') + '</span><button type="button" class="btn sm ghost" data-a="rendre" data-id="' + l.id_lead + '">' + libRendre(l) + '</button></div>';
      return h;
    }
    // v88 : la prochaine tentative, choisie par le vendeur.
    function dansMin(m) { var d = new Date(Date.now() + m * 60000); d.setSeconds(0, 0); d.setMinutes(Math.ceil(d.getMinutes() / 5) * 5); return d; }
    function aujA(hr) { var d = new Date(); d.setHours(hr, 0, 0, 0); return d; }
    function rappelsRapides() {
      var n = new Date(), t = [['Dans 1 h', dansMin(60)], ['Dans 2 h', dansMin(120)]];
      if (n.getHours() < 17) t.push(['Ce soir 18:00', aujA(18)]);
      t.push(['Demain 09:00', demainA(9)], ['Demain 14:00', demainA(14)]);
      return t;
    }
    function formRappel(l) {
      var D = S.dr;
      if (!D.rappel) D.rappel = dateLocale(dansMin(120));
      return '<div class="rdvf rap-f"><div class="q"><span>Prochaine tentative</span><div class="chips">' + rappelsRapides().map(function (x) {
          var v = dateLocale(x[1]); return '<button type="button" class="qk' + (D.rappel === v ? ' on' : '') + '" data-a="rappel-quand" data-id="' + v + '">' + x[0] + '</button>'; }).join('') + '</div>'
        + '<div class="row"><input type="datetime-local" id="res-rappel" value="' + esc(D.rappel) + '" min="' + esc(dateLocale(new Date())) + '" aria-label="Date et heure du prochain appel">'
        + '<span class="hint">Le lead reste dans vos leads à rappeler, rangé à cette heure.</span></div></div></div>';
    }
    // ── v62 : modèles de messages adaptés au lead ─────────────────────────
    // v79 : réseaux sans plateau VROOM (Lexus).
    function sansPlateau(l) { return /^LEXUS$/i.test(String((l && l.reseau) || '').trim()); }
    // v80 : chef des ventes qui vend aussi (site Lexus, ou leads à son nom).
    function chefVend(sid) {
      if (POSTE !== 'chef') return false;
      sid = sid != null ? sid : sitePoste();
      if (sid == null || !manager(sid)) return false;
      return sansPlateau(siteInfo(sid)) || mesLeads().some(function (l) { return Number(l.id_site) === Number(sid); });
    }
    function mesLeadsDu(sid) { return mesLeads().filter(function (l) { return sid == null || Number(l.id_site) === Number(sid); }); }
    function vueMesLeadsChef() {
      var ls = mesLeadsDu(sitePoste());
      var h = '<div class="list">';
      if (!ls.length) h += '<div class="empty">Aucun lead à votre nom. Prenez-en dans le Pool avec « Je le prends ».</div>';
      ls.forEach(function (l) { h += ligneAction(l, 'appeler'); });
      return h + '</div><p class="foot">Les leads que vous avez pris ou qui vous sont attribués. ' + texteRetour() + '</p>';
    }
    function estVO(l) { return /\bVO\b|occasion/i.test(l.vehicule || '') || /centrale|leboncoin|lbc|autoscout|paru|spoticar|vo/i.test((l.source || '') + ' ' + (l.source_libelle || '')); }
    function vehCourt(l) { var v = String(l.vehicule || '').replace(/\s+/g, ' ').trim(); return v ? (v.length > 60 ? v.slice(0, 58) + '…' : v) : ''; }
    function salut(l) {
      var s = String(l.nom || '').trim(), m = /^([A-ZÀ-ÖØ-Ý'’ -]{2,}?)\s+(.*[a-zà-ÿ].*)$/.exec(s);
      return m ? propre(m[2]) + ' ' + propre(m[1]) : nomLead(l);
    }
    // v76 : modèles de la base (Administration › Modèles de messages)
    var CANAL_MOD = { sms: 'sms', wa: 'whatsapp', mail: 'email' };
    function odGlobalLm() { try { return FW.OD || window.OD || null; } catch (e) { return window.OD || null; } }
    function modelesApi() {
      var api = (FW && FW.__OD_MODELES__) || window.__OD_MODELES__;
      if (api) return Promise.resolve(api);
      var o = odGlobalLm(), e = o && o.manifest && o.manifest.modeles;
      if (!e || !e.cdn_url) return Promise.resolve(null);
      if (!window.__odModelesP) window.__odModelesP = new Promise(function (res) {
        var sc = document.createElement('script'); sc.src = e.cdn_url; sc.async = true;
        sc.onload = function () { res(window.__OD_MODELES__ || (FW && FW.__OD_MODELES__) || null); };
        sc.onerror = function () { window.__odModelesP = null; res(null); };
        document.head.appendChild(sc);
      });
      return window.__odModelesP;
    }
    function chargerModelesLead(D, act) {
      D.modDb = null; D.modEtat = 'charge';
      modelesApi().then(function (api) {
        if (!api) return null;
        return api.lister({ canal: CANAL_MOD[act], idLead: D.l.id_lead, idClient: D.l.id_client, idSite: D.l.id_site, contexte: 'lead' });
      }).then(function (liste) {
        if (S.dr !== D || D.canal !== act) return;
        var vo = estVO(D.l);
        D.modDb = (liste || []).filter(function (m) { return m.univers === 'tous' || m.univers === (vo ? 'VO' : 'VN'); });
        D.modEtat = D.modDb.length ? 'ok' : 'vide';
        if (D.tpl != null) D.tpl = null;
        renderDrawerPreserve();
      }, function () {
        if (S.dr !== D || D.canal !== act) return;
        D.modEtat = 'ko'; renderDrawerPreserve();
      });
    }
    function modeles(canalId, l) {
      var D = S.dr;
      if (D && D.modEtat === 'ok' && D.modDb && D.modDb.length && D.canal === canalId) {
        var relanceDb = (l.tentatives || 0) > 0, cible = relanceDb ? 'appel_manque' : (estVO(l) ? 'vehicule_dispo' : 'premier_contact');
        var MD = D.modDb.map(function (m) { return { k: m.titre, t: m.corps, s: m.objet || '', id: m.id, manq: m.manquantes || [], cat: m.categorie,
          m: canalId === 'wa' ? 'Modèle WhatsApp validé par Meta : votre phrase s\'insère après la présentation.' : null }; });
        var ir = MD.findIndex(function (x) { return x.cat === cible; });
        if (ir < 0) ir = MD.findIndex(function (x) { return x.cat === 'premier_contact'; });
        if (ir < 0) ir = 0;
        MD.forEach(function (x, i) { x.reco = i === ir; });
        return MD;
      }
      return modelesEnDur(canalId, l);
    }
    function modelesEnDur(canalId, l) {
      var cli = salut(l), moi = prenom((S.stats && S.stats.nom) || '') || 'votre conseiller', site = siteNom(l.site) || 'notre concession';
      var v = vehCourt(l), vo = estVO(l), relance = (l.tentatives || 0) > 0;
      var leVeh = v ? 'le ' + v : 'votre projet', duVeh = v ? 'du ' + v : 'de votre projet', auVeh = v ? 'au sujet du ' + v : 'au sujet de votre demande';
      var M;
      if (canalId === 'sms') M = [
        { k: 'Premier contact', t: 'Bonjour ' + cli + ', ' + moi + ' de ' + site + '. J\'ai bien reçu votre demande ' + (v ? 'pour ' + leVeh : '') + '. À quel moment puis-je vous appeler ?' },
        vo ? { k: 'Véhicule disponible', t: 'Bonjour ' + cli + ', ' + leVeh + ' est toujours disponible à ' + site + '. Je peux vous le réserver pour un essai : quel jour vous arrange ? ' + moi }
           : { k: 'Proposer un essai', t: 'Bonjour ' + cli + ', je vous propose un essai ' + duVeh + ' cette semaine à ' + site + '. Plutôt en semaine ou le samedi ? ' + moi },
        { k: 'Après un appel manqué', t: 'Bonjour ' + cli + ', j\'ai essayé de vous joindre ' + auVeh + '. Répondez simplement à ce SMS avec un créneau qui vous convient. ' + moi + ', ' + site }];
      else if (canalId === 'wa') M = [
        { k: 'Premier contact', m: 'Modèle WhatsApp validé par Meta : votre phrase s\'insère après la présentation.', t: 'Vous nous avez écrit ' + auVeh + ' : je peux répondre à vos questions ici.' },
        vo ? { k: 'Véhicule disponible', m: 'Modèle WhatsApp validé par Meta.', t: (v ? 'Le ' + v : 'Le véhicule') + ' est toujours disponible, je peux vous envoyer ses photos et son historique.' }
           : { k: 'Proposer un essai', m: 'Modèle WhatsApp validé par Meta.', t: 'Je peux vous proposer un essai ' + duVeh + ' cette semaine.' },
        { k: 'Après un appel manqué', m: 'Modèle WhatsApp validé par Meta.', t: 'J\'ai essayé de vous joindre ' + auVeh + '.' }];
      else M = [
        vo ? { k: 'Réponse à votre annonce', s: 'Votre demande pour ' + (v ? leVeh : 'notre véhicule'), t: 'Bonjour ' + cli + ',\n\nMerci pour votre intérêt pour ' + (v ? leVeh : 'notre véhicule') + '. Il est disponible à ' + site + '.\n\nJe vous propose de venir l\'essayer : quel jour vous conviendrait ?\n\n' + moi + '\n' + site }
           : { k: 'Réponse à votre demande', s: 'Votre projet' + (v ? ' ' + v : ''), t: 'Bonjour ' + cli + ',\n\nMerci pour votre demande ' + (v ? 'concernant ' + leVeh : '') + '. Je reste à votre disposition pour vous présenter les offres du moment.\n\nJe vous propose un essai à ' + site + ' : quel jour vous conviendrait ?\n\n' + moi + '\n' + site },
        { k: 'Estimation de votre reprise', s: 'Estimation de votre véhicule actuel', t: 'Bonjour ' + cli + ',\n\nPour préparer votre projet, je peux estimer votre véhicule actuel. Envoyez-moi sa carte grise et son kilométrage, ou passez 20 minutes à ' + site + '.\n\n' + moi },
        { k: 'Après un appel manqué', s: 'Votre demande · ' + site, t: 'Bonjour ' + cli + ',\n\nJ\'ai essayé de vous joindre ' + auVeh + '. Indiquez-moi un créneau de rappel en répondant à ce message.\n\n' + moi + '\n' + site }];
      // Conseillé : après un appel manqué, le message qui le dit ; sinon le premier.
      var reco = relance ? M.length - 1 : 0;
      M.forEach(function (x, i) { x.reco = i === reco; });
      return M;
    }
    function composeHtml(l) {
      var D = S.dr;
      if (!D || !D.canal || D.canal === 'appel') return '';
      var lib0 = { sms: 'SMS', wa: 'WhatsApp', mail: 'E-mail' }[D.canal];
      if (D.modEtat === 'charge') return '<section class="compose ' + D.canal + '"><h3>' + lib0 + ' · modèles adaptés à ce lead</h3><p class="hint">Préparation des modèles…</p></section>';
      var M = modeles(D.canal, l), i = D.tpl == null ? M.findIndex(function (x) { return x.reco; }) : D.tpl;
      if (i < 0 || i >= M.length) i = 0;
      var m = M[i], lib = lib0;
      var txt = D.txt != null ? D.txt : m.t, subj = D.subj != null ? D.subj : (m.s || '');
      return '<section class="compose ' + D.canal + '"><h3>' + lib + ' · modèles adaptés à ce lead</h3><div class="tpls">' + M.map(function (x, j) {
          return '<button type="button" class="tpl' + (j === i ? ' on' : '') + '" data-a="tpl" data-id="' + j + '">' + esc(x.k) + (x.reco ? '<span class="reco">conseillé</span>' : '') + '</button>'; }).join('') + '</div>'
        + (m.m ? '<p class="hint">' + esc(m.m) + '</p>' : '')
        + (m.manq && m.manq.length ? '<p class="hint err">À compléter dans le texte : ' + esc(m.manq.join(', ')) + '.</p>' : '')
        + (D.canal === 'mail' ? '<input type="text" id="cp-subj" value="' + esc(subj) + '" aria-label="Objet">' : '')
        + '<textarea id="cp-txt" rows="' + (D.canal === 'mail' ? 7 : 3) + '" aria-label="Message">' + esc(txt) + '</textarea>'
        + '<div class="row"><span class="hint">' + (D.canal === 'wa' ? 'La fenêtre WhatsApp s\'ouvre avec ce motif : vous relisez puis envoyez.' : 'La fenêtre ' + lib + ' s\'ouvre avec ce texte : vous relisez puis envoyez.') + '</span>'
        + '<button type="button" class="btn pri" data-a="canal-ouvrir">Ouvrir dans ' + lib + '</button><button type="button" class="btn ghost sm" data-a="canal-fermer">Annuler</button></div></section>';
    }
    var OBJETS_RDV = ['RDV Vente', 'Essai', 'Estimation de reprise', 'Livraison VN', 'Livraison VO'];
    function creneau(j, hr) { var d = new Date(); d.setDate(d.getDate() + j); d.setHours(hr, 0, 0, 0); return d; }
    function samediProchain() { var d = new Date(); var k = (6 - d.getDay() + 7) % 7 || 7; return creneau(k, 10); }
    function formRdv(l) {
      var D = S.dr, f = D.rdvF || (D.rdvF = { objet: estVO(l) ? 'Essai' : 'RDV Vente', date: dateLocale(creneau(1, 10)), duree: '60', inv: [], com: '' });
      var invS = S.invitables[l.id_site];
      if (!invS) chargerInvitables(l.id_site);
      var inv = (invS || []).filter(function (u) { return Number(u.id_user) !== Number(l.id_user_attribue || MOI); });
      var choisis = inv.filter(function (u) { return f.inv.indexOf(Number(u.id_user)) !== -1; });
      var h = '<div class="rdvf">'
        + '<div class="q"><span>Objet <em class="bacs-tag">libellés BACS</em></span><div class="chips">' + OBJETS_RDV.map(function (o) {
            return '<button type="button" class="qk' + (f.objet === o ? ' on' : '') + '" data-a="rdv-objet" data-id="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div></div>'
        + '<div class="q"><span>Quand</span>'
        + '<div class="row"><input type="datetime-local" id="rdv-date" value="' + esc(f.date) + '" aria-label="Date et heure"><select id="rdv-duree" aria-label="Durée">'
        + [['30', '30 min'], ['60', '1h00'], ['90', '1h30'], ['120', '2h00']].map(function (d) { return '<option value="' + d[0] + '"' + (f.duree === d[0] ? ' selected' : '') + '>' + d[1] + '</option>'; }).join('') + '</select></div></div>'
        + '<div class="q"><span>Inviter un collègue</span><div class="inv-l">'
        + choisis.map(function (u) { return '<span class="inv-t">' + esc(propre(u.nom)) + '<button type="button" data-a="rdv-inv" data-id="' + u.id_user + '" aria-label="Retirer ' + esc(propre(u.nom)) + '">\u00d7</button></span>'; }).join('')
        + (invS == null ? '<span class="hint">Chargement des collègues…</span>' : !inv.length ? '<span class="hint">Aucun collègue du site à inviter.</span>'
          : '<div class="k-vend-sel"><button type="button" class="k-vend k-vend-btn" data-a="inv-menu" aria-expanded="' + !!D.invMenu + '"><span class="k-vend-l">Collègue</span><span class="k-vend-n">' + (choisis.length ? 'Ajouter' : 'Choisir') + ' <span class="k-caret">\u25be</span></span></button>'
            + (D.invMenu ? '<div class="k-vpanel"><input type="text" class="k-vsearch" data-x="inv-q" placeholder="Rechercher un collègue…" value="' + esc(D.invQ || '') + '"><div class="k-vlist">' + listeInvites(inv, f) + '</div></div>' : '') + '</div>')
        + '</div></div>'
        + '<div class="q"><span>Commentaire</span><textarea id="rdv-com" rows="2" placeholder="Ex. vient avec sa Clio pour la reprise, préparer le véhicule">' + esc(f.com) + '</textarea></div>'
        + '<div class="row"><button type="button" class="btn vr big" data-a="rdv" data-id="' + l.id_lead + '">Valider le rendez-vous</button></div>'
        + '<p class="hint">' + (l.sf_lead_id ? 'Le rendez-vous part dans l\'agenda One Data et dans BACS, avec son objet et ses invités.' : 'Le rendez-vous part dans l\'agenda One Data.') + '</p></div>';
      return h;
    }
    // Liste du menu « Collègue » : mêmes groupes que la gestion des ventes.
    function listeInvites(inv, f) {
      var q = String((S.dr && S.dr.invQ) || '').toLowerCase().trim(), last = null, h = '';
      inv.filter(function (u) { return !q || String(propre(u.nom)).toLowerCase().indexOf(q) !== -1; }).forEach(function (u) {
        var g = u.groupe || 'Vendeurs';
        if (g !== last) { h += '<div class="k-vgroup">' + esc(g) + '</div>'; last = g; }
        var on = f.inv.indexOf(Number(u.id_user)) !== -1;
        h += '<button type="button" class="k-vitem' + (on ? ' on' : '') + '" data-a="rdv-inv" data-id="' + u.id_user + '">' + (on ? '\u2713 ' : '') + esc(propre(u.nom)) + '</button>';
      });
      return h || '<div class="k-vempty">Aucun collègue trouvé.</div>';
    }
    // v69 : seulement l'équipe du site du lead (chef des ventes, secrétariat
    // commercial, vendeurs hors grands comptes) — lead_invitables.
    async function chargerInvitables(site) {
      if (site == null || S.invitables[site] || S._invEnCours) return; S._invEnCours = true;
      try { S.invitables[site] = await rpc('lead_invitables', { p_id_site: Number(site) }) || []; } catch (e) { S.invitables[site] = []; }
      S._invEnCours = false;
      if (S.dr) renderDrawerPreserve();
    }
    function lireRdvF() {
      var D = S.dr; if (!D || !D.rdvF) return;
      var g = function (s) { return $drawer.querySelector(s); };
      if (g('#rdv-date')) D.rdvF.date = g('#rdv-date').value;
      if (g('#rdv-duree')) D.rdvF.duree = g('#rdv-duree').value;
      if (g('#rdv-com')) D.rdvF.com = g('#rdv-com').value;
    }

    // ── v56 : rattacher le lead à une fiche client ─────────────────────────
    function sansFiche(l) { return !l.id_client && !!(l.telephone || l.email); }
    function blocRattacher(l) {
      var D = S.dr;
      if (!D.cands || !D.cands.charge) { if (!D.cands) chargerCandidats(l.id_lead); return '<div class="ratt"><p class="ratt-t">Ce lead n\'a pas encore de fiche client</p><p class="hint">Recherche des fiches qui pourraient correspondre…</p></div>'; }
      if (D.cands.erreur) return '<div class="ratt"><p class="ratt-t">Ce lead n\'a pas encore de fiche client</p><p class="hint err">' + esc(D.cands.erreur) + '</p></div>';
      var c = D.cands.candidats || [];
      var IND = { mobile_identique: 'même mobile', email_identique: 'même email', siret_identique: 'même SIRET', nom_prenom_exact: 'même nom et prénom', nom_societe_equivalent: 'même société', naissance_differente: 'naissance différente' };
      var h = '<div class="ratt"><p class="ratt-t">Ce lead n\'a pas encore de fiche client</p>'
        + '<p class="hint">Avant de noter le contact, dites qui est ce client. ' + (c.length ? 'Ces fiches lui ressemblent : comparez avec ce qu\'il vous dit.' : 'Aucune fiche existante ne lui ressemble.') + '</p>';
      if (c.length) {
        h += '<ul class="ratt-l">' + c.map(function (x) {
          var nom = [x.civilite, x.prenom, x.nom].filter(Boolean).map(propre).join(' ') || 'Fiche ' + x.id_client;
          var ind = (x.indices || []).map(function (k) { return IND[k]; }).filter(Boolean);
          return '<li><div><b>' + esc(nom) + '</b><small>' + esc([x.ville ? propre(x.ville) : '', x.mobile, x.email].filter(Boolean).join(' · ')) + '</small>'
            + (ind.length ? '<small class="ind">' + esc(ind.join(' · ')) + '</small>' : '') + '</div>'
            + '<button type="button" class="btn pri sm" data-a="rattacher" data-id="' + l.id_lead + '|' + x.id_client + '">C\'est ce client</button></li>';
        }).join('') + '</ul>';
      }
      h += '<div class="row"><button type="button" class="btn" data-a="rattacher" data-id="' + l.id_lead + '|new">' + (c.length ? 'Aucune ne correspond : créer sa fiche' : 'Créer sa fiche') + '</button>'
        + '<span class="hint">La fiche reprend le nom, le mobile et l\'email du lead.</span></div></div>';
      return h;
    }
    async function chargerCandidats(id) {
      var D = S.dr; if (!D || D.cands) return;
      D.cands = { charge: false, candidats: [] };
      try {
        var r = await rpc('poste_lead_candidats', { p_id_lead: Number(id) });
        if (!S.dr || Number(S.dr.id) !== Number(id)) return;
        S.dr.cands = { charge: true, candidats: (r && r.candidats) || [] };
        if (r && r.rattache) { await rafraichir(true); return; }
      } catch (e) {
        if (S.dr && Number(S.dr.id) === Number(id)) S.dr.cands = { charge: true, erreur: messageErreur(e) };
      }
      if (S.dr && Number(S.dr.id) === Number(id)) renderDrawerPreserve();
    }
    function rattacher(v) {
      var p = String(v).split('|'), id = Number(p[0]), idc = p[1] === 'new' ? null : Number(p[1]);
      var l = leadDe(id);
      return geste(async function () {
        var r = await rpc('poste_lead_rattacher', { p_id_lead: id, p_id_client: idc });
        if (S.dr && Number(S.dr.id) === id) S.dr.cands = null;
        toast(r && r.cree ? 'Fiche client créée pour ' + nomLead(l) + '. Notez maintenant le résultat de l\'appel.'
                          : nomLead(l) + ' est rattaché à sa fiche client. Notez maintenant le résultat de l\'appel.');
        await rafraichir(true);
      });
    }
    function piedClore(l) {
      return '<div class="row"><select id="clore-motif" aria-label="Motif">' + MOTIFS_CLORE.map(function (m) { return '<option value="' + m[0] + '">' + m[1] + '</option>'; }).join('') + '</select>'
        + '<input type="text" id="clore-note" placeholder="Précision (facultatif)" aria-label="Précision"><button type="button" class="btn dang" data-a="clore" data-id="' + l.id_lead + '">Clore le lead</button></div>'
        + (l.sf_lead_id ? '<p class="hint">Le lead est aussi abandonné dans BACS, avec le motif équivalent.</p>' : '');
    }
    function sectionBacs() {
      var D = S.dr; if (!D || !D.envois || !D.envois.length) return '';
      var ech = false;
      var lis = D.envois.map(function (e) {
        var st = e.statut === 'fait' ? '<span class="tag ok">Fait à ' + esc(quand(e.fait_le)) + '</span>'
          : e.statut === 'echec' ? (ech = true, '<span class="tag crit">Échec</span>')
          : e.statut === 'abandonne' ? '<span class="tag">Abandonné</span>' : '<span class="tag warn">En attente</span>';
        return '<li><div><b>' + esc(e.resume || e.geste) + '</b><small>déposé ' + esc(quand(e.cree_le)) + (e.tentatives > 1 ? ' · ' + e.tentatives + ' essais' : '') + '</small>'
          + (e.statut === 'echec' && e.erreur ? '<small class="err">' + esc(e.erreur) + '</small>' : '') + '</div>' + st + '</li>';
      }).join('');
      return '<section><h3>Dans BACS</h3><ul class="env">' + lis + '</ul>'
        + (ech ? '<div class="row"><button type="button" class="btn" data-a="bacs-relancer">Relancer l\'envoi</button><span class="hint">Les gestes en échec repartent pour cinq essais.</span></div>' : '') + '</section>';
    }
    function dateLocale(d) {
      var p = function (n) { return String(n).padStart(2, '0'); };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
    }
    function demainA(hr, j) { var d = new Date(); d.setDate(d.getDate() + (j || 1)); d.setHours(hr, 0, 0, 0); return d; }
    function lireForm() {
      var g = function (s) { var x2 = $drawer.querySelector(s); return x2 ? x2.value : null; };
      return { vendeur: g('#dr-vendeur'), site: g('#dr-site'), note: g('#res-note'), motif: g('#clore-motif'), cnote: g('#clore-note'), rappel: g('#res-rappel') };
    }
    function lireCompose() {
      var D = S.dr; if (!D || !D.canal) return;
      var a = $drawer.querySelector('#cp-txt'), b = $drawer.querySelector('#cp-subj');
      if (a) D.txt = a.value; if (b) D.subj = b.value;
    }
    // v82 : l'avis du vendeur sur la qualification du plateau.
    var AVIS = [['juste', 'Juste', '#eaf7f4', '#2c7a68'], ['moitie', 'À moitié', '#fff6e0', '#8a5a00'], ['fausse', 'Fausse', '#fdeeee', '#b23433']];
    function avisPlateau(l) {
      var D = S.dr; if (!l.par_plateau || !D || D.demo) return '';
      var fait = D.avisFait, choix = D.avisChoix;
      var h = '<div style="margin-top:12px;padding-top:10px;border-top:1px solid #e6eef8"><p class="hint" style="font-weight:800;margin:0 0 6px">La qualification était…</p><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">'
        + AVIS.map(function (a) { var on = fait === a[0] || choix === a[0];
            return '<button type="button" data-a="avis" data-id="' + a[0] + '" aria-pressed="' + on + '" style="font:inherit;font-size:12.5px;font-weight:800;padding:8px 6px;border-radius:9px;min-height:40px;cursor:pointer;border:' + (on ? '2px solid ' + a[3] : '0') + ';background:' + a[2] + ';color:' + a[3] + '">' + a[1] + '</button>'; }).join('') + '</div>';
      if (choix && choix !== 'juste') h += '<textarea id="avis-com" rows="2" placeholder="Ce qui était faux (en une phrase)" style="margin-top:8px;width:100%;box-sizing:border-box"></textarea><div class="row" style="margin-top:6px"><button type="button" class="btn sm pri" data-a="avis-envoyer">Envoyer l\'avis</button></div>';
      return h + '<p class="hint" style="margin:6px 0 0">' + (fait ? 'Merci : votre avis est parti au plateau.' : 'Votre avis revient à l\'opératrice et à sa superviseuse.') + '</p></div>';
    }
    function envoyerAvis(a) {
      var D = S.dr; if (!D || !D.l) return;
      var com = (($drawer.querySelector('#avis-com') || {}).value || '').trim() || null;
      return geste(async function () {
        await rpc('lead_avis_qualif', { p_id_lead: Number(D.l.id_lead), p_avis: a, p_commentaire: com });
        D.avisFait = a; D.avisChoix = null;
        toast('Merci : votre avis est parti au plateau.');
        renderDrawerPreserve();
      });
    }
    function renderDrawerPreserve() {
      var v = lireForm();
      lireRdvF(); lireCompose();
      var pTop = $drawer.scrollTop;
      renderDrawer();
      $drawer.scrollTop = pTop;
      Object.keys(v).forEach(function (k) {
        if (v[k] == null) return;
        var sel = { vendeur: '#dr-vendeur', site: '#dr-site', note: '#res-note', motif: '#clore-motif', cnote: '#clore-note' }[k];
        if (!sel) return;
        var x2 = $drawer.querySelector(sel); if (x2) x2.value = v[k];
      });
    }
    // Visite guidée : ouvre la fiche d'un lead du poste. Vendeur : un de ses
    // leads ; chef et direction : un lead du site affiché. S'il n'y en a pas,
    // une fiche d'exemple (copie d'un lead visible) où aucun geste n'est
    // enregistré.
    async function ouvrirExemple() {
      var sid = sitePoste();
      var l = POSTE === 'vendeur' ? mesLeads()[0] : leadsDu(sid).filter(function (z) { return z.zone !== 'plateau'; })[0];
      if (l) { S.cell = null; return ouvrir(l.id_lead); }
      var src = S.leads.filter(function (z) { return z.zone !== 'plateau'; })[0] || S.leads[0];
      var x = src ? JSON.parse(JSON.stringify(src)) : { id_lead: 0, prenom: 'Client', nom: 'Exemple', site: (siteInfo(sid) || {}).site, id_site: sid,
        recu_le: new Date(Date.now() - 1500000).toISOString(), arrive_le: new Date(Date.now() - 1500000).toISOString(), sla_site: 60, source_libelle: 'Site constructeur' };
      if (POSTE === 'vendeur') { x.zone = 'vendeur'; x.id_user_attribue = MOI; x.vendeur_nom = (S.stats && S.stats.nom) || ''; x.attribue_le = new Date(Date.now() - 600000).toISOString(); x.verrou_par = null; }
      else if (!x.zone || x.zone === 'plateau') x.zone = 'piscine';
      S.cell = null;
      S.dr = { id: x.id_lead, l: x, envois: [], mode: null, res: null, demo: true };
      $scrim.hidden = false; $drawer.hidden = false;
      renderDrawer();
    }
    // v88 : le fil du client se lit pour l'affaire du site de la barre du haut.
    function siteFil(l) { var b = siteDuBus(); if (b != null) return b; if (S.site != null) return Number(S.site); return l && l.id_site != null ? Number(l.id_site) : null; }
    async function rechargerFil() {
      var D0 = S.dr; if (!D0 || !D0.id || D0.demo) return;
      try { var cx = await rpc('poste_lead_contexte', { p_id_lead: Number(D0.id), p_id_site: siteFil(D0.l) }); if (S.dr === D0) { D0.cx = cx || {}; renderDrawerPreserve(); } } catch (e) {}
    }
    async function ouvrir(id) {
      var l = S.leads.find(function (x) { return Number(x.id_lead) === Number(id); });
      if (!l) { toast('Ce lead n\'est plus ouvert.', true); return; }
      S.dr = { id: l.id_lead, l: l, envois: null, mode: null, res: null, cands: null, cx: null };
      $scrim.hidden = false; $drawer.hidden = false;
      renderDrawer();
      try { $drawer.scrollTop = 0; } catch (e) {}
      var D0 = S.dr;
      var rs = await Promise.all([
        rpc('poste_bacs_envois', { p_id_lead: Number(id) }).catch(function () { return []; }),
        rpc('poste_lead_contexte', { p_id_lead: Number(id), p_id_site: siteFil(l) }).catch(function () { return {}; })
      ]);
      if (S.dr !== D0) return;
      D0.envois = rs[0] || []; D0.cx = rs[1] || {};
      renderDrawerPreserve();
    }
    // Fiche ouverte depuis le volet : on revient à la liste ; sinon on ferme tout.
    function fermerDrawer() { if (S.cell) { S.dr = null; renderVolet(); return; } fermerTout(); }
    function fermerTout() {
      var avait = !!S.cell;
      S.dr = null; S.cdr = null; S.cell = null; $scrim.hidden = !S.modal; $drawer.hidden = true; $drawer.innerHTML = ''; $drawer.classList.remove('full');
      if (avait) render();
    }

    // ── Fenêtres ──────────────────────────────────────────────────────────
    function ouvrirModal(html) {
      S.modal = true;
      $modal.innerHTML = '<div class="mb" role="dialog" aria-modal="true">' + html + '</div>';
      $modal.hidden = false; $scrim.hidden = false;
      var f = $modal.querySelector('input,select,button'); if (f) try { f.focus(); } catch (e) {}
    }
    function fermerModal() { S.modal = null; $modal.hidden = true; $modal.innerHTML = ''; if ($drawer.hidden) $scrim.hidden = true; }
    var X_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    async function modalSolder(sid) {
      var si = siteInfo(sid) || {};
      ouvrirModal('<div class="mb-h"><div><h2>Solder le stock · ' + esc(siteNom(si.site)) + '</h2><p>Comptage en cours…</p></div><button type="button" class="x" data-a="modal-close" aria-label="Fermer">' + X_SVG + '</button></div>');
      var est;
      try { est = await rpc('poste_solder', { p_id_site: Number(sid), p_mode: 'equipe', p_dry_run: true }); }
      catch (e) { fermerModal(); toast(messageErreur(e), true); return; }
      var n = est.leads || 0, nb = est.leads_bacs || 0;
      ouvrirModal('<div class="mb-h"><div><h2>Solder le stock · ' + esc(siteNom(si.site)) + '</h2><p>' + plural(n, 'lead ouvert', 'leads ouverts') + ' depuis plus de 24 h, dont ' + nb + ' venant de BACS. Choisissez ce qu\'ils deviennent, en une fois.</p></div><button type="button" class="x" data-a="modal-close" aria-label="Fermer">' + X_SVG + '</button></div><div class="mb-b">'
        + '<label class="opt"><input type="radio" name="sold" value="vroom"' + (nb ? ' checked' : ' disabled') + '><span><b>Confier les ' + nb + ' leads BACS à la Vroom Team</b><small>Le plateau rappelle et requalifie ; ceux qui ont encore un projet reviennent sur le site. Les autres leads restent ouverts.</small></span></label>'
        + '<label class="opt"><input type="radio" name="sold" value="equipe"' + (nb ? '' : ' checked') + '><span><b>Les répartir sur l\'équipe</b><small>Selon la règle du site, le moins chargé d\'abord.</small></span></label>'
        + '<label class="opt"><input type="radio" name="sold" value="clore"><span><b>Les clore « sans suite, stock avant déploiement »</b><small>Ils sortent des délais. Rien n\'est effacé, le motif est conservé. BACS n\'est pas modifié.</small></span></label>'
        + '</div><div class="mb-f"><button type="button" class="btn ghost" data-a="modal-close">Annuler</button><button type="button" class="btn pri" data-a="solder-ok" data-id="' + sid + '"' + (n ? '' : ' disabled') + '>Appliquer</button></div>');
    }
    function modalCampagne() {
      var gere = sitesStats().filter(function (s) { return s.manager || POSTE === 'direction'; });
      var sid = sitePoste();
      ouvrirModal('<div class="mb-h"><div><h2>Créer une campagne</h2><p>Choisissez qui relancer. La cible est estimée avant tout envoi ; rien n\'est créé sans votre confirmation.</p></div><button type="button" class="x" data-a="modal-close" aria-label="Fermer">' + X_SVG + '</button></div><div class="mb-b"><div class="fg">'
        + '<label class="full">Nom de la campagne<input type="text" id="c-nom" placeholder="ex. Fin de LOA Yaris 2023"></label>'
        + '<label>Site<select id="c-site">' + (gere.length > 1 ? '<option value="">Tous mes sites</option>' : '') + gere.map(function (s) { return '<option value="' + s.id_site + '"' + (Number(s.id_site) === Number(sid) ? ' selected' : '') + '>' + esc(siteNom(s.site)) + '</option>'; }).join('') + '</select></label>'
        + '<label>Clients<select id="c-type"><option value="">Particuliers et sociétés</option><option value="particulier">Particuliers</option><option value="societe">Sociétés</option></select></label>'
        + '<label>Marque du véhicule<input type="text" id="c-marque" placeholder="ex. TOYOTA"></label>'
        + '<label>Modèle (contient)<input type="text" id="c-modele" placeholder="ex. C-HR"></label>'
        + '<label>Âge du véhicule, au moins (ans)<input type="number" id="c-age" min="0" max="30"></label>'
        + '<label>Kilométrage, au moins<input type="number" id="c-kmmin" min="0" step="5000"></label>'
        + '<label>Kilométrage, au plus<input type="number" id="c-kmmax" min="0" step="5000"></label>'
        + '<label>Départements<input type="text" id="c-dep" placeholder="ex. 94, 92"></label>'
        + '<label class="chk full"><input type="checkbox" id="c-excl" checked> Exclure les clients qui ont déjà un cycle ouvert</label>'
        + '<label class="full">Répartition<select id="c-aff"><option value="equitable">Équitable entre les vendeurs actifs du site</option><option value="habituel">Le vendeur habituel du client d\'abord</option><option value="charge">Selon la charge de chacun</option><option value="manuelle">Je choisis les vendeurs</option></select></label>'
        + '<div class="full" id="c-vend" hidden></div>'
        + '</div><div class="est" id="c-est">Réglez les critères puis estimez la cible.</div></div>'
        + '<div class="mb-f"><button type="button" class="btn ghost" data-a="modal-close">Annuler</button><button type="button" class="btn" data-a="camp-estimer">Estimer la cible</button><button type="button" class="btn pri" data-a="camp-lancer" id="c-go" disabled>Lancer la campagne</button></div>');
      majVendeursCamp();
    }
    function majVendeursCamp() {
      var box = $modal.querySelector('#c-vend'); if (!box) return;
      var manuel = ($modal.querySelector('#c-aff') || {}).value === 'manuelle';
      box.hidden = !manuel;
      if (!manuel) return;
      var sid = ($modal.querySelector('#c-site') || {}).value;
      var vs = ((S.stats && S.stats.vendeurs) || []).filter(function (v) { return !sid || Number(v.id_site) === Number(sid); });
      var vus = {};
      box.innerHTML = '<div class="chips">' + vs.filter(function (v) { if (vus[v.id_user]) return false; vus[v.id_user] = 1; return true; }).map(function (v) {
        return '<label class="chip"><input type="checkbox" class="c-v" value="' + v.id_user + '"><span>' + esc(propre(v.nom)) + '</span></label>'; }).join('') + '</div>';
    }
    function paramsCampagne(dry) {
      var g = function (id) { var e = $modal.querySelector('#' + id); return e ? String(e.value || '').trim() : ''; };
      var num = function (v) { if (!v) return null; var n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
      var site = g('c-site');
      var deps = g('c-dep').split(/[\s,;]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      var vends = Array.prototype.slice.call($modal.querySelectorAll('.c-v:checked')).map(function (e) { return Number(e.value); });
      return {
        p_viewer_id_user: Number(MOI), p_dry_run: !!dry,
        p_site_ids: site ? [Number(site)] : sitesStats().filter(function (s) { return s.manager || POSTE === 'direction'; }).map(function (s) { return Number(s.id_site); }),
        p_type: g('c-type') || null, p_marque: g('c-marque') || null, p_modele: g('c-modele') || null,
        p_vehicule_age_min: g('c-age') ? parseInt(g('c-age'), 10) : null, p_km_min: num(g('c-kmmin')), p_km_max: num(g('c-kmmax')),
        p_departements: deps.length ? deps : null, p_csp: null,
        p_exclure_cycle_ouvert: !!($modal.querySelector('#c-excl') || {}).checked,
        p_affectation: g('c-aff') || 'equitable', p_vendeurs_manuels: vends.length ? vends : null,
        p_nom_campagne: g('c-nom') || null
      };
    }
    function nomVendeur(id) { var v = ((S.stats && S.stats.vendeurs) || []).find(function (x) { return Number(x.id_user) === Number(id); }); return v ? propre(v.nom) : 'Vendeur ' + id; }
    async function estimerCampagne() {
      var p = paramsCampagne(true), est = $modal.querySelector('#c-est'), go = $modal.querySelector('#c-go');
      if (p.p_affectation === 'manuelle' && !p.p_vendeurs_manuels) { est.innerHTML = '<span class="t-crit">Choisissez au moins un vendeur.</span>'; return; }
      est.textContent = 'Estimation en cours…'; go.disabled = true;
      try {
        var r = await rpc('creer_campagne_sollicitation', p) || [];
        var aff = r.filter(function (x) { return x.o_id_user != null; });
        var n = aff.reduce(function (a, x) { return a + Number(x.o_nb_cibles || 0); }, 0);
        var non = r.filter(function (x) { return x.o_id_user == null; }).reduce(function (a, x) { return a + Number(x.o_nb_cibles || 0); }, 0);
        var parV = {}; aff.forEach(function (x) { parV[x.o_id_user] = (parV[x.o_id_user] || 0) + Number(x.o_nb_cibles || 0); });
        var nv = Object.keys(parV).length;
        est.innerHTML = 'Cible estimée : <b>' + n + '</b> clients, répartis sur <b>' + nv + '</b> vendeurs, soit environ <b>' + (nv ? Math.ceil(n / nv) : 0) + '</b> chacun.'
          + (non ? ' <span class="t-warn">' + non + ' sans vendeur actif, non affectés.</span>' : '')
          + (nv ? '<div class="est-v">' + Object.keys(parV).sort(function (a, b) { return parV[b] - parV[a]; }).map(function (k) { return '<span>' + esc(nomVendeur(k)) + ' <b>' + parV[k] + '</b></span>'; }).join('') + '</div>' : '');
        S.estim = { n: n };
        go.disabled = !n;
      } catch (e) { est.innerHTML = '<span class="t-crit">' + esc(messageErreur(e)) + '</span>'; }
    }
    async function lancerCampagne() {
      var p = paramsCampagne(false), est = $modal.querySelector('#c-est');
      if (!p.p_nom_campagne) { est.innerHTML = '<span class="t-crit">Donnez un nom à la campagne avant de la lancer.</span>'; return; }
      var go = $modal.querySelector('#c-go');
      if (go.getAttribute('data-confirme') !== '1') { go.setAttribute('data-confirme', '1'); go.textContent = 'Confirmer : créer ' + ((S.estim && S.estim.n) || '') + ' relances'; return; }
      return geste(async function () {
        var r = await rpc('creer_campagne_sollicitation', p) || [];
        var n = r.filter(function (x) { return x.o_id_user != null; }).reduce(function (a, x) { return a + Number(x.o_nb_cibles || 0); }, 0);
        fermerModal(); toast('Campagne « ' + p.p_nom_campagne + ' » lancée : ' + plural(n, 'relance créée', 'relances créées') + '.');
        S.campagnes = null; render(); await chargerCampagnes(); render();
      });
    }

    // ── Gestes ────────────────────────────────────────────────────────────
    var occupe = false;
    async function geste(fn) {
      if (S.dr && S.dr.demo) { toast(S.demoMode ? 'Démonstration : en situation réelle, ce geste serait enregistré dans One Data et reporté dans BACS.' : 'Visite guidée : rien n\'est enregistré sur la fiche d\'exemple.'); return; }
      if (occupe) return; occupe = true;
      ov.classList.add('busy'); root.classList.add('busy');
      try { await fn(); }
      catch (e) { toast(messageErreur(e), true); }
      finally { occupe = false; ov.classList.remove('busy'); root.classList.remove('busy'); }
    }
    function reveillerBacs() { try { if (OD.bacs && typeof OD.bacs.demander === 'function') OD.bacs.demander('vider_file', {}, 4000); } catch (e) {} }
    function apres(msg, garder) { reveillerBacs(); toast(msg); if (!garder) fermerDrawer(); return rafraichir(true); }
    function leadDe(id) { return S.leads.find(function (x) { return Number(x.id_lead) === Number(id); }) || {}; }
    // ── v98 : CONGÉLATEUR ─────────────────────────────────────────────────
    // Les leads BACS abandonnés par la Vroom Team, avec le motif d'abandon.
    function congeles(sid) {
      if (sid == null && POSTE === 'vendeur') sid = poolVendeurSite();
      var u = univActif();
      return (S.cong || []).filter(function (c) {
        return (sid == null || Number(c.id_site) === Number(sid))
          && (!S.comme || S.comme.sites.indexOf(Number(c.id_site)) !== -1)
          && (u === 'tous' || !c.univers || c.univers === u)
          && (S.cli === 'tous' || (estPro(c) ? 'pro' : 'part') === S.cli);   // v121
      });
    }
    // Période : 30 jours par défaut, 90 / 120 jours, ou « depuis le » une date choisie.
    function isoJour(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
    function congDepuis() {
      if (S.congDu) return S.congDu;
      var d = new Date(); d.setDate(d.getDate() - (S.congJ || 30)); return isoJour(d);
    }
    async function chargerCong() {
      var r = await rpc('poste_congelateur', { p_sites: null, p_depuis: congDepuis() });
      S.cong = r || [];
      // v121 : particulier / pro des leads du congélateur
      try {
        var sfs = S.cong.map(function (c) { return c.sf; }).filter(Boolean);
        S.prosSf = sfs.length ? (await rpc('lead_clienteles_sf', { p_sfs: sfs }) || {}) : {};
      } catch (e) { S.prosSf = S.prosSf || {}; }
    }
    async function congPeriode(j, du) {
      S.congJ = j || null; S.congDu = du || null; S.cong = null; render();
      try { await chargerCong(); } catch (e) { S.cong = []; toast(messageErreur(e), true); }
      render();
    }
    function barreCong() {
      var j = S.congDu ? 0 : (S.congJ || 30), auj = new Date(), min = new Date();
      min.setDate(min.getDate() - 400);
      return '<div class="barre"><span class="lbl-s">Abandons reçus depuis :</span><div class="seg">' + [30, 90, 120].map(function (n) {
          return '<button type="button" class="' + (j === n ? 'on' : '') + '" data-a="cg-jours" data-id="' + n + '" aria-pressed="' + (j === n) + '">' + n + ' jours</button>'; }).join('')
        + '</div><label class="cg-du' + (S.congDu ? ' on' : '') + '">ou depuis le <input type="date" data-x="cg-du" value="' + esc(congDepuis()) + '" min="' + isoJour(min) + '" max="' + isoJour(auj) + '"></label></div>';
    }
    function vueCongelateur() {
      var sid = POSTE === 'vendeur' ? null : sitePoste();
      var ls = congeles(sid).slice().sort(function (a, b) { return ts(b.recu_le) - ts(a.recu_le); });
      var h = '<div class="ph"><div><h2>Congélateur</h2><p>Les leads que la Vroom Team a abandonnés dans BACS, avec le motif. Libre-service : « Prendre » met le lead à votre nom et le repasse « Accepté » dans BACS.<br><b>Ici, pas de délai : un lead repris du congélateur ne revient pas au Pool et ne déclenche aucune alerte.</b></p></div></div>' + barreCong() + '<div class="list">';
      if (S.cong == null) h += '<div class="empty">Chargement du congélateur…</div>';
      else if (!ls.length) h += '<div class="empty">Le congélateur est vide.</div>';
      ls.forEach(function (c) {
        var verrou = c.verrou_par && Number(c.verrou_par) !== Number(MOI);
        var dem = [c.modele, c.campagne || c.source_bacs].filter(Boolean).join(' · ') || 'Demande BACS';
        var a = verrou ? '<span class="resa-l">Réservé par ' + esc(propre(c.verrou_nom || 'un collègue')) + '</span>'
          : '<button type="button" class="btn vr" data-a="cg-prendre" data-id="' + esc(c.sf) + '"' + (S.comme ? ' disabled' : '') + '>Prendre</button>';
        h += '<div class="lr v2 cg' + univCls(c) + '"><div><span class="tm froid"><b>' + esc(jour(c.recu_le)) + '</b><small>reçu</small></span></div>'
          + '<div class="who"><span class="lr-n">' + esc(propre(c.nom) || 'Sans nom') + '</span>' + (sid == null && POSTE !== 'vendeur' ? ' <span class="lr-v">' + esc(siteNom(c.site)) + '</span>' : '')
          + '<p class="lr-d">' + esc(dem) + (c.abandonne_le ? ' · abandonné le ' + esc(jour(c.abandonne_le)) : '') + '</p>'
          + '<p class="why">Motif : <b>' + esc(c.motif || 'non renseigné') + '</b>' + (c.abandonne_par ? ' · ' + esc(propre(c.abandonne_par)) : '') + (c.commentaire ? ' · « ' + esc(String(c.commentaire).slice(0, 120)) + ' »' : '') + '</p>'
          + (c.remis_le ? '<p class="why">Remis au congélateur par <b>' + esc(propre(c.remis_par || 'un collègue')) + '</b> le ' + esc(jour(c.remis_le)) + (c.remis_commentaire ? ' · « ' + esc(String(c.remis_commentaire).slice(0, 160)) + ' »' : '') + '</p>' : '') + '</div>'
          + '<div class="src">' + univTag(c) + '<span class="tag">' + esc(c.source_bacs || 'BACS') + '</span></div>'
          + '<div class="lr-a">' + a + '</div></div>';
      });
      return h + '</div>';
    }
    function prendreCongele(sf) {
      return geste(async function () {
        var r = await rpc('poste_congelateur_prendre', { p_sf: String(sf) });
        if (r && r.action === 'reserve') {
          await rafraichir(true);
          if (POSTE === 'chef') { S.tab = 'mes'; toast('Lead repris du congélateur : il est dans « Mes leads ».'); }
          else { S.tab = 'arappeler'; toast('Lead repris du congélateur : il est dans « À rappeler ».'); }
          render(); return ouvrir(r.id_lead);
        }
        if (r && r.action === 'occupe') toast('Déjà repris par ' + propre(r.par_nom || 'un collègue') + '.', true);
        else if (r && r.action === 'clos') toast('Ce lead n\'est plus abandonné dans BACS' + (r.statut ? ' (' + r.statut + ')' : '') + '.', true);
        else if (r && r.action === 'univers') toast('Ce lead ' + r.univers + ' est réservé aux vendeurs ' + r.univers + '.', true);
        else toast('Lead introuvable dans la copie BACS.', true);
        rafraichir(true);
      });
    }
    function prendre(id) {
      return geste(async function () {
        var r = await rpc('poste_prendre', { p_id_lead: Number(id) });
        if (r && r.action === 'reserve') { await rafraichir(true); if (POSTE === 'chef') { S.tab = 'mes'; toast('Lead pris : il est dans « Mes leads ».'); } else toast('Lead pris : il est dans « À rappeler ».'); return ouvrir(id); }
        if (r && r.action === 'occupe') toast('Déjà pris par ' + propre(r.par_nom || 'un collègue') + '.', true);
        else if (r && r.action === 'clos') toast('Ce lead est déjà traité.', true);
        else if (r && r.action === 'univers') toast('Ce lead ' + r.univers + ' est réservé aux vendeurs ' + r.univers + '.', true);
        else if (r && r.action === 'clientele') toast(r.clientele === 'pro' ? 'Ce lead professionnel n\'est pas dans votre périmètre sur ce site.' : 'Sur ce site, vous ne traitez que les leads professionnels.', true);   // v127
        rafraichir(true);
      });
    }
    function attribuerMoi(id) {
      var l = leadDe(id);
      return geste(async function () {
        var r = await rpc('poste_attribuer', { p_id_lead: Number(id), p_id_user: Number(MOI) });
        if (r && r.ok === false) { toast(r.motif || 'Attribution impossible.', true); return; }
        apres(nomLead(l) + ' est à vous : il est dans « Mes leads ».', true);
      });
    }
    function attribuer(v) {
      var p = String(v).split('|'), id = p[0], dr = p[1] === 'dr';
      var sel = dr ? $drawer.querySelector('#dr-vendeur') : (root.querySelector('#sel-' + id) || $drawer.querySelector('#sel-' + id));
      if (!sel || !sel.value) { toast('Aucun vendeur rattaché à ce site.', true); return; }
      var l = leadDe(id);
      return geste(async function () {
        var r = await rpc('poste_attribuer', { p_id_lead: Number(id), p_id_user: Number(sel.value) });
        apres(nomLead(l) + ' attribué à ' + propre((r && r.vers_nom) || nomVendeur(sel.value)), !dr);
      });
    }
    function rdv(id) {
      lireRdvF();
      var D = S.dr, f = (D && D.rdvF) || {}, l = leadDe(id);
      var d = f.date ? new Date(f.date) : null;
      if (!d || isNaN(d.getTime()) || d.getTime() < Date.now() - 3600000) { toast('Choisissez la date du rendez-vous.', true); return; }
      var fin = new Date(d.getTime() + (Number(f.duree) || 60) * 60000);
      var loc = function (x) { var q = function (n) { return String(n).padStart(2, '0'); }; return x.getFullYear() + '-' + q(x.getMonth() + 1) + '-' + q(x.getDate()) + ' ' + q(x.getHours()) + ':' + q(x.getMinutes()) + ':00'; };
      var objet = f.objet || 'RDV Vente', com = String(f.com || '').trim();
      return geste(async function () {
        var r = await rpc('lead_rdv_creer', { p_id_lead: Number(id), p_start: loc(d), p_end: loc(fin), p_sujet: objet, p_commentaire: com || null, p_invites: (f.inv || []).length ? f.inv.map(Number) : null });
        await rpc('poste_resultat', { p_id_lead: Number(id), p_resultat: 'joint_rdv', p_note: objet + (com ? ' · ' + com : '') });
        var jourTxt = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) + ' à ' + hh(d);
        apres(objet + ' le ' + jourTxt + ' : dans l\'agenda' + (r && r.vers_bacs ? ' et envoyé à BACS' : '') + ((f.inv || []).length ? ', ' + plural(f.inv.length, 'collègue invité', 'collègues invités') : '') + '.');
      });
    }
    function resultat(id, res) {
      var f = lireForm(), l = leadDe(id);
      return geste(async function () {
        var quandR = null;
        if (res === 'pas_joint') {
          var dv = f.rappel || (S.dr && S.dr.rappel), d = dv ? new Date(dv) : null;
          if (!d || isNaN(d.getTime())) { toast('Choisissez la date et l\'heure de la prochaine tentative.', true); return; }
          if (d.getTime() < Date.now() - 60000) { toast('La prochaine tentative doit être dans le futur.', true); return; }
          quandR = d.toISOString();
        }
        var r = await rpc('poste_resultat', { p_id_lead: Number(id), p_resultat: res, p_note: (f.note || '').trim() || null, p_rappel_le: quandR });
        if (res === 'pas_joint') apres('Tentative ' + ((r && r.tentatives) || '') + ' notée. Rappel prévu ' + quandRappel((r && r.rappel_le) || quandR) + '. ' + (r && r.tentatives >= 3 ? 'Trois essais : pensez à clore ou à confier le lead.' : 'Le lead reste dans vos leads à rappeler.'));
        else apres('Contact enregistré : ' + nomLead(l) + ' sort de vos leads à appeler.');
      });
    }
    function clore(id) {
      var f = lireForm(), l = leadDe(id);
      return geste(async function () {
        var r = await rpc('poste_clore', { p_id_lead: Number(id), p_motif: f.motif || 'autre', p_note: (f.cnote || '').trim() || null });
        apres(nomLead(l) + ' clos' + (r && r.vers_bacs ? ', et abandonné dans BACS' : '') + '.');
      });
    }
    // v98 : un lead repris du congélateur y retourne (BACS repasse « Abandonné »).
    function libRendre(l) { return estCongele(l) ? 'Remettre au congélateur' : 'Rendre au Pool'; }
    function modalRemettre(id) {
      var l = leadDe(id);
      ouvrirModal('<div class="mb-h"><div><h2>Remettre ' + esc(nomLead(l)) + ' au congélateur</h2><p>Le lead quitte votre liste et redevient libre au congélateur. Dans BACS, il repasse « Abandonné » avec son motif d\'origine, au nom du compte Vroom qui l\'avait abandonné.</p></div><button type="button" class="x" data-a="modal-close" aria-label="Fermer">' + X_SVG + '</button></div>'
        + '<div class="mb-b"><div class="fg"><label class="full">Commentaire pour les collègues (facultatif)<textarea id="cg-com" maxlength="500" placeholder="Ex. : injoignable 3 fois, rappeler en janvier"></textarea></label></div></div>'
        + '<div class="mb-f"><button type="button" class="btn ghost" data-a="modal-close">Annuler</button><button type="button" class="btn pri" data-a="cg-remettre-ok" data-id="' + esc(id) + '">Remettre au congélateur</button></div>');
    }
    function remettreCongele(id) {
      var l = leadDe(id), t = $modal.querySelector('#cg-com'), com = t ? t.value : '';
      return geste(async function () {
        var r = await rpc('poste_congelateur_remettre', { p_id_lead: Number(id), p_commentaire: com || null });
        if (r && r.ok === false) { toast(r.motif || 'Impossible de remettre ce lead au congélateur.', true); return; }
        fermerModal();
        apres(nomLead(l) + ' est de retour au congélateur.');
      });
    }
    function rendre(id) {
      var l = leadDe(id);
      if (estCongele(l)) return modalRemettre(id);
      return geste(async function () {
        await rpc('poste_rendre', { p_id_lead: Number(id), p_motif: null });
        apres(nomLead(l) + ' est de nouveau dans le Pool' + (POSTE !== 'vendeur' && l.vendeur_nom ? ' (repris à ' + prenom(l.vendeur_nom) + ')' : '') + '.');
      });
    }
    function confier(id) {
      var l = leadDe(id);
      return geste(async function () {
        var r = await rpc('poste_confier_plateau', { p_id_lead: Number(id), p_note: null });
        if (r && r.ok === false) { toast(r.motif || 'Impossible de confier ce lead au plateau.', true); return; }
        apres(nomLead(l) + ' confié à la Vroom Team : rappel dans 30 min' + (r && r.vers_bacs ? ', BACS mis à jour.' : '.'));
      });
    }
    function renvoyer(v) {
      var p = String(v).split('|'), id = p[0], dr = p[1] === 'dr';
      var sel = dr ? $drawer.querySelector('#dr-site') : root.querySelector('#sit-' + id);
      if (!sel || !sel.value) return;
      var l = leadDe(id), cible = siteInfo(sel.value) || {};
      return geste(async function () {
        var r = await rpc('lead_transferer_site', { p_id_lead: Number(id), p_id_site: Number(sel.value), p_qualification: null, p_id_user_cible: null });
        if (r && r.ok === false) { toast('Renvoi impossible : ' + (r.motif || 'raison inconnue'), true); return; }
        apres(nomLead(l) + ' renvoyé à ' + siteNom(cible.site || 'l\'autre site') + '.');
      });
    }
    function attribuerRegle() {
      var ids = groupesRelais()[0].items.map(function (l) { return Number(l.id_lead); });
      if (!ids.length) return;
      return geste(async function () {
        var r = await rpc('poste_attribuer_regle', { p_ids: ids });
        apres(plural((r && r.attribues) || 0, 'lead attribué', 'leads attribués') + ' selon la règle du site' + (r && r.sans_vendeur ? ' ; ' + r.sans_vendeur + ' sans vendeur disponible' : '') + '.', true);
      });
    }
    function solder(sid) {
      var m = $modal.querySelector('input[name="sold"]:checked'); if (!m) return;
      return geste(async function () {
        var r = await rpc('poste_solder', { p_id_site: Number(sid), p_mode: m.value, p_dry_run: false });
        fermerModal(); fermerTout();
        apres('Stock soldé : ' + plural((r && r.traites) || 0, 'lead traité', 'leads traités') + '.', true);
      });
    }
    function pick3cx() {
      var c = [FW, window]; try { c.push(window.parent); } catch (e) {} try { c.push(window.top); } catch (e) {}
      for (var i = 0; i < c.length; i++) { try { if (c[i] && c[i].OD3CX && typeof c[i].OD3CX.appeler === 'function') return c[i].OD3CX; } catch (e) {} }
      return null;
    }
    function canal(act, pre) {
      var D = S.dr; if (!D || !D.l) return;
      if (D.demo) { toast('Visite guidée : les boutons de contact ne font rien sur la fiche d\'exemple.'); return; }
      pre = pre || {};
      var l = D.l, nom = nomLead(l);
      var client = { IDVu: l.id_client, TEl_MOB: l.telephone, EMAIL: l.email, nom: nom, prenom: '' };
      try {
        if (act === 'appel') {
          if (!__lmPeutAppeler()) return;
          var cx = pick3cx(), num = normTel(l.telephone);
          if (cx && num) { cx.appeler(num, { nom: nom, idvu: l.id_client }); return; }
          var w = (window.parent && window.parent.__VOIP_UI__) || window.__VOIP_UI__ || FW.__VOIP_UI__;
          if (w && w.call) { w.call(l.telephone, client); return; }
          FW.open('tel:' + String(l.telephone || '').replace(/[^0-9+]/g, ''), '_self');
        } else if (act === 'sms') { var s = FW.__SMS_UI__ || window.__SMS_UI__; if (s && s.open) s.open({ client: client, text: pre.text, idLead: l.id_lead, trous: pre.trous }); else toast('Module SMS indisponible.', true); }
        else if (act === 'wa') { var wa = FW.__WA_UI__ || window.__WA_UI__; if (wa && wa.open) wa.open({ client: client, motif: pre.text, idLead: l.id_lead, trous: pre.trous }); else toast('Module WhatsApp indisponible.', true); }
        else if (act === 'mail') {
          var m = FW.__EMAIL_UI__ || window.__EMAIL_UI__;
          var corps = pre.text != null ? esc(pre.text).split(/\n{2,}/).map(function (p) { return '<p style="margin:0 0 12px">' + p.replace(/\n/g, '<br>') + '</p>'; }).join('') : undefined;
          if (m && m.open) m.open({ mode: 'new', client: client, subject: pre.subject, body: corps, idLead: l.id_lead, trous: pre.trous });
          else FW.open('mailto:' + l.email + (pre.subject ? '?subject=' + encodeURIComponent(pre.subject) + '&body=' + encodeURIComponent(pre.text || '') : ''), '_blank');
        }
      } catch (e) { toast('Canal indisponible : ' + messageErreur(e), true); }
    }
    // v62 : SMS, WhatsApp, e-mail passent d'abord par les modèles du lead.
    // ── Passer la main (26/11/2026, demande de J. Faugeras) ───────────────────
    // Panneau commun à la fiche client et à la fiche d'un lead : le vendeur choisit
    // un collègue (l'équipe du site d'abord, les autres sites par filtres marque /
    // affaire / site / VN-VO et recherche), un motif et écrit une note de contexte.
    // Le collègue est notifié ; avec « Lui confier le suivi », les leads ouverts du
    // vendeur sur ce client (et ses relances de campagne en cours) passent chez
    // lui ; un lead va sur son site s'il travaille ailleurs, une relance reste sur
    // le sien (RPC passer_main_contexte / passer_main).
    var PM_MOTIFS = [['projet_vn', 'Projet VN'], ['projet_vo', 'Projet VO'], ['deja_suivi', 'Client déjà suivi par ce collègue'], ['absence', 'Absence'], ['autre', 'Autre']];
    var PM_CSS = ''
      + '.pm-ov{position:fixed;inset:0;z-index:100000;background:rgba(20,48,90,.38);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit}'
      + '.pm{background:#fff;border-radius:14px;width:100%;max-width:540px;max-height:92vh;overflow:auto;box-shadow:0 18px 50px rgba(20,48,90,.28);color:#14305A}'
      + '.pm-h{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:18px 20px 10px;border-bottom:1px solid #E8EEF7}'
      + '.pm-h h3{margin:0;font-size:17px;font-weight:800}.pm-h p{margin:3px 0 0;font-size:13px;color:#5A72A0}'
      + '.pm-x{border:0;background:none;font-size:24px;line-height:1;color:#5A72A0;cursor:pointer;padding:2px 6px}'
      + '.pm-b{padding:14px 20px 4px;display:flex;flex-direction:column;gap:14px}'
      + '.pm-l{font-size:12.5px;font-weight:800;color:#5A72A0;margin:0 0 6px;display:block}'
      + '.pm select,.pm textarea,.pm input[type=search]{width:100%;box-sizing:border-box;border:1.5px solid #DCE4F0;border-radius:9px;padding:9px 11px;font:inherit;font-size:14px;color:#14305A;background:#fff;min-width:0}'
      + '.pm select:focus,.pm textarea:focus,.pm input[type=search]:focus{outline:none;border-color:#1F4A85}'
      + '.pm textarea{min-height:92px;resize:vertical;line-height:1.45}'
      + '.pm-chips{display:flex;flex-wrap:wrap;gap:6px}'
      + '.pm-chips button{border:1.5px solid #DCE4F0;background:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;font-weight:700;color:#5A72A0;cursor:pointer}'
      + '.pm-chips button[aria-pressed="true"]{border-color:#1F4A85;background:#E8EEF7;color:#1F4A85}'
      // Sélecteur de collègue
      + '.pm-onglets{display:flex;background:#F0F4FA;border-radius:10px;padding:3px;gap:3px;margin-bottom:8px}'
      + '.pm-onglets button{flex:1;border:0;background:none;border-radius:8px;padding:8px 10px;font:inherit;font-size:13px;font-weight:800;color:#5A72A0;cursor:pointer;line-height:1.25}'
      + '.pm-onglets button[aria-selected="true"]{background:#fff;color:#1F4A85;box-shadow:0 1px 3px rgba(20,48,90,.12)}'
      + '.pm-liste{border:1.5px solid #DCE4F0;border-radius:10px;max-height:260px;overflow:auto}'
      + '.pm-gr{position:sticky;top:0;background:#F5F8FC;padding:6px 12px;font-size:11.5px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;color:#5A72A0;border-bottom:1px solid #E8EEF7}'
      + '.pm-p{display:flex;align-items:center;gap:10px;width:100%;border:0;border-bottom:1px solid #EEF2F8;background:#fff;padding:9px 12px;font:inherit;text-align:left;cursor:pointer;color:#14305A}'
      + '.pm-p:last-child{border-bottom:0}.pm-p:hover{background:#F5F8FC}'
      + '.pm-p[aria-checked="true"]{background:#E8EEF7}'
      + '.pm-rd{flex:none;width:16px;height:16px;border-radius:50%;border:2px solid #B7C5DB;box-sizing:border-box}'
      + '.pm-p[aria-checked="true"] .pm-rd{border:5px solid #1F4A85}'
      + '.pm-p span.t{flex:1;min-width:0}.pm-p b{display:block;font-size:14px;font-weight:700}'
      + '.pm-p small{display:block;font-size:12.5px;color:#5A72A0;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
      + '.pm-bad{flex:none;font-size:11.5px;font-weight:800;color:#1F7A4D;background:#E6F4EC;border-radius:999px;padding:3px 8px}'
      + '.pm-filtres{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}'
      + '.pm-filtres .pm-q,.pm-filtres .pm-chips{flex:1 1 100%}'
      + '.pm-n{display:flex;align-items:center;gap:6px;width:100%;border:0;border-bottom:1px solid #EEF2F8;background:#fff;padding:9px 12px;font:inherit;font-size:14px;font-weight:800;color:#14305A;text-align:left;cursor:pointer}'
      + '.pm-n:hover{background:#F5F8FC}.pm-n .t{flex:1;min-width:0}.pm-n em{font-style:normal;font-size:12px;font-weight:600;color:#5A72A0;flex:none}'
      + '.pm-chev{width:14px;flex:none;color:#5A72A0;font-size:11px}'
      + '.pm-n.niv1{padding-left:28px;font-weight:700}.pm-n.niv2{padding-left:44px;font-weight:600}.pm-n.niv3{padding-left:60px;font-weight:600}'
      + '.pm-p.niv1{padding-left:30px}.pm-p.niv2{padding-left:48px}.pm-p.niv3{padding-left:66px}'
      + '.pm-vide{padding:14px 12px;font-size:13px;color:#5A72A0}'
      + '.pm-plus{padding:8px 12px;font-size:12.5px;color:#5A72A0;background:#F5F8FC}'
      + '.pm-choisi{display:flex;align-items:center;gap:10px;border:1.5px solid #1F4A85;background:#F5F8FC;border-radius:10px;padding:10px 12px}'
      + '.pm-choisi span.t{flex:1;min-width:0}.pm-choisi b{display:block;font-size:14.5px}.pm-choisi small{display:block;font-size:12.5px;color:#5A72A0;margin-top:1px}'
      + '.pm-chg{flex:none;border:1.5px solid #DCE4F0;background:#fff;border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;font-weight:800;color:#1F4A85;cursor:pointer}'
      // Bas du panneau
      + '.pm-conf{display:flex;gap:10px;align-items:flex-start;background:#F5F8FC;border:1px solid #DCE4F0;border-radius:10px;padding:11px 12px;font-size:13.5px;line-height:1.45;cursor:pointer}'
      + '.pm-conf input{margin-top:3px;width:17px;height:17px;accent-color:#1F4A85}'
      + '.pm-conf b{display:block;color:#14305A}.pm-conf small{display:block;color:#5A72A0;margin-top:2px}'
      + '.pm-conf.off{opacity:.6;cursor:default}'
      + '.pm-hint{margin:0;font-size:12.5px;color:#5A72A0;line-height:1.45}'
      + '.pm-err{margin:0;padding:8px 11px;border-radius:8px;background:#FDECEA;color:#B42318;font-size:13px}'
      + '.pm-err.pm-sec{animation:pmSec .35s}@keyframes pmSec{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}'
      + '.pm-f{display:flex;justify-content:flex-end;gap:8px;padding:14px 20px 18px}'
      + '.pm-f button{border-radius:9px;padding:9px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer}'
      + '.pm-annuler{border:1.5px solid #DCE4F0;background:#fff;color:#14305A}'
      + '.pm-ok{border:0;background:#1F4A85;color:#fff}.pm-ok[disabled]{opacity:.55;cursor:default}'
      + '@media (max-width:560px){.pm-ov{align-items:flex-end;padding:0}.pm{max-width:none;border-radius:14px 14px 0 0;max-height:94vh}.pm-f button{flex:1}'
      + '.pm select,.pm textarea,.pm input[type=search]{font-size:16px}.pm-liste{max-height:42vh}}';
    var PM_ICONE = '<path d="M7 7h11l-3-3M17 17H6l3 3"/><circle cx="4.5" cy="7" r="1.5"/><circle cx="19.5" cy="17" r="1.5"/>';

    // o : { doc, rpc(nom, args) → Promise, idClient, idLead, idRapport, nomClient, toast(msg, err), apres(resultat) }
    function pmOuvrir(o) {
      var d = o.doc || document;
      var echap = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
      var ancien = d.getElementById('od-pm'); if (ancien) ancien.remove();
      if (!d.getElementById('od-pm-css')) { var st = d.createElement('style'); st.id = 'od-pm-css'; st.textContent = PM_CSS; (d.head || d.body).appendChild(st); }
      var ov = d.createElement('div'); ov.id = 'od-pm'; ov.className = 'pm-ov';
      ov.innerHTML = '<div class="pm" role="dialog" aria-modal="true" aria-labelledby="pm-t"><div class="pm-h"><div><h3 id="pm-t">Passer la main</h3><p>' + echap(o.nomClient || '') + '</p></div>'
        + '<button type="button" class="pm-x" data-pm="fermer" aria-label="Fermer">×</button></div><div class="pm-b"><p class="pm-hint">Chargement des collègues…</p></div></div>';
      d.body.appendChild(ov);
      var etat = { ctx: null, vers: null, motif: null, confier: true, envoi: false, erreur: null, note: '',
                   choix: true, onglet: 'site', f: { univ: '', q: '' }, plis: {} };
      var fermer = function () { ov.remove(); d.removeEventListener('keydown', clavier); };
      var clavier = function (e) { if (e.key === 'Escape') fermer(); };
      d.addEventListener('keydown', clavier);

      var cmp = function (a, b) { return String(a).localeCompare(String(b), 'fr'); };
      var sansAccent = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
      var collegue = function () { var cs = (etat.ctx && etat.ctx.collegues) || []; for (var i = 0; i < cs.length; i++) if (String(cs[i].id_user) === String(etat.vers)) return cs[i]; return null; };
      var sitesDe = function (c) { return c.sites || []; };
      var surSiteRef = function (c) { return etat.ctx.site_ref != null && sitesDe(c).some(function (s) { return String(s.id) === String(etat.ctx.site_ref); }); };
      var univ = function (c) { var u = String(c.vn_vo || '').toUpperCase().replace(/[^A-Z]/g, ''); return u === 'VN' ? 'VN' : u === 'VO' ? 'VO' : (u === 'VNVO' || u === 'VOVN') ? 'VNVO' : ''; };
      // Fonction sur le site de référence pour l'équipe du site, sinon fonction principale.
      var estChef = function (c, ici) {
        var ss = sitesDe(c).filter(function (s) { return !ici || String(s.id) === String(etat.ctx.site_ref); });
        return ss.length ? ss.every(function (s) { return s.chef; }) || (ici && ss.some(function (s) { return s.chef; })) : c.role === 'Chef des ventes';
      };
      var fonction = function (c, ici) {
        if (estChef(c, ici)) return 'Chefs des ventes';
        var u = univ(c); return u === 'VN' ? 'Vendeurs VN' : u === 'VO' ? 'Vendeurs VO' : u === 'VNVO' ? 'Vendeurs VN et VO' : 'Vendeurs';
      };
      var fonctionCourte = function (c, ici) { var f = fonction(c, ici); return f === 'Chefs des ventes' ? 'chef des ventes' : f.replace('Vendeurs', 'vendeur'); };
      var ORDRE = ['Chefs des ventes', 'Vendeurs VN', 'Vendeurs VO', 'Vendeurs VN et VO', 'Vendeurs'];
      // Site où le lead atterrirait : celui de référence si le collègue y est vendeur, sinon un site
      // vendeur de la même affaire, sinon le premier (même règle que passer_main).
      var affaireRef = function () { var cs = etat.ctx.collegues; for (var i = 0; i < cs.length; i++) { var ss = sitesDe(cs[i]); for (var j = 0; j < ss.length; j++) if (String(ss[j].id) === String(etat.ctx.site_ref)) return ss[j].affaire; } return null; };
      var siteCible = function (c) {
        var vs = sitesDe(c).filter(function (s) { return !s.chef; }); if (!vs.length) return null;
        var af = affaireRef();
        vs.sort(function (a, b) { return ((String(b.id) === String(etat.ctx.site_ref)) - (String(a.id) === String(etat.ctx.site_ref))) || ((b.affaire === af) - (a.affaire === af)) || (Number(a.id) - Number(b.id)); });
        return vs[0];
      };
      // Ce qui peut être confié à ce collègue : les leads s'il est vendeur quelque part, les relances
      // de campagne s'il couvre leur site.
      var leadsConfiables = function (c) { return c && siteCible(c) ? etat.ctx.leads : []; };
      var relancesConfiables = function (c) { return !c ? [] : etat.ctx.relances.filter(function (r) { return sitesDe(c).some(function (s) { return String(s.id) === String(r.id_site); }); }); };
      var aConfier = function () { return etat.ctx.leads.length + etat.ctx.relances.length; };
      var peutConfier = function () { var c = collegue(); return !!(etat.ctx && c && (leadsConfiables(c).length || relancesConfiables(c).length)); };
      var nomsSites = function (c) { return sitesDe(c).map(function (s) { return s.nom; }).sort(cmp).join(', '); };

      var ligne = function (c, sousTitre, niv) {
        return '<button type="button" class="pm-p' + (niv ? ' niv' + Math.min(niv, 3) : '') + '" role="radio" data-pm="choisir" data-v="' + c.id_user + '" aria-checked="' + (String(c.id_user) === String(etat.vers)) + '">'
          + '<span class="pm-rd"></span><span class="t"><b>' + echap(c.nom) + '</b>' + (sousTitre ? '<small>' + echap(sousTitre) + '</small>' : '') + '</span>'
          + (c.suit ? '<span class="pm-bad">suit ce client</span>' : '') + '</button>';
      };

      // Équipe du site : groupée par fonction.
      function htmlEquipe() {
        var cs = etat.ctx.collegues.filter(surSiteRef);
        if (!cs.length) return '<div class="pm-liste"><div class="pm-vide">Personne d\'autre sur ce site : cherchez dans « Autre site ».</div></div>';
        return '<div class="pm-liste" role="radiogroup">' + ORDRE.map(function (g) {
          var gs = cs.filter(function (c) { return fonction(c, true) === g; }).sort(function (a, b) { return (b.suit - a.suit) || cmp(a.nom, b.nom); });
          return gs.length ? '<div class="pm-gr">' + g + '</div>' + gs.map(function (c) { return ligne(c, null); }).join('') : '';
        }).join('') + '</div>';
      }

      // Autres sites : arbre dépliable marque › affaire › site › collègues (comme le périmètre du
      // tableau de bord direction), filtre VN/VO, et recherche par nom qui aplatit la liste.
      var autres = function () { return etat.ctx.collegues.filter(function (c) { return !surSiteRef(c); }); };
      var passeUniv = function (c) { var f = etat.f.univ; if (!f) return true; var u = univ(c); return u === f || u === 'VNVO' || (u === '' && estChef(c, false)); };
      var nbC = function (n) { return n + (n > 1 ? ' collègues' : ' collègue'); };
      function arbreAutres() {
        var M = {};
        autres().filter(passeUniv).forEach(function (c) {
          sitesDe(c).forEach(function (s) {
            if (String(s.id) === String(etat.ctx.site_ref)) return;
            var mk = s.marque || 'Sans marque', ak = s.affaire || 'Sans affaire';
            var m = M[mk] || (M[mk] = { lab: mk, aff: {} });
            var af = m.aff[ak] || (m.aff[ak] = { lab: ak, sites: {} });
            var st = af.sites[s.id] || (af.sites[s.id] = { id: s.id, lab: s.nom, gens: [] });
            st.gens.push({ c: c, chef: !!s.chef });
          });
        });
        var trie = function (o) { return Object.keys(o).map(function (k) { return o[k]; }).sort(function (x, y) { return cmp(x.lab, y.lab); }); };
        return trie(M).map(function (m) {
          var affs = trie(m.aff).map(function (af) {
            var ss = trie(af.sites); ss.forEach(function (s) { s.n = s.gens.length; });
            return { lab: af.lab, sites: ss, n: ss.reduce(function (t, s) { return t + s.n; }, 0) };
          });
          return { lab: m.lab, aff: affs, n: affs.reduce(function (t, a) { return t + a.n; }, 0) };
        });
      }
      // Plis : marques ouvertes, affaires et sites fermés par défaut ; un échelon sans choix est sauté.
      var ouvert = function (k, defaut) { return etat.plis[k] == null ? defaut : etat.plis[k]; };
      var noeud = function (k, lab, n, niv, ouv) {
        return '<button type="button" class="pm-n niv' + niv + '" data-pm="pli" data-k="' + echap(k) + '" aria-expanded="' + ouv + '">'
          + '<span class="pm-chev">' + (ouv ? '▾' : '▸') + '</span><span class="t">' + echap(lab) + '</span><em>' + nbC(n) + '</em></button>';
      };
      function htmlArbre() {
        var arbre = arbreAutres();
        if (!arbre.length) return '<div class="pm-vide">Aucun collègue sur les autres sites' + (etat.f.univ ? ' pour ce filtre' : '') + '.</div>';
        var h = '', plusieursM = arbre.length > 1;
        arbre.forEach(function (m) {
          var niv = 0;
          if (plusieursM) { var km = 'm:' + m.lab, om = ouvert(km, true); h += noeud(km, m.lab, m.n, 0, om); if (!om) return; niv = 1; }
          var plusieursA = m.aff.length > 1;
          m.aff.forEach(function (af) {
            var niv2 = niv;
            if (plusieursA) { var ka = 'a:' + m.lab + '|' + af.lab, oa = ouvert(ka, false); h += noeud(ka, af.lab, af.n, niv, oa); if (!oa) return; niv2 = niv + 1; }
            af.sites.forEach(function (s) {
              var ks = 's:' + s.id, os = ouvert(ks, false);
              h += noeud(ks, s.lab, s.n, niv2, os);
              if (!os) return;
              s.gens.sort(function (x, y) { return (y.chef - x.chef) || (y.c.suit - x.c.suit) || cmp(x.c.nom, y.c.nom); }).forEach(function (g) {
                h += ligne(g.c, g.chef ? 'chef des ventes' : fonctionCourte(g.c, false), niv2 + 1);
              });
            });
          });
        });
        return h;
      }
      function htmlRecherche(q) {
        var cs = autres().filter(function (c) { return passeUniv(c) && sansAccent(c.nom).indexOf(q) >= 0; })
          .sort(function (a, b) { return (b.suit - a.suit) || cmp(a.nom, b.nom); });
        if (!cs.length) return '<div class="pm-vide">Aucun collègue ne porte ce nom sur les autres sites.</div>';
        var MAX = 40;
        return cs.slice(0, MAX).map(function (c) { return ligne(c, [fonctionCourte(c, false), nomsSites(c)].join(' · ')); }).join('')
          + (cs.length > MAX ? '<div class="pm-plus">' + (cs.length - MAX) + ' autres : précisez le nom.</div>' : '');
      }
      function htmlFiltres() {
        return '<div class="pm-filtres">'
          + '<input type="search" class="pm-q" data-pmf="q" placeholder="Rechercher un nom" value="' + echap(etat.f.q) + '" autocomplete="off">'
          + '<div class="pm-chips" role="group" aria-label="Univers">' + [['', 'VN et VO'], ['VN', 'VN'], ['VO', 'VO']].map(function (u) {
              return '<button type="button" data-pm="univ" data-v="' + u[0] + '" aria-pressed="' + (etat.f.univ === u[0]) + '">' + u[1] + '</button>'; }).join('') + '</div>'
          + '</div><div class="pm-liste pm-res" role="radiogroup"></div>';
      }
      function htmlResultats() { var q = sansAccent(etat.f.q).trim(); return q ? htmlRecherche(q) : htmlArbre(); }
      function rendreResultats() { var r = ov.querySelector('.pm-res'); if (r) r.innerHTML = htmlResultats(); }

      function dessiner() {
        var ctx = etat.ctx, b = ov.querySelector('.pm-b');
        var f = ov.querySelector('.pm-f'); if (f) f.remove();
        if (!ctx.collegues.length) { b.innerHTML = '<p class="pm-hint">Aucun collègue vendeur actif dans le groupe.</p>'; return; }
        var n = aConfier(), c = collegue(), ok = peutConfier();
        var nomSite = ctx.site_ref_nom ? String(ctx.site_ref_nom) : 'Ce site';
        var h = '<div><span class="pm-l">Collègue</span>';
        if (c && !etat.choix) {
          h += '<div class="pm-choisi"><span class="t"><b>' + echap(c.nom) + '</b><small>' + echap([fonctionCourte(c, surSiteRef(c)), nomsSites(c), c.suit ? 'suit déjà ce client' : null].filter(Boolean).join(' · ')) + '</small></span>'
            + '<button type="button" class="pm-chg" data-pm="changer">Changer</button></div>';
        } else {
          h += '<div class="pm-onglets" role="tablist">'
            + '<button type="button" role="tab" data-pm="onglet" data-v="site" aria-selected="' + (etat.onglet === 'site') + '">Équipe de ' + echap(nomSite) + '</button>'
            + '<button type="button" role="tab" data-pm="onglet" data-v="autre" aria-selected="' + (etat.onglet === 'autre') + '">Autre site</button></div>'
            + (etat.onglet === 'site' ? htmlEquipe() : htmlFiltres());
        }
        h += '</div>'
          + '<div><span class="pm-l">Motif</span><div class="pm-chips" role="group" aria-label="Motif">' + PM_MOTIFS.map(function (m) {
              return '<button type="button" data-pm="motif" data-v="' + m[0] + '" aria-pressed="' + (etat.motif === m[0]) + '">' + m[1] + '</button>'; }).join('') + '</div></div>'
          + '<div><label class="pm-l" for="pm-note">Note pour votre collègue (obligatoire)</label><textarea id="pm-note" maxlength="600" placeholder="Ce qu\'il doit savoir : le besoin, le véhicule, ce qui a été dit, la prochaine étape…">' + echap(etat.note) + '</textarea></div>';
        if (n) {
          var ls = c ? leadsConfiables(c) : ctx.leads, rs = c ? relancesConfiables(c) : ctx.relances;
          var cible = c && ls.length ? siteCible(c) : null;
          var ailleurs = cible && String(cible.id) !== String(ctx.site_ref);
          var morceaux = [];
          if (ls.length) morceaux.push((ls.length > 1 ? 'Vos ' + ls.length + ' leads ouverts sur ce client passent dans sa file' : 'Votre lead passe dans sa file')
            + (ailleurs ? ', sur le site ' + echap(cible.nom) : '') + ' (' + echap(ls.slice(0, 3).map(function (l) { return [l.vehicule, l.source].filter(Boolean).join(' · ') || 'lead'; }).join(' ; ')) + ')');
          if (rs.length) morceaux.push((rs.length > 1 ? 'vos ' + rs.length + ' relances de campagne passent' : 'la relance' + (rs[0].campagne ? ' « ' + echap(rs[0].campagne) + ' »' : '') + ' passe')
            + ' dans ses relances, avec une heure pour la traiter');
          var pasTout = c && ok && (ls.length < ctx.leads.length || rs.length < ctx.relances.length);
          var txt = !c || ok ? (morceaux.join(' ; ').replace(/^./, function (x) { return x.toUpperCase(); }) + '. Vous n\'en serez plus responsable, ni crédité de la vente.'
                                + (pasTout ? ' Le reste ne peut pas lui être confié (site non couvert, ou lead réservé à un vendeur).' : ''))
            : (ctx.leads.length && !ctx.relances.length ? 'Un chef des ventes peut être prévenu, mais le lead ne peut être confié qu\'à un vendeur.'
               : 'Ce collègue ne couvre pas le site concerné : il peut être prévenu, pas recevoir le suivi.');
          h += '<label class="pm-conf' + (ok || !c ? '' : ' off') + '"><input type="checkbox" id="pm-confier"' + (ok && etat.confier ? ' checked' : '') + (ok || !c ? '' : ' disabled') + '>'
            + '<span><b>Lui confier le suivi</b><small>' + txt + '</small></span></label>';
        } else {
          h += '<p class="pm-hint">Rien d\'ouvert à votre nom sur ce client : votre collègue est prévenu sur la fiche, le suivi ne change pas.</p>';
        }
        if (etat.erreur) h += '<p class="pm-err">' + echap(etat.erreur) + '</p>';
        b.innerHTML = h;
        rendreResultats();
        var confie = n && ok && etat.confier;
        var lib = !c ? 'Passer la main' : (confie ? 'Confier à ' : 'Prévenir ') + c.nom.split(' ')[0];
        b.insertAdjacentHTML('afterend', '<div class="pm-f"><button type="button" class="pm-annuler" data-pm="fermer">Annuler</button><button type="button" class="pm-ok" data-pm="valider"' + (etat.envoi ? ' disabled' : '') + '>' + echap(etat.envoi ? 'Envoi…' : lib) + '</button></div>');
        var cb = ov.querySelector('#pm-confier'); if (cb) cb.addEventListener('change', function () { etat.confier = cb.checked; lireNote(); dessiner(); });
      }
      function lireNote() { var t = ov.querySelector('#pm-note'); if (t) etat.note = t.value; }
      // Refus au clic sur OK : le message est rendu visible (secoué, amené à l'écran) et le champ
      // de la note reçoit le curseur, sinon le bouton semble ne pas réagir.
      function signalerErreur() {
        var er = ov.querySelector('.pm-err'); if (!er) return;
        er.classList.add('pm-sec'); try { er.scrollIntoView({ block: 'nearest' }); } catch (e) {}
        var t = ov.querySelector('#pm-note'); if (t && /note/i.test(etat.erreur || '')) try { t.focus(); } catch (e) {}
      }

      // Filtres : la recherche ne redessine que la liste (le champ garde le focus) ; les listes
      // déroulantes redessinent tout pour la cascade marque → affaire → site.
      ov.addEventListener('input', function (e) {
        var k = e.target.getAttribute && e.target.getAttribute('data-pmf'); if (k !== 'q') return;
        etat.f.q = e.target.value; rendreResultats();
      });
      ov.addEventListener('click', function (e) {
        if (e.target === ov) return fermer();
        var x = e.target.closest('[data-pm]'); if (!x) return;
        var a = x.getAttribute('data-pm');
        if (a === 'fermer') return fermer();
        lireNote();
        if (a === 'motif') { etat.motif = x.getAttribute('data-v'); return dessiner(); }
        if (a === 'onglet') { etat.onglet = x.getAttribute('data-v'); return dessiner(); }
        if (a === 'pli') { var kp = x.getAttribute('data-k'); etat.plis[kp] = x.getAttribute('aria-expanded') !== 'true'; return rendreResultats(); }
        if (a === 'univ') { etat.f.univ = x.getAttribute('data-v'); return dessiner(); }
        if (a === 'changer') { etat.choix = true; var cc0 = collegue(); if (cc0) etat.onglet = surSiteRef(cc0) ? 'site' : 'autre'; return dessiner(); }
        if (a === 'choisir') {
          etat.vers = x.getAttribute('data-v'); etat.choix = false; etat.erreur = null;
          var cc = collegue(); if (cc && cc.suit && !etat.motif) etat.motif = 'deja_suivi';
          else if (cc && !cc.suit && etat.motif === 'deja_suivi') etat.motif = null;
          return dessiner();
        }
        if (a === 'valider') {
          etat.erreur = null;
          if (!collegue()) etat.erreur = 'Choisissez le collègue à prévenir.';
          else if (!etat.motif) etat.erreur = 'Choisissez un motif.';
          else if (etat.note.trim().length < 5) etat.erreur = 'Écrivez une note de contexte : votre collègue ne doit pas avoir à rappeler le client pour reposer les mêmes questions.';
          if (etat.erreur) { dessiner(); return signalerErreur(); }
          var confier = !!(aConfier() && peutConfier() && etat.confier), cv = collegue();
          etat.envoi = true; dessiner();
          o.rpc('passer_main', { p_id_vers: Number(etat.vers), p_id_client: etat.ctx.client != null ? Number(etat.ctx.client) : (o.idClient != null ? Number(o.idClient) : null),
            p_id_leads: confier ? leadsConfiables(cv).map(function (l) { return Number(l.id_lead); }) : null,
            p_id_rapports: confier ? relancesConfiables(cv).map(function (r) { return Number(r.id_rapport); }) : null,
            p_confier: confier, p_motif: etat.motif, p_note: etat.note.trim() })
            .then(function (r) {
              if (!r || !r.ok) { etat.envoi = false; etat.erreur = (r && r.motif) || 'Échec, réessayez.'; dessiner(); return signalerErreur(); }
              fermer();
              if (o.toast) o.toast(r.confies ? 'Confié à ' + r.vers_nom + (r.site_change ? ' (' + r.site_change + ')' : '') + '.' : r.vers_nom + ' est prévenu.');
              if (o.apres) try { o.apres(r); } catch (e2) {}
            })
            .catch(function (e3) { etat.envoi = false; etat.erreur = String((e3 && e3.message) || e3).replace(/^\[lead\]\s*/, ''); dessiner(); signalerErreur(); });
        }
      });

      o.rpc('passer_main_contexte', { p_id_client: o.idClient != null ? Number(o.idClient) : null, p_id_lead: o.idLead != null ? Number(o.idLead) : null,
        p_id_rapport: o.idRapport != null ? Number(o.idRapport) : null })
        .then(function (ctx) {
          etat.ctx = ctx || { leads: [], relances: [], collegues: [] };
          etat.ctx.leads = etat.ctx.leads || []; etat.ctx.relances = etat.ctx.relances || []; etat.ctx.collegues = etat.ctx.collegues || [];
          // Quelqu'un suit déjà ce client : présélectionné (préférence à l'équipe du site).
          var suiveurs = etat.ctx.collegues.filter(function (c) { return c.suit; }).sort(function (a, b) { return surSiteRef(b) - surSiteRef(a); });
          if (suiveurs[0]) { etat.vers = suiveurs[0].id_user; etat.motif = 'deja_suivi'; etat.choix = false; }
          if (!etat.ctx.collegues.some(surSiteRef)) etat.onglet = 'autre';
          dessiner();
        })
        .catch(function (e) { ov.querySelector('.pm-b').innerHTML = '<p class="pm-err">' + echap(String((e && e.message) || e)) + '</p>'; });
    }
    function campPasser(id) {
      var D = S.cdr; if (!D || D.id !== Number(id)) return;
      pmOuvrir({ doc: doc, rpc: rpc, idRapport: Number(id), idClient: D.ct && D.ct.id_client, nomClient: propre(D.t.client_nom), toast: toast,
        apres: function (r) { if (r && r.confies) { fermerTout(); chargerCampagnes().then(function () { render(); }); } } });
    }
    function passerMain(id) {
      var l = S.dr && S.dr.l; if (!l) return;
      pmOuvrir({ doc: doc, rpc: rpc, idLead: Number(id), idClient: l.id_client, nomClient: nomLead(l), toast: toast,
        apres: function (r) { if (r && r.confies) { fermerTout(); rafraichir(true); } } });
    }
    function choisirCanal(act) {
      var D = S.dr; if (!D || !D.l) return;
      if (act === 'appel') return canal('appel');
      if (D.canal === act) { D.canal = null; renderDrawerPreserve(); return; }
      lireRdvF();
      D.canal = act; D.tpl = null; D.txt = null; D.subj = null;
      if (odGlobalLm() && odGlobalLm().manifest && odGlobalLm().manifest.modeles) chargerModelesLead(D, act); else { D.modEtat = null; D.modDb = null; }
      renderDrawer();
      $drawer.scrollTop = 0;
    }
    function ouvrirCanalModele() {
      var D = S.dr; if (!D || !D.canal) return;
      lireCompose();
      var M = modeles(D.canal, D.l), i = D.tpl == null ? Math.max(0, M.findIndex(function (x) { return x.reco; })) : D.tpl;
      if (i >= M.length) i = 0;
      var txt = D.txt != null ? D.txt : M[i].t, subj = D.subj != null ? D.subj : M[i].s;
      if (M[i].id != null) modelesApi().then(function (api) { if (api) api.utilise(M[i].id); });
      canal(D.canal, { text: txt, subject: subj, trous: M[i].manq || [] });
    }
    // v62 : tout le Pool au vendeur suggéré (sites que l'on encadre).
    function toutAttribuer() {
      var ls = libres(sitePoste()).filter(function (l) { var g = suggestion(l); return manager(l.id_site) && g && g.id_user; });
      if (!ls.length) return;
      return geste(async function () {
        var ok = 0, ko = 0;
        for (var i = 0; i < ls.length; i++) {
          try { await rpc('poste_attribuer', { p_id_lead: Number(ls[i].id_lead), p_id_user: Number(suggestion(ls[i]).id_user) }); ok++; } catch (e) { ko++; }
        }
        S.suggKey = null;
        apres(plural(ok, 'lead attribué', 'leads attribués') + ' au vendeur suggéré' + (ko ? ' ; ' + ko + ' refusé' + (ko > 1 ? 's' : '') : '') + '.', true);
      });
    }
    // v62 : la règle d'attribution du site, modifiable par qui l'encadre.
    function modalRegle(sid) {
      var r = S.regle[sid] || {};
      var radio = function (n, v, lib, sous) { return '<label class="opt"><input type="radio" name="' + n + '" value="' + v + '"' + (r[n === 'rg-mode' ? 'mode' : 'repartition'] === v ? ' checked' : '') + '><span><b>' + lib + '</b><small>' + sous + '</small></span></label>'; };
      ouvrirModal('<div class="mb-h"><div><h2>Règle d\'attribution · ' + esc(siteNom((siteInfo(sid) || {}).site)) + '</h2><p>Elle s\'applique aux nouveaux leads du site et aux suggestions du Pool.</p></div><button type="button" class="x" data-a="modal-close" aria-label="Fermer">' + X_SVG + '</button></div><div class="mb-b">'
        + '<p class="rg-t">Qui attribue ?</p>'
        + radio('rg-mode', 'libre', 'Libre-service', 'Les vendeurs prennent eux-mêmes leurs leads dans le Pool ; vous pouvez attribuer.')
        + radio('rg-mode', 'manuel', 'Le chef des ventes', 'Chaque lead attend dans le Pool que vous l\'attribuiez.')
        + radio('rg-mode', 'auto', 'Automatique', 'Chaque lead part aussitôt chez le vendeur désigné par la règle.')
        + '<p class="rg-t">À qui en priorité ?</p>'
        + '<label class="opt chk"><input type="checkbox" id="rg-cycle"' + (r.priorite_cycle ? ' checked' : '') + '><span><b>Au vendeur qui suit déjà le client</b><small>Son cycle commercial est ouvert sur le site.</small></span></label>'
        + '<label class="opt chk"><input type="checkbox" id="rg-hab"' + (r.vendeur_habituel ? ' checked' : '') + '><span><b>À son vendeur habituel</b><small>Le dernier vendeur à l\'avoir contacté sur les <select id="rg-mois">' + [6, 12, 24].map(function (m) { return '<option value="' + m + '"' + (Number(r.vendeur_habituel_mois || 12) === m ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select> derniers mois.</small></span></label>'
        + '<p class="rg-t">Sinon ?</p>'
        + radio('rg-rep', 'charge', 'Le moins chargé', 'Le vendeur qui a le moins de leads en cours.')
        + radio('rg-rep', 'conversion', 'Le moins chargé, puis le meilleur', 'À charge égale, celui qui convertit le mieux : la conversion départage, elle ne classe pas.')
        + radio('rg-rep', 'sequentiel', 'Tour de rôle', 'Chacun son tour, le dernier servi passe en queue.')
        + '<label class="opt chk"><input type="checkbox" id="rg-vnvo"' + (r.filtre_vn_vo ? ' checked' : '') + '><span><b>Un lead VO ne va qu\'aux vendeurs VO</b><small>Selon le profil VN / VO de chaque vendeur.</small></span></label>'
        + '</div><div class="mb-f"><button type="button" class="btn ghost" data-a="modal-close">Annuler</button><button type="button" class="btn pri" data-a="regle-ok" data-id="' + sid + '">Enregistrer la règle</button></div>');
    }
    function enregistrerRegle(sid) {
      var q = function (s) { return $modal.querySelector(s); };
      var mode = (q('input[name="rg-mode"]:checked') || {}).value, rep = (q('input[name="rg-rep"]:checked') || {}).value;
      var p = { id_site: Number(sid), mode: mode || null, repartition: rep || null, priorite_cycle: !!(q('#rg-cycle') || {}).checked,
                vendeur_habituel: !!(q('#rg-hab') || {}).checked, vendeur_habituel_mois: Number((q('#rg-mois') || {}).value) || 12, filtre_vn_vo: !!(q('#rg-vnvo') || {}).checked };
      return geste(async function () {
        await rpc('lead_regles_enregistrer', { p_regles: p });
        fermerModal(); S.regle[sid] = null; S.suggKey = null;
        toast('Règle d\'attribution enregistrée.');
        await rafraichir(true);
      });
    }
    function ficheClient(idClient) {
      if (!idClient) { toast('Pas de fiche client rattachée.', true); return; }
      try { wwLib.wwVariable.updateValue('55490583-c88b-4748-916e-4d203db07742', { IDVu: Number(idClient) }); } catch (e) {}
      try { FW.__odFicheTab = 0; } catch (e) {}
      var edit = false; try { edit = (window.self !== window.top) || /-editor\.weweb\.io|weweb\.io/i.test(location.hostname); } catch (e) { edit = true; }
      if (edit) { try { wwLib.wwApp.goTo('259f1951-a2d4-4b90-ac83-0b3febe1d4ec'); return; } catch (e) {} }
      try { wwLib.goTo('/fr/fiche-client'); return; } catch (e) {}
      try { FW.location.href = '/fr/fiche-client'; } catch (e) {}
    }

    // ── Événements ────────────────────────────────────────────────────────
    function memoAck() { try { FW.localStorage.setItem('lmtc-ack-site', JSON.stringify(Array.from(S.ack).slice(-200))); } catch (e) {} }
    async function action(a, id) {
      switch (a) {
        case 'suivi-open': return suiviOuvrir(id);
        case 'bacs-signaler': signalerRefus(S.refus, toast); return;   // v109
        case 'tab':
          S.tab = id; S.cell = null; render();
          if (id === 'campagnes') { await chargerCampagnes(); render(); }   // v130 : toujours relu
          if (id === 'historique') chargerHistorique();
          if (id === 'suivis') chargerSuivis();
          if (id === 'relais' && !S.relais) { try { S.relais = await rpc('poste_relais', { p_jours: 30 }) || []; } catch (e) { S.relais = []; toast(messageErreur(e), true); } render(); }
          return;
        case 'ack': S.ack.add(id); memoAck(); render(); return;
        case 'open': return ouvrir(id);
        case 'appeler': await ouvrir(id); if (S.dr && Number(S.dr.id) === Number(id)) canal('appel'); return;
        case 'prendre': return prendre(id);
        case 'cg-prendre': return prendreCongele(id);
        case 'cg-jours': return congPeriode(Number(id) || 30, null);
        case 'cg-remettre-ok': return remettreCongele(id);
        case 'tout-attribuer': return toutAttribuer();
        case 'ac-filtre': S.acFiltre = id; render(); return;
        case 'rappels': S.rappels = !S.rappels && accDispo(); S.leads = filtrerUniv(S.tous); S.suggKey = null; render(); if (POSTE !== 'vendeur') chargerAide(); return;
        case 'univ': S.univ = id || 'tous'; S.leads = filtrerUniv(S.tous); S.suggKey = null; render(); if (POSTE !== 'vendeur') chargerAide(); return;
        case 'cli': S.cli = id || 'tous'; S.leads = filtrerUniv(S.tous); S.suggKey = null; render(); if (POSTE !== 'vendeur') chargerAide(); return;   // v120
        case 'comme-off': S.commeMenu = false; S.commeQ = ''; if (S.comme) return sortirComme(); render(); return;
        case 'comme-menu': S.commeMenu = !S.commeMenu; S.commeQ = ''; render(); if (S.commeMenu) { var qi = root.querySelector('.k-vsearch'); if (qi) try { qi.focus(); } catch (e) {} } return;
        case 'comme': S.commeMenu = false; S.commeQ = ''; return entrerComme(Number(id));
        case 'attribuer-sugg': return attribuerSugg(id);
        case 'choix': S.choix = S.choix || {}; S.choix[id] = !S.choix[id]; render(); return;
        case 'prevenir': return prevenir(id);
        case 'tout-reattr': return modalToutReattr(id);
        case 'tout-reattr-ok': return toutReattrOk(id);
        case 'regle-modifier': return modalRegle(Number(id));
        case 'regle-ok': return enregistrerRegle(Number(id));
        case 'perim-ouvrir': S.perimOuvert = !S.perimOuvert; render(); return;
        case 'perim':
          S.perimOuvert = false; S.cell = null; S.campagnes = null; S.suggKey = null;
          if (POSTE === 'direction') S.vueSite = id === '' ? null : Number(id); else S.site = Number(id);
          if (id !== '') ecrireBus(Number(id));
          if (['mur', 'mursites'].indexOf(S.tab) !== -1) S.tab = sitePoste() == null ? 'mursites' : 'mur';
          render(); chargerAide(); if (S.tab === 'campagnes') { await chargerCampagnes(); render(); } return;
        case 'site': S.site = Number(id); S.cell = null; S.campagnes = null; render(); if (S.tab === 'suivis') chargerSuivis(); if (S.tab === 'campagnes') { await chargerCampagnes(); render(); } return;
        case 'voir-site': S.vueSite = Number(id); S.tab = 'pool'; S.cell = null; S.campagnes = null; S.suggKey = null; render(); chargerAide(); try { FW.scrollTo(0, 0); } catch (e) {} return;
        case 'retour-sites': S.vueSite = null; S.tab = 'pool'; S.cell = null; S.campagnes = null; S.suggKey = null; render(); chargerAide(); return;
        case 'depuis': S.depuis = id; S.cell = null; render(); return;
        case 'cell': { var p = id.split('|'); S.cell = { r: p[0], c: p[1] }; S.dr = null; render(); renderVolet(); return; }
        case 'cell-close': return fermerTout();
        case 'retour-liste': S.dr = null; return renderVolet();
        case 'suivant': { var sv = leadSuivant(); if (sv) return ouvrir(sv.id_lead); toast('Plus aucun lead à traiter après celui-ci.'); return; }
        case 'autres-vendeurs': S.autresVendeurs = !S.autresVendeurs; render(); return;
        case 'autres-sites': S.autresSites = !S.autresSites; render(); return;
        case 'camp-ouvrir':
          if (S.campOuverte === id) { S.campOuverte = null; render(); return; }
          S.campOuverte = id; S.campVendDe = null; render();
          try {
            var de = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10), au = new Date().toISOString().slice(0, 10);
            S.campVend = await rpc('get_campagnes_par_vendeur', { p_viewer_id_user: Number(MOI), p_date_from: de, p_date_to: au, p_campagne: id, p_site_ids: sitePoste() != null ? [Number(sitePoste())] : null }) || [];
            S.campVendDe = id;
          } catch (e) { S.campVend = []; S.campVendDe = id; }
          render(); return;
        case 'creer-camp': return modalCampagne();
        case 'camp-estimer': return estimerCampagne();
        case 'camp-lancer': return lancerCampagne();
        case 'solder': return modalSolder(id);
        case 'solder-ok': return solder(id);
        case 'modal-close': return fermerModal();
        case 'attribuer': return attribuer(id);
        case 'pour-moi': return attribuerMoi(id);
        case 'attribuer-regle': return attribuerRegle();
        case 'rendre': return rendre(id);
        case 'confier': return confier(id);
        case 'renvoyer': return renvoyer(id);
        case 'clore-inj': if (S.dr) fermerDrawer(); await ouvrir(id); if (S.dr) { S.dr.mode = 'clore'; renderDrawer(); var mm = $drawer.querySelector('#clore-motif'); if (mm) mm.value = 'injoignable'; } return;
        case 'fiche': return ficheClient(id);
        case 'camp-prendre': return campagneGeste('campagne_prendre', id, 'Client pris : vous avez 1 heure pour le traiter, sinon il revient à l\'équipe.');
        case 'camp-passer': return campPasser(id);
        case 'camp-rendre': return campagneGeste('campagne_rendre', id, 'Client rendu : il est de nouveau à prendre.');
        case 'cp-raz': S.cf = { q: '', mod: '', flt: '' }; render(); return;
        case 'cp-camp':
          S.campSel = id; S.cf = { q: '', mod: '', flt: '' };
          try { FW.localStorage.setItem('lmtc-camp', id); } catch (e) {}
          render(); return;
        case 'camp-traiter': return campOuvrir(id);
        case 'cd-appel': return campAppeler(id);
        case 'cd-res': if (S.cdr) { cdLire(); S.cdr.mode = S.cdr.mode === id ? null : id; renderCampDrawer(); } return;
        case 'cd-valider': return cdValider();
        case 'ancien':
          detruire();
          var legacy = await chargerLegacy();
          return legacy.mount(el, ctx);
        case 'reessayer': S.erreur = null; render(); return rafraichir();
        // Panneau
        case 'close': return fermerTout();
        case 'copier': try { await (FW.navigator || navigator).clipboard.writeText(id); toast('Numéro copié'); } catch (e) { toast(id); } return;
        case 'canal': return choisirCanal(id);
        case 'passer': return passerMain(id);
        case 'tpl': if (S.dr) { S.dr.tpl = Number(id); S.dr.txt = null; S.dr.subj = null; lireRdvF(); renderDrawer(); } return;
        case 'canal-ouvrir': return ouvrirCanalModele();
        case 'avis': if (!S.dr) return; if (id === 'juste') return envoyerAvis('juste'); S.dr.avisChoix = S.dr.avisChoix === id ? null : id; renderDrawerPreserve(); return;
        case 'avis-envoyer': if (S.dr && S.dr.avisChoix) return envoyerAvis(S.dr.avisChoix); return;
        case 'canal-fermer': if (S.dr) { S.dr.canal = null; renderDrawerPreserve(); } return;
        case 'rdv-objet': if (S.dr && S.dr.rdvF) { lireRdvF(); S.dr.rdvF.objet = id; renderDrawerPreserve(); } return;
        case 'rdv-quand': if (S.dr && S.dr.rdvF) { lireRdvF(); S.dr.rdvF.date = id; renderDrawerPreserve(); } return;
        case 'dem-plus': if (S.dr) { S.dr.demOuverte = !S.dr.demOuverte; renderDrawerPreserve(); } return;
        case 'inv-menu': if (S.dr) { lireRdvF(); S.dr.invMenu = !S.dr.invMenu; S.dr.invQ = ''; renderDrawerPreserve(); var qi = $drawer.querySelector('.k-vsearch'); if (qi) try { qi.focus(); } catch (e) {} } return;
        case 'rdv-inv': if (S.dr && S.dr.rdvF) { lireRdvF(); var iv = S.dr.rdvF.inv, n2 = Number(id); S.dr.rdvF.inv = iv.indexOf(n2) !== -1 ? iv.filter(function (z) { return z !== n2; }) : iv.concat([n2]); renderDrawerPreserve(); } return;
        case 'mode': if (S.dr) { S.dr.mode = id; renderDrawerPreserve(); } return;
        case 'res': if (S.dr) { S.dr.res = id; renderDrawerPreserve(); } return;
        case 'rdv': return rdv(id);
        case 'joint': return resultat(id, 'joint');
        case 'rattacher': return rattacher(id);
        case 'pasjoint': return resultat(id, 'pas_joint');
        case 'rappel-quand': if (S.dr) { S.dr.rappel = id; renderDrawerPreserve(); } return;
        case 'hist-open': return histOuvrir(id);
        case 'clore': return clore(id);
        case 'bacs-relancer':
          return geste(async function () {
            var r = await rpc('poste_bacs_relancer', { p_id_lead: Number(S.dr.id) });
            reveillerBacs(); toast(plural((r && r.relances) || 0, 'envoi relancé', 'envois relancés'));
            try { S.dr.envois = await rpc('poste_bacs_envois', { p_id_lead: Number(S.dr.id) }) || []; } catch (e) {}
            renderDrawerPreserve();
          });
      }
    }
    function surClic(ev) {
      var t = ev.target.closest('[data-a]');
      if (!t || t.disabled) return;
      var a = t.getAttribute('data-a');
      if (a === 'dates') { ev.preventDefault(); ev.stopPropagation(); ouvrirDates(t); return; }
      if (S.comme && ACTIONS_APERCU.indexOf(a) === -1 && !((t.classList.contains('lr') || t.classList.contains('carte-l')) && !ev.target.closest('button,select,input,a'))) {
        ev.preventDefault(); ev.stopPropagation();
        toast('Aperçu de l\'écran de ' + prenom(S.comme.nom) + ' : lecture seule. Revenez à votre vue pour agir.', true); return;
      }
      if ((t.classList.contains('lr') || t.classList.contains('todo') || t.classList.contains('carte-l') || t.classList.contains('l') || t.tagName === 'TR') && ev.target.closest('button,select,input,a')) return;
      ev.preventDefault(); ev.stopPropagation();
      action(a, t.getAttribute('data-id') || '');
    }
    root.addEventListener('click', function (ev) {
      if (S.perimOuvert && !ev.target.closest('.perim')) { S.perimOuvert = false; render(); }
      if (S.commeMenu && !ev.target.closest('.k-vend-sel')) { S.commeMenu = false; render(); }
      surClic(ev);
    });
    ov.addEventListener('click', function (ev) {
      if (S.dr && S.dr.invMenu && !ev.target.closest('.k-vend-sel')) { S.dr.invMenu = false; renderDrawerPreserve(); }
      surClic(ev);
    });
    ov.addEventListener('input', function (ev) {
      if (S.dr && ev.target.getAttribute && ev.target.getAttribute('data-x') === 'inv-q') {
        S.dr.invQ = ev.target.value; var li = $drawer.querySelector('.k-vlist'), l = S.dr.l;
        if (li && l && S.dr.rdvF) li.innerHTML = listeInvites((S.invitables[l.id_site] || []).filter(function (u) { return Number(u.id_user) !== Number(l.id_user_attribue || MOI); }), S.dr.rdvF);
      }
    });
    root.addEventListener('input', function (ev) {
      if (ev.target.getAttribute && ev.target.getAttribute('data-x') === 'comme-q') { S.commeQ = ev.target.value; var li = root.querySelector('.k-vlist'); if (li) li.innerHTML = listeComme(); }
      if (ev.target.getAttribute && ev.target.getAttribute('data-x') === 'hist-q') histFiltre(ev.target);
      if (ev.target.getAttribute && ev.target.getAttribute('data-x') === 'suivi-q') suiviRecherche(ev.target.value);
      if (ev.target.getAttribute && ev.target.getAttribute('data-x') === 'cp-q') { S.cf.q = ev.target.value; campMajListe(); }
    });
    root.addEventListener('change', function (ev) {
      var k = ev.target.getAttribute && ev.target.getAttribute('data-x');
      if (k && k.indexOf('hist-') === 0 && k !== 'hist-q') histFiltre(ev.target);
      if (k === 'cg-du' && ev.target.value) congPeriode(null, ev.target.value);
      if (k === 'cp-mod' || k === 'cp-flt') { S.cf[k === 'cp-mod' ? 'mod' : 'flt'] = ev.target.value; render(); }
    });
    $scrim.addEventListener('click', function () { if (S.modal) fermerModal(); else fermerTout(); });
    root.addEventListener('keydown', function (ev) {
      var t = ev.target;
      if ((ev.key === 'Enter' || ev.key === ' ') && t.classList && (t.classList.contains('lr') || t.classList.contains('todo') || (t.classList.contains('clic') && t.tagName !== 'INPUT') || t.classList.contains('carte-l') || t.classList.contains('l'))) { ev.preventDefault(); action(t.getAttribute('data-a'), t.getAttribute('data-id')); }
    });
    ov.addEventListener('keydown', function (ev) {
      var t = ev.target;
      if ((ev.key === 'Enter' || ev.key === ' ') && t.classList && t.classList.contains('lr')) { ev.preventDefault(); action(t.getAttribute('data-a'), t.getAttribute('data-id')); }
    });
    ov.addEventListener('change', function (ev) {
      if (ev.target.id === 'res-rappel' && S.dr) { S.dr.rappel = ev.target.value; renderDrawerPreserve(); return; }
      if (ev.target.id === 'rdv-inv-plus' && S.dr && S.dr.rdvF && ev.target.value) { lireRdvF(); var n3 = Number(ev.target.value); if (S.dr.rdvF.inv.indexOf(n3) === -1) S.dr.rdvF.inv.push(n3); renderDrawerPreserve(); return; }
      if (ev.target.id === 'c-aff' || ev.target.id === 'c-site') majVendeursCamp();
      if (ev.target.closest && ev.target.closest('.mb')) { var go = $modal.querySelector('#c-go'); if (go && ev.target.id !== 'c-nom') { go.disabled = true; go.removeAttribute('data-confirme'); go.textContent = 'Lancer la campagne'; } }
    });
    function surTouche(ev) { if (ev.key === 'Escape') { if (S.modal) fermerModal(); else if (S.dr) fermerDrawer(); else if (!$drawer.hidden) fermerTout(); } }
    doc.addEventListener('keydown', surTouche);
    // Accès des visites guidées (module tours).
    try { FW.__lmtcTour = { poste: POSTE, exemple: ouvrirExemple, fermer: function () { if (S.modal) fermerModal(); fermerTout(); } }; } catch (e) {}
    // v64 : abonnement au site de la barre du haut.
    var __desabBus = null;
    try { var __b = busApi(); if (__b && __b.onChange) __desabBus = __b.onChange(function () { surBus(); }); } catch (e) {}
    function __evtBus() { surBus(); }
    try { (FW.document || doc).addEventListener('oropra-site-changed', __evtBus); } catch (e) {}

    // ── Cycle de vie ──────────────────────────────────────────────────────
    var minuteur = null, horloge = null;
    function detruire() {
      clearInterval(minuteur); clearInterval(horloge);
      doc.removeEventListener('keydown', surTouche);
      try { if (typeof __desabBus === 'function') __desabBus(); } catch (e) {}
      try { (FW.document || doc).removeEventListener('oropra-site-changed', __evtBus); } catch (e) {}
      S.dr = null;
      try { if (FW.__lmtcTour && FW.__lmtcTour.poste !== 'vroom') delete FW.__lmtcTour; } catch (e) {}
      try { ov.remove(); } catch (e) {}
      try { root.remove(); } catch (e) {}
    }
    minuteur = setInterval(function () {
      if (!el.isConnected || !root.isConnected) { detruire(); return; }
      if (doc.visibilityState === 'hidden' || occupe || S.modal) return;
      rafraichir(true);
    }, REFRESH_MS);
    horloge = setInterval(function () {
      if (!el.isConnected) { detruire(); return; }
      if (doc.visibilityState === 'hidden' || occupe || !S.charge || S.modal) return;
      var act = doc.activeElement;
      if (act && root.contains(act) && /INPUT|SELECT|TEXTAREA/.test(act.tagName)) return;
      render();
    }, 15000);

    await rafraichir();
    if (POSTE === 'vendeur') { chargerCampagnes().then(render); }
    // Un lead demandé par une autre page (tableau de bord : « Ouvrir ») ou par
    // l'adresse (#lead=123) s'ouvre directement.
    (function () {
      var id = null;
      try { id = FW.sessionStorage.getItem('od-lead-ouvrir'); FW.sessionStorage.removeItem('od-lead-ouvrir'); } catch (e) {}
      if (!id) { try { var m = /[#&]lead=(\d+)/.exec(FW.location.hash || ''); if (m) id = m[1]; } catch (e) {} }
      if (id && S.leads.some(function (l) { return String(l.id_lead) === String(id); })) ouvrir(id);
      else if (id) toast('Ce lead n\'est plus à traiter : il a été contacté, clos ou réattribué.');
    })();
  }

  // ==========================================================================
  //  CHARTE ONE DATA
  // ==========================================================================
  function injecterCss(doc) {
    if (doc.getElementById('lmtc-css')) return;
    if (!doc.getElementById('lmtc-font')) {
      var f = doc.createElement('link'); f.id = 'lmtc-font'; f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Nunito+Sans:opsz,wght@6..12,400;6..12,500;6..12,600;6..12,700;6..12,800&display=swap';
      (doc.head || doc.documentElement).appendChild(f);
    }
    var st = doc.createElement('style'); st.id = 'lmtc-css';
    st.textContent = `
/* Charte One Data — reprise des modules Notifications, Fiche client et Tableau de bord.
   Une seule police (Nunito Sans), chiffres en tabulaire ; texte bleu nuit, jamais de noir. */
.lmtc{--bleu:#2a5ea9;--bleu-dk:#1F4A85;--bleu-clair:#acc5e4;--vert:#53bda7;--vert-dk:#46a892;--m-vert:#00997f;
  --orange:#fac055;--m-orange:#d2941f;--rouge:#d97070;--m-rouge:#c0524f;
  --ground:#f4f7fb;--card:#fff;--line:#e3e9f3;--line-2:#cfd9e9;--line-in:#e2eaf5;
  --ink:#1c2b45;--ink-2:#5a6b86;--ink-3:#8b99b0;--mut:#7a98c5;--lbl:#9bb3d1;
  --ok-bg:#e4f4f0;--alerte-bg:#fdf3de;--chaud-bg:#fbeceb;--calme-bg:#eef2f8;--hov:#f2f6fc;--sel:#eef4fc;
  --ombre:0 1px 2px rgba(28,43,69,.05),0 8px 24px rgba(28,43,69,.06);
  --ui:"Nunito Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
  font-family:var(--ui);font-size:14px;line-height:1.45;color:var(--ink);-webkit-font-smoothing:antialiased}
.lmtc:not(.lmtc-ov){display:block;width:100%;max-width:1320px;margin:0 auto;padding:20px 16px 56px;box-sizing:border-box;background:var(--ground)}
.lmtc *{box-sizing:border-box}
.lmtc [hidden]{display:none!important}
.lmtc button{font:inherit}
.lmtc h2,.lmtc h3{margin:0;text-wrap:balance}
.lmtc p{margin:0}
.lmtc .num{font-variant-numeric:tabular-nums}
.lmtc.busy{cursor:progress}

/* Situation */
.lmtc .situ{display:grid;gap:12px;margin-bottom:16px}
.lmtc .situ-l{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.lmtc .situ-l .vr{color:var(--bleu);font-weight:800}
.lmtc .lien{border:0;background:none;padding:0;color:var(--bleu);font-weight:800;text-transform:none;letter-spacing:0;cursor:pointer;text-decoration:underline}
.lmtc .situ-t{font-size:clamp(17px,2.1vw,20px);font-weight:700;line-height:1.4;max-width:74ch;color:var(--ink)}
.lmtc .situ-t b{font-weight:800}
.lmtc .t-crit{color:var(--m-rouge)} .lmtc .t-warn{color:var(--m-orange)} .lmtc .t-ok{color:var(--m-vert)}
.lmtc .t-acc,.lmtc .t-vr{color:var(--bleu)} .lmtc .t-mut{color:var(--ink-3);font-weight:700}
.lmtc .kpis{display:flex;flex-wrap:wrap;gap:10px 28px}
.lmtc .k{display:grid;gap:2px}
.lmtc .k > span{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.lmtc .k b{font-size:18px;font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums;line-height:1.2}
.lmtc .k b .txt{font-size:15px;font-weight:800}

/* Bandeaux */
.lmtc .bd{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;border-radius:12px;padding:11px 14px;margin-bottom:12px;font-size:13px;border:1.5px solid}
.lmtc .bd b{font-weight:800}
.lmtc .bd.crit{background:var(--chaud-bg);border-color:#f2c4c4;color:#a32d2d}
.lmtc .bd.warn{background:var(--alerte-bg);border-color:#f0d9a0;color:#8a6d1f}
.lmtc .bd.info{background:var(--sel);border-color:var(--bleu-clair);color:var(--bleu-dk)}
.lmtc .alerte{background:var(--alerte-bg);border:1.5px solid #f0d9a0;color:#8a6d1f;border-radius:12px;padding:10px 14px;font-size:13px;font-weight:700;margin-bottom:12px}

/* Poste : signaux à gauche, actions à droite */
.lmtc .poste{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:16px;align-items:start}
@media (max-width:940px){.lmtc .poste{grid-template-columns:minmax(0,1fr)}}
.lmtc .sig,.lmtc .act{background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--ombre);min-width:0}
@media (min-width:941px){.lmtc .sig{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto}}
.lmtc .zh{padding:15px 16px 11px;display:grid;gap:3px}
.lmtc .zh h2{font-size:15px;font-weight:800;color:var(--bleu-dk);display:flex;align-items:center;gap:8px}
.lmtc .zh p{font-size:12.5px;color:var(--mut);font-weight:600}
.lmtc .cnt{font-size:11px;font-weight:700;background:var(--line);color:var(--ink-2);border-radius:9px;padding:1px 7px;min-width:20px;text-align:center;font-variant-numeric:tabular-nums}
.lmtc .sg{display:grid;grid-template-columns:10px minmax(0,1fr);gap:11px;padding:12px 16px;border-top:1px solid var(--line)}
.lmtc .sg-m{width:10px;height:10px;border-radius:3px;margin-top:5px;background:var(--bleu-clair)}
.lmtc .sg.crit .sg-m{background:var(--m-rouge)} .lmtc .sg.warn .sg-m{background:var(--m-orange)}
.lmtc .sg.new .sg-m{background:var(--m-vert)} .lmtc .sg.vr .sg-m{background:var(--bleu)}
.lmtc .sg.fresh .sg-m{animation:lmtc-pulse 1.6s ease-out 4}
@keyframes lmtc-pulse{0%{box-shadow:0 0 0 0 rgba(42,94,169,.45)}100%{box-shadow:0 0 0 9px rgba(42,94,169,0)}}
.lmtc .sg-top{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.lmtc .sg-k{font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.lmtc .sg.crit .sg-k{color:var(--m-rouge)} .lmtc .sg.warn .sg-k{color:var(--m-orange)}
.lmtc .sg.new .sg-k{color:var(--m-vert)} .lmtc .sg.vr .sg-k{color:var(--bleu)}
.lmtc .sg-h{font-size:11px;color:var(--ink-3);white-space:nowrap;font-variant-numeric:tabular-nums}
.lmtc .sg-t{font-weight:800;margin-top:2px;color:var(--ink)}
.lmtc .sg-d{font-size:12.5px;color:var(--ink-2);margin-top:2px}
.lmtc .sg-a{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
.lmtc .sig-empty{padding:18px 16px;border-top:1px solid var(--line);font-size:12.5px;color:var(--mut);font-weight:600}

/* Onglets : sélecteur segmenté One Data */
.lmtc .tabs{display:flex;flex-wrap:wrap;gap:3px;background:var(--calme-bg);border-radius:11px;padding:3px;margin:12px 12px 0}
.lmtc .tabs button{border:0;background:none;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:700;color:var(--ink-2);cursor:pointer;display:inline-flex;align-items:center;gap:7px}
.lmtc .tabs button.on{background:var(--card);color:var(--ink);box-shadow:0 1px 2px rgba(28,43,69,.08)}
.lmtc .tabs button.on .cnt{background:var(--bleu);color:#fff}
.lmtc .tabs .cnt.z{background:var(--line);color:var(--ink-3)}
.lmtc .tabs .cnt.c,.lmtc .tabs button.on .cnt.c{background:var(--m-rouge);color:#fff}
.lmtc .panel{padding:16px 18px 20px;min-width:0}
.lmtc .ph{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px 16px;margin-bottom:12px}
.lmtc .ph h2{font-size:16px;font-weight:800;color:var(--bleu-dk)}
.lmtc .ph p{font-size:12.5px;color:var(--mut);font-weight:600;max-width:70ch;margin-top:2px}
.lmtc .ph-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lmtc .barre{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:10px}

/* Boutons */
.lmtc .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:12.5px;font-weight:700;border-radius:9px;padding:8px 13px;cursor:pointer;border:1px solid var(--line-2);background:var(--card);color:var(--ink-2);white-space:nowrap;line-height:1.2;transition:background .15s,border-color .15s,color .15s}
.lmtc .btn:hover{border-color:var(--bleu-clair);color:var(--bleu)}
.lmtc .btn.pri{background:var(--bleu);border-color:var(--bleu);color:#fff}
.lmtc .btn.pri:hover{background:#24528f;border-color:#24528f;color:#fff}
.lmtc .btn.vr{background:var(--vert);border-color:var(--vert);color:#fff;font-weight:800}
.lmtc .btn.vr:hover{background:var(--vert-dk);border-color:var(--vert-dk);color:#fff}
.lmtc .btn.ghost{background:none;border-color:transparent;color:var(--ink-3);font-weight:600}
.lmtc .btn.ghost:hover{color:var(--ink-2)}
.lmtc .btn.dang{color:var(--m-rouge);border-color:#f2c4c4}
.lmtc .btn.dang:hover{background:#fdf1f1;color:var(--m-rouge)}
.lmtc .btn.sm{padding:6px 10px;font-size:12px}
.lmtc .btn[disabled]{opacity:.5;cursor:not-allowed}
.lmtc.busy .btn,.lmtc-ov.busy .btn{pointer-events:none;opacity:.7}
.lmtc :is(.btn,.tabs button,.lr,.chip span,.seg button,.fchip,.fs-btn,.issues button,.x):focus-visible{outline:2px solid var(--bleu);outline-offset:2px}

/* Champs */
.lmtc select,.lmtc input[type=text],.lmtc input[type=number],.lmtc input[type=date],.lmtc input[type=datetime-local],.lmtc textarea{font:inherit;font-size:13px;font-weight:600;color:var(--bleu-dk);background:#fff;border:1.5px solid var(--line-in);border-radius:9px;padding:8px 11px;min-width:0;outline:none}
.lmtc select:focus,.lmtc input:focus,.lmtc textarea:focus{border-color:var(--bleu)}
.lmtc textarea{width:100%;min-height:64px;resize:vertical;font-weight:500}

/* Étiquettes */
.lmtc .tag{display:inline-flex;align-items:center;font-size:11.5px;font-weight:600;border-radius:8px;padding:3px 9px;background:var(--calme-bg);color:var(--ink-2);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.lmtc .tag.camp{background:var(--sel);color:var(--bleu)}
.lmtc .tag.vr{background:var(--sel);color:var(--bleu-dk);font-weight:700}
.lmtc .tag.pro{background:#2a5ea9;color:#fff;font-weight:700;letter-spacing:.02em}
.lmtc .tag.ok{background:var(--ok-bg);color:var(--m-vert);font-weight:700}
.lmtc .tag.crit{background:var(--chaud-bg);color:var(--m-rouge);font-weight:700}
.lmtc .tag.warn{background:var(--alerte-bg);color:var(--m-orange);font-weight:700}
.lmtc .tag.at{background:#E6F0FA;color:#2557A1;font-weight:700}
.lmtc .tm.at b{color:#2557A1}.lmtc .tm.at.proche b{color:#B25E00}.lmtc .tm.at.passe b{color:#5a7196}
.lmtc .grp.gat{color:#2557A1}
.lmtc .grp.garr{color:#5a7196}.lmtc .tm.arr b{color:#5a7196}
.lmtc .tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}

/* Minuteurs */
.lmtc .tm{display:inline-grid;gap:3px;justify-items:start}
.lmtc .tm b{font-weight:800;font-size:13.5px;padding:3px 9px;border-radius:8px;background:var(--ok-bg);color:var(--m-vert);white-space:nowrap;font-variant-numeric:tabular-nums}
.lmtc .tm.warn b{background:var(--alerte-bg);color:var(--m-orange)}
.lmtc .tm.crit b{background:var(--chaud-bg);color:var(--m-rouge)}
.lmtc .tm.neutre b{background:var(--calme-bg);color:var(--ink-2)}
.lmtc .tm.froid b{background:#E6F0FA;color:#2557A1}
.lmtc .tm.rap b{background:#e9f0fb;color:#2a5ea9}
.lmtc .lr.rap-du{background:#fdf6f5}
.lmtc .ac-p.rap{background:#e9f0fb;color:#2a5ea9}
.lmtc .hist-f{display:flex;flex-wrap:wrap;gap:10px 12px;align-items:flex-end;margin:0 0 12px}
.lmtc .hist-f label{display:grid;gap:4px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-3)}
.lmtc .hist-f label.q{flex:1 1 200px}
.lmtc .hist-f label.q input{width:100%}
.lmtc .hist-n{font-size:12px;font-weight:700;color:var(--ink-3);margin:0 0 6px}
.lmtc .hist-w{overflow-x:auto}
.lmtc table.hist{min-width:860px}
.lmtc table.hist td{font-size:13px}
.lmtc table.hist td.l{text-align:left;max-width:240px}
.lmtc table.hist td small{display:block;font-size:11.5px;font-weight:600;color:var(--ink-3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lmtc table.hist tr.clic{cursor:pointer}
.lmtc table.hist tr.clic:hover td{background:#f5f8fd}
.lmtc .h-st{display:inline-block;border-radius:999px;padding:3px 9px;font-size:11.5px;font-weight:800;background:var(--calme-bg);color:var(--ink-2);white-space:nowrap}
.lmtc .h-st.enc{background:#e9f0fb;color:#2a5ea9}.lmtc .h-st.ok{background:#eaf7f4;color:#2c7a68}.lmtc .h-st.ko{background:#fdeeee;color:#b23433}
.lmtc .h-rap{font-size:12px;font-weight:800;color:#2a5ea9;white-space:nowrap}.lmtc .h-rap.du{color:#b23433}
.lmtc .tm small{font-size:10.5px;color:var(--ink-3);font-weight:600;white-space:nowrap}
.lmtc .tm.rl{gap:2px}.lmtc .tm.rl i{font-style:normal;font-size:12.5px;font-weight:800;color:var(--ink-2);text-transform:capitalize;white-space:nowrap}
.lmtc .tm.rl b{font-size:21px;padding:4px 12px;border-radius:10px;line-height:1.1}
.lmtc .tm.rl.crit i{color:var(--m-rouge)}.lmtc .tm.rl small{font-size:11px;font-weight:700}

/* Lignes de lead */
.lmtc .list{display:grid}
.lmtc .lr{display:grid;grid-template-columns:112px minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 8px;border-top:1px solid var(--line);cursor:pointer;border-radius:10px}
.lmtc .lr:hover{background:var(--hov)}
.lmtc .lr.resa{opacity:.6}
.lmtc .lr-n{font-weight:800;color:var(--ink)}
.lmtc .lr-v{color:var(--mut);font-size:12.5px;font-weight:600}
.lmtc .lr-d{font-size:13px;margin-top:1px;color:var(--ink-2)}
.lmtc .lr-dt{font-size:12px;margin-top:2px;color:var(--ink-3);line-height:1.35;white-space:normal}
.lmtc .lr-a{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;align-items:center}
.lmtc .resa-l{font-size:12px;color:var(--mut);font-weight:600;text-align:right}
@media (max-width:600px){.lmtc .lr{grid-template-columns:minmax(0,1fr)}.lmtc .lr-a{justify-content:flex-start}.lmtc .resa-l{text-align:left}}
.lmtc .empty{padding:20px 8px;border-top:1px solid var(--line);color:var(--mut);font-size:13px;font-weight:600}

/* Sélecteurs */
.lmtc .seg{display:inline-flex;border:1.5px solid var(--line-in);border-radius:10px;overflow:hidden;background:#fff}
.lmtc .seg button{border:0;background:#fff;padding:7px 12px;font-size:12px;font-weight:700;color:var(--mut);cursor:pointer}
.lmtc .seg button:not(:last-child){border-right:1.5px solid var(--line-in)}
.lmtc .seg button.on{background:var(--bleu);color:#fff}
.lmtc .cg-du{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--mut)}
.lmtc .cg-du input{border:1.5px solid var(--line-in);border-radius:10px;padding:5px 8px;font:inherit;color:var(--ink,#16294A);background:#fff}
.lmtc .cg-du.on input{border-color:var(--bleu);background:#E6F0FA;color:var(--bleu)}
.lmtc .seg .num{font-size:11px;margin-left:4px;opacity:.8}
.lmtc .filtres{display:flex;flex-wrap:wrap;gap:6px}
.lmtc .fchip{font-size:12.5px;font-weight:600;padding:6px 12px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--ink-2);cursor:pointer}
.lmtc .fchip.on{background:var(--calme-bg);color:var(--bleu);border-color:var(--bleu-clair)}
.lmtc .fchip .num{font-size:11px;margin-left:4px;font-weight:700}

/* Campagnes */
.lmtc .scroll{overflow-x:auto}
.lmtc table{border-collapse:separate;border-spacing:0;width:100%}
.lmtc th{font-size:9.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);text-align:center;padding:9px 6px;background:var(--calme-bg);white-space:nowrap}
.lmtc th:first-child{border-radius:9px 0 0 9px} .lmtc th:last-child{border-radius:0 9px 9px 0}
.lmtc th:first-child,.lmtc td:first-child{text-align:left}
.lmtc td{border-top:1px solid var(--line);padding:8px 6px;text-align:center;vertical-align:middle;font-variant-numeric:tabular-nums;color:var(--ink)}
.lmtc tbody tr:first-child td{border-top:0}
.lmtc .camp-t{min-width:600px}
.lmtc .camp-t th{white-space:normal;line-height:1.25;vertical-align:bottom;padding:9px 4px}
.lmtc .camp-t td{padding:8px 4px;font-size:13px}
.lmtc .camp-t td.l{font-weight:700;min-width:180px;max-width:260px}
.lmtc .camp-t td.l small{display:block;font-weight:600;color:var(--mut);font-size:11.5px}
.lmtc .camp-t td.act-c{text-align:right;padding-right:0;white-space:nowrap}
.lmtc .camp-t tr.actif td{background:var(--sel)}
.lmtc .camp-t tr.actif td:first-child{box-shadow:inset 3px 0 0 var(--bleu)}
.lmtc .prog{display:inline-grid;gap:4px;justify-items:center}
.lmtc .bar{width:56px;height:5px;border-radius:3px;background:var(--line);overflow:hidden}
.lmtc .bar i{display:block;height:100%;background:var(--bleu)}
.lmtc .bar.low i{background:var(--rouge)}
.lmtc .na{color:var(--ink-3);font-size:12px}
.lmtc .foot{font-size:12px;color:var(--mut);font-weight:600;margin-top:10px;max-width:84ch}
.lmtc .filtre-actif{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:9px 12px;margin:10px 12px 0;background:var(--sel);border:1px solid var(--bleu-clair);border-radius:10px;font-size:13px;color:var(--bleu-dk)}
.lmtc .filtre-actif b{font-weight:800;margin-right:4px}
.lmtc .filtre-actif .fa-n{font-size:12px;color:var(--mut);font-weight:700;font-variant-numeric:tabular-nums}
.lmtc .filtre-actif .btn{margin-left:auto}

/* Panneau latéral */
.lmtc-ov .scrim{position:fixed;inset:0;background:rgba(42,94,169,.18);z-index:9980}
.lmtc-ov .drawer{position:fixed;top:0;right:0;bottom:0;width:min(540px,100%);background:#fff;z-index:9981;box-shadow:0 16px 50px rgba(42,94,169,.22);display:flex;flex-direction:column;border-radius:16px 0 0 16px;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
.lmtc-ov .dr-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:16px 18px 12px;border-bottom:1.5px solid #eef2f8}
.lmtc-ov .dr-h h2{font-size:20px;font-weight:800;letter-spacing:-.01em;color:var(--bleu-dk)}
.lmtc-ov .dr-s{font-size:12.5px;color:var(--mut);font-weight:600;margin-top:2px}
.lmtc-ov .x{flex:none;width:30px;height:30px;padding:0;border:0;background:var(--hov);border-radius:8px;color:#5a7196;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.lmtc-ov .x svg{width:14px;height:14px;display:block;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}
.lmtc-ov .x:hover{background:#e6eef8;color:var(--bleu-dk)}
.lmtc-ov .dr-b{flex:1;overflow:auto;padding:4px 18px 18px;display:grid;align-content:start}
.lmtc-ov .dr-b section{padding:14px 0;border-bottom:1.5px solid #eef2f8;display:grid;gap:8px}
.lmtc-ov .dr-b section:last-child{border-bottom:0}
.lmtc-ov .dr-b h3{font-size:10px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--lbl)}
.lmtc-ov .dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:5px 14px;font-size:13px;margin:0}
.lmtc-ov .dl dt{color:var(--ink-3);font-weight:600}
.lmtc-ov .dl dd{margin:0;font-weight:700;color:var(--ink)}
.lmtc-ov .tel{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.lmtc-ov .clvr{display:flex;flex-direction:column;gap:4px;align-items:flex-start}
.lmtc-ov .clvr>b{font-size:14px;font-weight:800;color:var(--bleu-dk)}
.lmtc-ov .clvr>small{font-size:12px;color:var(--mut);font-weight:600}
.lmtc-ov .clvr ul{list-style:none;margin:4px 0;padding:0;display:flex;flex-direction:column;gap:3px;font-size:13px;color:var(--ink-2)}
.lmtc-ov .clvr li em{font-style:normal;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink);margin-right:8px}
.lmtc-ov .clvr-att{color:var(--bleu-dk)}
.lmtc-ov .tel b{font-size:17px;font-weight:800;color:var(--bleu-dk);font-variant-numeric:tabular-nums;user-select:all}
.lmtc-ov .mail{font-size:13px;color:var(--mut);font-weight:600;word-break:break-all}
.lmtc-ov .quote{font-size:13px;color:var(--ink-2);border-left:2px solid var(--line-2);padding-left:10px;white-space:pre-line;font-style:italic}
/* Boutons de canal : ceux de la fiche client */
.lmtc-ov .canaux{display:flex;flex-wrap:wrap;gap:8px}
.lmtc-ov .fs-btn{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #e8eef7;background:#fff;border-radius:10px;padding:8px 14px;font-size:13.5px;font-weight:700;cursor:pointer;transition:background .15s;color:var(--bleu-dk)}
.lmtc-ov .fs-btn svg{width:17px;height:17px}
.lmtc-ov .fs-btn[disabled]{opacity:.45;cursor:not-allowed}
.lmtc-ov .fs-btn.passer{color:var(--ardoise,#5A72A0);border-color:#DCE4F0;border-style:dashed}.lmtc-ov .fs-btn.passer:hover{background:#F5F8FC}
.lmtc-ov .fs-btn.call{color:var(--bleu);border-color:#c9d9ee}.lmtc-ov .fs-btn.call:hover{background:var(--sel)}
.lmtc-ov .fs-btn.wa{color:#1f9d63;border-color:#bfe6cf}.lmtc-ov .fs-btn.wa:hover{background:#eafaf1}
.lmtc-ov .fs-btn.mail{color:var(--bleu-dk);border-color:#d7dfe9}.lmtc-ov .fs-btn.mail:hover{background:#f2f5f9}
.lmtc-ov .fs-btn.sms{color:#e6a817;border-color:#f0dca6}.lmtc-ov .fs-btn.sms:hover{background:#fdf7e8}
.lmtc-ov .delais{display:flex;flex-wrap:wrap;gap:14px 24px}
.lmtc-ov .delais > div{display:grid;gap:4px}
.lmtc-ov .delais > div > span:first-child{font-size:11.5px;color:var(--ink-3);font-weight:700}
.lmtc-ov .tl{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.lmtc-ov .tl li{display:grid;grid-template-columns:86px minmax(0,1fr);gap:10px;font-size:12.5px;color:var(--ink-2)}
.lmtc-ov .tl li b{font-weight:600;color:var(--ink-3);font-size:11.5px;font-variant-numeric:tabular-nums}
.lmtc-ov .tl li.v span{color:var(--bleu);font-weight:700}
.lmtc-ov .env{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.lmtc-ov .env li{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;background:#f7f9fc;border:1.5px solid var(--line-in);border-radius:10px;padding:9px 11px}
.lmtc-ov .env b{display:block;font-size:13px;font-weight:700;color:var(--bleu-dk)}
.lmtc-ov .env small{display:block;font-size:11.5px;color:var(--mut);font-weight:600;margin-top:2px}
.lmtc-ov .env small.err{color:#a32d2d}
.lmtc-ov .dr-f{border-top:1.5px solid #eef2f8;padding:14px 18px;display:grid;gap:10px;background:#fff;border-radius:0 0 0 16px}
.lmtc-ov .dr-f .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lmtc-ov .drawer.pick{width:min(1080px,100%)}
.lmtc-ov .drawer .lm-pick{min-height:320px}
.lmtc-ov .dr-f .row.pied{justify-content:space-between;flex-wrap:nowrap}
.lmtc-ov .dr-f .cd-pied-btns{display:flex;gap:8px;flex:none;align-items:center}
@media (max-width:560px){.lmtc-ov .dr-f .row.pied{flex-wrap:wrap}.lmtc-ov .dr-f .cd-pied-btns{width:100%}.lmtc-ov .dr-f .cd-pied-btns>*{flex:1;justify-content:center}}
.lmtc-ov .dr-f .row.inj-msg{gap:16px;margin-top:6px}
.lmtc-ov .dr-f .row.inj-msg label{display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:var(--ink,#1F4A85)}
.lmtc-ov .dr-f .row.pied .hint{flex:1}
.lmtc-ov .hint{font-size:11.5px;color:var(--mut);font-weight:600;line-height:1.5}
.lmtc-ov .ratt{display:grid;gap:8px;padding:12px;border:1.5px solid #c9dcf3;border-radius:12px;background:#f5f9fe}
.lmtc-ov .ratt-t{margin:0;font-size:13px;font-weight:800;color:#1F4A85}
.lmtc-ov .ratt .hint.err{color:#c0392b}
.lmtc-ov .ratt-l{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.lmtc-ov .ratt-l li{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;background:#fff;border:1px solid #e2eaf5;border-radius:10px}
.lmtc-ov .ratt-l li div{display:grid;gap:2px;min-width:0}
.lmtc-ov .ratt-l b{font-size:12.5px;color:#1F4A85}
.lmtc-ov .ratt-l small{font-size:11px;color:#5a7196;overflow:hidden;text-overflow:ellipsis}
.lmtc-ov .ratt-l small.ind{color:#2f8a76;font-weight:700}
.lmtc-ov .issues{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1.5px solid var(--line-in);border-radius:10px;overflow:hidden}
.lmtc-ov .issues button{border:0;background:#fff;padding:9px 6px;font-size:12px;font-weight:700;color:var(--mut);cursor:pointer;transition:all .12s}
.lmtc-ov .issues button:not(:last-child){border-right:1.5px solid var(--line-in)}
.lmtc-ov .issues button.on{background:var(--bleu);color:#fff}
@media (max-width:420px){.lmtc-ov .issues{grid-template-columns:repeat(2,minmax(0,1fr))}}
.lmtc-ov .qf{display:grid;gap:11px}
.lmtc-ov .q2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media (max-width:480px){.lmtc-ov .q2{grid-template-columns:minmax(0,1fr)}}
.lmtc-ov .q input,.lmtc-ov .q select,.lmtc-ov .q textarea{width:100%;box-sizing:border-box}
.lmtc-ov .dbl{background:#fff6e0;border:1.5px solid #fac055;border-radius:12px;padding:12px}
.lmtc-ov .q{display:grid;gap:6px}
.lmtc-ov .q > span{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--lbl)}
.lmtc-ov .vend{margin-top:6px}
.lmtc-ov .chips{display:flex;flex-wrap:wrap;gap:6px}
.lmtc-ov .chip{position:relative}
.lmtc-ov .chip input{position:absolute;opacity:0;width:1px;height:1px}
.lmtc-ov .chip span{display:inline-block;border:1.5px solid var(--line-in);background:#fff;color:var(--bleu);border-radius:8px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer}
.lmtc-ov .chip input:checked + span{background:var(--bleu);border-color:var(--bleu);color:#fff}
.lmtc-ov .chip input:focus-visible + span{outline:2px solid var(--bleu);outline-offset:2px}
.lmtc-ov .sites{display:grid;gap:6px}
.lmtc-ov .site-o{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;border:1.5px solid var(--line-in);border-radius:10px;padding:10px 12px;cursor:pointer;background:#fff;transition:border-color .12s}
.lmtc-ov .site-o:hover{border-color:var(--bleu-clair)}
.lmtc-ov .site-o:has(input:checked){border-color:var(--bleu);background:var(--sel);box-shadow:inset 0 0 0 1px var(--bleu)}
.lmtc-ov .site-o b{font-weight:800;color:var(--bleu-dk)}
.lmtc-ov .site-o small{display:block;color:var(--mut);font-size:11.5px;font-weight:600}
.lmtc-ov .site-o input{accent-color:var(--bleu)}
.lmtc-ov .site-o em{font-style:normal;font-size:12px;font-weight:700;color:var(--ink-3);font-variant-numeric:tabular-nums}
.lmtc-ov .toast{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translate(-50%,20px);background:var(--bleu-dk);color:#fff;padding:11px 18px;border-radius:10px;font-weight:700;font-size:13px;box-shadow:0 10px 30px rgba(42,94,169,.28);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:9999;max-width:calc(100% - 32px)}
.lmtc-ov .toast.err{background:var(--m-rouge)}
.lmtc-ov .toast.on{opacity:1;transform:translate(-50%,0)}
/* ── Poste des sites : vendeur, chef des ventes, direction ── */
.lmtc .site-chips{display:inline-flex;flex-wrap:wrap;gap:6px;margin-left:10px;vertical-align:middle;text-transform:none;letter-spacing:0}
.lmtc .site-chips .fchip{padding:4px 10px;font-size:12px}
.lmtc .k b .mes{display:block;font-size:10.5px;font-weight:700;color:var(--ink-3)}
.lmtc .lbl-s{font-size:12px;color:var(--mut);font-weight:700}
.lmtc .todo{display:grid;grid-template-columns:96px minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 8px;border-top:1px solid var(--line);cursor:pointer;border-radius:10px}
.lmtc .todo:hover{background:var(--hov)}
.lmtc .todo-v{font-weight:800;color:var(--bleu-dk);font-size:14px;display:grid;gap:1px}
.lmtc .todo-v small{font-size:11px;font-weight:600;color:var(--ink-3)}
.lmtc .why{font-size:12.5px;color:var(--ink-2);margin-top:2px}
@media (max-width:600px){.lmtc .todo{grid-template-columns:minmax(0,1fr)}}
.lmtc .sub{margin-top:16px;display:grid;gap:4px}
.lmtc .sub h3{font-size:14px;font-weight:800;color:var(--bleu-dk)}
.lmtc .camp-st{font-size:12px;font-weight:700;color:var(--bleu-dk);margin:14px 0 6px;letter-spacing:.02em}
.lmtc .cp-l{align-items:start}
.lmtc .cp-prio{display:flex;flex-direction:column;align-items:center;justify-content:center;width:56px;height:56px;border-radius:14px;background:var(--bleu);color:#fff;font-weight:800;font-size:20px;line-height:1;margin:2px auto 0}
.lmtc .cp-prio small{font-size:9px;font-weight:700;letter-spacing:.06em;margin-top:3px;opacity:.9}
.lmtc .cp-prio.moy{background:var(--mut)}
.lmtc .cp-prio.bas{background:var(--bleu-clair);color:var(--bleu-dk)}
.lmtc .cp-veh{margin-top:6px;background:var(--calme-bg);border-radius:8px;padding:6px 10px;font-size:12.5px;color:var(--ink-2);line-height:1.4}
.lmtc .cp-veh b{color:var(--bleu-dk)}
.lmtc .cp-rs{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
.lmtc .cp-r{font-size:11.5px;border:1px solid var(--line-2);border-radius:999px;padding:2px 9px;color:var(--ink-2);background:var(--card)}
.lmtc .cp-r.fort{border-color:var(--bleu);color:var(--bleu-dk);font-weight:700}
.lmtc .cp-r.vigil{border-color:var(--rouge);color:var(--m-rouge);font-weight:700}
.lmtc .cp-f{margin-top:6px;font-size:12px;color:var(--ink-3)}
.lmtc .cp-pr{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:800;background:#fff;color:var(--bleu-dk);border:1.5px solid var(--vert);padding:1px 8px 1px 5px;border-radius:20px;margin-left:6px;vertical-align:2px;white-space:nowrap}
.lmtc h2 .cp-pr{font-size:11px}
.lmtc .cp-prl{margin-top:7px;display:flex;gap:8px;align-items:flex-start;font-size:12.5px;line-height:1.45;color:var(--bleu-dk);background:#eaf6f3;border-radius:8px;padding:6px 10px}
.lmtc .cp-prl b{font-weight:800}
.lmtc .cp-tabs{display:flex;gap:8px;overflow-x:auto;padding:2px 0 10px;margin:2px 0 6px;scrollbar-width:thin}
.lmtc .cp-tab{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;font:inherit;cursor:pointer;background:var(--card);border:1.5px solid var(--line-2);border-radius:12px;padding:9px 14px;min-width:170px;max-width:280px;color:var(--ink-2)}
.lmtc .cp-ech{display:inline-block;font-size:11.5px;font-weight:700;color:var(--bleu-dk);background:var(--calme-bg);border-radius:8px;padding:3px 8px;margin:0 8px 6px 0;white-space:nowrap}
.lmtc .cp-ech.urg{background:var(--alerte-bg);color:var(--m-rouge)}
.lmtc .dr-h .cp-ech{margin:4px 0 2px}
.lmtc .cp-tt{display:flex;align-items:center;gap:8px;max-width:100%}
.lmtc .cp-tab b{font-size:13.5px;font-weight:800;color:var(--bleu-dk);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.lmtc .cp-pa{flex:none;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#00997f;color:#fff;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1}
.lmtc .cp-tab.on .cp-pa{box-shadow:0 0 0 2px #fff}
.lmtc .cp-tab small{font-size:11.5px;color:var(--ink-3)}
.lmtc .cp-tab:hover{border-color:var(--bleu-clair)}
.lmtc .cp-tab.on{background:var(--bleu);border-color:var(--bleu)}
.lmtc .cp-tab.on b,.lmtc .cp-tab.on small{color:#fff}
.lmtc .cp-tab:focus-visible{outline:2px solid var(--vert);outline-offset:2px}
.lmtc-ov .cd-hd{display:flex;gap:12px;align-items:center}
.lmtc-ov .cd-hd .cp-prio{margin:0;width:48px;height:48px;font-size:18px}
.lmtc-ov .cd-sous{font-size:12.5px;color:var(--ink-2);margin-top:2px}
.lmtc-ov .cd-mut{font-size:12.5px;color:var(--ink-3)}
.lmtc-ov .cd-btns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lmtc-ov .cd-res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.lmtc-ov .cd-r{font:inherit;font-size:13px;font-weight:700;border:1.5px solid var(--line-2);background:var(--card);color:var(--bleu-dk);border-radius:10px;padding:10px 8px;cursor:pointer}
.lmtc-ov .cd-r.ok{border-color:var(--vert);color:var(--m-vert)}
.lmtc-ov .cd-r.neg{color:var(--m-rouge)}
.lmtc-ov .cd-r.on{background:var(--bleu);border-color:var(--bleu);color:#fff}
.lmtc-ov .cd-r.ok.on{background:var(--m-vert);border-color:var(--m-vert)}
.lmtc-ov .cd-r.neg.on{background:var(--m-rouge);border-color:var(--m-rouge)}
.lmtc-ov .cd-form{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
.lmtc-ov .cd-form label,.lmtc-ov .cd-lab{display:grid;gap:4px;font-size:12px;font-weight:700;color:var(--ink-2)}
.lmtc-ov .cd-form input,.lmtc-ov .cd-lab textarea{font:inherit;font-size:13.5px;color:var(--ink);border:1px solid var(--line-2);border-radius:9px;padding:8px 10px;background:var(--card)}
.lmtc-ov .cd-lab textarea{resize:vertical;min-height:56px}
.lmtc-ov .cp-veh{margin-top:2px;background:var(--calme-bg);border-radius:8px;padding:6px 10px;font-size:12.5px;color:var(--ink-2)}
.lmtc-ov .cp-veh b{color:var(--bleu-dk)}
.lmtc-ov .cp-rs{display:flex;flex-wrap:wrap;gap:5px}
.lmtc-ov .cp-r{font-size:11.5px;border:1px solid var(--line-2);border-radius:999px;padding:2px 9px;color:var(--ink-2);background:var(--card)}
.lmtc-ov .cp-r.fort{border-color:var(--bleu);color:var(--bleu-dk);font-weight:700}
.lmtc-ov .cp-r.vigil{border-color:var(--rouge);color:var(--m-rouge);font-weight:700}
.lmtc-ov .cp-prio{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:12px;background:var(--bleu);color:#fff;font-weight:800;line-height:1}
.lmtc-ov .cp-prio small{font-size:8.5px;font-weight:700;letter-spacing:.06em;margin-top:3px}
.lmtc-ov .cp-prio.moy{background:var(--mut)}.lmtc-ov .cp-prio.bas{background:var(--bleu-clair);color:var(--bleu-dk)}
@media (max-width:600px){.lmtc-ov .cd-res{grid-template-columns:repeat(2,minmax(0,1fr))}}
.lmtc .cp-flt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 14px}
.lmtc .cp-flt input,.lmtc .cp-flt select{font:inherit;font-size:13px;color:var(--ink);background:var(--card);border:1px solid var(--line-2);border-radius:9px;padding:8px 11px;min-height:38px}
.lmtc .cp-flt input{flex:1 1 240px;min-width:0}
.lmtc .cp-flt select{flex:0 1 auto;max-width:100%}
.lmtc .cp-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin:10px 0 8px}
.lmtc .cp-k{background:var(--calme-bg);border-radius:10px;padding:9px 12px;display:flex;flex-direction:column}
.lmtc .cp-k b{font-size:20px;font-weight:800;color:var(--bleu-dk);line-height:1.1}
.lmtc .cp-k small{font-size:11.5px;color:var(--ink-2);margin-top:2px}
.lmtc .cp-k .cp-kp{font-size:12px;font-weight:700;color:var(--ink-3)}
.lmtc .cp-k.alerte{background:var(--alerte-bg)}
.lmtc .cp-k.ok{background:var(--ok-bg)}.lmtc .cp-k.ok b{color:var(--m-vert)}
.lmtc .cp-av{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--ink-2);margin-bottom:6px}
.lmtc .cp-av .bar{flex:0 0 180px;height:8px;border-radius:99px;background:var(--line);overflow:hidden;display:block}
.lmtc .cp-av .bar i{display:block;height:100%;background:var(--vert)}
.lmtc .cp-av .bar.low i{background:var(--orange)}
@media (max-width:600px){.lmtc .cp-av{flex-direction:column;align-items:flex-start}.lmtc .cp-av .bar{flex-basis:auto;width:100%}}
@media (max-width:600px){.lmtc .cp-prio{margin:0}}
.lmtc .sub > p{font-size:12.5px;color:var(--mut);font-weight:600}
/* Le mur */
.lmtc table.mur{min-width:640px}
.lmtc table.mur.sites{min-width:900px}
.lmtc table.mur th{white-space:normal;line-height:1.25;vertical-align:bottom}
.lmtc td.who{min-width:170px}
.lmtc td.who b{display:block;font-weight:800;color:var(--ink)}
.lmtc td.who small{display:block;font-size:11.5px;color:var(--mut);font-weight:600}
.lmtc tr.pisc td{background:var(--calme-bg)}
.lmtc tr.pisc td:first-child{border-radius:9px 0 0 9px} .lmtc tr.pisc td:last-child{border-radius:0 9px 9px 0}
.lmtc tr.vroom td{background:var(--sel)}
.lmtc .cell{display:inline-grid;place-items:center;min-width:40px;height:32px;padding:0 10px;border-radius:9px;border:0;font:inherit;font-weight:800;font-size:14px;cursor:pointer;font-variant-numeric:tabular-nums;background:var(--ok-bg);color:var(--m-vert)}
.lmtc .cell.warn{background:var(--alerte-bg);color:var(--m-orange)}
.lmtc .cell.crit{background:var(--chaud-bg);color:var(--m-rouge)}
.lmtc .cell.stock{background:#fff;color:var(--m-rouge);box-shadow:inset 0 0 0 1.5px #f2c4c4}
.lmtc .cell.vr{background:var(--bleu);color:#fff}
.lmtc .cell.zero{background:none;color:var(--ink-3);cursor:default}
.lmtc .cell.fixe{cursor:default}
.lmtc .cell.sel{box-shadow:0 0 0 2px var(--bleu)}
.lmtc button.cell:hover{filter:brightness(.96)}
.lmtc td.plus{text-align:left}
.lmtc small.arch{display:block;font-size:10.5px;color:var(--ink-3);font-weight:700;margin-top:2px}
.lmtc .ctc{font-weight:800}
/* À relayer */
.lmtc .grp{margin-top:6px}
.lmtc .grp + .grp{margin-top:14px;border-top:1.5px solid var(--line)}
.lmtc .grp-h{padding:12px 0 6px;display:grid;gap:2px}
.lmtc .grp-h h3{font-size:14px;font-weight:800;color:var(--bleu-dk);display:flex;gap:8px;align-items:center}
.lmtc .grp-h p{font-size:12.5px;color:var(--mut);font-weight:600}
.lmtc .grp .cnt.c{background:var(--m-rouge);color:#fff}
.lmtc .grp .cnt.z{color:var(--ink-3)}
.lmtc .rel{display:grid;grid-template-columns:112px minmax(0,1fr) auto;gap:14px;align-items:center;padding:10px 8px;border-top:1px solid var(--line)}
.lmtc .rel-a{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;align-items:center}
.lmtc .rel-a select{max-width:240px}
.lmtc .lien-n{cursor:pointer} .lmtc .lien-n:hover{color:var(--bleu);text-decoration:underline}
@media (max-width:760px){.lmtc .rel{grid-template-columns:minmax(0,1fr)}.lmtc .rel-a{justify-content:flex-start}}
/* Le relais */
.lmtc .lg{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:12px;color:var(--ink-2);font-weight:600;margin-bottom:14px}
.lmtc .lg i{display:inline-block;width:16px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.lmtc .lg i.u,.lmtc .rb i.u{background:repeating-linear-gradient(135deg,var(--line-2) 0 4px,var(--calme-bg) 4px 8px)}
.lmtc .lg i.v,.lmtc .rb i.v{background:var(--bleu)}
.lmtc .lg i.s,.lmtc .rb i.s{background:var(--vert)}
.lmtc .rl{display:grid;gap:18px}
.lmtc .rl-h{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;font-size:13px;margin-bottom:6px}
.lmtc .rl-h b{font-weight:800;color:var(--ink)} .lmtc .rl-h span{color:var(--mut);font-weight:600;font-size:12px}
.lmtc .rb{display:flex;height:14px;border-radius:7px;overflow:hidden;background:var(--line)}
.lmtc .rb i{display:block;height:100%}
.lmtc .rb i + i{border-left:2px solid #fff}
.lmtc .rl-d{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:6px;font-size:11.5px;color:var(--ink-3);font-weight:600}
.lmtc .rl-d b{color:var(--ink-2);font-weight:800}
/* Campagnes internes */
.lmtc .camp-t tr.clic{cursor:pointer}
.lmtc .camp-t tr.clic:hover td{background:var(--hov)}
.lmtc .camp-t tr.vdet td{background:#f9fbfe;font-size:12.5px}
.lmtc .camp-t tr.vdet td.l{padding-left:18px}
/* Panneau : compléments */
.lmtc-ov .qualif{font-size:13px;font-weight:700;color:var(--bleu-dk)}
.lmtc-ov .fs-btn.fiche{color:var(--ink-2);border-color:var(--line-2)} .lmtc-ov .fs-btn.fiche:hover{background:var(--hov)}
.lmtc-ov .dr-f input[type=text]{flex:1;min-width:140px}
.lmtc-ov .issues button.on.clore{background:var(--m-rouge)}
.lmtc-ov .issues button.on.rdv{background:var(--vert)}
/* Fenêtres */
.lmtc-ov .modal{position:fixed;inset:0;z-index:9982;display:grid;place-items:center;padding:16px;pointer-events:none}
.lmtc-ov .modal[hidden]{display:none}
.lmtc-ov .mb{pointer-events:auto;background:#fff;border-radius:16px;box-shadow:0 16px 50px rgba(42,94,169,.22);width:min(660px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column}
.lmtc-ov .mb-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:16px 18px 12px;border-bottom:1.5px solid #eef2f8}
.lmtc-ov .mb-h h2{font-size:18px;font-weight:800;color:var(--bleu-dk)}
.lmtc-ov .mb-h p{font-size:12.5px;color:var(--mut);font-weight:600;margin-top:3px}
.lmtc-ov .mb-b{padding:14px 18px;overflow:auto;display:grid;gap:10px}
.lmtc-ov .mb-f{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;padding:12px 18px;border-top:1.5px solid #eef2f8}
.lmtc-ov .opt{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;border:1.5px solid var(--line-in);border-radius:10px;padding:11px 12px;cursor:pointer}
.lmtc-ov .opt:has(input:checked){border-color:var(--bleu);background:var(--sel)}
.lmtc-ov .opt:has(input:disabled){opacity:.5;cursor:not-allowed}
.lmtc-ov .opt input{accent-color:var(--bleu);margin-top:3px}
.lmtc-ov .opt b{font-weight:800;color:var(--bleu-dk);display:block}
.lmtc-ov .opt small{display:block;font-size:12px;color:var(--mut);font-weight:600;margin-top:2px}
.lmtc-ov .fg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px}
.lmtc-ov .fg label{display:grid;gap:5px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--lbl)}
.lmtc-ov .fg .full{grid-column:1/-1}
.lmtc-ov .fg label.chk{display:flex;align-items:center;gap:8px;text-transform:none;letter-spacing:0;font-size:13px;color:var(--ink-2);font-weight:600}
.lmtc-ov .fg label.chk input{accent-color:var(--bleu)}
@media (max-width:560px){.lmtc-ov .fg{grid-template-columns:minmax(0,1fr)}}
.lmtc-ov .est{background:var(--calme-bg);border-radius:10px;padding:10px 12px;font-size:13px;color:var(--ink-2);font-weight:600}
.lmtc-ov .est b{color:var(--bleu-dk);font-weight:800}
.lmtc-ov .est-v{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font-size:12px}
.lmtc-ov .retour{display:inline-flex;align-items:center;gap:4px;margin:0 0 10px;padding:4px 12px 4px 6px;border:1.5px solid var(--line-2);border-radius:999px;background:#fff;color:var(--bleu);font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}
.lmtc-ov .retour svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lmtc-ov .retour:hover{background:var(--hov)}
.lmtc-ov .dr-b.vol{padding:4px 10px 18px}
.lmtc-ov .dr-b.vol .lr{grid-template-columns:112px minmax(0,1fr) auto;gap:10px;padding:10px 8px}
.lmtc-ov .dr-b.vol .lr:first-child{border-top:0}
.lmtc-ov .demo{margin:0;padding:8px 18px;background:#eaf1fb;color:var(--bleu-dk);font-size:12.5px;font-weight:800;border-bottom:1.5px solid #eef2f8}
/* ══ v62 : lead management allégé ══════════════════════════════════════ */
.lmtc .hello{display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;margin:4px 0 18px}
.lmtc .hello-t{flex:1 1 420px;min-width:0;display:grid;gap:4px}
.lmtc .hello-l{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.lmtc .hello-l .lien{font-size:11px}
.lmtc .hello h1{margin:0;font-size:clamp(20px,2.4vw,25px);font-weight:800;color:var(--bleu-dk);letter-spacing:-.01em}
.lmtc .hello-p{font-size:15px;color:var(--ink-2);line-height:1.5;max-width:90ch}
.lmtc .hello-p b{color:var(--ink);font-weight:800}
.lmtc .hello-p b.t-crit{color:var(--m-rouge)} .lmtc .hello-p b.t-warn{color:var(--m-orange)}
.lmtc .cta{border:0;background:var(--vert);color:#fff;font:inherit;font-weight:800;font-size:15.5px;padding:13px 22px;border-radius:12px;cursor:pointer;box-shadow:0 4px 14px rgba(83,189,167,.35);text-align:center;line-height:1.25;transition:background .15s}
.lmtc .cta:hover{background:var(--vert-dk)}
.lmtc .cta small{display:block;font-weight:600;font-size:11.5px;opacity:.92;margin-top:2px}
.lmtc .cta[disabled]{opacity:.55;cursor:not-allowed}
@media (max-width:640px){.lmtc .cta{width:100%}}
.lmtc .voyant{display:inline-flex;align-items:center;gap:6px;margin-left:10px;text-transform:none;letter-spacing:0;font-size:12px;font-weight:700;color:var(--ink-2)}
.lmtc .voyant::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--vert)}
.lmtc .voyant.warn::before{background:var(--m-orange)} .lmtc .voyant.crit::before{background:var(--m-rouge)} .lmtc .voyant.crit{color:var(--m-rouge)}
/* Filtres-pastilles (remplacent les onglets) */
.lmtc .tabs{background:none;padding:0;margin:0 0 12px;gap:8px}
.lmtc .tabs button{border:1.5px solid var(--line);background:var(--card);border-radius:999px;padding:7px 14px;color:var(--ink-2)}
.lmtc .tabs button:hover{border-color:var(--bleu-clair);color:var(--bleu)}
.lmtc .tabs button.on{border-color:var(--bleu);background:var(--sel);color:var(--bleu);box-shadow:none}
.lmtc .tabs .cnt{background:var(--calme-bg)}
.lmtc .act{background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--ombre);min-width:0}
.lmtc .act .panel{padding:6px 14px 16px}
/* Lignes v62 */
.lmtc .lr.v2{grid-template-columns:118px minmax(0,1fr) minmax(0,150px) auto;padding:13px 8px}
.lmtc .list > .lr.v2:first-child,.lmtc .list > .empty:first-child{border-top:0}
.lmtc .lr.v2 .who .lr-d{margin-top:2px}
.lmtc .lr.v2 .src{min-width:0}
.lmtc .lr.v2 .src .tag{max-width:150px}
.lmtc .lr.v2 .why{font-size:12px;color:var(--ink-3);font-weight:600;margin-top:3px}
.lmtc .lr.attr .lr-a select{max-width:250px}
.lmtc .lr.v2.souf{grid-template-columns:118px minmax(0,1fr) minmax(0,250px) auto}
.lmtc .chez{display:flex;align-items:center;gap:10px;background:var(--chaud-bg);border:1.5px solid #f2c4c4;border-radius:12px;padding:8px 12px;min-width:0}
.lmtc .chez .av{flex:none;width:34px;height:34px;border-radius:50%;background:var(--m-rouge);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px}
.lmtc .chez-t{display:grid;min-width:0;line-height:1.25}
.lmtc .chez-t small{font-size:10px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--m-rouge)}
.lmtc .chez-t b{font-size:15px;font-weight:800;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lmtc .chez-t em{font-style:normal;font-size:11.5px;font-weight:700;color:var(--m-rouge)}
@media (max-width:760px){.lmtc .lr.v2.souf{grid-template-columns:100px minmax(0,1fr)}.lmtc .lr.v2.souf .chez{grid-column:1/-1}}
.lmtc .lr.v2 .btn{padding:9px 15px;font-size:13px}
@media (max-width:760px){.lmtc .lr.v2{grid-template-columns:100px minmax(0,1fr)}.lmtc .lr.v2 .src{display:none}.lmtc .lr.v2 .lr-a{grid-column:1/-1;justify-content:flex-start}}
/* Règle d'attribution */
.lmtc .regle{display:flex;gap:10px;align-items:flex-start;background:var(--sel);border:1px solid var(--bleu-clair);border-radius:12px;padding:11px 14px;margin:10px 0 6px;font-size:13px;color:var(--ink-2);line-height:1.5}
.lmtc .regle b{color:var(--bleu-dk);font-weight:800}
.lmtc .regle .i{flex:none;width:21px;height:21px;border-radius:50%;background:var(--card);color:var(--bleu);display:grid;place-items:center;font-weight:800;font-size:12px;margin-top:1px}
.lmtc .regle .lien{font-size:13px}
.lmtc .stock-l{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--alerte-bg);font-size:12.5px;font-weight:700;color:#8a6d1f}
/* L'équipe, les sites */
.lmtc .sec-t{margin:22px 0 10px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.lmtc .team{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;align-items:stretch}
.lmtc .mate{display:grid;gap:8px;text-align:left;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:14px;font:inherit;color:var(--ink);cursor:pointer;transition:border-color .15s}
.lmtc .mate:hover{border-color:var(--bleu-clair)}
.lmtc .mate .nm{display:flex;flex-direction:column;align-items:flex-start;gap:6px;font-weight:800;min-width:0;line-height:1.25}
.lmtc .mate .nm > .pill{flex-shrink:0}
.lmtc .mate{min-width:0;overflow:hidden;align-content:start}
.lmtc .mate .st{display:flex;gap:18px}
.lmtc .mate .st span{display:grid;font-size:11.5px;color:var(--ink-3);font-weight:600}
.lmtc .mate .st b{font-size:19px;font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums}
.lmtc .mate .st b.t-crit{color:var(--m-rouge)}
.lmtc .mate-lg{font-size:11.5px;color:var(--ink-2);font-weight:600}
.lmtc .pill{font-size:11px;font-weight:800;border-radius:999px;padding:2px 9px;white-space:nowrap}
.lmtc .pill.crit{background:var(--chaud-bg);color:var(--m-rouge)} .lmtc .pill.ok{background:var(--ok-bg);color:var(--m-vert)}
/* Périmètre (direction, chef de plusieurs sites) */
.lmtc .perim{position:relative;margin-bottom:6px}
.lmtc .perim-btn{border:1.5px solid var(--bleu);background:var(--card);color:var(--bleu);border-radius:10px;padding:7px 13px;font:inherit;font-weight:800;font-size:13px;cursor:pointer}
.lmtc .perim-pop{position:absolute;top:42px;left:0;z-index:50;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 34px rgba(28,43,69,.16);padding:8px;min-width:270px;max-height:70vh;overflow:auto;display:grid;gap:1px}
.lmtc .perim-pop button{text-align:left;border:0;background:none;padding:7px 10px;border-radius:8px;font:inherit;font-size:13.5px;color:var(--ink);cursor:pointer}
.lmtc .perim-pop button:hover,.lmtc .perim-pop button.on{background:var(--sel);color:var(--bleu)}
.lmtc .perim-pop .l0{font-weight:800}
.lmtc .perim-pop .l2{padding-left:30px}
.lmtc .perim-cap{font-size:10.5px;color:var(--ink-3);font-weight:700;padding:4px 10px 6px;text-transform:uppercase;letter-spacing:.05em}
.lmtc .perim-m{font-size:12px;font-weight:800;color:var(--bleu-dk);padding:8px 10px 2px}
.lmtc .perim-a{font-size:12px;font-weight:700;color:var(--ink-2);padding:4px 10px 2px 18px}
.lmtc .seg-a{display:inline-flex;gap:4px;background:var(--calme-bg);border-radius:10px;padding:3px;margin:8px 0 12px}
.lmtc .seg-a button{border:0;background:none;padding:6px 12px;border-radius:8px;font:inherit;font-size:12.5px;font-weight:700;color:var(--ink-2);cursor:pointer}
.lmtc .seg-a button.on{background:var(--card);color:var(--ink)}
.lmtc .sub-h{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:space-between}
/* Fiche du lead */
.lmtc-ov .dr-ht{display:grid;gap:6px;min-width:0;flex:1}
.lmtc-ov .dr-tel{font-size:13px;color:var(--ink-2);font-weight:600;word-break:break-word}
.lmtc-ov .dr-tel b{font-size:16px;color:var(--bleu-dk);font-weight:800;font-variant-numeric:tabular-nums;user-select:all}
.lmtc-ov .dr-h .canaux{margin-top:4px}
.lmtc-ov .dr-h .canaux{flex-wrap:nowrap}
.lmtc-ov .dr-h .fs-btn{flex:1 1 0;min-width:0;justify-content:center;padding:9px 6px;font-size:13px;gap:6px;white-space:nowrap}
@media (max-width:420px){.lmtc-ov .dr-h .fs-btn svg{display:none}}
.lmtc-ov .fs-btn.on{box-shadow:inset 0 0 0 1.5px currentColor}
.lmtc-ov .fs-btn.call.on{background:var(--sel)} .lmtc-ov .fs-btn.wa.on{background:#eafaf1} .lmtc-ov .fs-btn.mail.on{background:#f2f5f9} .lmtc-ov .fs-btn.sms.on{background:#fdf7e8}
.lmtc-ov .lien{border:0;background:none;padding:0;color:var(--bleu);font:inherit;font-weight:800;font-size:12.5px;cursor:pointer;text-decoration:underline;justify-self:start}
.lmtc-ov .compose{margin-top:12px;padding:12px!important;border:1.5px solid var(--line-in)!important;border-radius:12px;background:#fbfcfe}
.lmtc-ov .compose.sms{border-color:#f0dca6!important} .lmtc-ov .compose.wa{border-color:#bfe6cf!important} .lmtc-ov .compose.mail{border-color:#d7dfe9!important}
.lmtc-ov .tpls{display:grid;gap:6px}
.lmtc-ov .tpl{display:flex;justify-content:space-between;align-items:center;gap:8px;text-align:left;border:1.5px solid var(--line-in);background:#fff;border-radius:9px;padding:8px 10px;font:inherit;font-size:13px;font-weight:700;color:var(--ink);cursor:pointer}
.lmtc-ov .tpl.on{border-color:var(--bleu);background:var(--sel);color:var(--bleu-dk)}
.lmtc-ov .reco{font-size:10.5px;font-weight:800;color:var(--m-vert);background:var(--ok-bg);border-radius:999px;padding:1px 8px;white-space:nowrap}
.lmtc-ov .compose textarea,.lmtc-ov .compose input[type=text]{width:100%}
.lmtc-ov .compose .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lmtc-ov .compose .row .hint{flex:1 1 200px}
.lmtc-ov .compose .hint.err{color:#c4554a;font-weight:600}
.lmtc-ov .dr-f{max-height:62vh;overflow:auto;grid-auto-rows:max-content;align-content:start}
.lmtc-ov .drawer.composing .dr-f{max-height:30vh}
/* v70 : UN SEUL défilement, celui du volet entier (plus de petites zones
   qui défilent chacune avec du contenu caché). */
.lmtc-ov .drawer{overflow-y:auto;overscroll-behavior:contain}
.lmtc-ov .drawer .dr-b{flex:none;overflow:visible}
.lmtc-ov .drawer .dr-f,.lmtc-ov .drawer.composing .dr-f{max-height:none;overflow:visible;flex:none}
.lmtc-ov .drawer .dr-h{flex:none}
.lmtc-ov .rdvf{display:grid;gap:12px;margin-top:4px}
.lmtc-ov .rdvf .q{display:grid;gap:6px}
.lmtc-ov .rdvf .q > span{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--lbl)}
.lmtc-ov .rdvf .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.lmtc-ov .qk{border:1.5px solid var(--line-in);background:#fff;color:var(--ink-2);border-radius:999px;padding:6px 12px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}
.lmtc-ov .qk.on{border-color:var(--vert);background:var(--ok-bg);color:var(--m-vert)}
.lmtc-ov .rap-f{margin:8px 0}
.lmtc-ov .bacs-tag{font-style:normal;text-transform:none;letter-spacing:0;font-size:10.5px;font-weight:800;color:var(--bleu);background:var(--sel);border-radius:999px;padding:1px 7px;margin-left:6px}
.lmtc-ov .rdvf textarea{min-height:52px}
.lmtc-ov label.chk{display:inline-flex;align-items:center;gap:8px;cursor:pointer;color:var(--ink-2);font-size:12.5px}
.lmtc-ov label.chk input{accent-color:var(--vert)}
.lmtc-ov .btn.big{width:100%;padding:12px;font-size:14px}
.lmtc-ov .rg-t{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--lbl);margin-top:6px}
.lmtc-ov .opt.chk{display:grid;grid-template-columns:auto minmax(0,1fr)}
.lmtc-ov .opt select{padding:2px 6px;font-size:12px}
/* ══ v65 : dessin aéré ══════════════════════════════════════════════════ */
.lmtc .tabs{gap:4px;border-bottom:1px solid var(--line);margin:0 0 18px;flex-wrap:wrap}
.lmtc .tabs button{border:0;border-bottom:3px solid transparent;border-radius:0;background:none;padding:10px 14px 12px;margin-bottom:-1px;font-size:14px;color:var(--ink-3)}
.lmtc .tabs button:hover{color:var(--bleu);border-color:transparent;background:none}
.lmtc .tabs button.on{background:none;color:var(--bleu-dk);border-bottom-color:var(--bleu);box-shadow:none}
.lmtc .tabs .cnt{background:var(--sel);color:var(--bleu)}
.lmtc .tabs .cnt.c,.lmtc .tabs button.on .cnt.c{background:var(--chaud-bg);color:var(--m-rouge)}
.lmtc .tabs button.on .cnt{background:var(--sel);color:var(--bleu)}
.lmtc .tabs .cnt.z{background:var(--calme-bg);color:var(--ink-3)}
.lmtc .tabs .cnt.g,.lmtc .tabs button.on .cnt.g{background:var(--m-vert);color:#fff}
.lmtc .act:has(.cartes,.vend,.panel > .vide){background:none;border:0;box-shadow:none}
.lmtc .act:has(.cartes,.vend,.panel > .vide) .panel{padding:0}
.lmtc .bacs-l{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;background:var(--card);border:1px solid var(--line);border-left:4px solid var(--m-rouge);border-radius:12px;padding:10px 14px;margin-bottom:18px;font-size:13px;color:var(--ink-2)}
.lmtc .demo-l{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;background:var(--sel);border:1px solid var(--bleu-clair);border-left:4px solid var(--bleu);border-radius:12px;padding:10px 14px;margin-bottom:18px;font-size:13px;color:var(--bleu-dk)}
.lmtc .demo-l b{font-weight:800}
.lmtc .demo-l .btn,.lmtc .bacs-l .btn{margin-left:auto}
.lmtc .bacs-l b{color:var(--m-rouge);font-weight:800}
.lmtc .bacs-alerte{background:#FDECEA;border:2px solid #B42318;border-radius:14px;padding:16px 18px;margin:0 0 18px;color:#7A1F14}
.lmtc .bacs-alerte .ba-t{display:flex;gap:12px;align-items:flex-start}
.lmtc .bacs-alerte .ba-i{flex:0 0 34px;height:34px;border-radius:50%;background:#B42318;color:#fff;font-weight:900;font-size:20px;display:flex;align-items:center;justify-content:center}
.lmtc .bacs-alerte .ba-t b{display:block;font-size:19px;font-weight:900;color:#B42318;margin-bottom:2px}
.lmtc .bacs-alerte .ba-t span{font-size:14px;font-weight:700}
.lmtc .bacs-alerte ul{margin:12px 0 0 46px;padding:0;list-style:disc;font-size:14px}
.lmtc .bacs-alerte li{margin:4px 0}.lmtc .bacs-alerte li small{display:block;color:#8a3a2e;font-size:12.5px}
.lmtc .bacs-alerte .ba-a{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:14px 0 0 46px;font-size:13.5px}
.lmtc .bacs-alerte .ba-b{background:#B42318;border-color:#B42318;color:#fff;font-weight:800}
.lmtc .bacs-alerte a{color:#B42318;font-weight:800}
.lmtc .regle{background:none;border:0;padding:0 2px;margin:0 0 16px}
.lmtc .regle .i{background:var(--sel)}
.lmtc .vide{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:26px;text-align:center;color:var(--mut);font-weight:700}
/* Pool : une carte par lead */
.lmtc .cartes{display:grid;gap:10px}
.lmtc .carte-l > .act-c{display:flex;flex-direction:column;gap:6px;align-items:stretch}
.lmtc .act-c .moi{align-self:flex-end}
.lmtc .carte-l{display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:18px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;cursor:pointer;transition:box-shadow .15s}
.lmtc .carte-l:hover{box-shadow:0 6px 20px rgba(28,43,69,.07)}
.lmtc .age{display:grid;place-items:center;align-content:center;height:58px;border-radius:14px;background:var(--ground);text-align:center;line-height:1.1}
.lmtc .age b{font-size:16px;font-weight:800;color:var(--ink-2)}
.lmtc .age small{font-size:10px;color:var(--ink-3);font-weight:700;margin-top:2px}
.lmtc .age.r{background:var(--chaud-bg)} .lmtc .age.r b{color:var(--m-rouge)}
.lmtc .age.o{background:var(--alerte-bg)} .lmtc .age.o b{color:var(--m-orange)}
.lmtc .age.v{background:var(--ok-bg)} .lmtc .age.v b{color:var(--m-vert)}
.lmtc .carte-l .qui,.lmtc .vend .qui{min-width:0}
.lmtc .carte-l .qui b{font-size:15.5px;font-weight:800;color:var(--ink);display:block}
.lmtc .carte-l .qui p,.lmtc .vend .qui p{margin:2px 0 0;color:var(--ink-2);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lmtc .carte-l .src{display:inline-block;margin-top:6px;font-size:11px;font-weight:700;color:var(--ink-3);background:var(--ground);border-radius:6px;padding:2px 8px}
:is(.lmtc,.lmtc-ov) .tag.u-vn,:is(.lmtc,.lmtc-ov) .tag.u-vo{display:inline-flex;align-items:center;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:800;letter-spacing:.02em;margin-right:6px}
:is(.lmtc,.lmtc-ov) .tag.u-vn{background:#e8f0fb;color:#2a5ea9}
:is(.lmtc,.lmtc-ov) .tag.u-vo{background:#fdf2e3;color:#a8660a}
.lmtc .carte-l .tag.u-vn,.lmtc .carte-l .tag.u-vo{margin-top:6px;font-size:11px;padding:2px 8px;border-radius:6px}
.lmtc .barre-o{display:flex;align-items:flex-end;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;border-bottom:1px solid var(--line);margin:0 0 18px}
.lmtc .barre-o .tabs{border-bottom:0;margin:0;flex:1 1 auto}
.lmtc .outils{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:0 0 9px}
.lmtc .fbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:-6px 0 14px}
.lmtc .fbar select,.lmtc .fbar input{font:inherit;font-size:12.5px;font-weight:700;color:#1F4A85;border:1.5px solid #d6e2f2;border-radius:9px;padding:6px 8px;background:#fff;max-width:240px}
.lmtc .fbar select.on,.lmtc .fbar input.on{border-color:#2a5ea9;background:#eef4fc}
.lmtc .fbar label{font-size:12px;font-weight:700;color:#5c7aa8;display:inline-flex;gap:6px;align-items:center}
.lmtc .fbar .fn{font-size:12px;font-weight:700;color:#5c7aa8}
.lmtc .seg-u{display:inline-flex;border:1px solid #ece9e1;border-radius:10px;overflow:hidden;background:#fff}
.lmtc .seg-u button{border:0;background:none;padding:7px 11px;font:inherit;font-size:12px;font-weight:700;color:var(--ink-2);cursor:pointer}
.lmtc .seg-u button+button{border-left:1px solid #ece9e1}
.lmtc .seg-u button.on{background:#2a5ea9;color:#fff}
:is(.lmtc,.lmtc-ov) .k-vend{display:flex;flex-direction:column;line-height:1.1}
:is(.lmtc,.lmtc-ov) .k-vend-l{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#888780}
:is(.lmtc,.lmtc-ov) .k-vend-n{font-size:15px;font-weight:800;color:#2a5ea9}
:is(.lmtc,.lmtc-ov) .k-vend-sel{position:relative}
:is(.lmtc,.lmtc-ov) .k-vend-btn{background:#fff;border:1px solid #ece9e1;border-radius:10px;padding:5px 12px;cursor:pointer;text-align:left;font-family:inherit}
:is(.lmtc,.lmtc-ov) .k-vend-btn:hover{border-color:#2a5ea9}
:is(.lmtc,.lmtc-ov) .k-vpanel{position:absolute;top:calc(100% + 6px);left:0;right:auto;z-index:30;width:300px;max-height:380px;overflow-y:auto;background:#fff;border:1px solid #ece9e1;border-radius:12px;box-shadow:0 12px 32px rgba(42,94,169,.16);padding:8px;text-align:left}
@media (max-width:760px){:is(.lmtc,.lmtc-ov) .k-vend-sel .k-vpanel{left:0;right:auto;width:min(300px,calc(100vw - 32px))}}
:is(.lmtc,.lmtc-ov) .k-vsearch{width:100%;border:1px solid #ece9e1;border-radius:8px;padding:8px 11px;font-family:inherit;font-size:13px;color:#1c2b45;box-sizing:border-box;margin-bottom:6px}
:is(.lmtc,.lmtc-ov) .k-vsearch:focus{outline:none;border-color:#2a5ea9}
:is(.lmtc,.lmtc-ov) .k-vgroup{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#888780;padding:8px 8px 4px}
:is(.lmtc,.lmtc-ov) .k-vitem{display:flex;align-items:center;gap:6px;width:100%;text-align:left;background:none;border:none;border-radius:8px;padding:8px 10px;font-family:inherit;font-size:13px;font-weight:700;color:#1c2b45;cursor:pointer}
:is(.lmtc,.lmtc-ov) .k-vitem:hover{background:rgba(172,197,228,.18)}
:is(.lmtc,.lmtc-ov) .k-vitem.on{background:#2a5ea9;color:#fff}
:is(.lmtc,.lmtc-ov) .k-vempty{font-size:12px;color:#888780;padding:10px}
.lmtc-ov .inv-l{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.lmtc-ov .inv-l .k-vpanel{left:0;right:auto;bottom:calc(100% + 6px);top:auto}
.lmtc-ov .inv-t{display:inline-flex;align-items:center;gap:6px;background:var(--sel);color:var(--bleu);border:1px solid var(--bleu-clair);border-radius:999px;padding:5px 6px 5px 12px;font-size:12.5px;font-weight:700}
.lmtc-ov .inv-t button{border:0;background:none;color:var(--bleu);font-size:15px;line-height:1;cursor:pointer;padding:0 4px;border-radius:50%}
.lmtc-ov .inv-t button:hover{background:#fff}
.lmtc-ov .dem-h{margin:10px 0 12px;background:#f5f8fc;border:1px solid #dbe6f4;border-left:4px solid #2a5ea9;border-radius:10px;padding:10px 12px}
.lmtc-ov .dem-t{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:#2a5ea9}
.lmtc-ov .dem-t em{font-style:normal;text-transform:none;letter-spacing:0;font-size:11.5px;font-weight:700;background:#fff;border:1px solid #dbe6f4;border-radius:6px;padding:1px 7px;color:var(--ink-2)}
.lmtc-ov .dem-t small{margin-left:auto;text-transform:none;letter-spacing:0;font-weight:600;color:var(--ink-3);font-size:11px}
.lmtc-ov .dem-t .tag{margin:0;font-size:10.5px;padding:1px 7px}
.lmtc-ov .dem-v{margin:6px 0 0;font-size:14px;font-weight:800;color:var(--bleu-dk)}
.lmtc-ov .dem-m{margin:6px 0 0;font-size:13.5px;line-height:1.45;color:#1c2b45;white-space:pre-line}
.lmtc-ov .dem-m.court{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.lmtc-ov .dem-h .lien{margin-top:4px;font-size:12px}
.lmtc .k-range{background:#fff;border:1px solid #ece9e1;border-radius:10px;padding:7px 12px;font-family:inherit;font-size:12px;font-weight:700;color:#2a5ea9;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.lmtc .k-range:hover{border-color:#2a5ea9}
:is(.lmtc,.lmtc-ov) .k-caret{font-size:10px;color:#888780}
.lmtc .lr.vt-vn{box-shadow:inset 3px 0 0 #53bda7}
.lmtc .lr.vt-vo{box-shadow:inset 3px 0 0 #fac055}
.lmtc .carte-l.vt-vn{border-left:3px solid #53bda7}
.lmtc .carte-l.vt-vo{border-left:3px solid #fac055}
.lmtc-ov .dem-h.vt-vn{border-left-color:#53bda7}
.lmtc-ov .dem-h.vt-vo{border-left-color:#fac055}
.lmtc-ov .dem-t em.u.vt-vn{color:#2c8a76;border-color:#bfe6dc}
.lmtc-ov .dem-t em.u.vt-vo{color:#a8660a;border-color:#f6dca8}
.lmtc .seg-u .pt{display:inline-block;width:3px;height:12px;border-radius:2px;margin-right:6px;vertical-align:-1px}
.lmtc .seg-u .pt.vt-vn{background:#53bda7}
.lmtc .seg-u .pt.vt-vo{background:#fac055}
.lmtc .tabs button.t-v .cnt{background:var(--ok-bg);color:var(--m-vert)}
.lmtc .tabs button.t-r .cnt{background:var(--chaud-bg);color:var(--m-rouge)}
.lmtc .tabs button.t-b .cnt{background:var(--sel);color:var(--bleu)}
.lmtc .tabs button.t-v .cnt.z,.lmtc .tabs button.t-r .cnt.z,.lmtc .tabs button.t-b .cnt.z{background:var(--calme-bg);color:var(--ink-3)}
.lmtc .tabs button .cnt.g,.lmtc .tabs button.t-b .cnt.g,.lmtc .tabs button.on .cnt.g,.lmtc .tabs button.t-b.on .cnt.g{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#00997f;color:#fff;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;line-height:1}
.lmtc .tabs button.t-v:hover{color:var(--m-vert)}
.lmtc .tabs button.t-r:hover{color:var(--m-rouge)}
.lmtc .tabs button.t-b:hover{color:var(--bleu)}
.lmtc .tabs button.t-v.on{color:var(--m-vert);border-bottom-color:var(--vert)}
.lmtc .tabs button.t-r.on{color:var(--m-rouge);border-bottom-color:var(--rouge)}
.lmtc .tabs button.t-b.on{color:var(--bleu-dk);border-bottom-color:var(--bleu)}
.lmtc .tabs button.t-v.on .cnt{background:var(--vert);color:#fff}
.lmtc .tabs button.t-r.on .cnt{background:var(--m-rouge);color:#fff}
.lmtc .tabs button.t-b.on .cnt{background:var(--bleu);color:#fff}
.lmtc .comme-b{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--sel);border:1.5px solid var(--bleu-clair);color:var(--bleu-dk);border-radius:12px;padding:10px 14px;margin:0 0 14px;font-size:13px;line-height:1.45}
.lmtc .go{display:flex;align-items:stretch}
.lmtc .go .main{border:0;background:var(--bleu);color:#fff;font:inherit;font-weight:800;font-size:13.5px;padding:9px 16px;border-radius:11px 0 0 11px;cursor:pointer;white-space:nowrap;text-align:left;line-height:1.25}
.lmtc .go .main small{display:block;font-size:10.5px;font-weight:600;opacity:.85}
.lmtc .go .alt{border:0;border-left:1px solid rgba(255,255,255,.28);background:var(--bleu);color:#fff;font:inherit;padding:0 12px;border-radius:0 11px 11px 0;cursor:pointer;font-size:12px}
.lmtc .go .main:hover,.lmtc .go .alt:hover{background:#24528f}
.lmtc .choix{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.lmtc .choix select{max-width:240px}
/* En souffrance : une carte par vendeur */
.lmtc .vend{background:var(--card);border:1px solid var(--line);border-radius:18px;margin-bottom:14px;overflow:hidden}
.lmtc .vend-h{display:flex;align-items:center;gap:14px;padding:16px 20px;border-bottom:1px solid var(--line)}
.lmtc .vend .av{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:15px;color:#fff;background:var(--m-rouge)}
.lmtc .vend .av.o{background:var(--m-orange)}
.lmtc .vend-h .nm{flex:1;min-width:0}
.lmtc .vend-h .nm b{display:block;font-size:17px;font-weight:800;color:var(--ink)}
.lmtc .vend-h .nm span{font-size:12.5px;color:var(--ink-2);font-weight:600}
.lmtc .vend-h .nm em{font-style:normal;color:var(--m-rouge);font-weight:800}
.lmtc .vend-h .acts{display:flex;gap:8px;flex-wrap:wrap}
.lmtc .vend .l{display:grid;grid-template-columns:70px minmax(0,1fr) auto;gap:16px;align-items:center;padding:12px 20px;border-top:1px solid var(--line);cursor:pointer}
.lmtc .vend .l:first-child{border-top:0}
.lmtc .vend .l:hover{background:var(--hov)}
.lmtc .vend .l .d{font-size:13.5px;font-weight:800;color:var(--m-rouge);text-align:center;line-height:1.15}
.lmtc .vend .l .d small{display:block;font-size:10px;color:var(--ink-3);font-weight:700}
.lmtc .vend .l .qui b{font-size:14.5px;font-weight:800;color:var(--ink)}
.lmtc .lien-r{border:0;background:none;color:var(--bleu);font:inherit;font-weight:800;font-size:12.5px;cursor:pointer;padding:6px 4px;white-space:nowrap}
@media (max-width:720px){.lmtc .carte-l{grid-template-columns:60px minmax(0,1fr)}.lmtc .carte-l > .go,.lmtc .carte-l > .choix,.lmtc .carte-l > .btn,.lmtc .carte-l > .act-c{grid-column:1/-1}.lmtc .go .main{flex:1}.lmtc .vend-h{flex-wrap:wrap}.lmtc .vend .l{grid-template-columns:56px minmax(0,1fr)}.lmtc .vend .l .lien-r{grid-column:2;justify-self:start}}
/* v77 : leads « Demande client (1h) » et « Relance concession (48h) » */
.lmtc .lr.ch1{box-shadow:inset 4px 0 0 #c0524f;background:linear-gradient(90deg,#fbeceb,#fff 40%)}
.lmtc .lr.ch1:hover{background:linear-gradient(90deg,#f8e2e1,#f2f6fc 40%)}
.lmtc .lr.ch1,.lmtc .lr.ch48{grid-template-columns:168px minmax(0,1fr) auto}
@media (max-width:600px){.lmtc .lr.ch1,.lmtc .lr.ch48{grid-template-columns:minmax(0,1fr)}}
.lmtc .lr.ch48{box-shadow:inset 4px 0 0 #fac055;background:linear-gradient(90deg,#fdf3de,#fff 40%)}
.lmtc .grp{display:flex;align-items:center;gap:10px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;margin:12px 8px 4px;color:var(--ink-3)}
.lmtc .grp::after{content:"";flex:1;height:1px;background:var(--line)}
.lmtc .grp .num{font-size:11px;background:var(--line);color:var(--ink-2);border-radius:9px;padding:1px 7px;letter-spacing:0}
.lmtc .grp.g1{color:var(--m-rouge)} .lmtc .grp.g1 .num{background:var(--m-rouge);color:#fff} .lmtc .grp.g1::after{background:#f2c4c4}
.lmtc .grp.g48{color:var(--m-orange)} .lmtc .grp.g48::after{background:#f0d9a0}
.lmtc .tm.chr b{background:var(--chaud-bg);color:var(--m-rouge)}
.lmtc .tm.chr.c48 b,.lmtc .tm.chr.urg48 b{background:var(--alerte-bg);color:var(--m-orange)}
.lmtc .tm.chr.urg b{background:#d8433f;color:#fff}
.lmtc .tm.chr.hors b{background:#fff;color:#d8433f;box-shadow:inset 0 0 0 1.5px #d8433f}
@media (prefers-reduced-motion:no-preference){.lmtc .tm.chr.urg b{animation:lmtcPouls 1.6s ease-in-out infinite}}
@keyframes lmtcPouls{50%{opacity:.6}}
.lmtc .cta.cta1{background:#c0524f;box-shadow:0 4px 14px rgba(192,82,79,.35)}
.lmtc .cta.cta1:hover{background:#a94643}
.lmtc .b1h{display:grid;gap:8px;margin:0 0 12px;padding:10px 12px;border-radius:12px;background:var(--chaud-bg);border:1px solid #f2c4c4;box-shadow:inset 4px 0 0 #c0524f}
.lmtc .b1h-t{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;font-size:13px;color:#a32d2d}
.lmtc .b1h-t span{font-size:12px;color:var(--ink-2);font-weight:600}
.lmtc .b1h-l{display:grid;gap:6px}
.lmtc .b1h-i{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center}
.lmtc .b1h-n{font-weight:800;color:var(--ink);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lmtc .b1h-n small{font-weight:600;color:var(--ink-2);margin-left:8px}
.lmtc .b1h .lien{justify-self:start;font-size:12.5px}

/* v84 : pages d'accueil vendeur / chef */
.lmtc .ac-h{display:flex;flex-wrap:wrap;align-items:flex-end;gap:16px 24px;margin:6px 0 18px}
.lmtc .ac-ht{flex:1 1 320px;min-width:0}.lmtc .ac-sup{font-size:12px;font-weight:900;letter-spacing:.07em;text-transform:uppercase;color:#4b5563;margin:0}
.lmtc .ac-h h1{font-size:30px;font-weight:900;color:var(--bleu-dk);margin:4px 0 2px;letter-spacing:-.01em}.lmtc .ac-sub{font-size:15px;color:#4b5563;margin:0}
.lmtc .ac-ks{display:flex;gap:12px;flex-wrap:wrap}.lmtc .ac-k{background:#fff;border:1px solid #dce6f3;border-radius:16px;padding:12px 18px;min-width:118px}
.lmtc .ac-k b{display:block;font-size:24px;font-weight:900;color:var(--bleu-dk);line-height:1.2}.lmtc .ac-k b.r{color:#b23433}.lmtc .ac-k b.v{color:#2c7a68}.lmtc .ac-k b.o{color:#8a5a00}
.lmtc .ac-k span{font-size:12px;font-weight:800;color:#4b5563}
.lmtc .ac-next{background:var(--bleu-dk);color:#fff;border-radius:20px;padding:20px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px;margin-bottom:22px}
.lmtc .ac-nt{flex:1 1 300px;min-width:0}.lmtc .ac-nt p{font-size:12px;font-weight:900;letter-spacing:.07em;text-transform:uppercase;color:#c9daf1;margin:0}
.lmtc .ac-nt h2{font-size:22px;font-weight:900;color:#fff;margin:2px 0}.lmtc .ac-nt span{font-size:13.5px;color:#dce8f7}
.lmtc .ac-nb{display:flex;gap:8px;flex-wrap:wrap}.lmtc .ac-nb .fs-btn{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #c9d9ee;background:#fff;color:var(--bleu);border-radius:11px;padding:10px 16px;font:inherit;font-size:13.5px;font-weight:800;min-height:46px;cursor:pointer}
.lmtc .ac-nb .fs-btn svg{width:17px;height:17px}
.lmtc .ac-go{font:inherit;font-size:14px;font-weight:900;padding:10px 20px;border-radius:11px;border:0;background:#53bda7;color:#0f3d33;min-height:44px;cursor:pointer}
.lmtc .ac-go:hover{background:#46a892}
.lmtc .ac-g{display:grid;gap:22px;align-items:start}
.lmtc .ac-g.v{grid-template-columns:minmax(0,.85fr) minmax(0,1.35fr) minmax(0,300px)}
.lmtc .ac-g.c{grid-template-columns:minmax(0,330px) minmax(0,1fr) minmax(0,310px)}
@media (max-width:1240px){.lmtc .ac-g.v,.lmtc .ac-g.c{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.lmtc .ac-g .pool{grid-column:1/-1;order:-1}}
@media (max-width:760px){.lmtc .ac-g.v,.lmtc .ac-g.c{grid-template-columns:minmax(0,1fr)}.lmtc .ac-h h1{font-size:24px}.lmtc .ac-l{flex-wrap:wrap}.lmtc .ac-act{width:100%}}
.lmtc .ac-c{background:#fff;border:1px solid #dce6f3;border-radius:18px;overflow:hidden}
.lmtc .ac-c.urg{border:2px solid #e24b4a}.lmtc .ac-c.urg .ac-ch{background:#fdeeee}.lmtc .ac-c.urg .ac-ch b{color:#b23433}
.lmtc .ac-side{display:flex;flex-direction:column;gap:18px;min-width:0}
.lmtc .ac-ch{padding:15px 20px;border-bottom:1px solid #eef2f8;display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.lmtc .ac-ch.wrap{flex-wrap:wrap;align-items:center}.lmtc .ac-ch.wrap>div:first-child{flex:1 1 240px}
.lmtc .ac-ch b{font-size:16px;font-weight:900;color:var(--bleu-dk)}.lmtc .ac-c.pool .ac-ch b{font-size:18px}.lmtc .ac-ch span{display:block;font-size:12px;color:#4b5563}
.lmtc .ac-f{display:flex;gap:6px;flex-wrap:wrap}.lmtc .ac-f button{font:inherit;font-size:12.5px;font-weight:800;padding:6px 12px;border-radius:999px;border:0;background:var(--sel);color:var(--bleu-dk);cursor:pointer}
.lmtc .ac-f button.on{background:var(--bleu);color:#fff}.lmtc .ac-f button.r:not(.on){background:#fdeeee;color:#b23433}
.lmtc .ac-l{display:flex;gap:14px;align-items:center;padding:12px 20px;border-bottom:1px solid #f0f4fa;cursor:pointer}.lmtc .ac-l:hover{background:#f6f9fd}
.lmtc .ac-p{flex:0 0 72px;text-align:center;padding:6px;border-radius:10px;font-weight:900;font-size:12.5px;font-variant-numeric:tabular-nums}
.lmtc .ac-p.ok{background:#eaf7f4;color:#2c7a68}.lmtc .ac-p.warn{background:#fff6e0;color:#8a5a00}.lmtc .ac-p.crit{background:#fdeeee;color:#b23433}
.lmtc .ac-x{flex:1;min-width:0}.lmtc .ac-x b{display:block;font-size:14.5px;font-weight:900;color:#1c2b45;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lmtc .ac-x span{display:block;font-size:12.5px;color:#4b5563;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lmtc .ac-x em{display:inline-block;margin-top:4px;font-style:normal;font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:999px;background:#f2f6fc;color:#4b5563;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:top;box-sizing:border-box}.lmtc .ac-x em.vr{background:var(--sel);color:var(--bleu)}
.lmtc .ac-x em+em{margin-left:6px}.lmtc .ac-x em.wn{background:#fff6e0;color:#8a5a00}
/* v124 : la colonne du Pool s'adapte à SA largeur, pas à celle de l'écran */
.lmtc .ac-c{container-type:inline-size}
@container (max-width:640px){.lmtc .ac-l{flex-wrap:wrap;row-gap:8px}.lmtc .ac-l .ac-act{flex:1 1 100%;justify-content:flex-start;padding-left:86px}}
@container (max-width:360px){.lmtc .ac-l .ac-act{padding-left:0}}
.lmtc .ac-p b{display:block;font-weight:900}.lmtc .ac-p small{display:block;font-size:10px;font-weight:700;opacity:.85;white-space:nowrap}
.lmtc .lg-t{margin:-4px 0 10px;font-size:12px;color:var(--ink-3)}.lmtc .ac-c .lg-t{margin:0;padding:8px 20px;border-bottom:1px solid #f0f4fa;background:#fbfcfe}
.lmtc .ac-v span small{display:block;font-size:11px;color:#6b7280}
.lmtc .mate-ae{font-size:11px;font-weight:700;color:var(--ink-3)}
.lmtc .carte-l .src.vr{background:var(--sel);color:var(--bleu);margin-left:6px}.lmtc .carte-l .src.warn{background:#fff6e0;color:#8a5a00;margin-left:6px}
.lmtc .carte-l .lr-dt{margin:2px 0 0}
.lmtc .alerte-i{margin:0 0 10px;padding:9px 12px;border-radius:10px;background:#eef4fc;color:#1F4A85;font-size:13px;font-weight:700}
.lmtc .carte-l .qui p.dq{white-space:normal;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.lmtc .ac-act{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.lmtc .ac-sg{font-size:12px;color:#4b5563}.lmtc .ac-sg b{color:var(--bleu-dk)}
.lmtc .ac-plus{display:block;width:100%;font:inherit;font-size:13px;font-weight:800;padding:12px;border:0;background:#f6f9fd;color:var(--bleu);cursor:pointer}
.lmtc .ac-vide{padding:18px 20px;margin:0;font-size:13px;color:#4b5563;font-style:italic}
.lmtc .ac-pied{padding:12px 20px;margin:0;font-size:12.5px;color:#4b5563;background:#f6f9fd}
.lmtc .ac-r{display:flex;justify-content:space-between;gap:12px;align-items:center;width:100%;box-sizing:border-box;padding:11px 20px;border:0;border-bottom:1px solid #f0f4fa;background:#fff;font:inherit;font-size:13.5px;color:#1c2b45;text-align:left}
.lmtc button.ac-r{cursor:pointer}.lmtc button.ac-r:hover{background:#f6f9fd}.lmtc .ac-r b{font-weight:900;color:var(--bleu-dk);white-space:nowrap}.lmtc .ac-r b.o{color:#8a5a00}
.lmtc .ac-p{padding:10px 20px;border-bottom:1px solid #f0f4fa;cursor:pointer}.lmtc .ac-p:hover{background:#f6f9fd}
.lmtc .ac-p-h{display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:13.5px;color:#1c2b45}.lmtc .ac-p-h b{font-weight:800}
.lmtc .ac-p-s{flex:none;font-size:11.5px;font-weight:800;border-radius:999px;padding:2px 8px;background:#eef2f8;color:#5A72A0}
.lmtc .ac-p-s.ok{background:#e6f4ec;color:#1f7a4d}.lmtc .ac-p-s.o{background:#fdf1dc;color:#8a5a00}
.lmtc .ac-p-c{font-size:12.5px;color:#5A72A0;margin-top:2px}
.lmtc .ac-p-n{font-size:12.5px;color:#1c2b45;margin-top:3px;font-style:italic;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.lmtc .ac-v{display:flex;align-items:center;gap:10px;padding:9px 20px;border-bottom:1px solid #f0f4fa;font-size:13.5px}
.lmtc .ac-v i{width:30px;height:30px;border-radius:50%;background:var(--sel);color:var(--bleu-dk);font-style:normal;font-weight:900;font-size:11px;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.lmtc .ac-v span{flex:1;min-width:0}.lmtc .ac-v b{min-width:24px;text-align:right;color:var(--bleu-dk)}.lmtc .ac-v b.r{color:#b23433}.lmtc .ac-v b.z{color:#acc5e4}
/* v83 : fiche de traitement plein écran (vendeur, chef des ventes) */
.lmtc-ov .drawer.full{left:0;width:auto;border-radius:0;background:#eef3fa;box-shadow:none}
.lmtc-ov .drawer.full .fx-h{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;padding:14px 28px;background:#fff;border-bottom:1px solid #dce6f3}
.lmtc-ov .fx-ret{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:13px;font-weight:800;padding:9px 14px;border-radius:10px;border:1.5px solid #c9daf1;background:#fff;color:var(--bleu-dk);min-height:40px;cursor:pointer}
.lmtc-ov .fx-ret:hover{background:var(--sel)}.lmtc-ov .fx-ret svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.lmtc-ov .fx-id{flex:1 1 260px;min-width:0}.lmtc-ov .fx-sup{font-size:12px;font-weight:800;color:#4b5563;margin:0}
.lmtc-ov .fx-id h2{font-size:21px;font-weight:900;color:var(--bleu-dk);margin:2px 0 0;line-height:1.25}
.lmtc-ov .fx-pill{display:inline-block;vertical-align:middle;font-size:12.5px;font-weight:800;padding:3px 10px;border-radius:999px;background:var(--sel);color:var(--bleu);margin-left:6px}
.lmtc-ov .fx-del{display:flex;align-items:center;gap:12px;padding:8px 14px;border-radius:12px;font-size:12.5px}
.lmtc-ov .fx-del.ok{background:#eaf7f4;color:#2c7a68}.lmtc-ov .fx-del.warn{background:#fff6e0;color:#8a5a00}.lmtc-ov .fx-del.crit{background:#fdeeee;color:#b23433}.lmtc-ov .fx-del.neutre{background:var(--sel);color:var(--bleu-dk)}
.lmtc-ov .fx-del i{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.lmtc-ov .fx-del i em{width:34px;height:34px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:11px;font-weight:900}
.lmtc-ov .fx-del b{display:block;font-size:14px}.lmtc-ov .fx-del small{font-size:12px}
.lmtc-ov .drawer.full .dr-b.fx-g{display:grid;grid-template-columns:minmax(0,330px) minmax(0,1fr) minmax(0,400px);grid-template-areas:"c1 c2 c3";gap:24px;padding:24px 28px 48px;align-items:start;max-width:1560px;margin:0 auto;width:100%;box-sizing:border-box}
.lmtc-ov .fx-c1{grid-area:c1}.lmtc-ov .fx-c2{grid-area:c2}.lmtc-ov .fx-c3{grid-area:c3;position:sticky;top:92px}
.lmtc-ov .fx-c1,.lmtc-ov .fx-c2,.lmtc-ov .fx-c3{display:flex;flex-direction:column;gap:18px;min-width:0}
@media (max-width:1280px){.lmtc-ov .drawer.full .dr-b.fx-g{grid-template-columns:minmax(0,1fr) minmax(0,380px);grid-template-areas:"c2 c3" "c1 c3"}.lmtc-ov .fx-c1{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}}
@media (max-width:860px){.lmtc-ov .drawer.full .dr-b.fx-g{grid-template-columns:minmax(0,1fr);grid-template-areas:"c2" "c3" "c1";padding:16px}.lmtc-ov .fx-c1{display:flex}.lmtc-ov .fx-c3{position:static}.lmtc-ov .drawer.full .fx-h{padding:12px 16px;position:static}}
.lmtc-ov .fx-card{background:#fff;border:1px solid #dce6f3;border-radius:18px;padding:20px 22px;display:grid;gap:10px;align-content:start}
.lmtc-ov .fx-card.vr{border:2px solid var(--bleu)}
.lmtc-ov .fx-lab{font-size:11px;font-weight:900;letter-spacing:.07em;text-transform:uppercase;color:#4b5563}.lmtc-ov .fx-lab.vr{color:var(--bleu)}
.lmtc-ov .drawer.full h3.fx-t,.lmtc-ov .fx-t{font-size:16px;font-weight:900;color:var(--bleu-dk);margin:0;display:flex;align-items:center;gap:10px;letter-spacing:0;text-transform:none}
.lmtc-ov .fx-th{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}.lmtc-ov .fx-th small{font-size:12px;color:#4b5563}
.lmtc-ov .fx-d{width:26px;height:26px;border-radius:8px;background:var(--bleu);color:#fff;font-size:12px;font-weight:900;display:inline-flex;align-items:center;justify-content:center}
.lmtc-ov .fx-row{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid #eef2f8;font-size:13px}.lmtc-ov .fx-row span{color:#4b5563}.lmtc-ov .fx-row b{text-align:right}
.lmtc-ov .fx-note{font-size:13.5px;line-height:1.55;margin:4px 0 0}.lmtc-ov .fx-qui{font-size:12px;color:#4b5563;margin:0}
.lmtc-ov .fx-tel{font-size:16px;font-weight:900;color:var(--bleu-dk);margin:0;font-variant-numeric:tabular-nums;user-select:all}
.lmtc-ov .fx-ok{font-size:12.5px;font-weight:800;color:#2c7a68;margin:0}
.lmtc-ov .fx-call{background:var(--bleu-dk);color:#fff;border-radius:18px;padding:18px 22px;display:flex;flex-wrap:wrap;align-items:center;gap:14px}
.lmtc-ov .fx-call .t{flex:1 1 240px;min-width:0}.lmtc-ov .fx-call .t b{display:block;font-size:19px;font-weight:900}.lmtc-ov .fx-call .t small{font-size:12.5px;color:#c9daf1}
.lmtc-ov .fx-call .canaux{display:flex;flex-wrap:wrap;gap:8px}.lmtc-ov .fx-call .fs-btn{min-height:44px;padding:10px 14px}
.lmtc-ov .fx-delco{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.lmtc-ov .fx-delco>div{background:#f6f9fd;border-radius:14px;padding:14px 16px}.lmtc-ov .fx-delco b{display:block;font-size:12px;font-weight:900;margin-bottom:4px}
.lmtc-ov .fx-delco b.v{color:#2c7a68}.lmtc-ov .fx-delco b.b{color:var(--bleu)}.lmtc-ov .fx-delco b.o{color:#8a5a00}.lmtc-ov .fx-delco p{margin:0;font-size:13.5px;line-height:1.55;color:#1c2b45}
.lmtc-ov .fx-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.lmtc-ov .fx-tiles>div{border:1px solid #e6eef8;border-radius:14px;padding:14px 16px;display:grid;gap:3px}.lmtc-ov .fx-tiles span{font-size:11px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#4b5563}
.lmtc-ov .fx-tiles b{font-size:14.5px;font-weight:900;color:#1c2b45}.lmtc-ov .fx-tiles small{font-size:12.5px;color:#4b5563}
.lmtc-ov .fx-tiles>div{background:#f5f8fc;border:0;border-radius:8px}.lmtc-ov .fx-tiles span{color:#7a9cc4}.lmtc-ov .fx-tiles b{color:#1F4A85}.lmtc-ov .fx-tiles small{color:#4a6a8a}
@media (max-width:620px){.lmtc-ov .fx-delco,.lmtc-ov .fx-tiles{grid-template-columns:minmax(0,1fr)}}
.lmtc-ov .fx-fil{display:flex;gap:12px;padding:8px 0;border-bottom:1px solid #f0f4fa;font-size:13px;align-items:flex-start}.lmtc-ov .fx-fil:last-child{border-bottom:0}
.lmtc-ov .fx-fil .q{flex:0 0 92px;color:#4b5563;font-weight:700}.lmtc-ov .fx-fil i{flex:0 0 auto;width:8px;height:8px;border-radius:50%;margin-top:6px}
.lmtc-ov .fx-fil .t{flex:1;min-width:0}.lmtc-ov .fx-fil small{display:block;font-size:12px;color:#4b5563}
.lmtc-ov .drawer.full .dr-f.fx-act{border:0;padding:0;background:transparent;border-radius:0;max-height:none;overflow:visible}
.lmtc-ov .drawer.full .dem-h{margin:0}
.lmtc-ov .drawer.full .compose{background:#fff;border:1px solid #dce6f3;border-radius:18px;padding:18px 20px}
/* v97 : accueil des leads — pastille d'état du message automatique et
   créneau de rappel choisi par le client. Tons imposés par la charte One Data
   (fond / texte) ; texte #16294A, jamais de noir ; Nunito Sans hérité. */
.lmtc,.lmtc-ov{--acc-gris-bg:#EDF1F6;--acc-gris:#5D6B80;--acc-orange-bg:#FDF1D6;--acc-orange:#B97C06;--acc-bleu-bg:#E5EDF8;--acc-bleu:#2557A1;
  --acc-rouge-bg:#FBE6E4;--acc-rouge:#C03F38;--acc-vert-bg:#E0F3F1;--acc-vert:#2A9C92;--acc-ink:#16294A}
.lmtc .acc-p,.lmtc-ov .acc-p{display:inline-flex;align-items:center;gap:5px;vertical-align:middle;margin-left:6px;font-family:"Nunito Sans",system-ui,sans-serif;font-size:11px;font-weight:800;line-height:1.2;letter-spacing:.01em;padding:3px 9px;border-radius:999px;white-space:nowrap;cursor:help;text-transform:none}
.lmtc .acc-p::before,.lmtc-ov .acc-p::before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor;flex:0 0 auto}
.lmtc .acc-gris,.lmtc-ov .acc-gris{background:var(--acc-gris-bg);color:var(--acc-gris)}
.lmtc .acc-orange,.lmtc-ov .acc-orange{background:var(--acc-orange-bg);color:var(--acc-orange)}
.lmtc .acc-bleu,.lmtc-ov .acc-bleu{background:var(--acc-bleu-bg);color:var(--acc-bleu)}
.lmtc .acc-rouge,.lmtc-ov .acc-rouge{background:var(--acc-rouge-bg);color:var(--acc-rouge)}
.lmtc .acc-vert,.lmtc-ov .acc-vert{background:var(--acc-vert-bg);color:var(--acc-vert)}
.lmtc-ov .fx-id h2 .acc-p{font-size:12.5px;padding:3px 10px}
.lmtc .ac-x .acc-w{margin-top:4px}.lmtc .ac-x .acc-w .acc-p{margin-left:0}
.lmtc .carte-l .qui b .acc-p{font-weight:800}
.lmtc .tm.acr b{font-variant-numeric:tabular-nums}
.lmtc .tm.acr{max-width:100%;min-width:0}
.lmtc .tm.acr b{white-space:normal;font-size:12.5px;line-height:1.25;padding:4px 7px;text-align:center;max-width:100%;box-sizing:border-box}
.lmtc .tm.acr b i{display:block;font-style:normal;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;opacity:.85}
.lmtc .tm.acr small{white-space:normal;line-height:1.2;max-width:100%}
.lmtc .tm.acr-bleu b{background:var(--acc-bleu-bg);color:var(--acc-bleu)}
.lmtc .tm.acr-orange b{background:var(--acc-orange-bg);color:var(--acc-orange)}
.lmtc .tm.acr-rouge b{background:var(--acc-rouge-bg);color:var(--acc-rouge)}
.lmtc .age.acr-bleu{background:var(--acc-bleu-bg)}.lmtc .age.acr-bleu b{color:var(--acc-bleu)}
.lmtc .age.acr-orange{background:var(--acc-orange-bg)}.lmtc .age.acr-orange b{color:var(--acc-orange)}
.lmtc .age.acr-rouge{background:var(--acc-rouge-bg)}.lmtc .age.acr-rouge b{color:var(--acc-rouge)}
.lmtc .ac-p.acr-bleu{background:var(--acc-bleu-bg);color:var(--acc-bleu)}
.lmtc .ac-p.acr-orange{background:var(--acc-orange-bg);color:var(--acc-orange)}
.lmtc .ac-p.acr-rouge{background:var(--acc-rouge-bg);color:var(--acc-rouge)}
.lmtc .k-range.acc-f{color:var(--acc-bleu)}
.lmtc .k-range.acc-f .num{display:inline-block;min-width:18px;text-align:center;font-size:11px;font-weight:800;padding:1px 6px;border-radius:999px;background:var(--acc-bleu-bg);color:var(--acc-bleu)}
.lmtc .k-range.acc-f.on{background:#2557A1;border-color:#2557A1;color:#fff}
.lmtc .k-range.acc-f.on .num{background:#fff;color:#2557A1}
@media (prefers-reduced-motion:reduce){.lmtc *{animation:none!important;transition:none!important}}
`;
    (doc.head || doc.documentElement).appendChild(st);
  }
})();
