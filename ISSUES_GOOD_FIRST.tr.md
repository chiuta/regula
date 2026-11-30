# İlk katkı için uygun sorunlar

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · **Türkçe** · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Üç Taş Değirmeni'ni (Three Men's Morris) paketlenmiş bir oyun olarak ekleyin: `docs/examples/three-mens-morris.json` ile başlayın, varyantı iki kaynakla daha karşılaştırın, adları yedi dilde ekleyin ve dosyayı `data/games/` içine taşıyın
- [ ] Ana dili konuşanlara Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca metinleri gözden geçirtin: beş oyunun `notes` alanları ve `src/i18n.mjs` içindeki kural cümleleri (`r_*`)
- [ ] Zarsız, iki oyunculu geleneksel Rumen tahta oyunlarını veri dosyaları olarak ekleyin (yaşlı akrabalara sorun, her kural için bir kitabı ya da sayfayı belirtin)
- [ ] Altı Taş Değirmeni (Six Men's Morris) ve On İki Taş Değirmeni'ni (Twelve Men's Morris) kurallar için alıntılanmış bir kaynakla veri dosyaları olarak ekleyin (değirmenler zaten destekleniyor)
- [ ] Eksik tafl kurallarını motora ekleyin: kalkan duvarı yakalaması, savunanlar için kenar kalesi kazanması ve tüm savunanları kuşatarak kazanma (yeni `rules` alanları, sekiz dilde cümleler, testler)
- [ ] Diğer tafl varyantlarını veri olarak ekleyin (Brandubh, Tablut, Fetlar); her biri kaynaklarıyla ve Kopenhag kurallarından farklarıyla
- [ ] Kaydedilmiş bir kaydın içe aktarılmasını ekleyin: bir hamle listesi yapıştırın ve tahtada yeniden oynatın
- [ ] Daha güçlü bir bilgisayar düzeyi ekleyin (örneğin bir aktarım tablosuyla yinelemeli derinleştirme) ve mevcut orta düzeyi yendiğini sınayın
- [ ] Biçim için zar ve diğer şans öğelerini tasarlayın (kayıtların yeniden oynatılabilmesi için tohumlu bir atış) ve öneriyi `docs/` içinde yazın
- [ ] Şemada bir `deck` bölümüyle üç kart oyunu örneği ekleyin (henüz oynanamazlar: kaynaklarıyla birlikte tanımlayın)

Hepsini `scripts/create_issues.sh` ile GitHub'da oluşturun (`gh` CLI gerekir).
