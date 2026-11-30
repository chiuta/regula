# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 2026-11-22

🌐 https://regula.chiuta.ro

> Opisz dowolną tradycyjną grę planszową lub karcianą w pliku JSON i graj — jeden silnik zasad dla każdej gry.

Trade-free: bez śledzenia, bez reklam, bez kont, działa offline.

## Stan

Alfa, nadaje się do użytku: pięć klasycznych gier dla dwóch osób jest grywalnych w jednym pliku `index.html` (otwórz go offline, bez serwera) przeciwko komputerowi lub drugiej osobie; zasady każdej gry są spisane w ośmiu językach na podstawie tych samych danych, według których gra silnik, a własny plik gry można wkleić. Ograniczenia wymieniono poniżej.

## Co robi

- Gra w pięć klasycznych gier z plików danych: młynek (Nine Men's Morris), Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhagen 11 × 11, uproszczona). Każda ma pochodzenie, wskazanie, na ile pewne są zasady, uwagi o dokonanych wyborach oraz źródła.
- Każdą stronę może prowadzić człowiek, gracz losowy lub komputer na dwóch poziomach; ruchy myszą, dotykiem lub klawiaturą; cofnij, ponów, podpowiedź oraz zapis ruchów, który można skopiować.
- Spisuje zasady wybranej gry w ośmiu językach, generowane z tych samych danych, według których gra silnik, więc tekst i gra nie mogą się ze sobą rozchodzić.
- Własna gra: wklej grę jako JSON, sprawdź ją komunikatami wskazującymi błędne pole, zagraj w nią i pobierz. Nic nie jest wysyłane.
- Interfejs w ośmiu językach, motywy ciemny i jasny, opisany przycisk dla każdego punktu (czytniki ekranu, klawiatura), działa od szerokości 360 px; bez sieci, bez śledzenia.
- Można zainstalować jako aplikację; po pierwszej wizycie dostępna offline, gdy jest serwowana przez HTTPS (service worker przechowuje stronę; nic więcej nie jest zapisywane ani wysyłane). Otwarta z pobranego pliku działa tak samo, bez instalacji.

## Jak to działa

- Jeden plik JSON na grę w `data/games/`, sprawdzany przez `schema.json`; format opisuje `docs/moves.md`, a samouczek to `docs/tutorial.md` (angielski i rumuński).
- `src/engine.mjs` to silnik zasad (bez ekranu, bez sieci): kompiluje grę, wylicza legalne ruchy, stosuje je i przeszukuje drzewo algorytmem minimax z cięciami alfa–beta dla przeciwnika komputerowego.
- `src/ui.js`, `src/i18n.mjs` i `src/app.css` to interfejs; `node scripts/build.mjs` buduje pojedynczy `index.html` (`--check` sprawdza, czy się zgadza).
- `npm test` uruchamia testy silnika (liczby ruchów obliczone ręcznie), plików danych i dokumentacji; `python scripts/validate.py` sprawdza pliki JSON. Do programowania potrzebny jest Node.js 24 lub nowszy; sama strona wymaga tylko przeglądarki znającej ES2017.
- `manifest.webmanifest`, `sw.js` i ikony są tworzone przez `node scripts/build.mjs` za pomocą wspólnego zestawu (`pwa` w `src/app.json`); `--check` je także sprawdza, a `npm test` weryfikuje, czy manifest, wersja service workera i CSP zgadzają się ze stroną.

## Ograniczenia, powiedziane wprost

- Gry historyczne są rekonstrukcjami: źródła są niepełne, a współczesne wybory odnotowano przy każdej grze. To nie są zasady turniejowe.
- Hnefatafl jest uproszczony: brakuje zbicia murem tarcz (shieldwall), wygranej przez fort na krawędzi i wygranej przez otoczenie wszystkich obrońców.
- Przeciwnik komputerowy to krótkie przeszukiwanie minimax (łatwy: głębokość 2; średni: głębokość 5 z limitem węzłów); gra rozsądnie, nie doskonale. Poziom losowy rusza się na chybił trafił.
- Remisy przez powtórzenie lub przez tury bez bicia to konwencje aplikacji, odnotowane przy każdej grze. W gry karciane nie można jeszcze grać.
- Silnik obsługuje tylko gry dla dwóch osób na planszach siatkowych lub grafowych; nie ma jeszcze zasad dla kości, ukrytych kart ani większej liczby graczy.
- Brakuje tradycyjnych gier rumuńskich innych niż Moara (Țintar): ich zasady nie zostały zweryfikowane ze źródłami. Zobacz otwarte zadania.

## Wnieś wkład w 5 minut

1. Zrób fork tego repozytorium.
2. Skopiuj `data/games/example.json` do `data/games/` i edytuj.
3. Uruchom `python scripts/validate.py`.
4. Otwórz pull request — wkład w dane nie wymaga programowania.
5. Aby zmienić silnik lub interfejs, edytuj `src/`, a następnie uruchom `npm test` i `node scripts/build.mjs` (zob. `CONTRIBUTING.md`).

## Dobre pierwsze zadania

Gotowe zadania znajdziesz w `ISSUES_GOOD_FIRST.md`.

## Licencja

Kod: MIT. Wniesione dane: podaj ich źródło; są udostępniane na tej samej licencji, chyba że plik stanowi inaczej.

## Wsparcie

Jeśli ten projekt jest przydatny, możesz [postawić mi kawę](https://buymeacoffee.com/echo.of.the.strings).

## Współtwórcy

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dopisz się, wpisując `@all-contributors please add @you for data` w swoim pull requeście.
