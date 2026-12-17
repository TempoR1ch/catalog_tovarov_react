import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">
        Маршрут не найден
      </h1>
      <p className="mt-2 text-slate-600">
        Такой страницы нет. Вернитесь в каталог товаров.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
      >
        На главную
      </Link>
    </section>
  )
}
