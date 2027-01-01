import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { publisher } from '../../src/volumes/catalog.ts'
import { mix } from './audio.ts'
import { caption, captions, subtitles } from './captions.ts'
import { bookend, fps, frame, twoMinutes, type Cut, type Edit } from './score.ts'

function ffmpeg(work: string, args: string[]) {
  execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-xerror', '-y', ...args], { cwd: work, stdio: 'inherit' })
}

// ffprobe still reports a 16:9 display aspect when an MP4 display matrix
// instructs players to turn a 1920×1080 track on its side.
export function fitsReelFrame(video: {
  width: number; height: number
  sample_aspect_ratio: string; display_aspect_ratio: string
  tags?: { rotate?: string }
  side_data_list?: { rotation?: number }[]
}) {
  return video.width === frame.width && video.height === frame.height &&
    video.sample_aspect_ratio === '1:1' && video.display_aspect_ratio === '16:9' &&
    Number(video.tags?.rotate ?? 0) === 0 && !video.side_data_list?.some(side => side.rotation)
}

function verify(work: string, file: string, seconds: number, master = false) {
  const probe = execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', file], { cwd: work })
  const [video, audio] = JSON.parse(probe.toString()).streams
  if (video?.codec_name !== 'h264' || !fitsReelFrame(video) ||
      video.r_frame_rate !== `${fps}/1` || Number(video.nb_frames) !== Math.round(seconds * fps) ||
      !(Math.abs(Number(video.duration) - seconds) < .001)) throw new Error(`Check 16:9 video: ${file}`)
  if (master && (audio?.codec_name !== 'aac' || audio.channels !== 2 || audio.sample_rate !== '48000' ||
      !(Math.abs(Number(audio.duration) - seconds) < 1 / fps))) throw new Error(`Check audio: ${file}`)
}

async function encode(work: string, rate: number, shot: Cut | 'shelf' | 'return') {
  const cut = typeof shot === 'string' ? undefined : shot
  const key = typeof shot === 'string' ? shot : shot.key
  const seconds = cut?.seconds ?? bookend
  const dir = cut ? `footage/${key}` : key
  const files = readdirSync(join(work, dir)).filter(f => f.endsWith('.jpg')).sort()
  if (files.length !== Math.round(seconds * rate) ||
      files.some((file, i) => file !== `${String(i).padStart(4, '0')}.jpg`)) {
    throw new Error(`Incomplete or stale frames: ${dir} (expected ${seconds * rate} at ${rate} fps)`)
  }
  // A previous capture can have the right frame count but the wrong shape.
  // Don't let the scaler stretch it into an apparently valid master.
  for (const file of files) {
    const { width, height, orientation = 1 } = await sharp(join(work, dir, file)).metadata()
    if (width * frame.height !== height * frame.width || orientation !== 1) {
      throw new Error(`Expected 16:9 without rotation, got ${width}×${height} (orientation ${orientation}) in ${dir}/${file}. Record this shot again.`)
    }
  }

  const inputs = ['-framerate', String(rate), '-i', `${dir}/%04d.jpg`]
  // The shelf always runs at 24. On software-only machines interpolate
  // *within* each lower-rate performance, before lettering, never across cuts.
  const picture = ['format=yuv420p']
  if (rate < fps) picture.push('tpad=stop_mode=clone:stop=2',
    `minterpolate=fps=${fps}:me_mode=bidir:mc_mode=aobmc:vsbmc=1:scd=none`)
  if (cut?.gamma) {
    const curve = `'pow(val/255,1/${cut.gamma})*255'`
    picture.push('format=rgb24', `lutrgb=r=${curve}:g=${curve}:b=${curve}`)
  }
  picture.push(`scale=${frame.width}:${frame.height}:flags=lanczos:out_color_matrix=bt709:out_range=tv`,
    'format=yuv420p', 'setsar=1')
  let graph = `[0:v]${picture.join(',')}[v0]`
  const pages = cut ? captions(cut) : []
  if (cut) for (const [i, page] of pages.entries()) {
    const file = `cuts/${key}-${i}.png`
    await caption(cut.heading, page.text).toFile(join(work, file))
    inputs.push('-i', file)
    graph += `;[v${i}][${i+1}:v]overlay=0:H-h:enable='between(n,${page.frame},${page.end-1})'[v${i+1}]`
  }
  const output = `cuts/${key}.mp4`
  console.log(`${output} · ${seconds}s`)
  // Target a shareable sub-100 MB master without re-encoding the montage.
  ffmpeg(work, [...inputs, '-filter_complex', graph, '-map', `[v${pages.length}]`,
    '-frames:v', String(Math.round(seconds * fps)), '-r', String(fps), '-an',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-maxrate', '6M', '-bufsize', '8M',
    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-movie_timescale', '24000', '-video_track_timescale', '24000', output])
  verify(work, output, seconds)
}

export async function cutVideo(edit: Edit, work: string, selected: number[]) {
  mkdirSync(join(work, 'cuts'), { recursive: true })
  for (const [i, shot] of edit.shots.entries()) {
    if (!selected.length || selected.includes(i + 1)) await encode(work, shot.rate, shot)
  }
}

export async function finish(edit: Edit, work: string) {
  const files = edit.shots.map(shot => {
    const file = `cuts/${shot.key}.mp4`
    verify(work, file, shot.seconds)
    return file
  })
  await encode(work, fps, 'shelf')
  await encode(work, fps, 'return')
  mix(edit, work)
  const parts = ['cuts/shelf.mp4', ...files, 'cuts/return.mp4']
  writeFileSync(join(work, 'parts.txt'), parts.map(file => `file ${file}\n`).join(''))
  const name = `${edit.id}-demoreel`
  writeFileSync(join(work, `${name}.srt`), subtitles(edit))
  ffmpeg(work, ['-f', 'concat', '-i', 'parts.txt', '-i', 'mix.wav', '-map', '0:v', '-map', '1:a',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart',
    '-metadata', `title=${edit.title} · ${edit.author}`, '-metadata', `artist=${publisher}`, `${name}.mp4`])
  verify(work, `${name}.mp4`, twoMinutes, true)
  console.log(join(work, `${name}.mp4`))
}
