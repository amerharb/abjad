import { describe, expect, it } from '@jest/globals'
import { PalmyreneToArabicConverter } from '../../src/scripts/palmyrene/toArabic'

describe('PalmyreneToArabicConverter', () => {
	describe('convert()', () => {
		it('convert 𐡠𐡡𐡢𐡣𐡤𐡥𐡦 to ابجدهوز', () => {
			const converter = new PalmyreneToArabicConverter()
			const actual = converter.convert('𐡠𐡡𐡢𐡣𐡤𐡥𐡦')
			expect(actual).toEqual('ابجدهوز')
		})
		it('convert 𐡧𐡨𐡩𐡪𐡫𐡬𐡮 to حطيكلمن', () => {
			const converter = new PalmyreneToArabicConverter()
			const actual = converter.convert('𐡧𐡨𐡩𐡪𐡫𐡬𐡮')
			expect(actual).toEqual('حطيكلمن')
		})
		it('convert 𐡯𐡰𐡱𐡲𐡳𐡴𐡵𐡶 to سعفصقرشت', () => {
			const converter = new PalmyreneToArabicConverter()
			const actual = converter.convert('𐡯𐡰𐡱𐡲𐡳𐡴𐡵𐡶')
			expect(actual).toEqual('سعفصقرشت')
		})
		it('convert both nuns, 𐡮 and the final 𐡭, to ن', () => {
			const converter = new PalmyreneToArabicConverter()
			const actual = converter.convert('𐡬𐡭 𐡮𐡥𐡴')
			expect(actual).toEqual('من نور')
		})
		it('drop the fleurons and the numbers', () => {
			const converter = new PalmyreneToArabicConverter()
			const actual = converter.convert('𐡷𐡬𐡴𐡧𐡡𐡠𐡸𐡹𐡾')
			expect(actual).toEqual('مرحبا')
		})
	})
})
