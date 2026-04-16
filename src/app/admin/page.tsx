'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { AISLE_CODES, AISLE_DATA, getAisleLabel } from '@/lib/aisle-data'

interface Product {
  id: string
  name: string
  brand: string | null
  category: string | null
  description: string | null
  aisle_code: string
}

export default function AdminPage() {
  const [selectedAisle, setSelectedAisle] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<{
    added: string[]
    skipped: number
  } | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [filterAisle, setFilterAisle] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadProducts = async () => {
    const res = await fetch('/api/products')
    const data = await res.json()
    setProducts(data)
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !selectedAisle) return

    setUploading(true)
    setUploadResult(null)

    const reader = new FileReader()
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1]

      try {
        const res = await fetch('/api/recognize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: base64,
            aisle_code: selectedAisle,
          }),
        })
        const data = await res.json()
        setUploadResult(data)
        loadProducts()
      } catch {
        setUploadResult({ added: [], skipped: 0 })
      } finally {
        setUploading(false)
        if (fileInputRef.current) fileInputRef.current.value = ''
      }
    }
    reader.readAsDataURL(file)
  }

  const deleteProduct = async (id: string) => {
    await fetch('/api/products', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const filtered = filterAisle
    ? products.filter((p) => p.aisle_code === filterAisle)
    : products

  // Group by aisle code
  const grouped = filtered.reduce<Record<string, Product[]>>((acc, p) => {
    if (!acc[p.aisle_code]) acc[p.aisle_code] = []
    acc[p.aisle_code].push(p)
    return acc
  }, {})

  return (
    <div className="min-h-full px-4 py-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">商品管理</h1>
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          &larr; 返回搜索
        </Link>
      </div>

      {/* Upload Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">录入商品</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Step 1: Select Aisle */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              第一步：选择货架行号
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AISLE_CODES.map((code) => {
                const cats = AISLE_DATA[code] || []
                return (
                  <button
                    key={code}
                    onClick={() => setSelectedAisle(code)}
                    className={`py-2 px-3 rounded-md text-sm text-left border transition-colors ${
                      selectedAisle === code
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background border-border hover:bg-accent'
                    }`}
                  >
                    <span className="font-bold">{code}</span>
                    {cats.length > 0 && (
                      <span className="ml-2 opacity-80">
                        {cats.map((c) => c.zh).join('·')}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Step 2: Upload Photo */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              第二步：拍照/上传货架照片
              {selectedAisle && (
                <span className="text-primary ml-2">
                  (当前: {selectedAisle})
                </span>
              )}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleUpload}
              disabled={!selectedAisle || uploading}
              className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 disabled:opacity-50"
            />
          </div>

          {/* Upload Status */}
          {uploading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              AI 正在识别商品...
            </div>
          )}

          {uploadResult && (
            <div className="text-sm space-y-1">
              {uploadResult.added.length > 0 && (
                <p className="text-green-600">
                  新增 {uploadResult.added.length} 个商品：
                  {uploadResult.added.join('、')}
                </p>
              )}
              {uploadResult.skipped > 0 && (
                <p className="text-muted-foreground">
                  跳过 {uploadResult.skipped} 个重复商品
                </p>
              )}
              {uploadResult.added.length === 0 &&
                uploadResult.skipped === 0 && (
                  <p className="text-muted-foreground">未识别到商品</p>
                )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Product List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            商品列表 ({products.length})
          </h2>
          <select
            value={filterAisle}
            onChange={(e) => setFilterAisle(e.target.value)}
            className="text-sm border rounded-md px-3 py-1.5 bg-background"
          >
            <option value="">全部行号</option>
            {AISLE_CODES.map((code) => (
              <option key={code} value={code}>
                {code} {getAisleLabel(code)}
              </option>
            ))}
          </select>
        </div>

        {Object.entries(grouped)
          .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
          .map(([aisle, items]) => (
            <div key={aisle}>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                <span className="font-bold text-foreground">{aisle}</span>
                {' '}
                {getAisleLabel(aisle)} ({items.length} 件)
              </h3>
              <div className="space-y-2">
                {items.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between py-2 px-3 bg-card border rounded-md"
                  >
                    <div className="flex-1 min-w-0">
                      <span className="font-medium">{p.name}</span>
                      {p.brand && (
                        <span className="text-sm text-muted-foreground ml-2">
                          {p.brand}
                        </span>
                      )}
                      {p.category && (
                        <Badge
                          variant="secondary"
                          className="text-xs ml-2"
                        >
                          {p.category}
                        </Badge>
                      )}
                    </div>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="text-sm text-destructive hover:text-destructive/80 ml-3 shrink-0"
                    >
                      删除
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

        {products.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            暂无商品，请上传货架照片录入
          </p>
        )}
      </div>
    </div>
  )
}
