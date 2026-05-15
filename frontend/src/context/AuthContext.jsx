import { useEffect, useMemo, useState } from 'react'
import { getProfile, login as loginRequest, signup as signupRequest } from '../services/auth.js'
import { AuthContext } from './auth-context.js'

const TOKEN_KEY = 'task_manager_token'
const USER_KEY = 'task_manager_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [busy, setBusy] = useState(false)
  const [booting, setBooting] = useState(() => !!localStorage.getItem(TOKEN_KEY))

  useEffect(() => {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
    else localStorage.removeItem(USER_KEY)
  }, [user])

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return

    let cancelled = false
    getProfile()
      .then((profile) => {
        if (!cancelled) setUser(profile)
      })
      .catch(() => {
        if (!cancelled) {
          setToken(null)
          setUser(null)
        }
      })
      .finally(() => {
        if (!cancelled) setBooting(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const login = async (email, password) => {
    setBusy(true)
    try {
      const { token: nextToken, user: nextUser } = await loginRequest(email, password)
      setToken(nextToken)
      setUser(nextUser)
    } finally {
      setBusy(false)
    }
  }

  const signup = async (name, email, password) => {
    setBusy(true)
    try {
      const { token: nextToken, user: nextUser } = await signupRequest(name, email, password)
      setToken(nextToken)
      setUser(nextUser)
    } finally {
      setBusy(false)
    }
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading: busy || booting,
      login,
      signup,
      logout,
    }),
    [user, token, busy, booting],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
