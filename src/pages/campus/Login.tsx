import * as React from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
          <Link to="/courses" className="flex flex-col leading-tight">
            <span className="font-display text-xl text-foreground tracking-tight">CampusOne</span>
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase">입학포털</span>
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  )
}

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [errors, setErrors] = React.useState<{ email?: string; password?: string; general?: string }>({})
  const [loading, setLoading] = React.useState(false)

  const validate = () => {
    const e: typeof errors = {}
    if (!email.trim()) e.email = "아이디(이메일)을(를) 입력해주세요."
    if (!password) e.password = "비밀번호를 입력해주세요."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 600))
    // Demo: any credentials work
    login(email)
    toast.success("로그인되었습니다.")
    navigate("/courses")
    setLoading(false)
  }

  return (
    <AuthShell>
    <div className="flex items-center justify-center px-4 py-16 min-h-[calc(100vh-4rem)]">
      <div className="w-full max-w-sm">
        <div className="mb-10">
          <h1 className="font-display text-3xl text-foreground mb-2">로그인</h1>
          <p className="text-sm text-prose">CampusOne 입학포털에 오신 것을 환영합니다.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="email">아이디(이메일)</Label>
            <Input
              id="email"
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              autoComplete="email"
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">비밀번호</Label>
            <Input
              id="password"
              type="password"
              placeholder="비밀번호 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
              autoComplete="current-password"
            />
            {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
          </div>

          {errors.general && (
            <p className="text-sm text-destructive border border-error-border bg-error-muted px-4 py-3">
              {errors.general}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "로그인 중..." : "로그인"}
          </Button>
        </form>

        <Separator className="my-8" />

        <div className="flex justify-center gap-6 text-sm text-prose">
          <Link to="/register" className="hover:text-foreground transition-colors">
            회원가입
          </Link>
          <span className="text-border">|</span>
          <Link to="/reset-password" className="hover:text-foreground transition-colors">
            비밀번호 재설정
          </Link>
        </div>
      </div>
    </div>
    </AuthShell>
  )
}
