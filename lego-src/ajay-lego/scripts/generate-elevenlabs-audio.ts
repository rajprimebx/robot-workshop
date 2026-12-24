import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { MANUALS } from '../src/data/manuals/index.ts'

const apiKey = process.env.ELEVENLABS_API_KEY
const voiceId = process.env.ELEVENLABS_VOICE_ID ?? '21m00Tcm4TlvDq8ikWAM'

if (!apiKey) {
  console.error('Set ELEVENLABS_API_KEY before generating clips. Keys are never stored in the repo.')
  process.exit(1)
}

async function synthesize(text: string): Promise<Buffer> {
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': apiKey!,
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
    }),
  })
  if (!response.ok) {
    throw new Error(`ElevenLabs ${response.status}: ${await response.text()}`)
  }
  return Buffer.from(await response.arrayBuffer())
}

for (const manual of MANUALS) {
  for (const step of manual.steps) {
    const file = `public/audio/steps/${manual.id}/${step.n}.mp3`
    mkdirSync(dirname(file), { recursive: true })
    const audio = await synthesize(step.speak)
    writeFileSync(file, audio)
    console.log(`Wrote ${file}`)
  }
}
