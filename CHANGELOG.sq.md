# Ditari i ndryshimeve

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · **Shqip** · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formati: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: kur shfletuesi bllokon ose nuk ka ruajtje (`localStorage`/`sessionStorage` hedhin gabim ose mungojnë), faqja tani niset me ruajtje të përkohshme në memorie në vend që të ndalojë; të dhënat nuk mbahen pasi faqja mbyllet.
- fff-kit 1.8.1: udhëzuesi që zmadhon kontrollet e vogla në 44 px tani mat edhe gjerësinë e trupit të faqes dhe të prindit, kështu që një rresht butonash nuk mund të dalë më jashtë ekranit (grupi lihet i paprekur kur zmadhimi do ta bënte shumë të gjerë).

## [0.2.0] - 2026-11-17

### Added
- Pesë lojëra të luajtshme si skedarë të dhënash te `data/games/`: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhagë 11 × 11, e thjeshtuar), secila me burime dhe shënime për zgjedhjet e bëra.
- Një motor rregullash (`src/engine.mjs`) për lojëra me dy lojtarë në tabela me rrjetë dhe grafe: vendosje, hapa, rrëshqitje, fluturim, kërcime, afrim dhe tërheqje, mill-e, kapje ruajtëse dhe e mbretit, pika të kufizuara, rregulla fitoreje dhe barazimi; një kundërshtar kompjuterik (minimax me krasitje alfa–beta).
- Ndërfaqja: një buton i etiketuar për çdo pikë (maus, prekje, tastierë, lexues ekrani), një lloj lojtari për çdo palë, zhbërje dhe ribërje, ndihmë, regjistër lëvizjesh, rregulla të shkruara në tetë gjuhë nga të dhënat e lojës, dhe loja juaj si JSON (validim, luajtje, shkarkim).
- `schema.json` i zgjeruar (tabela, copa, rregulla, status, emra, shënime); `docs/moves.md` (formati) dhe `docs/tutorial.md` (20 minuta), në anglisht dhe rumanisht, me një lojë shembull të testuar.
- Teste: `node --test` për motorin (numra lëvizjesh të llogaritur me dorë), të dhënat dhe dokumentacionin; teste shfletuesi në hub (tetë gjuhë, qasshmëri, gjendje e ruajtur armiqësore, ekrane të vegjël).
- `src/` dhe `scripts/build.mjs`: `index.html` i vetëm tani ndërtohet nga burimet, dhe `--check` e verifikon.
- ISSUES_GOOD_FIRST dhe CODE_OF_CONDUCT u përkthyen në të tetë gjuhët.
- README në anglisht, rumanisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht: seksionet e gjendjes dhe të shtrirjes së planifikuar (nga `ISSUES_GOOD_FIRST.md`).
- I instalueshëm (PWA): `manifest.webmanifest`, `sw.js` dhe ikona të gjeneruara nga kiti i përbashkët (`fff-kit/pwa`); faqja funksionon jashtë linje pas vizitës së parë mbi HTTPS.

### Changed
- Workflow-ja ekzekutohet në Ubuntu 26.04 me Node.js 26 dhe ekzekuton edhe testet dhe kontrollin e ndërtimit.

## [0.1.0] - 2026-11-13

### Added
- Skeleti fillestar: struktura, skema e të dhënave ose shembujt e parë, udhëzues kontributi në tetë gjuhë.
