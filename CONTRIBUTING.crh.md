# İştirak — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · **Qırımtatarca** · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Versiya: 0.2.1 · Soñki yañılanuv: 2026-11-20

1. Bu depositoriyni fork et.
2. `data/games/example.json`'nı `data/games/` içine köçür ve tüzet.
3. `python scripts/validate.py` çalıştır.
4. Pull request aç — malümat iştiraki kodlamağa muhtac degil.

## Qaideler

- Bir yazı = bir dosye.
- Daima bir çeşme keltir.
- Yalıñız qanunen paylaşqanıñıznı iştirak ettiriñiz (köçürilgen avtor aqqı bar metin yoq).
- Meraametli ol: Code of Conduct'ke baq.

## Oyun qoşmaq

1. `docs/tutorial.md`'ni oqu (20 daqqa) ve `docs/moves.md`'ni açıq tut: o er saanı tasvirley.
2. `data/games/example.json`'nı `data/games/<id>.json`'ğa köçür. Yalıñız tasvirniñ özü (`name`, `region`, `setup`, `moves`, `win`, `sources`) evelden keçerli iştiraktir; oyunnı oynalğan yapmaq içün `rules` qoş.
3. `python scripts/validate.py` çalıştır, soñra dosyeni ilâvedeki **Your own game** içine yapıştır: *Validate* er yañlışnı ayta.
4. Oynalğan oyun içün `ro fr de es it hu pt` tillerinde `names`, dürüst bir `status` ve yapqan er saylavıñız aqqında `en` ve `ro` tillerinde `notes` qoş; er qaide içün çeşme keltir.
5. Qol ile esaplanğan ilk areketler sanını `test/engine.test.mjs` içine qoş ve `npm test` çalıştır.
6. Yañı bir areket yaki utuş türünü qoşmaq içün `src/engine.mjs`'ni tüzet (`MOVE_TYPES` yaki `WIN_TYPES`, `compile`, `explain`), qaide cümlelerini sekiz tilde `src/i18n.mjs` içine qoş, `schema.json` ve `docs/moves.md`'ni kenişlet, ve sınavlar qoş.
7. `node scripts/build.mjs` çalıştır ve tekrar yaratılğan `index.html`'ni `src/` ile bille commit et.
