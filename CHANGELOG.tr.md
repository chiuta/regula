# Değişiklik günlüğü

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · **Türkçe** · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Biçim: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Değişti
- fff-kit 1.8.1: tarayıcı depolamayı engellediğinde ya da depolama bulunmadığında (`localStorage`/`sessionStorage` hata verir ya da yoktur), sayfa artık durmak yerine geçici bellek içi depolamayla başlar; sayfa kapatıldıktan sonra veriler saklanmaz.
- fff-kit 1.8.1: küçük denetimleri 44 px'e büyüten kılavuz artık sayfa gövdesinin ve üst öğenin genişliğini de ölçer; böylece bir düğme sırası ekranın dışına taşamaz (büyütme grubu çok genişletecekse grup olduğu gibi bırakılır).

## [0.2.0] - 2026-11-17

### Eklendi
- `data/games/` içinde veri dosyaları olarak oynanabilir beş oyun: Dokuz Taş Değirmeni (Nine Men's Morris), Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhag 11 × 11, basitleştirilmiş); her biri kaynaklarıyla ve yapılan seçimlere dair notlarla.
- Izgara ve çizge tahtalarında iki oyunculu oyunlar için bir kural motoru (`src/engine.mjs`): yerleştirme, adımlar, kaymalar, uçma, sıçramalar, yaklaşma ve uzaklaşma, değirmenler, kuşatma ve şah yakalama, kısıtlı noktalar, kazanma ve beraberlik kuralları; bir bilgisayar rakibi (alfa–beta budamalı minimaks).
- Arayüz: her nokta için etiketli bir düğme (fare, dokunma, klavye, ekran okuyucu), her taraf için bir oyuncu türü, geri alma ve yineleme, ipucu, hamle kaydı, oyun verilerinden sekiz dilde yazılan kurallar ve JSON olarak kendi oyununuz (doğrula, oyna, indir).
- Genişletilmiş `schema.json` (tahta, taşlar, kurallar, durum, adlar, notlar); `docs/moves.md` (biçim) ve `docs/tutorial.md` (20 dakika), İngilizce ve Rumence, sınanmış bir örnek oyunla.
- Testler: motor (elle hesaplanmış hamle sayıları), veriler ve belgeler için `node --test`; merkezde tarayıcı testleri (sekiz dil, erişilebilirlik, düşmanca saklanmış durum, küçük ekranlar).
- `src/` ve `scripts/build.mjs`: tek `index.html` artık kaynaklardan derlenir ve `--check` bunu doğrular.
- ISSUES_GOOD_FIRST ve CODE_OF_CONDUCT sekiz dilin hepsine çevrildi.
- İngilizce, Rumence, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca README: durum ve planlanan kapsam bölümleri (`ISSUES_GOOD_FIRST.md` dosyasından türetildi).
- Kurulabilir (PWA): `manifest.webmanifest`, `sw.js` ve paylaşılan kit (`fff-kit/pwa`) tarafından üretilen simgeler; sayfa HTTPS üzerinden ilk ziyaretten sonra çevrimdışı çalışır.

### Değişti
- İş akışı Node.js 26 ile Ubuntu 26.04 üzerinde çalışır ve ayrıca testleri ve derleme denetimini çalıştırır.

## [0.1.0] - 2026-11-13

### Eklendi
- İlk iskelet: yapı, veri şeması ya da ilk örnekler, sekiz dilde katkı rehberleri.
