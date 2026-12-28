# Déployer Okuko sur Vercel

L’application utilise Next.js et se déploie sur Vercel avec les réglages détectés automatiquement. Aucun `vercel.json`, export statique ou serveur séparé n’est nécessaire.

## Avant la présentation

Depuis la racine du projet, vérifier une dernière fois le build :

```powershell
npm ci
npm run typecheck
npm test
npm run build
```

Le build a été vérifié localement avec Node.js 24.18.0. Dans Vercel, sélectionner Node.js 24.x pour garder un environnement cohérent.

## Créer un aperçu avec Vercel CLI

Le dossier de travail ne contient pas encore de dépôt Git. Pour créer un déploiement d’aperçu directement depuis ce dossier :

```powershell
npx vercel
```

Suivre les instructions pour se connecter à Vercel, créer ou associer le projet et confirmer le dossier courant comme racine. Vercel reconnaît Next.js et configure automatiquement `npm run build` ainsi que la sortie `.next`.

Après vérification de l’aperçu, publier en production :

```powershell
npx vercel --prod
```

Vercel associe alors le projet au compte choisi. Pour les publications ultérieures, relancer ces commandes depuis le même dossier.

Pour un essai sans compte Vercel, `npx vercel deploy --temporary` fournit une URL temporaire à réclamer ensuite ; elle n’est pas destinée à rester en ligne durablement.

## Métadonnées de partage et domaine

Dans **Project Settings → Environment Variables**, définir `SITE_URL` pour l’environnement **Production** avec l’origine finale du site, par exemple `https://nom-du-projet.vercel.app` ou `https://votre-domaine.cm`. Saisir une URL complète avec `https://`, sans chemin. La valeur est lue pendant le build : redéployer après l’avoir ajoutée ou modifiée.

Si un domaine personnalisé est utilisé, l’ajouter dans **Project Settings → Domains**, configurer les DNS indiqués par Vercel, puis mettre la même adresse dans `SITE_URL`.

## Vérification après publication

Ouvrir les pages principales et vérifier l’affichage sur ordinateur et téléphone :

- `/` — accueil
- `/menu` — carte et filtres
- `/plat/combo-solo` — fiche d’un plat
- `/a-propos`, `/commande`, `/reservation` et `/contact`

Vérifier également la navigation, le panier, les formulaires et les liens WhatsApp/téléphone. Les formulaires préparent un message dans WhatsApp ou le logiciel de messagerie ; ils n’envoient rien automatiquement. Aucun paiement n’est effectué sur le site.

Les anciennes URL HTML sont redirigées vers les nouvelles routes. Une route inexistante affiche la page 404 de l’application.

## Fichiers non transmis

`.vercelignore` empêche d’inclure dans le transfert CLI l’ancienne version HTML archivée, le paquet d’archive de design, les tests et les fichiers `.env*`. Ajouter les valeurs de configuration nécessaires directement dans les variables d’environnement du projet Vercel, jamais dans le dépôt.
