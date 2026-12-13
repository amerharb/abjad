import { describe, expect, it } from '@jest/globals'
import { ArabicToEthiopicConverter } from '../../src/scripts/arabic/toEthiopic'

describe('ArabicToEthiopicConverter', () => {
	describe('convert()', () => {
		it('convert مرحبا to ምርሕባ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('مرحبا')
			expect(actual).toEqual('ምርሕባ')
		})
		it('give a consonant with no vowel the sixth order: بتث to ብትስ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('بتث')
			expect(actual).toEqual('ብትስ')
		})
		it('give a consonant the vowel of the letter after it: با بو بي to ባ ቡ ቢ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('با بو بي')
			expect(actual).toEqual('ባ ቡ ቢ')
		})
		it('give a consonant the vowel of its haraka: بَ بُ بِ بْ to በ ቡ ቢ ብ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('بَ بُ بِ بْ')
			expect(actual).toEqual('በ ቡ ቢ ብ')
		})
		it('read و and ي after a fatha as consonants, and drop the shadda', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('عَلَيْكُمْ مُحَمَّد')
			expect(actual).toEqual('ዐለይኩም ሙሐመድ')
		})
		it('give a consonant the a of a dagger alef: هٰذا to ሃዛ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('هٰذا')
			expect(actual).toEqual('ሃዛ')
		})
		it('convert an ا that starts a word to አ: السلام to አልስላም', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('السلام')
			expect(actual).toEqual('አልስላም')
		})
		it('read و and ي as consonants at the start of a word or before ا', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('ولد يد حياة')
			expect(actual).toEqual('ውልድ ይድ ሕያት')
		})
		it('convert ة to the a of the word\'s end: مدرسة to ምድርሳ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('مدرسة')
			expect(actual).toEqual('ምድርሳ')
		})
		it('convert the hamza and its seats to አ with their vowels', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('أب إبل آمن سؤال سماء')
			expect(actual).toEqual('አብ ኢብል ኣምን ስኣል ስማእ')
		})
		it('convert a tanween to ን, and drop the ا after it', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('كتاباً كتابًا')
			expect(actual).toEqual('ክታባን ክታበን')
		})
		it('convert حخعغقصضطظ to ሕኽዕግቅጽፅጥጽ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('حخعغقصضطظ')
			expect(actual).toEqual('ሕኽዕግቅጽፅጥጽ')
		})
		it('convert ش ج خ to the letters said so today, ሽ ጅ ኽ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('شجخ')
			expect(actual).toEqual('ሽጅኽ')
		})
		it('convert پچژڠڤگ to ፕችዥጝቭግ', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('پچژڠڤگ')
			expect(actual).toEqual('ፕችዥጝቭግ')
		})
		it('keep spaces and drop what is not Arabic', () => {
			const converter = new ArabicToEthiopicConverter()
			const actual = converter.convert('ب، ت!')
			expect(actual).toEqual('ብ ት')
		})
	})
})
