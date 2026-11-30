# Kontribut — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · **Shqip** · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Versioni: 0.2.1 · Përditësuar së fundi: 2026-11-20

1. Bëni fork të këtij depoje.
2. Kopjoni `data/games/example.json` te `data/games/` dhe redaktojeni.
3. Ekzekutoni `python scripts/validate.py`.
4. Hapni një pull request — kontributet e të dhënave nuk kërkojnë programim.

## Rregullat

- Një hyrje = një skedar.
- Citoni gjithmonë një burim.
- Kontribuoni vetëm material që mund ta ndani ligjërisht (pa tekst të kopjuar me të drejta autori).
- Jini të sjellshëm: shihni Kodin e Sjelljes.

## Shtimi i një loje

1. Lexoni `docs/tutorial.md` (20 minuta) dhe mbajeni `docs/moves.md` të hapur: përshkruan çdo fushë.
2. Kopjoni `data/games/example.json` te `data/games/<id>.json`. Vetëm përshkrimi (`name`, `region`, `setup`, `moves`, `win`, `sources`) është tashmë një kontribut i vlefshëm; shtoni `rules` që loja të bëhet e luajtshme.
3. Ekzekutoni `python scripts/validate.py`, pastaj ngjitni skedarin te **Loja juaj** në aplikacion: *Valido* emërton çdo gabim.
4. Për një lojë të luajtshme shtoni `names` në `ro fr de es it hu pt`, një `status` të ndershëm dhe `notes` në `en` dhe `ro` për çdo zgjedhje që bëtë; citoni një burim për çdo rregull.
5. Shtoni numrin e lëvizjeve të para, të llogaritur me dorë, te `test/engine.test.mjs`, dhe ekzekutoni `npm test`.
6. Për të shtuar një lloj të ri lëvizjeje ose fitoreje, redaktoni `src/engine.mjs` (`MOVE_TYPES` ose `WIN_TYPES`, `compile`, `explain`), shtoni fjalitë e rregullave në të tetë gjuhët te `src/i18n.mjs`, zgjeroni `schema.json` dhe `docs/moves.md`, dhe shtoni teste.
7. Ekzekutoni `node scripts/build.mjs` dhe bëni commit `index.html` të rigjeneruar së bashku me `src/`.
