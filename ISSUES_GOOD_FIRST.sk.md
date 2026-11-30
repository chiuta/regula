# Dobré prvé úlohy

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · **Slovenčina** · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Pridať Three Men’s Morris ako súčasť balíka hier: začať od `docs/examples/three-mens-morris.json`, porovnať variant s ďalšími dvoma zdrojmi, pridať názvy v siedmich jazykoch a presunúť súbor do `data/games/`
- [ ] Nechať rodených hovoriacich skontrolovať francúzske, talianske, španielske, portugalské, nemecké a maďarské texty: `notes` piatich hier a vety pravidiel (`r_*`) v `src/i18n.mjs`
- [ ] Pridať tradičné rumunské stolové hry pre dvoch hráčov bez kociek (opýtať sa starších príbuzných, pre každé pravidlo citovať knihu alebo stránku) ako dátové súbory
- [ ] Pridať Six Men’s Morris a Twelve Men’s Morris ako dátové súbory, s citovaným zdrojom pravidiel (mlyny sú už podporované)
- [ ] Pridať do enginu chýbajúce pravidlá tafl: zajatie štítovým múrom, výhru obrancov pevnosťou na okraji a výhru obkľúčením všetkých obrancov (nové polia `rules`, vety v ôsmich jazykoch, testy)
- [ ] Pridať ďalšie varianty tafl ako dáta (Brandubh, Tablut, Fetlar), každý s jeho zdrojmi a rozdielmi oproti kodanským pravidlám
- [ ] Pridať import uloženého záznamu: vložiť zoznam ťahov a prehrať ho na doske
- [ ] Pridať silnejšiu úroveň počítača (napríklad iteratívne prehlbovanie s transpozičnou tabuľkou) a otestovať, že poráža súčasnú strednú úroveň
- [ ] Navrhnúť kocky a iný náhodný prvok pre formát (hod so seedom, aby sa záznamy dali prehrať) a napísať návrh do `docs/`
- [ ] Pridať tri ukážky kartových hier so sekciou `deck` v schéme (zatiaľ sa nedajú hrať: opísať ich, so zdrojmi)

Vytvorte ich všetky na GitHub pomocou `scripts/create_issues.sh` (vyžaduje CLI `gh`).
