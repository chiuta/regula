# Deñişiklikler jurnalı

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · **Qırımtatarca** · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Biçim: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: brauzer saqlavnı bloklağanda yaki saqlav olmağanda (`localStorage`/`sessionStorage` hata ata yaki yoq), saife endi toqtamaq yerine vaqtlıq hafıza içi saqlav ile başlay; malümat saife qapatılğanda saqlanmay.
- fff-kit 1.8.1: kiçik idare elementlerini 44 px'ge büyütken qılavuz endi saife bedeniniñ ve ata elementniñ kenişligini de ölçey, şuña köre töşmeler sırası ekrandan çıqa almay (büyütüv grupnı pek keñ yapacaq olsa, grupa tiyilmey).

## [0.2.0] - 2026-11-17

### Added
- `data/games/` içinde malümat dosyeleri olaraq beş oynalğan oyun: Doquz Taş Değirmeni (Nine Men's Morris), Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopengagen 11 × 11, sadeleştirilgen), er biri çeşmeleri ve yapılğan saylavlar aqqında notlar ile.
- Qafes ve graf tahtalarında eki oyunçılı oyunlar içün qaide motorı (`src/engine.mjs`): qoyuv, adımlar, sürüşüvler, uçuv, atlavlar, yaqınlaşuv ve çekilüv, değirmenler, qoruyıcı ve şah almaq, çeklengen noqtalar, utuş ve beraberlik qaideleri; kompyuter raqibi (alfa–beta budalı minimaks).
- İnterfeys: er noqta içün yaftalı töşme (sıçan, dokunuv, klaviatura, ekran oquvcı), er taraf içün oyunçı türü, keri al ve tekrarla, ima, areketler qaydı, oyun malümatından sekiz tilde yazılğan qaideler, ve JSON olaraq öz oyunıñız (doğrula, oyna, yükle).
- Kenişletilgen `schema.json` (tahta, taşlar, qaideler, hal, adlar, notlar); `docs/moves.md` (format) ve `docs/tutorial.md` (20 daqqa), ingilizce ve romence, sınalğan nümune oyun ile.
- Sınavlar: motor içün `node --test` (areket sanları qol ile esaplanğan), malümat ve hüjjetler; hub'da brauzer sınavları (sekiz til, erişilebilirlik, düşmancıl saqlanğan vaziyet, kiçik ekranlar).
- `src/` ve `scripts/build.mjs`: yalğız `index.html` endi çeşmelerden qurula, ve `--check` onı tekşere.
- ISSUES_GOOD_FIRST ve CODE_OF_CONDUCT sekiz tilge tercime etildi.
- İngiliz, romen, fransız, italyan, ispan, portugal, alman ve macar tillerinde README: hal ve planlaştırılğan çevre bölükleri (`ISSUES_GOOD_FIRST.md`'den alınğan).
- Quralabile (PWA): `manifest.webmanifest`, `sw.js` ve ortaq qıt (`fff-kit/pwa`) tarafından yaratılğan işaretler; saife HTTPS üzerinden ilk ziyaretten soñra ofline çalışa.

### Changed
- Workflow Ubuntu 26.04'te Node.js 26 ile çalışa ve sınavlarnı ve qurma tekşerüvini de çalıştıra.

## [0.1.0] - 2026-11-13

### Added
- İptidaiy iskelet: qurulış, malümat şeması yaki ilk nümuneler, sekiz tilde iştirak qılavuzları.
