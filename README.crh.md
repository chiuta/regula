# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versiya: 0.2.1 · Soñki yañıruv: 2026-11-22

🌐 https://regula.chiuta.ro

> Er bir an'aneviy tahta oyunını yaki qart oyunını JSON faylında tarif etiñiz ve oynañız — er oyun içün bir qaide mexanizmi.

Trade-free: taqipsiz, reklamsız, hesapsız, internetsiz çalışa.

## Vaziyet

Alfa, qullanuvğa yarağan: eki oyuncılı beş klassik oyun yekâne `index.html` faylında oynala (onı internetsiz, serversiz açıñız) — kompyuterge yaki başqa bir adamğa qarşı; er oyunnıñ qaideleri oyun mexanizmi oynağan aynı malümattan sekiz tilde yazıla, ve öz oyun faylıñıznı yapıştıra bilesiñiz. Sıñırlar aşağıda sanalğan.

## Ne yapa

- Beş klassik oyunnı malümat fayllarından oynata: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhagen 11 × 11, sadeleştirilgen). Er birinde menşe, qaidelerniñ ne qadar aniq olğanı aqqında añlatma, yapılğan saylavlar aqqında qayd ve menbalar bar.
- Er taraf bir adam, tesadüfiy oyuncı yaki eki seviyeli kompyuter ola bile; yürüşler sıçan, toqunuv yaki klaviatura ile yapıla; keri almaq, qaytarmaq, bir ipucu ve kopiyalay bilgen yürüşler yazması bar.
- Saylanğan oyunnıñ qaidelerini oyun mexanizmi oynağan aynı malümattan sekiz tilde yaza; şuña köre metin ile oyun bir-birine qarşı ola bilmey.
- Öz oyunıñız: oyunnı JSON olaraq yapıştırıñız, hatalı yerni atağan mesajlar ile tekşeriñiz, oynañız ve endirip alıñız. İç bir şey yibermey.
- Sekiz tilde interfeys, qara ve açıq temalar, er noqta içün yaftalı bir dögme (ekran oquvcıları, klaviatura), 360 px enden başlap çalışa; ağ yoq, taqip yoq.
- Programma kibi qurula ve HTTPS ile berilgende ilk ziyaretten soñ internetsiz de açıla (service worker sayfanı saqlay; başqa iç bir şey saqlanmay yaki yibermey). Endirilgen fayldan açılğanda qurulmadan aynı şekilde çalışa.

## Nasıl çalışa

- Er oyun içün `data/games/` içinde bir JSON fayl bar; `schema.json` ile tekşerile; format `docs/moves.md` içinde tarif etilgen, qullanma ise `docs/tutorial.md` (inglizce ve romence).
- `src/engine.mjs` qaide mexanizmidir (ekransız, ağsız): oyunnı kompilâ ete, mümkün olğan yürüşlerni sanay, olarnı tatbiq ete ve kompyuter reqibi içün minimaks ile alfa–beta kesmesi ile qıdıra.
- `src/ui.js`, `src/i18n.mjs` ve `src/app.css` interfeystir; `node scripts/build.mjs` yekâne `index.html` faylını yığa (`--check` onıñ uyğun kelgenini tekşere).
- `npm test` mexanizmniñ testlerini (qolnen esaplanğan yürüş sanları), malümat fayllarını ve vesiqalarnı çalıştıra; `python scripts/validate.py` JSON fayllarını tekşere. İnkişaf içün Node.js 24 yaki daa yañısı kerek; sayfanıñ özüne ise tek ES2017 bilgen brauzer kerek.
- `manifest.webmanifest`, `sw.js` ve ikonlar `node scripts/build.mjs` tarafından ortaq kit (`src/app.json` içindeki `pwa`) vastasınen yapıla; `--check` olarnı da tekşere, `npm test` ise manifestniñ, service worker versiyasınıñ ve CSPniñ sayfağa uyğun kelgenini tekşere.

## Sıñırlar, açıq-saçıq

- Tarihiy oyunlar yañıdan qurulışlardır: menbalar tamam degil, ve er oyun içün zamanaviy saylavlar qayd etilgen. Bular turnir qaideleri degil.
- Hnefatafl sadeleştirilgen: qalqan duvarı ile almaq, kenardaki qale ile yeñmek ve bütün müdafaacılarnı quşatıp yeñmek yoq.
- Kompyuter reqibi qısqa bir minimaks qıdırışıdır (añsat: derinlik 2; orta: derinlik 5 ve düğüm sıñırı ile); aqıllı oynay, mükemmel degil. Tesadüfiy seviye tesadüfen yürey.
- Tekrarlav ile yaki almasız yürüşlerle çıqqan beraberlik programma qaideleridir, er oyun içün qayd etilgen. Qart oyunları daa oynalmay.
- Mexanizm tek ızgara yaki graf tahtalarındaki eki oyuncılı oyunlarnı işley; zar, gizli qartlar yaki daa çoq oyuncı içün qaideler daa yoq.
- Moara (Țintar) bilen tış an'aneviy rumen oyunları yoq: olarnıñ qaideleri menbalar boyunca tekşerilmedi. Açıq vazifelerge baqıñız.

## 5 daqiqada yardım

1. Bu repozitoriyni fork etiñiz.
2. `data/games/example.json` faylını `data/games/` içine kopiyalañız ve tüzetiñiz.
3. `python scripts/validate.py` çalıştırıñız.
4. Pull request açıñız — malümat ülüşi içün programmalav kerek degil.
5. Mexanizmni yaki interfeysni deñiştirmek içün `src/` tüzetiñiz, soñra `npm test` ve `node scripts/build.mjs` çalıştırıñız (qarañ: `CONTRIBUTING.md`).

## Başlamaq içün añsat işler

Azır işler içün `ISSUES_GOOD_FIRST.md` faylına baqıñız.

## Litsenziya

Kod: Apache-2.0. Ülüş olaraq berilgen malümat: menbasını kösteriñiz; fayl başqasını aytmasa, aynı litsenziya altında berile.

## Destek

Bu proyekt fayda berse, [maña qave alıp bere bilesiñiz](https://buymeacoffee.com/echo.of.the.strings).

## Qatılğanlar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Özüñizni ilâve etmek içün pull request'iñizde `@all-contributors please add @you for data` yazıñız.
