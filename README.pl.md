# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 2026-11-22

🌐 https://regula.chiuta.ro

> Opisz dowolną tradycyjną grę planszową lub karcianą w pliku JSON i graj w nią — jeden silnik reguł dla każdej gry.

Trade-free: bez śledzenia, bez reklam, bez kont, działa offline.

## Status

Alfa, nadająca się do użycia: pięć klasycznych gier dla dwóch osób jest grywalnych w jednym pliku `index.html` (otwórz go offline, bez serwera) przeciwko komputerowi lub drugiej osobie; reguły każdej gry są wypisane w ośmiu językach z tych samych danych, według których gra silnik, i możesz wkleić własny plik gry. Ograniczenia wymieniono poniżej.

## Co robi

- Gra w pięć klasycznych gier z plików danych: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhaga 11 × 11, uproszczona). Każda ma pochodzenie, informację o tym, jak pewne są reguły, notatki o dokonanych wyborach i źródła.
- Każdą stronę może prowadzić osoba, losowy gracz albo komputer na dwóch poziomach; ruchy myszą, dotykiem lub klawiaturą; cofnij, ponów, podpowiedź i zapis ruchów, który można skopiować.
- Wypisuje reguły wybranej gry w ośmiu językach, wygenerowane z tych samych danych, według których gra silnik, więc tekst i gra nie mogą się ze sobą rozmijać.
- Własna gra: wklej grę jako JSON, sprawdź ją komunikatami wskazującymi błędne pole, zagraj w nią i pobierz. Nic nie jest wysyłane.
- Interfejs w ośmiu językach, ciemny i jasny motyw, opisany przycisk dla każdego punktu (czytniki ekranu, klawiatura), działa od szerokości 360 px; bez sieci, bez śledzenia.
- Można ją zainstalować jako aplikację, a po pierwszej wizycie jest dostępna offline, gdy jest serwowana przez HTTPS (service worker przechowuje stronę; nic więcej nie jest zapisywane ani wysyłane). Otwarta z pobranego pliku działa tak samo, bez instalacji.

## Jak to działa

- Jeden plik JSON na grę w `data/games/`, sprawdzany przez `schema.json`; format opisano w `docs/moves.md`, a samouczek to `docs/tutorial.md` (po angielsku i rumuńsku).
- `src/engine.mjs` to silnik reguł (bez ekranu, bez sieci): kompiluje grę, wylicza dozwolone ruchy, stosuje je i przeszukuje minimaksem z przycinaniem alfa–beta dla przeciwnika komputerowego.
- `src/ui.js`, `src/i18n.mjs` i `src/app.css` tworzą interfejs; `node scripts/build.mjs` buduje pojedynczy `index.html` (`--check` sprawdza, czy się zgadza).
- `npm test` uruchamia testy silnika (liczby ruchów policzone ręcznie), plików danych i dokumentacji; `python scripts/validate.py` sprawdza pliki JSON. Do programowania potrzebny jest Node.js 24 lub nowszy; sama strona wymaga tylko przeglądarki znającej ES2017.
- `manifest.webmanifest`, `sw.js` i ikony powstają dzięki `node scripts/build.mjs` przez wspólny zestaw (`pwa` w `src/app.json`); `--check` sprawdza również je, a `npm test` kontroluje, czy manifest, wersja service workera i CSP zgadzają się ze stroną.

## Ograniczenia, powiedziane wprost

- Gry historyczne są rekonstrukcjami: źródła są niepełne, a współczesne wybory odnotowano przy każdej grze. To nie są reguły turniejowe.
- Hnefatafl jest uproszczony: brakuje bicia murem tarcz, zwycięstwa przez fort na krawędzi i zwycięstwa przez otoczenie wszystkich obrońców.
- Przeciwnik komputerowy to krótkie przeszukiwanie minimaksem (łatwy: głębokość 2; średni: głębokość 5 z limitem węzłów); gra rozsądnie, nie doskonale. Poziom losowy rusza się losowo.
- Remisy przez powtórzenie lub przez ruchy bez bicia to konwencje aplikacji, odnotowane przy każdej grze. W gry karciane nie można jeszcze grać.
- Silnik obsługuje tylko gry dwuosobowe na planszach kratowych lub grafowych; nie ma jeszcze reguł dla kości, ukrytych kart ani większej liczby graczy.
- Brakuje tradycyjnych rumuńskich gier poza Moara (Țintar): ich reguł nie zweryfikowano ze źródłami. Zobacz otwarte zadania.

## Wkład w 5 minut

1. Zrób fork tego repozytorium.
2. Skopiuj `data/games/example.json` do `data/games/` i zmodyfikuj go.
3. Uruchom `python scripts/validate.py`.
4. Otwórz pull request — wkład w dane nie wymaga programowania.
5. Aby zmienić silnik lub interfejs, edytuj `src/`, a potem uruchom `npm test` i `node scripts/build.mjs` (zobacz `CONTRIBUTING.md`).

## Dobre pierwsze zadania

Gotowe zadania znajdziesz w `ISSUES_GOOD_FIRST.md`.

## Licencja

Kod: Apache-2.0. Wnoszone dane: podaj ich źródło; są wydawane na tej samej licencji, chyba że plik stanowi inaczej.

## Wsparcie

Jeśli ten projekt jest dla ciebie przydatny, możesz [postawić mi kawę](https://buymeacoffee.com/echo.of.the.strings).

## Współtwórcy

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dodaj siebie, wpisując `@all-contributors please add @you for data` w swoim pull requeście.
