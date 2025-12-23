import { useEffect, useMemo, useState } from 'react'
import { DEFAULT_PAGE_SIZE } from '../config/constants'
import { getOrders } from '../services/ordersApi'

export const useOrders = (pageSize = DEFAULT_PAGE_SIZE) => {
  const [orders, setOrders] = useState([])
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: pageSize,
    total_pages: 1,
    total: 0,
    has_next: false,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchOrders = async () => {
      setLoading(true)
      setError('')

      try {
        const { data, pagination: meta } = await getOrders({
          page,
          limit: pageSize,
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setOrders(data)
          setPagination(meta)
        }
      } catch (err) {
        if (err.name === 'AbortError') return
        if (!controller.signal.aborted) {
          setOrders([])
          setError(err.message || 'Unable to load orders right now.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchOrders()

    return () => controller.abort()
  }, [page, pageSize])

  const totalPages = pagination.total_pages ?? 1
  const totalOrders = pagination.total ?? orders.length

  const summary = useMemo(() => {
    if (loading) return 'Refreshing data'
    return `Showing ${orders.length} of ${totalOrders} orders`
  }, [loading, orders.length, totalOrders])

  const canGoPrev = page > 1
  const canGoNext = pagination.has_next ?? page < totalPages

  return {
    orders,
    pagination: { ...pagination, totalPages, totalOrders },
    page,
    setPage,
    loading,
    error,
    summary,
    canGoPrev,
    canGoNext,
  }
}
