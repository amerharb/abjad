import { Nr } from './letters'
import { Ar } from '../arabic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class OldNorthArabianToArabicConverter extends DirectConverter {
	public readonly from = Abjad.OldNorthArabian
	public readonly to = Abjad.Arabic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Nr.Heh, Ar.Ha], // 𐪀 -> ه
			[Nr.Lam, Ar.Lam], // 𐪁 -> ل
			[Nr.Hah, Ar.H7aa], // 𐪂 -> ح
			[Nr.Meem, Ar.Meem], // 𐪃 -> م
			[Nr.Qaf, Ar.Qaf], // 𐪄 -> ق
			[Nr.Waw, Ar.Waw], // 𐪅 -> و
			[Nr.Es2, Ar.Sheen], // 𐪆 -> ش
			[Nr.Reh, Ar.Ra], // 𐪇 -> ر

			[Nr.Beh, Ar.Ba], // 𐪈 -> ب
			[Nr.Teh, Ar.Ta], // 𐪉 -> ت
			[Nr.Es1, Ar.Seen], // 𐪊 -> س
			[Nr.Kaf, Ar.Kaf], // 𐪋 -> ك
			[Nr.Noon, Ar.Noon], // 𐪌 -> ن
			[Nr.Khah, Ar.Khaa], // 𐪍 -> خ
			[Nr.Sad, Ar.Sad], // 𐪎 -> ص
			[Nr.Es3, Ar.Seen], // 𐪏 -> س, as Arabic writes both ES-1 and ES-3

			[Nr.Feh, Ar.Fa], // 𐪐 -> ف
			[Nr.Alef, Ar.Alef], // 𐪑 -> ا
			[Nr.Ain, Ar.Ayn], // 𐪒 -> ع
			[Nr.Dad, Ar.Dad], // 𐪓 -> ض
			[Nr.Geem, Ar.Jeem], // 𐪔 -> ج
			[Nr.Dal, Ar.Dal], // 𐪕 -> د
			[Nr.Ghain, Ar.Ghayn], // 𐪖 -> غ
			[Nr.Tah, Ar.TTa], // 𐪗 -> ط

			[Nr.Zain, Ar.Zay], // 𐪘 -> ز
			[Nr.Thal, Ar.Thal], // 𐪙 -> ذ
			[Nr.Yeh, Ar.Yaa], // 𐪚 -> ي
			[Nr.Theh, Ar.Tha], // 𐪛 -> ث
			[Nr.Zah, Ar.THa], // 𐪜 -> ظ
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
