import { Ar } from './letters'
import { Ht } from '../hatran/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class ArabicToHatranConverter extends DirectConverter {
	public readonly from = Abjad.Arabic
	public readonly to = Abjad.Hatran

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Ar.Hamza, Ht.Aleph], // ء -> 𐣠
			[Ar.AlefMadda, Ht.Aleph], // آ -> 𐣠
			[Ar.AlefHamza, Ht.Aleph], // أ -> 𐣠
			[Ar.WawHamza, Ht.Waw], // ؤ -> 𐣥
			[Ar.AlefHamzaMaksura, Ht.Aleph], // إ -> 𐣠
			[Ar.AlefMaksuraHamza, Ht.Yodh], // ئ -> 𐣩
			[Ar.Alef, Ht.Aleph], // ا -> 𐣠
			[Ar.Ba, Ht.Beth], // ب -> 𐣡
			[Ar.TaMarbuta, Ht.He], // ة -> 𐣤
			[Ar.Ta, Ht.Taw], // ت -> 𐣵
			[Ar.Tha, Ht.Taw], // ث -> 𐣵
			[Ar.Jeem, Ht.Gimel], // ج -> 𐣢
			[Ar.H7aa, Ht.Heth], // ح -> 𐣧
			[Ar.Khaa, Ht.Heth], // خ -> 𐣧
			[Ar.Dal, Ht.DalethResh], // د -> 𐣣
			[Ar.Thal, Ht.DalethResh], // ذ -> 𐣣
			[Ar.Ra, Ht.DalethResh], // ر -> 𐣣, as Hatran writes daleth and resh alike
			[Ar.Zay, Ht.Zayn], // ز -> 𐣦
			[Ar.Seen, Ht.Samekh], // س -> 𐣮
			[Ar.Sheen, Ht.Shin], // ش -> 𐣴
			[Ar.Sad, Ht.Sadhe], // ص -> 𐣱
			[Ar.Dad, Ht.DalethResh], // ض -> 𐣣
			[Ar.TTa, Ht.Teth], // ط -> 𐣨
			[Ar.THa, Ht.Taw], // ظ -> 𐣵
			[Ar.Ayn, Ht.Ayn], // ع -> 𐣯
			[Ar.Ghayn, Ht.Ayn], // غ -> 𐣯
			[Ar.Fa, Ht.Pe], // ف -> 𐣰
			[Ar.Qaf, Ht.Qoph], // ق -> 𐣲
			[Ar.Kaf, Ht.Kaph], // ك -> 𐣪
			[Ar.Lam, Ht.Lamedh], // ل -> 𐣫
			[Ar.Meem, Ht.Mem], // م -> 𐣬
			[Ar.Noon, Ht.Nun], // ن -> 𐣭
			[Ar.Ha, Ht.He], // ه -> 𐣤
			[Ar.Waw, Ht.Waw], // و -> 𐣥
			[Ar.AlefMaksura, Ht.Aleph], // ى -> 𐣠
			[Ar.Yaa, Ht.Yodh], // ي -> 𐣩
			[Ar.AlefWasla, Ht.Aleph], // ٱ -> 𐣠
			[Ar.Pe, Ht.Pe], // پ -> 𐣰
			[Ar.Che, Ht.Shin], // چ -> 𐣴
			[Ar.Že, Ht.Zayn], // ژ -> 𐣦
			[Ar.Nga, Ht.Gimel], // ڠ -> 𐣢
			[Ar.Ve, Ht.Waw], // ڤ -> 𐣥
			[Ar.Gaf, Ht.Gimel], // گ -> 𐣢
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
