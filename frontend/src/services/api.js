import { mockCategories, mockProducts } from './mockData'

export const API_URL = 'http://127.0.0.1:4001/api'
export const WS_URL = 'ws://127.0.0.1:4001/ws/notifications/'
const REQUEST_DELAY = 450

function wait(ms = REQUEST_DELAY) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export function getToken() {
  return localStorage.getItem('authToken')
}

export function saveAuth({ token, user }) {
  localStorage.setItem('authToken', token)
  localStorage.setItem('profile', JSON.stringify({
    name: user.username,
    email: user.email,
  }))
}

export function clearAuth() {
  localStorage.removeItem('authToken')
  localStorage.removeItem('profile')
}

async function request(path, options = {}) {
  const token = getToken()
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Token ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Ошибка запроса' }))
    throw new Error(error.message || 'Ошибка запроса')
  }

  return response.json()
}

export async function registerUser(data) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function loginUser(data) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function getCurrentUser() {
  return request('/auth/me')
}

export async function getProducts() {
  try {
    return await request('/products')
  } catch {
    await wait()
    return mockProducts
  }
}

export async function getProduct(id) {
  try {
    return await request(`/products/${id}`)
  } catch {
    await wait(320)
    const product = mockProducts.find((item) => item.id === Number(id))

    if (!product) {
      throw new Error('Товар не найден')
    }

    return product
  }
}

export async function createProduct(product) {
  return request('/products', {
    method: 'POST',
    body: JSON.stringify(product),
  })
}

export async function updateProduct(id, product) {
  return request(`/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(product),
  })
}

export async function deleteProduct(id) {
  return request(`/products/${id}`, {
    method: 'DELETE',
  })
}

export async function getCategories() {
  try {
    return await request('/categories')
  } catch {
    await wait(200)
    return mockCategories
  }
}

export async function createOrder(order) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(order),
  })
}

export async function getOrders() {
  return request('/orders')
}
