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

export const es: Strings = {
  lang: "es",
  dir: "ltr",
  locale: "es-MX",
  home: "/es/",
  title: "HyperGesture: navegación por gestos para HyperOS, con cualquier lanzador",
  description:
    "Aplicación gratuita y de código abierto que recupera los gestos de «Atrás», «Inicio» y «Recientes» en HyperOS cuando usas Nova, Niagara, Lawnchair o cualquier otro lanzador. Funciona sin root, ADB ni computadora.",
  skip: "Ir al contenido",
  brandLabel: "Página de inicio de HyperGesture",
  nav: { label: "Secciones", install: "Instalar", privacy: "Privacidad", github: "GitHub" },
  language: { label: "Idioma", current: "Español" },

  hero: {
    title: "Tu lanzador, tus gestos",
    lede: "HyperOS deja de usar los gestos cuando cambias de lanzador. HyperGesture los recupera sin necesidad de root, ADB ni computadora.",
    download: "Descargar APK",
    downloadFacts: `v${facts.version}, ${formatSize(facts.apkBytes, "es-MX")}, Android ${facts.minAndroid}+`,
    howTo: "Cómo instalarla",
    qrLabel: "Código QR que abre la descarga del APK",
    qrText: "¿Estás en una computadora? Escanea con la cámara de tu celular para abrir la descarga ahí.",
    caption: "Al deslizar hacia un lado, aparece el mismo bulto oscuro y la flecha que en el botón de «Atrás» de HyperOS.",
  },

  gestures: [
    { name: "Atrás", how: "Desliza el dedo desde el borde izquierdo o derecho" },
    { name: "Inicio", how: "Desliza hacia arriba desde el borde inferior" },
    { name: "Aplicaciones recientes", how: "Desliza hacia arriba desde la parte de abajo y mantén presionado" },
    { name: "Aplicación anterior", how: "Desliza hacia la derecha por el borde inferior" },
    { name: "Siguiente app", how: "Desliza hacia la izquierda por el borde inferior" },
    { name: "Circle to Search", how: "Toca y mantén presionado el centro del borde inferior; Google es el asistente predeterminado." },
    { name: "Página de inicio en modo horizontal", how: "Al deslizar hacia arriba por primera vez aparece una pastilla, y al hacerlo por segunda vez en menos de 2 segundos vas a la pantalla de inicio" },
  ],

  facts: {
    version: "Versión",
    size: "Tamaño",
    needs: "Requisitos",
    needsValue: `Android ${facts.minAndroid} o más reciente`,
    license: "Licencia",
    licenseValue: "Gratis, bajo licencia GPL-3.0-or-later",
    cert: "Certificado de firma SHA-256",
    affiliation: "Afiliación",
    affiliationValue: `No está afiliada a Xiaomi. <a href="${links.repo}">Fuente en GitHub</a>`,
  },

  why: {
    title: "HyperOS desactivó tus gestos. Esto los vuelve a activar.",
    big: "HyperOS vincula los gestos de pantalla completa con el lanzador predeterminado. Si cambias a Nova, Niagara o Lawnchair, el teléfono te vuelve a mostrar los tres botones.",
    body: `HyperGesture es una app gratuita y de código abierto que recupera los gestos. Funciona sin root, ADB, Shizuku ni computadora, y también funciona en cualquier teléfono con Android ${facts.minAndroid} o una versión más reciente.`,
    limitsTitle: "Lo que no puede hacer",
    limits:
      "No puede activar la navegación por gestos propia de HyperOS; solo el sistema puede hacerlo. Sí puede abrir la configuración de navegación para que puedas ocultar la barra de tres botones. Si HyperOS restablece el modo de navegación después de reiniciar, la app lo muestra, pero no puede volver a cambiarlo.",
  },

  moves: {
    title: "Gestos de «Atrás», «Inicio» y «Aplicaciones recientes» para HyperOS",
    optional: "Activa el cambio de apps",
    circle: "Activa «Circle to Search»",
    note: "Retira el dedo antes de levantarlo y no pasará nada. Todas las distancias y tiempos de espera se pueden ajustar en la configuración de gestos.",
  },

  install: {
    title: "Instalar",
    intro: "HyperGesture no está en la Play Store, así que Android te hace algunas preguntas adicionales la primera vez. Tarda unos cinco minutos.",
    more: `¿Prefieres las actualizaciones automáticas? <a href="${links.obtainium}">Agregala a Obtainium </a>o revisa todas las versiones en la <a href="${links.releases}">página de lanzamientos</a>. O activa la opción de Actualizaciones dentro de HyperGesture, y la app revisará GitHub en busca de una nueva versión cada vez que la abras, como máximo una vez al día.`,
    optional: "(opcional)",
    steps: [
      {
        title: "Descarga el APK",
        body: ["Toca «Descargar» en tu celular. Si tu navegador te lo pide, permite la instalación de apps desconocidas y luego abre el archivo <code>hypergesture.apk</code>."],
      },
      {
        title: "Cómo pasar Play Protect",
        body: ["HyperGesture no está en la Play Store, así que Google no la ha visto antes. Es posible que veas uno de estos mensajes."],
        dialogs: [
          { name: "Se recomienda escanear la app", action: "Toca la app Scan." },
          { name: "Envía la app para que la revisen en cuanto a seguridad", action: "Toca «Enviar esta vez» o «No enviar»." },
          {
            name: "La app está bloqueada para proteger tu dispositivo",
            action:
              "Aparece en Brasil, India y algunos otros mercados para apps con un servicio de accesibilidad. Desactiva Play Protect para poder instalarla. Abre la Play Store, toca tu foto de perfil, luego Play Protect, el ícono de configuración (en forma de engranaje) y desactiva la opción «Escanear apps con Play Protect». Instala HyperGesture y luego vuelve a activar el escaneo.",
          },
        ],
      },
      {
        title: "Permitir configuraciones restringidas",
        body: [
          "Android bloquea el acceso a las funciones de accesibilidad para las apps instaladas desde un navegador hasta que lo permitas. Intenta primero el paso 4 para que Android te muestre la opción.",
          `Luego ${path("Configuración &gt; Aplicaciones &gt; HyperGesture &gt; menú &gt; Permitir configuraciones restringidas")}`,
        ],
      },
      {
        title: "Actívala",
        body: [path("Configuración &gt; Accesibilidad &gt; HyperGesture &gt; activar"), "Abre HyperGesture. La primera tarjeta debería decir «Los gestos están activados». Intenta deslizar el dedo."],
      },
      {
        title: "En HyperOS, manténla en funcionamiento",
        body: ["En la lista de configuración, toca “Inicio automático” y permítelo. Luego toca “Información de la app”, abre “Energía” y elige “Sin restricciones”, lo que permite que se ejecute en segundo plano."],
      },
      {
        title: "Cambiar de app",
        optional: true,
        body: ["Activa el deslizamiento lateral, toca «Aceptar» y permite el acceso a «Uso»."],
      },
    ],
  },

  privacy: {
    title: "Privacidad",
    strips: "Solo detecta gestos en unas franjas delgadas a lo largo de los bordes izquierdo, derecho e inferior.",
    claim: "El servicio de gestos nunca lee tu pantalla ni lo que escribes, y no envía nada desde tu celular.",
    body: [
      "Los gestos necesitan un servicio de accesibilidad, lo cual es algo importante que debes habilitar. Esta app solo detecta toques en franjas delgadas a lo largo de los bordes de la pantalla y convierte un deslizamiento en «Atrás», «Inicio», «Recientes» o un cambio a otra app.",
      "Cuando la función de cambio de apps está activada, la app registra qué apps usaste en las últimas seis horas, y esa lista se guarda en la memoria de tu celular.",
      "La app solo se conecta a Internet para verificar si hay actualizaciones, una función que está desactivada hasta que la activas. Luego consulta la API de lanzamientos de GitHub para ver la última versión, como máximo una vez al día cuando abres la app. Los permisos INTERNET y REQUEST_INSTALL_PACKAGES solo se usan para esa verificación y para la actualización que te ofrece instalar.",
      "Al igual que la app, este sitio web funciona sin anuncios, sin rastreadores y sin necesidad de una cuenta.",
      `El código es público bajo la licencia GPL-3.0, y cada versión se compila a partir de él. <a href="${links.repo}">Lee el código fuente</a>.`,
    ],
  },

  footer: {
    blurb: `Gratis y de código abierto, desarrollada con la ayuda de <a href="${links.contributors}">sus colaboradores</a>. <a href="mailto:me@h3nc4.com">me@h3nc4.com</a>`,
    project: "Proyecto",
    source: "Código fuente",
    releases: "Lanzamientos",
    report: "Reportar un problema",
    license: "Licencia GPL-3.0-or-later No hay rastreadores en este sitio.",
    trademarks:
      "Xiaomi, HyperOS y MIUI son marcas registradas de Xiaomi. HyperGesture no está afiliado a Xiaomi. Android es una marca registrada de Google LLC.",
    machine: `Traducido con DeepL. Si eres hablante nativo, te invitamos a revisarlo y a colaborar.`,
  },

  notFound: {
    title: "Página no encontrada",
    body: "Esta página no existe.",
    back: "Ve a la página de inicio de HyperGesture",
  },
};
