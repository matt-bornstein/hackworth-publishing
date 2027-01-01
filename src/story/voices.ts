import type { VolumeId } from '../volumes/contract'

const model = 'eleven_flash_v2_5'

// Preview recordings are from ElevenLabs' public voice catalog. These are
// not readings of the books, and listening to them does not use credits.
function narrator(name: string, description: string, id: string, clip: string, stability: number, speed: number) {
  return {
    name, description, id,
    sample:`https://storage.googleapis.com/eleven-public-prod/premade/voices/${id}/${clip}.mp3`,
    model,
    settings:{ stability, similarity_boost:.8, style:0, speed, use_speaker_boost:true },
  }
}

/** Cast one narrator per book. The server chooses
 * this profile by book ID, never from voice settings supplied by a client. */
export const voices = {
  gatsby: narrator('Eric','A measured American reading','cjVigY5qzO86Huf0OWal',
    'd098fda0-6456-4030-b3d8-63aa048c9070',.65,.96),
  leagues: narrator('Bill','A seasoned expedition narrator','pqHfZKP75CvOlQylNhV4',
    'd782b3ff-84ba-4029-848c-acf01285524d',.64,.98),
  'time-machine': narrator('George','A fireside storyteller','JBFqnCBsd6RMkjVDRZzb',
    'e6206d1a-0721-4787-aafb-06a6e705cac5',.57,.965),
  amontillado: narrator('Callum','A hushed, confiding reading','N2lVS1w4EtoT3dr4eOWO',
    'ac833bd8-ffda-4938-9ebc-b0f99ca25481',.71,.95),
  'peter-pan': narrator('Lily','A warm, wry British reading','pFZP5JQG7iQjIQuC4Bku',
    '89b68b35-b3dd-4348-a84a-a3c13a3c2b30',.61,.97),
  'peter-rabbit': narrator('Alice','A gentle British storytime reading','Xb7hH8MSUJpSbSDYk0k2',
    'd10f7534-11f6-41fe-a012-2de1e482d336',.54,.93),
} as const satisfies Record<'gatsby' | VolumeId, ReturnType<typeof narrator>>

export type SpokenTitle = keyof typeof voices

// Only these reasons may leave the narration server. Never forward the
// provider's message: it may contain account information or the input text.
const problem = (label: string, detail: string) => ({ label, detail })
export const voiceProblems = {
  unconfigured: problem('No key', 'No ElevenLabs key is available here. A key in App Secrets works only in the published app.'),
  session: problem('Session error', 'The reading session couldn’t be verified. Allow cookies for this site and retry.'),
  edition: problem('Wrong edition', 'This passage doesn’t match the edition available for narration. Reload the page and try again.'),
  storage: problem('Cache offline', 'Saved narration is temporarily unavailable. Try again later.'),
  offline: problem('Offline', 'The narration service didn’t respond. Check your connection and retry.'),
  key: problem('Invalid key', 'ElevenLabs rejected the key. The app owner can check it in App Secrets.'),
  permission: problem('No access', 'The ElevenLabs key needs Text to Speech access.'),
  voice: problem('No voice', 'This ElevenLabs account can’t use this voice. Check My Voices and Voice Library access.'),
  credits: problem('No credits', 'ElevenLabs reported insufficient credits. Check the account balance and the key’s spending limit.'),
  busy: problem('Busy', 'Too many narration requests. Wait a moment before trying again.'),
  timing: problem('Timing error', 'ElevenLabs returned incomplete caption timing. Retry this passage.'),
  audio: problem('No audio', 'The audio didn’t play. Enable audio for this page and retry.'),
  service: problem('Voice error', 'ElevenLabs couldn’t read this passage. Retry or continue with captions.'),
}
export type VoiceProblem = keyof typeof voiceProblems

// A short opening take reduces the wait for the first word. Keep even a
// long take small enough for a single timestamped MP3 response.
export const maxTakeChars = 900
export const maxTakeCues = 48
