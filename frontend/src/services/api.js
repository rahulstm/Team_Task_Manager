import axios from 'axios'
import { getApiErrorMessage } from './apiErrors.js'

function baseURL() {
  const url = import.meta.env.VITE_API_URL?.trim()
  if (url) return url.replace(/\/$/, '')
  return '/api'
}

const api = axios.create({
  baseURL: baseURL(),
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('task_manager_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (import.meta.env.DEV && error.response) {
      console.error(error.response.status, error.config?.url, error.response.data)
    }
    error.userMessage = getApiErrorMessage(error)
    return Promise.reject(error)
  },
)

export default api
