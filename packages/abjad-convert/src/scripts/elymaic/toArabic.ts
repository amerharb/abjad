import { El } from './letters'
import { Ar } from '../arabic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class ElymaicToArabicConverter extends DirectConverter {
	public readonly from = Abjad.Elymaic
	public readonly to = Abjad.Arabic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[El.Aleph, Ar.Alef], // 𐿠 -> ا
			[El.Beth, Ar.Ba], // 𐿡 -> ب
			[El.Gimel, Ar.Jeem], // 𐿢 -> ج
			[El.Daleth, Ar.Dal], // 𐿣 -> د
			[El.He, Ar.Ha], // 𐿤 -> ه
			[El.Waw, Ar.Waw], // 𐿥 -> و
			[El.Zayin, Ar.Zay], // 𐿦 -> ز
			[El.Heth, Ar.H7aa], // 𐿧 -> ح

			[El.Teth, Ar.TTa], // 𐿨 -> ط
			[El.Yodh, Ar.Yaa], // 𐿩 -> ي
			[El.Kaph, Ar.Kaf], // 𐿪 -> ك
			[El.Lamedh, Ar.Lam], // 𐿫 -> ل
			[El.Mem, Ar.Meem], // 𐿬 -> م
			[El.Nun, Ar.Noon], // 𐿭 -> ن
			[El.Samekh, Ar.Seen], // 𐿮 -> س
			[El.Ayin, Ar.Ayn], // 𐿯 -> ع

			[El.Pe, Ar.Fa], // 𐿰 -> ف
			[El.Sadhe, Ar.Sad], // 𐿱 -> ص
			[El.Qoph, Ar.Qaf], // 𐿲 -> ق
			[El.Resh, Ar.Ra], // 𐿳 -> ر
			[El.Shin, Ar.Sheen], // 𐿴 -> ش
			[El.Taw, Ar.Ta], // 𐿵 -> ت
			[El.ZayinYodh, Ar.Zay + Ar.Yaa], // 𐿶 -> زي, the two letters it joins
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
