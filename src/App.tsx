import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { Product, ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let isActive = true

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)

        if (!response.ok) {
          throw new Error('Не удалось загрузить товары')
        }

        const data: ProductsResponse = await response.json()

        if (isActive) {
          setProducts(data.products)
        }
      } catch {
        if (isActive) {
          setHasError(true)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()

    return () => {
      isActive = false
    }
  }, [])

  function handleToggleFavorite(productId: number) {
    setFavoriteIds((currentIds) => {
      if (currentIds.includes(productId)) {
        return currentIds.filter((id) => id !== productId)
      }

      return [...currentIds, productId]
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation favoriteCount={favoriteIds.length} />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                isLoading={isLoading}
                hasError={hasError}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                isLoading={isLoading}
                hasError={hasError}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                isLoading={isLoading}
                hasError={hasError}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
