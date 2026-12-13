import { describe, expect, it } from '@jest/globals'
import { ArabicToMandaicConverter } from '../../src/scripts/arabic/toMandaic'

describe('ArabicToMandaicConverter', () => {
	describe('convert()', () => {
		it('convert ابجدهوز to ࡀࡁࡂࡃࡄࡅࡆ', () => {
			const converter = new ArabicToMandaicConverter()
			const actual = converter.convert('ابجدهوز')
			expect(actual).toEqual('ࡀࡁࡂࡃࡄࡅࡆ')
		})
		it('convert حطيكلمن to ࡇࡈࡉࡊࡋࡌࡍ', () => {
			const converter = new ArabicToMandaicConverter()
			const actual = converter.convert('حطيكلمن')
			expect(actual).toEqual('ࡇࡈࡉࡊࡋࡌࡍ')
		})
		it('convert سعفصقرشت to ࡎࡘࡐࡑࡒࡓࡔࡕ, with ع as ࡘ', () => {
			const converter = new ArabicToMandaicConverter()
			const actual = converter.convert('سعفصقرشت')
			expect(actual).toEqual('ࡎࡘࡐࡑࡒࡓࡔࡕ')
		})
		it('convert the letters Arabic added, ثخذضظغ, to their nearest ࡕࡇࡃࡃࡕࡘ', () => {
			const converter = new ArabicToMandaicConverter()
			const actual = converter.convert('ثخذضظغ')
			expect(actual).toEqual('ࡕࡇࡃࡃࡕࡘ')
		})
		it('keep spaces', () => {
			const converter = new ArabicToMandaicConverter()
			const actual = converter.convert('ا ب ج')
			expect(actual).toEqual('ࡀ ࡁ ࡂ')
		})
	})
})
