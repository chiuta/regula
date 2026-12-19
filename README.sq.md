# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versioni: 0.2.1 · Përditësuar së fundi: 2026-11-22

🌐 https://regula.chiuta.ro

> Përshkruani çdo lojë tradicionale me tabelë ose me letra në një skedar JSON dhe luajeni — një motor rregullash për çdo lojë.

Trade-free: pa gjurmim, pa reklama, pa llogari, funksionon pa internet.

## Gjendja

Alfa, e përdorshme: pesë lojëra klasike për dy lojtarë luhen në skedarin e vetëm `index.html` (hapeni pa internet, pa server) kundër kompjuterit ose një personi tjetër; rregullat e çdo loje janë shkruar në tetë gjuhë nga të njëjtat të dhëna që luan motori, dhe mund të ngjitni skedarin tuaj të lojës. Kufizimet janë renditur më poshtë.

## Çfarë bën

- Luan pesë lojëra klasike nga skedarë të dhënash: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhagë 11 × 11, e thjeshtuar). Secila ka një origjinë, një deklaratë se sa të sigurta janë rregullat, shënime për zgjedhjet e bëra dhe burime.
- Çdo palë mund të jetë një person, një lojtar i rastësishëm ose kompjuteri në dy nivele; lëvizje me mi, me prekje ose me tastierë; zhbërje, ribërje, një sugjerim dhe një regjistër lëvizjesh që mund ta kopjoni.
- Shkruan rregullat e lojës së zgjedhur në tetë gjuhë, të gjeneruara nga të njëjtat të dhëna që luan motori, kështu që teksti dhe loja nuk mund të kundërshtojnë njëra-tjetrën.
- Loja juaj: ngjitni një lojë si JSON, validojeni me mesazhe që emërtojnë fushën e gabuar, luajeni dhe shkarkojeni. Asgjë nuk ngarkohet.
- Ndërfaqe në tetë gjuhë, tema të errëta dhe të çelëta, një buton i etiketuar për çdo pikë (lexues ekrani, tastierë), funksionon nga gjerësia 360 px; pa rrjet, pa gjurmim.
- Mund të instalohet si aplikacion dhe është i disponueshëm pa internet pas vizitës së parë kur shërbehet përmes HTTPS (një service worker e ruan faqen; asgjë tjetër nuk ruhet e nuk dërgohet). Kur hapet nga një skedar i shkarkuar, funksionon njësoj, pa instalim.

## Si funksionon

- Një skedar JSON për çdo lojë në `data/games/`, i kontrolluar nga `schema.json`; formati përshkruhet në `docs/moves.md` dhe udhëzuesi është `docs/tutorial.md` (në anglisht dhe rumanisht).
- `src/engine.mjs` është motori i rregullave (pa ekran, pa rrjet): kompilon një lojë, rendit lëvizjet e ligjshme, i zbaton dhe kërkon me minimaks dhe krasitje alfa–beta për kundërshtarin kompjuter.
- `src/ui.js`, `src/i18n.mjs` dhe `src/app.css` janë ndërfaqja; `node scripts/build.mjs` ndërton skedarin e vetëm `index.html` (`--check` verifikon që përputhet).
- `npm test` ekzekuton testet e motorit (numra lëvizjesh të llogaritur me dorë), të skedarëve të të dhënave dhe të dokumentacionit; `python scripts/validate.py` kontrollon skedarët JSON. Zhvillimi kërkon Node.js 24 ose më të ri; vetë faqja ka nevojë vetëm për një shfletues që njeh ES2017.
- `manifest.webmanifest`, `sw.js` dhe ikonat prodhohen nga `node scripts/build.mjs` përmes kitit të përbashkët (`pwa` në `src/app.json`); `--check` i verifikon edhe ato, dhe `npm test` kontrollon që manifesti, versioni i service worker dhe CSP të përputhen me faqen.

## Kufizimet, të thëna hapur

- Lojërat historike janë rindërtime: burimet janë të paplota dhe zgjedhjet moderne shënohen për çdo lojë. Këto nuk janë rregulla turneu.
- Hnefatafl është i thjeshtuar: mungojnë kapja me murin e mburojave, fitorja me fortesë në skaj dhe fitorja duke rrethuar të gjithë mbrojtësit.
- Kundërshtari kompjuter është një kërkim i shkurtër minimaks (i lehtë: thellësia 2; i mesëm: thellësia 5 me kufi nyjesh); luan arsyeshëm, jo përsosmërisht. Niveli i rastësishëm lëviz rastësisht.
- Barazimet nga përsëritja ose nga lëvizjet pa kapje janë konventa të aplikacionit, të shënuara për çdo lojë. Lojërat me letra nuk mund të luhen ende.
- Motori trajton vetëm lojëra për dy lojtarë në tabela me rrjetë ose graf; ende nuk ka rregulla për zare, letra të fshehura ose më shumë lojtarë.
- Mungojnë lojërat tradicionale rumune përveç Moara (Țintar): rregullat e tyre nuk u verifikuan me burime. Shihni detyrat e hapura.

## Kontribut për 5 minuta

1. Bëni fork këtë repozitor.
2. Kopjoni `data/games/example.json` te `data/games/` dhe redaktojeni.
3. Ekzekutoni `python scripts/validate.py`.
4. Hapni një pull request — kontributet me të dhëna nuk kërkojnë programim.
5. Për të ndryshuar motorin ose ndërfaqen, redaktoni `src/`, pastaj ekzekutoni `npm test` dhe `node scripts/build.mjs` (shihni `CONTRIBUTING.md`).

## Detyra të mira për fillim

Shihni `ISSUES_GOOD_FIRST.md` për detyra të gatshme.

## Licenca

Kodi: Apache-2.0. Të dhënat e kontribuara: tregoni burimin e tyre; ato lëshohen nën të njëjtën licencë, përveç nëse skedari thotë ndryshe.

## Mbështetja

Nëse ky projekt është i dobishëm, mund [të më blini një kafe](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuuesit

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Shtoni veten duke shkruar `@all-contributors please add @you for data` në pull request-in tuaj.
