import { describe, expect, it } from '@jest/globals'
import { ArabicToOldNorthArabianConverter } from '../../src/scripts/arabic/toOldNorthArabian'

describe('ArabicToOldNorthArabianConverter', () => {
	describe('convert()', () => {
		it('convert ابجدهوز to 𐪑𐪈𐪔𐪕𐪀𐪅𐪘', () => {
			const converter = new ArabicToOldNorthArabianConverter()
			const actual = converter.convert('ابجدهوز')
			expect(actual).toEqual('𐪑𐪈𐪔𐪕𐪀𐪅𐪘')
		})
		it('convert حطيكلمن to 𐪂𐪗𐪚𐪋𐪁𐪃𐪌', () => {
			const converter = new ArabicToOldNorthArabianConverter()
			const actual = converter.convert('حطيكلمن')
			expect(actual).toEqual('𐪂𐪗𐪚𐪋𐪁𐪃𐪌')
		})
		it('convert سعفصقرشت to 𐪊𐪒𐪐𐪎𐪄𐪇𐪆𐪉, س as ES-1 and ش as ES-2', () => {
			const converter = new ArabicToOldNorthArabianConverter()
			const actual = converter.convert('سعفصقرشت')
			expect(actual).toEqual('𐪊𐪒𐪐𐪎𐪄𐪇𐪆𐪉')
		})
		it('convert ثخذضظغ to 𐪛𐪍𐪙𐪓𐪜𐪖, letter for letter', () => {
			const converter = new ArabicToOldNorthArabianConverter()
			const actual = converter.convert('ثخذضظغ')
			expect(actual).toEqual('𐪛𐪍𐪙𐪓𐪜𐪖')
		})
		it('convert the hamza forms and ة to their letters', () => {
			const converter = new ArabicToOldNorthArabianConverter()
			const actual = converter.convert('ءأإآ ؤ ئ مدرسة')
			expect(actual).toEqual('𐪑𐪑𐪑𐪑 𐪅 𐪚 𐪃𐪕𐪇𐪊𐪀')
		})
		it('convert پچژڠڤگ to their nearest 𐪐𐪆𐪘𐪔𐪐𐪔', () => {
			const converter = new ArabicToOldNorthArabianConverter()
			const actual = converter.convert('پچژڠڤگ')
			expect(actual).toEqual('𐪐𐪆𐪘𐪔𐪐𐪔')
		})
		it('keep spaces', () => {
			const converter = new ArabicToOldNorthArabianConverter()
			const actual = converter.convert('ا ب ج')
			expect(actual).toEqual('𐪑 𐪈 𐪔')
		})
	})
})
