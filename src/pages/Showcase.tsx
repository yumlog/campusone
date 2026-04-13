import { useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import {
  AlertCircleIcon, CheckCircleIcon, InfoIcon, TriangleAlertIcon,
  BellIcon, BookOpenIcon, UserIcon, SearchIcon, MailIcon, ChevronDownIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import {
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
} from '@/components/ui/sheet'
import {
  Tooltip, TooltipContent, TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Popover, PopoverContent, PopoverTrigger,
} from '@/components/ui/popover'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'

/* ─── 섹션 래퍼 ───────────────────────────────────────────────────────────── */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="py-12 border-t border-border first:border-t-0 first:pt-0">
      <h2 className="mb-8 font-display text-[22px] font-normal text-foreground tracking-[-0.01em]">
        {title}
      </h2>
      {children}
    </section>
  )
}

/* ─── 데모 행 ─────────────────────────────────────────────────────────────── */
function DemoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[180px_1fr] items-start gap-6 py-4 border-b border-border last:border-b-0">
      <span className="text-[13px] text-muted-foreground pt-1">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

/* ─── 색상 견본 ───────────────────────────────────────────────────────────── */
function Swatch({ hex, name, role }: { hex: string; name: string; role: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="w-16 h-16 border border-border"
        style={{ backgroundColor: hex }}
      />
      <div>
        <p className="text-[13px] font-semibold text-foreground">{name}</p>
        <p className="text-[11px] text-muted-foreground font-mono">{hex}</p>
        <p className="text-[11px] text-prose">{role}</p>
      </div>
    </div>
  )
}

