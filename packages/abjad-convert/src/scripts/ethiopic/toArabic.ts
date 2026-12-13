import { Et, Order } from './letters'
import { decompose } from './syllable'
import { Ar } from '../arabic/letters'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

export class EthiopicToArabicConverter extends DirectConverter {
	public readonly from = Abjad.Ethiopic
	public readonly to = Abjad.Arabic

	/**
	 * Each consonant, by its first form. Where Ge'ez and Amharic have two letters for one
	 * Arabic sound, both come back as it: ሠ and ሸ as ش, ኀ and ኸ as خ, ገ and ጀ as ج
	 */
	private readonly consonants = new Map<string, string>(
		[
			[Et.Ha, Ar.Ha], // ሀ -> ه
			[Et.La, Ar.Lam], // ለ -> ل
			[Et.Hha, Ar.H7aa], // ሐ -> ح
			[Et.Ma, Ar.Meem], // መ -> م
			[Et.Sza, Ar.Sheen], // ሠ -> ش, Ge'ez ś
			[Et.Ra, Ar.Ra], // ረ -> ر
			[Et.Sa, Ar.Seen], // ሰ -> س
			[Et.Sha, Ar.Sheen], // ሸ -> ش
			[Et.Qa, Ar.Qaf], // ቀ -> ق
			[Et.Qwa, Ar.Qaf + Ar.Waw], // ቈ -> قو
			[Et.Qha, Ar.Qaf], // ቐ -> ق
			[Et.Qhwa, Ar.Qaf + Ar.Waw], // ቘ -> قو
			[Et.Ba, Ar.Ba], // በ -> ب
			[Et.Va, Ar.Ve], // ቨ -> ڤ
			[Et.Ta, Ar.Ta], // ተ -> ت
			[Et.Ca, Ar.Che], // ቸ -> چ
			[Et.Xa, Ar.Khaa], // ኀ -> خ, Ge'ez ḫ
			[Et.Xwa, Ar.Khaa + Ar.Waw], // ኈ -> خو
			[Et.Na, Ar.Noon], // ነ -> ن
			[Et.Nya, Ar.Noon], // ኘ -> ن
			[Et.GlottalA, Ar.Alef], // አ -> ا, the seat of a vowel; ء inside a word
			[Et.Ka, Ar.Kaf], // ከ -> ك
			[Et.Kwa, Ar.Kaf + Ar.Waw], // ኰ -> كو
			[Et.Kxa, Ar.Khaa], // ኸ -> خ
			[Et.Kxwa, Ar.Khaa + Ar.Waw], // ዀ -> خو
			[Et.Wa, Ar.Waw], // ወ -> و
			[Et.PharyngealA, Ar.Ayn], // ዐ -> ع
			[Et.Za, Ar.Zay], // ዘ -> ز
			[Et.Zha, Ar.Že], // ዠ -> ژ
			[Et.Ya, Ar.Yaa], // የ -> ي
			[Et.Da, Ar.Dal], // ደ -> د
			[Et.Dda, Ar.Dal], // ዸ -> د
			[Et.Ja, Ar.Jeem], // ጀ -> ج
			[Et.Ga, Ar.Jeem], // ገ -> ج, as every gimel in this package
			[Et.Gwa, Ar.Jeem + Ar.Waw], // ጐ -> جو
			[Et.Gga, Ar.Noon], // ጘ -> ن, ŋ
			[Et.Tha, Ar.TTa], // ጠ -> ط
			[Et.Cha, Ar.Che], // ጨ -> چ
			[Et.Pha, Ar.Pe], // ጰ -> پ
			[Et.Tsa, Ar.Sad], // ጸ -> ص
			[Et.Tza, Ar.Dad], // ፀ -> ض
			[Et.Fa, Ar.Fa], // ፈ -> ف
			[Et.Pa, Ar.Pe], // ፐ -> پ
			[Et.Rya, Ar.Ra + Ar.Yaa + Ar.Alef], // ፘ -> ريا
			[Et.Mya, Ar.Meem + Ar.Yaa + Ar.Alef], // ፙ -> ميا
			[Et.Fya, Ar.Fa + Ar.Yaa + Ar.Alef], // ፚ -> فيا
		]
	)

	/**
	 * The vowel each order adds, by its place: ä and ə are short, so they add no letter,
	 * as Arabic writes no letter for a short vowel
	 */
	private readonly vowels = [
		'', // ä
		Ar.Waw, // u
		Ar.Yaa, // i
		Ar.Alef, // a
		Ar.Yaa, // e
		'', // ə, or no vowel
		Ar.Waw, // o
		Ar.Waw + Ar.Alef, // ʷa
	]

	public convert(text: string): string {
		let result = ''
		for (const letter of text) {
			if (letter === ' ' || letter === Et.Wordspace) {
				result += ' '
				continue
			}
			const syllable = decompose(letter)
			let consonant = syllable && this.consonants.get(syllable.consonant)
			if (!syllable || consonant === undefined) {
				continue
			}
			// ኧ is Amharic's ä, not ʷa
			let vowel = syllable.consonant === Et.GlottalA && syllable.order === Order.Wa
				? ''
				: this.vowels[syllable.order]
			if (syllable.consonant === Et.GlottalA) {
				if (result === '' || result.endsWith(' ')) {
					// at the start of a word ا is the vowel's seat: ኣ is ا, not اا
					vowel = vowel === Ar.Alef ? '' : vowel
				} else {
					// inside a word አ is a glottal stop: ስማእ -> سماء, ቁርኣን -> قورءان
					consonant = Ar.Hamza
				}
			}
			result += consonant + vowel
		}
		return result
	}
}
