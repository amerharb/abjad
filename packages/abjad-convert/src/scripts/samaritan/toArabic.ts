import { Sm } from './letters'
import { Ar } from '../arabic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class SamaritanToArabicConverter extends DirectConverter {
	public readonly from = Abjad.Samaritan
	public readonly to = Abjad.Arabic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Sm.WordSeparator, ' '],
			[Sm.Alaf, Ar.Alef], // ࠀ -> ا
			[Sm.Bit, Ar.Ba], // ࠁ -> ب
			[Sm.Gaman, Ar.Jeem], // ࠂ -> ج
			[Sm.Dalat, Ar.Dal], // ࠃ -> د
			[Sm.Iy, Ar.Ha], // ࠄ -> ه
			[Sm.Baa, Ar.Waw], // ࠅ -> و
			[Sm.Zen, Ar.Zay], // ࠆ -> ز
			[Sm.It, Ar.H7aa], // ࠇ -> ح
			[Sm.Tit, Ar.TTa], // ࠈ -> ط
			[Sm.Yut, Ar.Yaa], // ࠉ -> ي
			[Sm.Kaaf, Ar.Kaf], // ࠊ -> ك
			[Sm.Labat, Ar.Lam], // ࠋ -> ل
			[Sm.Mim, Ar.Meem], // ࠌ -> م
			[Sm.Nun, Ar.Noon], // ࠍ -> ن
			[Sm.Singaat, Ar.Seen], // ࠎ -> س
			[Sm.In, Ar.Ayn], // ࠏ -> ع
			[Sm.Fi, Ar.Fa], // ࠐ -> ف
			[Sm.Tsaadiy, Ar.Sad], // ࠑ -> ص
			[Sm.Quf, Ar.Qaf], // ࠒ -> ق
			[Sm.Rish, Ar.Ra], // ࠓ -> ر
			[Sm.Shan, Ar.Sheen], // ࠔ -> ش
			[Sm.Taaf, Ar.Ta], // ࠕ -> ت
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
