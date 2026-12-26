import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { goal } = await request.json()

    if (!goal || typeof goal !== 'string') {
      return NextResponse.json({ error: 'Goal is required' }, { status: 400 })
    }

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 })
    }

    const { default: OpenAI } = await import('openai')
    const openai = new OpenAI({ apiKey })

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a world-class project manager. Break down vague goals into actionable tasks.' },
        { role: 'user', content: `Break down this goal into 8-12 actionable tasks with priorities and deadlines: "${goal}"` },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 2000,
    })

    const content = completion.choices[0]?.message?.content
    if (!content) {
      return NextResponse.json({ error: 'Failed to generate tasks' }, { status: 500 })
    }

    const parsed = JSON.parse(content)

    return NextResponse.json({
      goal: parsed.goal || goal,
      tasks: parsed.tasks || [],
    })
  } catch (error) {
    console.error('AI breakdown error:', error)
    return NextResponse.json({ error: 'Failed to generate task breakdown' }, { status: 500 })
  }
}
