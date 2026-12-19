# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina** · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Versio: 0.2.1 · Novissime renovatum: 2026-11-22

🌐 https://regula.chiuta.ro

> Describe quemlibet ludum tabulae vel chartarum traditicium in fasciculo JSON et lude eum — unum machinamentum regularum pro omni ludo.

Trade-free: sine vestigatione, sine praeconiis, sine rationibus, sine nexu operatur.

## Status

Alpha, usui apta: quinque ludi classici duobus lusoribus destinati in fasciculo unico `index.html` (aperi eum sine nexu, sine servitro) contra computatrum vel alium hominem ludi possunt; regulae cuiusque ludi octo linguis scriptae sunt ex eisdem datis quae machinamentum ludit, et fasciculum ludi proprium inserere potes. Fines infra enumerantur.

## Quid faciat

- Quinque ludos classicos ex fasciculis datorum ludit: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Hafnia 11 × 11, simplificatus). Quisque originem habet, declarationem de certitudine regularum, notas de electionibus factis, et fontes.
- Utraque pars esse potest homo, lusor fortuitus vel computatrum in duobus gradibus; motus mure, tactu vel claviatura; retractatio motus, iteratio, monitum et tabula motuum quam describere potes.
- Regulas ludi electi octo linguis scribit, ex eisdem datis genitas quae machinamentum ludit, ut textus et ludus inter se discrepare non possint.
- Ludus tuus: ludum ut JSON insere, eum nuntiis valida quae campum errantem nominant, lude eum et deprome. Nihil in rete mittitur.
- Interfacies octo linguis, themata obscura et clara, bulla inscripta pro quoque puncto (lectores scaenae, claviatura), a latitudine 360 px operatur; sine rete, sine vestigatione.
- Ut applicatio installari potest et post primam visitationem sine nexu praesto est, cum per HTTPS praebetur (service worker paginam servat; nihil aliud reponitur vel mittitur). Ex fasciculo deprompto apertum eodem modo operatur, sine installatione.

## Quomodo operetur

- Unus fasciculus JSON pro quoque ludo in `data/games/`, a `schema.json` probatus; forma in `docs/moves.md` describitur et institutio est `docs/tutorial.md` (Anglice et Romanice).
- `src/engine.mjs` est machinamentum regularum (sine scaena, sine rete): ludum compilat, motus licitos enumerat, eos applicat, et pro adversario computatrali per minimax cum amputatione alpha–beta quaerit.
- `src/ui.js`, `src/i18n.mjs` et `src/app.css` interfaciem constituunt; `node scripts/build.mjs` unicum `index.html` aedificat (`--check` verificat ut congruat).
- `npm test` probationes machinamenti (numeros motuum manu computatos), fasciculorum datorum et documentorum exsequitur; `python scripts/validate.py` fasciculos JSON examinat. Ad evolutionem requiritur Node.js 24 vel recentior; ipsa pagina tantum navigatrum requirit quod ES2017 novit.
- `manifest.webmanifest`, `sw.js` et icones a `node scripts/build.mjs` per instrumentum commune (`pwa` in `src/app.json`) producuntur; `--check` eos quoque verificat, et `npm test` examinat ut manifestum, versio service worker et CSP cum pagina congruant.

## Fines, aperte dicti

- Ludi historici sunt reconstructiones: fontes imperfecti sunt, et electiones recentiores in quoque ludo notantur. Hae non sunt regulae certaminum.
- Hnefatafl simplificatus est: desunt captura muro scutorum, victoria per arcem in margine, et victoria per circumventionem omnium defensorum.
- Adversarius computatralis est brevis quaestio minimax (facilis: profunditas 2; media: profunditas 5 cum limite nodorum); sensate ludit, non perfecte. Gradus fortuitus fortuito movet.
- Pares exitus per iterationem vel per motus sine captura sunt conventiones applicationis, in quoque ludo notatae. Ludi chartarum nondum ludi possunt.
- Machinamentum tantum ludos duorum lusorum in tabulis cancellatis vel graphicis tractat; regulae pro talis, chartis occultis vel pluribus lusoribus nondum exstant.
- Ludi Romanici traditicii praeter Moara (Țintar) desunt: regulae eorum ex fontibus non sunt verificatae. Vide munera aperta.

## Contributio in quinque minutis

1. Fac furcam huius repositorii.
2. Exscribe `data/games/example.json` in `data/games/` et eum muta.
3. Exsequere `python scripts/validate.py`.
4. Aperi pull request — contributiones datorum programmationem non requirunt.
5. Ut machinamentum vel interfaciem mutes, `src/` muta, deinde exsequere `npm test` et `node scripts/build.mjs` (vide `CONTRIBUTING.md`).

## Prima munera bona

Vide `ISSUES_GOOD_FIRST.md` pro muneribus paratis.

## Licentia

Codex: Apache-2.0. Data collata: fontem eorum indica; sub eadem licentia eduntur, nisi fasciculus aliud dicit.

## Auxilium

Si hoc projectum tibi utile est, potes [mihi capulum emere](https://buymeacoffee.com/echo.of.the.strings).

## Collaboratores

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Adde te scribendo `@all-contributors please add @you for data` in pull request tuo.
