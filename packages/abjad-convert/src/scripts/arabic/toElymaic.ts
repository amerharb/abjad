import { Ar } from './letters'
import { El } from '../elymaic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class ArabicToElymaicConverter extends DirectConverter {
	public readonly from = Abjad.Arabic
	public readonly to = Abjad.Elymaic

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Ar.Hamza, El.Aleph], // ء -> 𐿠
			[Ar.AlefMadda, El.Aleph], // آ -> 𐿠
			[Ar.AlefHamza, El.Aleph], // أ -> 𐿠
			[Ar.WawHamza, El.Waw], // ؤ -> 𐿥
			[Ar.AlefHamzaMaksura, El.Aleph], // إ -> 𐿠
			[Ar.AlefMaksuraHamza, El.Yodh], // ئ -> 𐿩
			[Ar.Alef, El.Aleph], // ا -> 𐿠
			[Ar.Ba, El.Beth], // ب -> 𐿡
			[Ar.TaMarbuta, El.He], // ة -> 𐿤
			[Ar.Ta, El.Taw], // ت -> 𐿵
			[Ar.Tha, El.Taw], // ث -> 𐿵
			[Ar.Jeem, El.Gimel], // ج -> 𐿢
			[Ar.H7aa, El.Heth], // ح -> 𐿧
			[Ar.Khaa, El.Heth], // خ -> 𐿧
			[Ar.Dal, El.Daleth], // د -> 𐿣
			[Ar.Thal, El.Daleth], // ذ -> 𐿣
			[Ar.Ra, El.Resh], // ر -> 𐿳
			[Ar.Zay, El.Zayin], // ز -> 𐿦
			[Ar.Seen, El.Samekh], // س -> 𐿮
			[Ar.Sheen, El.Shin], // ش -> 𐿴
			[Ar.Sad, El.Sadhe], // ص -> 𐿱
			[Ar.Dad, El.Daleth], // ض -> 𐿣
			[Ar.TTa, El.Teth], // ط -> 𐿨
			[Ar.THa, El.Taw], // ظ -> 𐿵
			[Ar.Ayn, El.Ayin], // ع -> 𐿯
			[Ar.Ghayn, El.Ayin], // غ -> 𐿯
			[Ar.Fa, El.Pe], // ف -> 𐿰
			[Ar.Qaf, El.Qoph], // ق -> 𐿲
			[Ar.Kaf, El.Kaph], // ك -> 𐿪
			[Ar.Lam, El.Lamedh], // ل -> 𐿫
			[Ar.Meem, El.Mem], // م -> 𐿬
			[Ar.Noon, El.Nun], // ن -> 𐿭
			[Ar.Ha, El.He], // ه -> 𐿤
			[Ar.Waw, El.Waw], // و -> 𐿥
			[Ar.AlefMaksura, El.Aleph], // ى -> 𐿠
			[Ar.Yaa, El.Yodh], // ي -> 𐿩
			[Ar.AlefWasla, El.Aleph], // ٱ -> 𐿠
			[Ar.Pe, El.Pe], // پ -> 𐿰
			[Ar.Che, El.Shin], // چ -> 𐿴
			[Ar.Že, El.Zayin], // ژ -> 𐿦
			[Ar.Nga, El.Gimel], // ڠ -> 𐿢
			[Ar.Ve, El.Waw], // ڤ -> 𐿥
			[Ar.Gaf, El.Gimel], // گ -> 𐿢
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
