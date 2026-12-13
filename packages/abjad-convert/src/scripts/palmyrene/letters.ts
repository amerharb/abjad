import { Script } from '../Script'
import { Abjad } from '../../types'

const letters = [
	String.fromCodePoint(0x10860), /** #0  𐡠 U+10860 PALMYRENE LETTER ALEPH */
	String.fromCodePoint(0x10861), /** #1  𐡡 U+10861 PALMYRENE LETTER BETH */
	String.fromCodePoint(0x10862), /** #2  𐡢 U+10862 PALMYRENE LETTER GIMEL */
	String.fromCodePoint(0x10863), /** #3  𐡣 U+10863 PALMYRENE LETTER DALETH */
	String.fromCodePoint(0x10864), /** #4  𐡤 U+10864 PALMYRENE LETTER HE */
	String.fromCodePoint(0x10865), /** #5  𐡥 U+10865 PALMYRENE LETTER WAW */
	String.fromCodePoint(0x10866), /** #6  𐡦 U+10866 PALMYRENE LETTER ZAYIN */
	String.fromCodePoint(0x10867), /** #7  𐡧 U+10867 PALMYRENE LETTER HETH */

	String.fromCodePoint(0x10868), /** #8  𐡨 U+10868 PALMYRENE LETTER TETH */
	String.fromCodePoint(0x10869), /** #9  𐡩 U+10869 PALMYRENE LETTER YODH */
	String.fromCodePoint(0x1086A), /** #10 𐡪 U+1086A PALMYRENE LETTER KAPH */
	String.fromCodePoint(0x1086B), /** #11 𐡫 U+1086B PALMYRENE LETTER LAMEDH */
	String.fromCodePoint(0x1086C), /** #12 𐡬 U+1086C PALMYRENE LETTER MEM */
	String.fromCodePoint(0x1086D), /** #13 𐡭 U+1086D PALMYRENE LETTER FINAL NUN */
	String.fromCodePoint(0x1086E), /** #14 𐡮 U+1086E PALMYRENE LETTER NUN */
	String.fromCodePoint(0x1086F), /** #15 𐡯 U+1086F PALMYRENE LETTER SAMEKH */

	String.fromCodePoint(0x10870), /** #16 𐡰 U+10870 PALMYRENE LETTER AYIN */
	String.fromCodePoint(0x10871), /** #17 𐡱 U+10871 PALMYRENE LETTER PE */
	String.fromCodePoint(0x10872), /** #18 𐡲 U+10872 PALMYRENE LETTER SADHE */
	String.fromCodePoint(0x10873), /** #19 𐡳 U+10873 PALMYRENE LETTER QOPH */
	String.fromCodePoint(0x10874), /** #20 𐡴 U+10874 PALMYRENE LETTER RESH */
	String.fromCodePoint(0x10875), /** #21 𐡵 U+10875 PALMYRENE LETTER SHIN */
	String.fromCodePoint(0x10876), /** #22 𐡶 U+10876 PALMYRENE LETTER TAW */
] as const

export const Pm = {
	Aleph: letters[0], // 𐡠
	Beth: letters[1], // 𐡡
	Gimel: letters[2], // 𐡢
	Daleth: letters[3], // 𐡣
	He: letters[4], // 𐡤
	Waw: letters[5], // 𐡥
	Zayin: letters[6], // 𐡦
	Heth: letters[7], // 𐡧

	Teth: letters[8], // 𐡨
	Yodh: letters[9], // 𐡩
	Kaph: letters[10], // 𐡪
	Lamedh: letters[11], // 𐡫
	Mem: letters[12], // 𐡬
	FinalNun: letters[13], // 𐡭
	Nun: letters[14], // 𐡮
	Samekh: letters[15], // 𐡯

	Ayin: letters[16], // 𐡰
	Pe: letters[17], // 𐡱
	Sadhe: letters[18], // 𐡲
	Qoph: letters[19], // 𐡳
	Resh: letters[20], // 𐡴
	Shin: letters[21], // 𐡵
	Taw: letters[22], // 𐡶
} as const

export const palmyrene = new Script(
	Abjad.Palmyrene,
	true,
	letters,
)
