import { useMemo, useState } from 'react'

interface UsePaginationOptions {
  initialPage?: number
  pageSize?: number
}

export const usePagination = <T,>(items: T[], { initialPage = 1, pageSize = 10 }: UsePaginationOptions = {}) => {
  const [page, setPage] = useState(initialPage)

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const safePage = Math.min(page, totalPages)

  const currentItems = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return items.slice(start, start + pageSize)
  }, [items, pageSize, safePage])

  return {
    page: safePage,
    setPage,
    totalPages,
    currentItems,
  }
}
