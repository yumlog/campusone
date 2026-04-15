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
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

const NATIONALITIES = [
  "중국", "일본", "미국", "베트남", "몽골", "태국", "인도네시아",
  "필리핀", "캄보디아", "미얀마", "우즈베키스탄", "카자흐스탄",
  "러시아", "프랑스", "독일", "스페인", "브라질", "기타",
]

type FormData = {
  email: string
  password: string
  passwordConfirm: string
  name: string
  birthDate: string
  passportNo: string
  nationality: string
  contactEmail: string
  agreeTerms: boolean
}

type Errors = Partial<Record<keyof FormData, string>>

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = React.useState<FormData>({
    email: "",
    password: "",
    passwordConfirm: "",
    name: "",
    birthDate: "",
    passportNo: "",
    nationality: "",
    contactEmail: "",
    agreeTerms: false,
  })
  const [errors, setErrors] = React.useState<Errors>({})
  const [loading, setLoading] = React.useState(false)

  const set = (key: keyof FormData, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }))

  const validate = (): boolean => {
    const e: Errors = {}
    if (!form.email.trim()) e.email = "이메일을 입력해주세요."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "올바른 이메일 형식이 아닙니다."
    if (!form.password) e.password = "비밀번호를 입력해주세요."
    else if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/.test(form.password))
      e.password = "비밀번호는 영문·숫자·특수문자 조합 8자 이상이어야 합니다."
    if (!form.passwordConfirm) e.passwordConfirm = "비밀번호 확인을 입력해주세요."
    else if (form.password !== form.passwordConfirm) e.passwordConfirm = "비밀번호가 일치하지 않습니다."
    if (!form.name.trim()) e.name = "이름을 입력해주세요."
    if (!form.birthDate) e.birthDate = "생년월일을 입력해주세요."
    if (!form.passportNo.trim()) e.passportNo = "여권번호를 입력해주세요."
    if (!form.nationality) e.nationality = "국적을 선택해주세요."
    if (!form.contactEmail.trim()) e.contactEmail = "연락처(이메일)을(를) 입력해주세요."
    if (!form.agreeTerms) e.agreeTerms = "이용약관에 동의해주세요."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    toast.success("회원가입이 완료되었습니다.")
    navigate("/login")
    setLoading(false)
  }

  return (
    <AuthShell>
    <div className="max-w-2xl mx-auto px-10 py-20">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-extrabold text-foreground uppercase tracking-tight mb-3">회원가입</h1>
        <p className="text-sm font-medium text-prose">CampusOne 입학포털 이용을 위한 계정을 만들어주세요.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-10">
        {/* 계정 정보 */}
        <section>
          <h2 className="label-section mb-6 pb-4 border-b border-border">
            계정 정보
          </h2>
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email">아이디(이메일) <span className="text-destructive">*</span></Label>
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                maxLength={100}
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="text-xs text-destructive font-medium">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">비밀번호 <span className="text-destructive">*</span></Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="8자 이상, 영문+숫자+특수문자"
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                  aria-invalid={!!errors.password}
                  autoComplete="new-password"
                />
                {errors.password && <p className="text-xs text-destructive font-medium">{errors.password}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="passwordConfirm">비밀번호 확인 <span className="text-destructive">*</span></Label>
                <Input
                  id="passwordConfirm"
                  type="password"
                  placeholder="비밀번호 재입력"
                  value={form.passwordConfirm}
                  onChange={(e) => set("passwordConfirm", e.target.value)}
                  aria-invalid={!!errors.passwordConfirm}
                  autoComplete="new-password"
                />
                {errors.passwordConfirm && <p className="text-xs text-destructive font-medium">{errors.passwordConfirm}</p>}
              </div>
            </div>
          </div>
        </section>

        {/* 개인 정보 */}
        <section>
          <h2 className="label-section mb-6 pb-4 border-b border-border">
            개인 정보
          </h2>
          <div className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">이름 <span className="text-destructive">*</span></Label>
                <Input
                  id="name"
                  placeholder="성명 (여권 기재 영문명)"
                  maxLength={50}
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="text-xs text-destructive font-medium">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="birthDate">생년월일 <span className="text-destructive">*</span></Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={form.birthDate}
                  onChange={(e) => set("birthDate", e.target.value)}
                  aria-invalid={!!errors.birthDate}
                />
                {errors.birthDate && <p className="text-xs text-destructive font-medium">{errors.birthDate}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="passportNo">여권번호 <span className="text-destructive">*</span></Label>
                <Input
                  id="passportNo"
                  placeholder="M12345678"
                  maxLength={20}
                  value={form.passportNo}
                  onChange={(e) => set("passportNo", e.target.value.toUpperCase())}
                  aria-invalid={!!errors.passportNo}
                />
                {errors.passportNo && <p className="text-xs text-destructive font-medium">{errors.passportNo}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="nationality">국적 <span className="text-destructive">*</span></Label>
                <Select value={form.nationality} onValueChange={(v) => set("nationality", v)}>
                  <SelectTrigger id="nationality" aria-invalid={!!errors.nationality}>
                    <SelectValue placeholder="국적 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {NATIONALITIES.map((n) => (
                      <SelectItem key={n} value={n}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.nationality && <p className="text-xs text-destructive font-medium">{errors.nationality}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactEmail">연락처(이메일) <span className="text-destructive">*</span></Label>
              <Input
                id="contactEmail"
                type="email"
                placeholder="연락 가능한 이메일"
                value={form.contactEmail}
                onChange={(e) => set("contactEmail", e.target.value)}
                aria-invalid={!!errors.contactEmail}
              />
              {errors.contactEmail && <p className="text-xs text-destructive font-medium">{errors.contactEmail}</p>}
            </div>
          </div>
        </section>

        {/* 약관 동의 */}
        <section>
          <h2 className="label-section mb-6 pb-4 border-b border-border">
            이용약관
          </h2>
          <div className="rounded-sm border border-border bg-accent p-5 max-h-40 overflow-y-auto text-xs text-prose leading-relaxed mb-5">
            <p className="font-bold text-foreground mb-2 uppercase">개인정보 수집·이용 동의</p>
            <p>
              CampusOne 입학포털은 입학 지원 처리를 위해 아래와 같이 개인정보를 수집·이용합니다.
              수집 항목: 이름, 생년월일, 국적, 여권번호, 이메일 주소. 수집 목적: 입학 지원 접수 및 합격 통보.
              보유 기간: 입학 전형 종료 후 5년. 동의를 거부할 수 있으나, 거부 시 서비스 이용이 제한됩니다.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Checkbox
              id="agreeTerms"
              checked={form.agreeTerms}
              onCheckedChange={(v) => set("agreeTerms", !!v)}
              aria-invalid={!!errors.agreeTerms}
            />
            <div>
              <label htmlFor="agreeTerms" className="text-sm font-medium cursor-pointer">
                개인정보 수집·이용에 동의합니다. <span className="text-destructive">*</span>
              </label>
              {errors.agreeTerms && <p className="text-xs text-destructive font-medium mt-1">{errors.agreeTerms}</p>}
            </div>
          </div>
        </section>

        <Separator />

        <div className="flex gap-3 justify-end">
          <Button type="button" variant="outline" asChild>
            <Link to="/login">취소</Link>
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "처리 중..." : "가입 완료"}
          </Button>
        </div>
      </form>
    </div>
    </AuthShell>
  )
}
