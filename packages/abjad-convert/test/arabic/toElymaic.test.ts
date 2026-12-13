import { describe, expect, it } from '@jest/globals'
import { ArabicToElymaicConverter } from '../../src/scripts/arabic/toElymaic'

describe('ArabicToElymaicConverter', () => {
	describe('convert()', () => {
		it('convert ابجدهوز to 𐿠𐿡𐿢𐿣𐿤𐿥𐿦', () => {
			const converter = new ArabicToElymaicConverter()
			const actual = converter.convert('ابجدهوز')
			expect(actual).toEqual('𐿠𐿡𐿢𐿣𐿤𐿥𐿦')
		})
		it('convert حطيكلمن to 𐿧𐿨𐿩𐿪𐿫𐿬𐿭', () => {
			const converter = new ArabicToElymaicConverter()
			const actual = converter.convert('حطيكلمن')
			expect(actual).toEqual('𐿧𐿨𐿩𐿪𐿫𐿬𐿭')
		})
		it('convert سعفصقرشت to 𐿮𐿯𐿰𐿱𐿲𐿳𐿴𐿵', () => {
			const converter = new ArabicToElymaicConverter()
			const actual = converter.convert('سعفصقرشت')
			expect(actual).toEqual('𐿮𐿯𐿰𐿱𐿲𐿳𐿴𐿵')
		})
		it('convert the letters Arabic added, ثخذضظغ, to their nearest 𐿵𐿧𐿣𐿣𐿵𐿯', () => {
			const converter = new ArabicToElymaicConverter()
			const actual = converter.convert('ثخذضظغ')
			expect(actual).toEqual('𐿵𐿧𐿣𐿣𐿵𐿯')
		})
		it('write زي as two letters, not as the ligature 𐿶', () => {
			const converter = new ArabicToElymaicConverter()
			const actual = converter.convert('زيت')
			expect(actual).toEqual('𐿦𐿩𐿵')
		})
		it('keep spaces', () => {
			const converter = new ArabicToElymaicConverter()
			const actual = converter.convert('ا ب ج')
			expect(actual).toEqual('𐿠 𐿡 𐿢')
		})
	})
})
