import * as React from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type Lang = "KO" | "EN" | "ZH"

const LangContext = React.createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "KO",
  setLang: () => {},
})

function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = React.useState<Lang>("KO")
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

function useLang() {
  return React.useContext(LangContext)
}

function PortalLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, userName, logout } = useAuth()
  const { lang, setLang } = useLang()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const navItems = [
    { href: "/courses", label: "교육과정" },
    ...(isLoggedIn ? [{ href: "/history", label: "신청내역" }] : []),
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/courses" className="flex flex-col leading-tight">
            <span className="font-display text-xl text-foreground tracking-tight">CampusOne</span>
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase">입학포털</span>
          </Link>

          {/* Center nav */}
          <nav className="flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "text-sm transition-colors",
                  location.pathname.startsWith(item.href)
                    ? "text-foreground font-medium"
                    : "text-prose hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: language + auth */}
          <div className="flex items-center gap-4">
            {/* Language toggle — AP.CM.00.00 */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {(["KO", "EN", "ZH"] as Lang[]).map((l, i) => (
                <React.Fragment key={l}>
                  {i > 0 && <span className="text-border">|</span>}
                  <button
                    onClick={() => setLang(l)}
                    className={cn(
                      "px-1 py-0.5 transition-colors",
                      lang === l ? "text-foreground font-medium" : "hover:text-foreground"
                    )}
                  >
                    {l}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <Separator orientation="vertical" className="h-4" />

            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-prose">{userName}</span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  로그아웃
                </Button>
              </div>
            ) : (
              <Button size="sm" asChild>
                <Link to="/login">로그인</Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-muted-foreground flex items-center justify-between">
          <span className="font-display text-sm text-foreground">CampusOne</span>
          <span>© 2026 CampusOne. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

export { PortalLayout, LangProvider, useLang }
