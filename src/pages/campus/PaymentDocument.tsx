import { useNavigate, useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ArrowLeftIcon, PrinterIcon } from "lucide-react"

const MOCK_PAYMENT: Record<string, {
  docNo: string; receiptNo: string; name: string; nationality: string
  courseName: string; amount: number; dueDate: string; paidDate?: string
  bankName: string; accountNo: string; accountHolder: string
  issuedAt: string; status: "등록대기" | "납부완료"
}> = {
  "3": {
    docNo: "2026-INV-000091",
    receiptNo: "2026-REC-000055",
    name: "YAMADA TARO",
    nationality: "일본",
    courseName: "한국문화 탐방 프로그램",
    amount: 1200000,
    dueDate: "2026-04-30",
    paidDate: "2026-04-12",
    bankName: "신한은행",
    accountNo: "110-000-000000",
    accountHolder: "CampusOne 국제교류처",
    issuedAt: "2026-04-12",
    status: "납부완료",
  },
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
}

function formatMoney(n: number) {
  return n.toLocaleString("ko-KR") + "원"
}

export default function PaymentDocument() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const doc = id ? MOCK_PAYMENT[id] : null

  const isReceipt = doc?.status === "납부완료"

  if (!doc) {
    return (
      <div className="max-w-3xl mx-auto px-10 py-24 text-center">
        <p className="text-prose font-medium text-lg">납부 문서를 찾을 수 없습니다.</p>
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

      {/* Document — editorial warm background */}
      <div className="rounded-xl border border-border bg-[#FEFFF0] text-[#121212] p-14 print:border-none print:p-0 print:bg-white print:text-black">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="font-display text-2xl font-bold uppercase tracking-tight mb-1">CampusOne 국제교류처</p>
          <p className="text-xs font-semibold text-[#7A7A7A] tracking-widest uppercase">Office of International Affairs</p>
        </div>

        <Separator className="mb-10 bg-[#DDDDDD]" />

        {/* Title */}
        <div className="text-center mb-14">
          <h1 className="font-display text-5xl font-extrabold uppercase tracking-wider">
            {isReceipt ? "납 부 영 수 증" : "납 부 고 지 서"}
          </h1>
          <p className="text-sm font-medium text-[#7A7A7A] mt-3">
            {isReceipt ? "Payment Receipt" : "Payment Notice"}
          </p>
        </div>

        {/* Info table */}
        <div className="space-y-8">
          <div className="border border-[#DDDDDD] rounded-sm overflow-hidden">
            <div className="divide-y divide-[#DDDDDD]">
              {[
                ["성명", doc.name],
                ["국적", doc.nationality],
                ["과정명", doc.courseName],
                ["납부 금액", formatMoney(doc.amount)],
                ...(isReceipt
                  ? [["납부일", formatDate(doc.paidDate!)]]
                  : [["납부 기한", formatDate(doc.dueDate)]]),
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[140px_1fr]">
                  <div className="px-5 py-3 bg-[#DDDDDD] text-xs font-bold text-[#222222] uppercase tracking-wider flex items-center">
                    {label}
                  </div>
                  <div className={`px-5 py-3 font-medium ${label === "납부 금액" ? "font-bold text-lg" : ""}`}>
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bank info (for notice only) */}
          {!isReceipt && (
            <div className="border border-[#DDDDDD] rounded-sm p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#222222]">납부 계좌 안내</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#7A7A7A] uppercase mb-1">은행</p>
                  <p className="font-medium">{doc.bankName}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7A7A7A] uppercase mb-1">계좌번호</p>
                  <p className="font-mono font-medium">{doc.accountNo}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#7A7A7A] uppercase mb-1">예금주</p>
                  <p className="font-medium">{doc.accountHolder}</p>
                </div>
              </div>
              <p className="text-xs font-bold text-[#F23045] mt-2 uppercase">
                납부 기한 내 미납 시 합격이 취소될 수 있습니다.
              </p>
            </div>
          )}

          {isReceipt && (
            <p className="font-medium leading-8 text-center">
              위 금액을 정히 영수하였음을 증명합니다.
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="mt-20 text-center space-y-2">
          <p className="text-sm font-medium">{formatDate(doc.issuedAt)}</p>
          <p className="font-display text-xl font-bold uppercase mt-4">CampusOne 국제교류처</p>
          <div className="w-24 h-px bg-[#121212] mx-auto mt-2" />
        </div>

        <Separator className="mt-12 mb-5 bg-[#DDDDDD]" />

        <div className="flex justify-between text-xs font-medium text-[#7A7A7A]">
          <span>문서번호: {isReceipt ? doc.receiptNo : doc.docNo}</span>
          <span>발급일: {formatDate(doc.issuedAt)}</span>
        </div>
      </div>
    </div>
  )
}
