import { Sm } from './letters'
import { He } from '../hebrew/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

/**
 * Samaritan and Hebrew are the same 22-letter alphabet, so each letter has exactly one
 * counterpart. Hebrew alone writes five letters differently at the end of a word, so
 * those take their final form there.
 */
export class SamaritanToHebrewConverter extends DirectConverter {
	public readonly from = Abjad.Samaritan
	public readonly to = Abjad.Hebrew

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Sm.WordSeparator, ' '],
			[Sm.Alaf, He.Alef], // ࠀ -> א
			[Sm.Bit, He.Bet], // ࠁ -> ב
			[Sm.Gaman, He.Gimel], // ࠂ -> ג
			[Sm.Dalat, He.Dalet], // ࠃ -> ד
			[Sm.Iy, He.He], // ࠄ -> ה
			[Sm.Baa, He.Vav], // ࠅ -> ו
			[Sm.Zen, He.Zayin], // ࠆ -> ז
			[Sm.It, He.Het], // ࠇ -> ח
			[Sm.Tit, He.Tet], // ࠈ -> ט
			[Sm.Yut, He.Yod], // ࠉ -> י
			[Sm.Kaaf, He.Kaf], // ࠊ -> כ
			[Sm.Labat, He.Lamed], // ࠋ -> ל
			[Sm.Mim, He.Mem], // ࠌ -> מ
			[Sm.Nun, He.Nun], // ࠍ -> נ
			[Sm.Singaat, He.Samekh], // ࠎ -> ס
			[Sm.In, He.Ayin], // ࠏ -> ע
			[Sm.Fi, He.Pe], // ࠐ -> פ
			[Sm.Tsaadiy, He.Tsadi], // ࠑ -> צ
			[Sm.Quf, He.Qof], // ࠒ -> ק
			[Sm.Rish, He.Resh], // ࠓ -> ר
			[Sm.Shan, He.Shin], // ࠔ -> ש
			[Sm.Taaf, He.Tav], // ࠕ -> ת
		]
	)

	private readonly finals = new Map<string, string>(
		[
			[He.Kaf, He.FinalKaf], // כ -> ך
			[He.Mem, He.FinalMem], // מ -> ם
			[He.Nun, He.FinalNun], // נ -> ן
			[He.Pe, He.FinalPe], // פ -> ף
			[He.Tsadi, He.FinalTsadi], // צ -> ץ
		]
	)

	public convert(text: string): string {
		// vowel signs, consonant modifiers and the other punctuation have no Hebrew letter
		const hebrew = [...text].map((letter) => this.map.get(letter) ?? '').filter((letter) => letter !== '')
		return hebrew.map((letter, i) => {
			const endsWord = i + 1 === hebrew.length || hebrew[i + 1] === ' '
			const startsWord = i === 0 || hebrew[i - 1] === ' '
			// a word of one letter keeps the plain form
			return endsWord && !startsWord ? this.finals.get(letter) ?? letter : letter
		}).join('')
	}
}
