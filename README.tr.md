# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Sürüm: 0.2.1 · Son güncelleme: 2026-11-22

🌐 https://regula.chiuta.ro

> Geleneksel herhangi bir masa oyununu ya da kâğıt oyununu bir JSON dosyasında tanımlayın ve oynayın — her oyun için tek bir kural motoru.

Trade-free: izleme yok, reklam yok, hesap yok, çevrimdışı çalışır.

## Durum

Alfa, kullanılabilir: iki kişilik beş klasik oyun, tek bir `index.html` dosyasında (çevrimdışı, sunucusuz açın) bilgisayara ya da başka bir kişiye karşı oynanabilir; her oyunun kuralları, motorun oynadığı aynı verilerden sekiz dilde yazılır ve kendi oyun dosyanızı yapıştırabilirsiniz. Sınırlar aşağıda listelenmiştir.

## Ne yapar

- Beş klasik oyunu veri dosyalarından oynatır: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhag 11 × 11, basitleştirilmiş). Her birinin bir kökeni, kuralların ne kadar kesin olduğuna dair bir not, yapılan seçimlere ilişkin açıklamalar ve kaynakları vardır.
- Her taraf bir kişi, rastgele bir oyuncu ya da iki düzeyde bilgisayar olabilir; fare, dokunmatik ekran veya klavyeyle hamle; geri alma, yineleme, bir ipucu ve kopyalayabileceğiniz bir hamle kaydı.
- Seçilen oyunun kurallarını sekiz dilde yazar; metinler motorun oynadığı aynı verilerden üretilir, böylece metin ile oyun birbiriyle çelişemez.
- Kendi oyununuz: bir oyunu JSON olarak yapıştırın, hatalı alanı adıyla belirten iletilerle doğrulayın, oynayın ve indirin. Hiçbir şey yüklenmez.
- Sekiz dilde arayüz, koyu ve açık temalar, her nokta için etiketli bir düğme (ekran okuyucular, klavye), 360 px genişlikten itibaren çalışır; ağ yok, izleme yok.
- Uygulama olarak kurulabilir ve HTTPS üzerinden sunulduğunda ilk ziyaretten sonra çevrimdışı kullanılabilir (bir service worker sayfayı saklar; başka hiçbir şey depolanmaz veya gönderilmez). İndirilmiş bir dosyadan açıldığında kurulum gerekmeden aynı şekilde çalışır.

## Nasıl çalışır

- Her oyun için `data/games/` içinde bir JSON dosyası bulunur ve `schema.json` ile denetlenir; biçim `docs/moves.md` içinde anlatılır, öğretici ise `docs/tutorial.md` dosyasıdır (İngilizce ve Rumence).
- `src/engine.mjs` kural motorudur (ekran yok, ağ yok): bir oyunu derler, geçerli hamleleri listeler, uygular ve bilgisayar rakip için minimax ile alfa–beta budamasıyla arama yapar.
- `src/ui.js`, `src/i18n.mjs` ve `src/app.css` arayüzü oluşturur; `node scripts/build.mjs` tek `index.html` dosyasını derler (`--check` onunla eşleştiğini doğrular).
- `npm test` motorun testlerini (elle hesaplanmış hamle sayıları), veri dosyalarını ve belgeleri çalıştırır; `python scripts/validate.py` JSON dosyalarını denetler. Geliştirme için Node.js 24 veya daha yenisi gerekir; sayfanın kendisi yalnızca ES2017'yi bilen bir tarayıcı ister.
- `manifest.webmanifest`, `sw.js` ve simgeler, ortak takım (`src/app.json` içindeki `pwa`) aracılığıyla `node scripts/build.mjs` tarafından üretilir; `--check` bunları da doğrular ve `npm test` manifestonun, service worker sürümünün ve CSP'nin sayfayla eşleştiğini denetler.

## Sınırlar, açıkça söylenmiş

- Tarihî oyunlar yeniden kurgulardır: kaynaklar eksiktir ve her oyun için modern seçimler not edilmiştir. Bunlar turnuva kuralları değildir.
- Hnefatafl basitleştirilmiştir: kalkan duvarıyla taş alma, kenardaki kaleyle kazanma ve tüm savunmacıları kuşatarak kazanma eksiktir.
- Bilgisayar rakip kısa bir minimax aramasıdır (kolay: derinlik 2; orta: düğüm sınırlı derinlik 5); makul oynar, kusursuz oynamaz. Rastgele düzey rastgele hamle yapar.
- Tekrarla veya taş alınmayan hamlelerle gelen beraberlikler uygulama kurallarıdır ve her oyun için not edilmiştir. Kart oyunları henüz oynanamaz.
- Motor yalnızca ızgara veya graf tahtalarındaki iki oyunculu oyunları işler; zar, gizli kartlar veya daha fazla oyuncu için henüz kural yoktur.
- Moara (Țintar) dışındaki geleneksel Rumen oyunları eksiktir: kuralları kaynaklara göre doğrulanmadı. Açık görevlere bakın.

## 5 dakikada katkı

1. Bu depoyu çatallayın (fork).
2. `data/games/example.json` dosyasını `data/games/` içine kopyalayın ve düzenleyin.
3. `python scripts/validate.py` komutunu çalıştırın.
4. Bir pull request açın — veri katkıları için kodlama gerekmez.
5. Motoru veya arayüzü değiştirmek için `src/` içini düzenleyin, ardından `npm test` ve `node scripts/build.mjs` komutlarını çalıştırın (bkz. `CONTRIBUTING.md`).

## İyi ilk görevler

Hazır görevler için `ISSUES_GOOD_FIRST.md` dosyasına bakın.

## Lisans

Kod: Apache-2.0. Katkı olarak verilen veriler: kaynağını belirtin; dosya aksini söylemedikçe aynı lisansla yayımlanır.

## Destek

Bu proje işinize yarıyorsa [bana bir kahve ısmarlayabilirsiniz](https://buymeacoffee.com/echo.of.the.strings).

## Katkıda bulunanlar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Kendinizi eklemek için pull request'inize `@all-contributors please add @you for data` yazın.
