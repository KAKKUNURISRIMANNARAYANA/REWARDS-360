import { customerSeed, transactionsSeed, promotionsSeed } from '../data/mock.js'
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'
const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '')
// BACKEND ENDPOINTS (for future Spring Boot integration):
// GET /api/customer
// GET /api/transactions
// GET /api/promotions
// POST /api/claim { activityId }
// POST /api/redeem { promoId, store }
export async function fetchCustomer() {
    if (USE_MOCK) return structuredClone(customerSeed)
    return { id: 'cust-001', name: 'Member', tier: 'Gold' }
}
export async function fetchTransactions() {
    if (USE_MOCK) return structuredClone(transactionsSeed)
    return []
}
export async function fetchPromotions() {
    if (USE_MOCK) return structuredClone(promotionsSeed)
    const url = API_BASE ? `${API_BASE}/api/promotions` : '/api/promotions'
    const res = await fetch(url, { credentials: 'include' })
    if (!res.ok) throw new Error(`Failed to fetch promotions: ${res.status}`)
    return await res.json()
}

