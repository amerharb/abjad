import { getConverter } from './converterFactory'
import { Abjad } from './types'
import { arabic } from './scripts/arabic/letters'
import { elymaic } from './scripts/elymaic/letters'
import { ethiopic } from './scripts/ethiopic/letters'
import { hangul } from './scripts/hangul/letters'
import { hanifiRohingya } from './scripts/hanifiRohingya/letters'
import { hatran } from './scripts/hatran/letters'
import { hebrew } from './scripts/hebrew/letters'
import { imperialAramaic } from './scripts/imperialAramaic/letters'
import { ipa } from './scripts/ipa/letters'
import { mandaic } from './scripts/mandaic/letters'
import { nabataean } from './scripts/nabataean/letters'
import { oldNorthArabian } from './scripts/oldNorthArabian/letters'
import { oldSouthArabian } from './scripts/oldSouthArabian/letters'
import { palmyrene } from './scripts/palmyrene/letters'
import { phoenician } from './scripts/phoenician/letters'
import { runic } from './scripts/runic/letters'
import { samaritan } from './scripts/samaritan/letters'
import { syriac } from './scripts/syriac/letters'
import { tifinagh } from './scripts/tifinagh/letters'
import { ugaritic } from './scripts/ugaritic/letters'

export { Abjad } from './types'

export function convert(source: string, from: Abjad, to: Abjad): string {
	if (from === to) {
		return source
	}
	const converter = getConverter(from, to)
	return converter.convert(source)
}

export function getLetters(script: Abjad): readonly string[] {
	switch (script) {
	case Abjad.Arabic:
		return arabic.letters
	case Abjad.Elymaic:
		return elymaic.letters
	case Abjad.Ethiopic:
		return ethiopic.letters
	case Abjad.Hangul:
		return hangul.letters
	case Abjad.HanifiRohingya:
		return hanifiRohingya.letters
	case Abjad.Hatran:
		return hatran.letters
	case Abjad.Hebrew:
		return hebrew.letters
	case Abjad.ImperialAramaic:
		return imperialAramaic.letters
	case Abjad.IPA:
		return ipa.letters
	case Abjad.Mandaic:
		return mandaic.letters
	case Abjad.Nabataean:
		return nabataean.letters
	case Abjad.OldNorthArabian:
		return oldNorthArabian.letters
	case Abjad.OldSouthArabian:
		return oldSouthArabian.letters
	case Abjad.Palmyrene:
		return palmyrene.letters
	case Abjad.Phoenician:
		return phoenician.letters
	case Abjad.Runic:
		return runic.letters
	case Abjad.Samaritan:
		return samaritan.letters
	case Abjad.Syriac:
		return syriac.letters
	case Abjad.Tifinagh:
		return tifinagh.letters
	case Abjad.Ugaritic:
		return ugaritic.letters
	default:
		return []
	}
}
