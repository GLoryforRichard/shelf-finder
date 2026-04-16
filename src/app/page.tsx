'use client'

import { useState, useCallback } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

interface SearchResult {
  id: string
  name: string
  brand: string | null
  category: string | null
  description: string | null
  aisle_code: string
  similarity: number
}

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const search = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([])
      setSearched(false)
      return
    }
    setLoading(true)
    setSearched(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
      const data = await res.json()
      setResults(data)
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      search(query)
    }
  }

  return (
    <div className="flex flex-col items-center min-h-full px-4 pt-16 pb-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">ShelfFinder</h1>
        <p className="text-muted-foreground mt-2">
          输入商品名称、品牌或描述，查找货架位置
        </p>
      </div>

      <div className="w-full max-w-lg mb-8">
        <Input
          type="search"
          placeholder="搜索商品... (按 Enter 搜索)"
          className="h-14 text-lg px-5"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <button
          onClick={() => search(query)}
          className="w-full mt-3 h-11 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          {loading ? '搜索中...' : '搜索'}
        </button>
      </div>

      <div className="w-full max-w-lg space-y-3">
        {loading && (
          <p className="text-center text-muted-foreground">正在搜索...</p>
        )}

        {!loading && searched && results.length === 0 && (
          <p className="text-center text-muted-foreground">未找到匹配的商品</p>
        )}

        {results.map((r) => (
          <Card key={r.id}>
            <CardContent className="flex items-center justify-between py-4">
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{r.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  {r.brand && (
                    <span className="text-sm text-muted-foreground">
                      {r.brand}
                    </span>
                  )}
                  {r.category && (
                    <Badge variant="secondary" className="text-xs">
                      {r.category}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="ml-4 text-right shrink-0">
                <span className="text-3xl font-bold text-primary">
                  {r.aisle_code}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Link
        href="/admin"
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
        aria-label="管理"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </Link>
    </div>
  )
}
