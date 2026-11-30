# Συνεισφορά — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · **Ελληνικά** · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Έκδοση: 0.2.1 · Τελευταία ενημέρωση: 2026-11-20

1. Κάντε fork αυτό το αποθετήριο.
2. Αντιγράψτε το `data/games/example.json` στο `data/games/` και επεξεργαστείτε το.
3. Εκτελέστε `python scripts/validate.py`.
4. Ανοίξτε ένα pull request — οι συνεισφορές δεδομένων δεν απαιτούν προγραμματισμό.

## Κανόνες

- Μία καταχώριση = ένα αρχείο.
- Να παραθέτετε πάντα πηγή.
- Συνεισφέρετε μόνο υλικό που μπορείτε νόμιμα να μοιραστείτε (χωρίς αντιγραμμένο κείμενο υπό πνευματικά δικαιώματα).
- Να είστε ευγενικοί: βλ. Κώδικα Δεοντολογίας.

## Προσθήκη παιχνιδιού

1. Διαβάστε το `docs/tutorial.md` (20 λεπτά) και κρατήστε ανοιχτό το `docs/moves.md`: περιγράφει κάθε πεδίο.
2. Αντιγράψτε το `data/games/example.json` στο `data/games/<id>.json`. Η περιγραφή και μόνο (`name`, `region`, `setup`, `moves`, `win`, `sources`) είναι ήδη έγκυρη συνεισφορά· προσθέστε `rules` για να γίνει το παιχνίδι παιχνιδεύσιμο.
3. Εκτελέστε `python scripts/validate.py`, έπειτα επικολλήστε το αρχείο στο **Your own game** της εφαρμογής: το *Validate* κατονομάζει κάθε λάθος.
4. Για ένα παιχνίδι που παίζεται, προσθέστε `names` στα `ro fr de es it hu pt`, μια ειλικρινή `status` και `notes` στα `en` και `ro` για κάθε επιλογή που κάνατε· παραθέστε πηγή για κάθε κανόνα.
5. Προσθέστε τον αριθμό των πρώτων κινήσεων, υπολογισμένο με το χέρι, στο `test/engine.test.mjs`, και εκτελέστε `npm test`.
6. Για να προσθέσετε νέο είδος κίνησης ή νίκης, επεξεργαστείτε το `src/engine.mjs` (`MOVE_TYPES` ή `WIN_TYPES`, `compile`, `explain`), προσθέστε τις προτάσεις κανόνων και στις οκτώ γλώσσες στο `src/i18n.mjs`, επεκτείνετε τα `schema.json` και `docs/moves.md`, και προσθέστε δοκιμές.
7. Εκτελέστε `node scripts/build.mjs` και κάντε commit το αναδημιουργημένο `index.html` μαζί με το `src/`.
