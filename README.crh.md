# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versiya: 0.2.1 · Soñki yañartma: 2026 senesi 22 noyabr

🌐 https://regula.chiuta.ro

> Er bir an'aneviy stol yaki kart oyununı JSON dosyasında tasvir etiñiz ve oynañız — bütün oyunlar içün bir qaide motorı.

Ticaretsiz: közetüv yoq, reklama yoq, hesap yoq, oflayn çalışa.

## Vaziyet

Alfa, qullanuvğa yarar: eki kişilik beş klassik oyun yekâne `index.html` içinde bilgisayarğa yaki başqa bir adamğa qarşı oynalabilir (oflayn açıñız, server kerek degil); er oyunnıñ qaideleri motor oynağan ayni malümattan sekiz tilde yazılğandır ve öz oyun dosyañıznı yapıştıra bilesiñiz. Çeklemeler aşağıda kösterilgen.

## Ne yapa

- Malümat dosyalarından beş klassik oyunnı oynata: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopengagen 11 × 11, sadeleştirilgen). Er birinin kelip çıqışı, qaidelerniñ ne qadar kesin olğanına dair añlatma, yapılğan saylavlarğa ait notlar ve menbaları bar.
- Er taraf bir adam, tesadüfiy oyuncı yaki eki seviyeli bilgisayar ola bile; sıçqan, tokunuv yaki klaviatura ile areket; keri alıv, tekrarlav, ipucı ve kopiyalay bilecek areket jurnalı.
- Saylanğan oyunnıñ qaidelerini motor oynağan ayni malümattan yaratılğan sekiz tilde yaza; boylece metin ile oyun biri-biri ile zıt kele bilmez.
- Öz oyunıñız: oyunnı JSON olaraq yapıştırıñız, yañlış sahanı köstergen mesajlar ile tasdıqlañız, oynañız ve endiriñiz. Hiç bir şey yüklenmey.
- Sekiz tilde interfeys, qara ve yaruq temalar, er nöqta içün etiketli düyme (ekran oquyıcıları, klaviatura), 360 px enden başlap çalışa; şebeke yoq, közetüv yoq.
- Ilova olaraq quruluşı mümkün ve HTTPS vasıtasınen berilgende ilk ziyaretten soñra oflayn mevcut ola (service worker saifeni saqlay; başqa bir şey saqlanmay yaki yollanmay). Endirilgen dosyadan açılğanda da ayni şekilde, quruluşsız çalışa.

## Nasıl çalışa

- `data/games/` içinde er oyun içün bir JSON dosyası, `schema.json` ile teşkerile; format `docs/moves.md` içinde tasvir etile, ögretici ise `docs/tutorial.md` dosyasıdır (inglizce ve romence).
- `src/engine.mjs` qaide motorıdır (ekran yoq, şebeke yoq): oyunnı tertipley, yasal areketlerni cedvelge çıqara, tatbiq ete ve bilgisayar reqibi içün alfa–beta kesmeli minimaks ile araştıra.
- `src/ui.js`, `src/i18n.mjs` ve `src/app.css` interfeystir; `node scripts/build.mjs` yekâne `index.html` dosyasını quraştıra (`--check` kelişkenini tasdıqlay).
- `npm test` motornıñ (qol ile esaplanğan areket sayıları), malümat dosyalarınıñ ve vesiqalarnıñ testlerini çalıştıra; `python scripts/validate.py` JSON dosyalarını teşkere. İnkişaf içün Node.js 24 yaki daa yañı kerek; saifeniñ özü yalıñız ES2017 bilgen brauzerni talap ete.
- `manifest.webmanifest`, `sw.js` ve işaretçikler `node scripts/build.mjs` tarafından ortaq cezalar toplamı (`src/app.json` içindeki `pwa`) vasıtasınen yaratıla; `--check` olarnı da tasdıqlay ve `npm test` manifestniñ, service worker versiyasınıñ ve CSP'niñ saifege kelişkenini teşkere.

## Çeklemeler, açıq aytılğan

- Tarihiy oyunlar yañıdan quruluvlardır: menbalar tamam degil ve zamanaviy saylavlar er oyun içün not etilgen. Bular turnir qaideleri degil.
- Hnefatafl sadeleştirilgen: qalqan divarı ile tutuv, kenar qalesi ile utuv ve bütün qorçalayıcılarnı çevirip utuv yoq.
- Bilgisayar reqibi qısqa minimaks araştırmasıdır (yeñil: derinlik 2; orta: düğüm çeklemeli derinlik 5); aqılğa muvafıq oynay, kemalge ketirmey. Tesadüfiy seviye tesadüfen areket ete.
- Tekrarlav yaki tutuvsız areketler ile berabere — er oyun içün not etilgen ilova an'aneleridir. Kart oyunları daa oynalamay.
- Motor yalıñız çizgi yaki graf taxtalarındaki eki kişilik oyunlarnı işley; zar, gizli kartlar yaki daa çoq oyuncı içün daa qaide yoq.
- Moara (Țintar) bilen başqa an'anevi rumen oyunları yoq: olarnıñ qaideleri menbalarğa qarşı tasdıqlanmadı. Açıq vazifelerge bakıñız.

## 5 daqiqada ilâve ete

1. Bu depoğa (repository) fork yapıñız.
2. `data/games/example.json` dosyasını `data/games/` içine kopiyalañız ve tüzetiñiz.
3. `python scripts/validate.py` çalıştırıñız.
4. Pull request açıñız — malümat ilâveleri programlamanı talap etmey.
5. Motornı yaki interfeysni deñiştirmek içün `src/` tüzetiñiz, soñra `npm test` ve `node scripts/build.mjs` çalıştırıñız (bakıñız `CONTRIBUTING.md`).

## Yahşı ilk vazifeler

Azır vazifeler içün `ISSUES_GOOD_FIRST.md` dosyasına bakıñız.

## Lisenziya

Kod: MIT. İlâve etilgen malümat: menbasını kösteriñiz; dosya başqa türlü demese, ayni lisenziya ile yayınlana.

## Destek

Bu proyekt faydalı ise, [maña bir qave aldırabilesiñiz](https://buymeacoffee.com/echo.of.the.strings).

## İştirakçiler

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pull request'iñizde `@all-contributors please add @you for data` yazıp özüñizni ekleñiz.
