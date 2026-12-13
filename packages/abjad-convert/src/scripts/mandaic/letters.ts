import { Script } from '../Script'
import { Abjad } from '../../types'

const letters = [
	String.fromCodePoint(0x0840), /** #0  ࡀ U+0840 MANDAIC LETTER HALQA */
	String.fromCodePoint(0x0841), /** #1  ࡁ U+0841 MANDAIC LETTER AB */
	String.fromCodePoint(0x0842), /** #2  ࡂ U+0842 MANDAIC LETTER AG */
	String.fromCodePoint(0x0843), /** #3  ࡃ U+0843 MANDAIC LETTER AD */
	String.fromCodePoint(0x0844), /** #4  ࡄ U+0844 MANDAIC LETTER AH */
	String.fromCodePoint(0x0845), /** #5  ࡅ U+0845 MANDAIC LETTER USHENNA */
	String.fromCodePoint(0x0846), /** #6  ࡆ U+0846 MANDAIC LETTER AZ */
	String.fromCodePoint(0x0847), /** #7  ࡇ U+0847 MANDAIC LETTER IT */
	String.fromCodePoint(0x0848), /** #8  ࡈ U+0848 MANDAIC LETTER ATT */
	String.fromCodePoint(0x0849), /** #9  ࡉ U+0849 MANDAIC LETTER AKSA */
	String.fromCodePoint(0x084A), /** #10 ࡊ U+084A MANDAIC LETTER AK */
	String.fromCodePoint(0x084B), /** #11 ࡋ U+084B MANDAIC LETTER AL */
	String.fromCodePoint(0x084C), /** #12 ࡌ U+084C MANDAIC LETTER AM */
	String.fromCodePoint(0x084D), /** #13 ࡍ U+084D MANDAIC LETTER AN */
	String.fromCodePoint(0x084E), /** #14 ࡎ U+084E MANDAIC LETTER AS */
	String.fromCodePoint(0x084F), /** #15 ࡏ U+084F MANDAIC LETTER IN */
	String.fromCodePoint(0x0850), /** #16 ࡐ U+0850 MANDAIC LETTER AP */
	String.fromCodePoint(0x0851), /** #17 ࡑ U+0851 MANDAIC LETTER ASZ */
	String.fromCodePoint(0x0852), /** #18 ࡒ U+0852 MANDAIC LETTER AQ */
	String.fromCodePoint(0x0853), /** #19 ࡓ U+0853 MANDAIC LETTER AR */
	String.fromCodePoint(0x0854), /** #20 ࡔ U+0854 MANDAIC LETTER ASH */
	String.fromCodePoint(0x0855), /** #21 ࡕ U+0855 MANDAIC LETTER AT */

	String.fromCodePoint(0x0856), /** #22 ࡖ U+0856 MANDAIC LETTER DUSHENNA */
	String.fromCodePoint(0x0857), /** #23 ࡗ U+0857 MANDAIC LETTER KAD */
	String.fromCodePoint(0x0858), /** #24 ࡘ U+0858 MANDAIC LETTER AIN */
] as const

export const Md = {
	Halqa: letters[0], // ࡀ
	Ab: letters[1], // ࡁ
	Ag: letters[2], // ࡂ
	Ad: letters[3], // ࡃ
	Ah: letters[4], // ࡄ
	Ushenna: letters[5], // ࡅ
	Az: letters[6], // ࡆ
	It: letters[7], // ࡇ
	Att: letters[8], // ࡈ
	Aksa: letters[9], // ࡉ
	Ak: letters[10], // ࡊ
	Al: letters[11], // ࡋ
	Am: letters[12], // ࡌ
	An: letters[13], // ࡍ
	As: letters[14], // ࡎ
	In: letters[15], // ࡏ
	Ap: letters[16], // ࡐ
	Asz: letters[17], // ࡑ
	Aq: letters[18], // ࡒ
	Ar: letters[19], // ࡓ
	Ash: letters[20], // ࡔ
	At: letters[21], // ࡕ
	Dushenna: letters[22], // ࡖ
	Kad: letters[23], // ࡗ
	Ain: letters[24], // ࡘ
} as const

export const mandaic = new Script(
	Abjad.Mandaic,
	true,
	letters,
)
