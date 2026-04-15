import * as React from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CancelDialog } from "@/components/campus/CancelDialog"
import { RefundDialog } from "@/components/campus/RefundDialog"
import { ArrowLeftIcon, CheckCircle2Icon, CircleIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type ApplicationStatus = "접수" | "서류검토중" | "서류합격" | "면접합격" | "최종합격" | "등록대기" | "납부완료" | "등록취소"

const MOCK_DETAILS: Record<string, {
  id: string; courseName: string; appliedAt: string; status: ApplicationStatus
  name: string; email: string; nationality: string; phone: string
  passportNo: string; school: string; major: string
}> = {
  "1": {
    id: "1", courseName: "한국어 집중 과정 (초급)", appliedAt: "2026-04-05", status: "접수",
    name: "ZHANG WEI", email: "zhangwei@example.com", nationality: "중국", phone: "+86 139-0000-0000",
    passportNo: "E12345678", school: "北京大学", major: "중어중문학",
  },
  "2": {
    id: "2", courseName: "한국어 집중 과정 (중급)", appliedAt: "2026-03-20", status: "서류합격",
    name: "NGUYEN VAN AN", email: "nguyen@example.com", nationality: "베트남", phone: "+84 90-000-0000",
    passportNo: "B98765432", school: "Ho Chi Minh University", major: "경영학",
  },
  "6": {
    id: "6", courseName: "한국어 집중 과정 (중급) — 2기", appliedAt: "2026-01-10", status: "면접합격",
    name: "NGUYEN VAN AN", email: "nguyen@example.com", nationality: "베트남", phone: "+84 90-000-0000",
    passportNo: "B98765432", school: "Ho Chi Minh University", major: "경영학",
  },
  "3": {
    id: "3", courseName: "한국문화 탐방 프로그램", appliedAt: "2026-03-01", status: "납부완료",
    name: "YAMADA TARO", email: "yamada@example.com", nationality: "일본", phone: "+81 80-0000-0000",
    passportNo: "TK1234567", school: "東京大学", major: "인문학",
  },
}

const PROGRESS_STEPS = ["접수", "서류합격", "면접합격", "최종합격"]

function getProgressIndex(status: ApplicationStatus): number {
  if (status === "접수" || status === "서류검토중") return 0
  if (status === "서류합격") return 1
  if (status === "면접합격") return 2
  if (status === "최종합격" || status === "등록대기" || status === "납부완료") return 3
  return -1
}

const STATUS_VARIANTS: Record<ApplicationStatus, "default" | "secondary" | "success" | "warning" | "error" | "info" | "outline"> = {
  접수: "info",
  서류검토중: "info",
  서류합격: "success",
  면접합격: "success",
  최종합격: "success",
  등록대기: "warning",
  납부완료: "default",
  등록취소: "secondary",
}

function ReadField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <dt className="label-eyebrow">{label}</dt>
      <dd className="text-sm font-medium text-foreground py-3 border-b border-border">{value || "—"}</dd>
    </div>
  )
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`
}

export default function HistoryDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [cancelOpen, setCancelOpen] = React.useState(false)
  const [refundOpen, setRefundOpen] = React.useState(false)

  const app = id ? MOCK_DETAILS[id] : null

  if (!app) {
    return (
      <div className="max-w-3xl mx-auto px-10 py-24 text-center">
        <p className="text-prose font-medium text-lg">신청 내역을 찾을 수 없습니다.</p>
        <Button variant="outline" className="mt-6" onClick={() => navigate("/history")}>
          목록으로 돌아가기
        </Button>
      </div>
    )
  }

  const progressIdx = getProgressIndex(app.status)
  const isCancelled = app.status === "등록취소"
  const canEdit = !["서류합격", "면접합격", "최종합격", "등록대기", "납부완료", "등록취소"].includes(app.status)

  return (
    <div className="max-w-3xl mx-auto px-10 py-20">
      {/* Back */}
      <button
        onClick={() => navigate("/history")}
        className="flex items-center gap-2 text-sm font-semibold text-prose hover:text-lime transition-colors mb-8 uppercase"
      >
        <ArrowLeftIcon className="size-4" />
        신청내역 목록
      </button>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-10">
        <div>
          <p className="label-eyebrow mb-2">신청내역 상세</p>
          <h1 className="font-display text-4xl font-extrabold text-foreground uppercase tracking-tight">{app.courseName}</h1>
          <p className="text-sm font-medium text-prose mt-2">접수일: {formatDate(app.appliedAt)}</p>
        </div>
        <Badge variant={STATUS_VARIANTS[app.status]} className="mt-1">{app.status}</Badge>
      </div>

      {/* Progress steps */}
      {!isCancelled ? (
        <div className="rounded-lg border border-border bg-card p-8 mb-10">
          <p className="label-section mb-6">진행 현황</p>
          <div className="flex items-center">
            {PROGRESS_STEPS.map((step, index) => {
              const isCompleted = index < progressIdx
              const isCurrent = index === progressIdx

              return (
                <div key={step} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-2">
                    <div className={cn(
                      "flex size-10 items-center justify-center rounded-full",
                      isCompleted && "text-lime bg-lime/10",
                      isCurrent && "text-foreground bg-foreground/10",
                      !isCompleted && !isCurrent && "text-muted-foreground"
                    )}>
                      {isCompleted ? (
                        <CheckCircle2Icon className="size-10" />
                      ) : (
                        <CircleIcon className={cn("size-10", isCurrent && "fill-foreground/10")} />
                      )}
                    </div>
                    <span className={cn(
                      "text-xs font-bold uppercase text-center",
                      isCurrent && "text-foreground",
                      !isCurrent && "text-muted-foreground"
                    )}>
                      {step}
                    </span>
                  </div>
                  {index < PROGRESS_STEPS.length - 1 && (
                    <div className={cn(
                      "flex-1 h-px mx-3 mb-6",
                      isCompleted ? "bg-lime" : "bg-border"
                    )} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-sm border border-error-border bg-error-muted px-6 py-5 mb-10 text-sm font-bold text-destructive uppercase">
          이 신청은 취소되었습니다.
        </div>
      )}

      {/* Application content (readonly) */}
      <div className="rounded-lg border border-border bg-card p-8 mb-8">
        <p className="label-section mb-6">신청서 내용</p>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-5">
          <ReadField label="이름" value={app.name} />
          <ReadField label="이메일" value={app.email} />
          <ReadField label="국적" value={app.nationality} />
          <ReadField label="연락처" value={app.phone} />
          <ReadField label="여권번호" value={app.passportNo} />
          <ReadField label="최종학교" value={app.school} />
          <ReadField label="전공" value={app.major} />
        </dl>
      </div>

      <Separator className="mb-8" />

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 justify-end">
        {canEdit && (
          <Button variant="outline" onClick={() => navigate(`/apply?course=1`)}>
            수정하기
          </Button>
        )}
        {(app.status === "접수" || app.status === "서류검토중") && (
          <Button variant="destructive" onClick={() => setCancelOpen(true)}>
            신청취소
          </Button>
        )}
        {(app.status === "면접합격" || app.status === "최종합격") && (
          <Button variant="outline" onClick={() => navigate(`/history/${app.id}/acceptance`)}>
            합격통지서 출력
          </Button>
        )}
        {app.status === "등록대기" && (
          <Button variant="outline" onClick={() => navigate(`/history/${app.id}/payment`)}>
            납부고지서 출력
          </Button>
        )}
        {app.status === "납부완료" && (
          <>
            <Button variant="outline" onClick={() => navigate(`/history/${app.id}/payment`)}>
              납부영수증 출력
            </Button>
            <Button onClick={() => setRefundOpen(true)}>
              환불신청
            </Button>
          </>
        )}
      </div>

      <CancelDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        applicationId={app.id}
        courseName={app.courseName}
        onConfirmed={() => navigate("/history")}
      />
      <RefundDialog
        open={refundOpen}
        onOpenChange={setRefundOpen}
        applicationId={app.id}
        courseName={app.courseName}
        onConfirmed={() => navigate("/history")}
      />
    </div>
  )
}
