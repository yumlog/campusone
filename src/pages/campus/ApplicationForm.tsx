import * as React from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Stepper } from "@/components/ui/stepper"
import { FileUpload } from "@/components/ui/file-upload"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

const STEPS = ["개인정보", "여권정보", "학력사항", "가족사항", "비상연락망", "자기소개서", "약관동의", "서류업로드"]

const NATIONALITIES = ["중국", "일본", "미국", "베트남", "몽골", "태국", "인도네시아", "필리핀", "기타"]
const COUNTRIES = ["대한민국", "중국", "일본", "미국", "베트남", "몽골", "태국", "기타"]

interface StepData {
  name: string; birthDate: string; gender: string; nationality: string; phone: string
  passportNo: string; passportIssue: string; passportExpiry: string; passportCountry: string
  school: string; graduationYear: string; major: string
  fatherName: string; fatherPhone: string; motherName: string; motherPhone: string
  emergencyName: string; emergencyPhone: string; emergencyRelation: string
  selfIntro: string
  agreeTerms: boolean; agreePrivacy: boolean
  files: File[]
}

const initialData: StepData = {
  name: "", birthDate: "", gender: "", nationality: "", phone: "",
  passportNo: "", passportIssue: "", passportExpiry: "", passportCountry: "",
  school: "", graduationYear: "", major: "",
  fatherName: "", fatherPhone: "", motherName: "", motherPhone: "",
  emergencyName: "", emergencyPhone: "", emergencyRelation: "",
  selfIntro: "",
  agreeTerms: false, agreePrivacy: false,
  files: [],
}

