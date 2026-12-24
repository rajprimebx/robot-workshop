import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { voiceLines } from '../src/data/manuals.ts'

const apiKey = process.env.ELEVENLABS_API_KEY?.trim()
const voiceId = process.env.ELEVENLABS_VOICE_ID?.trim()
const outRoot = path.resolve('public/audio/steps')

if (!apiKey || !voiceId) {
  console.error('Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID before generating clips.')
  console.error('Example: ELEVENLABS_API_KEY=... ELEVENLABS_VOICE_ID=... npm run generate-audio')
  process.exit(1)
}

async function synthesize(text: string): Promise<Buffer> {
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
      'xi-api-key': apiKey,
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
    }),
  })
  if (!response.ok) {
    throw new Error(`ElevenLabs failed (${response.status}): ${await response.text()}`)
  }
  return Buffer.from(await response.arrayBuffer())
}

const lines = voiceLines()
for (const line of lines) {
  const dest = path.join(outRoot, line.path)
  await mkdir(path.dirname(dest), { recursive: true })
  const audio = await synthesize(line.text)
  await writeFile(dest, audio)
  console.log(`wrote ${path.relative(process.cwd(), dest)}`)
}

console.log(`Generated ${lines.length} narration clips.`)
