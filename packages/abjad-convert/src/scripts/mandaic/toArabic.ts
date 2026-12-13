import { Md } from './letters'
import { Ar } from '../arabic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class MandaicToArabicConverter extends DirectConverter {
	public readonly from = Abjad.Mandaic
	public readonly to = Abjad.Arabic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Md.Halqa, Ar.Alef], // ࡀ -> ا
			[Md.Ab, Ar.Ba], // ࡁ -> ب
			[Md.Ag, Ar.Jeem], // ࡂ -> ج
			[Md.Ad, Ar.Dal], // ࡃ -> د
			[Md.Ah, Ar.Ha], // ࡄ -> ه
			[Md.Ushenna, Ar.Waw], // ࡅ -> و
			[Md.Az, Ar.Zay], // ࡆ -> ز
			[Md.It, Ar.H7aa], // ࡇ -> ح
			[Md.Att, Ar.TTa], // ࡈ -> ط
			[Md.Aksa, Ar.Yaa], // ࡉ -> ي
			[Md.Ak, Ar.Kaf], // ࡊ -> ك
			[Md.Al, Ar.Lam], // ࡋ -> ل
			[Md.Am, Ar.Meem], // ࡌ -> م
			[Md.An, Ar.Noon], // ࡍ -> ن
			[Md.As, Ar.Seen], // ࡎ -> س
			[Md.In, Ar.Ayn], // ࡏ -> ع
			[Md.Ap, Ar.Fa], // ࡐ -> ف
			[Md.Asz, Ar.Sad], // ࡑ -> ص
			[Md.Aq, Ar.Qaf], // ࡒ -> ق
			[Md.Ar, Ar.Ra], // ࡓ -> ر
			[Md.Ash, Ar.Sheen], // ࡔ -> ش
			[Md.At, Ar.Ta], // ࡕ -> ت
			[Md.Dushenna, Ar.Dal], // ࡖ -> د, the relative particle d-
			[Md.Kad, Ar.Kaf + Ar.Dal], // ࡗ -> كد, "when"
			[Md.Ain, Ar.Ayn], // ࡘ -> ع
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
