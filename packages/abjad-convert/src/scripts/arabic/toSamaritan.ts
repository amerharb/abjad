import { Ar } from './letters'
import { Sm } from '../samaritan/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class ArabicToSamaritanConverter extends DirectConverter {
	public readonly from = Abjad.Arabic
	public readonly to = Abjad.Samaritan

	private readonly map = new Map<string, string>(
		[
			[' ', Sm.WordSeparator],
			[Ar.Hamza, Sm.Alaf], // ء -> ࠀ
			[Ar.AlefMadda, Sm.Alaf], // آ -> ࠀ
			[Ar.AlefHamza, Sm.Alaf], // أ -> ࠀ
			[Ar.WawHamza, Sm.Baa], // ؤ -> ࠅ
			[Ar.AlefHamzaMaksura, Sm.Alaf], // إ -> ࠀ
			[Ar.AlefMaksuraHamza, Sm.Yut], // ئ -> ࠉ
			[Ar.Alef, Sm.Alaf], // ا -> ࠀ
			[Ar.Ba, Sm.Bit], // ب -> ࠁ
			[Ar.TaMarbuta, Sm.Iy], // ة -> ࠄ
			[Ar.Ta, Sm.Taaf], // ت -> ࠕ
			[Ar.Tha, Sm.Taaf], // ث -> ࠕ
			[Ar.Jeem, Sm.Gaman], // ج -> ࠂ
			[Ar.H7aa, Sm.It], // ح -> ࠇ
			[Ar.Khaa, Sm.It], // خ -> ࠇ
			[Ar.Dal, Sm.Dalat], // د -> ࠃ
			[Ar.Thal, Sm.Dalat], // ذ -> ࠃ
			[Ar.Ra, Sm.Rish], // ر -> ࠓ
			[Ar.Zay, Sm.Zen], // ز -> ࠆ
			[Ar.Seen, Sm.Singaat], // س -> ࠎ
			[Ar.Sheen, Sm.Shan], // ش -> ࠔ
			[Ar.Sad, Sm.Tsaadiy], // ص -> ࠑ
			[Ar.Dad, Sm.Dalat], // ض -> ࠃ
			[Ar.TTa, Sm.Tit], // ط -> ࠈ
			[Ar.THa, Sm.Taaf], // ظ -> ࠕ
			[Ar.Ayn, Sm.In], // ع -> ࠏ
			[Ar.Ghayn, Sm.In], // غ -> ࠏ
			[Ar.Fa, Sm.Fi], // ف -> ࠐ
			[Ar.Qaf, Sm.Quf], // ق -> ࠒ
			[Ar.Kaf, Sm.Kaaf], // ك -> ࠊ
			[Ar.Lam, Sm.Labat], // ل -> ࠋ
			[Ar.Meem, Sm.Mim], // م -> ࠌ
			[Ar.Noon, Sm.Nun], // ن -> ࠍ
			[Ar.Ha, Sm.Iy], // ه -> ࠄ
			[Ar.Waw, Sm.Baa], // و -> ࠅ
			[Ar.AlefMaksura, Sm.Alaf], // ى -> ࠀ
			[Ar.Yaa, Sm.Yut], // ي -> ࠉ
			[Ar.AlefWasla, Sm.Alaf], // ٱ -> ࠀ
			[Ar.Pe, Sm.Fi], // پ -> ࠐ
			[Ar.Che, Sm.Shan], // چ -> ࠔ
			[Ar.Že, Sm.Zen], // ژ -> ࠆ
			[Ar.Nga, Sm.Gaman], // ڠ -> ࠂ
			[Ar.Ve, Sm.Baa], // ڤ -> ࠅ
			[Ar.Gaf, Sm.Gaman], // گ -> ࠂ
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
