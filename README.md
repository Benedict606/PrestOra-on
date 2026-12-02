# PrestOra — site de présentation et de téléchargement

React 19 + Tailwind CSS 4 (sans Vite). Bilingue (FR/EN), clair/sombre, responsive.

## Publier sans rien installer

Le dossier **`dist/`** est le site complet, déjà compilé. Envoyez son contenu tel quel chez
n'importe quel hébergeur (Netlify, GitHub Pages, cPanel, FTP…). Il n'y a pas de serveur ni Node à prévoir.
Pour tester en local, ouvrez simplement `dist/index.html`.

## Modifier le code (facultatif)

Node 18 ou plus récent est nécessaire.

```bash
npm install
npm run dev     # http://localhost:5173, recompile à chaque modification (actualisez la page)
npm run build   # régénère dist/
```

Pas de Vite : `build.mjs` utilise esbuild (React/JSX) et le moteur JavaScript de Tailwind.

## APK (téléchargement)

Les APK sont publiés sur GitHub Releases (`v1.0.0`) et les liens sont dans `src/config/site.js`
(champ `url`). Pour une nouvelle version : créez une release, changez la `version` et les trois `url`,
puis `npm run build` et republiez `dist/`.

Sans `url`, le site cherche le fichier dans `public/downloads/` (nom exact du champ `file`).

## Réglages à la main : `src/config/site.js`

`version` (celle du pubspec), `minAndroid` (minSdk 23 = Android 6.0), `email`, noms des fichiers.

## Structure

```
build.mjs                 compilation (esbuild + Tailwind)
dist/                     site compilé, à publier
src/
  config/site.js          réglages (version, e-mail, APK)
  i18n/                   fr.js, en.js + fournisseur de langue (useI18n)
  hooks/                  useTheme, useAutoIndex, useScrolled
  components/
    ui/                   Icon, Button, Reveal, Section, SectionHeading
    layout/               Navbar (menu mobile), Footer, Segmented
    phone/                PhoneFrame, screens (4 écrans illustrés)
    sections/             Hero, Features, Inside, Journey, Roles,
                          GetStarted, Download, Faq
  styles/phone.css        maquette de téléphone
  index.css               Tailwind, couleurs (clair/sombre), animations
```

Ajouter une langue : créer `src/i18n/xx.js` comme `fr.js`, l'ajouter dans `src/i18n/index.jsx`.

## Mobile

Sous 768 px, les téléphones illustrés et les bulles sont masqués ; les sections s'empilent
en cartes compactes. Chaque section occupe la hauteur de l'écran à partir de 768 px.
# PrestOra-on
