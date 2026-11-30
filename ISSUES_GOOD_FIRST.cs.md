# Úlohy vhodné pro začátek

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · **Čeština** · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Přidat Mlýn o třech kamenech (Three Men’s Morris) jako přibalenou hru: vyjít z `docs/examples/three-mens-morris.json`, porovnat variantu s dalšími dvěma zdroji, přidat názvy v sedmi jazycích a přesunout soubor do `data/games/`
- [ ] Nechat rodilé mluvčí zkontrolovat francouzské, italské, španělské, portugalské, německé a maďarské texty: `notes` pěti her a věty pravidel (`r_*`) v `src/i18n.mjs`
- [ ] Přidat tradiční rumunské deskové hry pro dva hráče bez kostek (zeptat se starších příbuzných, u každého pravidla citovat knihu nebo stránku) jako datové soubory
- [ ] Přidat Mlýn o šesti a o dvanácti kamenech jako datové soubory, s citovaným zdrojem pravidel (mlýny už jsou podporovány)
- [ ] Přidat do enginu chybějící pravidla tafl: zajetí štítovou zdí, výhru obránců dosažením okrajové pevnosti a výhru obklíčením všech obránců (nová pole `rules`, věty v osmi jazycích, testy)
- [ ] Přidat další varianty tafl jako data (Brandubh, Tablut, Fetlar), každou se zdroji a rozdíly oproti kodaňským pravidlům
- [ ] Přidat import uloženého záznamu: vložit seznam tahů a přehrát ho na desce
- [ ] Přidat silnější úroveň počítače (například iterativní prohlubování s transpoziční tabulkou) a otestovat, že porazí současnou střední úroveň
- [ ] Navrhnout kostky a jiné náhodné prvky pro formát (hod se seedem, aby bylo možné záznamy přehrávat) a napsat návrh do `docs/`
- [ ] Přidat tři příklady karetních her se sekcí `deck` ve schématu (zatím je nelze hrát: popsat je, se zdroji)

Všechny je vytvoříte na GitHubu pomocí `scripts/create_issues.sh` (vyžaduje CLI `gh`).
