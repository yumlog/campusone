import * as React from "react"

interface AuthContextType {
  isLoggedIn: boolean
  userName: string | null
  login: (email: string, name?: string) => void
  logout: () => void
}

const AuthContext = React.createContext<AuthContextType | null>(null)

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)
  const [userName, setUserName] = React.useState<string | null>(null)

  const login = (email: string, name?: string) => {
    setIsLoggedIn(true)
    setUserName(name || email.split("@")[0])
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUserName(null)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}

export { AuthProvider, useAuth }
