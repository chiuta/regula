# Πρώτα εύκολα issues

[English](ISSUES_GOOD_FIRST.md) · [Română](ISSUES_GOOD_FIRST.ro.md) · [Français](ISSUES_GOOD_FIRST.fr.md) · [Italiano](ISSUES_GOOD_FIRST.it.md) · [Español](ISSUES_GOOD_FIRST.es.md) · [Português](ISSUES_GOOD_FIRST.pt.md) · [Deutsch](ISSUES_GOOD_FIRST.de.md) · [Magyar](ISSUES_GOOD_FIRST.hu.md) · [Українська](ISSUES_GOOD_FIRST.uk.md) · [Romani čhib](ISSUES_GOOD_FIRST.rmy.md) · [Türkçe](ISSUES_GOOD_FIRST.tr.md) · [Qırımtatarca](ISSUES_GOOD_FIRST.crh.md) · [Русский](ISSUES_GOOD_FIRST.ru.md) · [Српски](ISSUES_GOOD_FIRST.sr.md) · [Slovenčina](ISSUES_GOOD_FIRST.sk.md) · [Български](ISSUES_GOOD_FIRST.bg.md) · [Hrvatski](ISSUES_GOOD_FIRST.hr.md) · **Ελληνικά** · [ייִדיש](ISSUES_GOOD_FIRST.yi.md) · [Čeština](ISSUES_GOOD_FIRST.cs.md) · [Polski](ISSUES_GOOD_FIRST.pl.md) · [Հայերեն](ISSUES_GOOD_FIRST.hy.md) · [Русиньскый язык](ISSUES_GOOD_FIRST.rue.md) · [Shqip](ISSUES_GOOD_FIRST.sq.md) · [Македонски](ISSUES_GOOD_FIRST.mk.md) · [Esperanto](ISSUES_GOOD_FIRST.eo.md) · [Latina](ISSUES_GOOD_FIRST.la.md)

- [ ] Προσθέστε το Three Men’s Morris ως ενσωματωμένο παιχνίδι: ξεκινήστε από το `docs/examples/three-mens-morris.json`, συγκρίνετε την παραλλαγή με δύο ακόμη πηγές, προσθέστε τα ονόματα σε επτά γλώσσες και μεταφέρετε το αρχείο στο `data/games/`
- [ ] Ζητήστε από φυσικούς ομιλητές να ελέγξουν τα γαλλικά, ιταλικά, ισπανικά, πορτογαλικά, γερμανικά και ουγγρικά κείμενα: τα `notes` των πέντε παιχνιδιών και τις προτάσεις κανόνων (`r_*`) στο `src/i18n.mjs`
- [ ] Προσθέστε παραδοσιακά ρουμανικά επιτραπέζια παιχνίδια για δύο παίκτες χωρίς ζάρια (ρωτήστε μεγαλύτερους συγγενείς, παραθέστε βιβλίο ή σελίδα για κάθε κανόνα) ως αρχεία δεδομένων
- [ ] Προσθέστε τα Six Men’s Morris και Twelve Men’s Morris ως αρχεία δεδομένων, με παρατιθέμενη πηγή για τους κανόνες (οι μύλοι υποστηρίζονται ήδη)
- [ ] Προσθέστε στη μηχανή τους κανόνες tafl που λείπουν: τη σύλληψη shieldwall, τη νίκη των αμυνομένων με φρούριο στην άκρη και τη νίκη με περικύκλωση όλων των αμυνομένων (νέα πεδία `rules`, προτάσεις σε οκτώ γλώσσες, δοκιμές)
- [ ] Προσθέστε άλλες παραλλαγές tafl ως δεδομένα (Brandubh, Tablut, Fetlar), καθεμία με τις πηγές της και τις διαφορές της από τους κανόνες Copenhagen
- [ ] Προσθέστε την εισαγωγή μιας αποθηκευμένης καταγραφής: επικολλήστε μια λίστα κινήσεων και αναπαραγάγετέ την στο ταμπλό
- [ ] Προσθέστε ένα ισχυρότερο επίπεδο υπολογιστή (για παράδειγμα επαναληπτική εμβάθυνση με πίνακα μεταθέσεων) και δοκιμάστε ότι νικά το τρέχον μεσαίο επίπεδο
- [ ] Σχεδιάστε ζάρια και άλλη τύχη για τον μορφότυπο (ρίψη με seed, ώστε οι καταγραφές να αναπαράγονται) και γράψτε την πρόταση στο `docs/`
- [ ] Προσθέστε τρία παραδείγματα επιτραπέζιων παιχνιδιών με κάρτες με μια ενότητα `deck` στο σχήμα (δεν παίζονται ακόμη: περιγράψτε τα, με πηγές)

Δημιουργήστε τα όλα στο GitHub με το `scripts/create_issues.sh` (χρειάζεται το CLI `gh`).
