source: https://en.wikipedia.org/wiki/Ge%CA%BDez_script
source: U1200.pdf, the Unicode chart, and U10A80.pdf (Old North Arabian), which names the
Ethiopic counterpart of each of its letters

# Ethiopic (ግዕዝ, Ge'ez)

Ethiopic is an abugida, not an abjad: each sign is a consonant with a vowel, written left
to right. It is the script of Ge'ez, a South Semitic language close to Arabic, and of
Amharic and Tigrinya today.

## Orders

Each consonant is written in seven vowel orders, plus a labialized ʷa form for most. In
Unicode they make a run of eight code points, starting on a multiple of eight from U+1200,
so a syllable is computed from its consonant (see `syllable.ts`):

| order | vowel | ለ | Arabic |
| --- | --- | --- | --- |
| 1st | ä | ለ | ل |
| 2nd | u | ሉ | لو |
| 3rd | i | ሊ | لي |
| 4th | a | ላ | لا |
| 5th | e | ሌ | لي |
| 6th | ə, or no vowel | ል | ل |
| 7th | o | ሎ | لو |
| 8th | ʷa | ሏ | لوا |

The ä and ə orders add no letter on the way to Arabic, as Arabic writes no letter for a short
vowel, so the Ge'ez ሰላም, ገመል and ሠረቀ come out as سلام, جمل and شرق. The sixth order is
also how Ethiopic writes a consonant with no vowel, so an Arabic consonant with no vowel
letter or haraka after it takes it: مرحبا -> ምርሕባ.

## Consonants

Ge'ez kept the Semitic consonants Arabic kept, so ح ع ق ص ض ط have letters of their own:
ሐ ዐ ቀ ጸ ፀ ጠ. Three Ge'ez letters are said differently today: ሠ (ś) as s, ኀ (ḫ) as h, and
ገ is g where Arabic ج is j. Amharic added letters for those sounds, ሸ ኸ ጀ, and Arabic goes
to them, so a reader says them as Arabic does: ش ج خ -> ሸ ጀ ኸ. On the way back both letters
of each pair become the Arabic one: ሠ ሸ -> ش, ኀ ኸ -> خ, ገ ጀ -> ج.

አ is the seat of a word's first vowel, as ا is in Arabic, and a glottal stop, ء, inside a
word: ስማእ -> سماء. ዐ is ع.

## Not converted

The combining marks (U+135D–U+135F), the punctuation but the wordspace ፡, which is a
space, and the numbers. The Ethiopic Supplement and Extended blocks (U+1380, U+2D80,
U+AB00, U+1E7E0) hold the syllables of other languages of Ethiopia and Eritrea.
