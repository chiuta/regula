# Добри први задаци

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · **Српски** · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Додати Three Men’s Morris као укључену игру: почети од `docs/examples/three-mens-morris.json`, упоредити варијанту са још два извора, додати имена на седам језика и преместити датотеку у `data/games/`
- [ ] Нека изворни говорници прегледају француске, италијанске, шпанске, португалске, немачке и мађарске текстове: `notes` пет игара и реченице правила (`r_*`) у `src/i18n.mjs`
- [ ] Додати традиционалне румунске игре на табли за два играча без коцки (питати старије рођаке, навести књигу или страницу за свако правило) као датотеке података
- [ ] Додати Six Men’s Morris и Twelve Men’s Morris као датотеке података, са цитираним извором правила (млинови су већ подржани)
- [ ] Додати у мотор недостајућа tafl правила: хватање штитним зидом, победу браниоца доласком на ивицу утврђења и победу окружењем свих бранилаца (нова поља `rules`, реченице на осам језика, тестови)
- [ ] Додати друге tafl варијанте као податке (Brandubh, Tablut, Fetlar), сваку са својим изворима и разликама од копенхагенских правила
- [ ] Додати увоз сачуваног записа: налепити листу потеза и поново је одиграти на табли
- [ ] Додати јачи рачунарски ниво (на пример итеративно продубљивање са транспозиционом табелом) и тестирати да побеђује садашњи средњи ниво
- [ ] Осмислити коцке и другу случајност за формат (бацање са семеном, да се записи могу поново одиграти) и написати предлог у `docs/`
- [ ] Додати три примера карташких игара са одељком `deck` у шеми (још се не могу играти: описати их, са изворима)

Направите их све на GitHub-у помоћу `scripts/create_issues.sh` (потребан је `gh` CLI).
