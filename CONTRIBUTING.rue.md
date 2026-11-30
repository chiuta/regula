# Прінос — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · **Русиньскый язык** · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версія: 0.2.1 · Остатня актуалізація: 2026-11-20

1. Зробте fork того репозиторію.
2. Скопіруйте `data/games/example.json` до `data/games/` і єго едітуйте.
3. Пустіть `python scripts/validate.py`.
4. Отворте pull request — прінос даных не потребує кодованя.

## Правила

- Єден запис = єдна датотека.
- Все наведьте жрідло.
- Присперавайте лем матеріал, котры можете правно ділити (ніч скопірованого текст под авторскым правом).
- Будьте добры: видзте Кодекс поведіня.

## Додаваня ґры

1. Прочітайте `docs/tutorial.md` (20 минут) і тримайте отворене `docs/moves.md`: описує кажде поле.
2. Скопіруйте `data/games/example.json` до `data/games/<id>.json`. Сам опис (`name`, `region`, `setup`, `moves`, `win`, `sources`) уж є платный прінос; додайте `rules`, жебы была ґра ґрательна.
3. Пустіть `python scripts/validate.py`, потім вложте датотеку до **Your own game** у апликації: *Validate* назве кажду хыбу.
4. Про ґрательну ґру додайте `names` у `ro fr de es it hu pt`, чесный `status` і `notes` у `en` і `ro` о кажім выборі, котры сте зробили; наведьте жрідло про кажде правило.
5. Додайте чісло першых хідів, порахованых рукамі, до `test/engine.test.mjs` і пустіть `npm test`.
6. Жебы додати новый тып ходу або выґраня, едітуйте `src/engine.mjs` (`MOVE_TYPES` або `WIN_TYPES`, `compile`, `explain`), додайте речіня правил у вшыткых осмох языках до `src/i18n.mjs`, розшырте `schema.json` і `docs/moves.md` і додайте тесты.
7. Пустіть `node scripts/build.mjs` і закомітуйте наново ґенерованы `index.html` разом зо `src/`.
