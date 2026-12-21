# L'Atelier Des Verts — site + administration en direct

Site hébergé sur GitHub Pages, avec un vrai espace d'administration connecté à
Firebase (Google) : ce que tu publies depuis `admin.html` apparaît **immédiatement**
sur `index.html`, pour tout le monde, sans jamais repasser par GitHub.

## Fichiers

- `index.html` — le site public. Lit les créations et les actus en direct depuis Firebase.
- `admin.html` — la page de gestion, séparée du site public et protégée par connexion (email + mot de passe). Elle n'est pas liée depuis `index.html`.
- `firebase-config.js` — les clés de connexion à TON projet Firebase (à remplir une seule fois, voir ci-dessous).
- `logo.png` — le blason du club.

## Étape 1 — Créer le projet Firebase (gratuit, ~5 minutes)

1. Va sur [console.firebase.google.com](https://console.firebase.google.com) et connecte-toi avec un compte Google.
2. **Ajouter un projet** → donne-lui un nom (ex. `atelier-des-verts`) → crée-le (tu peux désactiver Google Analytics, pas nécessaire ici).
3. Dans le menu de gauche : **Build → Firestore Database** → **Créer une base de données** → choisis une région proche (ex. `eur3 (europe-west)`) → démarre en **mode production**.
4. Toujours dans **Build → Storage** → **Commencer** → mode production → même région.
5. Toujours dans **Build → Authentication** → **Commencer** → onglet **Sign-in method** → active **E-mail/Mot de passe**.
6. Onglet **Users** d'Authentication → **Ajouter un utilisateur** → mets TON email et un mot de passe : ce sera ton identifiant pour te connecter à `admin.html`. Tu peux en ajouter plusieurs si tu veux partager l'accès avec quelqu'un.

## Étape 2 — Récupérer la config et la coller

1. Dans la console Firebase : icône ⚙️ (en haut à gauche) → **Paramètres du projet**.
2. En bas de la page, section **Vos applications** → clique sur l'icône `</>` (Web) → donne un nom à l'app → **Enregistrer l'application**.
3. Firebase affiche un bloc `const firebaseConfig = { ... }` : copie-le.
4. Ouvre le fichier `firebase-config.js` et remplace tout le contenu de `firebaseConfig` par celui que tu viens de copier.

## Étape 3 — Sécuriser les règles d'accès

Dans la console Firebase :

**Firestore Database → Règles**, remplace par :
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

**Storage → Règles**, remplace par :
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

Ça veut dire : tout le monde peut voir le contenu du site, mais seule une personne connectée (toi, via `admin.html`) peut en ajouter ou en supprimer.

Clique sur **Publier** après avoir collé chaque règle.

## Étape 4 — Mettre en ligne sur GitHub Pages

1. Crée un dépôt GitHub (public) et mets-y `index.html`, `admin.html`, `firebase-config.js` et `logo.png`.
2. **Settings → Pages → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Le site est en ligne quelques minutes après à `https://<ton-pseudo>.github.io/<nom-du-depot>/`.

## Utilisation au quotidien

- Site public : `index.html` (ou l'adresse GitHub Pages).
- Gestion : `admin.html` → connecte-toi avec l'email/mot de passe créé à l'étape 1.6 → ajoute une création (image + catégorie + légende) ou une actu (titre + texte) → ça apparaît tout de suite sur le site, pour tous les visiteurs, sans rien recommit sur GitHub.
- Pour supprimer un élément : clique sur "Supprimer", il demande confirmation.

`firebase-config.js` contient une clé publique (normale pour une app web Firebase, elle n'autorise rien à elle seule) : la vraie protection est la règle "allow write: if request.auth != null" posée à l'étape 3 — sans elle, n'importe qui pourrait écrire dans ta base.
