import { Order, ethiopic } from './letters'

/*
 * Ethiopic syllable composition.
 *
 * Every consonant has a run of eight code points, starting on a multiple of eight from
 * U+1200: its seven vowel orders, then its ʷa form. So a syllable is its consonant's first
 * form plus its order, and the first form is the syllable minus the code point's place in
 * its run:
 *
 *   syllable = first form + order          ሰ U+1230 + Order.Aa (3) -> ሳ U+1233
 *   order    = (syllable - 0x1200) % 8     ሳ U+1233 -> 3
 *
 * The labialized consonants (ቈ ቘ ኈ ኰ ዀ ጐ) have a run of their own on the same grid,
 * with the u, o and ʷa places left empty.
 */
const BLOCK_START = 0x1200
const RUN_LENGTH = 8
const syllables = new Set<string>(ethiopic.letters)

/** The syllable of a consonant, given by its first form, in an order */
export function compose(consonant: string, order: number): string {
	return String.fromCodePoint((consonant.codePointAt(0) ?? 0) + order)
}

/**
 * A syllable's consonant, by its first form, and its order; undefined for anything that is
 * not an Ethiopic syllable. RYA MYA FYA (U+1358–U+135A) are three syllables with no run of
 * their own, so each is its own first form, in the first order
 */
export function decompose(syllable: string): { consonant: string, order: number } | undefined {
	if (!syllables.has(syllable)) {
		return undefined
	}
	const codePoint = syllable.codePointAt(0) ?? 0
	if (codePoint >= 0x1358) {
		return { consonant: syllable, order: Order.Ae }
	}
	const order = (codePoint - BLOCK_START) % RUN_LENGTH
	return { consonant: String.fromCodePoint(codePoint - order), order }
}
