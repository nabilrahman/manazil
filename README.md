# Manāzil

The Qur'an, read continuously with the moon. Wherever you are, the page shows the one verse that belongs to this moment: counted from your own sunset and your own first visible crescent (Odeh 2004 criterion), using Imran N. Hosein's whole-surah monthly portions (or the 30 juz).

Live at **https://nabilrahman.com/quran**.

- `index.html` + `data/`: the standalone site (text bundled).
- `embed.html`: the build embedded on nabilrahman.com; it reads the text from the Tanzil-based [alquran.cloud](https://alquran.cloud) API.
- `src/`: source. `python3 src/build.py` rebuilds both (paths inside point at the working folder).

Qur'an text and translations: [Tanzil](https://tanzil.net), used under its terms, via alquran.cloud.

Made by [Nabil Rahman](https://nabilrahman.com).
