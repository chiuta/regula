# Придонесување — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · **Македонски** · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Верзија: 0.2.1 · Последно ажурирање: 2026-11-20

1. Направете fork на ова складиште.
2. Копирајте го `data/games/example.json` во `data/games/` и уредете го.
3. Извршете `python scripts/validate.py`.
4. Отворете pull request — придонесите со податоци не бараат програмирање.

## Правила

- Еден запис = една датотека.
- Секогаш наведете извор.
- Придонесувајте само материјал што законски смеете да го споделите (без копиран текст заштитен со авторски права).
- Бидете љубезни: видете го Кодексот на однесување.

## Додавање игра

1. Прочитајте го `docs/tutorial.md` (20 минути) и држете го отворен `docs/moves.md`: го опишува секое поле.
2. Копирајте го `data/games/example.json` во `data/games/<id>.json`. Самиот опис (`name`, `region`, `setup`, `moves`, `win`, `sources`) веќе е важечки придонес; додајте `rules` за играта да може да се игра.
3. Извршете `python scripts/validate.py`, потоа залепете ја датотеката во **Ваша сопствена игра** во апликацијата: *Валидирај* ја именува секоја грешка.
4. За игра што може да се игра додајте `names` на `ro fr de es it hu pt`, искрен `status` и `notes` на `en` и `ro` за секој избор што сте го направиле; наведете извор за секое правило.
5. Додајте го бројот на први потези, пресметан рачно, во `test/engine.test.mjs` и извршете `npm test`.
6. За да додадете нов вид потег или победа, уредете `src/engine.mjs` (`MOVE_TYPES` или `WIN_TYPES`, `compile`, `explain`), додајте ги речениците на правилата на сите осум јазици во `src/i18n.mjs`, проширете ги `schema.json` и `docs/moves.md` и додајте тестови.
7. Извршете `node scripts/build.mjs` и направете commit на повторно генерираниот `index.html` заедно со `src/`.
