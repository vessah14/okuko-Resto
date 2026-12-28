# Architecture du site Okuko

Site Next.js (App Router, TypeScript, Tailwind CSS 4, React Bits). Node.js 22.18 ou plus récent (npm test exécute le TypeScript directement).

```bash
npm install
npm run dev     # développement, http://localhost:3000
npm run build   # version de production
npm start       # sert la version de production
npm run typecheck # vérification des types
npm test        # tests du panier, de la réservation et des numéros
```

## Arborescence

```text
app/                    # une page par dossier
├── layout.tsx          # en-tête, pied de page, polices, effets communs
├── globals.css         # jetons Tailwind (@theme) et primitives partagées
├── page.tsx           # /
├── menu/               # /menu et /menu?categorie=poulet
├── plat/[id]/          # /plat/combo-solo (une page statique par plat)
├── a-propos/, commande/, reservation/, contact/
└── not-found.tsx       # page 404
components/             # composants React du site
lib/
├── site-data.ts        # restaurant et carte : source unique de vérité
├── store.ts            # panier (localStorage) et hook useCart
├── reservation.ts      # validation et formatage des réservations
├── ui.ts               # notifications, messages WhatsApp, validations
└── depth.ts            # parallaxe
public/video/           # flammes du haut de l'accueil (ordinateur et mobile), Mixkit, licence gratuite
public/photos/          # une photo par plat, nommée d'après son identifiant
tests/                  # npm test ; tests/manual demande Playwright
_ancien-site/           # version HTML d'origine, non utilisée, supprimable
```

## Principes

- Pour changer un plat, un prix ou une coordonnée, modifier `lib/site-data.ts`. Les textes éditoriaux sont dans les pages de `app/`.
- Les pages sont générées statiquement. Seuls les composants marqués `"use client"` s'exécutent dans le navigateur.
- Le panier ne stocke que les identifiants et quantités ; prix et libellés sont relus depuis les données.
- Commandes, contacts et réservations ouvrent un brouillon WhatsApp ou e-mail. Il n'y a ni base de données ni paiement en ligne.
- Les anciennes adresses (`menu.html`, `plat.html?id=…`) sont redirigées par `next.config.ts`.
- Photos : images sous licence libre de plats du même type, créditées dans `PHOTO_CREDITS` (`lib/site-data.ts`) et sur /a-propos. Pour mettre celles d'Okuko, remplacer `public/photos/<id>.jpg` en gardant le nom, puis retirer le crédit et adapter `imageAlt`.
- Avant la mise en ligne, définir `SITE_URL` (ex. `https://exemple.com`) au moment du build : les aperçus de partage en ont besoin.
- Style : utilitaires Tailwind dans les composants. Couleurs, polices et paliers viennent de `@theme` dans `globals.css`. Seules les formes réutilisées (boutons, champs, titres, badges) y ont une classe.
- Les boutons panier utilisent un retour visuel sobre et la liste de prix reçoit un éclairage décoratif CSS, sans bibliothèque d’effets externe.
- Déploiement Vercel et vérifications pré-présentation : voir [DEPLOYMENT.md](./DEPLOYMENT.md).
