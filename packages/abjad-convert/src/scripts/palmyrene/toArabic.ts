import { Pm } from './letters'
import { Ar } from '../arabic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class PalmyreneToArabicConverter extends DirectConverter {
	public readonly from = Abjad.Palmyrene
	public readonly to = Abjad.Arabic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Pm.Aleph, Ar.Alef], // 𐡠 -> ا
			[Pm.Beth, Ar.Ba], // 𐡡 -> ب
			[Pm.Gimel, Ar.Jeem], // 𐡢 -> ج
			[Pm.Daleth, Ar.Dal], // 𐡣 -> د
			[Pm.He, Ar.Ha], // 𐡤 -> ه
			[Pm.Waw, Ar.Waw], // 𐡥 -> و
			[Pm.Zayin, Ar.Zay], // 𐡦 -> ز
			[Pm.Heth, Ar.H7aa], // 𐡧 -> ح

			[Pm.Teth, Ar.TTa], // 𐡨 -> ط
			[Pm.Yodh, Ar.Yaa], // 𐡩 -> ي
			[Pm.Kaph, Ar.Kaf], // 𐡪 -> ك
			[Pm.Lamedh, Ar.Lam], // 𐡫 -> ل
			[Pm.Mem, Ar.Meem], // 𐡬 -> م
			[Pm.FinalNun, Ar.Noon], // 𐡭 -> ن
			[Pm.Nun, Ar.Noon], // 𐡮 -> ن
			[Pm.Samekh, Ar.Seen], // 𐡯 -> س

			[Pm.Ayin, Ar.Ayn], // 𐡰 -> ع
			[Pm.Pe, Ar.Fa], // 𐡱 -> ف
			[Pm.Sadhe, Ar.Sad], // 𐡲 -> ص
			[Pm.Qoph, Ar.Qaf], // 𐡳 -> ق
			[Pm.Resh, Ar.Ra], // 𐡴 -> ر
			[Pm.Shin, Ar.Sheen], // 𐡵 -> ش
			[Pm.Taw, Ar.Ta], // 𐡶 -> ت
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
