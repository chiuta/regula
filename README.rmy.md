# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versija: 0.2.1 · Agorutno nevjaripen: 2026-11-22

🌐 https://regula.chiuta.ro

> Ramos sako tradicionalo khelipen pe tabla vaj pe lila ande jekh JSON fajlo thaj khel les — jekh motoro e regulengo vaš sako khelipen.

Trade-free: bi dikhimasko pala tute, bi reklamengo, bi konto, kerel buti bi internet.

## Sar si akana

Alfa, xasnalo: pandž klasika khelimata vaš duj khelne šaj khelen pes ande jekh `index.html` fajlo (putar les bi internet, bi server) kontra o kompjuteri vaj kontra aver manuš; e regule vaš sako khelipen si ramome ande oxto čhiba katar e isto date save khelel o motoro, thaj šaj ćhuves tiro korkoro fajlo vaš khelipen. E limite si ramome tele.

## So kerel

- Khelel pandž klasika khelimata katar e fajla e datengere: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhaga 11 × 11, simplifikime). Sakone si la origina, jekh phenipen sar siguro si e regule, nota pe e alosarimata kerde thaj e sursi.
- Sako rig šaj avel jekh manuš, jekh khelno e šansosko vaj o kompjuteri pe duj nivelura; miškimata e mausiha, e angustenca vaj e tastaturaha; anulisaripen, palpale, jekh sfato thaj jekh lekhipen e miškimengo so šaj kopiis.
- Ramol e regule e alosarde khelipnaskere ande oxto čhiba, kerde katar e isto date save khelel o motoro, kade o lekhipen thaj o khelipen našti si len aver regule.
- Tiro korkoro khelipen: ćhuv jekh khelipen sar JSON, verifikisar les e mesajenca save phenen savo than si le doša, khel les thaj salvisar les. Khanči či bičhalel pes.
- Interfejso ande oxto čhiba, tema kali thaj parni, jekh buton e anavesa vaš sako punkto (e ginavne e ekranosko, e tastatura), kerel buti katar 360 px phanipen; bi internet, bi dikhipen pala tute.
- Šaj instalil pes sar aplikacija thaj si bi internet palal e anglutni dikhipen kana si dino prin HTTPS (jekh service worker xarel e pagina; khanči aver či ćhuvel pes thaj či bičhalel pes). Kana putrel pes katar jekh fajlo salvisardo, kerel buti sa kade, bi instalaripen.

## Sar kerel buti

- Jekh JSON fajlo vaš sako khelipen ande `data/games/`, verifikime katar `schema.json`; o format si ramome ande `docs/moves.md` thaj o tutorialo si `docs/tutorial.md` (ande anglikani thaj rumunikani čhib).
- `src/engine.mjs` si o motoro e regulengo (bi ekrano, bi internet): kompilil jekh khelipen, ramol e miškimata so si ačhe, kerel len thaj rodel e kompjuteriske kontrane le minimax thaj le alfa–beta ćhinipnaha.
- `src/ui.js`, `src/i18n.mjs` thaj `src/app.css` si o interfejso; `node scripts/build.mjs` kerel o jekh `index.html` (`--check` verifikil kaj si sar trubul).
- `npm test` startil e testura e motoroskere (e numera e miškimengere ginde vastenca), e fajlengere e datengere thaj e dokumentaciake; `python scripts/validate.py` verifikil e JSON fajla. O kerdo trubul Node.js 24 vaj maj nevo; e pagina korkori trubul numa jekh brauzero kaj džanel ES2017.
- `manifest.webmanifest`, `sw.js` thaj e ikone kerde si katar `node scripts/build.mjs` prin o kit e khetano (`pwa` ande `src/app.json`); `--check` verifikil len vi len, thaj `npm test` verifikil kaj o manifesto, e versija e service worker thaj e CSP si sar e pagina.

## Limite, phende čačes

- E istorikane khelimata si rekonstrukcii: e sursi si na kompletne, thaj e modernane alosarimata si ramome pe sako khelipen. Naj regule vaš turniri.
- O Hnefatafl si simplifikime: naj le o lipen e štitengere zidosa, e viktorija e fortosa ko kraj thaj e viktorija sar phandes sa e aparatores.
- O kompjuteri sar kontrano si jekh harni rodipen minimax (lokho: dubina 2; maškaruno: dubina 5 e limitosa e nodurengi); khelel maj lačhes, na ideal. O nivelo e šansosko miškel pes sar avel.
- E remije prin repeticija vaj prin miškimata bi lipen si konvencii e aplikaciaqe, ramome pe sako khelipen. E khelimata e lilengere našti khelen pes inke.
- O motoro kerel buti numa e khelimatenca vaš duj khelne pe tabli e grilosa vaj grafosa; naj inke regule vaš zaria, garude lila vaj maj but khelne.
- Naj e aver rumunikane tradicionale khelimata, avri katar Moara (Țintar): lengere regule či sas verifikime pe sursi. Dikh e putarde butja.

## Pomožipen ande 5 minute

1. Kher jekh fork le kale repozitoriesqo.
2. Kopiis `data/games/example.json` ande `data/games/` thaj paruv les.
3. Startisar `python scripts/validate.py`.
4. Putar jekh pull request — e date na trubun programipen.
5. Te paruves o motoro vaj o interfejso, paruv `src/`, pale startisar `npm test` thaj `node scripts/build.mjs` (dikh `CONTRIBUTING.md`).

## Lačhe angluna butja

Dikh `ISSUES_GOOD_FIRST.md` vaš butja gata-kerde.

## Licenca

Kodo: Apache-2.0. E date so aven dine: phen la sursa; si dine avri tela e isti licenca, ako o fajlo na phenel aver.

## Sprijin

Te kado projekto si xasnalo, šaj [te kines mange jekh kafa](https://buymeacoffee.com/echo.of.the.strings).

## Kontributora

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Ćhuv tut korkoro le `@all-contributors please add @you for data` ande tiro pull request.
