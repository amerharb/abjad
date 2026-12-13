import { Script } from '../Script'
import { Abjad } from '../../types'

const letters = [
	String.fromCodePoint(0x0800), /** #0  ࠀ U+0800 SAMARITAN LETTER ALAF */
	String.fromCodePoint(0x0801), /** #1  ࠁ U+0801 SAMARITAN LETTER BIT */
	String.fromCodePoint(0x0802), /** #2  ࠂ U+0802 SAMARITAN LETTER GAMAN */
	String.fromCodePoint(0x0803), /** #3  ࠃ U+0803 SAMARITAN LETTER DALAT */
	String.fromCodePoint(0x0804), /** #4  ࠄ U+0804 SAMARITAN LETTER IY */
	String.fromCodePoint(0x0805), /** #5  ࠅ U+0805 SAMARITAN LETTER BAA */
	String.fromCodePoint(0x0806), /** #6  ࠆ U+0806 SAMARITAN LETTER ZEN */
	String.fromCodePoint(0x0807), /** #7  ࠇ U+0807 SAMARITAN LETTER IT */
	String.fromCodePoint(0x0808), /** #8  ࠈ U+0808 SAMARITAN LETTER TIT */
	String.fromCodePoint(0x0809), /** #9  ࠉ U+0809 SAMARITAN LETTER YUT */
	String.fromCodePoint(0x080A), /** #10 ࠊ U+080A SAMARITAN LETTER KAAF */
	String.fromCodePoint(0x080B), /** #11 ࠋ U+080B SAMARITAN LETTER LABAT */
	String.fromCodePoint(0x080C), /** #12 ࠌ U+080C SAMARITAN LETTER MIM */
	String.fromCodePoint(0x080D), /** #13 ࠍ U+080D SAMARITAN LETTER NUN */
	String.fromCodePoint(0x080E), /** #14 ࠎ U+080E SAMARITAN LETTER SINGAAT */
	String.fromCodePoint(0x080F), /** #15 ࠏ U+080F SAMARITAN LETTER IN */
	String.fromCodePoint(0x0810), /** #16 ࠐ U+0810 SAMARITAN LETTER FI */
	String.fromCodePoint(0x0811), /** #17 ࠑ U+0811 SAMARITAN LETTER TSAADIY */
	String.fromCodePoint(0x0812), /** #18 ࠒ U+0812 SAMARITAN LETTER QUF */
	String.fromCodePoint(0x0813), /** #19 ࠓ U+0813 SAMARITAN LETTER RISH */
	String.fromCodePoint(0x0814), /** #20 ࠔ U+0814 SAMARITAN LETTER SHAN */
	String.fromCodePoint(0x0815), /** #21 ࠕ U+0815 SAMARITAN LETTER TAAF */

	String.fromCodePoint(0x0830), /** #22 ࠰ U+0830 SAMARITAN PUNCTUATION NEQUDAA (word separator) */
] as const

export const Sm = {
	Alaf: letters[0], // ࠀ
	Bit: letters[1], // ࠁ
	Gaman: letters[2], // ࠂ
	Dalat: letters[3], // ࠃ
	Iy: letters[4], // ࠄ
	Baa: letters[5], // ࠅ
	Zen: letters[6], // ࠆ
	It: letters[7], // ࠇ
	Tit: letters[8], // ࠈ
	Yut: letters[9], // ࠉ
	Kaaf: letters[10], // ࠊ
	Labat: letters[11], // ࠋ
	Mim: letters[12], // ࠌ
	Nun: letters[13], // ࠍ
	Singaat: letters[14], // ࠎ
	In: letters[15], // ࠏ
	Fi: letters[16], // ࠐ
	Tsaadiy: letters[17], // ࠑ
	Quf: letters[18], // ࠒ
	Rish: letters[19], // ࠓ
	Shan: letters[20], // ࠔ
	Taaf: letters[21], // ࠕ
	WordSeparator: letters[22], // ࠰
} as const

export const samaritan = new Script(
	Abjad.Samaritan,
	true,
	letters,
)
