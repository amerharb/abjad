import { Ar } from './letters'
import { Md } from '../mandaic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class ArabicToMandaicConverter extends DirectConverter {
	public readonly from = Abjad.Arabic
	public readonly to = Abjad.Mandaic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Ar.Hamza, Md.Halqa], // ء -> ࡀ
			[Ar.AlefMadda, Md.Halqa], // آ -> ࡀ
			[Ar.AlefHamza, Md.Halqa], // أ -> ࡀ
			[Ar.WawHamza, Md.Ushenna], // ؤ -> ࡅ
			[Ar.AlefHamzaMaksura, Md.Halqa], // إ -> ࡀ
			[Ar.AlefMaksuraHamza, Md.Aksa], // ئ -> ࡉ
			[Ar.Alef, Md.Halqa], // ا -> ࡀ
			[Ar.Ba, Md.Ab], // ب -> ࡁ
			[Ar.TaMarbuta, Md.Ah], // ة -> ࡄ
			[Ar.Ta, Md.At], // ت -> ࡕ
			[Ar.Tha, Md.At], // ث -> ࡕ
			[Ar.Jeem, Md.Ag], // ج -> ࡂ
			[Ar.H7aa, Md.It], // ح -> ࡇ
			[Ar.Khaa, Md.It], // خ -> ࡇ
			[Ar.Dal, Md.Ad], // د -> ࡃ
			[Ar.Thal, Md.Ad], // ذ -> ࡃ
			[Ar.Ra, Md.Ar], // ر -> ࡓ
			[Ar.Zay, Md.Az], // ز -> ࡆ
			[Ar.Seen, Md.As], // س -> ࡎ
			[Ar.Sheen, Md.Ash], // ش -> ࡔ
			[Ar.Sad, Md.Asz], // ص -> ࡑ
			[Ar.Dad, Md.Ad], // ض -> ࡃ
			[Ar.TTa, Md.Att], // ط -> ࡈ
			[Ar.THa, Md.At], // ظ -> ࡕ
			[Ar.Ayn, Md.Ain], // ع -> ࡘ
			[Ar.Ghayn, Md.Ain], // غ -> ࡘ
			[Ar.Fa, Md.Ap], // ف -> ࡐ
			[Ar.Qaf, Md.Aq], // ق -> ࡒ
			[Ar.Kaf, Md.Ak], // ك -> ࡊ
			[Ar.Lam, Md.Al], // ل -> ࡋ
			[Ar.Meem, Md.Am], // م -> ࡌ
			[Ar.Noon, Md.An], // ن -> ࡍ
			[Ar.Ha, Md.Ah], // ه -> ࡄ
			[Ar.Waw, Md.Ushenna], // و -> ࡅ
			[Ar.AlefMaksura, Md.Halqa], // ى -> ࡀ
			[Ar.Yaa, Md.Aksa], // ي -> ࡉ
			[Ar.AlefWasla, Md.Halqa], // ٱ -> ࡀ
			[Ar.Pe, Md.Ap], // پ -> ࡐ
			[Ar.Che, Md.Ash], // چ -> ࡔ
			[Ar.Že, Md.Az], // ژ -> ࡆ
			[Ar.Nga, Md.Ag], // ڠ -> ࡂ
			[Ar.Ve, Md.Ushenna], // ڤ -> ࡅ
			[Ar.Gaf, Md.Ag], // گ -> ࡂ
		] as const
	)

	public convert(text: string): string {
		let result = ''
		for (const letter of text) {
			result += this.map.get(letter) ?? ''
		}
		return result
	}
}
