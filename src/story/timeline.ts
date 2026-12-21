import captions from './text.json' with { type: 'json' }
import { score, type Caption } from './score'
import { settings } from './settings.ts'

// Gatsby's existing captions already have short phrase boundaries. Keep
// their nonconsecutive Gutenberg line numbers for the original stage cues.
export const readings = score(captions as Caption[][], settings)
