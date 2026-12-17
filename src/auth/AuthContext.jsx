import { createContext, useContext, useEffect, useState } from 'react'
import { ROLES, ROLE_META } from './roles'

const SESSION_KEY = 'sp-hrms-session'
const AuthContext = createContext(null)

export function AuthProvider({ users, children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem('sp-hrms-session')
      if (!raw) return null
      const parsed = JSON.parse(raw)
      if (!parsed || !parsed.email || !parsed.role) return null
      return parsed
    } catch {
      return null
    }
  })

  // Keep session user details synced if UserManagement updates role/department/active status
  useEffect(() => {
    if (!currentUser || !Array.isArray(users)) return
    const matched = users.find(
      u => u.id === currentUser.id || u.email.toLowerCase() === currentUser.email.toLowerCase()
    )
    if (matched) {
      if (!matched.active) {
        localStorage.removeItem(SESSION_KEY)
        sessionStorage.removeItem('sp-hrms-session')
        setCurrentUser(null)
        return
      }
      const updatedSession = {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        role: matched.role,
        departmentId: matched.departmentId ?? null,
        employeeId: matched.employeeId ?? null,
        active: matched.active
      }
      if (JSON.stringify(updatedSession) !== JSON.stringify(currentUser)) {
        setCurrentUser(updatedSession)
        localStorage.setItem(SESSION_KEY, JSON.stringify(updatedSession))
      }
    }
  }, [users, currentUser])

  const login = (email, password) => {
    const cleanEmail = String(email || '').trim().toLowerCase()
    const cleanPassword = String(password || '')
    const account = (users || []).find(u => u.email.toLowerCase() === cleanEmail)

    if (!account) {
      return {
        ok: false,
        error: 'Invalid demo credentials. Please check your email and password or select one of the 5 demo accounts.'
      }
    }

    if (account.password !== cleanPassword) {
      return {
        ok: false,
        error: 'Incorrect password for this demo account. Use demo123 or the account password.'
      }
    }

    if (!account.active) {
      return {
        ok: false,
        error: 'Access Denied: This demo user account is deactivated. Contact Super Admin to reactivate it.'
      }
    }

    if (!ROLE_META[account.role]) {
      return {
        ok: false,
        error: 'Access Denied: Unrecognized role assigned to this account.'
      }
    }

    const sessionUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      departmentId: account.departmentId ?? null,
      employeeId: account.employeeId ?? null,
      active: account.active
    }

    setCurrentUser(sessionUser)
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
    return { ok: true, user: sessionUser }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem('sp-hrms-session')
    sessionStorage.removeItem('sp-hrms-login')
  }

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        isAuthenticated: Boolean(currentUser),
        role: currentUser?.role || ROLES.EMPLOYEE,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
