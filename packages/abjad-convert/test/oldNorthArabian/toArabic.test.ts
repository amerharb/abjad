import { describe, expect, it } from '@jest/globals'
import { OldNorthArabianToArabicConverter } from '../../src/scripts/oldNorthArabian/toArabic'

describe('OldNorthArabianToArabicConverter', () => {
	describe('convert()', () => {
		it('convert 𐪑𐪈𐪔𐪕𐪀𐪅𐪘 to ابجدهوز', () => {
			const converter = new OldNorthArabianToArabicConverter()
			const actual = converter.convert('𐪑𐪈𐪔𐪕𐪀𐪅𐪘')
			expect(actual).toEqual('ابجدهوز')
		})
		it('convert 𐪂𐪗𐪚𐪋𐪁𐪃𐪌 to حطيكلمن', () => {
			const converter = new OldNorthArabianToArabicConverter()
			const actual = converter.convert('𐪂𐪗𐪚𐪋𐪁𐪃𐪌')
			expect(actual).toEqual('حطيكلمن')
		})
		it('convert 𐪊𐪒𐪐𐪎𐪄𐪇𐪆𐪉 to سعفصقرشت, ES-1 as س and ES-2 as ش', () => {
			const converter = new OldNorthArabianToArabicConverter()
			const actual = converter.convert('𐪊𐪒𐪐𐪎𐪄𐪇𐪆𐪉')
			expect(actual).toEqual('سعفصقرشت')
		})
		it('convert 𐪛𐪍𐪙𐪓𐪜𐪖 to ثخذضظغ, letter for letter', () => {
			const converter = new OldNorthArabianToArabicConverter()
			const actual = converter.convert('𐪛𐪍𐪙𐪓𐪜𐪖')
			expect(actual).toEqual('ثخذضظغ')
		})
		it('convert ES-3 𐪏 to س, as ES-1', () => {
			const converter = new OldNorthArabianToArabicConverter()
			const actual = converter.convert('𐪏 𐪊')
			expect(actual).toEqual('س س')
		})
		it('drop the numbers', () => {
			const converter = new OldNorthArabianToArabicConverter()
			const actual = converter.convert('𐪈𐪚𐪉𐪝𐪞𐪟')
			expect(actual).toEqual('بيت')
		})
	})
})
