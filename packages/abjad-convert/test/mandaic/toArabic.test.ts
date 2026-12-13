import { describe, expect, it } from '@jest/globals'
import { MandaicToArabicConverter } from '../../src/scripts/mandaic/toArabic'

describe('MandaicToArabicConverter', () => {
	describe('convert()', () => {
		it('convert ࡀࡁࡂࡃࡄࡅࡆ to ابجدهوز', () => {
			const converter = new MandaicToArabicConverter()
			const actual = converter.convert('ࡀࡁࡂࡃࡄࡅࡆ')
			expect(actual).toEqual('ابجدهوز')
		})
		it('convert ࡇࡈࡉࡊࡋࡌࡍ to حطيكلمن', () => {
			const converter = new MandaicToArabicConverter()
			const actual = converter.convert('ࡇࡈࡉࡊࡋࡌࡍ')
			expect(actual).toEqual('حطيكلمن')
		})
		it('convert ࡎࡏࡐࡑࡒࡓࡔࡕ to سعفصقرشت', () => {
			const converter = new MandaicToArabicConverter()
			const actual = converter.convert('ࡎࡏࡐࡑࡒࡓࡔࡕ')
			expect(actual).toEqual('سعفصقرشت')
		})
		it('convert the particle ࡖ, the ligature ࡗ and ࡘ to د كد ع', () => {
			const converter = new MandaicToArabicConverter()
			const actual = converter.convert('ࡖ ࡗ ࡘ')
			expect(actual).toEqual('د كد ع')
		})
		it('drop the marks and the punctuation', () => {
			const converter = new MandaicToArabicConverter()
			const actual = converter.convert('ࡌ࡙ࡓ࡚ࡇ࡛ࡁࡀ࡞')
			expect(actual).toEqual('مرحبا')
		})
	})
})
