# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

Versio: 0.2.1 · Laste ĝisdatigita: 2026-11-22

🌐 https://regula.chiuta.ro

> Priskribu ajnan tradician tabulludon aŭ kartludon en JSON-dosiero kaj ludu ĝin — unu regulmotoro por ĉiu ludo.

Trade-free: sen spurado, sen reklamoj, sen kontoj, funkcias senrete.

## Stato

Alfa, uzebla: kvin klasikaj ludoj por du ludantoj estas ludeblaj en la unusola `index.html` (malfermu ĝin senrete, sen servilo) kontraŭ la komputilo aŭ alia persono; la reguloj de ĉiu ludo estas skribitaj en ok lingvoj el la samaj datumoj, laŭ kiuj la motoro ludas, kaj vi povas alglui vian propran ludodosieron. La limigoj estas listigitaj sube.

## Kion ĝi faras

- Ludas kvin klasikajn ludojn el datumdosieroj: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhagen 11 × 11, simpligita). Ĉiu havas devenon, indikon pri kiom certaj estas la reguloj, notojn pri la faritaj elektoj kaj fontojn.
- Ĉiu flanko povas esti homo, hazarda ludanto aŭ la komputilo je du niveloj; movoj per muso, tuŝo aŭ klavaro; malfari, refari, helpeto kaj movoprotokolo kopiebla.
- Skribas la regulojn de la elektita ludo en ok lingvoj, generitajn el la samaj datumoj, laŭ kiuj la motoro ludas, tiel ke la teksto kaj la ludo ne povas malkonsenti.
- Via propra ludo: algluu ludon kiel JSON, validigu ĝin per mesaĝoj nomantaj la erarantan kampon, ludu ĝin kaj elŝutu ĝin. Nenio estas alŝutata.
- Interfaco en ok lingvoj, malhela kaj hela temoj, etikedita butono por ĉiu punkto (ekranlegiloj, klavaro), funkcias ekde larĝo de 360 px; sen reto, sen spurado.
- Instalebla kiel aplikaĵo kaj disponebla senrete post la unua vizito kiam servata per HTTPS (service worker konservas la paĝon; nenio alia estas konservata aŭ sendata). Malfermita el elŝutita dosiero ĝi funkcias same, sen instalado.

## Kiel ĝi funkcias

- Unu JSON-dosiero por ludo en `data/games/`, kontrolata de `schema.json`; la formato estas priskribita en `docs/moves.md` kaj la lernilo estas `docs/tutorial.md` (angle kaj rumane).
- `src/engine.mjs` estas la regulmotoro (sen ekrano, sen reto): ĝi kompilas ludon, listigas la laŭregulajn movojn, aplikas ilin, kaj serĉas per minimax kun alfa–beta-fortondado por la komputila kontraŭulo.
- `src/ui.js`, `src/i18n.mjs` kaj `src/app.css` estas la interfaco; `node scripts/build.mjs` konstruas la unusolan `index.html` (`--check` kontrolas ke ĝi kongruas).
- `npm test` ruligas la testojn de la motoro (movonombroj kalkulitaj mane), de la datumdosieroj kaj de la dokumentaro; `python scripts/validate.py` kontrolas la JSON-dosierojn. Evoluigo postulas Node.js 24 aŭ pli novan; la paĝo mem bezonas nur foliumilon kiu konas ES2017.
- `manifest.webmanifest`, `sw.js` kaj la piktogramoj estas produktataj de `node scripts/build.mjs` per la komuna ilaro (`pwa` en `src/app.json`); `--check` kontrolas ankaŭ ilin, kaj `npm test` kontrolas ke la manifesto, la versio de service worker kaj la CSP kongruas kun la paĝo.

## Limigoj, diritaj klare

- La historiaj ludoj estas rekonstruoj: la fontoj estas nekompletaj, kaj la modernaj elektoj estas notitaj por ĉiu ludo. Ĉi tiuj ne estas turnirreguloj.
- Hnefatafl estas simpligita: mankas la kapto per ŝildomuro (shieldwall), la venko per randa fortikaĵo kaj la venko per ĉirkaŭo de ĉiuj defendantoj.
- La komputila kontraŭulo estas mallonga minimax-serĉo (facila: profundo 2; meza: profundo 5 kun nodlimo); ĝi ludas prudente, ne perfekte. La hazarda nivelo moviĝas hazarde.
- Remizoj pro ripeto aŭ pro turnoj sen kapto estas aplikaĵaj konvencioj, notitaj por ĉiu ludo. Kartludoj ankoraŭ ne estas ludeblaj.
- La motoro traktas nur ludojn por du ludantoj sur kradaj aŭ grafeaj tabuloj; ankoraŭ ne ekzistas reguloj por ĵetkuboj, kaŝitaj kartoj aŭ pli da ludantoj.
- Mankas tradiciaj rumanaj ludoj krom Moara (Țintar): iliaj reguloj ne estis kontrolitaj kontraŭ fontoj. Vidu la malfermitajn taskojn.

## Kontribuu en 5 minutoj

1. Forku ĉi tiun deponejon.
2. Kopiu `data/games/example.json` en `data/games/` kaj redaktu ĝin.
3. Ruligu `python scripts/validate.py`.
4. Malfermu pull request — datumaj kontribuoj ne postulas programadon.
5. Por ŝanĝi la motoron aŭ la interfacon, redaktu `src/`, poste ruligu `npm test` kaj `node scripts/build.mjs` (vidu `CONTRIBUTING.md`).

## Bonaj unuaj taskoj

Vidu `ISSUES_GOOD_FIRST.md` por pretaj taskoj.

## Permesilo

Kodo: MIT. Kontribuitaj datumoj: indiku ilian fonton; ili estas eldonitaj sub la sama permesilo krom se la dosiero diras alie.

## Subteno

Se ĉi tiu projekto utilas al vi, vi povas [aĉeti al mi kafon](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuantoj

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Aldonu vin per `@all-contributors please add @you for data` en via pull request.
