import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
  isLoading: boolean
  hasError: boolean
}

export default function CatalogPage({
  products,
  favoriteIds,
  onToggleFavorite,
  isLoading,
  hasError,
}: CatalogPageProps) {
  const [searchTerm, setSearchTerm] = useState('')

  if (isLoading) {
    return <RequestState status="loading" />
  }

  if (hasError) {
    return <RequestState status="error" />
  }

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <section>
      <div className="mb-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Товары
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Каталог товаров
        </h1>
        <p className="mt-2 text-slate-600">
          Найдите нужный товар по названию.
        </p>
      </div>

      <SearchForm onSearch={setSearchTerm} />

      {filteredProducts.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white px-5 py-8 text-center text-slate-600 shadow-sm">
          Ничего не найдено
        </p>
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-500">
            Найдено товаров: {filteredProducts.length}
          </p>
          <ProductList
            products={filteredProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        </>
      )}
    </section>
  )
}
