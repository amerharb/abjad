import { Ar } from './letters'
import { Pm } from '../palmyrene/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class ArabicToPalmyreneConverter extends DirectConverter {
	public readonly from = Abjad.Arabic
	public readonly to = Abjad.Palmyrene

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Ar.Hamza, Pm.Aleph], // ء -> 𐡠
			[Ar.AlefMadda, Pm.Aleph], // آ -> 𐡠
			[Ar.AlefHamza, Pm.Aleph], // أ -> 𐡠
			[Ar.WawHamza, Pm.Waw], // ؤ -> 𐡥
			[Ar.AlefHamzaMaksura, Pm.Aleph], // إ -> 𐡠
			[Ar.AlefMaksuraHamza, Pm.Yodh], // ئ -> 𐡩
			[Ar.Alef, Pm.Aleph], // ا -> 𐡠
			[Ar.Ba, Pm.Beth], // ب -> 𐡡
			[Ar.TaMarbuta, Pm.He], // ة -> 𐡤
			[Ar.Ta, Pm.Taw], // ت -> 𐡶
			[Ar.Tha, Pm.Taw], // ث -> 𐡶
			[Ar.Jeem, Pm.Gimel], // ج -> 𐡢
			[Ar.H7aa, Pm.Heth], // ح -> 𐡧
			[Ar.Khaa, Pm.Heth], // خ -> 𐡧
			[Ar.Dal, Pm.Daleth], // د -> 𐡣
			[Ar.Thal, Pm.Daleth], // ذ -> 𐡣
			[Ar.Ra, Pm.Resh], // ر -> 𐡴
			[Ar.Zay, Pm.Zayin], // ز -> 𐡦
			[Ar.Seen, Pm.Samekh], // س -> 𐡯
			[Ar.Sheen, Pm.Shin], // ش -> 𐡵
			[Ar.Sad, Pm.Sadhe], // ص -> 𐡲
			[Ar.Dad, Pm.Daleth], // ض -> 𐡣
			[Ar.TTa, Pm.Teth], // ط -> 𐡨
			[Ar.THa, Pm.Taw], // ظ -> 𐡶
			[Ar.Ayn, Pm.Ayin], // ع -> 𐡰
			[Ar.Ghayn, Pm.Ayin], // غ -> 𐡰
			[Ar.Fa, Pm.Pe], // ف -> 𐡱
			[Ar.Qaf, Pm.Qoph], // ق -> 𐡳
			[Ar.Kaf, Pm.Kaph], // ك -> 𐡪
			[Ar.Lam, Pm.Lamedh], // ل -> 𐡫
			[Ar.Meem, Pm.Mem], // م -> 𐡬
			[Ar.Noon, Pm.Nun], // ن -> 𐡮, or 𐡭 at the end of a word
			[Ar.Ha, Pm.He], // ه -> 𐡤
			[Ar.Waw, Pm.Waw], // و -> 𐡥
			[Ar.AlefMaksura, Pm.Aleph], // ى -> 𐡠
			[Ar.Yaa, Pm.Yodh], // ي -> 𐡩
			[Ar.AlefWasla, Pm.Aleph], // ٱ -> 𐡠
			[Ar.Pe, Pm.Pe], // پ -> 𐡱
			[Ar.Che, Pm.Shin], // چ -> 𐡵
			[Ar.Že, Pm.Zayin], // ژ -> 𐡦
			[Ar.Nga, Pm.Gimel], // ڠ -> 𐡢
			[Ar.Ve, Pm.Waw], // ڤ -> 𐡥
			[Ar.Gaf, Pm.Gimel], // گ -> 𐡢
		] as const
	)

	/**
	 * Nun is the one Palmyrene letter with a final form: it takes it at the end of a
	 * word of two letters or more, as Hebrew's finals do
	 */
	public convert(text: string): string {
		const palmyrene = [...text].map((letter) => this.map.get(letter) ?? '').filter((letter) => letter !== '')
		return palmyrene.map((letter, i) => {
			const endsWord = i + 1 === palmyrene.length || palmyrene[i + 1] === ' '
			const startsWord = i === 0 || palmyrene[i - 1] === ' '
			return letter === Pm.Nun && endsWord && !startsWord ? Pm.FinalNun : letter
		}).join('')
	}
}
