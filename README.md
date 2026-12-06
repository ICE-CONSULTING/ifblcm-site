# Site web — Institut Biblique Lumière du Christ dans le Monde (IFB-LCM)

Site vitrine statique (HTML / CSS / JavaScript), hébergé gratuitement sur **GitHub Pages**.
Les inscriptions se font sur l'application **PlanFormation** (exposée par Tailscale Funnel).

## Contenu du dossier

```
ifblcm-site/
├── index.html              page unique (accueil, à propos, formations, admissions, …)
├── 404.html                page « introuvable »
├── .nojekyll               indique à GitHub de publier les fichiers tels quels
├── css/style.css           mise en forme (bleu #0B3D91 / or #D4AF37)
├── js/config.js            ⚙️ RÉGLAGES : adresse de PlanFormation, téléphone, WhatsApp
├── js/script.js            menu mobile, animations, redirection vers l'inscription
└── assets/images/logo.svg  logo provisoire (croix dans un cercle doré)
```

## 1. Mettre le site en ligne avec GitHub Pages

1. Connectez-vous sur https://github.com.
2. Bouton **New** (nouveau dépôt) → nom : `ifblcm-site` → **Public** → **Create repository**.
3. Cliquez sur **uploading an existing file**, puis glissez-déposez **le contenu** du dossier
   `ifblcm-site` (les fichiers et les dossiers `css`, `js`, `assets`, pas le dossier lui-même).
   → **Commit changes**.
   ⚠️ Le fichier `.nojekyll` est caché sous Windows : ce n'est pas grave s'il manque.
4. Onglet **Settings** → **Pages** → *Source* : **Deploy from a branch** →
   *Branch* : **main** / **(root)** → **Save**.
5. Après 1 à 2 minutes, le site est en ligne à :
   `https://VOTRE-NOM-GITHUB.github.io/ifblcm-site/`

> Astuce : si vous nommez le dépôt exactement `VOTRE-NOM-GITHUB.github.io`, le site sera à
> `https://VOTRE-NOM-GITHUB.github.io/` (sans `/ifblcm-site`).

## 2. Brancher le bouton « Inscription » sur PlanFormation

Quand PlanFormation est installé et que Tailscale Funnel vous donne son adresse
(du type `https://nom-machine.tailXXXX.ts.net`) :

1. Sur GitHub, ouvrez `js/config.js` → icône ✏️ (Edit).
2. Remplacez `inscriptionUrl: "",` par par exemple :
   `inscriptionUrl: "https://nom-machine.tailXXXX.ts.net/inscription",`
3. **Commit changes**. Le site est à jour en 1 minute.

Tant que l'adresse est vide, les boutons d'inscription ouvrent une fenêtre
« Inscriptions bientôt ouvertes » avec WhatsApp et le téléphone.

Chaque carte de formation transmet le programme choisi à PlanFormation :
`…/inscription?formation=licence-theologie&source=site-ifblcm`.
PlanFormation peut lire ce paramètre pour présélectionner la formation (sinon il est simplement ignoré).

Codes envoyés : `ecole-de-base`, `brevet-biblique`, `baccalaureat-biblique`,
`licence-theologie`, `master-theologie`, `doctorat-theologie`.

⚠️ Tailscale Funnel ne fonctionne que si l'ordinateur qui héberge PlanFormation est **allumé
et connecté à Internet**.

## 3. Compléter les contenus

Toutes les zones encadrées en **pointillés dorés** avec des crochets `[à compléter]`
sont à remplacer dans `index.html` : historique, durées, conditions et frais,
enseignants, actualités, photos, adresse.

- **Photos** : déposez-les dans `assets/images/` (format JPG, ~1200 px de large),
  puis remplacez `<div class="ph">[Photo 1]</div>` par
  `<img src="assets/images/photo1.jpg" alt="Description de la photo">`.
- **Logo officiel** : remplacez `assets/images/logo.svg` par le vrai logo (même nom),
  ou mettez un `logo.png` et changez les 3 références `logo.svg` dans `index.html`.
- **Zone en pointillés terminée** : retirez la classe `todo` (ou `todo-inline` / `todo-box`).

## 4. Nom de domaine (plus tard)

Pour utiliser `www.ifblcm.org` : Settings → Pages → *Custom domain*, puis chez le registraire
créez un enregistrement `CNAME` `www` → `VOTRE-NOM-GITHUB.github.io`. Cochez **Enforce HTTPS**.

## Sécurité

- Aucun mot de passe, clé ou donnée d'étudiant n'est stocké dans ce dépôt (public).
- Les inscriptions et les données personnelles sont gérées par PlanFormation, pas par le site.
- Le site n'accepte de rediriger que vers une adresse `https://`.
