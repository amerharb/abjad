import { Abjad, convert, getLetters } from '../src'
import { describe, expect, it } from '@jest/globals'

describe('index.ts', () => {
	describe('convert()', () => {
		describe('from Arabic', () => {
			describe('to Elymaic', () => {
				it('convert ا ب ج into 𐿠 𐿡 𐿢', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Elymaic)
					expect(actual).toEqual('𐿠 𐿡 𐿢')
				})
			})
			describe('to Ethiopic', () => {
				it('convert ا ب ج into አ ብ ጅ', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Ethiopic)
					expect(actual).toEqual('አ ብ ጅ')
				})
			})
			describe('to Hangul', () => {
				it('convert ا ب ج into 아 브 즈', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Hangul)
					expect(actual).toEqual('아 브 즈')
				})
			})
			describe('to HanifiRohingya', () => {
				it('convert ا ب ج into 𐴀 𐴁 𐴅', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.HanifiRohingya)
					expect(actual).toEqual('𐴀 𐴁 𐴅')
				})
			})
			describe('to Hatran', () => {
				it('convert ا ب ج into 𐣠 𐣡 𐣢', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Hatran)
					expect(actual).toEqual('𐣠 𐣡 𐣢')
				})
			})
			describe('to ImperialAramaic', () => {
				it('convert ا ب ج into 𐡀 𐡁 𐡂', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.ImperialAramaic)
					expect(actual).toEqual('𐡀 𐡁 𐡂')
				})
			})
			describe('to IPA', () => {
				it('convert ا ب ج into aː b ʒ', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.IPA)
					expect(actual).toEqual('aː b ʒ')
				})
			})
			describe('to Mandaic', () => {
				it('convert ا ب ج into ࡀ ࡁ ࡂ', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Mandaic)
					expect(actual).toEqual('ࡀ ࡁ ࡂ')
				})
			})
			describe('to OldNorthArabian', () => {
				it('convert ا ب ج into 𐪑 𐪈 𐪔', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.OldNorthArabian)
					expect(actual).toEqual('𐪑 𐪈 𐪔')
				})
			})
			describe('to OldSouthArabian', () => {
				it('convert ا ب ج into \uD802\uDE71 \uD802\uDE68 \uD802\uDE74', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.OldSouthArabian)
					expect(actual).toEqual('\uD802\uDE71 \uD802\uDE68 \uD802\uDE74')
				})
			})
			describe('to Palmyrene', () => {
				it('convert ا ب ج into 𐡠 𐡡 𐡢', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Palmyrene)
					expect(actual).toEqual('𐡠 𐡡 𐡢')
				})
			})
			describe('to Phoenician', () => {
				it('convert ا ب ج into 𐤀𐤟𐤁𐤟𐤂', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Phoenician)
					expect(actual).toEqual('𐤀𐤟𐤁𐤟𐤂')
				})
			})
			describe('to Runic', () => {
				it('convert مرحبا into ᛗᚱᚻᛒᚫᚮ', () => {
					const actual = convert('مرحبا', Abjad.Arabic, Abjad.Runic)
					expect(actual).toEqual('ᛗᚱᚻᛒᚫᚮ')
				})
			})
			describe('to Samaritan', () => {
				it('convert ا ب ج into ࠀ࠰ࠁ࠰ࠂ', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Samaritan)
					expect(actual).toEqual('ࠀ࠰ࠁ࠰ࠂ')
				})
			})
			describe('to Syriac', () => {
				it('convert ا ب ج into ܐ ܒ ܓ', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Syriac)
					expect(actual).toEqual('ܐ ܒ ܓ')
				})
			})
			describe('to Tifinagh', () => {
				it('convert ا ب ج into ⴰ ⴱ ⵊ', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Tifinagh)
					expect(actual).toEqual('ⴰ ⴱ ⵊ')
				})
			})
			describe('to Ugaritic', () => {
				it('convert ا ب ج into 𐎀 𐎁 𐎂', () => {
					const actual = convert('ا ب ج', Abjad.Arabic, Abjad.Ugaritic)
					expect(actual).toEqual('𐎀 𐎁 𐎂')
				})
			})
		})
		describe('from Elymaic', () => {
			describe('to Arabic', () => {
				it('convert 𐿠 𐿡 𐿢 into ا ب ج', () => {
					const actual = convert('𐿠 𐿡 𐿢', Abjad.Elymaic, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to Palmyrene', () => {
				it('convert 𐿬𐿳𐿧𐿡𐿠 into 𐡬𐡴𐡧𐡡𐡠', () => {
					const actual = convert('𐿬𐿳𐿧𐿡𐿠', Abjad.Elymaic, Abjad.Palmyrene)
					expect(actual).toEqual('𐡬𐡴𐡧𐡡𐡠')
				})
			})
		})
		describe('from Ethiopic', () => {
			describe('to Arabic', () => {
				it('convert ሰላም ዓለም into سلام عالم', () => {
					const actual = convert('ሰላም ዓለም', Abjad.Ethiopic, Abjad.Arabic)
					expect(actual).toEqual('سلام عالم')
				})
			})
			describe('to Syriac', () => {
				it('convert ሰላም into ܣܠܐܡ', () => {
					const actual = convert('ሰላም', Abjad.Ethiopic, Abjad.Syriac)
					expect(actual).toEqual('ܣܠܐܡ')
				})
			})
		})
		describe('from Hangul', () => {
			describe('to Arabic', () => {
				it('convert 한국 into هانگوك', () => {
					const actual = convert('한국', Abjad.Hangul, Abjad.Arabic)
					expect(actual).toEqual('هانگوك')
				})
			})
			describe('to IPA', () => {
				it('convert 한국 into hanɡuk', () => {
					const actual = convert('한국', Abjad.Hangul, Abjad.IPA)
					expect(actual).toEqual('hanɡuk')
				})
			})
		})
		describe('from HanifiRohingya', () => {
			describe('to Arabic', () => {
				it('convert 𐴀 𐴁 𐴅 into ا ب ج', () => {
					const actual = convert('𐴀 𐴁 𐴅', Abjad.HanifiRohingya, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
		})
		describe('from Hatran', () => {
			describe('to Arabic', () => {
				it('convert 𐣠 𐣡 𐣢 into ا ب ج', () => {
					const actual = convert('𐣠 𐣡 𐣢', Abjad.Hatran, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to Palmyrene', () => {
				it('convert 𐣬𐣣𐣧𐣡𐣠 into 𐡬𐡣𐡧𐡡𐡠, with 𐣣 as daleth', () => {
					const actual = convert('𐣬𐣣𐣧𐣡𐣠', Abjad.Hatran, Abjad.Palmyrene)
					expect(actual).toEqual('𐡬𐡣𐡧𐡡𐡠')
				})
			})
		})
		describe('from Hebrew', () => {
			describe('to Samaritan', () => {
				it('convert שלום עולם into ࠔࠋࠅࠌ࠰ࠏࠅࠋࠌ', () => {
					const actual = convert('שלום עולם', Abjad.Hebrew, Abjad.Samaritan)
					expect(actual).toEqual('ࠔࠋࠅࠌ࠰ࠏࠅࠋࠌ')
				})
			})
		})
		describe('from ImperialAramaic', () => {
			describe('to Arabic', () => {
				it('convert 𐡀 𐡁 𐡂 into ا ب ج', () => {
					const actual = convert('𐡀 𐡁 𐡂', Abjad.ImperialAramaic, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to Phoenician', () => {
				it('convert 𐡀 𐡁 𐡂 into 𐤀𐤟𐤁𐤟𐤂', () => {
					const actual = convert('𐡀 𐡁 𐡂', Abjad.ImperialAramaic, Abjad.Phoenician)
					expect(actual).toEqual('𐤀𐤟𐤁𐤟𐤂')
				})
			})
			describe('to Syriac', () => {
				it('convert 𐡀 𐡁 𐡂 into ܐ ܒ ܓ', () => {
					const actual = convert('𐡀 𐡁 𐡂', Abjad.ImperialAramaic, Abjad.Syriac)
					expect(actual).toEqual('ܐ ܒ ܓ')
				})
			})
			describe('to Tifinagh', () => {
				it('convert 𐡀 𐡁 𐡂 into ⴰ ⴱ ⵊ', () => {
					const actual = convert('𐡀 𐡁 𐡂', Abjad.ImperialAramaic, Abjad.Tifinagh)
					expect(actual).toEqual('ⴰ ⴱ ⵊ')
				})
			})
			describe('to Ugaritic', () => {
				it('convert 𐡀 𐡁 𐡂 into 𐎀 𐎁 𐎂', () => {
					const actual = convert('𐡀 𐡁 𐡂', Abjad.ImperialAramaic, Abjad.Ugaritic)
					expect(actual).toEqual('𐎀 𐎁 𐎂')
				})
			})
		})
		describe('from IPA', () => {
			describe('to Arabic', () => {
				it('convert a b ʒ into ا ب ج', () => {
					const actual = convert('a b ʒ', Abjad.IPA, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to Hangul', () => {
				it('convert hanɡuɡ into 한국', () => {
					const actual = convert('hanɡuɡ', Abjad.IPA, Abjad.Hangul)
					expect(actual).toEqual('한국')
				})
			})
		})
		describe('from Mandaic', () => {
			describe('to Arabic', () => {
				it('convert ࡀ ࡁ ࡂ into ا ب ج', () => {
					const actual = convert('ࡀ ࡁ ࡂ', Abjad.Mandaic, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to Syriac', () => {
				it('convert ࡀ ࡁ ࡂ into ܐ ܒ ܓ', () => {
					const actual = convert('ࡀ ࡁ ࡂ', Abjad.Mandaic, Abjad.Syriac)
					expect(actual).toEqual('ܐ ܒ ܓ')
				})
			})
		})
		describe('from Nabataean', () => {
			describe('to Arabic', () => {
				it('convert 𐢀 𐢂  into ا ب ج', () => {
					const actual = convert('𐢀 𐢂 𐢄', Abjad.Nabataean, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
		})
		describe('from OldNorthArabian', () => {
			describe('to Arabic', () => {
				it('convert 𐪑 𐪈 𐪔 into ا ب ج', () => {
					const actual = convert('𐪑 𐪈 𐪔', Abjad.OldNorthArabian, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to OldSouthArabian', () => {
				it('convert 𐪃𐪇𐪂𐪈𐪑 𐪆𐪊 into 𐩣𐩧𐩢𐩨𐩱 𐩦𐩪, ES-2 and ES-1 as SHIN and SAT', () => {
					const actual = convert('𐪃𐪇𐪂𐪈𐪑 𐪆𐪊', Abjad.OldNorthArabian, Abjad.OldSouthArabian)
					expect(actual).toEqual('𐩣𐩧𐩢𐩨𐩱 𐩦𐩪')
				})
			})
		})
		describe('from OldSouthArabian', () => {
			describe('to Arabic', () => {
				it('convert \uD802\uDE71 \uD802\uDE68 \uD802\uDE74 into ا ب ج', () => {
					const actual = convert('\uD802\uDE71 \uD802\uDE68 \uD802\uDE74', Abjad.OldSouthArabian, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
		})
		describe('from Palmyrene', () => {
			describe('to Arabic', () => {
				it('convert 𐡠 𐡡 𐡢 into ا ب ج', () => {
					const actual = convert('𐡠 𐡡 𐡢', Abjad.Palmyrene, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to Nabataean', () => {
				it('convert 𐡬𐡴𐡧𐡡𐡠 into 𐢓𐢛𐢊𐢃𐢁', () => {
					const actual = convert('𐡬𐡴𐡧𐡡𐡠', Abjad.Palmyrene, Abjad.Nabataean)
					expect(actual).toEqual('𐢓𐢛𐢊𐢃𐢁')
				})
			})
		})
		describe('from Phoenician', () => {
			describe('to Arabic', () => {
				it('convert 𐤀𐤟𐤁𐤟𐤂 into ا ب ج', () => {
					const actual = convert('𐤀𐤟𐤁𐤟𐤂', Abjad.Phoenician, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to ImperialAramaic', () => {
				it('convert 𐤀𐤟𐤁𐤟𐤂 into 𐡀 𐡁 𐡂', () => {
					const actual = convert('𐤀𐤟𐤁𐤟𐤂', Abjad.Phoenician, Abjad.ImperialAramaic)
					expect(actual).toEqual('𐡀 𐡁 𐡂')
				})
			})
			describe('to Syriac', () => {
				it('convert 𐤀𐤟𐤁𐤟𐤂 into ܐ ܒ ܓ', () => {
					const actual = convert('𐤀𐤟𐤁𐤟𐤂', Abjad.Phoenician, Abjad.Syriac)
					expect(actual).toEqual('ܐ ܒ ܓ')
				})
			})
			describe('to Tifinagh', () => {
				it('convert 𐤀𐤟𐤁𐤟𐤂 into ⴰ ⴱ ⵊ', () => {
					const actual = convert('𐤀𐤟𐤁𐤟𐤂', Abjad.Phoenician, Abjad.Tifinagh)
					expect(actual).toEqual('ⴰ ⴱ ⵊ')
				})
			})
			describe('to Ugaritic', () => {
				it('convert 𐤀𐤟𐤁𐤟𐤂 into 𐎀𐎁𐎂', () => {
					const actual = convert('𐤀𐤟𐤁𐤟𐤂', Abjad.Phoenician, Abjad.Ugaritic)
					expect(actual).toEqual('𐎀 𐎁 𐎂')
				})
			})
		})
		describe('from Runic', () => {
			describe('to IPA', () => {
				it('convert ᚱ ᚷ ᛈ ᛏ ᛒ ᛗ into r g p t b m', () => {
					const actual = convert('ᚱ ᚷ ᛈ ᛏ ᛒ ᛗ', Abjad.Runic, Abjad.IPA)
					expect(actual).toEqual('r g p t b m')
				})
			})
		})
		describe('from Samaritan', () => {
			describe('to Arabic', () => {
				it('convert ࠀ࠰ࠁ࠰ࠂ into ا ب ج', () => {
					const actual = convert('ࠀ࠰ࠁ࠰ࠂ', Abjad.Samaritan, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to Hebrew', () => {
				it('convert ࠔࠋࠅࠌ࠰ࠏࠅࠋࠌ into שלום עולם', () => {
					const actual = convert('ࠔࠋࠅࠌ࠰ࠏࠅࠋࠌ', Abjad.Samaritan, Abjad.Hebrew)
					expect(actual).toEqual('שלום עולם')
				})
			})
			describe('to Phoenician', () => {
				it('convert ࠀ࠰ࠁ࠰ࠂ into 𐤀𐤟𐤁𐤟𐤂', () => {
					const actual = convert('ࠀ࠰ࠁ࠰ࠂ', Abjad.Samaritan, Abjad.Phoenician)
					expect(actual).toEqual('𐤀𐤟𐤁𐤟𐤂')
				})
			})
		})
		describe('from Syriac', () => {
			describe('to Arabic', () => {
				it('convert ܐ ܒ ܓ into ا ب ج', () => {
					const actual = convert('ܐ ܒ ܓ', Abjad.Syriac, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to ImperialAramaic', () => {
				it('convert ܐ ܒ ܓ into 𐡀 𐡁 𐡂', () => {
					const actual = convert('ܐ ܒ ܓ', Abjad.Syriac, Abjad.ImperialAramaic)
					expect(actual).toEqual('𐡀 𐡁 𐡂')
				})
			})
			describe('to Phoenician', () => {
				it('convert ܐ ܒ ܓ into 𐤀𐤟𐤁𐤟𐤂', () => {
					const actual = convert('ܐ ܒ ܓ', Abjad.Syriac, Abjad.Phoenician)
					expect(actual).toEqual('𐤀𐤟𐤁𐤟𐤂')
				})
			})
			describe('to Tifinagh', () => {
				it('convert ܐ ܒ ܓ into ⴰ ⴱ ⵊ', () => {
					const actual = convert('ܐ ܒ ܓ', Abjad.Syriac, Abjad.Tifinagh)
					expect(actual).toEqual('ⴰ ⴱ ⵊ')
				})
			})
			describe('to Ugaritic', () => {
				it('convert ܐ ܒ ܓ into 𐎀 𐎁 𐎂', () => {
					const actual = convert('ܐ ܒ ܓ', Abjad.Syriac, Abjad.Ugaritic)
					expect(actual).toEqual('𐎀 𐎁 𐎂')
				})
			})
		})
		describe('from Tifinagh', () => {
			describe('to Arabic', () => {
				it('convert ⴰ ⴱ ⵊ into ا ب ج', () => {
					const actual = convert('ⴰ ⴱ ⵊ', Abjad.Tifinagh, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to ImperialAramaic', () => {
				it('convert ⴰ ⴱ ⵊ into 𐡀 𐡁 𐡂', () => {
					const actual = convert('ⴰ ⴱ ⵊ', Abjad.Tifinagh, Abjad.ImperialAramaic)
					expect(actual).toEqual('𐡀 𐡁 𐡂')
				})
			})
			describe('to Phoenician', () => {
				it('convert ⴰ ⴱ ⵊ into 𐤀𐤟𐤁𐤟𐤂', () => {
					const actual = convert('ⴰ ⴱ ⵊ', Abjad.Tifinagh, Abjad.Phoenician)
					expect(actual).toEqual('𐤀𐤟𐤁𐤟𐤂')
				})
			})
			describe('to Syriac', () => {
				it('convert ⴰ ⴱ ⵊ into ܐ ܒ ܓ', () => {
					const actual = convert('ⴰ ⴱ ⵊ', Abjad.Tifinagh, Abjad.Syriac)
					expect(actual).toEqual('ܐ ܒ ܓ')
				})
			})
			describe('to Ugaritic', () => {
				it('convert ⴰ ⴱ ⵊ into 𐎀 𐎁 𐎂', () => {
					const actual = convert('ⴰ ⴱ ⵊ', Abjad.Tifinagh, Abjad.Ugaritic)
					expect(actual).toEqual('𐎀 𐎁 𐎂')
				})
			})
		})
		describe('from Ugaritic', () => {
			describe('to Arabic', () => {
				it('convert 𐎀 𐎁 𐎂 into ا ب ج', () => {
					const actual = convert('𐎀 𐎁 𐎂', Abjad.Ugaritic, Abjad.Arabic)
					expect(actual).toEqual('ا ب ج')
				})
			})
			describe('to ImperialAramaic', () => {
				it('convert 𐎀 𐎁 𐎂 into 𐡀 𐡁 𐡂', () => {
					const actual = convert('𐎀 𐎁 𐎂', Abjad.Ugaritic, Abjad.ImperialAramaic)
					expect(actual).toEqual('𐡀 𐡁 𐡂')
				})
			})
			describe('to Phoenician', () => {
				it('convert 𐎀 𐎁 𐎂 into 𐤀𐤟𐤁𐤟𐤂', () => {
					const actual = convert('𐎀 𐎁 𐎂', Abjad.Ugaritic, Abjad.Phoenician)
					expect(actual).toEqual('𐤀𐤟𐤁𐤟𐤂')
				})
			})
			describe('to Syriac', () => {
				it('convert 𐎀 𐎁 𐎂 into ܐ ܒ ܓ', () => {
					const actual = convert('𐎀 𐎁 𐎂', Abjad.Ugaritic, Abjad.Syriac)
					expect(actual).toEqual('ܐ ܒ ܓ')
				})
			})
			describe('to Tifinagh', () => {
				it('convert 𐎀 𐎁 𐎂 into ⴰ ⴱ ⵊ', () => {
					const actual = convert('𐎀 𐎁 𐎂', Abjad.Ugaritic, Abjad.Tifinagh)
					expect(actual).toEqual('ⴰ ⴱ ⵊ')
				})
			})
		})
	})

	describe('getLetters()', () => {
		it.each(Object.values(Abjad))
		('returns letters for %s script', (input) => {
			const actual = getLetters(input)
			expect(actual).not.toEqual([])
		})
	})
})
