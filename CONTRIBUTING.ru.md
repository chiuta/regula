# Как внести вклад — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · **Русский** · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версия: 0.2.1 · Последнее обновление: 2026-11-20

1. Сделайте форк этого репозитория.
2. Скопируйте `data/games/example.json` в `data/games/` и отредактируйте его.
3. Выполните `python scripts/validate.py`.
4. Откройте запрос на слияние — вклад в данные не требует программирования.

## Правила

- Одна запись = один файл.
- Всегда указывайте источник.
- Вносите только тот материал, которым вы вправе делиться по закону (никакого скопированного текста, защищённого авторским правом).
- Будьте доброжелательны: см. Кодекс поведения.

## Добавление игры

1. Прочитайте `docs/tutorial.md` (20 минут) и держите открытым `docs/moves.md`: там описано каждое поле.
2. Скопируйте `data/games/example.json` в `data/games/<id>.json`. Одно описание (`name`, `region`, `setup`, `moves`, `win`, `sources`) уже является допустимым вкладом; добавьте `rules`, чтобы в игру можно было играть.
3. Выполните `python scripts/validate.py`, затем вставьте файл в поле **Ваша собственная игра** в приложении: *Проверить* назовёт каждую ошибку.
4. Для игры, в которую можно играть, добавьте `names` на `ro fr de es it hu pt`, честный `status` и `notes` на `en` и `ro` о каждом сделанном вами выборе; укажите источник для каждого правила.
5. Добавьте в `test/engine.test.mjs` число первых ходов, подсчитанное вручную, и выполните `npm test`.
6. Чтобы добавить новый вид хода или победы, отредактируйте `src/engine.mjs` (`MOVE_TYPES` или `WIN_TYPES`, `compile`, `explain`), добавьте предложения правил на всех восьми языках в `src/i18n.mjs`, дополните `schema.json` и `docs/moves.md` и добавьте тесты.
7. Выполните `node scripts/build.mjs` и зафиксируйте заново сгенерированный `index.html` вместе с `src/`.
