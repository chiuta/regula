# Katkıda bulunma — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · **Türkçe** · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Sürüm: 0.2.1 · Son güncelleme: 2026-11-20

1. Bu depoyu çatallayın (fork).
2. `data/games/example.json` dosyasını `data/games/` içine kopyalayın ve düzenleyin.
3. `python scripts/validate.py` komutunu çalıştırın.
4. Bir çekme isteği (pull request) açın — veri katkıları kodlama gerektirmez.

## Kurallar

- Bir girdi = bir dosya.
- Her zaman bir kaynak belirtin.
- Yalnızca yasal olarak paylaşabileceğiniz malzemeyi katkı olarak verin (telif hakkı korumalı metin kopyalamayın).
- Nazik olun: Davranış Kuralları'na bakın.

## Oyun ekleme

1. `docs/tutorial.md` dosyasını okuyun (20 dakika) ve `docs/moves.md` dosyasını açık tutun: her alanı anlatır.
2. `data/games/example.json` dosyasını `data/games/<id>.json` olarak kopyalayın. Tek başına açıklama (`name`, `region`, `setup`, `moves`, `win`, `sources`) zaten geçerli bir katkıdır; oyunu oynanabilir kılmak için `rules` ekleyin.
3. `python scripts/validate.py` çalıştırın, sonra dosyayı uygulamadaki **Your own game** alanına yapıştırın: *Validate* her hatayı adıyla belirtir.
4. Oynanabilir bir oyun için `ro fr de es it hu pt` dillerinde `names`, dürüst bir `status` ve yaptığınız her seçim hakkında `en` ve `ro` dillerinde `notes` ekleyin; her kural için bir kaynak belirtin.
5. Elle hesaplanmış ilk hamle sayısını `test/engine.test.mjs` içine ekleyin ve `npm test` çalıştırın.
6. Yeni bir hamle ya da kazanma türü eklemek için `src/engine.mjs` dosyasını düzenleyin (`MOVE_TYPES` ya da `WIN_TYPES`, `compile`, `explain`), kural cümlelerini sekiz dilin hepsinde `src/i18n.mjs` içine ekleyin, `schema.json` ve `docs/moves.md` dosyalarını genişletin ve testler ekleyin.
7. `node scripts/build.mjs` çalıştırın ve yeniden üretilmiş `index.html` dosyasını `src/` ile birlikte commit edin.
