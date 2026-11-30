# Участь у проєкті — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · **Українська** · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Версія: 0.2.1 · Останнє оновлення: 2026-11-20

1. Зробіть форк цього репозиторію.
2. Скопіюйте `data/games/example.json` до `data/games/` і відредагуйте його.
3. Запустіть `python scripts/validate.py`.
4. Відкрийте pull request — внески даних не потребують програмування.

## Правила

- Один запис = один файл.
- Завжди вказуйте джерело.
- Вносьте лише матеріал, яким ви можете законно ділитися (без скопійованого тексту, захищеного авторським правом).
- Будьте привітні: див. Кодекс поведінки.

## Додавання гри

1. Прочитайте `docs/tutorial.md` (20 хвилин) і тримайте відкритим `docs/moves.md`: він описує кожне поле.
2. Скопіюйте `data/games/example.json` до `data/games/<id>.json`. Один лише опис (`name`, `region`, `setup`, `moves`, `win`, `sources`) уже є дійсним внеском; додайте `rules`, щоб у гру можна було грати.
3. Запустіть `python scripts/validate.py`, потім вставте файл у **Вашу власну гру** в застосунку: *Перевірити* називає кожну помилку.
4. Для гри, у яку можна грати, додайте `names` мовами `ro fr de es it hu pt`, чесний `status` і `notes` мовами `en` і `ro` про кожен зроблений вами вибір; цитуйте джерело для кожного правила.
5. Додайте кількість перших ходів, обчислену вручну, до `test/engine.test.mjs` і запустіть `npm test`.
6. Щоб додати новий вид ходу чи перемоги, відредагуйте `src/engine.mjs` (`MOVE_TYPES` або `WIN_TYPES`, `compile`, `explain`), додайте речення правил усіма вісьмома мовами до `src/i18n.mjs`, розширте `schema.json` і `docs/moves.md` та додайте тести.
7. Запустіть `node scripts/build.mjs` і закомітьте заново згенерований `index.html` разом із `src/`.
