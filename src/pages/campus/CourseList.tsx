import { useNavigate } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { CalendarIcon, UsersIcon, BookOpenIcon } from "lucide-react"
import * as React from "react"

interface Course {
  id: string
  name: string
  level: string
  applyStart: string
  applyEnd: string
  classStart: string
  classEnd: string
  quota: number
  applied: number
  description: string
}

const MOCK_COURSES: Course[] = [
  {
    id: "1",
    name: "한국어 집중 과정 (초급)",
    level: "초급",
    applyStart: "2026-04-01",
    applyEnd: "2026-04-30",
    classStart: "2026-05-15",
    classEnd: "2026-08-15",
    quota: 30,
    applied: 18,
    description: "한국어를 처음 배우는 학습자를 위한 집중 과정. 발음, 기초 문법, 일상 회화를 다룹니다.",
  },
  {
    id: "2",
    name: "한국어 집중 과정 (중급)",
    level: "중급",
    applyStart: "2026-04-01",
    applyEnd: "2026-04-30",
    classStart: "2026-05-15",
    classEnd: "2026-08-15",
    quota: 25,
    applied: 12,
    description: "중급 수준의 학습자를 위한 심화 과정. 읽기, 쓰기, 말하기, 듣기의 균형 있는 향상을 목표로 합니다.",
  },
  {
    id: "3",
    name: "한국문화 탐방 프로그램",
    level: "전 수준",
    applyStart: "2026-04-10",
    applyEnd: "2026-05-10",
    classStart: "2026-06-01",
    classEnd: "2026-06-30",
    quota: 20,
    applied: 7,
    description: "한국의 전통 문화와 현대 문화를 체험하는 4주 프로그램. 현장 방문 및 문화 활동 포함.",
  },
  {
    id: "4",
    name: "비즈니스 한국어 과정",
    level: "고급",
    applyStart: "2026-04-15",
    applyEnd: "2026-05-15",
    classStart: "2026-06-16",
    classEnd: "2026-09-12",
    quota: 15,
    applied: 3,
    description: "비즈니스 환경에서 사용되는 한국어를 심화 학습. 비즈니스 커뮤니케이션, 프레젠테이션, 문서 작성 포함.",
  },
]

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`
}

function CourseCard({ course, onApply }: { course: Course; onApply: (id: string) => void }) {
  const remaining = course.quota - course.applied
  const pct = Math.round((course.applied / course.quota) * 100)

  return (
    <div className="rounded-lg bg-card flex flex-col transition-all duration-200 hover:bg-muted">
      <div className="px-10 pt-10 pb-8 flex-1">
        <div className="flex items-start justify-between gap-3 mb-4">
          <h3 className="font-display text-xl font-bold text-foreground leading-snug">{course.name}</h3>
          <Badge variant="secondary" className="shrink-0 mt-0.5">
            {course.level}
          </Badge>
        </div>
        <p className="text-sm font-medium text-prose leading-relaxed mb-6">{course.description}</p>

        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 text-prose">
            <CalendarIcon className="size-4 shrink-0" />
            <span>
              접수기간{" "}
              <span className="text-foreground font-medium">
                {formatDate(course.applyStart)} – {formatDate(course.applyEnd)}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-prose">
            <BookOpenIcon className="size-4 shrink-0" />
            <span>
              수업기간{" "}
              <span className="text-foreground font-medium">
                {formatDate(course.classStart)} – {formatDate(course.classEnd)}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-prose">
            <UsersIcon className="size-4 shrink-0" />
            <span>
              모집인원{" "}
              <span className="text-foreground font-medium">
                {course.quota}명
              </span>
              <span className="text-muted-foreground ml-2">
                (잔여 {remaining}명 · {pct}% 마감)
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-10 pb-6">
        <div className="h-1 bg-accent rounded-full w-full overflow-hidden">
          <div
            className="h-full bg-lime rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="px-10 py-6 border-t border-border">
        <Button className="w-full" onClick={() => onApply(course.id)}>
          지원하기
        </Button>
      </div>
    </div>
  )
}

export default function CourseList() {
  const { isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  const handleApply = (courseId: string) => {
    if (!isLoggedIn) {
      navigate("/login", { state: { from: `/apply?course=${courseId}` } })
    } else {
      navigate(`/apply?course=${courseId}`)
    }
  }

  return (
    <div className="max-w-330 mx-auto px-10 py-20">
      <div className="mb-12">
        <h1 className="font-display text-5xl font-extrabold text-foreground uppercase tracking-tight mb-4">교육과정</h1>
        <p className="text-base font-medium text-prose">현재 접수 중인 과정입니다. 원하시는 과정을 선택하여 지원하세요.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-lg bg-card p-10 space-y-4">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-14 w-full mt-4" />
            </div>
          ))}
        </div>
      ) : MOCK_COURSES.length === 0 ? (
        <div className="text-center py-24 rounded-lg bg-card">
          <p className="text-prose text-lg font-medium">현재 접수 중인 과정이 없습니다.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {MOCK_COURSES.map((course) => (
            <CourseCard key={course.id} course={course} onApply={handleApply} />
          ))}
        </div>
      )}
    </div>
  )
}
