import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET() {
  const { data, error } = await supabase
    .from('wedding_wishes')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ data })
}

export async function POST(request) {
  const body = await request.json()
  const { name, message, attendance } = body

  if (!name || !message) {
    return NextResponse.json(
      { error: 'Nama dan ucapan wajib diisi' },
      { status: 400 }
    )
  }

  const { data, error } = await supabase
    .from('wedding_wishes')
    .insert([{ name, message, attendance: attendance || 'hadir' }])
    .select()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ data: data[0] }, { status: 201 })
}