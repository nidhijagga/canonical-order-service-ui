import { API_BASE_URL } from '../config/constants'

export const getOrders = async ({ page = 1, limit = 5, signal }) => {
  const response = await fetch(`${API_BASE_URL}/orders?page=${page}&limit=${limit}`, {
    signal,
  })

  if (!response.ok) {
    throw new Error('Failed to fetch orders. Please try again shortly.')
  }

  const payload = await response.json()

  return {
    data: Array.isArray(payload?.data) ? payload.data : [],
    pagination: {
      page: payload?.pagination?.page ?? page,
      limit: payload?.pagination?.limit ?? limit,
      total_pages: payload?.pagination?.total_pages ?? page,
      total: payload?.pagination?.total ?? payload?.data?.length ?? 0,
      has_next:
        payload?.pagination?.has_next ??
        page < (payload?.pagination?.total_pages ?? page),
    },
  }
}
