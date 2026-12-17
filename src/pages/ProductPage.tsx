import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
}

export default function ProductPage({
  products,
  isLoading,
  hasError,
}: ProductPageProps) {
  const { id } = useParams()
  const productId = Number(id)
  const product = products.find((item) => item.id === productId)

  if (isLoading) {
    return <RequestState status="loading" />
  }

  if (hasError) {
    return <RequestState status="error" />
  }

  if (!product) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Товар не найден</h1>
        <p className="mt-2 text-slate-600">
          Такого товара нет в загруженном каталоге.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <Link
        to="/"
        className="text-sm font-semibold text-indigo-700 underline-offset-4 hover:underline"
      >
        ← Вернуться в каталог
      </Link>

      <div className="mt-8">
        <p className="mb-3 inline-flex max-w-full break-words rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
          {product.category}
        </p>
        <h1 className="break-words text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {product.title}
        </h1>
        <p className="mt-6 text-sm text-slate-500">Цена</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
          {product.price}
        </p>
      </div>
    </section>
  )
}
