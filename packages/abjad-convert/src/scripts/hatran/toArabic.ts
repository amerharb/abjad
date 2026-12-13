import { Ht } from './letters'
import { Ar } from '../arabic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class HatranToArabicConverter extends DirectConverter {
	public readonly from = Abjad.Hatran
	public readonly to = Abjad.Arabic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Ht.Aleph, Ar.Alef], // 𐣠 -> ا
			[Ht.Beth, Ar.Ba], // 𐣡 -> ب
			[Ht.Gimel, Ar.Jeem], // 𐣢 -> ج
			[Ht.DalethResh, Ar.Dal], // 𐣣 -> د, the first of the two letters it writes
			[Ht.He, Ar.Ha], // 𐣤 -> ه
			[Ht.Waw, Ar.Waw], // 𐣥 -> و
			[Ht.Zayn, Ar.Zay], // 𐣦 -> ز
			[Ht.Heth, Ar.H7aa], // 𐣧 -> ح

			[Ht.Teth, Ar.TTa], // 𐣨 -> ط
			[Ht.Yodh, Ar.Yaa], // 𐣩 -> ي
			[Ht.Kaph, Ar.Kaf], // 𐣪 -> ك
			[Ht.Lamedh, Ar.Lam], // 𐣫 -> ل
			[Ht.Mem, Ar.Meem], // 𐣬 -> م
			[Ht.Nun, Ar.Noon], // 𐣭 -> ن
			[Ht.Samekh, Ar.Seen], // 𐣮 -> س
			[Ht.Ayn, Ar.Ayn], // 𐣯 -> ع

			[Ht.Pe, Ar.Fa], // 𐣰 -> ف
			[Ht.Sadhe, Ar.Sad], // 𐣱 -> ص
			[Ht.Qoph, Ar.Qaf], // 𐣲 -> ق
			[Ht.Shin, Ar.Sheen], // 𐣴 -> ش
			[Ht.Taw, Ar.Ta], // 𐣵 -> ت
		]
	)

	public convert(text: string): string {
		let result = ''
		for (const letter of text) {
			result += this.map.get(letter) ?? ''
		}
		return result
	}
}
