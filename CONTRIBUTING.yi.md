# בײַטראָגן — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · **ייִדיש** · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

ווערסיע: 0.2.1 · לעצטע אַקטואַליזירונג: 2026-11-20

1. פֿאָרקט דעם רעפּאָזיטאָריע.
2. קאָפּירט `data/games/example.json` אין `data/games/` און רעדאַגירט עס.
3. לאָזט לויפֿן `python scripts/validate.py`.
4. עפֿנט אַ pull request — דאַטן־בײַטראָגן דאַרפֿן קיין פּראָגראַמירן נישט.

## כּללים

- איין איינטראָג = איין טעקע.
- ציטירט תּמיד אַ קוואַל.
- טראָגט בײַ נאָר מאַטעריאַל וואָס איר מעגט לעגאַל טיילן (קיין קאָפּירטער טעקסט אונטער קאָפּירעכט).
- זײַט גוט: זעט דעם פֿירונג־קאָדעקס.

## צוגעבן אַ שפּיל

1. לייענט `docs/tutorial.md` (20 מינוט) און האַלט `docs/moves.md` אָפֿן: עס באַשרײַבט יעדעס פֿעלד.
2. קאָפּירט `data/games/example.json` צו `data/games/<id>.json`. די באַשרײַבונג אַליין (`name`, `region`, `setup`, `moves`, `win`, `sources`) איז שוין אַ גילטיקער בײַטראָג; לייגט צו `rules` כּדי דאָס שפּיל זאָל זײַן שפּילבאַר.
3. לאָזט לויפֿן `python scripts/validate.py`, דערנאָך קלעפּט אַרײַן די טעקע אין **אײַער אייגענער שפּיל** אין דער אַפּליקאַציע: *וואַלידירן* נעמט יעדן טעות.
4. פֿאַר אַ שפּילבאַרן שפּיל לייגט צו `names` אין `ro fr de es it hu pt`, אַן ערלעכן `status` און `notes` אין `en` און `ro` וועגן יעדער ברירה וואָס איר האָט געמאַכט; ציטירט אַ מקור פֿאַר יעדן כּלל.
5. לייגט צו דער צאָל ערשטע צוגן, מיט דער האַנט אויסגערעכנט, אין `test/engine.test.mjs`, און לאָזט לויפֿן `npm test`.
6. כּדי צו לייגן אַ נײַע סאָרט צוג אָדער געווינס, רעדאַגירט `src/engine.mjs` (`MOVE_TYPES` אָדער `WIN_TYPES`, `compile`, `explain`), לייגט צו די כּלל־זאַצן אין אַלע אַכט שפּראַכן צו `src/i18n.mjs`, פֿאַרברייטערט `schema.json` און `docs/moves.md`, און לייגט צו טעסטן.
7. לאָזט לויפֿן `node scripts/build.mjs` און קאָמיטירט די ווידער־גענערירטע `index.html` צוזאַמען מיט `src/`.
