# Współtworzenie — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · **Polski** · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 2026-11-20

1. Zrób fork tego repozytorium.
2. Skopiuj `data/games/example.json` do `data/games/` i edytuj go.
3. Uruchom `python scripts/validate.py`.
4. Otwórz pull request — wkład w dane nie wymaga programowania.

## Zasady

- Jeden wpis = jeden plik.
- Zawsze podawaj źródło.
- Wnoś tylko materiał, którym wolno Ci legalnie się dzielić (żadnego kopiowanego tekstu chronionego prawem autorskim).
- Bądź uprzejmy: zob. Kodeks postępowania.

## Dodawanie gry

1. Przeczytaj `docs/tutorial.md` (20 minut) i trzymaj otwarty `docs/moves.md`: opisuje każde pole.
2. Skopiuj `data/games/example.json` do `data/games/<id>.json`. Sam opis (`name`, `region`, `setup`, `moves`, `win`, `sources`) jest już prawidłowym wkładem; dodaj `rules`, aby gra była grywalna.
3. Uruchom `python scripts/validate.py`, a następnie wklej plik w **Twoja własna gra** w aplikacji: *Waliduj* wskazuje każdy błąd.
4. Dla gry grywalnej dodaj `names` w `ro fr de es it hu pt`, uczciwy `status` i `notes` w `en` i `ro` o każdym dokonanym wyborze; podaj źródło dla każdej reguły.
5. Dodaj do `test/engine.test.mjs` liczbę pierwszych ruchów, obliczoną ręcznie, i uruchom `npm test`.
6. Aby dodać nowy rodzaj ruchu lub wygranej, edytuj `src/engine.mjs` (`MOVE_TYPES` lub `WIN_TYPES`, `compile`, `explain`), dodaj zdania reguł we wszystkich ośmiu językach do `src/i18n.mjs`, rozszerz `schema.json` i `docs/moves.md` oraz dodaj testy.
7. Uruchom `node scripts/build.mjs` i zatwierdź ponownie wygenerowane `index.html` razem z `src/`.
