import { narration } from '../server/narration.js'

export async function GET(request: Request) {
  return narration(request, process.env.ELEVENLABS_API_KEY)
}

export async function POST(request: Request) {
  return narration(request, process.env.ELEVENLABS_API_KEY)
}
