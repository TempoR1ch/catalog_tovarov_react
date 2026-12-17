import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <NavLink
          to="/"
          className="min-w-0 break-words text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
        >
          Каталог товаров
        </NavLink>

        <nav aria-label="Основная навигация" className="flex flex-wrap items-center gap-2">
          <NavLink to="/" end className={linkClassName}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={linkClassName}>
            Избранное
            <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-xs tabular-nums">
              {favoriteCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
