import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FileUpload } from "@/components/ui/file-upload"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

interface RefundDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  applicationId: string
  courseName: string
  onConfirmed: () => void
}

type RefundType = "domestic" | "overseas"

interface FormData {
  refundType: RefundType
  bankName: string
  accountNo: string
  accountHolder: string
  swiftCode: string
  refundCountry: string
  refundReason: string
  files: File[]
}

type Errors = Partial<Record<keyof FormData, string>>

export function RefundDialog({ open, onOpenChange, courseName, onConfirmed }: RefundDialogProps) {
  const [form, setForm] = React.useState<FormData>({
    refundType: "domestic",
    bankName: "",
    accountNo: "",
    accountHolder: "",
    swiftCode: "",
    refundCountry: "",
    refundReason: "",
    files: [],
  })
  const [errors, setErrors] = React.useState<Errors>({})
  const [loading, setLoading] = React.useState(false)

  const set = (key: keyof FormData, value: string | File[]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const validate = (): boolean => {
    const e: Errors = {}
    if (!form.bankName.trim()) e.bankName = "은행명을 입력해주세요."
    if (!form.accountNo.trim()) e.accountNo = "계좌번호를 입력해주세요."
    if (!form.accountHolder.trim()) e.accountHolder = "예금주를 입력해주세요."
    if (form.refundType === "overseas") {
      if (!form.swiftCode.trim()) e.swiftCode = "SWIFT 코드를 입력해주세요."
      if (!form.refundCountry.trim()) e.refundCountry = "국가를 입력해주세요."
    }
    if (!form.refundReason.trim()) e.refundReason = "환불 사유를 입력해주세요."
    else if (form.refundReason.length > 500) e.refundReason = "500자 이내로 입력해주세요."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    toast.success("환불 신청이 완료되었습니다.")
    onOpenChange(false)
    onConfirmed()
    setLoading(false)
  }

  const handleOpenChange = (v: boolean) => {
    if (!loading) onOpenChange(v)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>환불 신청</DialogTitle>
          <DialogDescription>
            <strong className="text-foreground">{courseName}</strong> 과정의 환불을 신청합니다.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 환불 유형 */}
          <div className="space-y-3">
            <Label>환불 유형 <span className="text-destructive">*</span></Label>
            <RadioGroup
              value={form.refundType}
              onValueChange={(v) => setForm((f) => ({ ...f, refundType: v as RefundType }))}
              className="flex gap-6"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="domestic" id="r-domestic" />
                <label htmlFor="r-domestic" className="text-sm cursor-pointer">국내환불</label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="overseas" id="r-overseas" />
                <label htmlFor="r-overseas" className="text-sm cursor-pointer">해외환불</label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* 계좌 정보 */}
          <div className="space-y-4">
            <p className="label-section">계좌 정보</p>
            <div className="space-y-1.5">
              <Label>은행명 <span className="text-destructive">*</span></Label>
              <Input placeholder="은행명 입력" value={form.bankName}
                onChange={(e) => set("bankName", e.target.value)} aria-invalid={!!errors.bankName} />
              {errors.bankName && <p className="text-xs text-destructive">{errors.bankName}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>계좌번호 <span className="text-destructive">*</span></Label>
              <Input placeholder="계좌번호 입력 (하이픈 없이)" value={form.accountNo}
                onChange={(e) => set("accountNo", e.target.value)} aria-invalid={!!errors.accountNo} />
              {errors.accountNo && <p className="text-xs text-destructive">{errors.accountNo}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>예금주 <span className="text-destructive">*</span></Label>
              <Input placeholder="예금주 성명" value={form.accountHolder}
                onChange={(e) => set("accountHolder", e.target.value)} aria-invalid={!!errors.accountHolder} />
              {errors.accountHolder && <p className="text-xs text-destructive">{errors.accountHolder}</p>}
            </div>

            {form.refundType === "overseas" && (
              <>
                <div className="space-y-1.5">
                  <Label>SWIFT 코드 <span className="text-destructive">*</span></Label>
                  <Input placeholder="SWIFT/BIC 코드" value={form.swiftCode}
                    onChange={(e) => set("swiftCode", e.target.value.toUpperCase())} aria-invalid={!!errors.swiftCode} />
                  {errors.swiftCode && <p className="text-xs text-destructive">{errors.swiftCode}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label>국가 <span className="text-destructive">*</span></Label>
                  <Input placeholder="은행 소재 국가" value={form.refundCountry}
                    onChange={(e) => set("refundCountry", e.target.value)} aria-invalid={!!errors.refundCountry} />
                  {errors.refundCountry && <p className="text-xs text-destructive">{errors.refundCountry}</p>}
                </div>
              </>
            )}
          </div>

          <Separator />

          {/* 환불 사유 */}
          <div className="space-y-1.5">
            <Label>환불 사유 <span className="text-destructive">*</span></Label>
            <Textarea
              placeholder="환불 신청 사유를 상세히 기재해주세요."
              className="resize-none"
              value={form.refundReason}
              onChange={(e) => set("refundReason", e.target.value)}
              aria-invalid={!!errors.refundReason}
            />
            <div className="flex justify-between">
              {errors.refundReason
                ? <p className="text-xs text-destructive">{errors.refundReason}</p>
                : <span />}
              <span className={`text-xs ${form.refundReason.length > 500 ? "text-destructive" : "text-muted-foreground"}`}>
                {form.refundReason.length} / 500
              </span>
            </div>
          </div>

          {/* 첨부파일 */}
          <div className="space-y-1.5">
            <Label>첨부파일 <span className="text-muted-foreground text-xs">(선택)</span></Label>
            <FileUpload
              value={form.files}
              onChange={(files) => setForm((f) => ({ ...f, files }))}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              취소
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "신청 중..." : "환불 신청"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
