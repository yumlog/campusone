import * as React from "react"
import { Link, useNavigate } from "react-router-dom"

function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="max-w-330 mx-auto px-10 h-14 flex items-center">
          <Link to="/courses" className="flex items-center gap-2">
            <span className="font-display text-xl font-bold text-foreground uppercase tracking-tight">CampusOne</span>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">입학포털</span>
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  )
}
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2Icon, MailIcon, PhoneIcon, ShieldIcon, HelpCircleIcon } from "lucide-react"
import { toast } from "sonner"

export default function ResetPassword() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  const [emailLink, setEmailLink] = React.useState("")
  const [emailLinkError, setEmailLinkError] = React.useState("")

  const [tab2, setTab2] = React.useState({ email: "", name: "", birthDate: "" })
  const [tab2Errors, setTab2Errors] = React.useState<Partial<typeof tab2>>({})
  const [tab2Step, setTab2Step] = React.useState<"verify" | "reset">("verify")
  const [tab2Pw, setTab2Pw] = React.useState({ password: "", confirm: "" })
  const [tab2PwErrors, setTab2PwErrors] = React.useState<typeof tab2Pw>({ password: "", confirm: "" })

  const [tab3, setTab3] = React.useState({ passportNo: "", name: "", birthDate: "" })
  const [tab3Errors, setTab3Errors] = React.useState<Partial<typeof tab3>>({})
  const [tab3Step, setTab3Step] = React.useState<"verify" | "reset">("verify")
  const [tab3Pw, setTab3Pw] = React.useState({ password: "", confirm: "" })
  const [tab3PwErrors, setTab3PwErrors] = React.useState<typeof tab3Pw>({ password: "", confirm: "" })

  const pwPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/

  const handleEmailLink = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!emailLink.trim()) { setEmailLinkError("이메일을 입력해주세요."); return }
    setEmailLinkError("")
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    setSubmitted("이메일")
    setLoading(false)
  }

  const handleTab2Verify = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e: Partial<typeof tab2> = {}
    if (!tab2.email.trim()) e.email = "이메일을 입력해주세요."
    if (!tab2.name.trim()) e.name = "이름을 입력해주세요."
    if (!tab2.birthDate) e.birthDate = "생년월일을 입력해주세요."
    setTab2Errors(e)
    if (Object.keys(e).length > 0) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    setTab2Step("reset")
    setLoading(false)
  }

  const handleTab2Reset = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = { password: "", confirm: "" }
    if (!tab2Pw.password) e.password = "비밀번호를 입력해주세요."
    else if (!pwPattern.test(tab2Pw.password)) e.password = "비밀번호는 영문·숫자·특수문자 조합 8자 이상이어야 합니다."
    if (tab2Pw.password !== tab2Pw.confirm) e.confirm = "비밀번호가 일치하지 않습니다."
    setTab2PwErrors(e)
    if (e.password || e.confirm) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    toast.success("비밀번호가 재설정되었습니다.")
    navigate("/login")
    setLoading(false)
  }

  const handleTab3Verify = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e: Partial<typeof tab3> = {}
    if (!tab3.passportNo.trim()) e.passportNo = "여권번호를 입력해주세요."
    if (!tab3.name.trim()) e.name = "이름을 입력해주세요."
    if (!tab3.birthDate) e.birthDate = "생년월일을 입력해주세요."
    setTab3Errors(e)
    if (Object.keys(e).length > 0) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    setTab3Step("reset")
    setLoading(false)
  }

  const handleTab3Reset = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = { password: "", confirm: "" }
    if (!tab3Pw.password) e.password = "비밀번호를 입력해주세요."
    else if (!pwPattern.test(tab3Pw.password)) e.password = "비밀번호는 영문·숫자·특수문자 조합 8자 이상이어야 합니다."
    if (tab3Pw.password !== tab3Pw.confirm) e.confirm = "비밀번호가 일치하지 않습니다."
    setTab3PwErrors(e)
    if (e.password || e.confirm) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    toast.success("비밀번호가 재설정되었습니다.")
    navigate("/login")
    setLoading(false)
  }

  if (submitted) {
    return (
      <AuthShell>
      <div className="flex items-center justify-center px-4 py-20 min-h-[calc(100vh-3.5rem)]">
        <div className="w-full max-w-sm text-center space-y-6">
          <CheckCircle2Icon className="size-14 text-success mx-auto" />
          <div>
            <h2 className="font-display text-2xl font-extrabold text-foreground uppercase mb-3">이메일을 확인해주세요</h2>
            <p className="text-sm font-medium text-prose">
              입력하신 이메일 주소로 비밀번호 재설정 링크를 발송했습니다.
              <br />
              이메일을 확인하여 링크를 클릭해주세요.
            </p>
          </div>
          <Button variant="outline" asChild className="w-full">
            <Link to="/login">로그인으로 돌아가기</Link>
          </Button>
        </div>
      </div>
      </AuthShell>
    )
  }

  const PasswordResetForm = ({
    pw,
    setPw,
    pwErrors,
    onSubmit,
  }: {
    pw: { password: string; confirm: string }
    setPw: React.Dispatch<React.SetStateAction<{ password: string; confirm: string }>>
    pwErrors: { password: string; confirm: string }
    onSubmit: (ev: React.FormEvent) => void
  }) => (
    <form onSubmit={onSubmit} className="space-y-6 mt-6">
      <Alert variant="info">
        <AlertDescription>본인 확인이 완료되었습니다. 새 비밀번호를 설정해주세요.</AlertDescription>
      </Alert>
      <div className="space-y-2">
        <Label htmlFor="new-pw">새 비밀번호</Label>
        <Input
          id="new-pw"
          type="password"
          placeholder="8자 이상, 영문+숫자+특수문자"
          value={pw.password}
          onChange={(e) => setPw((p) => ({ ...p, password: e.target.value }))}
          aria-invalid={!!pwErrors.password}
          autoComplete="new-password"
        />
        {pwErrors.password && <p className="text-xs text-destructive font-medium">{pwErrors.password}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="new-pw-confirm">새 비밀번호 확인</Label>
        <Input
          id="new-pw-confirm"
          type="password"
          placeholder="비밀번호 재입력"
          value={pw.confirm}
          onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
          aria-invalid={!!pwErrors.confirm}
          autoComplete="new-password"
        />
        {pwErrors.confirm && <p className="text-xs text-destructive font-medium">{pwErrors.confirm}</p>}
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "처리 중..." : "비밀번호 변경"}
      </Button>
    </form>
  )

  return (
    <AuthShell>
    <div className="flex items-center justify-center px-4 py-20 min-h-[calc(100vh-3.5rem)]">
      <div className="w-full max-w-md">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-extrabold text-foreground uppercase tracking-tight mb-3">비밀번호 재설정</h1>
          <p className="text-sm font-medium text-prose">본인 확인 방법을 선택하여 비밀번호를 재설정하세요.</p>
        </div>

        <Tabs defaultValue="email-link">
          <TabsList className="grid grid-cols-4 w-full mb-8">
            <TabsTrigger value="email-link" className="flex flex-col gap-1 h-auto py-3">
              <MailIcon className="size-4" />
              <span className="text-[11px]">이메일</span>
            </TabsTrigger>
            <TabsTrigger value="email-verify" className="flex flex-col gap-1 h-auto py-3">
              <PhoneIcon className="size-4" />
              <span className="text-[11px]">이메일 인증</span>
            </TabsTrigger>
            <TabsTrigger value="passport-verify" className="flex flex-col gap-1 h-auto py-3">
              <ShieldIcon className="size-4" />
              <span className="text-[11px]">여권 인증</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex flex-col gap-1 h-auto py-3">
              <HelpCircleIcon className="size-4" />
              <span className="text-[11px]">문의</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="email-link">
            <p className="text-sm font-medium text-prose mb-6">
              가입 시 사용한 이메일 주소를 입력하면 재설정 링크를 발송합니다.
            </p>
            <form onSubmit={handleEmailLink} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email-link-input">이메일</Label>
                <Input
                  id="email-link-input"
                  type="email"
                  placeholder="가입 시 사용한 이메일"
                  value={emailLink}
                  onChange={(e) => setEmailLink(e.target.value)}
                  aria-invalid={!!emailLinkError}
                />
                {emailLinkError && <p className="text-xs text-destructive font-medium">{emailLinkError}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "발송 중..." : "재설정 링크 발송"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="email-verify">
            <p className="text-sm font-medium text-prose mb-6">
              이메일, 이름, 생년월일로 본인을 확인한 후 즉시 재설정합니다.
            </p>
            {tab2Step === "verify" ? (
              <form onSubmit={handleTab2Verify} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="t2-email">이메일</Label>
                  <Input
                    id="t2-email"
                    type="email"
                    value={tab2.email}
                    onChange={(e) => setTab2((v) => ({ ...v, email: e.target.value }))}
                    aria-invalid={!!tab2Errors.email}
                  />
                  {tab2Errors.email && <p className="text-xs text-destructive font-medium">{tab2Errors.email}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="t2-name">이름</Label>
                  <Input
                    id="t2-name"
                    value={tab2.name}
                    onChange={(e) => setTab2((v) => ({ ...v, name: e.target.value }))}
                    aria-invalid={!!tab2Errors.name}
                  />
                  {tab2Errors.name && <p className="text-xs text-destructive font-medium">{tab2Errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="t2-birth">생년월일</Label>
                  <Input
                    id="t2-birth"
                    type="date"
                    value={tab2.birthDate}
                    onChange={(e) => setTab2((v) => ({ ...v, birthDate: e.target.value }))}
                    aria-invalid={!!tab2Errors.birthDate}
                  />
                  {tab2Errors.birthDate && <p className="text-xs text-destructive font-medium">{tab2Errors.birthDate}</p>}
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "확인 중..." : "본인 확인"}
                </Button>
              </form>
            ) : (
              <PasswordResetForm
                pw={tab2Pw}
                setPw={setTab2Pw}
                pwErrors={tab2PwErrors}
                onSubmit={handleTab2Reset}
              />
            )}
          </TabsContent>

          <TabsContent value="passport-verify">
            <p className="text-sm font-medium text-prose mb-6">
              여권번호, 이름, 생년월일로 본인을 확인한 후 즉시 재설정합니다.
            </p>
            {tab3Step === "verify" ? (
              <form onSubmit={handleTab3Verify} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="t3-passport">여권번호</Label>
                  <Input
                    id="t3-passport"
                    placeholder="M12345678"
                    value={tab3.passportNo}
                    onChange={(e) => setTab3((v) => ({ ...v, passportNo: e.target.value.toUpperCase() }))}
                    aria-invalid={!!tab3Errors.passportNo}
                  />
                  {tab3Errors.passportNo && <p className="text-xs text-destructive font-medium">{tab3Errors.passportNo}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="t3-name">이름</Label>
                  <Input
                    id="t3-name"
                    value={tab3.name}
                    onChange={(e) => setTab3((v) => ({ ...v, name: e.target.value }))}
                    aria-invalid={!!tab3Errors.name}
                  />
                  {tab3Errors.name && <p className="text-xs text-destructive font-medium">{tab3Errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="t3-birth">생년월일</Label>
                  <Input
                    id="t3-birth"
                    type="date"
                    value={tab3.birthDate}
                    onChange={(e) => setTab3((v) => ({ ...v, birthDate: e.target.value }))}
                    aria-invalid={!!tab3Errors.birthDate}
                  />
                  {tab3Errors.birthDate && <p className="text-xs text-destructive font-medium">{tab3Errors.birthDate}</p>}
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "확인 중..." : "본인 확인"}
                </Button>
              </form>
            ) : (
              <PasswordResetForm
                pw={tab3Pw}
                setPw={setTab3Pw}
                pwErrors={tab3PwErrors}
                onSubmit={handleTab3Reset}
              />
            )}
          </TabsContent>

          <TabsContent value="contact">
            <div className="space-y-6">
              <Alert variant="info">
                <AlertDescription>
                  위의 방법으로 재설정이 어려운 경우, 국제교류처에 직접 문의하시기 바랍니다.
                </AlertDescription>
              </Alert>
              <div className="rounded-lg border border-border bg-accent p-6 space-y-4 text-sm">
                <div>
                  <p className="label-section mb-3">국제교류처</p>
                  <div className="space-y-2 text-prose font-medium">
                    <p>이메일: international@campus.ac.kr</p>
                    <p>전화: 02-0000-0000</p>
                    <p>운영시간: 평일 09:00 – 17:00 (점심 12:00 – 13:00)</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-10 text-center">
          <Link to="/login" className="text-sm font-semibold text-prose hover:text-lime transition-colors uppercase">
            로그인으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
    </AuthShell>
  )
}
