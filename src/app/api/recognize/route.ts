import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/db'
import {
  recognizeProducts,
  generateEmbedding,
  buildEmbeddingText,
} from '@/lib/ai'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { imageBase64, aisleCode } = body as {
    imageBase64: string
    aisleCode: string
  }

  if (!imageBase64 || !aisleCode) {
    return NextResponse.json(
      { error: 'Missing imageBase64 or aisleCode' },
      { status: 400 },
    )
  }

  const recognized = await recognizeProducts(imageBase64, aisleCode)

  if (recognized.length === 0) {
    return NextResponse.json({ added: [], skipped: 0 })
  }

  const added: string[] = []
  let skipped = 0

  for (const product of recognized) {
    const embeddingText = buildEmbeddingText(product)
    const embedding = await generateEmbedding(embeddingText)

    // Check for duplicates via RPC
    const { data: duplicates } = await supabase.rpc('check_duplicate', {
      query_embedding: JSON.stringify(embedding),
      threshold: 0.92,
    })

    if (duplicates && duplicates.length > 0) {
      skipped++
      continue
    }

    // Insert new product
    const { error } = await supabase.from('products').insert({
      name: product.name,
      brand: product.brand,
      category: product.category,
      description: product.description,
      aisle_code: aisleCode,
      embedding: JSON.stringify(embedding),
    })

    if (error) {
      console.error('Insert error:', error)
      continue
    }

    added.push(product.name)
  }

  return NextResponse.json({ added, skipped })
}
