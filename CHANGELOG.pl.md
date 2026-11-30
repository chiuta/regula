# Dziennik zmian

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · **Polski** · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Zmieniono
- fff-kit 1.8.1: gdy przeglądarka blokuje pamięć lub jej nie ma (`localStorage`/`sessionStorage` zgłaszają błąd lub nie istnieją), strona startuje teraz z tymczasową pamięcią w RAM zamiast się zatrzymać; dane nie są zachowywane po zamknięciu strony.
- fff-kit 1.8.1: przewodnik powiększający małe kontrolki do 44 px mierzy teraz także szerokość treści strony i elementu nadrzędnego, więc rząd przycisków nie może już wyjść poza ekran (grupa pozostaje nietknięta, gdy powiększenie uczyniłoby ją zbyt szeroką).

## [0.2.0] - 2026-11-17

### Dodano
- Pięć grywalnych gier jako pliki danych w `data/games/`: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhaga 11 × 11, uproszczona), każda ze źródłami i notatkami o dokonanych wyborach.
- Silnik reguł (`src/engine.mjs`) dla gier dwuosobowych na planszach siatkowych i grafowych: stawianie, kroki, ślizgi, latanie, skoki, zbliżenie i oddalenie, młynki, bicie przez otoczenie i bicie króla, punkty ograniczone, reguły wygranej i remisu; przeciwnik komputerowy (minimax z obcinaniem alfa–beta).
- Interfejs: opisany przycisk dla każdego punktu (mysz, dotyk, klawiatura, czytnik ekranu), typ gracza dla każdej strony, cofnij i ponów, podpowiedź, zapis ruchów, reguły napisane w ośmiu językach na podstawie danych gry oraz własna gra jako JSON (walidacja, rozgrywka, pobranie).
- Rozszerzony `schema.json` (plansza, pionki, reguły, status, nazwy, notatki); `docs/moves.md` (format) i `docs/tutorial.md` (20 minut), po angielsku i rumuńsku, z przetestowaną przykładową grą.
- Testy: `node --test` dla silnika (liczby ruchów obliczone ręcznie), danych i dokumentacji; testy przeglądarkowe w hubie (osiem języków, dostępność, wrogi zapisany stan, małe ekrany).
- `src/` i `scripts/build.mjs`: pojedynczy `index.html` jest teraz budowany ze źródeł, a `--check` go weryfikuje.
- ISSUES_GOOD_FIRST i CODE_OF_CONDUCT przetłumaczone na wszystkie osiem języków.
- README po angielsku, rumuńsku, francusku, włosku, hiszpańsku, portugalsku, niemiecku i węgiersku: sekcje stanu i planowanego zakresu (wywiedzione z `ISSUES_GOOD_FIRST.md`).
- Możliwość instalacji (PWA): `manifest.webmanifest`, `sw.js` i ikony wygenerowane przez wspólny zestaw (`fff-kit/pwa`); strona działa offline po pierwszej wizycie przez HTTPS.

### Zmieniono
- Workflow działa na Ubuntu 26.04 z Node.js 26 i uruchamia także testy oraz sprawdzenie budowy.

## [0.1.0] - 2026-11-13

### Dodano
- Początkowy szkielet: struktura, schemat danych lub pierwsze przykłady, przewodniki dla współtwórców w ośmiu językach.
