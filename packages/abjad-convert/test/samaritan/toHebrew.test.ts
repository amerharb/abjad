import { describe, expect, it } from '@jest/globals'
import { SamaritanToHebrewConverter } from '../../src/scripts/samaritan/toHebrew'

describe('SamaritanToHebrewConverter', () => {
	describe('convert()', () => {
		it('convert ࠀࠁࠂࠃࠄࠅࠆ to אבגדהוז', () => {
			const converter = new SamaritanToHebrewConverter()
			const actual = converter.convert('ࠀࠁࠂࠃࠄࠅࠆ')
			expect(actual).toEqual('אבגדהוז')
		})
		it('convert ࠇࠈࠉࠊࠋࠌࠍࠀ to חטיכלמנא', () => {
			const converter = new SamaritanToHebrewConverter()
			const actual = converter.convert('ࠇࠈࠉࠊࠋࠌࠍࠀ')
			expect(actual).toEqual('חטיכלמנא')
		})
		it('convert ࠎࠏࠐࠑࠒࠓࠔࠕ to סעפצקרשת', () => {
			const converter = new SamaritanToHebrewConverter()
			const actual = converter.convert('ࠎࠏࠐࠑࠒࠓࠔࠕ')
			expect(actual).toEqual('סעפצקרשת')
		})
		it('write כמנפצ in their final form at the end of a word', () => {
			const converter = new SamaritanToHebrewConverter()
			const actual = converter.convert('ࠌࠋࠊ࠰ࠔࠋࠅࠌ࠰ࠀࠌࠍ࠰ࠀࠐ࠰ࠀࠓࠑ')
			expect(actual).toEqual('מלך שלום אמן אף ארץ')
		})
		it('keep the plain form for a word of one letter', () => {
			const converter = new SamaritanToHebrewConverter()
			const actual = converter.convert('ࠊ࠰ࠌ ࠍ')
			expect(actual).toEqual('כ מ נ')
		})
		it('find the end of a word past dropped vowel signs', () => {
			const converter = new SamaritanToHebrewConverter()
			const actual = converter.convert('ࠔࠋࠅࠌࠣ࠰ࠁ')
			expect(actual).toEqual('שלום ב')
		})
	})
})
