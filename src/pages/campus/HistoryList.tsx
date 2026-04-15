import * as React from "react"
import { useNavigate } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { CancelDialog } from "@/components/campus/CancelDialog"
import { RefundDialog } from "@/components/campus/RefundDialog"
import { ClipboardListIcon } from "lucide-react"

type ApplicationStatus =
  | "임시저장"
  | "접수"
  | "서류검토중"
  | "서류합격"
  | "면접합격"
  | "최종합격"
  | "등록대기"
  | "납부완료"
  | "등록취소"

interface Application {
  id: string
  courseName: string
  appliedAt: string
  status: ApplicationStatus
}

const MOCK_APPLICATIONS: Application[] = [
  { id: "1", courseName: "한국어 집중 과정 (초급)", appliedAt: "2026-04-05", status: "접수" },
  { id: "2", courseName: "한국어 집중 과정 (중급)", appliedAt: "2026-03-20", status: "서류합격" },
  { id: "6", courseName: "한국어 집중 과정 (중급) — 2기", appliedAt: "2026-01-10", status: "면접합격" },
  { id: "3", courseName: "한국문화 탐방 프로그램", appliedAt: "2026-03-01", status: "납부완료" },
  { id: "4", courseName: "비즈니스 한국어 과정", appliedAt: "2026-02-15", status: "임시저장" },
  { id: "5", courseName: "한국어 집중 과정 (고급)", appliedAt: "2025-09-10", status: "등록취소" },
]

const STATUS_VARIANTS: Record<ApplicationStatus, "default" | "secondary" | "success" | "warning" | "error" | "info" | "outline"> = {
  임시저장: "outline",
  접수: "info",
  서류검토중: "info",
  서류합격: "success",
  면접합격: "success",
  최종합격: "success",
  등록대기: "warning",
  납부완료: "default",
  등록취소: "secondary",
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`
}

export default function HistoryList() {
  const navigate = useNavigate()
  const [loading, setLoading] = React.useState(true)
  const [applications, setApplications] = React.useState<Application[]>([])
  const [cancelTarget, setCancelTarget] = React.useState<Application | null>(null)
  const [refundTarget, setRefundTarget] = React.useState<Application | null>(null)

  React.useEffect(() => {
    const t = setTimeout(() => {
      setApplications(MOCK_APPLICATIONS)
      setLoading(false)
    }, 600)
    return () => clearTimeout(t)
  }, [])

  const handleCancelConfirmed = () => {
    setApplications((apps) =>
      apps.map((a) => (a.id === cancelTarget?.id ? { ...a, status: "등록취소" as ApplicationStatus } : a))
    )
    setCancelTarget(null)
  }

  const handleRefundConfirmed = () => {
    setRefundTarget(null)
  }

  return (
    <div className="max-w-330 mx-auto px-10 py-20">
      <div className="mb-12">
        <h1 className="font-display text-5xl font-extrabold text-foreground uppercase tracking-tight mb-4">신청내역</h1>
        <p className="text-base font-medium text-prose">본인이 신청한 과정의 현황을 확인하세요.</p>
      </div>

      {loading ? (
        <div className="rounded-lg border border-border divide-y divide-border">
          {[1, 2, 3].map((i) => (
            <div key={i} className="px-6 py-5 flex items-center gap-4">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-4 w-24 ml-auto" />
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-10 w-24" />
            </div>
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="text-center py-24 rounded-lg bg-card flex flex-col items-center gap-4">
          <ClipboardListIcon className="size-14 text-muted-foreground" />
          <p className="text-prose font-medium text-lg">신청한 과정이 없습니다.</p>
          <Button variant="outline" onClick={() => navigate("/courses")}>
            교육과정 보기
          </Button>
        </div>
      ) : (
        <>
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="grid grid-cols-[1fr_120px_104px_176px] px-6 py-4 bg-muted label-section">
              <span>과정명</span>
              <span>접수일</span>
              <span>상태</span>
              <span>액션</span>
            </div>
            <div className="divide-y divide-border">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="grid grid-cols-[1fr_120px_104px_176px] px-6 py-5 items-center hover:bg-muted/40 transition-colors cursor-pointer"
                  onClick={() => navigate(`/history/${app.id}`)}
                >
                  <div>
                    <p className="text-sm font-bold text-foreground">{app.courseName}</p>
                  </div>
                  <span className="text-sm font-medium text-prose">{formatDate(app.appliedAt)}</span>
                  <Badge variant={STATUS_VARIANTS[app.status]}>{app.status}</Badge>
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    {(app.status === "접수" || app.status === "서류검토중") && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setCancelTarget(app)}
                      >
                        신청취소
                      </Button>
                    )}
                    {app.status === "임시저장" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/apply?course=1&resume=true`)}
                      >
                        이어쓰기
                      </Button>
                    )}
                    {app.status === "납부완료" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setRefundTarget(app)}
                      >
                        환불신청
                      </Button>
                    )}
                    {(app.status === "면접합격" || app.status === "최종합격") && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/history/${app.id}/acceptance`)}
                      >
                        합격통지서
                      </Button>
                    )}
                    {(app.status === "등록대기" || app.status === "납부완료") && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/history/${app.id}/payment`)}
                      >
                        {app.status === "납부완료" ? "납부영수증" : "납부고지서"}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {cancelTarget && (
        <CancelDialog
          open={!!cancelTarget}
          onOpenChange={(v) => !v && setCancelTarget(null)}
          applicationId={cancelTarget.id}
          courseName={cancelTarget.courseName}
          onConfirmed={handleCancelConfirmed}
        />
      )}

      {refundTarget && (
        <RefundDialog
          open={!!refundTarget}
          onOpenChange={(v) => !v && setRefundTarget(null)}
          applicationId={refundTarget.id}
          courseName={refundTarget.courseName}
          onConfirmed={handleRefundConfirmed}
        />
      )}
    </div>
  )
}
