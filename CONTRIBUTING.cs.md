# Jak přispívat — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · **Čeština** · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Verze: 0.2.1 · Naposledy aktualizováno: 2026-11-20

1. Forkněte tento repozitář.
2. Zkopírujte `data/games/example.json` do `data/games/` a upravte ho.
3. Spusťte `python scripts/validate.py`.
4. Otevřete pull request — datové příspěvky nevyžadují programování.

## Pravidla

- Jeden záznam = jeden soubor.
- Vždy uveďte zdroj.
- Přispívejte jen materiálem, který smíte legálně sdílet (žádný zkopírovaný text chráněný autorským právem).
- Buďte laskaví: viz Kodex chování.

## Přidání hry

1. Přečtěte si `docs/tutorial.md` (20 minut) a mějte otevřený `docs/moves.md`: popisuje každé pole.
2. Zkopírujte `data/games/example.json` do `data/games/<id>.json`. Samotný popis (`name`, `region`, `setup`, `moves`, `win`, `sources`) je už platným příspěvkem; přidejte `rules`, aby byla hra hratelná.
3. Spusťte `python scripts/validate.py`, poté vložte soubor do **Vaše vlastní hra** v aplikaci: *Validovat* pojmenuje každou chybu.
4. Pro hratelnou hru přidejte `names` v `ro fr de es it hu pt`, poctivý `status` a `notes` v `en` a `ro` ke každé volbě, kterou jste učinili; u každého pravidla uveďte zdroj.
5. Přidejte do `test/engine.test.mjs` ručně spočítaný počet prvních tahů a spusťte `npm test`.
6. Chcete-li přidat nový druh tahu nebo výhry, upravte `src/engine.mjs` (`MOVE_TYPES` nebo `WIN_TYPES`, `compile`, `explain`), přidejte věty pravidel ve všech osmi jazycích do `src/i18n.mjs`, rozšiřte `schema.json` a `docs/moves.md` a přidejte testy.
7. Spusťte `node scripts/build.mjs` a commitněte znovu vygenerovaný `index.html` společně se `src/`.
