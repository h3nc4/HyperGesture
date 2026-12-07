// Copyright (C) 2026  Henrique Almeida <me@h3nc4.com>
//
// This file is part of HyperGesture.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import { facts, formatSize, links } from "../facts";
import type { Strings } from "./en";

// Strings holding markup are rendered with set:html, so they are written here and never taken from input.
const path = (text: string) => `<span class="path">${text}</span>`;

export const fr: Strings = {
  lang: "fr",
  dir: "ltr",
  locale: "fr-FR",
  home: "/fr/",
  title: "HyperGesture : navigation gestuelle pour HyperOS, compatible avec n'importe quel lanceur d'applications",
  description:
    "Application gratuite et open source qui réintroduit les gestes « Retour », « Accueil » et « Applications récentes » dans HyperOS lorsque tu utilises Nova, Niagara, Lawnchair ou n'importe quel autre lanceur d'applications. Elle fonctionne sans root, sans ADB et sans ordinateur.",
  skip: "Aller au contenu",
  brandLabel: "Accueil HyperGesture",
  nav: { label: "Rubriques", install: "Installer", privacy: "Confidentialité", github: "GitHub" },
  language: { label: "Langue", current: "Français" },

  hero: {
    title: "Ton lanceur, tes gestes",
    lede: "HyperOS supprime les gestes quand tu changes de lanceur d'applications. HyperGesture les réactive sans root, sans ADB et sans ordinateur.",
    download: "Télécharger l'APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "fr-FR")}, Android ${facts.minAndroid}+`,
    howTo: "Comment l'installer",
    qrLabel: "Code QR qui permet de télécharger l'APK",
    qrText: "Tu es sur un ordi ? Scanne le code avec l'appareil photo de ton téléphone pour ouvrir le lien de téléchargement directement sur ton téléphone.",
    caption: "Un balayage latéral affiche le même renflement sombre et la même flèche que le bouton « Retour » d'HyperOS.",
  },

  gestures: [
    { name: "Retour", how: "Fais glisser ton doigt depuis le bord gauche ou droit" },
    { name: "Accueil", how: "Fais glisser ton doigt vers le haut depuis le bord inférieur" },
    { name: "Applications récentes", how: "Fais glisser ton doigt vers le haut depuis le bas et maintiens-le" },
    { name: "Application précédente", how: "Fais glisser ton doigt vers la droite le long du bord inférieur" },
    { name: "Application suivante", how: "Fais glisser ton doigt vers la gauche le long du bord inférieur" },
    { name: "Circle to Search", how: "Appuie et maintiens ton doigt au milieu du bord inférieur, avec Google comme assistant par défaut" },
    { name: "Accueil en mode paysage", how: "Le premier balayage vers le haut affiche une pilule, et un deuxième dans les 2 secondes te ramène à l'écran d'accueil" },
  ],

  facts: {
    version: "Version",
    size: "Taille",
    needs: "Besoins",
    needsValue: `Android ${facts.minAndroid} ou version plus récente`,
    license: "Licence",
    licenseValue: "Gratuit, sous licence GPL-3.0-or-later",
    cert: "Certificat de signature SHA-256",
    affiliation: "Affiliation",
    affiliationValue: `Aucun lien avec Xiaomi. <a href="${links.repo}">Source sur GitHub</a>`,
  },

  why: {
    title: "HyperOS a désactivé tes gestes. Cette appli les réactive.",
    big: "HyperOS associe les gestes en plein écran au lanceur d'applications d'origine. Si tu passes à Nova, Niagara ou Lawnchair, le téléphone te ramène au mode à trois boutons.",
    body: `HyperGesture est une appli gratuite et open source qui réintroduit les gestes. Elle fonctionne sans root, sans ADB, sans Shizuku et sans ordinateur, et elle est compatible avec n'importe quel téléphone sous Android ${facts.minAndroid} ou une version plus récente.`,
    limitsTitle: "Ce qu'elle ne peut pas faire",
    limits:
      "Elle ne peut pas activer la navigation gestuelle propre à HyperOS, seul le système est autorisé à le faire. Elle permet d'ouvrir les paramètres de navigation pour que tu puisses masquer la barre à trois boutons. Si HyperOS réinitialise le mode de navigation après un redémarrage, l'appli l'affiche mais ne peut pas le rétablir.",
  },

  moves: {
    title: "Gestes « Retour », « Accueil » et « Applications récentes » pour HyperOS",
    optional: "Activer le changement d'application",
    circle: "Active « Circle to Search »",
    note: "Retire ton doigt avant de le lever et il ne se passera rien. Toutes les distances et tous les délais sont réglables dans les paramètres des gestes.",
  },

  install: {
    title: "Installer",
    intro: "HyperGesture n'est pas disponible sur le Play Store, donc Android te pose quelques questions supplémentaires la première fois. Ça prend environ cinq minutes.",
    more: `Tu préfères les mises à jour automatiques ? <a href="${links.obtainium}">Ajoute-la sur Obtainium </a>ou consulte toutes les versions sur la <a href="${links.releases}">page des mises à jour</a>. Tu peux aussi activer les mises à jour dans HyperGesture : l'appli vérifiera alors sur GitHub s'il y a une nouvelle version quand tu l'ouvres, au maximum une fois par jour.`,
    optional: "(facultatif)",
    steps: [
      {
        title: "Télécharge l'APK",
        body: ["Appuie sur « Télécharger » sur ton téléphone. Si ton navigateur te le demande, autorise l'installation d'applications provenant de sources inconnues, puis ouvre le fichier <code>hypergesture.apk</code>."],
      },
      {
        title: "Contourner Play Protect",
        body: ["HyperGesture n'est pas disponible sur le Play Store, donc Google ne l'a jamais vu auparavant. Tu pourrais voir l'un de ces messages."],
        dialogs: [
          { name: "Analyse de l'appli recommandée", action: "Appuie sur l'appli Scan." },
          { name: "Envoyer l'appli pour un contrôle de sécurité", action: "Appuie sur « Envoyer » cette fois-ci ou sur « Ne pas envoyer »." },
          {
            name: "L'appli a été bloquée pour protéger ton appareil",
            action:
              "Affiché au Brésil, en Inde et sur certains autres marchés pour les applications proposant un service d'accessibilité. Désactive Play Protect pour pouvoir l'installer. Ouvre le Play Store, appuie sur ta photo de profil, puis sur Play Protect, l'icône en forme de roue dentée des paramètres, et désactive l'option « Analyser les applications avec Play Protect ». Installe HyperGesture, puis réactive l'analyse.",
          },
        ],
      },
      {
        title: "Autoriser les paramètres restreints",
        body: [
          "Android bloque l'accès aux fonctionnalités d'accessibilité pour les applications installées depuis un navigateur tant que tu ne l'as pas autorisé. Essaie d'abord l'étape 4 pour qu'Android affiche cette option.",
          `Puis ${path("Paramètres &gt; Applications &gt; HyperGesture &gt; menu &gt; Autoriser les paramètres restreints")}`,
        ],
      },
      {
        title: "Active-la",
        body: [path("Paramètres &gt; Accessibilité &gt; HyperGesture &gt; activé"), "Ouvre HyperGesture. La première fiche devrait indiquer « Les gestes sont activés ». Essaie de faire un balayage."],
      },
      {
        title: "Sur HyperOS, continue à l'utiliser",
        body: ["Dans la liste des paramètres, appuie sur « Démarrage automatique » et autorise-le. Appuie ensuite sur « Infos sur l'appli », ouvre « Alimentation » et sélectionne « Aucune restriction », ce qui lui permet de fonctionner en arrière-plan."],
      },
      {
        title: "Changer d'appli",
        optional: true,
        body: ["Active le balayage latéral, appuie sur « Autoriser » et autorise l'accès à l'utilisation."],
      },
    ],
  },

  privacy: {
    title: "Confidentialité",
    strips: "Elle ne détecte les gestes que dans de fines bandes situées le long des bords gauche, droit et inférieur.",
    claim: "Le service de navigation gestuelle ne lit jamais ton écran ni ce que tu tapes, et il n'envoie aucune donnée depuis ton téléphone.",
    body: [
      "Les gestes nécessitent un service d'accessibilité, ce qui représente une autorisation importante à accorder. Celui-ci se contente de détecter les touches sur de fines bandes situées le long des bords de l'écran et transforme un balayage en action « Retour », « Accueil », « Applications récentes » ou en passage vers une autre appli.",
      "Lorsque la fonction de basculement entre applications est activée, l'appli enregistre les applications que tu as utilisées au cours des six dernières heures, et cette liste reste en mémoire sur ton téléphone.",
      "L'appli se connecte à Internet uniquement pour vérifier les mises à jour, une fonctionnalité désactivée par défaut jusqu'à ce que tu l'actives. Elle interroge ensuite l'API Releases de GitHub pour obtenir la dernière version, au maximum une fois par jour lorsque tu lances l'appli. Les autorisations INTERNET et REQUEST_INSTALL_PACKAGES ne servent qu'à cette vérification et à l'installation de la mise à jour proposée.",
      "Tout comme l'appli, ce site fonctionne sans pub, sans traceurs et sans compte.",
      `Le code est public sous licence GPL-3.0, et chaque version est compilée à partir de celui-ci. <a href="${links.repo}">Consulte le code source</a>.`,
    ],
  },

  footer: {
    blurb: `Gratuit et open source, développé avec l'aide de <a href="${links.contributors}">ses contributeurs</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Projet",
    source: "Code source",
    releases: "Mises à jour",
    report: "Signaler un problème",
    license: "Licence GPL-3.0-or-later. Pas de traceurs sur ce site.",
    trademarks:
      "Xiaomi, HyperOS et MIUI sont des marques déposées de Xiaomi. HyperGesture n'est pas affilié à Xiaomi. Android est une marque déposée de Google LLC.",
    machine: `Traduit avec DeepL. Les locuteurs natifs sont les bienvenus pour relire ce texte et apporter leur contribution.`,
  },

  notFound: {
    title: "Page introuvable",
    body: "Cette page n'existe pas.",
    back: "Accéder à la page d'accueil d'HyperGesture",
  },
};
