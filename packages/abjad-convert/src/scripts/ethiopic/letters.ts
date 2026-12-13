import { Script } from '../Script'
import { Abjad } from '../../types'

/**
 * Ethiopic syllables (U+1200–U+135A), the script of Ge'ez, Amharic and Tigrinya.
 * Each consonant has a run of eight code points: its seven vowel orders and a
 * labialized ʷa form, so a syllable is its consonant's first form plus the order
 * (see syllable.ts). Reserved code points are skipped.
 */
const letters = [
	String.fromCodePoint(0x1200), /** #0   ሀ U+1200 ETHIOPIC SYLLABLE HA */
	String.fromCodePoint(0x1201), /** #1   ሁ U+1201 ETHIOPIC SYLLABLE HU */
	String.fromCodePoint(0x1202), /** #2   ሂ U+1202 ETHIOPIC SYLLABLE HI */
	String.fromCodePoint(0x1203), /** #3   ሃ U+1203 ETHIOPIC SYLLABLE HAA */
	String.fromCodePoint(0x1204), /** #4   ሄ U+1204 ETHIOPIC SYLLABLE HEE */
	String.fromCodePoint(0x1205), /** #5   ህ U+1205 ETHIOPIC SYLLABLE HE */
	String.fromCodePoint(0x1206), /** #6   ሆ U+1206 ETHIOPIC SYLLABLE HO */
	String.fromCodePoint(0x1207), /** #7   ሇ U+1207 ETHIOPIC SYLLABLE HOA */

	String.fromCodePoint(0x1208), /** #8   ለ U+1208 ETHIOPIC SYLLABLE LA */
	String.fromCodePoint(0x1209), /** #9   ሉ U+1209 ETHIOPIC SYLLABLE LU */
	String.fromCodePoint(0x120A), /** #10  ሊ U+120A ETHIOPIC SYLLABLE LI */
	String.fromCodePoint(0x120B), /** #11  ላ U+120B ETHIOPIC SYLLABLE LAA */
	String.fromCodePoint(0x120C), /** #12  ሌ U+120C ETHIOPIC SYLLABLE LEE */
	String.fromCodePoint(0x120D), /** #13  ል U+120D ETHIOPIC SYLLABLE LE */
	String.fromCodePoint(0x120E), /** #14  ሎ U+120E ETHIOPIC SYLLABLE LO */
	String.fromCodePoint(0x120F), /** #15  ሏ U+120F ETHIOPIC SYLLABLE LWA */

	String.fromCodePoint(0x1210), /** #16  ሐ U+1210 ETHIOPIC SYLLABLE HHA */
	String.fromCodePoint(0x1211), /** #17  ሑ U+1211 ETHIOPIC SYLLABLE HHU */
	String.fromCodePoint(0x1212), /** #18  ሒ U+1212 ETHIOPIC SYLLABLE HHI */
	String.fromCodePoint(0x1213), /** #19  ሓ U+1213 ETHIOPIC SYLLABLE HHAA */
	String.fromCodePoint(0x1214), /** #20  ሔ U+1214 ETHIOPIC SYLLABLE HHEE */
	String.fromCodePoint(0x1215), /** #21  ሕ U+1215 ETHIOPIC SYLLABLE HHE */
	String.fromCodePoint(0x1216), /** #22  ሖ U+1216 ETHIOPIC SYLLABLE HHO */
	String.fromCodePoint(0x1217), /** #23  ሗ U+1217 ETHIOPIC SYLLABLE HHWA */

	String.fromCodePoint(0x1218), /** #24  መ U+1218 ETHIOPIC SYLLABLE MA */
	String.fromCodePoint(0x1219), /** #25  ሙ U+1219 ETHIOPIC SYLLABLE MU */
	String.fromCodePoint(0x121A), /** #26  ሚ U+121A ETHIOPIC SYLLABLE MI */
	String.fromCodePoint(0x121B), /** #27  ማ U+121B ETHIOPIC SYLLABLE MAA */
	String.fromCodePoint(0x121C), /** #28  ሜ U+121C ETHIOPIC SYLLABLE MEE */
	String.fromCodePoint(0x121D), /** #29  ም U+121D ETHIOPIC SYLLABLE ME */
	String.fromCodePoint(0x121E), /** #30  ሞ U+121E ETHIOPIC SYLLABLE MO */
	String.fromCodePoint(0x121F), /** #31  ሟ U+121F ETHIOPIC SYLLABLE MWA */

	String.fromCodePoint(0x1220), /** #32  ሠ U+1220 ETHIOPIC SYLLABLE SZA */
	String.fromCodePoint(0x1221), /** #33  ሡ U+1221 ETHIOPIC SYLLABLE SZU */
	String.fromCodePoint(0x1222), /** #34  ሢ U+1222 ETHIOPIC SYLLABLE SZI */
	String.fromCodePoint(0x1223), /** #35  ሣ U+1223 ETHIOPIC SYLLABLE SZAA */
	String.fromCodePoint(0x1224), /** #36  ሤ U+1224 ETHIOPIC SYLLABLE SZEE */
	String.fromCodePoint(0x1225), /** #37  ሥ U+1225 ETHIOPIC SYLLABLE SZE */
	String.fromCodePoint(0x1226), /** #38  ሦ U+1226 ETHIOPIC SYLLABLE SZO */
	String.fromCodePoint(0x1227), /** #39  ሧ U+1227 ETHIOPIC SYLLABLE SZWA */

	String.fromCodePoint(0x1228), /** #40  ረ U+1228 ETHIOPIC SYLLABLE RA */
	String.fromCodePoint(0x1229), /** #41  ሩ U+1229 ETHIOPIC SYLLABLE RU */
	String.fromCodePoint(0x122A), /** #42  ሪ U+122A ETHIOPIC SYLLABLE RI */
	String.fromCodePoint(0x122B), /** #43  ራ U+122B ETHIOPIC SYLLABLE RAA */
	String.fromCodePoint(0x122C), /** #44  ሬ U+122C ETHIOPIC SYLLABLE REE */
	String.fromCodePoint(0x122D), /** #45  ር U+122D ETHIOPIC SYLLABLE RE */
	String.fromCodePoint(0x122E), /** #46  ሮ U+122E ETHIOPIC SYLLABLE RO */
	String.fromCodePoint(0x122F), /** #47  ሯ U+122F ETHIOPIC SYLLABLE RWA */

	String.fromCodePoint(0x1230), /** #48  ሰ U+1230 ETHIOPIC SYLLABLE SA */
	String.fromCodePoint(0x1231), /** #49  ሱ U+1231 ETHIOPIC SYLLABLE SU */
	String.fromCodePoint(0x1232), /** #50  ሲ U+1232 ETHIOPIC SYLLABLE SI */
	String.fromCodePoint(0x1233), /** #51  ሳ U+1233 ETHIOPIC SYLLABLE SAA */
	String.fromCodePoint(0x1234), /** #52  ሴ U+1234 ETHIOPIC SYLLABLE SEE */
	String.fromCodePoint(0x1235), /** #53  ስ U+1235 ETHIOPIC SYLLABLE SE */
	String.fromCodePoint(0x1236), /** #54  ሶ U+1236 ETHIOPIC SYLLABLE SO */
	String.fromCodePoint(0x1237), /** #55  ሷ U+1237 ETHIOPIC SYLLABLE SWA */

	String.fromCodePoint(0x1238), /** #56  ሸ U+1238 ETHIOPIC SYLLABLE SHA */
	String.fromCodePoint(0x1239), /** #57  ሹ U+1239 ETHIOPIC SYLLABLE SHU */
	String.fromCodePoint(0x123A), /** #58  ሺ U+123A ETHIOPIC SYLLABLE SHI */
	String.fromCodePoint(0x123B), /** #59  ሻ U+123B ETHIOPIC SYLLABLE SHAA */
	String.fromCodePoint(0x123C), /** #60  ሼ U+123C ETHIOPIC SYLLABLE SHEE */
	String.fromCodePoint(0x123D), /** #61  ሽ U+123D ETHIOPIC SYLLABLE SHE */
	String.fromCodePoint(0x123E), /** #62  ሾ U+123E ETHIOPIC SYLLABLE SHO */
	String.fromCodePoint(0x123F), /** #63  ሿ U+123F ETHIOPIC SYLLABLE SHWA */

	String.fromCodePoint(0x1240), /** #64  ቀ U+1240 ETHIOPIC SYLLABLE QA */
	String.fromCodePoint(0x1241), /** #65  ቁ U+1241 ETHIOPIC SYLLABLE QU */
	String.fromCodePoint(0x1242), /** #66  ቂ U+1242 ETHIOPIC SYLLABLE QI */
	String.fromCodePoint(0x1243), /** #67  ቃ U+1243 ETHIOPIC SYLLABLE QAA */
	String.fromCodePoint(0x1244), /** #68  ቄ U+1244 ETHIOPIC SYLLABLE QEE */
	String.fromCodePoint(0x1245), /** #69  ቅ U+1245 ETHIOPIC SYLLABLE QE */
	String.fromCodePoint(0x1246), /** #70  ቆ U+1246 ETHIOPIC SYLLABLE QO */
	String.fromCodePoint(0x1247), /** #71  ቇ U+1247 ETHIOPIC SYLLABLE QOA */

	String.fromCodePoint(0x1248), /** #72  ቈ U+1248 ETHIOPIC SYLLABLE QWA */
	String.fromCodePoint(0x124A), /** #73  ቊ U+124A ETHIOPIC SYLLABLE QWI */
	String.fromCodePoint(0x124B), /** #74  ቋ U+124B ETHIOPIC SYLLABLE QWAA */
	String.fromCodePoint(0x124C), /** #75  ቌ U+124C ETHIOPIC SYLLABLE QWEE */
	String.fromCodePoint(0x124D), /** #76  ቍ U+124D ETHIOPIC SYLLABLE QWE */

	String.fromCodePoint(0x1250), /** #77  ቐ U+1250 ETHIOPIC SYLLABLE QHA */
	String.fromCodePoint(0x1251), /** #78  ቑ U+1251 ETHIOPIC SYLLABLE QHU */
	String.fromCodePoint(0x1252), /** #79  ቒ U+1252 ETHIOPIC SYLLABLE QHI */
	String.fromCodePoint(0x1253), /** #80  ቓ U+1253 ETHIOPIC SYLLABLE QHAA */
	String.fromCodePoint(0x1254), /** #81  ቔ U+1254 ETHIOPIC SYLLABLE QHEE */
	String.fromCodePoint(0x1255), /** #82  ቕ U+1255 ETHIOPIC SYLLABLE QHE */
	String.fromCodePoint(0x1256), /** #83  ቖ U+1256 ETHIOPIC SYLLABLE QHO */

	String.fromCodePoint(0x1258), /** #84  ቘ U+1258 ETHIOPIC SYLLABLE QHWA */
	String.fromCodePoint(0x125A), /** #85  ቚ U+125A ETHIOPIC SYLLABLE QHWI */
	String.fromCodePoint(0x125B), /** #86  ቛ U+125B ETHIOPIC SYLLABLE QHWAA */
	String.fromCodePoint(0x125C), /** #87  ቜ U+125C ETHIOPIC SYLLABLE QHWEE */
	String.fromCodePoint(0x125D), /** #88  ቝ U+125D ETHIOPIC SYLLABLE QHWE */

	String.fromCodePoint(0x1260), /** #89  በ U+1260 ETHIOPIC SYLLABLE BA */
	String.fromCodePoint(0x1261), /** #90  ቡ U+1261 ETHIOPIC SYLLABLE BU */
	String.fromCodePoint(0x1262), /** #91  ቢ U+1262 ETHIOPIC SYLLABLE BI */
	String.fromCodePoint(0x1263), /** #92  ባ U+1263 ETHIOPIC SYLLABLE BAA */
	String.fromCodePoint(0x1264), /** #93  ቤ U+1264 ETHIOPIC SYLLABLE BEE */
	String.fromCodePoint(0x1265), /** #94  ብ U+1265 ETHIOPIC SYLLABLE BE */
	String.fromCodePoint(0x1266), /** #95  ቦ U+1266 ETHIOPIC SYLLABLE BO */
	String.fromCodePoint(0x1267), /** #96  ቧ U+1267 ETHIOPIC SYLLABLE BWA */

	String.fromCodePoint(0x1268), /** #97  ቨ U+1268 ETHIOPIC SYLLABLE VA */
	String.fromCodePoint(0x1269), /** #98  ቩ U+1269 ETHIOPIC SYLLABLE VU */
	String.fromCodePoint(0x126A), /** #99  ቪ U+126A ETHIOPIC SYLLABLE VI */
	String.fromCodePoint(0x126B), /** #100 ቫ U+126B ETHIOPIC SYLLABLE VAA */
	String.fromCodePoint(0x126C), /** #101 ቬ U+126C ETHIOPIC SYLLABLE VEE */
	String.fromCodePoint(0x126D), /** #102 ቭ U+126D ETHIOPIC SYLLABLE VE */
	String.fromCodePoint(0x126E), /** #103 ቮ U+126E ETHIOPIC SYLLABLE VO */
	String.fromCodePoint(0x126F), /** #104 ቯ U+126F ETHIOPIC SYLLABLE VWA */

	String.fromCodePoint(0x1270), /** #105 ተ U+1270 ETHIOPIC SYLLABLE TA */
	String.fromCodePoint(0x1271), /** #106 ቱ U+1271 ETHIOPIC SYLLABLE TU */
	String.fromCodePoint(0x1272), /** #107 ቲ U+1272 ETHIOPIC SYLLABLE TI */
	String.fromCodePoint(0x1273), /** #108 ታ U+1273 ETHIOPIC SYLLABLE TAA */
	String.fromCodePoint(0x1274), /** #109 ቴ U+1274 ETHIOPIC SYLLABLE TEE */
	String.fromCodePoint(0x1275), /** #110 ት U+1275 ETHIOPIC SYLLABLE TE */
	String.fromCodePoint(0x1276), /** #111 ቶ U+1276 ETHIOPIC SYLLABLE TO */
	String.fromCodePoint(0x1277), /** #112 ቷ U+1277 ETHIOPIC SYLLABLE TWA */

	String.fromCodePoint(0x1278), /** #113 ቸ U+1278 ETHIOPIC SYLLABLE CA */
	String.fromCodePoint(0x1279), /** #114 ቹ U+1279 ETHIOPIC SYLLABLE CU */
	String.fromCodePoint(0x127A), /** #115 ቺ U+127A ETHIOPIC SYLLABLE CI */
	String.fromCodePoint(0x127B), /** #116 ቻ U+127B ETHIOPIC SYLLABLE CAA */
	String.fromCodePoint(0x127C), /** #117 ቼ U+127C ETHIOPIC SYLLABLE CEE */
	String.fromCodePoint(0x127D), /** #118 ች U+127D ETHIOPIC SYLLABLE CE */
	String.fromCodePoint(0x127E), /** #119 ቾ U+127E ETHIOPIC SYLLABLE CO */
	String.fromCodePoint(0x127F), /** #120 ቿ U+127F ETHIOPIC SYLLABLE CWA */

	String.fromCodePoint(0x1280), /** #121 ኀ U+1280 ETHIOPIC SYLLABLE XA */
	String.fromCodePoint(0x1281), /** #122 ኁ U+1281 ETHIOPIC SYLLABLE XU */
	String.fromCodePoint(0x1282), /** #123 ኂ U+1282 ETHIOPIC SYLLABLE XI */
	String.fromCodePoint(0x1283), /** #124 ኃ U+1283 ETHIOPIC SYLLABLE XAA */
	String.fromCodePoint(0x1284), /** #125 ኄ U+1284 ETHIOPIC SYLLABLE XEE */
	String.fromCodePoint(0x1285), /** #126 ኅ U+1285 ETHIOPIC SYLLABLE XE */
	String.fromCodePoint(0x1286), /** #127 ኆ U+1286 ETHIOPIC SYLLABLE XO */
	String.fromCodePoint(0x1287), /** #128 ኇ U+1287 ETHIOPIC SYLLABLE XOA */

	String.fromCodePoint(0x1288), /** #129 ኈ U+1288 ETHIOPIC SYLLABLE XWA */
	String.fromCodePoint(0x128A), /** #130 ኊ U+128A ETHIOPIC SYLLABLE XWI */
	String.fromCodePoint(0x128B), /** #131 ኋ U+128B ETHIOPIC SYLLABLE XWAA */
	String.fromCodePoint(0x128C), /** #132 ኌ U+128C ETHIOPIC SYLLABLE XWEE */
	String.fromCodePoint(0x128D), /** #133 ኍ U+128D ETHIOPIC SYLLABLE XWE */

	String.fromCodePoint(0x1290), /** #134 ነ U+1290 ETHIOPIC SYLLABLE NA */
	String.fromCodePoint(0x1291), /** #135 ኑ U+1291 ETHIOPIC SYLLABLE NU */
	String.fromCodePoint(0x1292), /** #136 ኒ U+1292 ETHIOPIC SYLLABLE NI */
	String.fromCodePoint(0x1293), /** #137 ና U+1293 ETHIOPIC SYLLABLE NAA */
	String.fromCodePoint(0x1294), /** #138 ኔ U+1294 ETHIOPIC SYLLABLE NEE */
	String.fromCodePoint(0x1295), /** #139 ን U+1295 ETHIOPIC SYLLABLE NE */
	String.fromCodePoint(0x1296), /** #140 ኖ U+1296 ETHIOPIC SYLLABLE NO */
	String.fromCodePoint(0x1297), /** #141 ኗ U+1297 ETHIOPIC SYLLABLE NWA */

	String.fromCodePoint(0x1298), /** #142 ኘ U+1298 ETHIOPIC SYLLABLE NYA */
	String.fromCodePoint(0x1299), /** #143 ኙ U+1299 ETHIOPIC SYLLABLE NYU */
	String.fromCodePoint(0x129A), /** #144 ኚ U+129A ETHIOPIC SYLLABLE NYI */
	String.fromCodePoint(0x129B), /** #145 ኛ U+129B ETHIOPIC SYLLABLE NYAA */
	String.fromCodePoint(0x129C), /** #146 ኜ U+129C ETHIOPIC SYLLABLE NYEE */
	String.fromCodePoint(0x129D), /** #147 ኝ U+129D ETHIOPIC SYLLABLE NYE */
	String.fromCodePoint(0x129E), /** #148 ኞ U+129E ETHIOPIC SYLLABLE NYO */
	String.fromCodePoint(0x129F), /** #149 ኟ U+129F ETHIOPIC SYLLABLE NYWA */

	String.fromCodePoint(0x12A0), /** #150 አ U+12A0 ETHIOPIC SYLLABLE GLOTTAL A */
	String.fromCodePoint(0x12A1), /** #151 ኡ U+12A1 ETHIOPIC SYLLABLE GLOTTAL U */
	String.fromCodePoint(0x12A2), /** #152 ኢ U+12A2 ETHIOPIC SYLLABLE GLOTTAL I */
	String.fromCodePoint(0x12A3), /** #153 ኣ U+12A3 ETHIOPIC SYLLABLE GLOTTAL AA */
	String.fromCodePoint(0x12A4), /** #154 ኤ U+12A4 ETHIOPIC SYLLABLE GLOTTAL EE */
	String.fromCodePoint(0x12A5), /** #155 እ U+12A5 ETHIOPIC SYLLABLE GLOTTAL E */
	String.fromCodePoint(0x12A6), /** #156 ኦ U+12A6 ETHIOPIC SYLLABLE GLOTTAL O */
	String.fromCodePoint(0x12A7), /** #157 ኧ U+12A7 ETHIOPIC SYLLABLE GLOTTAL WA */

	String.fromCodePoint(0x12A8), /** #158 ከ U+12A8 ETHIOPIC SYLLABLE KA */
	String.fromCodePoint(0x12A9), /** #159 ኩ U+12A9 ETHIOPIC SYLLABLE KU */
	String.fromCodePoint(0x12AA), /** #160 ኪ U+12AA ETHIOPIC SYLLABLE KI */
	String.fromCodePoint(0x12AB), /** #161 ካ U+12AB ETHIOPIC SYLLABLE KAA */
	String.fromCodePoint(0x12AC), /** #162 ኬ U+12AC ETHIOPIC SYLLABLE KEE */
	String.fromCodePoint(0x12AD), /** #163 ክ U+12AD ETHIOPIC SYLLABLE KE */
	String.fromCodePoint(0x12AE), /** #164 ኮ U+12AE ETHIOPIC SYLLABLE KO */
	String.fromCodePoint(0x12AF), /** #165 ኯ U+12AF ETHIOPIC SYLLABLE KOA */

	String.fromCodePoint(0x12B0), /** #166 ኰ U+12B0 ETHIOPIC SYLLABLE KWA */
	String.fromCodePoint(0x12B2), /** #167 ኲ U+12B2 ETHIOPIC SYLLABLE KWI */
	String.fromCodePoint(0x12B3), /** #168 ኳ U+12B3 ETHIOPIC SYLLABLE KWAA */
	String.fromCodePoint(0x12B4), /** #169 ኴ U+12B4 ETHIOPIC SYLLABLE KWEE */
	String.fromCodePoint(0x12B5), /** #170 ኵ U+12B5 ETHIOPIC SYLLABLE KWE */

	String.fromCodePoint(0x12B8), /** #171 ኸ U+12B8 ETHIOPIC SYLLABLE KXA */
	String.fromCodePoint(0x12B9), /** #172 ኹ U+12B9 ETHIOPIC SYLLABLE KXU */
	String.fromCodePoint(0x12BA), /** #173 ኺ U+12BA ETHIOPIC SYLLABLE KXI */
	String.fromCodePoint(0x12BB), /** #174 ኻ U+12BB ETHIOPIC SYLLABLE KXAA */
	String.fromCodePoint(0x12BC), /** #175 ኼ U+12BC ETHIOPIC SYLLABLE KXEE */
	String.fromCodePoint(0x12BD), /** #176 ኽ U+12BD ETHIOPIC SYLLABLE KXE */
	String.fromCodePoint(0x12BE), /** #177 ኾ U+12BE ETHIOPIC SYLLABLE KXO */

	String.fromCodePoint(0x12C0), /** #178 ዀ U+12C0 ETHIOPIC SYLLABLE KXWA */
	String.fromCodePoint(0x12C2), /** #179 ዂ U+12C2 ETHIOPIC SYLLABLE KXWI */
	String.fromCodePoint(0x12C3), /** #180 ዃ U+12C3 ETHIOPIC SYLLABLE KXWAA */
	String.fromCodePoint(0x12C4), /** #181 ዄ U+12C4 ETHIOPIC SYLLABLE KXWEE */
	String.fromCodePoint(0x12C5), /** #182 ዅ U+12C5 ETHIOPIC SYLLABLE KXWE */

	String.fromCodePoint(0x12C8), /** #183 ወ U+12C8 ETHIOPIC SYLLABLE WA */
	String.fromCodePoint(0x12C9), /** #184 ዉ U+12C9 ETHIOPIC SYLLABLE WU */
	String.fromCodePoint(0x12CA), /** #185 ዊ U+12CA ETHIOPIC SYLLABLE WI */
	String.fromCodePoint(0x12CB), /** #186 ዋ U+12CB ETHIOPIC SYLLABLE WAA */
	String.fromCodePoint(0x12CC), /** #187 ዌ U+12CC ETHIOPIC SYLLABLE WEE */
	String.fromCodePoint(0x12CD), /** #188 ው U+12CD ETHIOPIC SYLLABLE WE */
	String.fromCodePoint(0x12CE), /** #189 ዎ U+12CE ETHIOPIC SYLLABLE WO */
	String.fromCodePoint(0x12CF), /** #190 ዏ U+12CF ETHIOPIC SYLLABLE WOA */

	String.fromCodePoint(0x12D0), /** #191 ዐ U+12D0 ETHIOPIC SYLLABLE PHARYNGEAL A */
	String.fromCodePoint(0x12D1), /** #192 ዑ U+12D1 ETHIOPIC SYLLABLE PHARYNGEAL U */
	String.fromCodePoint(0x12D2), /** #193 ዒ U+12D2 ETHIOPIC SYLLABLE PHARYNGEAL I */
	String.fromCodePoint(0x12D3), /** #194 ዓ U+12D3 ETHIOPIC SYLLABLE PHARYNGEAL AA */
	String.fromCodePoint(0x12D4), /** #195 ዔ U+12D4 ETHIOPIC SYLLABLE PHARYNGEAL EE */
	String.fromCodePoint(0x12D5), /** #196 ዕ U+12D5 ETHIOPIC SYLLABLE PHARYNGEAL E */
	String.fromCodePoint(0x12D6), /** #197 ዖ U+12D6 ETHIOPIC SYLLABLE PHARYNGEAL O */

	String.fromCodePoint(0x12D8), /** #198 ዘ U+12D8 ETHIOPIC SYLLABLE ZA */
	String.fromCodePoint(0x12D9), /** #199 ዙ U+12D9 ETHIOPIC SYLLABLE ZU */
	String.fromCodePoint(0x12DA), /** #200 ዚ U+12DA ETHIOPIC SYLLABLE ZI */
	String.fromCodePoint(0x12DB), /** #201 ዛ U+12DB ETHIOPIC SYLLABLE ZAA */
	String.fromCodePoint(0x12DC), /** #202 ዜ U+12DC ETHIOPIC SYLLABLE ZEE */
	String.fromCodePoint(0x12DD), /** #203 ዝ U+12DD ETHIOPIC SYLLABLE ZE */
	String.fromCodePoint(0x12DE), /** #204 ዞ U+12DE ETHIOPIC SYLLABLE ZO */
	String.fromCodePoint(0x12DF), /** #205 ዟ U+12DF ETHIOPIC SYLLABLE ZWA */

	String.fromCodePoint(0x12E0), /** #206 ዠ U+12E0 ETHIOPIC SYLLABLE ZHA */
	String.fromCodePoint(0x12E1), /** #207 ዡ U+12E1 ETHIOPIC SYLLABLE ZHU */
	String.fromCodePoint(0x12E2), /** #208 ዢ U+12E2 ETHIOPIC SYLLABLE ZHI */
	String.fromCodePoint(0x12E3), /** #209 ዣ U+12E3 ETHIOPIC SYLLABLE ZHAA */
	String.fromCodePoint(0x12E4), /** #210 ዤ U+12E4 ETHIOPIC SYLLABLE ZHEE */
	String.fromCodePoint(0x12E5), /** #211 ዥ U+12E5 ETHIOPIC SYLLABLE ZHE */
	String.fromCodePoint(0x12E6), /** #212 ዦ U+12E6 ETHIOPIC SYLLABLE ZHO */
	String.fromCodePoint(0x12E7), /** #213 ዧ U+12E7 ETHIOPIC SYLLABLE ZHWA */

	String.fromCodePoint(0x12E8), /** #214 የ U+12E8 ETHIOPIC SYLLABLE YA */
	String.fromCodePoint(0x12E9), /** #215 ዩ U+12E9 ETHIOPIC SYLLABLE YU */
	String.fromCodePoint(0x12EA), /** #216 ዪ U+12EA ETHIOPIC SYLLABLE YI */
	String.fromCodePoint(0x12EB), /** #217 ያ U+12EB ETHIOPIC SYLLABLE YAA */
	String.fromCodePoint(0x12EC), /** #218 ዬ U+12EC ETHIOPIC SYLLABLE YEE */
	String.fromCodePoint(0x12ED), /** #219 ይ U+12ED ETHIOPIC SYLLABLE YE */
	String.fromCodePoint(0x12EE), /** #220 ዮ U+12EE ETHIOPIC SYLLABLE YO */
	String.fromCodePoint(0x12EF), /** #221 ዯ U+12EF ETHIOPIC SYLLABLE YOA */

	String.fromCodePoint(0x12F0), /** #222 ደ U+12F0 ETHIOPIC SYLLABLE DA */
	String.fromCodePoint(0x12F1), /** #223 ዱ U+12F1 ETHIOPIC SYLLABLE DU */
	String.fromCodePoint(0x12F2), /** #224 ዲ U+12F2 ETHIOPIC SYLLABLE DI */
	String.fromCodePoint(0x12F3), /** #225 ዳ U+12F3 ETHIOPIC SYLLABLE DAA */
	String.fromCodePoint(0x12F4), /** #226 ዴ U+12F4 ETHIOPIC SYLLABLE DEE */
	String.fromCodePoint(0x12F5), /** #227 ድ U+12F5 ETHIOPIC SYLLABLE DE */
	String.fromCodePoint(0x12F6), /** #228 ዶ U+12F6 ETHIOPIC SYLLABLE DO */
	String.fromCodePoint(0x12F7), /** #229 ዷ U+12F7 ETHIOPIC SYLLABLE DWA */

	String.fromCodePoint(0x12F8), /** #230 ዸ U+12F8 ETHIOPIC SYLLABLE DDA */
	String.fromCodePoint(0x12F9), /** #231 ዹ U+12F9 ETHIOPIC SYLLABLE DDU */
	String.fromCodePoint(0x12FA), /** #232 ዺ U+12FA ETHIOPIC SYLLABLE DDI */
	String.fromCodePoint(0x12FB), /** #233 ዻ U+12FB ETHIOPIC SYLLABLE DDAA */
	String.fromCodePoint(0x12FC), /** #234 ዼ U+12FC ETHIOPIC SYLLABLE DDEE */
	String.fromCodePoint(0x12FD), /** #235 ዽ U+12FD ETHIOPIC SYLLABLE DDE */
	String.fromCodePoint(0x12FE), /** #236 ዾ U+12FE ETHIOPIC SYLLABLE DDO */
	String.fromCodePoint(0x12FF), /** #237 ዿ U+12FF ETHIOPIC SYLLABLE DDWA */

	String.fromCodePoint(0x1300), /** #238 ጀ U+1300 ETHIOPIC SYLLABLE JA */
	String.fromCodePoint(0x1301), /** #239 ጁ U+1301 ETHIOPIC SYLLABLE JU */
	String.fromCodePoint(0x1302), /** #240 ጂ U+1302 ETHIOPIC SYLLABLE JI */
	String.fromCodePoint(0x1303), /** #241 ጃ U+1303 ETHIOPIC SYLLABLE JAA */
	String.fromCodePoint(0x1304), /** #242 ጄ U+1304 ETHIOPIC SYLLABLE JEE */
	String.fromCodePoint(0x1305), /** #243 ጅ U+1305 ETHIOPIC SYLLABLE JE */
	String.fromCodePoint(0x1306), /** #244 ጆ U+1306 ETHIOPIC SYLLABLE JO */
	String.fromCodePoint(0x1307), /** #245 ጇ U+1307 ETHIOPIC SYLLABLE JWA */

	String.fromCodePoint(0x1308), /** #246 ገ U+1308 ETHIOPIC SYLLABLE GA */
	String.fromCodePoint(0x1309), /** #247 ጉ U+1309 ETHIOPIC SYLLABLE GU */
	String.fromCodePoint(0x130A), /** #248 ጊ U+130A ETHIOPIC SYLLABLE GI */
	String.fromCodePoint(0x130B), /** #249 ጋ U+130B ETHIOPIC SYLLABLE GAA */
	String.fromCodePoint(0x130C), /** #250 ጌ U+130C ETHIOPIC SYLLABLE GEE */
	String.fromCodePoint(0x130D), /** #251 ግ U+130D ETHIOPIC SYLLABLE GE */
	String.fromCodePoint(0x130E), /** #252 ጎ U+130E ETHIOPIC SYLLABLE GO */
	String.fromCodePoint(0x130F), /** #253 ጏ U+130F ETHIOPIC SYLLABLE GOA */

	String.fromCodePoint(0x1310), /** #254 ጐ U+1310 ETHIOPIC SYLLABLE GWA */
	String.fromCodePoint(0x1312), /** #255 ጒ U+1312 ETHIOPIC SYLLABLE GWI */
	String.fromCodePoint(0x1313), /** #256 ጓ U+1313 ETHIOPIC SYLLABLE GWAA */
	String.fromCodePoint(0x1314), /** #257 ጔ U+1314 ETHIOPIC SYLLABLE GWEE */
	String.fromCodePoint(0x1315), /** #258 ጕ U+1315 ETHIOPIC SYLLABLE GWE */

	String.fromCodePoint(0x1318), /** #259 ጘ U+1318 ETHIOPIC SYLLABLE GGA */
	String.fromCodePoint(0x1319), /** #260 ጙ U+1319 ETHIOPIC SYLLABLE GGU */
	String.fromCodePoint(0x131A), /** #261 ጚ U+131A ETHIOPIC SYLLABLE GGI */
	String.fromCodePoint(0x131B), /** #262 ጛ U+131B ETHIOPIC SYLLABLE GGAA */
	String.fromCodePoint(0x131C), /** #263 ጜ U+131C ETHIOPIC SYLLABLE GGEE */
	String.fromCodePoint(0x131D), /** #264 ጝ U+131D ETHIOPIC SYLLABLE GGE */
	String.fromCodePoint(0x131E), /** #265 ጞ U+131E ETHIOPIC SYLLABLE GGO */
	String.fromCodePoint(0x131F), /** #266 ጟ U+131F ETHIOPIC SYLLABLE GGWAA */

	String.fromCodePoint(0x1320), /** #267 ጠ U+1320 ETHIOPIC SYLLABLE THA */
	String.fromCodePoint(0x1321), /** #268 ጡ U+1321 ETHIOPIC SYLLABLE THU */
	String.fromCodePoint(0x1322), /** #269 ጢ U+1322 ETHIOPIC SYLLABLE THI */
	String.fromCodePoint(0x1323), /** #270 ጣ U+1323 ETHIOPIC SYLLABLE THAA */
	String.fromCodePoint(0x1324), /** #271 ጤ U+1324 ETHIOPIC SYLLABLE THEE */
	String.fromCodePoint(0x1325), /** #272 ጥ U+1325 ETHIOPIC SYLLABLE THE */
	String.fromCodePoint(0x1326), /** #273 ጦ U+1326 ETHIOPIC SYLLABLE THO */
	String.fromCodePoint(0x1327), /** #274 ጧ U+1327 ETHIOPIC SYLLABLE THWA */

	String.fromCodePoint(0x1328), /** #275 ጨ U+1328 ETHIOPIC SYLLABLE CHA */
	String.fromCodePoint(0x1329), /** #276 ጩ U+1329 ETHIOPIC SYLLABLE CHU */
	String.fromCodePoint(0x132A), /** #277 ጪ U+132A ETHIOPIC SYLLABLE CHI */
	String.fromCodePoint(0x132B), /** #278 ጫ U+132B ETHIOPIC SYLLABLE CHAA */
	String.fromCodePoint(0x132C), /** #279 ጬ U+132C ETHIOPIC SYLLABLE CHEE */
	String.fromCodePoint(0x132D), /** #280 ጭ U+132D ETHIOPIC SYLLABLE CHE */
	String.fromCodePoint(0x132E), /** #281 ጮ U+132E ETHIOPIC SYLLABLE CHO */
	String.fromCodePoint(0x132F), /** #282 ጯ U+132F ETHIOPIC SYLLABLE CHWA */

	String.fromCodePoint(0x1330), /** #283 ጰ U+1330 ETHIOPIC SYLLABLE PHA */
	String.fromCodePoint(0x1331), /** #284 ጱ U+1331 ETHIOPIC SYLLABLE PHU */
	String.fromCodePoint(0x1332), /** #285 ጲ U+1332 ETHIOPIC SYLLABLE PHI */
	String.fromCodePoint(0x1333), /** #286 ጳ U+1333 ETHIOPIC SYLLABLE PHAA */
	String.fromCodePoint(0x1334), /** #287 ጴ U+1334 ETHIOPIC SYLLABLE PHEE */
	String.fromCodePoint(0x1335), /** #288 ጵ U+1335 ETHIOPIC SYLLABLE PHE */
	String.fromCodePoint(0x1336), /** #289 ጶ U+1336 ETHIOPIC SYLLABLE PHO */
	String.fromCodePoint(0x1337), /** #290 ጷ U+1337 ETHIOPIC SYLLABLE PHWA */

	String.fromCodePoint(0x1338), /** #291 ጸ U+1338 ETHIOPIC SYLLABLE TSA */
	String.fromCodePoint(0x1339), /** #292 ጹ U+1339 ETHIOPIC SYLLABLE TSU */
	String.fromCodePoint(0x133A), /** #293 ጺ U+133A ETHIOPIC SYLLABLE TSI */
	String.fromCodePoint(0x133B), /** #294 ጻ U+133B ETHIOPIC SYLLABLE TSAA */
	String.fromCodePoint(0x133C), /** #295 ጼ U+133C ETHIOPIC SYLLABLE TSEE */
	String.fromCodePoint(0x133D), /** #296 ጽ U+133D ETHIOPIC SYLLABLE TSE */
	String.fromCodePoint(0x133E), /** #297 ጾ U+133E ETHIOPIC SYLLABLE TSO */
	String.fromCodePoint(0x133F), /** #298 ጿ U+133F ETHIOPIC SYLLABLE TSWA */

	String.fromCodePoint(0x1340), /** #299 ፀ U+1340 ETHIOPIC SYLLABLE TZA */
	String.fromCodePoint(0x1341), /** #300 ፁ U+1341 ETHIOPIC SYLLABLE TZU */
	String.fromCodePoint(0x1342), /** #301 ፂ U+1342 ETHIOPIC SYLLABLE TZI */
	String.fromCodePoint(0x1343), /** #302 ፃ U+1343 ETHIOPIC SYLLABLE TZAA */
	String.fromCodePoint(0x1344), /** #303 ፄ U+1344 ETHIOPIC SYLLABLE TZEE */
	String.fromCodePoint(0x1345), /** #304 ፅ U+1345 ETHIOPIC SYLLABLE TZE */
	String.fromCodePoint(0x1346), /** #305 ፆ U+1346 ETHIOPIC SYLLABLE TZO */
	String.fromCodePoint(0x1347), /** #306 ፇ U+1347 ETHIOPIC SYLLABLE TZOA */

	String.fromCodePoint(0x1348), /** #307 ፈ U+1348 ETHIOPIC SYLLABLE FA */
	String.fromCodePoint(0x1349), /** #308 ፉ U+1349 ETHIOPIC SYLLABLE FU */
	String.fromCodePoint(0x134A), /** #309 ፊ U+134A ETHIOPIC SYLLABLE FI */
	String.fromCodePoint(0x134B), /** #310 ፋ U+134B ETHIOPIC SYLLABLE FAA */
	String.fromCodePoint(0x134C), /** #311 ፌ U+134C ETHIOPIC SYLLABLE FEE */
	String.fromCodePoint(0x134D), /** #312 ፍ U+134D ETHIOPIC SYLLABLE FE */
	String.fromCodePoint(0x134E), /** #313 ፎ U+134E ETHIOPIC SYLLABLE FO */
	String.fromCodePoint(0x134F), /** #314 ፏ U+134F ETHIOPIC SYLLABLE FWA */

	String.fromCodePoint(0x1350), /** #315 ፐ U+1350 ETHIOPIC SYLLABLE PA */
	String.fromCodePoint(0x1351), /** #316 ፑ U+1351 ETHIOPIC SYLLABLE PU */
	String.fromCodePoint(0x1352), /** #317 ፒ U+1352 ETHIOPIC SYLLABLE PI */
	String.fromCodePoint(0x1353), /** #318 ፓ U+1353 ETHIOPIC SYLLABLE PAA */
	String.fromCodePoint(0x1354), /** #319 ፔ U+1354 ETHIOPIC SYLLABLE PEE */
	String.fromCodePoint(0x1355), /** #320 ፕ U+1355 ETHIOPIC SYLLABLE PE */
	String.fromCodePoint(0x1356), /** #321 ፖ U+1356 ETHIOPIC SYLLABLE PO */
	String.fromCodePoint(0x1357), /** #322 ፗ U+1357 ETHIOPIC SYLLABLE PWA */

	String.fromCodePoint(0x1358), /** #323 ፘ U+1358 ETHIOPIC SYLLABLE RYA */
	String.fromCodePoint(0x1359), /** #324 ፙ U+1359 ETHIOPIC SYLLABLE MYA */
	String.fromCodePoint(0x135A), /** #325 ፚ U+135A ETHIOPIC SYLLABLE FYA */
] as const

