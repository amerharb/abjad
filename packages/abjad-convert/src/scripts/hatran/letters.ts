import { Script } from '../Script'
import { Abjad } from '../../types'

/**
 * Hatran letters: 21, since daleth and resh are one letter, 𐣣 (U+108F3 is left empty)
 */
const letters = [
	String.fromCodePoint(0x108E0), /** #0  𐣠 U+108E0 HATRAN LETTER ALEPH */
	String.fromCodePoint(0x108E1), /** #1  𐣡 U+108E1 HATRAN LETTER BETH */
	String.fromCodePoint(0x108E2), /** #2  𐣢 U+108E2 HATRAN LETTER GIMEL */
	String.fromCodePoint(0x108E3), /** #3  𐣣 U+108E3 HATRAN LETTER DALETH-RESH */
	String.fromCodePoint(0x108E4), /** #4  𐣤 U+108E4 HATRAN LETTER HE */
	String.fromCodePoint(0x108E5), /** #5  𐣥 U+108E5 HATRAN LETTER WAW */
	String.fromCodePoint(0x108E6), /** #6  𐣦 U+108E6 HATRAN LETTER ZAYN */
	String.fromCodePoint(0x108E7), /** #7  𐣧 U+108E7 HATRAN LETTER HETH */

	String.fromCodePoint(0x108E8), /** #8  𐣨 U+108E8 HATRAN LETTER TETH */
	String.fromCodePoint(0x108E9), /** #9  𐣩 U+108E9 HATRAN LETTER YODH */
	String.fromCodePoint(0x108EA), /** #10 𐣪 U+108EA HATRAN LETTER KAPH */
	String.fromCodePoint(0x108EB), /** #11 𐣫 U+108EB HATRAN LETTER LAMEDH */
	String.fromCodePoint(0x108EC), /** #12 𐣬 U+108EC HATRAN LETTER MEM */
	String.fromCodePoint(0x108ED), /** #13 𐣭 U+108ED HATRAN LETTER NUN */
	String.fromCodePoint(0x108EE), /** #14 𐣮 U+108EE HATRAN LETTER SAMEKH */
	String.fromCodePoint(0x108EF), /** #15 𐣯 U+108EF HATRAN LETTER AYN */

	String.fromCodePoint(0x108F0), /** #16 𐣰 U+108F0 HATRAN LETTER PE */
	String.fromCodePoint(0x108F1), /** #17 𐣱 U+108F1 HATRAN LETTER SADHE */
	String.fromCodePoint(0x108F2), /** #18 𐣲 U+108F2 HATRAN LETTER QOPH */
	String.fromCodePoint(0x108F4), /** #19 𐣴 U+108F4 HATRAN LETTER SHIN */
	String.fromCodePoint(0x108F5), /** #20 𐣵 U+108F5 HATRAN LETTER TAW */
] as const

export const Ht = {
	Aleph: letters[0], // 𐣠
	Beth: letters[1], // 𐣡
	Gimel: letters[2], // 𐣢
	DalethResh: letters[3], // 𐣣
	He: letters[4], // 𐣤
	Waw: letters[5], // 𐣥
	Zayn: letters[6], // 𐣦
	Heth: letters[7], // 𐣧

	Teth: letters[8], // 𐣨
	Yodh: letters[9], // 𐣩
	Kaph: letters[10], // 𐣪
	Lamedh: letters[11], // 𐣫
	Mem: letters[12], // 𐣬
	Nun: letters[13], // 𐣭
	Samekh: letters[14], // 𐣮
	Ayn: letters[15], // 𐣯

	Pe: letters[16], // 𐣰
	Sadhe: letters[17], // 𐣱
	Qoph: letters[18], // 𐣲
	Shin: letters[19], // 𐣴
	Taw: letters[20], // 𐣵
} as const

export const hatran = new Script(
	Abjad.Hatran,
	true,
	letters,
)
