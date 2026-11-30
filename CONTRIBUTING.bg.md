# Принос — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · **Български** · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версия: 0.2.1 · Последно обновяване: 2026-11-20

1. Направете fork на това хранилище.
2. Копирайте `data/games/example.json` в `data/games/` и го редактирайте.
3. Изпълнете `python scripts/validate.py`.
4. Отворете pull request — приносът на данни не изисква програмиране.

## Правила

- Един запис = един файл.
- Винаги цитирайте източник.
- Допринасяйте само материал, който можете законно да споделяте (без копиран текст, защитен с авторско право).
- Бъдете любезни: вижте Кодекса за поведение.

## Добавяне на игра

1. Прочетете `docs/tutorial.md` (20 минути) и дръжте отворен `docs/moves.md`: той описва всяко поле.
2. Копирайте `data/games/example.json` в `data/games/<id>.json`. Само описанието (`name`, `region`, `setup`, `moves`, `win`, `sources`) вече е валиден принос; добавете `rules`, за да може играта да се играе.
3. Изпълнете `python scripts/validate.py`, после поставете файла в **Собствена игра** в приложението: *Провери* назовава всяка грешка.
4. За игра, която може да се играе, добавете `names` в `ro fr de es it hu pt`, честен `status` и `notes` на `en` и `ro` за всеки избор, който сте направили; цитирайте източник за всяко правило.
5. Добавете в `test/engine.test.mjs` броя на първите ходове, изчислен на ръка, и изпълнете `npm test`.
6. За да добавите нов вид ход или победа, редактирайте `src/engine.mjs` (`MOVE_TYPES` или `WIN_TYPES`, `compile`, `explain`), добавете изреченията на правилата на всичките осем езика в `src/i18n.mjs`, разширете `schema.json` и `docs/moves.md` и добавете тестове.
7. Изпълнете `node scripts/build.mjs` и направете commit на прегенерирания `index.html` заедно със `src/`.
