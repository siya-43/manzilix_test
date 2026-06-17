import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach access token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auto-refresh on 401
api.interceptors.response.use(
  res => res,
  async err => {
    const original = err.config
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true
      const refresh = localStorage.getItem('refresh_token')
      if (refresh) {
        try {
          const { data } = await axios.post(`${API_URL}/auth/refresh`, { refresh_token: refresh })
          localStorage.setItem('access_token', data.access_token)
          localStorage.setItem('refresh_token', data.refresh_token)
          original.headers.Authorization = `Bearer ${data.access_token}`
          return api(original)
        } catch {
          localStorage.clear()
          window.location.href = '/login'
        }
      }
    }
    return Promise.reject(err)
  }
)

export default api

// ─── API helpers ───────────────────────────────────────────────────────────────
export const authApi = {
  register: d => api.post('/auth/register', d),
  login:    d => api.post('/auth/login', d),
  logout:   () => api.post('/auth/logout', { refresh_token: localStorage.getItem('refresh_token') }),
  me:       () => api.get('/auth/me'),
  update:   d => api.patch('/auth/me', d),
}

export const assessmentApi = {
  get:   () => api.get('/assessment/'),
  chat:  msg => api.post('/assessment/chat', { message: msg }),
  reset: () => api.delete('/assessment/reset'),
}

export const collegesApi = {
  list:   params => api.get('/colleges/', { params }),
  get:    id => api.get(`/colleges/${id}`),
  save:   id => api.post(`/colleges/${id}/save`),
  saved:  () => api.get('/colleges/saved/list'),
}

export const mentorsApi = {
  list:     params => api.get('/mentors/', { params }),
  get:      id => api.get(`/mentors/${id}`),
  book:     d => api.post('/mentors/book', d),
  bookings: () => api.get('/mentors/my/bookings'),
}

export const sessionsApi = {
  list:       params => api.get('/sessions/', { params }),
  get:        id => api.get(`/sessions/${id}`),
  register:   id => api.post(`/sessions/${id}/register`),
  cancel:     id => api.delete(`/sessions/${id}/register`),
  myBookings: () => api.get('/sessions/my/registered'),
}

export const dashboardApi = {
  get:    () => api.get('/dashboard/'),
  update: d => api.patch('/dashboard/progress', d),
}
