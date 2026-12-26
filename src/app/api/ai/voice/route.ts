import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { audio } = await request.json()

    if (!audio) {
      return NextResponse.json({ error: 'Audio data is required' }, { status: 400 })
    }

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 })
    }

    const { default: OpenAI } = await import('openai')
    const openai = new OpenAI({ apiKey })

    const audioBuffer = Buffer.from(audio, 'base64')

    const { writeFileSync, unlinkSync, mkdirSync } = await import('fs')
    const { join } = await import('path')
    const { randomUUID } = await import('crypto')

    const tmpDir = '/tmp'
    mkdirSync(tmpDir, { recursive: true })
    const tmpPath = join(tmpDir, `${randomUUID()}.webm`)
    writeFileSync(tmpPath, audioBuffer)

    try {
      const transcription = await openai.audio.transcriptions.create({
        file: (await import('fs')).createReadStream(tmpPath),
        model: 'whisper-1',
        language: 'en',
      })

      return NextResponse.json({ transcript: transcription.text })
    } finally {
      unlinkSync(tmpPath)
    }
  } catch (error) {
    console.error('Voice transcription error:', error)
    return NextResponse.json({ error: 'Failed to transcribe audio' }, { status: 500 })
  }
}
