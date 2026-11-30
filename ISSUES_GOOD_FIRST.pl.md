# Dobre pierwsze zadania

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · **Polski** · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Dodać Three Men’s Morris jako grę dołączoną: zacząć od `docs/examples/three-mens-morris.json`, porównać wariant z dwoma kolejnymi źródłami, dodać nazwy w siedmiu językach i przenieść plik do `data/games/`
- [ ] Poprosić rodzimych użytkowników języka o przejrzenie tekstów francuskich, włoskich, hiszpańskich, portugalskich, niemieckich i węgierskich: `notes` pięciu gier i zdań reguł (`r_*`) w `src/i18n.mjs`
- [ ] Dodać tradycyjne rumuńskie gry planszowe dla dwóch osób bez kostek (zapytać starszych krewnych, podać książkę lub stronę dla każdej reguły) jako pliki danych
- [ ] Dodać Six Men’s Morris i Twelve Men’s Morris jako pliki danych, z cytowanym źródłem reguł (młynki są już obsługiwane)
- [ ] Dodać do silnika brakujące reguły tafl: bicie murem tarcz, wygraną obrońców przez fort na krawędzi i wygraną przez okrążenie wszystkich obrońców (nowe pola `rules`, zdania w ośmiu językach, testy)
- [ ] Dodać inne warianty tafl jako dane (Brandubh, Tablut, Fetlar), każdy ze swoimi źródłami i różnicami względem reguł kopenhaskich
- [ ] Dodać import zapisanego przebiegu: wkleić listę ruchów i odtworzyć ją na planszy
- [ ] Dodać silniejszy poziom komputera (na przykład iteracyjne pogłębianie z tablicą transpozycji) i przetestować, że pokonuje obecny poziom średni
- [ ] Zaprojektować kostki i inny element losowy dla formatu (rzut z ziarnem, aby zapisy dało się odtwarzać) i napisać propozycję w `docs/`
- [ ] Dodać trzy przykłady gier karcianych z sekcją `deck` w schemacie (nie da się jeszcze w nie grać: opisać je, ze źródłami)

Utwórz je wszystkie na GitHubie za pomocą `scripts/create_issues.sh` (wymaga CLI `gh`).
