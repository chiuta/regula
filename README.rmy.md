# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versia: 0.2.1 · Palutno nevarimos: 22 novembre 2026

🌐 https://regula.chiuta.ro

> Ramo sako traditionalno xelimos pe tabla vaj e kartenca ando jekh JSON file thaj xel les — jekh motor e regulengo vaš sa e xelimata.

Bi bikinipasko: bi dikhipasko, bi reklame, bi contura, kerel buti bi internetosko.

## Pozicia

Alfa, ka xasnil: panj klasiko xelimata e duje manušengo si te xelen ando jekh `index.html` (putres les bi internetosko, bi server) kontra e kompjuteri vaj kontra aver manuš; e regule sakone xelimaskere si ramome ando oxto čhiba andar e leke datura save xelel o motor, thaj šaj ćhivesa o đi xelimaskoro file. E limite si ramome tele.

## So kerel

- Xelel panj klasiko xelimata andar datura files: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhagen 11 × 11, simplificat). Sakone si leskoro iesipe, jekh ramomipe sar sigurne si e regule, ramomipa pala e alosarde, thaj izvora.
- Sako rig šaj ovel manuš, jekh xelimasko randomo vaj o kompjuteri pe duj nivelurja; nakhavipe e mausesa, e angustesa vaj e tastierasa; palal, anglal, jekh ćhutipe, thaj jekh lil e nakhavipengo save šaj te kopiis.
- Ramol e regule e alosardo xelimaskoro ando oxto čhiba, kerde andar e leke datura save xelel o motor, aj gasavar o lil thaj o xelimos našti te na avel jekh.
- Ćiro xelimos: ćhiv jekh xelimos sar JSON, verifikin les e mesajenca save sikaven o sphalimo pole, xel les thaj descarkin les. Ništo na ćhivel pe internet.
- Interfața ando oxto čhiba, kalo thaj parno tema, jekh buton e anavesa sakone punktoske (ekrani-čititorja, tastiera), kerel buti katar 360 px phare; bi rețea, bi dikhipasko.
- Šaj instalin les sar aplikacia thaj si ando offline palal o paluno dikhipe kana si dino pe HTTPS (jekh service worker rakhel e pagina; ništo aver na rakhelpe vaj na bičhalelpe). Putrime andar jekh descarkime file, kerel buti sar, bi instalacia.

## Sar kerel buti

- Jekh JSON file pe xelimos ande `data/games/`, verifikime katar `schema.json`; o formatu si ramome ando `docs/moves.md` thaj o tutorial si `docs/tutorial.md` (anglikano thaj romanikano).
- `src/engine.mjs` si o motor e regulengo (bi ekrani, bi rețea): kompilil jekh xelimos, ramol e nakhavipa save si dozvolime, xasnil len, thaj rodel e minimax thaj alpha–beta pruning e kompjuterosko protivnikoske.
- `src/ui.js`, `src/i18n.mjs` thaj `src/app.css` si e interfața; `node scripts/build.mjs` kerel o jekh `index.html` (`--check` verifikil kaj si jekh).
- `npm test` xelel e testurja e motoreskere (o numere e nakhavipengere kerde le vastesa), e datura files thaj e dokumentacia; `python scripts/validate.py` verifikil e JSON files. E dezvoltarde trubul Node.js 24 vaj maj nevo; e pagina korkori trubul numa jekh browser save džanel ES2017.
- `manifest.webmanifest`, `sw.js` thaj e ikonurja si kerde katar `node scripts/build.mjs` pal o kit save si kodolestar (`pwa` ande `src/app.json`); `--check` verifikil len, thaj `npm test` verifikil kaj o manifest, e versia e service worker thaj o CSP si sago e paginasa.

## Limite, phende putardes

- E istorikane xelimata si rekonstrukcie: e izvora si na kompletne, thaj e modernune alosarde si ramome pe sako xelimos. Kadala na si turniraskere regule.
- Hnefatafl si simplificat: naj o shieldwall capture, o phagipe andar o fort ando kraj thaj o phagipe kana gherisaren sa e ankerne.
- O kompjuterosko protivniko si jekh cikno rodipe minimax (lokho: adančimea 2; maškarutno: adančimea 5 e limitasa e nodurengere); xelel lačhes, na perfekt. O randomo nivelo nakhavel sar avel.
- E egale xelimata pala repetipe vaj pala o nakhavipa bi lipe si konvencie e aplikaciakere, ramome pe sako xelimos. E kartengere xelimata na šaj te xelen ake.
- O motor kerel buti numa e xelimenca e duje manušengere pe tabli e griđenca vaj e grafurjenca; naj ake regule e zarenge, e garudo kartenge vaj maj but xelimaske.
- E purane romane xelimata avere sar Moara (Țintar) naj: lengere regule na si verifikime e izvorenca. Dikh e putarde taske.

## Kontribuin ande 5 minute

1. Kher fork e kale repozitoriesa.
2. Kopiin `data/games/example.json` ande `data/games/` thaj pharuv les.
3. Xel `python scripts/validate.py`.
4. Putr jekh pull request — e kontribucie e datenge na trubun programipe.
5. Te pharuves o motor vaj e interfața, pharuv `src/`, tegani xel `npm test` thaj `node scripts/build.mjs` (dikh `CONTRIBUTING.md`).

## Lače primo taske

Dikh `ISSUES_GOOD_FIRST.md` vaš e taske save si gata.

## Licenca

Kod: MIT. Kontribuime datura: phen o izvor; si lime ar e ista licencasa, ako o file na phenel avre.

## Sprijin

Te si kado projekt xasnito, šaj [te kines mange jekh kafe](https://buymeacoffee.com/echo.of.the.strings).

## Kontribuitorja

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Ćhiv tut `@all-contributors please add @you for data` ando ćiro pull request.
