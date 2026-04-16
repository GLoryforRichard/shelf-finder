import { AISLE_DATA } from './aisle-data'

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY!
const BASE_URL = 'https://openrouter.ai/api/v1'

interface RecognizedProduct {
  name: string
  brand: string | null
  category: string
  description: string
}

export async function recognizeProducts(
  imageBase64: string,
  aisleCode: string,
): Promise<RecognizedProduct[]> {
  const aisleCategories = AISLE_DATA[aisleCode] || []
  const aisleHint =
    aisleCategories.length > 0
      ? `\nThis photo is from aisle ${aisleCode}, which contains: ${aisleCategories.map((c) => `${c.en}(${c.zh})`).join(', ')}.`
      : ''

  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'google/gemini-2.5-flash',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:image/jpeg;base64,${imageBase64}` },
            },
            {
              type: 'text',
              text: `You are a grocery product recognition assistant. Analyze this shelf photo and identify ALL visible products.${aisleHint}

For each product, return:
- name: product name (include flavor/variant if visible, use original language on packaging)
- brand: brand name (null if not visible)
- category: product category in Chinese (use the aisle categories above as reference)
- description: brief description in both Chinese and English, including what the product is, its use, common aliases, and keywords people might search for

Return a JSON array. Example:
[{"name": "Quaker Oats 500g", "brand": "Quaker", "category": "燕麦", "description": "速食燕麦片，早餐冲泡食用/Instant oats for breakfast. Also known as: oatmeal, 麦片, 即食燕麦"},{"name": "Skippy Peanut Butter", "brand": "Skippy", "category": "花生酱", "description": "花生酱，涂面包用/Peanut butter spread for bread and toast"}]

IMPORTANT: Return ONLY the JSON array, no markdown formatting, no extra text.`,
            },
          ],
        },
      ],
      temperature: 0.1,
    }),
  })

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content || '[]'

  // Strip markdown code fences if present
  const cleaned = content.replace(/```json?\n?/g, '').replace(/```\n?/g, '').trim()

  try {
    return JSON.parse(cleaned)
  } catch {
    console.error('Failed to parse recognition result:', cleaned)
    return []
  }
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const res = await fetch(`${BASE_URL}/embeddings`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'qwen/qwen3-embedding-8b',
      input: text,
      dimensions: 1536,
    }),
  })

  const data = await res.json()
  return data.data?.[0]?.embedding || []
}

export function buildEmbeddingText(product: {
  name: string
  brand?: string | null
  category?: string | null
  description?: string | null
}): string {
  return [product.name, product.brand, product.category, product.description]
    .filter(Boolean)
    .join(' | ')
}
