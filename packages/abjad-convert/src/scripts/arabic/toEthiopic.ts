import { Ar } from './letters'
import { Et, Order } from '../ethiopic/letters'
import { compose } from '../ethiopic/syllable'
import { DirectConverter } from '../../DirectConverter'
import { Abjad } from '../../types'

type Vowel = 'a' | 'u' | 'i' | 'none'

/** One Ethiopic syllable in the making: a consonant, waiting for its vowel */
interface Syllable {
	consonant: string
	/** a short vowel from a haraka or a hamza's seat, 'none' from a sukun */
	vowel?: Vowel
	/** a vowel letter (ا و ي ى ة) has given it its vowel, so it takes no other */
	long: boolean
	/** a hamza's seat, whose vowel a following ا still lengthens (سؤال) */
	seat: boolean
	/** the ن of a tanween, after which an ا is silent (كتابًا) */
	tanween: boolean
}

export class ArabicToEthiopicConverter extends DirectConverter {
	public readonly from = Abjad.Arabic
	public readonly to = Abjad.Ethiopic

	/**
	 * Each consonant takes the Ethiopic letter a reader of Amharic or Tigrinya says closest
	 * to it: ش ج خ become ሸ ጀ ኸ (Ge'ez's ሠ ገ ኀ are said s, g and h today). Ge'ez kept
	 * Arabic's gutturals and emphatics, so ح ع ق ص ض ط have letters of their own
	 */
	private readonly consonants = new Map<string, string>(
		[
			[Ar.Ba, Et.Ba], // ب -> በ
			[Ar.Ta, Et.Ta], // ت -> ተ
			[Ar.Tha, Et.Sa], // ث -> ሰ
			[Ar.Jeem, Et.Ja], // ج -> ጀ
			[Ar.H7aa, Et.Hha], // ح -> ሐ
			[Ar.Khaa, Et.Kxa], // خ -> ኸ
			[Ar.Dal, Et.Da], // د -> ደ
			[Ar.Thal, Et.Za], // ذ -> ዘ
			[Ar.Ra, Et.Ra], // ر -> ረ
			[Ar.Zay, Et.Za], // ز -> ዘ
			[Ar.Seen, Et.Sa], // س -> ሰ
			[Ar.Sheen, Et.Sha], // ش -> ሸ
			[Ar.Sad, Et.Tsa], // ص -> ጸ
			[Ar.Dad, Et.Tza], // ض -> ፀ
			[Ar.TTa, Et.Tha], // ط -> ጠ
			[Ar.THa, Et.Tsa], // ظ -> ጸ
			[Ar.Ayn, Et.PharyngealA], // ع -> ዐ
			[Ar.Ghayn, Et.Ga], // غ -> ገ
			[Ar.Fa, Et.Fa], // ف -> ፈ
			[Ar.Qaf, Et.Qa], // ق -> ቀ
			[Ar.Kaf, Et.Ka], // ك -> ከ
			[Ar.Lam, Et.La], // ل -> ለ
			[Ar.Meem, Et.Ma], // م -> መ
			[Ar.Noon, Et.Na], // ن -> ነ
			[Ar.Ha, Et.Ha], // ه -> ሀ
			[Ar.Pe, Et.Pa], // پ -> ፐ
			[Ar.Che, Et.Ca], // چ -> ቸ
			[Ar.Že, Et.Zha], // ژ -> ዠ
			[Ar.Nga, Et.Gga], // ڠ -> ጘ
			[Ar.Ve, Et.Va], // ڤ -> ቨ
			[Ar.Gaf, Et.Ga], // گ -> ገ
		]
	)

	/** The hamza's seats, each with the vowel it most often carries; all become አ */
	private readonly hamzas = new Map<string, Vowel | undefined>(
		[
			[Ar.Hamza, undefined], // ء -> እ
			[Ar.AlefHamza, 'a'], // أ -> አ
			[Ar.AlefHamzaMaksura, 'i'], // إ -> ኢ
			[Ar.WawHamza, 'u'], // ؤ -> ኡ
			[Ar.AlefMaksuraHamza, 'i'], // ئ -> ኢ
			[Ar.AlefMadda, 'a'], // آ -> ኣ
		]
	)

