import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (searchTerm: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [formError, setFormError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedQuery = query.trim()

    if (trimmedQuery.length === 0) {
      setFormError('Введите название товара')
      return
    }

    if (trimmedQuery.length === 1) {
      setFormError('Введите минимум 2 символа')
      return
    }

    setFormError('')
    onSearch(trimmedQuery)
  }

  return (
    <form
      className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start"
      onSubmit={handleSubmit}
    >
      <div className="min-w-0 flex-1">
        <label
          htmlFor="product-search"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Название товара
        </label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Например, phone"
          aria-invalid={formError.length > 0}
          aria-describedby={formError ? 'search-error' : undefined}
          className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
        {formError && (
          <p id="search-error" className="mt-2 text-sm text-red-600" role="alert">
            {formError}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="shrink-0 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
      >
        Найти
      </button>
    </form>
  )
}
