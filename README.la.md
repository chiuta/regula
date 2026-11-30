# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

Versio: 0.2.1 · Ultima renovatio: 2026-11-22

🌐 https://regula.chiuta.ro

> Quemlibet ludum tabulae vel chartarum traditicium in tabella JSON describe et lude — unum regularum machinamentum pro omnibus ludis.

Trade-free: sine vestigatione, sine publicitate, sine rationibus, sine rete operatur.

## Status

Alpha, usui apta: quinque ludi classici duorum ludentium in unica tabella `index.html` ludi possunt (aperi eam sine rete, sine servitore) contra computatrum vel contra alium hominem; regulae cuiusque ludi octo linguis scriptae sunt ex iisdem datis quibus machinamentum ludit, et tabellam ludi tui inserere potes. Limites infra enumerantur.

## Quid faciat

- Quinque ludos classicos ex tabellis datorum ludit: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhagen 11 × 11, simplificatus). Quisque originem habet, indicationem quam certae sint regulae, notas de electionibus factis, et fontes.
- Quaeque pars esse potest homo, ludens fortuitus, vel computatrum duobus gradibus; motus mure, tactu vel claviatura; retractare, iterare, monitum, et tabula motuum quam describere potes.
- Regulas ludi electi octo linguis scribit, ex iisdem datis genitas quibus machinamentum ludit, ut textus et ludus inter se discrepare non possint.
- Ludus tuus proprius: ludum ut JSON insere, eum nuntiis valida quae campum vitiosum nominant, lude eum et deprome. Nihil in rete mittitur.
- Interfacies octo linguis, themata obscurum et lucidum, bulla titulata pro quoque puncto (lectores scaenae, claviatura), a latitudine 360 px operatur; sine rete, sine vestigatione.
- Ut applicatio institui potest et post primam visitationem sine rete praesto est cum per HTTPS praebetur (service worker paginam servat; nihil aliud servatur vel mittitur). Ex tabella depromptā apertus eodem modo operatur, sine institutione.

## Quomodo operetur

- Una tabella JSON pro ludo in `data/games/`, per `schema.json` probata; forma in `docs/moves.md` describitur et institutio est `docs/tutorial.md` (Anglice et Romanice).
- `src/engine.mjs` est regularum machinamentum (sine scaena, sine rete): ludum compilat, motus legitimos enumerat, eos applicat, et per minimax cum abscisione alpha–beta pro adversario computatrali quaerit.
- `src/ui.js`, `src/i18n.mjs` et `src/app.css` sunt interfacies; `node scripts/build.mjs` unicam `index.html` aedificat (`--check` verificat ut congruat).
- `npm test` probationes machinamenti (numeri motuum manu computati), tabellarum datorum et documentorum exsequitur; `python scripts/validate.py` tabellas JSON examinat. Ad evolutionem Node.js 24 vel recentior requiritur; ipsa pagina tantum navigatrum ES2017 intellegens requirit.
- `manifest.webmanifest`, `sw.js` et icones per `node scripts/build.mjs` producuntur per instrumentarium commune (`pwa` in `src/app.json`); `--check` etiam eas verificat, et `npm test` examinat ut manifestum, versio service worker et CSP cum pagina congruant.

## Limites, aperte dicti

- Ludi historici sunt reconstructiones: fontes imperfecti sunt, et electiones modernae pro quoque ludo notantur. Hae non sunt regulae certaminum.
- Hnefatafl simplificatus est: desunt captura muro scutorum (shieldwall), victoria arce in margine, et victoria omnibus defensoribus circumdatis.
- Adversarius computatrum brevis quaestio minimax est (facilis: profunditas 2; mediocris: profunditas 5 cum limite nodorum); sensate ludit, non perfecte. Gradus fortuitus fortuito movet.
- Paria ex repetitione vel ex vicibus sine captura sunt conventiones applicationis, pro quoque ludo notatae. Ludi chartarum nondum ludi possunt.
- Machinamentum tantum ludos duorum ludentium in tabulis reticulatis vel graphicis tractat; nondum sunt regulae pro talis, chartis occultis, vel pluribus ludentibus.
- Desunt ludi Romaniae traditicii praeter Moara (Țintar): regulae eorum cum fontibus non sunt comprobatae. Vide quaestiones apertas.

## Contribue in quinque minutis

1. Hoc repositorium furca (fork).
2. Describe `data/games/example.json` in `data/games/` et eum muta.
3. Exsequere `python scripts/validate.py`.
4. Aperi pull request — contributiones datorum programmationem non requirunt.
5. Ad machinamentum vel interfaciem mutandam, `src/` muta, deinde exsequere `npm test` et `node scripts/build.mjs` (vide `CONTRIBUTING.md`).

## Primae quaestiones bonae

Vide `ISSUES_GOOD_FIRST.md` pro muneribus paratis.

## Licentia

Codex: MIT. Data collata: fontem eorum indica; sub eadem licentia eduntur nisi tabella aliter dicit.

## Auxilium

Si hoc propositum tibi utile est, potes [mihi capulum emere](https://buymeacoffee.com/echo.of.the.strings).

## Contributores

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Te ipsum adde per `@all-contributors please add @you for data` in pull request tuo.
