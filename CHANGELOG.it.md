# Registro delle modifiche

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · **Italiano** · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Non rilasciato]

## [0.2.1] - 2026-11-20

### Modificato
- fff-kit 1.8.1: quando il browser blocca l’archiviazione o ne è privo (`localStorage`/`sessionStorage` generano un errore o mancano), la pagina si avvia con un’archiviazione temporanea in memoria invece di fermarsi; i dati non vengono conservati dopo la chiusura della pagina.
- fff-kit 1.8.1: la guida che ingrandisce i controlli piccoli a 44 px misura ora anche la larghezza del corpo della pagina e dell’elemento genitore, quindi una riga di pulsanti non può più uscire dallo schermo (il gruppo resta intatto quando l’ingrandimento lo renderebbe troppo largo).

## [0.2.0] - 2026-11-17

### Aggiunto
- Cinque giochi giocabili come file di dati in `data/games/`: Mulino, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenaghen 11 × 11, semplificato), ciascuno con fonti e note sulle scelte fatte.
- Un motore di regole (`src/engine.mjs`) per giochi a due su tavolieri a griglia e a grafo: piazzamento, passi, scivolamenti, volo, salti, avvicinamento e allontanamento, mulini, cattura per custodia e del re, punti riservati, regole di vittoria e di patta; un avversario computer (minimax con potatura alfa–beta).
- Interfaccia: un pulsante con etichetta per ogni punto (mouse, tocco, tastiera, lettore di schermo), un tipo di giocatore per ogni lato, annulla e ripeti, suggerimento, registro delle mosse, regole scritte in otto lingue dai dati del gioco e il tuo gioco come JSON (convalida, gioco, download).
- `schema.json` esteso (board, pieces, rules, status, names, notes); `docs/moves.md` (il formato) e `docs/tutorial.md` (20 minuti), in inglese e rumeno, con un gioco di esempio testato.
- Test: `node --test` per il motore (numeri di mosse calcolati a mano), i dati e la documentazione; test del browser nell’hub (otto lingue, accessibilità, stato memorizzato ostile, schermi piccoli).
- `src/` e `scripts/build.mjs`: l’unico `index.html` è ora costruito dai sorgenti e `--check` lo verifica.
- ISSUES_GOOD_FIRST e CODE_OF_CONDUCT tradotti in tutte e otto le lingue.
- README in inglese, rumeno, francese, italiano, spagnolo, portoghese, tedesco e ungherese: sezioni di stato e di ambito previsto (derivate da `ISSUES_GOOD_FIRST.md`).
- Installabile (PWA): `manifest.webmanifest`, `sw.js` e le icone sono generati dal kit comune (`fff-kit/pwa`); la pagina funziona offline dopo la prima visita via HTTPS.

### Modificato
- Il workflow gira su Ubuntu 26.04 con Node.js 26 ed esegue anche i test e il controllo della build.

## [0.1.0] - 2026-11-13

### Aggiunto
- Scheletro iniziale: struttura, schema dei dati o primi esempi, guide al contributo in otto lingue.
