# Prispievanie — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · **Slovenčina** · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Verzia: 0.2.1 · Naposledy aktualizované: 2026-11-20

1. Forknite tento repozitár.
2. Skopírujte `data/games/example.json` do `data/games/` a upravte ho.
3. Spustite `python scripts/validate.py`.
4. Otvorte pull request — dátové príspevky nevyžadujú programovanie.

## Pravidlá

- Jeden záznam = jeden súbor.
- Vždy uveďte zdroj.
- Prispievajte iba materiálom, ktorý môžete legálne zdieľať (žiadny skopírovaný text chránený autorským právom).
- Buďte láskaví: pozri Kódex správania.

## Pridanie hry

1. Prečítajte si `docs/tutorial.md` (20 minút) a majte otvorený `docs/moves.md`: opisuje každé pole.
2. Skopírujte `data/games/example.json` do `data/games/<id>.json`. Samotný opis (`name`, `region`, `setup`, `moves`, `win`, `sources`) je už platným príspevkom; pridajte `rules`, aby bola hra hrateľná.
3. Spustite `python scripts/validate.py`, potom vložte súbor do **Your own game** v aplikácii: *Validate* pomenuje každú chybu.
4. Pre hrateľnú hru pridajte `names` v `ro fr de es it hu pt`, úprimný `status` a `notes` v `en` a `ro` o každom rozhodnutí, ktoré ste urobili; pre každé pravidlo uveďte zdroj.
5. Pridajte do `test/engine.test.mjs` počet prvých ťahov, vypočítaný ručne, a spustite `npm test`.
6. Ak chcete pridať nový druh ťahu alebo výhry, upravte `src/engine.mjs` (`MOVE_TYPES` alebo `WIN_TYPES`, `compile`, `explain`), pridajte vety pravidiel vo všetkých ôsmich jazykoch do `src/i18n.mjs`, rozšírte `schema.json` a `docs/moves.md` a pridajte testy.
7. Spustite `node scripts/build.mjs` a commitnite novo vygenerované `index.html` spolu so `src/`.
