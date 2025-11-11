import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor - Add token to all requests
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    console.log(`API Call: ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor - Enhanced error handling
API.interceptors.response.use(
  (response) => {
    console.log(`API Success: ${response.config.method?.toUpperCase()} ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.response?.data?.message || error.message
    })

    if (error.response?.status === 401) {
      console.log('Token expired or invalid - Redirecting to login')
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/'
    }

    if (error.code === 'ECONNABORTED') {
      console.error('Request timeout - Server is not responding')
    }

    if (!error.response) {
      console.error('Network error - Check if backend is running')
    }

    return Promise.reject(error)
  }
)

export default API