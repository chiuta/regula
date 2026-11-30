# Допринос — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · **Српски** · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Верзија: 0.2.1 · Последње ажурирање: 2026-11-20

1. Направите fork овог репозиторијума.
2. Копирајте `data/games/example.json` у `data/games/` и уредите га.
3. Покрените `python scripts/validate.py`.
4. Отворите pull request — доприноси подацима не захтевају програмирање.

## Правила

- Један унос = једна датотека.
- Увек наведите извор.
- Доприносите само материјалом који смете законито да делите (без копираног текста заштићеног ауторским правом).
- Будите љубазни: видети Кодекс понашања.

## Додавање игре

1. Прочитајте `docs/tutorial.md` (20 минута) и држите отворен `docs/moves.md`: он описује свако поље.
2. Копирајте `data/games/example.json` у `data/games/<id>.json`. Сам опис (`name`, `region`, `setup`, `moves`, `win`, `sources`) већ је важећи допринос; додајте `rules` да би се игра могла играти.
3. Покрените `python scripts/validate.py`, затим налепите датотеку у **Your own game** у апликацији: *Validate* именује сваку грешку.
4. За игру која се може играти додајте `names` у `ro fr de es it hu pt`, поштен `status` и `notes` на `en` и `ro` о сваком избору који сте начинили; наведите извор за свако правило.
5. Додајте број првих потеза, ручно израчунат, у `test/engine.test.mjs` и покрените `npm test`.
6. Да додате нову врсту потеза или победе, уредите `src/engine.mjs` (`MOVE_TYPES` или `WIN_TYPES`, `compile`, `explain`), додајте реченице правила на свих осам језика у `src/i18n.mjs`, проширите `schema.json` и `docs/moves.md`, и додајте тестове.
7. Покрените `node scripts/build.mjs` и commit-ујте поново генерисани `index.html` заједно са `src/`.
