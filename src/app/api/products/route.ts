import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/db'

export async function GET() {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, brand, category, description, aisle_code, created_at')
    .order('aisle_code')
    .order('name')

  if (error) {
    console.error('List error:', error)
    return NextResponse.json([])
  }

  return NextResponse.json(data || [])
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json()
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  }

  const { error } = await supabase.from('products').delete().eq('id', id)

  if (error) {
    console.error('Delete error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}

export async function PATCH(req: NextRequest) {
  const { id, name, brand, category, description, aisle_code } = await req.json()
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  }

  const updates: Record<string, string> = {}
  if (name !== undefined) updates.name = name
  if (brand !== undefined) updates.brand = brand
  if (category !== undefined) updates.category = category
  if (description !== undefined) updates.description = description
  if (aisle_code !== undefined) updates.aisle_code = aisle_code

  const { error } = await supabase
    .from('products')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) {
    console.error('Update error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