export default function ApplicationForm() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const courseId = searchParams.get("course") || "1"
  const isResume = searchParams.get("resume") === "true"

  const [currentStep, setCurrentStep] = React.useState(isResume ? 3 : 0)
  const [data, setData] = React.useState<StepData>(initialData)
  const [errors, setErrors] = React.useState<Partial<Record<keyof StepData, string>>>({})
  const [loading, setLoading] = React.useState(false)
  const [saving, setSaving] = React.useState(false)

  const set = (key: keyof StepData, value: string | boolean | File[]) =>
    setData((d) => ({ ...d, [key]: value }))

  const courseNames: Record<string, string> = {
    "1": "한국어 집중 과정 (초급)",
    "2": "한국어 집중 과정 (중급)",
    "3": "한국문화 탐방 프로그램",
    "4": "비즈니스 한국어 과정",
  }

  const validateStep = (step: number): boolean => {
    const e: typeof errors = {}
    if (step === 0) {
      if (!data.name.trim()) e.name = "이름을 입력해주세요."
      if (!data.birthDate) e.birthDate = "생년월일을 입력해주세요."
      if (!data.gender) e.gender = "성별을 선택해주세요."
      if (!data.nationality) e.nationality = "국적을 선택해주세요."
      if (!data.phone.trim()) e.phone = "연락처를 입력해주세요."
    } else if (step === 1) {
      if (!data.passportNo.trim()) e.passportNo = "여권번호를 입력해주세요."
      if (!data.passportIssue) e.passportIssue = "발급일을 입력해주세요."
      if (!data.passportExpiry) e.passportExpiry = "만료일을 입력해주세요."
      if (!data.passportCountry) e.passportCountry = "발급국을 선택해주세요."
    } else if (step === 2) {
      if (!data.school.trim()) e.school = "최종학교를 입력해주세요."
      if (!data.graduationYear) e.graduationYear = "졸업년도를 입력해주세요."
      if (!data.major.trim()) e.major = "전공을 입력해주세요."
    } else if (step === 5) {
      if (!data.selfIntro.trim()) e.selfIntro = "자기소개서를 입력해주세요."
      else if (data.selfIntro.length > 2000) e.selfIntro = "2000자 이내로 입력해주세요."
    } else if (step === 6) {
      if (!data.agreeTerms) e.agreeTerms = "이용약관에 동의해주세요."
      if (!data.agreePrivacy) e.agreePrivacy = "개인정보 처리방침에 동의해주세요."
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (!validateStep(currentStep)) return
    if (currentStep < STEPS.length - 1) setCurrentStep((s) => s + 1)
  }

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1)
  }

  const handleTempSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 400))
    toast.success("임시저장이 완료되었습니다.")
    setSaving(false)
  }

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    toast.success("입학신청서가 제출되었습니다.")
    navigate("/history")
    setLoading(false)
  }

  const stepContent: Record<number, React.ReactNode> = {
    0: (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>이름 (영문) <span className="text-destructive">*</span></Label>
            <Input placeholder="여권 기재 영문명" value={data.name}
              onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
            {errors.name && <p className="text-xs text-destructive font-medium">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <Label>생년월일 <span className="text-destructive">*</span></Label>
            <Input type="date" value={data.birthDate}
              onChange={(e) => set("birthDate", e.target.value)} aria-invalid={!!errors.birthDate} />
            {errors.birthDate && <p className="text-xs text-destructive font-medium">{errors.birthDate}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>성별 <span className="text-destructive">*</span></Label>
            <Select value={data.gender} onValueChange={(v) => set("gender", v)}>
              <SelectTrigger aria-invalid={!!errors.gender}><SelectValue placeholder="선택" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="M">남성</SelectItem>
                <SelectItem value="F">여성</SelectItem>
                <SelectItem value="N">무응답</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && <p className="text-xs text-destructive font-medium">{errors.gender}</p>}
          </div>
          <div className="space-y-2">
            <Label>국적 <span className="text-destructive">*</span></Label>
            <Select value={data.nationality} onValueChange={(v) => set("nationality", v)}>
              <SelectTrigger aria-invalid={!!errors.nationality}><SelectValue placeholder="국적 선택" /></SelectTrigger>
              <SelectContent>
                {NATIONALITIES.map((n) => <SelectItem key={n} value={n}>{n}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.nationality && <p className="text-xs text-destructive font-medium">{errors.nationality}</p>}
          </div>
        </div>
        <div className="space-y-2">
          <Label>연락처 <span className="text-destructive">*</span></Label>
          <Input placeholder="+82 10-0000-0000" value={data.phone}
            onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} />
          {errors.phone && <p className="text-xs text-destructive font-medium">{errors.phone}</p>}
        </div>
      </div>
    ),
    1: (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>여권번호 <span className="text-destructive">*</span></Label>
            <Input placeholder="M12345678" value={data.passportNo}
              onChange={(e) => set("passportNo", e.target.value.toUpperCase())} aria-invalid={!!errors.passportNo} />
            {errors.passportNo && <p className="text-xs text-destructive font-medium">{errors.passportNo}</p>}
          </div>
          <div className="space-y-2">
            <Label>발급국 <span className="text-destructive">*</span></Label>
            <Select value={data.passportCountry} onValueChange={(v) => set("passportCountry", v)}>
              <SelectTrigger aria-invalid={!!errors.passportCountry}><SelectValue placeholder="발급국 선택" /></SelectTrigger>
              <SelectContent>
                {COUNTRIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.passportCountry && <p className="text-xs text-destructive font-medium">{errors.passportCountry}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>발급일 <span className="text-destructive">*</span></Label>
            <Input type="date" value={data.passportIssue}
              onChange={(e) => set("passportIssue", e.target.value)} aria-invalid={!!errors.passportIssue} />
            {errors.passportIssue && <p className="text-xs text-destructive font-medium">{errors.passportIssue}</p>}
          </div>
          <div className="space-y-2">
            <Label>만료일 <span className="text-destructive">*</span></Label>
            <Input type="date" value={data.passportExpiry}
              onChange={(e) => set("passportExpiry", e.target.value)} aria-invalid={!!errors.passportExpiry} />
            {errors.passportExpiry && <p className="text-xs text-destructive font-medium">{errors.passportExpiry}</p>}
          </div>
        </div>
      </div>
    ),
    2: (
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>최종학교 <span className="text-destructive">*</span></Label>
          <Input placeholder="졸업(예정) 학교명" value={data.school}
            onChange={(e) => set("school", e.target.value)} aria-invalid={!!errors.school} />
          {errors.school && <p className="text-xs text-destructive font-medium">{errors.school}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>졸업년도 <span className="text-destructive">*</span></Label>
            <Input type="number" placeholder="2024" min="1950" max="2030" value={data.graduationYear}
              onChange={(e) => set("graduationYear", e.target.value)} aria-invalid={!!errors.graduationYear} />
            {errors.graduationYear && <p className="text-xs text-destructive font-medium">{errors.graduationYear}</p>}
          </div>
          <div className="space-y-2">
            <Label>전공 <span className="text-destructive">*</span></Label>
            <Input placeholder="전공 분야" value={data.major}
              onChange={(e) => set("major", e.target.value)} aria-invalid={!!errors.major} />
            {errors.major && <p className="text-xs text-destructive font-medium">{errors.major}</p>}
          </div>
        </div>
      </div>
    ),
    3: (
      <div className="space-y-6">
        <Alert variant="info">
          <AlertDescription>가족사항은 선택 입력 항목입니다.</AlertDescription>
        </Alert>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>부(父) 성명</Label>
            <Input placeholder="아버지 이름" value={data.fatherName}
              onChange={(e) => set("fatherName", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>부(父) 연락처</Label>
            <Input placeholder="연락처" value={data.fatherPhone}
              onChange={(e) => set("fatherPhone", e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>모(母) 성명</Label>
            <Input placeholder="어머니 이름" value={data.motherName}
              onChange={(e) => set("motherName", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>모(母) 연락처</Label>
            <Input placeholder="연락처" value={data.motherPhone}
              onChange={(e) => set("motherPhone", e.target.value)} />
          </div>
        </div>
      </div>
    ),
    4: (
      <div className="space-y-6">
        <Alert variant="info">
          <AlertDescription>비상연락망은 선택 입력 항목입니다.</AlertDescription>
        </Alert>
        <div className="space-y-2">
          <Label>비상연락 담당자 성명</Label>
          <Input placeholder="연락 담당자 이름" value={data.emergencyName}
            onChange={(e) => set("emergencyName", e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>연락처</Label>
            <Input placeholder="국내 연락처" value={data.emergencyPhone}
              onChange={(e) => set("emergencyPhone", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>관계</Label>
            <Input placeholder="부모, 친구, 지인 등" value={data.emergencyRelation}
              onChange={(e) => set("emergencyRelation", e.target.value)} />
          </div>
        </div>
      </div>
    ),
    5: (
      <div className="space-y-3">
        <div className="space-y-2">
          <Label>자기소개서 <span className="text-destructive">*</span></Label>
          <Textarea
            placeholder="지원 동기, 학습 목표, 향후 계획 등을 자유롭게 작성해주세요."
            className="min-h-60 resize-none"
            value={data.selfIntro}
            onChange={(e) => set("selfIntro", e.target.value)}
            aria-invalid={!!errors.selfIntro}
          />
          <div className="flex justify-between">
            {errors.selfIntro
              ? <p className="text-xs text-destructive font-medium">{errors.selfIntro}</p>
              : <span />}
            <span className={`text-xs font-medium ${data.selfIntro.length > 2000 ? "text-destructive" : "text-muted-foreground"}`}>
              {data.selfIntro.length} / 2000
            </span>
          </div>
        </div>
      </div>
    ),
    6: (
      <div className="space-y-6">
        <div className="rounded-sm border border-border bg-accent p-5 max-h-40 overflow-y-auto text-xs text-prose leading-relaxed">
          <p className="font-bold text-foreground mb-2 uppercase">이용약관</p>
          <p>
            CampusOne 입학포털 이용약관에 따라 제출된 정보는 입학 전형 목적으로만 사용됩니다.
            허위 정보 기재 시 입학이 취소될 수 있으며, 모든 개인정보는 「개인정보보호법」에 따라 보호됩니다.
            이 포털 서비스는 입학지원자에게 무상으로 제공되며, 서비스 이용 중 발생하는 데이터 전송 비용은 이용자 부담입니다.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox id="agreeTerms" checked={data.agreeTerms}
            onCheckedChange={(v) => set("agreeTerms", !!v)} />
          <div>
            <label htmlFor="agreeTerms" className="text-sm font-medium cursor-pointer">
              이용약관에 동의합니다. <span className="text-destructive">*</span>
            </label>
            {errors.agreeTerms && <p className="text-xs text-destructive font-medium mt-1">{errors.agreeTerms}</p>}
          </div>
        </div>

        <Separator />

        <div className="rounded-sm border border-border bg-accent p-5 max-h-40 overflow-y-auto text-xs text-prose leading-relaxed">
          <p className="font-bold text-foreground mb-2 uppercase">개인정보 처리방침</p>
          <p>
            수집 항목: 이름, 생년월일, 국적, 여권번호, 학력, 연락처. 수집 목적: 입학 전형 처리 및 합격 통보.
            보유 기간: 전형 종료 후 5년. 제3자 제공: 교육부 보고 목적 외 제공 없음.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox id="agreePrivacy" checked={data.agreePrivacy}
            onCheckedChange={(v) => set("agreePrivacy", !!v)} />
          <div>
            <label htmlFor="agreePrivacy" className="text-sm font-medium cursor-pointer">
              개인정보 처리방침에 동의합니다. <span className="text-destructive">*</span>
            </label>
            {errors.agreePrivacy && <p className="text-xs text-destructive font-medium mt-1">{errors.agreePrivacy}</p>}
          </div>
        </div>
      </div>
    ),
    7: (
      <div className="space-y-6">
        <Alert variant="info">
          <AlertDescription>
            허용 형식: PDF, JPG, PNG, DOCX, XLSX | 파일당 최대 10MB
          </AlertDescription>
        </Alert>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>제출 서류</Label>
          </div>
          <FileUpload
            value={data.files}
            onChange={(files) => set("files", files)}
          />
        </div>
        <div className="rounded-sm border border-border bg-accent p-5 text-xs text-prose space-y-1">
          <p className="font-bold text-foreground mb-2 uppercase">제출 서류 안내</p>
          <p>• 여권 사본 (필수)</p>
          <p>• 최종학교 졸업증명서 또는 재학증명서 (필수)</p>
          <p>• 성적증명서 (필수)</p>
          <p>• 어학 능력 증명서 (해당자)</p>
          <p>• 기타 특기사항 증명 서류 (선택)</p>
        </div>
      </div>
    ),
  }

  return (
    <div className="max-w-3xl mx-auto px-10 py-20">
      <div className="mb-10">
        <p className="label-eyebrow mb-2">과정접수</p>
        <h1 className="font-display text-4xl font-extrabold text-foreground uppercase tracking-tight">
          {courseNames[courseId] || "입학신청서 작성"}
        </h1>
        {isResume && (
          <p className="text-sm font-medium text-warning mt-3">임시저장된 신청서를 이어서 작성합니다.</p>
        )}
      </div>

      <Stepper steps={STEPS} currentStep={currentStep} className="mb-12" />

      <div className="rounded-lg border border-border bg-card p-10">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground uppercase">
            Step {currentStep + 1}. {STEPS[currentStep]}
          </h2>
          <div className="h-px bg-border mt-4" />
        </div>

        {stepContent[currentStep]}
      </div>

      <div className="flex items-center justify-between mt-8">
        <Button variant="ghost" onClick={handleTempSave} disabled={saving} size="sm">
          {saving ? "저장 중..." : "임시저장"}
        </Button>

        <div className="flex gap-3">
          {currentStep > 0 && (
            <Button variant="outline" onClick={handlePrev}>
              이전
            </Button>
          )}
          {currentStep < STEPS.length - 1 ? (
            <Button onClick={handleNext}>다음</Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? "제출 중..." : "신청서 제출"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
