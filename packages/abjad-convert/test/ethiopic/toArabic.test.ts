import { describe, expect, it } from '@jest/globals'
import { EthiopicToArabicConverter } from '../../src/scripts/ethiopic/toArabic'

describe('EthiopicToArabicConverter', () => {
	describe('convert()', () => {
		it('convert the first order, ä, to bare consonants: ሀለሐመረሰ to هلحمرس', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ሀለሐመረሰ')
			expect(actual).toEqual('هلحمرس')
		})
		it('convert ሰላም ገመል ቤት ሠረቀ to سلام جمل بيت شرق', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ሰላም ገመል ቤት ሠረቀ')
			expect(actual).toEqual('سلام جمل بيت شرق')
		})
		it('convert the eight orders of ለ, each with its vowel letter', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ለ ሉ ሊ ላ ሌ ል ሎ ሏ')
			expect(actual).toEqual('ل لو لي لا لي ل لو لوا')
		})
		it('convert አ at the start of a word to ا, the seat of its vowel', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('አ ኡ ኢ ኣ ኤ እ ኦ ኧ')
			expect(actual).toEqual('ا او اي ا اي ا او ا')
		})
		it('convert አ inside a word to ء', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ስማእ ቁርኣን')
			expect(actual).toEqual('سماء قورءان')
		})
		it('convert the labialized ቈ ቊ ቋ ቌ ቍ with a و', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ቈ ቊ ቋ ቌ ቍ')
			expect(actual).toEqual('قو قوي قوا قوي قو')
		})
		it('convert the gutturals and emphatics ሐ ኀ ዐ ቀ ጸ ፀ ጠ to ح خ ع ق ص ض ط', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ሐ ኀ ዐ ቀ ጸ ፀ ጠ')
			expect(actual).toEqual('ح خ ع ق ص ض ط')
		})
		it('convert both letters of each Ge\'ez and Amharic pair to one: ሠሸ ኀኸ ገጀ to شش خخ جج', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ሠሸ ኀኸ ገጀ')
			expect(actual).toEqual('شش خخ جج')
		})
		it('convert the wordspace ፡ to a space, and drop the other punctuation and the numbers', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ሰላም፡ዓለም።፩')
			expect(actual).toEqual('سلام عالم')
		})
		it('convert ፘ ፙ ፚ, the three ʸa syllables, to ريا ميا فيا', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ፘ ፙ ፚ')
			expect(actual).toEqual('ريا ميا فيا')
		})
		it('convert ኢትዮጵያ to ايتيوپيا', () => {
			const converter = new EthiopicToArabicConverter()
			const actual = converter.convert('ኢትዮጵያ')
			expect(actual).toEqual('ايتيوپيا')
		})
	})
})
