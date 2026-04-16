import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/db'
import { generateEmbedding } from '@/lib/ai'

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q')?.trim()
  if (!query) {
    return NextResponse.json([])
  }

  const embedding = await generateEmbedding(query)

  const { data, error } = await supabase.rpc('search_products', {
    query_embedding: JSON.stringify(embedding),
    match_threshold: 0.3,
    match_count: 5,
  })

  if (error) {
    console.error('Search error:', error)
    return NextResponse.json([])
  }

  return NextResponse.json(data || [])
}
