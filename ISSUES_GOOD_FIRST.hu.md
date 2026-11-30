# Jó első feladatok

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · **Magyar** · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · [Ελληνικά](ISSUES_GOOD_FIRST.el.md) · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] A Three Men’s Morris felvétele a mellékelt játékok közé: kiindulás a `docs/examples/three-mens-morris.json` fájlból, a változat összevetése még két forrással, a nevek hozzáadása hét nyelven, és a fájl áthelyezése a `data/games/` mappába
- [ ] Anyanyelvi beszélőkkel átnézetni a francia, olasz, spanyol, portugál, német és magyar szövegeket: az öt játék `notes` jegyzeteit és a szabálymondatokat (`r_*`) a `src/i18n.mjs` fájlban
- [ ] Hagyományos román, kétszemélyes, kocka nélküli táblajátékok felvétele adatfájlként (idősebb rokonok megkérdezése, minden szabályhoz könyv vagy oldal idézése)
- [ ] A Six Men’s Morris és a Twelve Men’s Morris felvétele adatfájlként, a szabályok idézett forrásával (a malmok már támogatottak)
- [ ] A hiányzó tafl-szabályok hozzáadása a motorhoz: a pajzsfal-fogás, a védők győzelme a peremerőddel és a győzelem az összes védő bekerítésével (új `rules` mezők, mondatok nyolc nyelven, tesztek)
- [ ] További tafl-változatok felvétele adatként (Brandubh, Tablut, Fetlar), mindegyik forrásokkal és a koppenhágai szabályoktól való eltérésekkel
- [ ] Mentett lépéslista importálása: lépéslista beillesztése és lejátszása a táblán
- [ ] Erősebb számítógépes szint hozzáadása (például iteratív mélyítés transzpozíciós táblával), és annak tesztelése, hogy legyőzi a mostani közepes szintet
- [ ] Kockák és más véletlenelemek megtervezése a formátumhoz (magos dobás, hogy a lépéslisták újra lejátszhatók legyenek), és a javaslat megírása a `docs/` mappában
- [ ] Három kártyajáték-példa hozzáadása `deck` szakasszal a sémában (még nem játszhatók: leírni őket, forrásokkal)

Hozd létre mindet GitHubon a `scripts/create_issues.sh` szkripttel (a `gh` CLI szükséges).