/* ─── 쇼케이스 ───────────────────────────────────────────────────────────── */
export function Showcase() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* ── 페이지 헤더 ── */}
      <header className="border-b border-border px-12 py-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-3">
          디자인 시스템
        </p>
        <h1 className="font-display text-[40px] font-bold text-foreground tracking-[-0.02em] leading-[1.2]">
          CampusOne
        </h1>
        <p className="mt-3 text-[17px] text-prose">
          미니멀 · 젠 · 집중을 방해하지 않는
        </p>
      </header>

      <main className="max-w-[960px] mx-auto px-12 pb-24">

        {/* ── 타이포그래피 ── */}
        <Section id="typography" title="타이포그래피">
          <div className="space-y-6">
            <div className="py-4 border-b border-border">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-4">디스플레이 / 세리프</p>
              <div className="space-y-5">
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Display 40px</span>
                  <p className="font-display text-[40px] font-bold tracking-[-0.02em] leading-[1.2] text-foreground">
                    조용한 마음은 깊이 읽는다.
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Headline 30px</span>
                  <p className="font-display text-[30px] font-bold tracking-[-0.015em] leading-[1.3] text-foreground">
                    생각은 고요한 물처럼 가라앉는다.
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Subhead 22px</span>
                  <p className="font-display text-[22px] font-normal tracking-[-0.01em] leading-[1.4] text-foreground">
                    Song Myung 서체의 섹션 제목
                  </p>
                </div>
              </div>
            </div>

            <div className="py-4 border-b border-border">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-4">본문 / 산세리프</p>
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Body Large 20px</span>
                  <span className="text-[20px] leading-[1.75] text-foreground">대표 문단 — 글의 첫 문장.</span>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Body 17px</span>
                  <span className="text-[17px] leading-[1.8] text-foreground">기본 읽기 본문. 여백은 비어 있는 것이 아니라 생각이 숨 쉬는 공간이며, 아이디어가 형태를 갖추는 여유입니다.</span>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Body Small 15px</span>
                  <span className="text-[15px] leading-[1.7] text-prose">사이드바 텍스트, 각주, 보조 설명.</span>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Caption 13px</span>
                  <span className="text-[13px] leading-[1.5] tracking-[0.01em] text-prose">이미지 캡션, 날짜, 메타데이터.</span>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground font-mono mr-4">Overline 11px</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">카테고리 레이블</span>
                </div>
              </div>
            </div>

            <div className="py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-4">모노 / 코드</p>
              <code className="font-mono text-[15px] leading-[1.7] bg-muted px-2 py-1 text-foreground">
                const stream = new CampusOne()
              </code>
            </div>
          </div>
        </Section>

        {/* ── 색상 팔레트 ── */}
        <Section id="colors" title="색상 팔레트">
          <div className="space-y-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-5">브랜드</p>
              <div className="flex gap-6 flex-wrap">
                <Swatch hex="#78716C" name="Primary" role="Stone — UI 앵커" />
                <Swatch hex="#A8A29E" name="Secondary" role="Sage — 보조 강조" />
                <Swatch hex="#1C1917" name="Tertiary" role="웜 블랙 — 강조 헤딩" />
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-5">서피스</p>
              <div className="flex gap-6 flex-wrap">
                <Swatch hex="#FAFAF9" name="Background" role="따뜻한 흰색 배경" />
                <Swatch hex="#F5F5F4" name="Surface" role="카드 배경" />
                <Swatch hex="#EFEDEB" name="Surface Raised" role="호버 / 콜아웃" />
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-5">콘텐츠 & 보더</p>
              <div className="flex gap-6 flex-wrap">
                <Swatch hex="#1C1917" name="Text Primary" role="본문 / 헤딩" />
                <Swatch hex="#57534E" name="Text Secondary" role="부제목 / 메타" />
                <Swatch hex="#A8A29E" name="Text Tertiary" role="플레이스홀더" />
                <Swatch hex="#E7E5E4" name="Border Subtle" role="구분선" />
                <Swatch hex="#D6D3D1" name="Border Medium" role="입력 / 카드" />
              </div>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-5">시맨틱</p>
              <div className="flex gap-6 flex-wrap">
                <Swatch hex="#65A30D" name="성공" role="완료 확인" />
                <Swatch hex="#CA8A04" name="경고" role="주의 사항" />
                <Swatch hex="#DC2626" name="오류" role="삭제 / 에러" />
                <Swatch hex="#78716C" name="정보" role="중립 안내" />
              </div>
            </div>
          </div>
        </Section>

        {/* ── 버튼 ── */}
        <Section id="buttons" title="버튼">
          <DemoRow label="변형">
            <Button>기본</Button>
            <Button variant="outline">아웃라인</Button>
            <Button variant="secondary">보조</Button>
            <Button variant="ghost">고스트</Button>
            <Button variant="destructive">삭제</Button>
            <Button variant="link">링크</Button>
          </DemoRow>
          <DemoRow label="크기">
            <Button size="sm">소형</Button>
            <Button size="default">기본</Button>
            <Button size="lg">대형</Button>
          </DemoRow>
          <DemoRow label="아이콘 포함">
            <Button><SearchIcon />검색</Button>
            <Button variant="outline"><MailIcon />편지 쓰기</Button>
            <Button variant="ghost" size="icon"><BellIcon /></Button>
          </DemoRow>
          <DemoRow label="비활성">
            <Button disabled>기본</Button>
            <Button variant="outline" disabled>아웃라인</Button>
            <Button variant="ghost" disabled>고스트</Button>
            <Button variant="destructive" disabled>삭제</Button>
          </DemoRow>
        </Section>

        {/* ── 폼 요소 ── */}
        <Section id="forms" title="폼 요소">
          <DemoRow label="입력">
            <Input className="w-72" placeholder="무언가를 작성해보세요..." />
          </DemoRow>
          <DemoRow label="입력 — 오류">
            <div className="w-72 space-y-1.5">
              <Input aria-invalid placeholder="잘못된 값" />
              <p className="text-[13px] text-destructive">이 항목은 필수입니다.</p>
            </div>
          </DemoRow>
          <DemoRow label="입력 — 비활성">
            <Input className="w-72" placeholder="비활성 상태" disabled />
          </DemoRow>
          <DemoRow label="아이콘 입력">
            <div className="relative w-72">
              <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input className="pl-10" placeholder="검색..." />
            </div>
          </DemoRow>
          <DemoRow label="텍스트에어리어">
            <Textarea className="w-72" placeholder="생각을 자유롭게 적어보세요..." rows={4} />
          </DemoRow>
          <DemoRow label="셀렉트">
            <Select>
              <SelectTrigger className="w-56 h-12 text-[15px]">
                <SelectValue placeholder="주제 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="writing">글쓰기</SelectItem>
                <SelectItem value="reading">독서</SelectItem>
                <SelectItem value="philosophy">철학</SelectItem>
                <SelectItem value="design">디자인</SelectItem>
              </SelectContent>
            </Select>
          </DemoRow>
          <DemoRow label="레이블 + 도움말">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-[13px] font-semibold text-prose">
                이메일 주소
              </Label>
              <Input id="email" type="email" className="w-72" placeholder="you@example.com" />
              <p className="text-[13px] text-muted-foreground">이메일은 절대 공유되지 않습니다.</p>
            </div>
          </DemoRow>
          <DemoRow label="체크박스">
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <Checkbox id="c1" />
                <span className="text-[15px] text-foreground">선택 안 됨</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <Checkbox id="c2" defaultChecked />
                <span className="text-[15px] text-foreground">선택됨</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-not-allowed">
                <Checkbox id="c3" disabled />
                <span className="text-[15px] text-muted-foreground">비활성</span>
              </label>
            </div>
          </DemoRow>
          <DemoRow label="라디오 그룹">
            <RadioGroup defaultValue="독서">
              {['글쓰기', '독서', '사색'].map((v) => (
                <label key={v} className="flex items-center gap-2.5 cursor-pointer">
                  <RadioGroupItem value={v} />
                  <span className="text-[15px] text-foreground">{v}</span>
                </label>
              ))}
            </RadioGroup>
          </DemoRow>
          <DemoRow label="스위치">
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <Switch />
                <span className="text-[15px] text-foreground">알림 끄기</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <Switch defaultChecked />
                <span className="text-[15px] text-foreground">다크 모드 켜기</span>
              </label>
              <label className="flex items-center gap-3 cursor-not-allowed">
                <Switch disabled />
                <span className="text-[15px] text-muted-foreground">비활성</span>
              </label>
            </div>
          </DemoRow>
        </Section>

        {/* ── 카드 ── */}
        <Section id="cards" title="카드">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>느림에 대하여</CardTitle>
                <CardDescription>기본 카드 · 테두리 border</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-[15px] text-prose leading-[1.7]">
                  속도를 예찬하는 문화 속에서, 사유하는 마음은 다르게 움직인다 — 머무르고, 되짚고, 깊어진다.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">더 읽기</Button>
              </CardFooter>
            </Card>
            <Card className="bg-muted border-input">
              <CardHeader>
                <CardTitle>침묵에 대하여</CardTitle>
                <CardDescription>강조 카드 · 배경 muted</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-[15px] text-prose leading-[1.7]">
                  침묵은 소리의 부재가 아니다 — 그것은 주의의 현존이며, 생각이 떠오르는 공백이다.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">더 읽기</Button>
              </CardFooter>
            </Card>
          </div>
        </Section>

        {/* ── 뱃지 ── */}
        <Section id="badges" title="뱃지">
          <DemoRow label="변형">
            <Badge>기본</Badge>
            <Badge variant="secondary">보조</Badge>
            <Badge variant="outline">아웃라인</Badge>
            <Badge variant="ghost">고스트</Badge>
            <Badge variant="destructive">삭제</Badge>
          </DemoRow>
          <DemoRow label="상태 칩">
            <Badge variant="success">게시됨</Badge>
            <Badge variant="warning">임시저장</Badge>
            <Badge variant="error">삭제됨</Badge>
            <Badge variant="info">보관됨</Badge>
          </DemoRow>
          <DemoRow label="아이콘 포함">
            <Badge variant="success"><CheckCircleIcon />인증됨</Badge>
            <Badge variant="warning"><TriangleAlertIcon />검토 중</Badge>
            <Badge variant="error"><AlertCircleIcon />실패</Badge>
          </DemoRow>
        </Section>

        {/* ── 아바타 ── */}
        <Section id="avatars" title="아바타">
          <DemoRow label="크기">
            {[
              { cls: 'size-8 text-xs', label: '32' },
              { cls: 'size-10 text-sm', label: '40' },
              { cls: 'size-12 text-base', label: '48' },
              { cls: 'size-16 text-lg', label: '64' },
            ].map(({ cls, label }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Avatar className={cls}>
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-border text-prose font-medium">TS</AvatarFallback>
                </Avatar>
                <span className="text-[11px] text-muted-foreground">{label}px</span>
              </div>
            ))}
          </DemoRow>
          <DemoRow label="이미지 포함">
            <Avatar className="size-12">
              <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
          </DemoRow>
        </Section>

        {/* ── 구분선 ── */}
        <Section id="separator" title="구분선">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-[15px] text-prose">구분선 위 — 쉬어가기 전의 생각.</p>
              <Separator className="bg-border" />
              <p className="text-[15px] text-prose">구분선 아래 — 새로운 시작.</p>
            </div>
            <div className="flex h-8 items-center gap-4">
              <span className="text-[15px] text-prose">에세이</span>
              <Separator orientation="vertical" className="bg-border" />
              <span className="text-[15px] text-prose">노트</span>
              <Separator orientation="vertical" className="bg-border" />
              <span className="text-[15px] text-prose">편지</span>
            </div>
          </div>
        </Section>

        {/* ── 탭 ── */}
        <Section id="tabs" title="탭">
          <Tabs defaultValue="writing">
            <TabsList className="bg-muted border border-border p-0 h-auto">
              {[
                { value: 'writing', label: '글쓰기' },
                { value: 'reading', label: '독서' },
                { value: 'archive', label: '아카이브' },
              ].map((t) => (
                <TabsTrigger
                  key={t.value}
                  value={t.value}
                  className="px-6 py-2.5 text-[15px] text-primary data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:font-semibold"
                >
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="writing" className="mt-6">
              <p className="text-[17px] text-prose leading-[1.8]">
                글쓰기는 생각을 가시화하는 행위다. 단어를 종이에 올려놓는 순간, 생각만으로는 얻을 수 없는 명료함이 찾아온다.
              </p>
            </TabsContent>
            <TabsContent value="reading" className="mt-6">
              <p className="text-[17px] text-prose leading-[1.8]">
                독서는 신뢰의 행위다 — 당신은 주의를 다른 마음에게 건네고, 그것이 잘 쓰이기를 바란다.
              </p>
            </TabsContent>
            <TabsContent value="archive" className="mt-6">
              <p className="text-[17px] text-prose leading-[1.8]">
                아카이브는 묘지가 아니다 — 다시 찾아올 날을 기다리는 도서관이다.
              </p>
            </TabsContent>
          </Tabs>
        </Section>

        {/* ── 아코디언 ── */}
        <Section id="accordion" title="아코디언">
          <Accordion type="single" collapsible className="border-t border-border">
            {[
              { q: 'CampusOne이란 무엇인가요?', a: 'CampusOne은 미니멀한 블로그와 뉴스레터를 위한 사유적 디자인 시스템입니다. 장식보다 읽기 흐름과 타이포그래피 명료성을 우선합니다.' },
              { q: '왜 보더 반경이 없나요?', a: '선명한 기하학적 모서리는 시스템의 깔끔한 정체성을 강화합니다. 형태의 절제는 문장의 절제를 반영합니다.' },
              { q: '왜 그림자가 없나요?', a: '구분은 테두리와 여백만으로 이루어집니다. 깊이감은 핵심 콘텐츠에서 주의를 빼앗는 요소입니다.' },
            ].map(({ q, a }) => (
              <AccordionItem key={q} value={q} className="border-b border-border">
                <AccordionTrigger className="text-[17px] text-foreground hover:no-underline py-5 hover:text-primary [&>svg]:text-muted-foreground">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] text-prose leading-[1.7] pb-5">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>

        {/* ── 테이블 ── */}
        <Section id="table" title="테이블">
          <Table>
            <TableCaption className="text-[13px] text-muted-foreground mt-4">
              CampusOne 독서 목록 — 2026년 1분기
            </TableCaption>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-[13px] font-semibold text-prose h-10">제목</TableHead>
                <TableHead className="text-[13px] font-semibold text-prose h-10">저자</TableHead>
                <TableHead className="text-[13px] font-semibold text-prose h-10">분야</TableHead>
                <TableHead className="text-[13px] font-semibold text-prose h-10 text-right">상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { title: '건축의 영원한 방식', author: '크리스토퍼 알렉산더', cat: '디자인', status: '읽는 중' },
                { title: '생각에 관한 생각', author: '대니얼 카너먼', cat: '심리학', status: '완독' },
                { title: '패턴 언어', author: '크리스토퍼 알렉산더', cat: '건축', status: '대기 중' },
                { title: '다른 방식으로 보기', author: '존 버거', cat: '예술', status: '완독' },
              ].map((row) => (
                <TableRow key={row.title} className="border-border hover:bg-muted">
                  <TableCell className="text-[15px] text-foreground font-medium py-4">{row.title}</TableCell>
                  <TableCell className="text-[15px] text-prose py-4">{row.author}</TableCell>
                  <TableCell className="text-[15px] text-prose py-4">{row.cat}</TableCell>
                  <TableCell className="py-4 text-right">
                    <Badge variant={row.status === '완독' ? 'success' : row.status === '읽는 중' ? 'info' : 'secondary'}>
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Section>

        {/* ── 오버레이 ── */}
        <Section id="overlays" title="오버레이 & 팝오버">
          <DemoRow label="다이얼로그">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">다이얼로그 열기</Button>
              </DialogTrigger>
              <DialogContent className="bg-background border-border p-9">
                <DialogHeader>
                  <DialogTitle className="font-display text-[22px] font-normal tracking-[-0.01em] text-foreground">
                    임시저장할까요?
                  </DialogTitle>
                  <DialogDescription className="text-[15px] text-prose mt-2">
                    임시저장 후 나중에 이어서 작성할 수 있습니다. 저장되지 않은 변경 사항은 그대로 유지됩니다.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-6 gap-3">
                  <Button variant="ghost" onClick={() => setDialogOpen(false)}>취소</Button>
                  <Button onClick={() => setDialogOpen(false)}>임시저장</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </DemoRow>
          <DemoRow label="경고 다이얼로그">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline">경고 열기</Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-background border-border p-9">
                <AlertDialogHeader>
                  <AlertDialogTitle className="font-display text-[22px] font-normal text-foreground">
                    이 글을 삭제할까요?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-[15px] text-prose mt-2">
                    이 작업은 되돌릴 수 없습니다. 글과 모든 수정 이력이 영구 삭제됩니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="mt-6 gap-3">
                  <AlertDialogCancel className="border-input text-primary hover:bg-muted">
                    취소
                  </AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive-hover">
                    삭제
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DemoRow>
          <DemoRow label="시트">
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline">시트 열기</Button>
              </SheetTrigger>
              <SheetContent className="bg-background border-border p-9">
                <SheetHeader>
                  <SheetTitle className="font-display text-[22px] font-normal tracking-[-0.01em] text-foreground">
                    글 설정
                  </SheetTitle>
                  <SheetDescription className="text-[15px] text-prose">
                    공개 여부, 예약 발행, 태그를 설정합니다.
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-8 space-y-6">
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold text-prose">제목</Label>
                    <Input placeholder="글 제목..." />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[13px] font-semibold text-prose">카테고리</Label>
                    <Select>
                      <SelectTrigger className="h-12 text-[15px]">
                        <SelectValue placeholder="카테고리 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="essay">에세이</SelectItem>
                        <SelectItem value="note">노트</SelectItem>
                        <SelectItem value="letter">편지</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch id="publish" />
                    <Label htmlFor="publish" className="text-[15px] text-foreground">즉시 게시</Label>
                  </div>
                </div>
                <div className="mt-8">
                  <Button onClick={() => setSheetOpen(false)} className="w-full">설정 저장</Button>
                </div>
              </SheetContent>
            </Sheet>
          </DemoRow>
          <DemoRow label="툴팁">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">마우스를 올려보세요</Button>
              </TooltipTrigger>
              <TooltipContent>
                300ms 후 표시됩니다. 최대 너비 240px.
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon"><InfoIcon /></Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                단축키: ⌘ + K
              </TooltipContent>
            </Tooltip>
          </DemoRow>
          <DemoRow label="팝오버">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">팝오버 열기</Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 bg-background border-border p-5">
                <p className="font-display text-[17px] font-normal text-foreground mb-2">
                  구독하기
                </p>
                <p className="text-[13px] text-prose mb-4">새 에세이를 조용히 받아보세요.</p>
                <div className="space-y-2">
                  <Input placeholder="your@email.com" className="h-10 text-[14px]" />
                  <Button className="w-full" size="sm">구독</Button>
                </div>
              </PopoverContent>
            </Popover>
          </DemoRow>
          <DemoRow label="드롭다운 메뉴">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  작업 <ChevronDownIcon className="size-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-background border-border w-40">
                <DropdownMenuLabel className="text-[13px] text-muted-foreground font-normal">글</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem className="text-[15px] text-foreground hover:bg-muted"><BookOpenIcon className="size-4" />편집</DropdownMenuItem>
                <DropdownMenuItem className="text-[15px] text-foreground hover:bg-muted"><UserIcon className="size-4" />복제</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem className="text-[15px] text-destructive hover:bg-error-muted">삭제</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </DemoRow>
        </Section>

        {/* ── 알림 ── */}
        <Section id="alerts" title="알림">
          <div className="space-y-3">
            <Alert>
              <InfoIcon />
              <AlertTitle>기본 안내</AlertTitle>
              <AlertDescription>의미 없는 중립 정보입니다.</AlertDescription>
            </Alert>
            <Alert variant="success">
              <CheckCircleIcon />
              <AlertTitle>임시저장 완료</AlertTitle>
              <AlertDescription>작업 내용이 자동으로 저장되었습니다.</AlertDescription>
            </Alert>
            <Alert variant="warning">
              <TriangleAlertIcon />
              <AlertTitle>게시되지 않은 변경 사항</AlertTitle>
              <AlertDescription>아직 게시되지 않은 수정 내용이 있습니다.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertTitle>게시 실패</AlertTitle>
              <AlertDescription>글을 게시하는 중 문제가 발생했습니다. 다시 시도해주세요.</AlertDescription>
            </Alert>
            <Alert variant="info">
              <InfoIcon />
              <AlertTitle>화요일 예약 게시</AlertTitle>
              <AlertDescription>이 글은 2026년 4월 15일 오전 9시에 게시됩니다.</AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* ── 진행 표시줄 ── */}
        <Section id="progress" title="진행 표시줄">
          <div className="space-y-6">
            {[12, 38, 62, 88].map((v) => (
              <div key={v} className="space-y-2">
                <div className="flex justify-between text-[13px] text-muted-foreground">
                  <span>읽기 진행률</span>
                  <span>{v}%</span>
                </div>
                <Progress value={v} />
              </div>
            ))}
          </div>
        </Section>

        {/* ── 스켈레톤 ── */}
        <Section id="skeleton" title="스켈레톤">
          <div className="space-y-6">
            <div className="space-y-3">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
            <div className="flex items-start gap-4">
              <Skeleton className="size-12 rounded-full" />
              <div className="flex-1 space-y-2 pt-1">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>
          </div>
        </Section>

        {/* ── 토스트 ── */}
        <Section id="toast" title="토스트 (Sonner)">
          <DemoRow label="변형">
            <Button
              variant="outline"
              onClick={() => toast('임시저장됨', { description: '변경 사항이 자동으로 저장되었습니다.' })}
            >
              기본
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.success('게시 완료', { description: '에세이가 게시되었습니다.' })}
            >
              성공
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.warning('저장 안 됨', { description: "저장되지 않은 편집 내용이 있습니다." })}
            >
              경고
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.error('게시 실패', { description: '연결을 확인하고 다시 시도해주세요.' })}
            >
              오류
            </Button>
          </DemoRow>
        </Section>

      </main>

      {/* ── 푸터 ── */}
      <footer className="border-t border-border px-12 py-8">
        <p className="text-[13px] text-muted-foreground">
          CampusOne 디자인 시스템 · 미니멀 · 젠 · 집중을 방해하지 않는
        </p>
      </footer>
    </div>
  )
}
