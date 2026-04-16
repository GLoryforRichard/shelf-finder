import { pgTable, uuid, text, timestamp, vector, index } from 'drizzle-orm/pg-core'

export const products = pgTable(
  'products',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    brand: text('brand'),
    category: text('category'),
    description: text('description'),
    aisleCode: text('aisle_code').notNull(),
    embedding: vector('embedding', { dimensions: 1536 }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    index('embedding_idx').using('hnsw', table.embedding.op('vector_cosine_ops')),
    index('aisle_code_idx').on(table.aisleCode),
  ],
)

export type Product = typeof products.$inferSelect
export type NewProduct = typeof products.$inferInsert
