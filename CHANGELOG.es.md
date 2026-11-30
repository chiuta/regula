# Registro de cambios

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · **Español** · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Sin publicar]

## [0.2.1] - 2026-11-20

### Cambiado
- fff-kit 1.8.1: cuando el navegador bloquea el almacenamiento o carece de él (`localStorage`/`sessionStorage` lanzan un error o no existen), la página arranca con un almacenamiento temporal en memoria en lugar de detenerse; los datos no se conservan al cerrar la página.
- fff-kit 1.8.1: la guía que amplía los controles pequeños a 44 px mide ahora también el ancho del cuerpo de la página y del elemento padre, de modo que una fila de botones ya no puede salirse de la pantalla (el grupo se deja intacto cuando la ampliación lo haría demasiado ancho).

## [0.2.0] - 2026-11-17

### Añadido
- Cinco juegos jugables como archivos de datos en `data/games/`: Juego del molino, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhague 11 × 11, simplificado), cada uno con fuentes y notas sobre las decisiones tomadas.
- Un motor de reglas (`src/engine.mjs`) para juegos de dos jugadores en tableros de cuadrícula y de grafo: colocación, pasos, deslizamientos, vuelo, saltos, aproximación y retirada, molinos, captura por custodia y del rey, puntos reservados, reglas de victoria y de tablas; un rival ordenador (minimax con poda alfa–beta).
- Interfaz: un botón con etiqueta para cada punto (ratón, táctil, teclado, lector de pantalla), un tipo de jugador para cada bando, deshacer y rehacer, sugerencia, registro de jugadas, reglas escritas en ocho idiomas a partir de los datos del juego y tu propio juego como JSON (validar, jugar, descargar).
- `schema.json` ampliado (board, pieces, rules, status, names, notes); `docs/moves.md` (el formato) y `docs/tutorial.md` (20 minutos), en inglés y rumano, con un juego de ejemplo probado.
- Pruebas: `node --test` para el motor (números de jugadas calculados a mano), los datos y la documentación; pruebas de navegador en el hub (ocho idiomas, accesibilidad, estado guardado hostil, pantallas pequeñas).
- `src/` y `scripts/build.mjs`: el único `index.html` se construye ahora a partir de las fuentes, y `--check` lo verifica.
- ISSUES_GOOD_FIRST y CODE_OF_CONDUCT traducidos a los ocho idiomas.
- README en inglés, rumano, francés, italiano, español, portugués, alemán y húngaro: secciones de estado y de alcance previsto (derivadas de `ISSUES_GOOD_FIRST.md`).
- Instalable (PWA): `manifest.webmanifest`, `sw.js` y los iconos los genera el kit común (`fff-kit/pwa`); la página funciona sin conexión tras la primera visita por HTTPS.

### Cambiado
- El workflow se ejecuta en Ubuntu 26.04 con Node.js 26 y ejecuta también las pruebas y la comprobación de la compilación.

## [0.1.0] - 2026-11-13

### Añadido
- Esqueleto inicial: estructura, esquema de datos o primeros ejemplos, guías de contribución en ocho idiomas.
