interface RequestStateProps {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  const message =
    status === 'loading'
      ? 'Загрузка товаров…'
      : 'Не удалось загрузить товары'

  return (
    <p
      className="rounded-xl border border-slate-200 bg-white px-5 py-8 text-center text-base text-slate-700 shadow-sm"
      role={status === 'error' ? 'alert' : 'status'}
    >
      {message}
    </p>
  )
}
