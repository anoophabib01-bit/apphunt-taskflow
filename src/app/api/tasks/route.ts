import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/supabase'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 })

    const { data } = await (await getSupabase() as any)
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    return NextResponse.json({ tasks: data || [] })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const supabase = await getSupabase() as any

    if (body.updateId && body.updateData) {
      const { data } = await supabase.from('tasks').update(body.updateData).eq('id', body.updateId).select().single()
      return NextResponse.json({ tasks: [data] })
    }

    if (body.breakdown && body.userId) {
      const rows = body.breakdown.tasks.map((t: any) => ({
        user_id: body.userId,
        title: t.title,
        description: t.description,
        priority: t.priority || 'medium',
        deadline: t.deadline || null,
        status: 'pending',
        subtasks: (t.subtasks || []).map((st: string) => ({ title: st, completed: false })),
        category: 'general',
      }))
      const { data } = await supabase.from('tasks').insert(rows).select()
      return NextResponse.json({ tasks: data }, { status: 201 })
    }

    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  } catch {
    return NextResponse.json({ error: 'Failed to process tasks' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const id = new URL(request.url).searchParams.get('id')
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

    await (await getSupabase() as any).from('tasks').delete().eq('id', id)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
}
