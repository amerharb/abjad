import { describe, expect, it } from '@jest/globals'
import { ArabicToSamaritanConverter } from '../../src/scripts/arabic/toSamaritan'

describe('ArabicToSamaritanConverter', () => {
	describe('convert()', () => {
		it('convert ابجدهوز to ࠀࠁࠂࠃࠄࠅࠆ', () => {
			const converter = new ArabicToSamaritanConverter()
			const actual = converter.convert('ابجدهوز')
			expect(actual).toEqual('ࠀࠁࠂࠃࠄࠅࠆ')
		})
		it('convert حطيكلمن to ࠇࠈࠉࠊࠋࠌࠍ', () => {
			const converter = new ArabicToSamaritanConverter()
			const actual = converter.convert('حطيكلمن')
			expect(actual).toEqual('ࠇࠈࠉࠊࠋࠌࠍ')
		})
		it('convert سعفصقرشت to ࠎࠏࠐࠑࠒࠓࠔࠕ', () => {
			const converter = new ArabicToSamaritanConverter()
			const actual = converter.convert('سعفصقرشت')
			expect(actual).toEqual('ࠎࠏࠐࠑࠒࠓࠔࠕ')
		})
		it('convert the letters Arabic added, ثخذضظغ, to their nearest ࠕࠇࠃࠃࠕࠏ', () => {
			const converter = new ArabicToSamaritanConverter()
			const actual = converter.convert('ثخذضظغ')
			expect(actual).toEqual('ࠕࠇࠃࠃࠕࠏ')
		})
		it('convert a space to the word separator ࠰', () => {
			const converter = new ArabicToSamaritanConverter()
			const actual = converter.convert('ا ب ج')
			expect(actual).toEqual('ࠀ࠰ࠁ࠰ࠂ')
		})
	})
})
