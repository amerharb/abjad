import { describe, expect, it } from '@jest/globals'
import { HatranToArabicConverter } from '../../src/scripts/hatran/toArabic'

describe('HatranToArabicConverter', () => {
	describe('convert()', () => {
		it('convert 𐣠𐣡𐣢𐣣𐣤𐣥𐣦 to ابجدهوز', () => {
			const converter = new HatranToArabicConverter()
			const actual = converter.convert('𐣠𐣡𐣢𐣣𐣤𐣥𐣦')
			expect(actual).toEqual('ابجدهوز')
		})
		it('convert 𐣧𐣨𐣩𐣪𐣫𐣬𐣭 to حطيكلمن', () => {
			const converter = new HatranToArabicConverter()
			const actual = converter.convert('𐣧𐣨𐣩𐣪𐣫𐣬𐣭')
			expect(actual).toEqual('حطيكلمن')
		})
		it('convert 𐣮𐣯𐣰𐣱𐣲𐣴𐣵 to سعفصقشت, Hatran having no resh of its own', () => {
			const converter = new HatranToArabicConverter()
			const actual = converter.convert('𐣮𐣯𐣰𐣱𐣲𐣴𐣵')
			expect(actual).toEqual('سعفصقشت')
		})
		it('convert daleth-resh 𐣣 to د', () => {
			const converter = new HatranToArabicConverter()
			const actual = converter.convert('𐣬𐣣𐣧𐣡𐣠')
			expect(actual).toEqual('مدحبا')
		})
		it('drop the numbers', () => {
			const converter = new HatranToArabicConverter()
			const actual = converter.convert('𐣡𐣩𐣵𐣻𐣼𐣽𐣾𐣿')
			expect(actual).toEqual('بيت')
		})
	})
})
