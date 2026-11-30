# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Sürüm: 0.2.1 · Son güncelleme: 22 Kasım 2026

🌐 https://regula.chiuta.ro

> Herhangi bir geleneksel masa veya kart oyununu bir JSON dosyasında tanımlayın ve oynayın — tüm oyunlar için tek bir kural motoru.

Ticaretsiz: izleme yok, reklam yok, hesap yok, çevrimdışı çalışır.

## Durum

Alfa, kullanılabilir: klasik iki kişilik beş oyun tek `index.html` içinde bilgisayara veya başka bir kişiye karşı oynanabilir (çevrimdışı açın, sunucu gerekmez); her oyunun kuralları, motorun oynadığı aynı verilerden sekiz dilde yazılır ve kendi oyun dosyanızı yapıştırabilirsiniz. Sınırlar aşağıda listelenmiştir.

## Ne yapar

- Veri dosyalarından beş klasik oyunu oynatır: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhag 11 × 11, basitleştirilmiş). Her birinin bir kökeni, kuralların ne kadar kesin olduğuna dair bir açıklaması, yapılan seçimlere dair notlar ve kaynakları vardır.
- Her taraf bir kişi, rastgele bir oyuncu veya iki düzeyli bilgisayar olabilir; fare, dokunma veya klavye ile hamle; geri alma, yineleme, ipucu ve kopyalayabileceğiniz bir hamle kaydı.
- Seçilen oyunun kurallarını, motorun oynadığı aynı verilerden üretilen sekiz dilde yazar; böylece metin ile oyun birbiriyle çelişemez.
- Kendi oyununuz: bir oyunu JSON olarak yapıştırın, hatalı alanı belirten iletilerle doğrulayın, oynayın ve indirin. Hiçbir şey yüklenmez.
- Sekiz dilde arayüz, koyu ve açık temalar, her nokta için etiketli bir düğme (ekran okuyucular, klavye), 360 px genişlikten itibaren çalışır; ağ yok, izleme yok.
- Bir uygulama olarak kurulabilir ve HTTPS üzerinden sunulduğunda ilk ziyaretten sonra çevrimdışı kullanılabilir (bir service worker sayfayı saklar; başka hiçbir şey saklanmaz veya gönderilmez). İndirilmiş bir dosyadan açıldığında da aynı şekilde, kurulum olmadan çalışır.

## Nasıl çalışır

- `data/games/` içinde oyun başına bir JSON dosyası, `schema.json` ile denetlenir; biçim `docs/moves.md` içinde açıklanır, öğretici ise `docs/tutorial.md` dosyasıdır (İngilizce ve Rumence).
- `src/engine.mjs` kural motorudur (ekran yok, ağ yok): bir oyunu derler, yasal hamleleri listeler, uygular ve bilgisayar rakibi için alfa–beta budamalı minimax ile arama yapar.
- `src/ui.js`, `src/i18n.mjs` ve `src/app.css` arayüzdür; `node scripts/build.mjs` tek `index.html` dosyasını derler (`--check` eşleştiğini doğrular).
- `npm test` motorun (elle hesaplanmış hamle sayıları), veri dosyalarının ve belgelerin testlerini çalıştırır; `python scripts/validate.py` JSON dosyalarını denetler. Geliştirme için Node.js 24 veya daha yenisi gerekir; sayfanın kendisi yalnızca ES2017'yi bilen bir tarayıcı gerektirir.
- `manifest.webmanifest`, `sw.js` ve simgeler, ortak takım aracılığıyla (`src/app.json` içindeki `pwa`) `node scripts/build.mjs` tarafından üretilir; `--check` bunları da doğrular ve `npm test` manifestonun, service worker sürümünün ve CSP'nin sayfayla eşleştiğini denetler.

## Sınırlar, açıkça belirtilmiş olarak

- Tarihî oyunlar yeniden kurgulardır: kaynaklar eksiktir ve modern tercihler her oyun için not edilmiştir. Bunlar turnuva kuralları değildir.
- Hnefatafl basitleştirilmiştir: kalkan duvarı ile yakalama, kenar kalesiyle kazanma ve tüm savunucuları kuşatarak kazanma eksiktir.
- Bilgisayar rakibi kısa bir minimax aramasıdır (kolay: derinlik 2; orta: düğüm sınırlı derinlik 5); makul oynar, kusursuz değil. Rastgele düzey rastgele hamle yapar.
- Tekrar veya yakalamasız hamlelerle beraberlik, her oyun için not edilen uygulama kurallarıdır. Kart oyunları henüz oynanamaz.
- Motor yalnızca ızgara veya çizge tahtalarındaki iki kişilik oyunları işler; zar, gizli kartlar veya daha fazla oyuncu için henüz kural yoktur.
- Moara (Țintar) dışındaki geleneksel Rumen oyunları eksiktir: kuralları kaynaklara karşı doğrulanmadı. Açık görevlere bakın.

## 5 dakikada katkıda bulunun

1. Bu depoyu (repository) fork edin.
2. `data/games/example.json` dosyasını `data/games/` içine kopyalayın ve düzenleyin.
3. `python scripts/validate.py` çalıştırın.
4. Bir pull request açın — veri katkıları kodlama gerektirmez.
5. Motoru veya arayüzü değiştirmek için `src/` dizinini düzenleyin, ardından `npm test` ve `node scripts/build.mjs` çalıştırın (bkz. `CONTRIBUTING.md`).

## İyi ilk görevler

Hazır görevler için `ISSUES_GOOD_FIRST.md` dosyasına bakın.

## Lisans

Kod: MIT. Katkı verileri: kaynağını belirtin; dosya aksini söylemedikçe aynı lisansla yayımlanır.

## Destek

Bu proje işinize yarıyorsa [bana bir kahve ısmarlayabilirsiniz](https://buymeacoffee.com/echo.of.the.strings).

## Katkıda bulunanlar

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pull request'inizde `@all-contributors please add @you for data` yazarak kendinizi ekleyin.
