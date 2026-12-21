import { abyss } from './abyss'
import { arabia } from './arabia'
import { atlantic } from './atlantic'
import { coral } from './coral'
import { crespo } from './crespo'
import { gilboa } from './gilboa'
import { gulf } from './gulf'
import { iceScenes } from './ice'
import { loffoden } from './loffoden'
import type { Log, Sheet } from './log'
import { manaar } from './manaar'
import { mediterranean } from './mediterranean'
import { navigation } from './navigation'
import { polar } from './polar'
import { poulps } from './poulps'
import { prison } from './prison'
import { pursuit } from './pursuit'
import { survival } from './survival'
import { vanikoro } from './vanikoro'
import { vengeance } from './vengeance'

export const sheets:Required<Sheet>={
  ...atlantic,...pursuit,...survival,...prison,...navigation,...crespo,
  ...vanikoro,...gilboa,...coral,...manaar,...arabia,...mediterranean,...abyss,...polar,...iceScenes,
  ...poulps,...gulf,...vengeance,...loffoden,
}

export function direct(r:Log) {
  const scene=sheets[r.v.motif]
  if(!scene)throw Error(`${r.v.id}: no staging for ${r.v.motif}`)
  scene(r)
  if(r.cues.length<3)throw Error(`${r.v.id}: missing action sequence`)
}
