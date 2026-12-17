import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
  isLoading: boolean
  hasError: boolean
}

export default function FavoritesPage({
  products,
  favoriteIds,
  onToggleFavorite,
  isLoading,
  hasError,
}: FavoritesPageProps) {
  if (isLoading) {
    return <RequestState status="loading" />
  }

  if (hasError) {
    return <RequestState status="error" />
  }

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  return (
    <section>
      <div className="mb-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Ваш список
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Избранное
        </h1>
      </div>

      {favoriteProducts.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white px-5 py-8 text-center text-slate-600 shadow-sm">
          В избранном пока ничего нет
        </p>
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
