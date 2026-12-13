import { Script } from '../Script'
import { Abjad } from '../../types'

/**
 * Old North Arabian letters, in their own order (as Old South Arabian's): all 28 Arabic
 * consonants, with three sibilants, ES-1, ES-2 and ES-3, in place of س and ش
 */
const letters = [
	String.fromCodePoint(0x10A80), /** #0  𐪀 U+10A80 OLD NORTH ARABIAN LETTER HEH */
	String.fromCodePoint(0x10A81), /** #1  𐪁 U+10A81 OLD NORTH ARABIAN LETTER LAM */
	String.fromCodePoint(0x10A82), /** #2  𐪂 U+10A82 OLD NORTH ARABIAN LETTER HAH */
	String.fromCodePoint(0x10A83), /** #3  𐪃 U+10A83 OLD NORTH ARABIAN LETTER MEEM */
	String.fromCodePoint(0x10A84), /** #4  𐪄 U+10A84 OLD NORTH ARABIAN LETTER QAF */
	String.fromCodePoint(0x10A85), /** #5  𐪅 U+10A85 OLD NORTH ARABIAN LETTER WAW */
	String.fromCodePoint(0x10A86), /** #6  𐪆 U+10A86 OLD NORTH ARABIAN LETTER ES-2 */
	String.fromCodePoint(0x10A87), /** #7  𐪇 U+10A87 OLD NORTH ARABIAN LETTER REH */

	String.fromCodePoint(0x10A88), /** #8  𐪈 U+10A88 OLD NORTH ARABIAN LETTER BEH */
	String.fromCodePoint(0x10A89), /** #9  𐪉 U+10A89 OLD NORTH ARABIAN LETTER TEH */
	String.fromCodePoint(0x10A8A), /** #10 𐪊 U+10A8A OLD NORTH ARABIAN LETTER ES-1 */
	String.fromCodePoint(0x10A8B), /** #11 𐪋 U+10A8B OLD NORTH ARABIAN LETTER KAF */
	String.fromCodePoint(0x10A8C), /** #12 𐪌 U+10A8C OLD NORTH ARABIAN LETTER NOON */
	String.fromCodePoint(0x10A8D), /** #13 𐪍 U+10A8D OLD NORTH ARABIAN LETTER KHAH */
	String.fromCodePoint(0x10A8E), /** #14 𐪎 U+10A8E OLD NORTH ARABIAN LETTER SAD */
	String.fromCodePoint(0x10A8F), /** #15 𐪏 U+10A8F OLD NORTH ARABIAN LETTER ES-3 */

	String.fromCodePoint(0x10A90), /** #16 𐪐 U+10A90 OLD NORTH ARABIAN LETTER FEH */
	String.fromCodePoint(0x10A91), /** #17 𐪑 U+10A91 OLD NORTH ARABIAN LETTER ALEF */
	String.fromCodePoint(0x10A92), /** #18 𐪒 U+10A92 OLD NORTH ARABIAN LETTER AIN */
	String.fromCodePoint(0x10A93), /** #19 𐪓 U+10A93 OLD NORTH ARABIAN LETTER DAD */
	String.fromCodePoint(0x10A94), /** #20 𐪔 U+10A94 OLD NORTH ARABIAN LETTER GEEM */
	String.fromCodePoint(0x10A95), /** #21 𐪕 U+10A95 OLD NORTH ARABIAN LETTER DAL */
	String.fromCodePoint(0x10A96), /** #22 𐪖 U+10A96 OLD NORTH ARABIAN LETTER GHAIN */
	String.fromCodePoint(0x10A97), /** #23 𐪗 U+10A97 OLD NORTH ARABIAN LETTER TAH */

	String.fromCodePoint(0x10A98), /** #24 𐪘 U+10A98 OLD NORTH ARABIAN LETTER ZAIN */
	String.fromCodePoint(0x10A99), /** #25 𐪙 U+10A99 OLD NORTH ARABIAN LETTER THAL */
	String.fromCodePoint(0x10A9A), /** #26 𐪚 U+10A9A OLD NORTH ARABIAN LETTER YEH */
	String.fromCodePoint(0x10A9B), /** #27 𐪛 U+10A9B OLD NORTH ARABIAN LETTER THEH */
	String.fromCodePoint(0x10A9C), /** #28 𐪜 U+10A9C OLD NORTH ARABIAN LETTER ZAH */
] as const

export const Nr = {
	Heh: letters[0], // 𐪀
	Lam: letters[1], // 𐪁
	Hah: letters[2], // 𐪂
	Meem: letters[3], // 𐪃
	Qaf: letters[4], // 𐪄
	Waw: letters[5], // 𐪅
	Es2: letters[6], // 𐪆
	Reh: letters[7], // 𐪇

	Beh: letters[8], // 𐪈
	Teh: letters[9], // 𐪉
	Es1: letters[10], // 𐪊
	Kaf: letters[11], // 𐪋
	Noon: letters[12], // 𐪌
	Khah: letters[13], // 𐪍
	Sad: letters[14], // 𐪎
	Es3: letters[15], // 𐪏

	Feh: letters[16], // 𐪐
	Alef: letters[17], // 𐪑
	Ain: letters[18], // 𐪒
	Dad: letters[19], // 𐪓
	Geem: letters[20], // 𐪔
	Dal: letters[21], // 𐪕
	Ghain: letters[22], // 𐪖
	Tah: letters[23], // 𐪗

	Zain: letters[24], // 𐪘
	Thal: letters[25], // 𐪙
	Yeh: letters[26], // 𐪚
	Theh: letters[27], // 𐪛
	Zah: letters[28], // 𐪜
} as const

export const oldNorthArabian = new Script(
	Abjad.OldNorthArabian,
	true,
	letters,
)
