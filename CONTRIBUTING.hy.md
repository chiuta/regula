# Մասնակցություն — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · **Հայերեն** · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Տարբերակ. 0.2.1 · Վերջին թարմացում. 2026-11-20

1. Fork արեք այս պահոցը։
2. Պատճենեք `data/games/example.json`-ը `data/games/`-ի մեջ և խմբագրեք այն։
3. Գործարկեք `python scripts/validate.py`։
4. Բացեք pull request. տվյալների ներդրումները ծրագրավորում չեն պահանջում։

## Կանոններ

- Մեկ գրառում = մեկ ֆայլ։
- Միշտ նշեք աղբյուր։
- Ներդրեք միայն այն նյութը, որը կարող եք օրինական կերպով կիսել (առանց պատճենված հեղինակային իրավունքով պաշտպանված տեքստի)։
- Եղեք բարի. տես Վարքագծի կանոնագիրքը։

## Խաղի ավելացում

1. Կարդացեք `docs/tutorial.md` (20 րոպե) և բաց պահեք `docs/moves.md`-ը. այն նկարագրում է յուրաքանչյուր դաշտ։
2. Պատճենեք `data/games/example.json`-ը `data/games/<id>.json`-ի մեջ։ Միայն նկարագրությունը (`name`, `region`, `setup`, `moves`, `win`, `sources`) արդեն վավեր ներդրում է. ավելացրեք `rules`՝ խաղը խաղարկելի դարձնելու համար։
3. Գործարկեք `python scripts/validate.py`, ապա տեղադրեք ֆայլը հավելվածի **Ձեր սեփական խաղ** բաժնում. *Վավերացնել*-ը անվանում է յուրաքանչյուր սխալ։
4. Խաղարկելի խաղի համար ավելացրեք `names` `ro fr de es it hu pt`-ով, ազնիվ `status` և `notes` `en`-ով և `ro`-ով՝ ձեր արած յուրաքանչյուր ընտրության մասին. յուրաքանչյուր կանոնի համար մեջբերեք աղբյուր։
5. Ավելացրեք առաջին քայլերի թիվը՝ հաշվարկված ձեռքով, `test/engine.test.mjs`-ում, և գործարկեք `npm test`։
6. Քայլի կամ հաղթանակի նոր տեսակ ավելացնելու համար խմբագրեք `src/engine.mjs`-ը (`MOVE_TYPES` կամ `WIN_TYPES`, `compile`, `explain`), կանոնների նախադասությունները բոլոր ութ լեզուներով ավելացրեք `src/i18n.mjs`-ում, ընդլայնեք `schema.json`-ը և `docs/moves.md`-ը և ավելացրեք թեստեր։
7. Գործարկեք `node scripts/build.mjs` և commit արեք վերստեղծված `index.html`-ը `src/`-ի հետ միասին։
