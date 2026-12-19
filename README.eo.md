# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versio: 0.2.1 · Laste ĝisdatigita: 2026-11-22

🌐 https://regula.chiuta.ro

> Priskribu ajnan tradician tabulludon aŭ kartludon en dosiero JSON kaj ludu ĝin — unu regulmotoro por ĉiu ludo.

Trade-free: sen spurado, sen reklamoj, sen kontoj, funkcias senrete.

## Stato

Alfa, uzebla: kvin klasikaj ludoj por du ludantoj ludeblas en la sola dosiero `index.html` (malfermu ĝin senrete, sen servilo) kontraŭ la komputilo aŭ alia homo; la reguloj de ĉiu ludo estas skribitaj en ok lingvoj el la samaj datumoj, kiujn la motoro ludas, kaj vi povas alglui vian propran ludan dosieron. La limoj listiĝas sube.

## Kion ĝi faras

- Ĝi ludas kvin klasikajn ludojn el datumdosieroj: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhago 11 × 11, simpligita). Ĉiu havas devenon, deklaron pri tio kiom certaj la reguloj estas, notojn pri la faritaj elektoj kaj fontojn.
- Ĉiu flanko povas esti homo, hazarda ludanto aŭ la komputilo en du niveloj; movoj per muso, tuŝo aŭ klavaro; malfaro, refaro, sugesto kaj movolisto, kiun vi povas kopii.
- Ĝi skribas la regulojn de la elektita ludo en ok lingvoj, generitaj el la samaj datumoj, kiujn la motoro ludas, tiel ke la teksto kaj la ludo ne povas kontraŭdiri unu la alian.
- Via propra ludo: algluu ludon kiel JSON, validigu ĝin per mesaĝoj, kiuj nomas la malĝustan kampon, ludu ĝin kaj elŝutu ĝin. Nenio estas alŝutata.
- Interfaco en ok lingvoj, malhela kaj hela temoj, etikedita butono por ĉiu punkto (ekranlegiloj, klavaro), funkcias ekde larĝo 360 px; sen reto, sen spurado.
- Instaleblas kiel aplikaĵo kaj disponeblas senrete post la unua vizito, kiam servata per HTTPS (service worker konservas la paĝon; nenio alia estas konservata aŭ sendata). Malfermite el elŝutita dosiero, ĝi funkcias same, sen instalo.

## Kiel ĝi funkcias

- Unu dosiero JSON por ĉiu ludo en `data/games/`, kontrolata de `schema.json`; la formato estas priskribita en `docs/moves.md` kaj la lernilo estas `docs/tutorial.md` (angle kaj rumane).
- `src/engine.mjs` estas la regulmotoro (sen ekrano, sen reto): ĝi kompilas ludon, listigas la laŭregulajn movojn, aplikas ilin kaj serĉas per minimaks kun alfa–beta-tondado por la komputila kontraŭulo.
- `src/ui.js`, `src/i18n.mjs` kaj `src/app.css` estas la interfaco; `node scripts/build.mjs` konstruas la solan `index.html` (`--check` kontrolas, ke ĝi kongruas).
- `npm test` lanĉas la testojn de la motoro (nombroj de movoj kalkulitaj mane), de la datumdosieroj kaj de la dokumentaro; `python scripts/validate.py` kontrolas la dosierojn JSON. Disvolvado postulas Node.js 24 aŭ pli novan; la paĝo mem bezonas nur retumilon, kiu konas ES2017.
- `manifest.webmanifest`, `sw.js` kaj la bildsimboloj estas produktataj de `node scripts/build.mjs` per la komuna ilaro (`pwa` en `src/app.json`); `--check` kontrolas ankaŭ ilin, kaj `npm test` kontrolas, ke la manifesto, la versio de service worker kaj la CSP kongruas kun la paĝo.

## Limoj, diritaj sincere

- La historiaj ludoj estas rekonstruoj: la fontoj estas nekompletaj, kaj la modernaj elektoj estas notitaj por ĉiu ludo. Tio ne estas turniraj reguloj.
- Hnefatafl estas simpligita: mankas la kapto per ŝildomuro, la venko per randa fortikaĵo kaj la venko per ĉirkaŭo de ĉiuj defendantoj.
- La komputila kontraŭulo estas mallonga serĉo per minimaks (facila: profundo 2; meza: profundo 5 kun nodlimo); ĝi ludas prudente, ne perfekte. La hazarda nivelo movas hazarde.
- Remizoj pro ripeto aŭ pro movoj sen kapto estas konvencioj de la aplikaĵo, notitaj por ĉiu ludo. Kartludoj ankoraŭ ne ludeblas.
- La motoro traktas nur ludojn por du ludantoj sur tabuloj kun krado aŭ grafeo; ankoraŭ ne ekzistas reguloj por ĵetkuboj, kaŝitaj kartoj aŭ pli da ludantoj.
- Mankas tradiciaj rumanaj ludoj krom Moara (Țintar): iliaj reguloj ne estis kontrolitaj laŭ fontoj. Vidu la malfermitajn taskojn.

## Kontribuo en 5 minutoj

1. Forku ĉi tiun deponejon.
2. Kopiu `data/games/example.json` en `data/games/` kaj redaktu ĝin.
3. Lanĉu `python scripts/validate.py`.
4. Malfermu pull request — datumaj kontribuoj ne postulas programadon.
5. Por ŝanĝi la motoron aŭ la interfacon, redaktu `src/`, poste lanĉu `npm test` kaj `node scripts/build.mjs` (vidu `CONTRIBUTING.md`).

## Bonaj unuaj taskoj

Vidu `ISSUES_GOOD_FIRST.md` por pretaj taskoj.

## Licenco

Kodo: Apache-2.0. Kontribuitaj datumoj: indiku ilian fonton; ili estas publikigitaj sub la sama licenco, krom se la dosiero diras alie.

## Subteno

Se ĉi tiu projekto utilas al vi, vi povas [aĉeti kafon por mi](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuintoj

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Aldonu vin skribante `@all-contributors please add @you for data` en via pull request.
