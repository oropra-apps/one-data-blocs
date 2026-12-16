# one-data-blocs

Les modules d'écran du produit **One Data** (pipe commercial, fiches client,
propositions VO/VN, WhatsApp, téléphonie, tableaux de bord…), et `socle.js`,
la porte d'entrée commune à toute l'application.

Chaque fichier `.js` de la racine est un module autonome, servi au navigateur
par le CDN jsDelivr. Le même code sert tous les clients ; le control plane
décide quelle version chacun reçoit.

## Contenu

| Élément | Rôle |
|---|---|
| `socle.js` | Démarrage : résout le client par le domaine, ouvre sa base Supabase, charge l'utilisateur, monte les modules. |
| `<module>.js` | Un écran ou un composant (une quarantaine). |
| `assets/logos/`, `assets/favicon/` | Logos des marques et icônes, servis par le CDN. |
| `branding/` | Signature e-mail OROPRA. |
| `publish.sh` | Publie une version d'un module (tag immuable + registre). |
| `publish-targets` | Modules publiés seulement chez certains clients. |
| `refresh.sh` | Mise au point rapide sur `@main`, sans tag. |
| `socle-url.sh` | Donne l'URL épinglée de `socle.js`. |
| `publish_rpc.sql` | Fonction du control plane utilisée par `publish.sh` (à jouer une fois). |

## Installer

Outils : `git`, `bash` (Git Bash ou WSL sous Windows), `curl`, Node.js (pour
`node -c`).

```bash
git clone https://github.com/oropra-apps/one-data-blocs.git
cd one-data-blocs
```

Créez un fichier `.env` à la racine (ignoré par git) :

| Variable | Rôle |
|---|---|
| `CP_URL` | URL du projet Supabase control plane. |
| `CP_SERVICE_KEY` | Clé `service_role` du control plane. |

## Tester

Pas de tests automatisés. `node -c <module>.js` vérifie la syntaxe. Pour un
essai réel, publiez la version chez un seul client (voir ci-dessous) et
ouvrez l'application.

## Publier

```bash
./publish.sh <module> v<N>                                  # version par défaut, tous les clients
./publish.sh <module> v<N> --no-default --pin <client>      # un seul client, pour essayer
```

Le détail est dans [README-publication.md](README-publication.md) et dans
l'en-tête de `publish.sh`. Le socle se publie à part, depuis le dépôt
`one-data-app` (`maj-socle.sh`).
