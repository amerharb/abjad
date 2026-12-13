import { Ar } from './letters'
import { Nr } from '../oldNorthArabian/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class ArabicToOldNorthArabianConverter extends DirectConverter {
	public readonly from = Abjad.Arabic
	public readonly to = Abjad.OldNorthArabian

	private readonly map = new Map<string, string>(
		[
			[' ', ' '],
			[Ar.Hamza, Nr.Alef], // ء -> 𐪑
			[Ar.AlefMadda, Nr.Alef], // آ -> 𐪑
			[Ar.AlefHamza, Nr.Alef], // أ -> 𐪑
			[Ar.WawHamza, Nr.Waw], // ؤ -> 𐪅
			[Ar.AlefHamzaMaksura, Nr.Alef], // إ -> 𐪑
			[Ar.AlefMaksuraHamza, Nr.Yeh], // ئ -> 𐪚
			[Ar.Alef, Nr.Alef], // ا -> 𐪑
			[Ar.Ba, Nr.Beh], // ب -> 𐪈
			[Ar.TaMarbuta, Nr.Heh], // ة -> 𐪀
			[Ar.Ta, Nr.Teh], // ت -> 𐪉
			[Ar.Tha, Nr.Theh], // ث -> 𐪛
			[Ar.Jeem, Nr.Geem], // ج -> 𐪔
			[Ar.H7aa, Nr.Hah], // ح -> 𐪂
			[Ar.Khaa, Nr.Khah], // خ -> 𐪍
			[Ar.Dal, Nr.Dal], // د -> 𐪕
			[Ar.Thal, Nr.Thal], // ذ -> 𐪙
			[Ar.Ra, Nr.Reh], // ر -> 𐪇
			[Ar.Zay, Nr.Zain], // ز -> 𐪘
			[Ar.Seen, Nr.Es1], // س -> 𐪊
			[Ar.Sheen, Nr.Es2], // ش -> 𐪆
			[Ar.Sad, Nr.Sad], // ص -> 𐪎
			[Ar.Dad, Nr.Dad], // ض -> 𐪓
			[Ar.TTa, Nr.Tah], // ط -> 𐪗
			[Ar.THa, Nr.Zah], // ظ -> 𐪜
			[Ar.Ayn, Nr.Ain], // ع -> 𐪒
			[Ar.Ghayn, Nr.Ghain], // غ -> 𐪖
			[Ar.Fa, Nr.Feh], // ف -> 𐪐
			[Ar.Qaf, Nr.Qaf], // ق -> 𐪄
			[Ar.Kaf, Nr.Kaf], // ك -> 𐪋
			[Ar.Lam, Nr.Lam], // ل -> 𐪁
			[Ar.Meem, Nr.Meem], // م -> 𐪃
			[Ar.Noon, Nr.Noon], // ن -> 𐪌
			[Ar.Ha, Nr.Heh], // ه -> 𐪀
			[Ar.Waw, Nr.Waw], // و -> 𐪅
			[Ar.AlefMaksura, Nr.Alef], // ى -> 𐪑
			[Ar.Yaa, Nr.Yeh], // ي -> 𐪚
			[Ar.AlefWasla, Nr.Alef], // ٱ -> 𐪑
			[Ar.Pe, Nr.Feh], // پ -> 𐪐
			[Ar.Che, Nr.Es2], // چ -> 𐪆
			[Ar.Že, Nr.Zain], // ژ -> 𐪘
			[Ar.Nga, Nr.Geem], // ڠ -> 𐪔
			[Ar.Ve, Nr.Feh], // ڤ -> 𐪐
			[Ar.Gaf, Nr.Geem], // گ -> 𐪔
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
