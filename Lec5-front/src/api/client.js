import axios from 'axios'

export const TOKEN_KEY = 'token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// attach JWT to every request
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// token expired / invalid -> drop it and notify the app
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && getToken()) {
      clearToken()
      window.dispatchEvent(new Event('auth:logout'))
    }
    return Promise.reject(error)
  }
)

// backend returns { message } or { errors: [{ field: msg }] }
export function parseApiError(error) {
  const data = error.response?.data
  const fieldErrors = {}
  if (Array.isArray(data?.errors)) {
    for (const item of data.errors) Object.assign(fieldErrors, item)
  }
  const message =
    data?.message ||
    data?.error ||
    (Object.keys(fieldErrors).length ? 'Please fix the highlighted fields' : null) ||
    (error.request && !error.response ? 'Cannot reach the server' : 'Something went wrong')
  return { message, fieldErrors }
}

export default api
