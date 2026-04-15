import { useNavigate, useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ArrowLeftIcon, PrinterIcon } from "lucide-react"

const MOCK_DETAILS: Record<string, {
  docNo: string; name: string; nationality: string; birthDate: string
  passportNo: string; courseName: string; classStart: string; classEnd: string
  issuedAt: string
}> = {
  "6": {
    docNo: "2026-ACC-000058",
    name: "NGUYEN VAN AN",
    nationality: "베트남",
    birthDate: "1998-03-15",
    passportNo: "B98765432",
    courseName: "한국어 집중 과정 (중급) — 2기",
    classStart: "2026-03-01",
    classEnd: "2026-05-31",
    issuedAt: "2026-04-13",
  },
  "2": {
    docNo: "2026-ACC-000042",
    name: "NGUYEN VAN AN",
    nationality: "베트남",
    birthDate: "1998-03-15",
    passportNo: "B98765432",
    courseName: "한국어 집중 과정 (중급)",
    classStart: "2026-05-15",
    classEnd: "2026-08-15",
    issuedAt: "2026-04-10",
  },
  "3": {
    docNo: "2026-ACC-000038",
    name: "YAMADA TARO",
    nationality: "일본",
    birthDate: "1995-07-22",
    passportNo: "TK1234567",
    courseName: "한국문화 탐방 프로그램",
    classStart: "2026-06-01",
    classEnd: "2026-06-30",
    issuedAt: "2026-04-08",
  },
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
}

export default function AcceptanceLetter() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const doc = id ? MOCK_DETAILS[id] : null

  if (!doc) {
    return (
      <div className="max-w-3xl mx-auto px-10 py-24 text-center">
        <p className="text-prose font-medium text-lg">합격통지서를 찾을 수 없습니다.</p>
        <Button variant="outline" className="mt-6" onClick={() => navigate("/history")}>
          목록으로 돌아가기
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-10 py-20">
      {/* Controls (screen only) */}
      <div className="flex items-center justify-between mb-10 print:hidden">
        <button
          onClick={() => navigate(`/history/${id}`)}
          className="flex items-center gap-2 text-sm font-semibold text-prose hover:text-lime transition-colors uppercase"
        >
          <ArrowLeftIcon className="size-4" />
          신청내역 상세
        </button>
        <Button onClick={() => window.print()} className="gap-2">
          <PrinterIcon className="size-4" />
          인쇄 / PDF 저장
        </Button>
      </div>

      {/* Document — uses off-white warm background for editorial context */}
      <div className="rounded-xl border border-border bg-[#FEFFF0] text-[#121212] p-14 print:border-none print:p-0 print:bg-white print:text-black" id="print-area">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="font-display text-2xl font-bold uppercase tracking-tight mb-1">CampusOne 국제교류처</p>
          <p className="text-xs font-semibold text-[#7A7A7A] tracking-widest uppercase">Office of International Affairs</p>
        </div>

        <Separator className="mb-10 bg-[#DDDDDD]" />

        {/* Title */}
        <div className="text-center mb-14">
          <h1 className="font-display text-5xl font-extrabold uppercase tracking-wider">합 격 통 지 서</h1>
          <p className="text-sm font-medium text-[#7A7A7A] mt-3">Certificate of Admission</p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-sm leading-relaxed">
          <div className="border border-[#DDDDDD] rounded-sm overflow-hidden">
            <div className="divide-y divide-[#DDDDDD]">
              {[
                ["성명", doc.name],
                ["국적", doc.nationality],
                ["생년월일", formatDate(doc.birthDate)],
                ["여권번호", doc.passportNo],
                ["과정명", doc.courseName],
                ["수업기간", `${formatDate(doc.classStart)} ~ ${formatDate(doc.classEnd)}`],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[140px_1fr]">
                  <div className="px-5 py-3 bg-[#DDDDDD] text-xs font-bold text-[#222222] uppercase tracking-wider flex items-center">
                    {label}
                  </div>
                  <div className="px-5 py-3 font-medium">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <p className="font-medium leading-8 text-center px-4">
            위 학생은 CampusOne 입학 전형 심사를 통과하여<br />
            상기 과정에 합격하였음을 통지합니다.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-20 text-center space-y-2">
          <p className="text-sm font-medium">{formatDate(doc.issuedAt)}</p>
          <p className="font-display text-xl font-bold uppercase mt-4">CampusOne 총장</p>
          <div className="w-24 h-px bg-[#121212] mx-auto mt-2" />
        </div>

        <Separator className="mt-12 mb-5 bg-[#DDDDDD]" />

        <div className="flex justify-between text-xs font-medium text-[#7A7A7A]">
          <span>문서번호: {doc.docNo}</span>
          <span>발급일: {formatDate(doc.issuedAt)}</span>
        </div>
      </div>
    </div>
  )
}
