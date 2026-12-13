# Abjad Convert

[![Version](https://img.shields.io/badge/version-0.20.0-blue.svg)](https://github.com/amerharb/abjad/tree/abjad-convert/version/0.20.0)
[![License: GPLv3](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
![Coverage](https://raw.githubusercontent.com/amerharb/abjad/abjad-convert/version/0.20.0/packages/abjad-convert/badges/coverage.svg)
![Github workflow](https://github.com/amerharb/abjad/actions/workflows/lint-test.yaml/badge.svg?branch=abjad-convert/version/0.20.0)

**abjad-convert** is a package for converting Abjad alphabets phonetically.

Current supported alphabets:
- Arabic
- Elymaic
- Ethiopic (Ge'ez)
- Hangul (the Korean script)
- Hanifi Rohingya
- Hatran
- Hebrew
- Imperial Aramaic
- IPA (International Phonetic Alphabet)
- Mandaic
- Nabataean
- Old North Arabian
- Old South Arabian
- Palmyrene
- Phoenician
- Runic
- Samaritan
- Syriac
- Tifinagh
- Ugaritic

## How to use
npm:
```shell
npm i abjad-convert
```

Type Script:
```js
import { convert, Abjad } from 'abjad-convert';

const arabicWord = 'مرحبا';

const elymaicWord = convert(arabicWord, Abjad.Arabic, Abjad.Elymaic);
console.log(elymaicWord); // 𐿬𐿳𐿧𐿡𐿠

const ethiopicWord = convert(arabicWord, Abjad.Arabic, Abjad.Ethiopic);
console.log(ethiopicWord); // ምርሕባ

const hangulWord = convert(arabicWord, Abjad.Arabic, Abjad.Hangul);
console.log(hangulWord); // 므르흐바

const hanifiRohingyaWord = convert(arabicWord, Abjad.Arabic, Abjad.HanifiRohingya);
console.log(hanifiRohingyaWord); // 𐴔𐴌𐴇𐴁𐴀

const hatranWord = convert(arabicWord, Abjad.Arabic, Abjad.Hatran);
console.log(hatranWord); // 𐣬𐣣𐣧𐣡𐣠

const hebrewWord = convert(arabicWord, Abjad.Arabic, Abjad.Hebrew);
console.log(hebrewWord); // מרחבא

const imperialAramaicWord = convert(arabicWord, Abjad.Arabic, Abjad.ImperialAramaic);
console.log(imperialAramaicWord); // 𐡌𐡓𐡇𐡁𐡀

const ipaWord = convert(arabicWord, Abjad.Arabic, Abjad.IPA);
console.log(ipaWord); // mrħbaː

const mandaicWord = convert(arabicWord, Abjad.Arabic, Abjad.Mandaic);
console.log(mandaicWord); // ࡌࡓࡇࡁࡀ

const nabataeanWord = convert(arabicWord, Abjad.Arabic, Abjad.Nabataean);
console.log(nabataeanWord); // 𐢓𐢛𐢊𐢃𐢁

const oldNorthArabianWord = convert(arabicWord, Abjad.Arabic, Abjad.OldNorthArabian);
console.log(oldNorthArabianWord); // 𐪃𐪇𐪂𐪈𐪑

const oldSouthArabianWord = convert(arabicWord, Abjad.Arabic, Abjad.OldSouthArabian);
console.log(oldSouthArabianWord); // 𐩣𐩧𐩢𐩨𐩱

const palmyreneWord = convert(arabicWord, Abjad.Arabic, Abjad.Palmyrene);
console.log(palmyreneWord); // 𐡬𐡴𐡧𐡡𐡠

const phoenicianWord = convert(arabicWord, Abjad.Arabic, Abjad.Phoenician);
console.log(phoenicianWord); // 𐤌𐤓𐤇𐤁𐤀

const runicWord = convert(arabicWord, Abjad.Arabic, Abjad.Runic);
console.log(runicWord); // ᛗᚱᚻᛒᚫᚮ

const samaritanWord = convert(arabicWord, Abjad.Arabic, Abjad.Samaritan);
console.log(samaritanWord); // ࠌࠓࠇࠁࠀ

const syriacWord = convert(arabicWord, Abjad.Arabic, Abjad.Syriac);
console.log(syriacWord); // ܡܪܚܒܐ

const tifinaghWord = convert(arabicWord, Abjad.Arabic, Abjad.Tifinagh);
console.log(tifinaghWord); // ⵎⵔⵃⴱⴰ

const ugariticWord = convert(arabicWord, Abjad.Arabic, Abjad.Ugaritic);
console.log(ugariticWord); // 𐎎𐎗𐎈𐎁𐎀
```

### Hangul
Hangul is not written as a run of letters: its letters are packed into syllable blocks, so
the sounds are grouped into syllables before being written.

```js
import { convert, Abjad } from 'abjad-convert';

console.log(convert('hanɡuk', Abjad.IPA, Abjad.Hangul)); // 한국
console.log(convert('sʌul', Abjad.IPA, Abjad.Hangul));   // 서울
console.log(convert('u', Abjad.IPA, Abjad.Hangul));      // 우, a syllable with no initial takes ㅇ
console.log(convert('stɹaik', Abjad.IPA, Abjad.Hangul)); // 스트라익, clusters take the filler vowel ㅡ
console.log(convert('ɡɹæf', Abjad.IPA, Abjad.Hangul));   // 그래프, ㅍ cannot close a syllable

console.log(convert('한국', Abjad.Hangul, Abjad.IPA));    // hanɡuk
```

Korean contrasts plain, aspirated and tense consonants where IPA contrasts voiced and
voiceless, so the loanword convention is followed: voiceless `/p t k/` become the aspirated
`ㅍ ㅌ ㅋ` and voiced `/b d ɡ/` become the plain `ㅂ ㄷ ㄱ`. Native Korean words are therefore
reached with the voiced symbols, and text round-trips through IPA unchanged. See
[src/scripts/hangul/doc.md](src/scripts/hangul/doc.md) for the full letter tables.

## How to contribute
Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct.
