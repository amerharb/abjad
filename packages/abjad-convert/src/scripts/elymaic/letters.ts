import { Script } from '../Script'
import { Abjad } from '../../types'

const letters = [
	String.fromCodePoint(0x10FE0), /** #0  𐿠 U+10FE0 ELYMAIC LETTER ALEPH */
	String.fromCodePoint(0x10FE1), /** #1  𐿡 U+10FE1 ELYMAIC LETTER BETH */
	String.fromCodePoint(0x10FE2), /** #2  𐿢 U+10FE2 ELYMAIC LETTER GIMEL */
	String.fromCodePoint(0x10FE3), /** #3  𐿣 U+10FE3 ELYMAIC LETTER DALETH */
	String.fromCodePoint(0x10FE4), /** #4  𐿤 U+10FE4 ELYMAIC LETTER HE */
	String.fromCodePoint(0x10FE5), /** #5  𐿥 U+10FE5 ELYMAIC LETTER WAW */
	String.fromCodePoint(0x10FE6), /** #6  𐿦 U+10FE6 ELYMAIC LETTER ZAYIN */
	String.fromCodePoint(0x10FE7), /** #7  𐿧 U+10FE7 ELYMAIC LETTER HETH */

	String.fromCodePoint(0x10FE8), /** #8  𐿨 U+10FE8 ELYMAIC LETTER TETH */
	String.fromCodePoint(0x10FE9), /** #9  𐿩 U+10FE9 ELYMAIC LETTER YODH */
	String.fromCodePoint(0x10FEA), /** #10 𐿪 U+10FEA ELYMAIC LETTER KAPH */
	String.fromCodePoint(0x10FEB), /** #11 𐿫 U+10FEB ELYMAIC LETTER LAMEDH */
	String.fromCodePoint(0x10FEC), /** #12 𐿬 U+10FEC ELYMAIC LETTER MEM */
	String.fromCodePoint(0x10FED), /** #13 𐿭 U+10FED ELYMAIC LETTER NUN */
	String.fromCodePoint(0x10FEE), /** #14 𐿮 U+10FEE ELYMAIC LETTER SAMEKH */
	String.fromCodePoint(0x10FEF), /** #15 𐿯 U+10FEF ELYMAIC LETTER AYIN */

	String.fromCodePoint(0x10FF0), /** #16 𐿰 U+10FF0 ELYMAIC LETTER PE */
	String.fromCodePoint(0x10FF1), /** #17 𐿱 U+10FF1 ELYMAIC LETTER SADHE */
	String.fromCodePoint(0x10FF2), /** #18 𐿲 U+10FF2 ELYMAIC LETTER QOPH */
	String.fromCodePoint(0x10FF3), /** #19 𐿳 U+10FF3 ELYMAIC LETTER RESH */
	String.fromCodePoint(0x10FF4), /** #20 𐿴 U+10FF4 ELYMAIC LETTER SHIN */
	String.fromCodePoint(0x10FF5), /** #21 𐿵 U+10FF5 ELYMAIC LETTER TAW */
	String.fromCodePoint(0x10FF6), /** #22 𐿶 U+10FF6 ELYMAIC LIGATURE ZAYIN-YODH */
] as const

export const El = {
	Aleph: letters[0], // 𐿠
	Beth: letters[1], // 𐿡
	Gimel: letters[2], // 𐿢
	Daleth: letters[3], // 𐿣
	He: letters[4], // 𐿤
	Waw: letters[5], // 𐿥
	Zayin: letters[6], // 𐿦
	Heth: letters[7], // 𐿧

	Teth: letters[8], // 𐿨
	Yodh: letters[9], // 𐿩
	Kaph: letters[10], // 𐿪
	Lamedh: letters[11], // 𐿫
	Mem: letters[12], // 𐿬
	Nun: letters[13], // 𐿭
	Samekh: letters[14], // 𐿮
	Ayin: letters[15], // 𐿯

	Pe: letters[16], // 𐿰
	Sadhe: letters[17], // 𐿱
	Qoph: letters[18], // 𐿲
	Resh: letters[19], // 𐿳
	Shin: letters[20], // 𐿴
	Taw: letters[21], // 𐿵
	ZayinYodh: letters[22], // 𐿶
} as const

export const elymaic = new Script(
	Abjad.Elymaic,
	true,
	letters,
)
