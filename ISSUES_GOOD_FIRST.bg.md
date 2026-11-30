# Подходящи първи задачи

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · **Български** · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Добавете Three Men’s Morris като включена игра: започнете от `docs/examples/three-mens-morris.json`, сравнете варианта с още два източника, добавете имената на седем езика и преместете файла в `data/games/`
- [ ] Нека носители на езика прегледат френските, италианските, испанските, португалските, немските и унгарските текстове: `notes` на петте игри и изреченията на правилата (`r_*`) в `src/i18n.mjs`
- [ ] Добавете традиционни румънски настолни игри за двама играчи без зарове (питайте по-възрастни роднини, цитирайте книга или страница за всяко правило) като файлове с данни
- [ ] Добавете Six Men’s Morris и Twelve Men’s Morris като файлове с данни, с цитиран източник за правилата (мелниците вече се поддържат)
- [ ] Добавете в двигателя липсващите правила на tafl: залавянето със стена от щитове, победата на защитниците чрез крепост на ръба и победата чрез обкръжаване на всички защитници (нови полета в `rules`, изречения на осем езика, тестове)
- [ ] Добавете други варианти на tafl като данни (Brandubh, Tablut, Fetlar), всеки с източниците си и разликите си от правилата на Копенхаген
- [ ] Добавете внос на запазен запис: поставете списък с ходове и го възпроизведете на дъската
- [ ] Добавете по-силно ниво на компютъра (например итеративно задълбочаване с таблица на транспозициите) и тествайте, че побеждава сегашното средно ниво
- [ ] Проектирайте зарове и друг случаен елемент за формата (хвърляне със зародиш, за да могат записите да се възпроизвеждат) и напишете предложението в `docs/`
- [ ] Добавете три примера за игри с карти със секция `deck` в схемата (още не могат да се играят: опишете ги, с източници)

Създайте ги всички в GitHub с `scripts/create_issues.sh` (изисква `gh` CLI).
