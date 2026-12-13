import { describe, expect, it } from '@jest/globals'
import { ElymaicToArabicConverter } from '../../src/scripts/elymaic/toArabic'

describe('ElymaicToArabicConverter', () => {
	describe('convert()', () => {
		it('convert 𐿠𐿡𐿢𐿣𐿤𐿥𐿦 to ابجدهوز', () => {
			const converter = new ElymaicToArabicConverter()
			const actual = converter.convert('𐿠𐿡𐿢𐿣𐿤𐿥𐿦')
			expect(actual).toEqual('ابجدهوز')
		})
		it('convert 𐿧𐿨𐿩𐿪𐿫𐿬𐿭 to حطيكلمن', () => {
			const converter = new ElymaicToArabicConverter()
			const actual = converter.convert('𐿧𐿨𐿩𐿪𐿫𐿬𐿭')
			expect(actual).toEqual('حطيكلمن')
		})
		it('convert 𐿮𐿯𐿰𐿱𐿲𐿳𐿴𐿵 to سعفصقرشت', () => {
			const converter = new ElymaicToArabicConverter()
			const actual = converter.convert('𐿮𐿯𐿰𐿱𐿲𐿳𐿴𐿵')
			expect(actual).toEqual('سعفصقرشت')
		})
		it('convert the ligature 𐿶 to the two letters it joins, زي', () => {
			const converter = new ElymaicToArabicConverter()
			const actual = converter.convert('𐿶 𐿦𐿩')
			expect(actual).toEqual('زي زي')
		})
		it('drop what is not Elymaic', () => {
			const converter = new ElymaicToArabicConverter()
			const actual = converter.convert('𐿬𐿳𐿧𐿡𐿠!1')
			expect(actual).toEqual('مرحبا')
		})
	})
})
