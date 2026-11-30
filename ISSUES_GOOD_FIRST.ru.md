# Задачи для начинающих

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · **Русский** · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Добавить Three Men’s Morris как входящую в комплект игру: начать с `docs/examples/three-mens-morris.json`, сравнить вариант ещё с двумя источниками, добавить названия на семи языках и перенести файл в `data/games/`
- [ ] Попросить носителей языка проверить тексты на французском, итальянском, испанском, португальском, немецком и венгерском: `notes` пяти игр и предложения правил (`r_*`) в `src/i18n.mjs`
- [ ] Добавить в виде файлов данных традиционные румынские настольные игры для двоих без кубиков (спросите старших родственников, укажите книгу или страницу для каждого правила)
- [ ] Добавить Six Men’s Morris и Twelve Men’s Morris в виде файлов данных, с процитированным источником правил (мельницы уже поддерживаются)
- [ ] Добавить в движок недостающие правила тафла: взятие стеной щитов, победу защитников по краевой крепости и победу окружением всех защитников (новые поля `rules`, предложения на восьми языках, тесты)
- [ ] Добавить другие варианты тафла как данные (Brandubh, Tablut, Fetlar), каждый со своими источниками и отличиями от Копенгагенских правил
- [ ] Добавить импорт сохранённой записи: вставить список ходов и воспроизвести его на доске
- [ ] Добавить более сильный компьютерный уровень (например, итеративное углубление с таблицей транспозиций) и проверить, что он побеждает нынешний средний уровень
- [ ] Продумать для формата кубики и другие элементы случайности (бросок с начальным значением, чтобы записи можно было воспроизводить) и написать предложение в `docs/`
- [ ] Добавить три примера карточных игр с разделом `deck` в схеме (в них пока нельзя играть: опишите их с источниками)

Создайте их все на GitHub с помощью `scripts/create_issues.sh` (нужен `gh` CLI).
