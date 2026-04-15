import * as React from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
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
      {/* Header — JINRO nav: dark bg, no border-radius */}
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="max-w-330 mx-auto px-10 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link to="/courses" className="flex items-center gap-2">
            <span className="font-display text-xl font-bold text-foreground uppercase tracking-tight">CampusOne</span>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">입학포털</span>
          </Link>

          {/* Center nav */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors rounded-[200px]",
                  location.pathname.startsWith(item.href)
                    ? "text-foreground bg-muted"
                    : "text-prose hover:text-lime"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: language + auth */}
          <div className="flex items-center gap-4">
            {/* Language toggle */}
            <div className="flex items-center gap-1 text-xs font-semibold text-muted-foreground uppercase">
              {(["KO", "EN", "ZH"] as Lang[]).map((l, i) => (
                <React.Fragment key={l}>
                  {i > 0 && <span className="text-border">|</span>}
                  <button
                    onClick={() => setLang(l)}
                    className={cn(
                      "px-1.5 py-0.5 transition-colors",
                      lang === l ? "text-lime" : "hover:text-foreground"
                    )}
                  >
                    {l}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <div className="w-px h-4 bg-border" />

            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-prose">{userName}</span>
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

      {/* Footer — JINRO dark */}
      <footer className="border-t border-border mt-20">
        <div className="max-w-330 mx-auto px-10 py-10 text-sm text-muted-foreground flex items-center justify-between">
          <span className="font-display font-bold text-foreground uppercase">CampusOne</span>
          <span className="text-xs">&copy; 2026 CampusOne. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

export { PortalLayout, LangProvider, useLang }
