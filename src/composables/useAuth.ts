import { ref } from 'vue'

export interface AuthUser {
  _id: string
  googleId?: string
  name: string
  email: string
  createdAt: string
  [key: string]: any
}

const apiBaseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

const currentUser = ref<AuthUser | null>(null)

export function useAuth() {
  async function fetchCurrentUser() {
    try {
      const res = await fetch(`${apiBaseURL}/auth/me`, {
        credentials: 'include',  // send cookies with the request
      })
      if (res.ok) {
        currentUser.value = await res.json()
      } else {
        currentUser.value = null
      }
    } catch {
      currentUser.value = null
    }
  }

  function login() {
    window.location.href = `${apiBaseURL}/auth/google`
  }

  function logout() {
    window.location.href = `${apiBaseURL}/auth/logout`
  }

  return { currentUser, fetchCurrentUser, login, logout }
}

