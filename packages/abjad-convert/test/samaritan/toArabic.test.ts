import { describe, expect, it } from '@jest/globals'
import { SamaritanToArabicConverter } from '../../src/scripts/samaritan/toArabic'

describe('SamaritanToArabicConverter', () => {
	describe('convert()', () => {
		it('convert ࠀࠁࠂࠃࠄࠅࠆ to ابجدهوز', () => {
			const converter = new SamaritanToArabicConverter()
			const actual = converter.convert('ࠀࠁࠂࠃࠄࠅࠆ')
			expect(actual).toEqual('ابجدهوز')
		})
		it('convert ࠇࠈࠉࠊࠋࠌࠍ to حطيكلمن', () => {
			const converter = new SamaritanToArabicConverter()
			const actual = converter.convert('ࠇࠈࠉࠊࠋࠌࠍ')
			expect(actual).toEqual('حطيكلمن')
		})
		it('convert ࠎࠏࠐࠑࠒࠓࠔࠕ to سعفصقرشت', () => {
			const converter = new SamaritanToArabicConverter()
			const actual = converter.convert('ࠎࠏࠐࠑࠒࠓࠔࠕ')
			expect(actual).toEqual('سعفصقرشت')
		})
		it('convert the word separator ࠰ and a space to a space', () => {
			const converter = new SamaritanToArabicConverter()
			const actual = converter.convert('ࠀ࠰ࠁ ࠂ')
			expect(actual).toEqual('ا ب ج')
		})
		it('drop vowel signs and other punctuation', () => {
			const converter = new SamaritanToArabicConverter()
			const actual = converter.convert('ࠌࠣࠓࠪ࠽')
			expect(actual).toEqual('مر')
		})
	})
})
