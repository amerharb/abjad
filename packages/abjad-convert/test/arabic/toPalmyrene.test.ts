import { describe, expect, it } from '@jest/globals'
import { ArabicToPalmyreneConverter } from '../../src/scripts/arabic/toPalmyrene'

describe('ArabicToPalmyreneConverter', () => {
	describe('convert()', () => {
		it('convert ابجدهوز to 𐡠𐡡𐡢𐡣𐡤𐡥𐡦', () => {
			const converter = new ArabicToPalmyreneConverter()
			const actual = converter.convert('ابجدهوز')
			expect(actual).toEqual('𐡠𐡡𐡢𐡣𐡤𐡥𐡦')
		})
		it('convert حطيكلمن to 𐡧𐡨𐡩𐡪𐡫𐡬𐡭, ending in the final nun', () => {
			const converter = new ArabicToPalmyreneConverter()
			const actual = converter.convert('حطيكلمن')
			expect(actual).toEqual('𐡧𐡨𐡩𐡪𐡫𐡬𐡭')
		})
		it('convert سعفصقرشت to 𐡯𐡰𐡱𐡲𐡳𐡴𐡵𐡶', () => {
			const converter = new ArabicToPalmyreneConverter()
			const actual = converter.convert('سعفصقرشت')
			expect(actual).toEqual('𐡯𐡰𐡱𐡲𐡳𐡴𐡵𐡶')
		})
		it('convert the letters Arabic added, ثخذضظغ, to their nearest 𐡶𐡧𐡣𐡣𐡶𐡰', () => {
			const converter = new ArabicToPalmyreneConverter()
			const actual = converter.convert('ثخذضظغ')
			expect(actual).toEqual('𐡶𐡧𐡣𐡣𐡶𐡰')
		})
		it('use the final nun 𐡭 only at the end of a word of two letters or more', () => {
			const converter = new ArabicToPalmyreneConverter()
			const actual = converter.convert('مِنْ نور سنة ن')
			expect(actual).toEqual('𐡬𐡭 𐡮𐡥𐡴 𐡯𐡮𐡤 𐡮')
		})
		it('keep spaces', () => {
			const converter = new ArabicToPalmyreneConverter()
			const actual = converter.convert('ا ب ج')
			expect(actual).toEqual('𐡠 𐡡 𐡢')
		})
	})
})
