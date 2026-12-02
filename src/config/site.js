/**
 * Réglages du site : c'est le seul fichier à modifier pour une nouvelle version.
 *
 * Les APK se téléchargent depuis  public/downloads/  (copiez-y les trois fichiers
 * générés par Flutter, sans les renommer). Pour héberger les fichiers ailleurs
 * (GitHub Releases, par exemple), renseignez `url` avec le lien direct.
 */
const base = import.meta.env.BASE_URL;

export const SITE = {
  name: "PrestOra",
  version: "1.0.0",
  minAndroid: "6.0",
  email: "mahangobenedict4@gmail.com",
  author: "Lumbex",
  year: 2026,
  apks: [
    {
      key: "arm64",
      label: "arm64-v8a",
      file: "app-arm64-v8a-release.apk",
      recommended: true,
      url: "https://github.com/Benedict606/PrestOra/releases/download/v1.0.0/app-arm64-v8a-release.apk",
    },
    {
      key: "v7a",
      label: "armeabi-v7a",
      file: "app-armeabi-v7a-release.apk",
      recommended: false,
      url: "https://github.com/Benedict606/PrestOra/releases/download/v1.0.0/app-armeabi-v7a-release.apk",
    },
    {
      key: "x86_64",
      label: "x86_64",
      file: "app-x86_64-release.apk",
      recommended: false,
      url: "https://github.com/Benedict606/PrestOra/releases/download/v1.0.0/app-x86_64-release.apk",
    },
  ],
};

/** Adresse de téléchargement d'un APK (lien externe si renseigné, sinon public/downloads). */
export const apkUrl = (apk) => apk.url || `${base}downloads/${apk.file}`;
export const asset = (name) => `${base}${name}`;
