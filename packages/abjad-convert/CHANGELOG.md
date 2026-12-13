# abjad-convert Changelog
<!-- https://keepachangelog.com/en/1.0.0/ -->

## [0.20.0] (unreleased)
<!--
The Semitic scripts Unicode has and this package lacks, all in this version:
  · Samaritan — done, with converters to and from Arabic and Hebrew
  · Mandaic — done, with converters to and from Arabic
  · Palmyrene — done, with converters to and from Arabic
  · Hatran — done, with converters to and from Arabic
  · Old North Arabian — done, with converters to and from Arabic
  · Elymaic — done, with converters to and from Arabic
  · Ethiopic — done, with converters to and from Arabic

Pendings, if still open by release time:
  · doc/converters.png still draws 0.13.0's graph: redraw it from
    converters.puml, which has the new scripts (PlantUML isn't installed here), then
    move CONTRIBUTING's "As of version 0.12.0" line to 0.20.0
  · abjad-client takes abjad-convert from npm (0.13.0-next.0): give it
    examples of the new scripts once 0.20.0-next.0 is published
-->
### Added
- Support for Samaritan (U+0800–U+083F), right to left: its 22 letters and the word
  separator ࠰ (SAMARITAN PUNCTUATION NEQUDAA)
- Converters from Arabic to Samaritan and from Samaritan to Arabic; every other script
  but Hebrew reaches Samaritan through Arabic. A space becomes ࠰, as it becomes 𐤟 in
  Phoenician, and ࠰ becomes a space again; vowel signs, consonant modifiers and the
  other punctuation are dropped on the way to Arabic
- Converters from Hebrew to Samaritan and from Samaritan to Hebrew, letter for letter,
  since the two share one 22-letter alphabet. Hebrew's final forms ךםןףץ become their
  plain letters, and on the way back כמנפצ take their final form at the end of a word
  of two letters or more; niqqud and Samaritan's vowel signs are dropped
- Support for Mandaic (U+0840–U+085F), right to left: its 22 letters, the relative
  particle ࡖ (DUSHENNA), the ligature ࡗ (KAD, "when") and ࡘ (AIN)
- Converters from Arabic to Mandaic and from Mandaic to Arabic. Mandaic writes its
  vowels as letters, so ا و ي become ࡀ ࡅ ࡉ; ع and غ become ࡘ AIN, the letter Mandaic
  borrowed from Arabic ع (ࡏ IN, its Aramaic counterpart, is a vowel), and ࡖ and ࡗ come
  back as د and كد. The three marks and the punctuation are dropped on the way to Arabic
- Support for Palmyrene (U+10860–U+1087F), right to left: its 22 letters and the final
  form of nun, 𐡭
- Converters from Arabic to Palmyrene and from Palmyrene to Arabic. ن becomes 𐡭 at the
  end of a word of two letters or more, as Hebrew's finals do, and both nuns come back
  as ن; the fleurons and the numbers are dropped on the way to Arabic
- Support for Hatran (U+108E0–U+108FF), right to left: its 21 letters, one fewer than
  its neighbours, as daleth and resh are one letter, 𐣣 (DALETH-RESH)
- Converters from Arabic to Hatran and from Hatran to Arabic. د ذ ض and ر all become 𐣣,
  which comes back as د; the numbers are dropped on the way to Arabic
- Support for Old North Arabian (U+10A80–U+10A9F), right to left: its 29 letters, in
  their own order, which is Old South Arabian's
- Converters from Arabic to Old North Arabian and from Old North Arabian to Arabic, letter
  for letter, since it has every Arabic consonant, ث خ ذ ض ظ غ included. In place of س
  and ش it has three sibilants: س becomes ES-1 and ش ES-2, and ES-3 comes back as س, as
  ES-1 does; the numbers are dropped on the way to Arabic
- Support for Elymaic (U+10FE0–U+10FFF), right to left: its 22 letters and the ligature
  𐿶 (ZAYIN-YODH)
- Converters from Arabic to Elymaic and from Elymaic to Arabic. 𐿶 comes back as the two
  letters it joins, زي, and زي goes out as two letters
- Support for Ethiopic (U+1200–U+137F), left to right: its 326 syllables, each a
  consonant in one of seven vowel orders or its ʷa form, computed from the consonant as
  Hangul's blocks are (src/scripts/ethiopic/doc.md)
- Converters from Arabic to Ethiopic and from Ethiopic to Arabic, direct rather than
  through IPA, so ح ع ق ص ض ط keep their Ge'ez letters ሐ ዐ ቀ ጸ ፀ ጠ. Each order adds its
  vowel letter on the way to Arabic, ä and ə none (ሰላም -> سلام), and on the way back a
  consonant takes the order of the ا و ي or haraka after it, or the bare sixth order
  (مرحبا -> ምርሕባ). ش ج خ become ሸ ጀ ኸ, the letters said so today, and ሠ ሸ, ገ ጀ, ኀ ኸ all
  come back as ش ج خ; አ is ا at the start of a word and ء inside one, the wordspace ፡ is
  a space, and the other punctuation and the numbers are dropped

### Fixed
- README: the Old South Arabian example ended in 𐩡 (lamedh) where the converter gives
  𐩱 (alef)

## [0.13.0] 2026-07-26
### Added
- Support for Hangul, the Korean script, including composing letters into syllable blocks
- Converter from IPA to Hangul
- Converter from Hangul to IPA, which also makes Hangul reachable from every other script through IPA

## [0.12.2] 2026-06-29
### Fixed
- Nabataean letter Taw now maps to the correct code point U+1089E (was U+1089F)
### Docs
- Corrected the U+ reference comments for the Hanifi Rohingya digits (were U+10D28–U+10D31; the code points were already correct at U+10D30–U+10D39)
- Corrected the glyph characters shown in the Old South Arabian letter comments (they showed characters from the Rumi Numeral Symbols block; the code points were already correct)
- Corrected the glyph characters shown in the Tifinagh Separator Mark and Consonant Joiner comments (the code points were already correct)

## [0.12.0] 2025-03-16
### Added
- Support for Hebrew

## [0.11.0] 2024-11-01
### Added
- Support for Nabataean
- getConverterPath() function to get the path of the converter

## [0.10.0] 2024-08-31
### Added
- Support for Runic

## [0.9.0] 2024-05-15
### Added
- Support Hanifi Rohingya
- letter ڠ
- mapping to IPA for letter ژ

## [0.6.1] 2024-04-23
### Added
- more unit test
- Converter yields their numberOfConverters
### Fixed
- letter Jeem mapping to IPA

## [0.6.0] 2024-04-22
### Added
- Support IPA

## [0.5.0]  2024-02-17
### Added
- Support Old South Arabian

## [0.3.3]  2024-01-20
### Fixed
- letter 𐡈 in Aramaic to Arabic ط
- add unit test to the above

## [0.3.2]  2024-01-20
### Fixed
- letter 𐡇 in Aramaic to Arabic ح
### Changed
- remove aliased L in class script and reExport letter aliases from file letters.ts

## [0.3.1]  2024-01-18
### Fixed
- deprecate 0.3.0 for wrong publishing
- publish via GitHub actions
- fix mistake in TifinaghToArabic converter

## [0.3.0]  2024-01-17
### Added
- return array of letters of a script

## [0.2.1]  2024-01-13
### Fixed
- badges in README.md
- remove unneeded converter keep the direct one

## [0.2.0]  2024-01-10
### Added
- Support Tifinagh

## [0.1.0]  2024-01-06
### Added
- Support Syriac

## [0.0.2]  2024-01-05
### Added
- Test in GitHub actions
- Publish to npm via GitHub actions
- Support Imperial Aramaic

## [0.0.1]  2024-01-04
### Added
- Initial project covert between 3 languages Arabic, Phoenician and Ugaritic
