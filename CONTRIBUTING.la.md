# Contribuere — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · **Latina**

Versio: 0.2.1 · Ultima renovatio: 2026-11-20

1. Hoc repositorium fork.
2. `data/games/example.json` in `data/games/` copia et eum muta.
3. `python scripts/validate.py` curre.
4. Pull request aperi — contributiones datorum nullam programmationem requirunt.

## Regulae

- Una inscriptio = unus fasciculus.
- Semper fontem cita.
- Solum materiam confer quam licite communicare potes (nullus textus sub iure auctoris copiatus).
- Benignus esto: vide Codicem Conduct.

## Ludum addere

1. `docs/tutorial.md` lege (20 minuta) et `docs/moves.md` apertum tene: omnem campum describit.
2. `data/games/example.json` in `data/games/<id>.json` copia. Sola descriptio (`name`, `region`, `setup`, `moves`, `win`, `sources`) iam contributio valida est; `rules` adde ut ludus lusibilis fiat.
3. `python scripts/validate.py` curre, deinde fasciculum in **Your own game** in applicatione insere: *Validate* omnem errorem nominat.
4. Pro ludo lusibili `names` in `ro fr de es it hu pt`, `status` sincerum et `notes` in `en` et `ro` de omni electione a te facta adde; pro omni regula fontem cita.
5. Numerum primorum motuum, manu computatum, ad `test/engine.test.mjs` adde, et `npm test` curre.
6. Ad novum genus motus vel victoriae addendum, `src/engine.mjs` muta (`MOVE_TYPES` vel `WIN_TYPES`, `compile`, `explain`), sententias regularum in omnibus octo linguis ad `src/i18n.mjs` adde, `schema.json` et `docs/moves.md` extende, et probationes adde.
7. `node scripts/build.mjs` curre et `index.html` regeneratum cum `src/` committe.
