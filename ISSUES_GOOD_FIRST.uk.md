# Перші прості задачі

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · **Українська** · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Додати Три чоловічки (Three Men’s Morris) як вбудовану гру: почати з `docs/examples/three-mens-morris.json`, порівняти варіант ще з двома джерелами, додати назви сімома мовами та перемістити файл до `data/games/`
- [ ] Попросити носіїв мови переглянути французькі, італійські, іспанські, португальські, німецькі та угорські тексти: `notes` п'яти ігор і речення правил (`r_*`) у `src/i18n.mjs`
- [ ] Додати традиційні румунські настільні ігри для двох гравців без кубиків (запитати старших родичів, цитувати книгу чи сторінку для кожного правила) як файли даних
- [ ] Додати Шість чоловічків (Six Men’s Morris) і Дванадцять чоловічків (Twelve Men’s Morris) як файли даних, із цитованим джерелом правил (млини вже підтримуються)
- [ ] Додати до рушія відсутні правила тафлу: захоплення стіною щитів, перемогу захисників через край-форт і перемогу оточенням усіх захисників (нові поля `rules`, речення вісьмома мовами, тести)
- [ ] Додати інші варіанти тафлу як дані (Brandubh, Tablut, Fetlar), кожен зі своїми джерелами та відмінностями від копенгагенських правил
- [ ] Додати імпорт збереженого запису: вставити список ходів і відтворити його на дошці
- [ ] Додати сильніший рівень комп'ютера (наприклад, ітеративне поглиблення з таблицею транспозицій) і перевірити тестом, що він перемагає нинішній середній рівень
- [ ] Спроєктувати кубики та інші елементи випадковості для формату (кидок із зерном, щоб записи можна було відтворити) і написати пропозицію в `docs/`
- [ ] Додати три приклади карткових ігор із розділом `deck` у схемі (у них поки не можна грати: описати їх, із джерелами)

Створіть їх усі на GitHub за допомогою `scripts/create_issues.sh` (потрібен CLI `gh`).
