import { Abjad } from './types'
import { IConverter } from './IConverter'
import { ArabicToElymaicConverter } from './scripts/arabic/toElymaic'
import { ArabicToEthiopicConverter } from './scripts/arabic/toEthiopic'
import { ArabicToHanifiRohingyaConverter } from './scripts/arabic/toHanifiRohingys'
import { ArabicToHatranConverter } from './scripts/arabic/toHatran'
import { ArabicToHebrewConverter } from './scripts/arabic/toHebrew'
import { ArabicToImperialAramaicConverter } from './scripts/arabic/toImperialAramaic'
import { ArabicToIpaConverter } from './scripts/arabic/toIpa'
import { ArabicToMandaicConverter } from './scripts/arabic/toMandaic'
import { ArabicToNabataeanConverter } from './scripts/arabic/toNabataean'
import { ArabicToOldNorthArabianConverter } from './scripts/arabic/toOldNorthArabian'
import { ArabicToOldSouthArabianConverter } from './scripts/arabic/toOldSouthArabian'
import { ArabicToPalmyreneConverter } from './scripts/arabic/toPalmyrene'
import { ArabicToPhoenicianConverter } from './scripts/arabic/toPhoenician'
import { ArabicToSamaritanConverter } from './scripts/arabic/toSamaritan'
import { ArabicToSyriacConverter } from './scripts/arabic/toSyriac'
import { ArabicToTifinaghConverter } from './scripts/arabic/toTifinagh'
import { ArabicToUgariticConverter } from './scripts/arabic/toUgaritic'
import { ElymaicToArabicConverter } from './scripts/elymaic/toArabic'
import { EthiopicToArabicConverter } from './scripts/ethiopic/toArabic'
import { HangulToIpaConverter } from './scripts/hangul/toIpa'
import { HanifiRohingyaToArabicConverter } from './scripts/hanifiRohingya/toArabic'
import { HanifiRohingyaToIpaConverter } from './scripts/hanifiRohingya/toIpa'
import { HatranToArabicConverter } from './scripts/hatran/toArabic'
import { HebrewToArabicConverter } from './scripts/hebrew/toArabic'
import { HebrewToSamaritanConverter } from './scripts/hebrew/toSamaritan'
import { ImperialAramaicToArabicConverter } from './scripts/imperialAramaic/toArabic'
import { IpaToArabicConverter } from './scripts/ipa/toArabic'
import { IpaToHangulConverter } from './scripts/ipa/toHangul'
import { IpaToRunicConverter } from './scripts/ipa/toRunic'
import { MandaicToArabicConverter } from './scripts/mandaic/toArabic'
import { OldNorthArabianToArabicConverter } from './scripts/oldNorthArabian/toArabic'
import { OldSouthArabicToArabicConverter } from './scripts/oldSouthArabian/toArabic'
import { PalmyreneToArabicConverter } from './scripts/palmyrene/toArabic'
import { PhoenicianToArabicConverter } from './scripts/phoenician/toArabic'
import { RunicToIpaConverter } from './scripts/runic/toIpa'
import { SamaritanToArabicConverter } from './scripts/samaritan/toArabic'
import { SamaritanToHebrewConverter } from './scripts/samaritan/toHebrew'
import { SyriacToArabicConverter } from './scripts/syriac/toArabic'
import { TifinaghToArabicConverter } from './scripts/tifinagh/toArabic'
import { UgariticToArabicConverter } from './scripts/ugaritic/toArabic'
import { NabataeanToArabicConverter } from './scripts/nabataean/toArabic'

const converters: IConverter[] = [
	new ArabicToElymaicConverter(),
	new ArabicToEthiopicConverter(),
	new ArabicToHanifiRohingyaConverter(),
	new ArabicToHatranConverter(),
	new ArabicToHebrewConverter(),
	new ArabicToImperialAramaicConverter(),
	new ArabicToIpaConverter(),
	new ArabicToMandaicConverter(),
	new ArabicToNabataeanConverter(),
	new ArabicToOldNorthArabianConverter(),
	new ArabicToOldSouthArabianConverter(),
	new ArabicToPalmyreneConverter(),
	new ArabicToPhoenicianConverter(),
	new ArabicToSamaritanConverter(),
	new ArabicToSyriacConverter(),
	new ArabicToTifinaghConverter(),
	new ArabicToUgariticConverter(),
	new ElymaicToArabicConverter(),
	new EthiopicToArabicConverter(),
	new HangulToIpaConverter(),
	new HanifiRohingyaToArabicConverter(),
	new HanifiRohingyaToIpaConverter(),
	new HatranToArabicConverter(),
	new HebrewToArabicConverter(),
	new HebrewToSamaritanConverter(),
	new ImperialAramaicToArabicConverter(),
	new IpaToArabicConverter(),
	new IpaToHangulConverter(),
	new IpaToRunicConverter(),
	new MandaicToArabicConverter(),
	new NabataeanToArabicConverter(),
	new OldNorthArabianToArabicConverter(),
	new OldSouthArabicToArabicConverter(),
	new PalmyreneToArabicConverter(),
	new PhoenicianToArabicConverter(),
	new RunicToIpaConverter(),
	new SamaritanToArabicConverter(),
	new SamaritanToHebrewConverter(),
	new SyriacToArabicConverter(),
	new TifinaghToArabicConverter(),
	new UgariticToArabicConverter(),
]

export function getConverter(from: Abjad, to: Abjad): IConverter {
	// try to find a direct converter
	const converter = converters.find(c => c.from === from && c.to === to)
	if (converter) {
		return converter
	}

	// try to find two converters and create a composite converter from them
	const fromConverters = converters.filter(c => c.from === from)
	const toConverters = converters.filter(c => c.to === to)
	for (const fromConverter of fromConverters) {
		for (const toConverter of toConverters) {
			if (fromConverter.to === toConverter.from) {
				return {
					from,
					to,
					numberOfConnection: fromConverter.numberOfConnection + toConverter.numberOfConnection,
					getConverterPath(): Abjad[] {
						return [from, fromConverter.to, to]
					},
					convert(text: string): string {
						return toConverter.convert(fromConverter.convert(text))
					},
				}
			}
		}
	}

	// try to find 3 converters and create a composite converter from them
	for (const fromConverter of fromConverters) {
		for (const toConverter of toConverters) {
			for (const middleConverter of converters) {
				if (fromConverter.to === middleConverter.from && middleConverter.to === toConverter.from) {
					return {
						from,
						to,
						numberOfConnection: fromConverter.numberOfConnection + middleConverter.numberOfConnection + toConverter.numberOfConnection,
						getConverterPath(): Abjad[] {
							return [from, fromConverter.to, middleConverter.to, to]
						},
						convert(text: string): string {
							return toConverter.convert(middleConverter.convert(fromConverter.convert(text)))
						},
					}
				}
			}
		}
	}

	throw new Error(`No converter exists from ${from} to ${to}`)
}
