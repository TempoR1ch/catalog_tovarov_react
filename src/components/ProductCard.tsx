import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (productId: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="max-w-full break-words rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            {product.category}
          </span>
          <span className="shrink-0 text-sm font-semibold tabular-nums text-slate-700">
            {product.price}
          </span>
        </div>

        <h2 className="break-words text-lg font-semibold leading-snug text-slate-900">
          {product.title}
        </h2>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to={`/products/${product.id}`}
          className="font-medium text-indigo-700 underline-offset-4 hover:underline"
        >
          Подробнее
        </Link>
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            isFavorite
              ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 focus:ring-rose-300'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-300'
          }`}
        >
          {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}
