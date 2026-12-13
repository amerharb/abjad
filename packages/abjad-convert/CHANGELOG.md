# abjad-convert Changelog
<!-- https://keepachangelog.com/en/1.0.0/ -->

## [0.14.0] (unreleased)
<!--
Pendings, if still open by release time:
  · doc/converters.png still draws 0.13.0's graph: redraw it from
    converters.puml, which has Samaritan (PlantUML isn't installed here), then
    move CONTRIBUTING's "As of version 0.12.0" line to 0.14.0
  · abjad-client takes abjad-convert from npm (0.13.0-next.0): give it a
    Samaritan example once 0.14.0-next.0 is published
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
