import { describe, expect, it } from '@jest/globals'
import { HebrewToSamaritanConverter } from '../../src/scripts/hebrew/toSamaritan'

describe('HebrewToSamaritanConverter', () => {
	describe('convert()', () => {
		it('convert אבגדהוז to ࠀࠁࠂࠃࠄࠅࠆ', () => {
			const converter = new HebrewToSamaritanConverter()
			const actual = converter.convert('אבגדהוז')
			expect(actual).toEqual('ࠀࠁࠂࠃࠄࠅࠆ')
		})
		it('convert חטיכלמנ to ࠇࠈࠉࠊࠋࠌࠍ', () => {
			const converter = new HebrewToSamaritanConverter()
			const actual = converter.convert('חטיכלמנ')
			expect(actual).toEqual('ࠇࠈࠉࠊࠋࠌࠍ')
		})
		it('convert סעפצקרשת to ࠎࠏࠐࠑࠒࠓࠔࠕ', () => {
			const converter = new HebrewToSamaritanConverter()
			const actual = converter.convert('סעפצקרשת')
			expect(actual).toEqual('ࠎࠏࠐࠑࠒࠓࠔࠕ')
		})
		it('convert final forms ךםןףץ to the same letters as their plain forms ࠊࠌࠍࠐࠑ', () => {
			const converter = new HebrewToSamaritanConverter()
			const actual = converter.convert('ךםןףץ')
			expect(actual).toEqual('ࠊࠌࠍࠐࠑ')
		})
		it('convert a space to the word separator ࠰ and drop niqqud', () => {
			const converter = new HebrewToSamaritanConverter()
			const actual = converter.convert('שָׁלוֹם עוֹלָם')
			expect(actual).toEqual('ࠔࠋࠅࠌ࠰ࠏࠅࠋࠌ')
		})
	})
})
