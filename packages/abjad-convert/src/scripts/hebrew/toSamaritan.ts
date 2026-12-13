import { He } from './letters'
import { Sm } from '../samaritan/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

/**
 * Hebrew and Samaritan are the same 22-letter alphabet; Hebrew's five final forms are
 * the same letters as their plain forms, and Samaritan writes both alike.
 */
export class HebrewToSamaritanConverter extends DirectConverter {
	public readonly from = Abjad.Hebrew
	public readonly to = Abjad.Samaritan

	private readonly map = new Map<string, string>(
		[
			[' ', Sm.WordSeparator],
			[He.Alef, Sm.Alaf], // א -> ࠀ
			[He.Bet, Sm.Bit], // ב -> ࠁ
			[He.Gimel, Sm.Gaman], // ג -> ࠂ
			[He.Dalet, Sm.Dalat], // ד -> ࠃ
			[He.He, Sm.Iy], // ה -> ࠄ
			[He.Vav, Sm.Baa], // ו -> ࠅ
			[He.Zayin, Sm.Zen], // ז -> ࠆ
			[He.Het, Sm.It], // ח -> ࠇ
			[He.Tet, Sm.Tit], // ט -> ࠈ
			[He.Yod, Sm.Yut], // י -> ࠉ
			[He.FinalKaf, Sm.Kaaf], // ך -> ࠊ
			[He.Kaf, Sm.Kaaf], // כ -> ࠊ
			[He.Lamed, Sm.Labat], // ל -> ࠋ
			[He.FinalMem, Sm.Mim], // ם -> ࠌ
			[He.Mem, Sm.Mim], // מ -> ࠌ
			[He.FinalNun, Sm.Nun], // ן -> ࠍ
			[He.Nun, Sm.Nun], // נ -> ࠍ
			[He.Samekh, Sm.Singaat], // ס -> ࠎ
			[He.Ayin, Sm.In], // ע -> ࠏ
			[He.FinalPe, Sm.Fi], // ף -> ࠐ
			[He.Pe, Sm.Fi], // פ -> ࠐ
			[He.FinalTsadi, Sm.Tsaadiy], // ץ -> ࠑ
			[He.Tsadi, Sm.Tsaadiy], // צ -> ࠑ
			[He.Qof, Sm.Quf], // ק -> ࠒ
			[He.Resh, Sm.Rish], // ר -> ࠓ
			[He.Shin, Sm.Shan], // ש -> ࠔ
			[He.Tav, Sm.Taaf], // ת -> ࠕ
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
