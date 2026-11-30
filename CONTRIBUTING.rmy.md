# Kontribucia — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · **Romani čhib** · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Versia: 0.2.1 · Palutno paruvipe: 2026-11-20

1. Fork-in kaja repozitorie.
2. Kopiin `data/games/example.json` ande `data/games/` thaj paruv les.
3. Ćel `python scripts/validate.py`.
4. Putr jekh pull request — e kontribucie le datenge na kamen programiba.

## Rukha

- Jekh rindo = jekh fișieri.
- Sagda ćhin jekh sursa.
- Del numa material save šaj te des legalo (bi kopiime lilvara le autoreskere zakonenca).
- Av lašo: dikh o Code of Conduct.

## Te thos jekh igra

1. Genav `docs/tutorial.md` (20 minutura) thaj ačhav putrdo `docs/moves.md`: ramol sako ćhando.
2. Kopiin `data/games/example.json` ke `data/games/<id>.json`. E ramipe korkoro (`name`, `region`, `setup`, `moves`, `win`, `sources`) si dži akana jekh ladžo kontribucia; thov `rules` te šaj te ćelelpe e igra.
3. Ćel `python scripts/validate.py`, atunči čhiv o fișieri ande **Your own game** ando aplikacia: *Validate* phenel sako greša.
4. Pala jekh igra save šaj te ćelelpe thov `names` ande `ro fr de es it hu pt`, jekh ćaćo `status` thaj `notes` ande `en` thaj `ro` pala sako alosaripe so kerdan; ćhin jekh sursa pala sako rukh.
5. Thov o numero le angluna miškibengoro, kalkulime le vastenca, ke `test/engine.test.mjs`, thaj ćel `npm test`.
6. Te thos jekh nevo tipo miškibasko vaj ćhinipaskoro, paruv `src/engine.mjs` (`MOVE_TYPES` vaj `WIN_TYPES`, `compile`, `explain`), thov e frazi le rukhengere ande sa e oxto čhiba ke `src/i18n.mjs`, bariar `schema.json` thaj `docs/moves.md`, thaj thov testi.
7. Ćel `node scripts/build.mjs` thaj commit-in o nevo kerdo `index.html` jekhetane le `src/`.
