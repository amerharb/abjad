import { describe, expect, it } from '@jest/globals'
import { ArabicToHatranConverter } from '../../src/scripts/arabic/toHatran'

describe('ArabicToHatranConverter', () => {
	describe('convert()', () => {
		it('convert ابجدهوز to 𐣠𐣡𐣢𐣣𐣤𐣥𐣦', () => {
			const converter = new ArabicToHatranConverter()
			const actual = converter.convert('ابجدهوز')
			expect(actual).toEqual('𐣠𐣡𐣢𐣣𐣤𐣥𐣦')
		})
		it('convert حطيكلمن to 𐣧𐣨𐣩𐣪𐣫𐣬𐣭', () => {
			const converter = new ArabicToHatranConverter()
			const actual = converter.convert('حطيكلمن')
			expect(actual).toEqual('𐣧𐣨𐣩𐣪𐣫𐣬𐣭')
		})
		it('convert سعفصقرشت to 𐣮𐣯𐣰𐣱𐣲𐣣𐣴𐣵, with ر as daleth-resh 𐣣', () => {
			const converter = new ArabicToHatranConverter()
			const actual = converter.convert('سعفصقرشت')
			expect(actual).toEqual('𐣮𐣯𐣰𐣱𐣲𐣣𐣴𐣵')
		})
		it('convert the letters Arabic added, ثخذضظغ, to their nearest 𐣵𐣧𐣣𐣣𐣵𐣯', () => {
			const converter = new ArabicToHatranConverter()
			const actual = converter.convert('ثخذضظغ')
			expect(actual).toEqual('𐣵𐣧𐣣𐣣𐣵𐣯')
		})
		it('write د and ر alike, as 𐣣', () => {
			const converter = new ArabicToHatranConverter()
			const actual = converter.convert('دار')
			expect(actual).toEqual('𐣣𐣠𐣣')
		})
		it('keep spaces', () => {
			const converter = new ArabicToHatranConverter()
			const actual = converter.convert('ا ب ج')
			expect(actual).toEqual('𐣠 𐣡 𐣢')
		})
	})
})