/**
 * Each consonant by its first form, the first order (ä), named as Unicode names it
 */
export const Et = {
	Ha: 'ሀ', // U+1200 h
	La: 'ለ', // U+1208 l
	Hha: 'ሐ', // U+1210 ḥ
	Ma: 'መ', // U+1218 m
	Sza: 'ሠ', // U+1220 ś
	Ra: 'ረ', // U+1228 r
	Sa: 'ሰ', // U+1230 s
	Sha: 'ሸ', // U+1238 š
	Qa: 'ቀ', // U+1240 q
	Qwa: 'ቈ', // U+1248 qʷ
	Qha: 'ቐ', // U+1250 q̱
	Qhwa: 'ቘ', // U+1258 q̱ʷ
	Ba: 'በ', // U+1260 b
	Va: 'ቨ', // U+1268 v
	Ta: 'ተ', // U+1270 t
	Ca: 'ቸ', // U+1278 č
	Xa: 'ኀ', // U+1280 ḫ
	Xwa: 'ኈ', // U+1288 ḫʷ
	Na: 'ነ', // U+1290 n
	Nya: 'ኘ', // U+1298 ñ
	GlottalA: 'አ', // U+12A0 ʾ
	Ka: 'ከ', // U+12A8 k
	Kwa: 'ኰ', // U+12B0 kʷ
	Kxa: 'ኸ', // U+12B8 x
	Kxwa: 'ዀ', // U+12C0 xʷ
	Wa: 'ወ', // U+12C8 w
	PharyngealA: 'ዐ', // U+12D0 ʿ
	Za: 'ዘ', // U+12D8 z
	Zha: 'ዠ', // U+12E0 ž
	Ya: 'የ', // U+12E8 y
	Da: 'ደ', // U+12F0 d
	Dda: 'ዸ', // U+12F8 ḍ
	Ja: 'ጀ', // U+1300 ǧ
	Ga: 'ገ', // U+1308 g
	Gwa: 'ጐ', // U+1310 gʷ
	Gga: 'ጘ', // U+1318 ŋ
	Tha: 'ጠ', // U+1320 ṭ
	Cha: 'ጨ', // U+1328 č̣
	Pha: 'ጰ', // U+1330 p̣
	Tsa: 'ጸ', // U+1338 ṣ
	Tza: 'ፀ', // U+1340 ḍ (ṣ́)
	Fa: 'ፈ', // U+1348 f
	Pa: 'ፐ', // U+1350 p
	Rya: 'ፘ', // U+1358 rʸa
	Mya: 'ፙ', // U+1359 mʸa
	Fya: 'ፚ', // U+135A fʸa
	Wordspace: '፡', // U+1361 ETHIOPIC WORDSPACE
} as const

/**
 * The orders, a syllable's place in its consonant's run of eight, named by the vowel
 * Unicode gives each: XA ä, XU u, XI i, XAA a, XEE e, XE ə (or no vowel), XO o, XWA ʷa
 */
export const Order = {
	Ae: 0, // ä, the first order
	U: 1,
	I: 2,
	Aa: 3, // a
	Ee: 4, // e
	E: 5, // ə, or no vowel at all: the sixth order writes a bare consonant
	O: 6,
	Wa: 7, // ʷa
} as const

export const ethiopic = new Script(
	Abjad.Ethiopic,
	false,
	letters,
)
