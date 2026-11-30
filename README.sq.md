# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versioni: 0.2.1 · Përditësuar së fundi: 2026-11-22

🌐 https://regula.chiuta.ro

> Përshkruaj çdo lojë tradicionale me tabelë ose me letra në një skedar JSON dhe luaje — një motor rregullash për çdo lojë.

Trade-free: pa gjurmim, pa reklama, pa llogari, funksionon pa internet.

## Gjendja

Alfa, e përdorshme: pesë lojëra klasike për dy lojtarë luhen te `index.html` i vetëm (hapeni pa internet, pa server) kundër kompjuterit ose një personi tjetër; rregullat e çdo loje janë shkruar në tetë gjuhë nga të njëjtat të dhëna që luan motori dhe mund të ngjitni skedarin e lojës suaj. Kufizimet janë renditur më poshtë.

## Çfarë bën

- Luan pesë lojëra klasike nga skedarë të dhënash: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhagen 11 × 11, e thjeshtuar). Secila ka origjinën, një shënim se sa të sigurta janë rregullat, shënime për zgjedhjet e bëra dhe burime.
- Çdo palë mund të jetë person, lojtar i rastësishëm ose kompjuteri në dy nivele; lëvizje me mi, me prekje ose me tastierë; zhbëj, ribëj, një ndihmesë dhe një regjistër lëvizjesh që mund ta kopjosh.
- Shkruan rregullat e lojës së zgjedhur në tetë gjuhë, të gjeneruara nga të njëjtat të dhëna që luan motori, kështu që teksti dhe loja nuk mund të ndryshojnë nga njëra-tjetra.
- Loja jote: ngjit një lojë si JSON, vlefteso me mesazhe që emërtojnë fushën e gabuar, luaje dhe shkarkoje. Asgjë nuk ngarkohet.
- Ndërfaqe në tetë gjuhë, tema e errët dhe e çelët, një buton me etiketë për çdo pikë (lexues ekrani, tastierë), funksionon nga gjerësia 360 px; pa rrjet, pa gjurmim.
- Mund të instalohet si aplikacion dhe është i disponueshëm pa internet pas vizitës së parë kur shërbehet me HTTPS (një service worker e ruan faqen; asgjë tjetër nuk ruhet as dërgohet). I hapur nga një skedar i shkarkuar funksionon njësoj, pa instalim.

## Si funksionon

- Një skedar JSON për lojë te `data/games/`, i kontrolluar nga `schema.json`; formati përshkruhet te `docs/moves.md` dhe udhëzuesi është `docs/tutorial.md` (anglisht dhe rumanisht).
- `src/engine.mjs` është motori i rregullave (pa ekran, pa rrjet): e përpilon lojën, rendit lëvizjet e ligjshme, i zbaton dhe kërkon me minimax dhe krasitje alfa–beta për kundërshtarin kompjuter.
- `src/ui.js`, `src/i18n.mjs` dhe `src/app.css` janë ndërfaqja; `node scripts/build.mjs` ndërton `index.html` e vetëm (`--check` verifikon që përputhet).
- `npm test` ekzekuton testet e motorit (numra lëvizjesh të llogaritur me dorë), të skedarëve të të dhënave dhe të dokumentacionit; `python scripts/validate.py` kontrollon skedarët JSON. Zhvillimi kërkon Node.js 24 ose më të ri; vetë faqja kërkon vetëm një shfletues që njeh ES2017.
- `manifest.webmanifest`, `sw.js` dhe ikonat prodhohen nga `node scripts/build.mjs` përmes kitit të përbashkët (`pwa` te `src/app.json`); `--check` i verifikon edhe ato, dhe `npm test` kontrollon që manifesti, versioni i service worker dhe CSP të përputhen me faqen.

## Kufizimet, të thëna hapur

- Lojërat historike janë rindërtime: burimet janë të paplota dhe zgjedhjet moderne shënohen për çdo lojë. Këto nuk janë rregulla turnirësh.
- Hnefatafl është i thjeshtuar: mungojnë kapja me murin e mburojave (shieldwall), fitorja me fortesën e skajit dhe fitorja duke rrethuar të gjithë mbrojtësit.
- Kundërshtari kompjuter është një kërkim i shkurtër minimax (i lehtë: thellësia 2; i mesëm: thellësia 5 me kufi nyjesh); luan arsyeshëm, jo përsosmërisht. Niveli i rastësishëm lëviz sipas rastësisë.
- Barazimet nga përsëritja ose nga radhët pa kapje janë konventa të aplikacionit, të shënuara për çdo lojë. Lojërat me letra nuk mund të luhen ende.
- Motori trajton vetëm lojëra për dy lojtarë në tabela me rrjetë ose grafe; nuk ka ende rregulla për zare, letra të fshehura ose më shumë lojtarë.
- Mungojnë lojërat tradicionale rumune përveç Moara (Țintar): rregullat e tyre nuk u verifikuan me burime. Shih detyrat e hapura.

## Kontribuo në 5 minuta

1. Bëj fork të këtij depoje.
2. Kopjo `data/games/example.json` te `data/games/` dhe redaktoje.
3. Ekzekuto `python scripts/validate.py`.
4. Hap një pull request — kontributet me të dhëna nuk kërkojnë programim.
5. Për të ndryshuar motorin ose ndërfaqen, redakto `src/`, pastaj ekzekuto `npm test` dhe `node scripts/build.mjs` (shih `CONTRIBUTING.md`).

## Çështje të mira për fillim

Shih `ISSUES_GOOD_FIRST.md` për detyra të gatshme.

## Licenca

Kodi: MIT. Të dhënat e kontribuara: tregoni burimin e tyre; ato lëshohen nën të njëjtën licencë, përveçse nëse skedari thotë ndryshe.

## Mbështetje

Nëse ky projekt të vlen, mund të [më qerasësh një kafe](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuuesit

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Shtoje veten me `@all-contributors please add @you for data` në pull request-in tënd.