	private readonly harakat = new Map<string, Vowel>(
		[
			[Ar.Fatha, 'a'],
			[Ar.Damma, 'u'],
			[Ar.Kasra, 'i'],
			[Ar.Sukun, 'none'],
		]
	)

	private readonly tanween = new Map<string, Vowel>(
		[
			[Ar.Fathatan, 'a'],
			[Ar.Dammatan, 'u'],
			[Ar.Kasratan, 'i'],
		]
	)

	/**
	 * Arabic writes long vowels as letters and short ones, if at all, as harakat, so each
	 * consonant waits for what follows it: ا و ي after it give it the orders a u i, a haraka
	 * gives it its short vowel, and with neither it takes the sixth order, the bare
	 * consonant: مرحبا -> ምርሕባ. و and ي are consonants at the start of a word, after a
	 * vowel, or before ا (حياة -> ሕያት). An ا that starts a word is አ, as in ال -> አል, and
	 * ة is the a of the word's end, or ት after a long vowel. Shadda is dropped, as Ethiopic
	 * writes no gemination
	 */
	public convert(text: string): string {
		const letters = [...text]
		const output: (string | Syllable)[] = []
		let last: Syllable | undefined
		const add = (syllable: Omit<Syllable, 'long' | 'seat' | 'tanween'> & Partial<Syllable>) => {
			last = { long: false, seat: false, tanween: false, ...syllable }
			output.push(last)
		}
		const lengthen = (vowel: Vowel, also: (s: Syllable) => boolean = () => false): boolean => {
			if (last && !last.long && !last.tanween && (last.vowel === undefined || last.vowel === vowel || also(last))) {
				last.vowel = vowel
				last.long = true
				return true
			}
			return false
		}

		letters.forEach((letter, i) => {
			const next = letters[i + 1]
			const beforeAlef = next === Ar.Alef || next === Ar.AlefMaksura
			const consonant = this.consonants.get(letter)
			const haraka = this.harakat.get(letter)
			const tanween = this.tanween.get(letter)
			if (consonant) {
				add({ consonant })
			} else if (this.hamzas.has(letter)) {
				add({ consonant: Et.GlottalA, vowel: this.hamzas.get(letter), long: letter === Ar.AlefMadda, seat: true })
			} else if (letter === Ar.Alef || letter === Ar.AlefWasla || letter === Ar.AlefMaksura) {
				if (last?.tanween) {
					return
				}
				if (!lengthen('a', (s) => s.seat) && letter !== Ar.AlefMaksura) {
					add({ consonant: Et.GlottalA, vowel: 'a', long: last !== undefined, seat: true })
				}
			} else if (letter === Ar.Waw) {
				if (beforeAlef || !lengthen('u')) {
					add({ consonant: Et.Wa })
				}
			} else if (letter === Ar.Yaa) {
				if (beforeAlef || !lengthen('i')) {
					add({ consonant: Et.Ya })
				}
			} else if (letter === Ar.TaMarbuta) {
				if (!lengthen('a')) {
					add({ consonant: Et.Ta })
				}
			} else if (letter === Ar.AlefKhanjariya) {
				lengthen('a', () => true)
			} else if (haraka) {
				if (last && !last.long) {
					last.vowel = haraka
				}
			} else if (tanween) {
				if (last && !last.long) {
					last.vowel = tanween
				}
				add({ consonant: Et.Na, vowel: 'none', long: true, tanween: true })
			} else if (letter !== Ar.Shadda) {
				output.push(letter === ' ' ? ' ' : '')
				last = undefined
			}
		})

		return output.map((syllable) => typeof syllable === 'string'
			? syllable
			: compose(syllable.consonant, this.order(syllable))
		).join('')
	}

	private order({ vowel, long }: Syllable): number {
		switch (vowel) {
		case 'a': return long ? Order.Aa : Order.Ae
		case 'u': return Order.U
		case 'i': return Order.I
		default: return Order.E
		}
	}
}
