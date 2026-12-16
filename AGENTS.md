# AGENTS.md — one-data-blocs

Consignes pour un agent (IA ou humain) qui travaille sur ce dépôt. Voir aussi
[README.md](README.md) et [README-publication.md](README-publication.md).

## En bref

- Les **écrans** du produit **One Data** : un fichier JavaScript par module
  (`kanban.js`, `propale-vo.js`, `whatsapp.js`…) et `socle.js`, la porte
  d'entrée qui résout le client, crée le client Supabase et monte les modules.
- Dépôt **public exprès** : jsDelivr sert les fichiers à tous les clients,
  depuis `cdn.jsdelivr.net/gh/oropra-apps/one-data-blocs@<tag ou commit>/…`.
- Le **registre** du control plane (tables `code_module`, `code_version`,
  `tenant_module`) dit quelle version de chaque module sert chaque client.
- Dépôts liés : `one-data-app` (coquille qui charge `socle.js`),
  `one-data-infra` (bases, RPC et edge functions que les modules appellent).

## Règles

1. **Ce dépôt est public.** Aucun secret : ni clé `service_role`, ni
   `sb_secret_…`, ni URL ou `ref` d'un projet Supabase client. Seules la clé
   `anon` et l'URL du **control plane** sont dans `socle.js`, c'est voulu.
   `publish.sh` et `refresh.sh` refusent un fichier qui contient un secret.
2. **Une publication touche des clients en production.** Ne lancez pas
   `publish.sh`, `refresh.sh` ou `maj-socle.sh` (dans `one-data-app`) sans
   accord explicite.
3. **Un changement = une nouvelle version.** Les tags `<module>-vN` sont
   immuables ; on ne réutilise jamais un numéro.
4. **Modules ciblés** : un module listé dans `publish-targets` n'est publié que
   chez les clients indiqués. Le lire avant de publier.
5. Les modules sont du JavaScript sans build ni dépendance npm, chargé tel quel
   par le navigateur. Pas de `import` de paquets, pas de TypeScript.
6. Les modules écrivent un numéro de version et un historique (`vNN : …`) en tête
   de fichier. Ajoutez-y une ligne à chaque changement.
7. Français partout : commentaires, textes affichés, messages de commit.

## Vérifier un changement

Pas de tests automatisés.

```bash
node -c <module>.js        # la syntaxe compile (c'est aussi le garde-fou de publish.sh)
```

Ensuite, essai réel sur un seul client avant tout le monde :
`./publish.sh <module> vN --no-default --pin <client>`, vérification dans
l'appli, puis publication par défaut (avec accord).

## Pièges connus

- `refresh.sh` purge `Oropra/one-data-blocs` (ancien nom du dépôt), alors que
  `socle-url.sh` et `one-data-app` utilisent `oropra-apps/one-data-blocs`.
  *À vérifier* que la purge vise le bon dépôt.
- `README-publication.md` parle encore de `oropra/one-data-modules`, l'ancêtre
  de ce dépôt, figé depuis juillet 2026. Le dépôt à cloner est celui-ci.
- `socle.js` n'est pas un module du registre : sa version est fixée dans
  `one-data-app/public/shell.js` (script `maj-socle.sh` de ce dépôt-là).
