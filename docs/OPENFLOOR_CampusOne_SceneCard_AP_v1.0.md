# CampusOne — Scene Card (입학포털 AP) v1.0

> **문서 유형:** Scene Card  
> **버전:** v1.0 | **작성일:** 2026.04 | **작성자:** 오픈플로어  
> **기준 문서:** 요구사항정의서_입학포털_v1.0 / 제품기준서_v1.4.1 / glossary_v1.4  
> **적용 플랫폼:** 웹 (PC 기준, 모바일 브라우저 반응형)  
> **화면 수:** 15개 (Page 9 + Overlay 6)

---

## Scene 목록

| No | 화면ID | 화면명 | Surface | Content Pattern | States | Entry | Overlay 수 |
|---|---|---|---|---|---|---|---|
| 1 | AP.CM.00.00 | 공통_다국어전환 | Page·공통컴포넌트 | - | default | 포털 최초 진입 / 언어 선택 버튼 클릭 | 0 |
| 2 | AP.CM.00.01 | 공통_반응형UI | Page·공통컴포넌트 | - | default | 모바일 브라우저 접근 | 0 |
| 3 | AP.CM.00.02 | 공통_Alert·Confirm·Toast | Alert Dialog·Confirm | Confirm | default | 시스템 전반 액션 트리거 | 0 |
| 4 | AP.LG.00.00 | 회원가입 | Page·Form | Form | default / submitting / result / validation-error | 로그인 화면 > '회원가입' 링크 클릭 | 0 |
| 5 | AP.LG.01.00 | 로그인 | Page·Form | Form | default / submitting / validation-error / error | 포털 URL 직접 접근 / 비로그인 상태 과정 선택 시 | 0 |
| 6 | AP.LG.02.00 | 비밀번호 재설정 | Page·Form | Form | default / submitting / result / validation-error | 로그인 > '비밀번호 재설정' 링크 클릭 | 0 |
| 7 | AP.CO.00.00 | 교육과정 목록 | Page·List | List | loading / empty / default | 포털 메인 진입 / 로그인 후 자동 이동 | 0 |
| 8 | AP.RA.00.00 | 입학신청서 작성 | Page·Form | Form | default / edit / submitting / validation-error / result | 교육과정 목록 > 과정 카드 클릭 (로그인) | 0 |
| 9 | AP.RA.00.01 | 임시저장 이어쓰기 | Page·Form | Form | default / edit | 신청내역 > 임시저장 건 '이어쓰기' 클릭 | 0 |
| 10 | AP.HI.00.00 | 신청내역 목록 | Page·List | List | loading / empty / default | 상단 메뉴 '신청내역' / 과정접수 완료 후 자동 이동 | 0 |
| 11 | AP.HI.00.01 | 신청내역 상세 | Page·Detail | Detail | loading / default / readonly | 신청내역 목록 > 행 클릭 | 0 |
| 12 | AP.HI.01.00 | 신청취소 Confirm | Alert Dialog·Confirm | Confirm | default | 신청내역 목록 > '신청취소' 버튼 클릭 | 0 |
| 13 | AP.HI.02.00 | 합격통지서 출력 | Page·Detail | Detail | default | 신청내역 상세 > '합격통지서 출력' 버튼 클릭 | 0 |
| 14 | AP.HI.03.00 | 납부고지서·납부영수증 출력 | Page·Detail | Detail | default | 신청내역 상세 > 각 출력 버튼 클릭 | 0 |
| 15 | AP.HI.04.00 | 환불신청 Dialog | Dialog·Form | Form | default / submitting / result / validation-error | 신청내역 > '환불신청' 버튼 클릭 (납부완료) | 1 |

---

## Scene Card 상세

---

### Scene AP.CM.00.00 · 공통_다국어전환

```
Surface         : Page·공통컴포넌트
Content Pattern : -
States          : default
Entry           : 포털 최초 진입 / 언어 선택 버튼 클릭
Exit            : -
```

**Region**
- Header: 언어 선택 드롭다운 (모든 Page 상단 고정)

**Components**

| 구분 | 항목 | db_column | 타입 | 필수 | 기본값 | 선택지 |
|---|---|---|---|---|---|---|
| Select | 언어 선택 | lang_code | 드롭다운 | Y | 한국어 | 한국어 / English / 日本語 / 中文 / Tiếng Việt / Русский / O'zbekcha / Монгол |

**Transition Table**

| 트리거 | From State | To State / Action |
|---|---|---|
| 언어 선택 변경 | default | 전체 UI 텍스트 즉시 전환 (세션 유지) |

**Validation**
- 지원하지 않는 언어 코드 접근 시 기본값(한국어) 적용

**Error Message**
- 없음

**정책**
- 지원 언어 8개 고정 (사전 번역 텍스트 기반, AI 실시간 번역 아님)
- 선택 언어 세션 동안 유지

**DB 컬럼 / 권한**
- `lang_code` VARCHAR
- 권한: 비회원 ✅ / 입학지원자 ✅

---

### Scene AP.CM.00.01 · 공통_반응형UI

```
Surface         : Page·공통컴포넌트
Content Pattern : -
States          : default
Entry           : 모바일 브라우저 접근
Exit            : -
```

**Region**
- 전체 Page: 브라우저 viewport 감지 → 반응형 레이아웃 자동 적용

**Components**
- 별도 UI 컴포넌트 없음 (레이아웃 처리 정책)

**Transition Table**

| 트리거 | Action |
|---|---|
| 브라우저 viewport 감지 | 반응형 레이아웃 자동 적용 |

**정책**
- PC 웹 기준 설계 / 모바일 브라우저 반응형 지원 / 별도 앱 미제공

**DB 컬럼 / 권한**
- 권한: 비회원 ✅ / 입학지원자 ✅

---

### Scene AP.CM.00.02 · 공통_Alert·Confirm·Toast·Modal

```
Surface         : Alert Dialog·Confirm
Content Pattern : Confirm
Surface depth   : depth2
States          : default
Entry           : 시스템 전반 각 액션 트리거
Exit            : 확인/취소 버튼 클릭 → 각 화면 복귀
```

**Region**
- Body: Alert / Confirm / Toast / Modal 4종 공통 처리

**Components**

| 구분 | 유형 | 동작 |
|---|---|---|
| Button | [확인] primary | 각 화면 액션 실행 |
| Button | [취소] secondary | Dialog 닫기 |

**Transition Table**

| 유형 | 트리거 | Action |
|---|---|---|
| Alert | 확인 클릭 | 닫기 |
| Confirm | 확인 클릭 | 액션 실행 |
| Confirm | 취소 클릭 | 닫기 |
| Toast | N초 경과 | 자동 소멸 |
| Modal | X버튼 / 외부 클릭 | 닫기 |

**정책**
- Toast 자동 소멸 시간: **[미결]**
- 4종 공통 처리 (모든 화면 재사용)

**DB 컬럼 / 권한**
- 권한: 비회원 ✅ / 입학지원자 ✅

---

### Scene AP.LG.00.00 · 회원가입

```
Surface         : Page·Form
Content Pattern : Form
States          : default / submitting / result / validation-error
Entry           : 로그인 화면 > '회원가입' 링크 클릭
Exit            : 가입완료 → 로그인 Page / 취소 → 로그인 Page
```

**Region**
- Header: 로고 + 다국어 전환
- Body: 회원가입 Form
- Footer: 로그인 링크

**Components**

| 구분 | 필드명 | db_column | 타입 | 필수 | 제약 |
|---|---|---|---|---|---|
| Input | 아이디(이메일) | email | text/email | Y | 최대 100자 |
| Input | 비밀번호 | password | password | Y | KISA 기준 (영문+숫자+특수문자 8자↑) |
| Input | 비밀번호 확인 | password_confirm | password | Y | password와 일치 |
| Input | 이름 | name | text | Y | 최대 50자 |
| Input | 생년월일 | birth_date | date | Y | - |
| Input | 여권번호 | passport_no | text | Y | 최대 20자 |
| Select | 국적 | nationality | 드롭다운 | Y | - |
| Input | 연락처(이메일) | contact_email | text/email | Y | - |
| Checkbox | 이용약관 동의 | agree_terms | checkbox | Y | 체크 필수 |
| Button | [가입완료] | - | primary | - | 처리로직 실행 |
| Button | [취소] | - | secondary | - | 로그인 Page 이동 |

**Transition Table**

| 트리거 | Case | To State / Action |
|---|---|---|
| 가입완료 클릭 | Case1 정상 | DB 저장 → Toast('가입이 완료되었습니다') → 로그인 Page |
| 가입완료 클릭 | Case2 이메일 중복 | validation-error (인라인 에러) |
| 가입완료 클릭 | Case3 여권번호 중복 | validation-error (인라인 에러) |
| 가입완료 클릭 | Case4 필수값 미입력 | validation-error (필드별 인라인 에러) |
| 가입완료 클릭 | Case5 비밀번호 불일치 | validation-error (인라인 에러) |
| 취소 클릭 | - | 로그인 Page |

**Validation**

| 필드 | 규칙 |
|---|---|
| email | 필수 · 이메일 형식 |
| password | 필수 · 8자↑ · 영문+숫자+특수문자 (KISA) |
| password_confirm | password와 일치 |
| name | 필수 |
| passport_no | 필수 |
| nationality | 필수 |
| agree_terms | 필수 (체크) |

**Error Message**
- `"이미 사용 중인 이메일입니다."`
- `"이미 등록된 여권번호입니다."`
- `"비밀번호가 일치하지 않습니다."`
- `"[필드명]을(를) 입력해주세요."`
- `"비밀번호는 영문·숫자·특수문자 조합 8자 이상이어야 합니다."`

**정책**
- 이메일 인증 없이 바로 가입
- 비밀번호 조건: KISA 기준

**DB 컬럼 / 권한**
- `email, password, name, birth_date, passport_no, nationality, contact_email, agree_terms`
- 권한: 비회원 ✅

---

### Scene AP.LG.01.00 · 로그인

```
Surface         : Page·Form
Content Pattern : Form
States          : default / submitting / validation-error / error
Entry           : 포털 URL 직접 접근 / 비로그인 상태로 과정 선택 시
Exit            : 로그인 성공 → 교육과정조회 Page / 과정 선택 후 진입 시 → 과정접수 Page
```

**Region**
- Header: 로고 + 다국어 전환
- Body: 로그인 Form
- Footer: 회원가입 링크 · 비밀번호재설정 링크

**Components**

| 구분 | 필드명 | db_column | 타입 | 필수 | 제약 |
|---|---|---|---|---|---|
| Input | 아이디(이메일) | email | text/email | Y | 최대 100자 |
| Input | 비밀번호 | password | password | Y | 최대 255자 |
| Button | [로그인] | - | primary | - | 처리로직 실행 (Enter 키 동일) |
| Link | [회원가입] | - | - | - | → AP.LG.00.00 |
| Link | [비밀번호 재설정] | - | - | - | → AP.LG.02.00 |

**Transition Table**

| 트리거 | Case | To State / Action |
|---|---|---|
| 로그인 클릭 (또는 Enter) | Case1 성공 | 세션 발급(8시간) → 교육과정조회 이동 |
| 로그인 클릭 | Case2 아이디 없음 | error (인라인 에러, 보안 목적 구분 안 함) |
| 로그인 클릭 | Case3 비밀번호 불일치 | error (동일 에러 메시지) |
| 로그인 클릭 | Case4 필수값 미입력 | validation-error |

**Validation**

| 필드 | 규칙 |
|---|---|
| email | 필수 |
| password | 필수 |

**Error Message**
- `"아이디 또는 비밀번호를 확인해주세요."`
- `"[필드명]을(를) 입력해주세요."`

**정책**
- 세션 8시간 고정
- 자동로그인 없음
- 로그인 실패 잠금 미적용 (입학포털 한정)

**DB 컬럼 / 권한**
- `email, password`
- 권한: 비회원 ✅

---

### Scene AP.LG.02.00 · 비밀번호 재설정

```
Surface         : Page·Form
Content Pattern : Form
States          : default / submitting / result / validation-error
Entry           : 로그인 > '비밀번호 재설정' 링크 클릭
Exit            : 재설정 완료 → 로그인 Page
```

**Region**
- Header: 로고 + 다국어 전환
- Body: 경로 선택 탭 (4가지) + 본인확인 Form + 비밀번호 변경 Form
- Footer: 로그인 링크

**Components**

| 구분 | 경로 | 필드명 | db_column | 타입 | 필수 |
|---|---|---|---|---|---|
| Tab | - | 경로 선택 (①②③④) | - | - | - |
| Input | 경로① | 이메일 | email | text/email | Y |
| Input | 경로② | 이메일 + 이름 + 생년월일 | email, name, birth_date | - | 각 Y |
| Input | 경로③ | 여권번호 + 이름 + 생년월일 | passport_no, name, birth_date | - | 각 Y |
| Input | 공통 | 새 비밀번호 | new_password | password | Y |
| Input | 공통 | 새 비밀번호 확인 | new_password_confirm | password | Y |
| Button | 경로① | [재설정 링크 발송] | - | primary | - |
| Button | 경로②③ | [본인 확인] | - | primary | - |
| Button | 공통 | [비밀번호 변경] | - | primary | - |

**Transition Table**

| 트리거 | Case | Action |
|---|---|---|
| 재설정 링크 발송 | 성공 | 이메일 발송 → result state |
| 재설정 링크 발송 | 계정 없음 | error 메시지 |
| 본인 확인 (②③) | 성공 | 비밀번호 변경 Form 노출 |
| 본인 확인 (②③) | 실패 | error 메시지 |
| 비밀번호 변경 | 성공 | DB 저장 → Toast → 로그인 Page |

**Validation**

| 필드 | 규칙 |
|---|---|
| email | 이메일 형식 |
| new_password | 필수 · KISA 기준 |
| new_password_confirm | new_password와 일치 |

**Error Message**
- `"입력하신 정보와 일치하는 계정이 없습니다."`
- `"비밀번호가 일치하지 않습니다."`

**정책**
- 재설정 링크 유효시간: **[미결]**
- KISA 비밀번호 조건 적용

**DB 컬럼 / 권한**
- `email, name, birth_date, passport_no, new_password`
- 권한: 비회원 ✅

---

### Scene AP.CO.00.00 · 교육과정 목록

```
Surface         : Page·List
Content Pattern : List
States          : loading / empty / default
Entry           : 포털 메인 진입 / 로그인 후 자동 이동
Exit            : 과정 카드 클릭 → (비로그인) 로그인 Page / (로그인) 과정접수 Page
```

**Region**
- Header: 로고 + 다국어 전환 + 상단 메뉴
- Body: 과정 카드 목록 (접수 중인 과정만)
- Empty: '현재 접수 중인 과정이 없습니다'

**Components**

| 구분 | 항목 | 설명 |
|---|---|---|
| Card | 과정 카드 | 과정명, 접수기간, 수업기간, 모집인원 + 기타 ([미결]) |
| Button | [지원하기] | 비로그인 → 로그인 Page / 로그인 → 과정접수 Page |

**Transition Table**

| 트리거 | Case | To State / Action |
|---|---|---|
| 과정 카드 클릭 | Case1 비로그인 | 선택 과정 정보 유지 → 로그인 Page |
| 과정 카드 클릭 | Case2 로그인 상태 | 과정접수 Page 이동 |
| 데이터 로딩 완료 | - | loading → default |
| 접수 중 과정 없음 | - | loading → empty |

**Error Message**
- `"현재 접수 중인 과정이 없습니다."` (empty state)

**정책**
- 접수 중인 과정만 노출 (접수기간 내)
- 별도 상세 Page 없음
- 카드 표시 항목 일부 **[미결]**

**DB 컬럼 / 권한**
- `course_id, course_name, apply_start_dt, apply_end_dt, class_start_dt, class_end_dt, quota`
- 권한: 비회원 ✅ / 입학지원자 ✅

---

### Scene AP.RA.00.00 · 입학신청서 작성

```
Surface         : Page·Form
Content Pattern : Form
States          : default / edit / submitting / validation-error / result
Entry           : 교육과정 목록 > 과정 카드 클릭 (로그인 상태)
Exit            : 제출완료 → 신청내역 Page / 임시저장 → 신청내역 Page / 취소 → 교육과정 목록
```

**Region**
- Header: 로고 + 다국어 전환 + Step 진행 표시
- Body: Step 단위 Form (Step 1~8)
- Footer: [이전] [임시저장] [다음/제출]

**Components — Step별 입력 필드**

| Step | 필드명 | db_column | 타입 | 필수 | 제약 |
|---|---|---|---|---|---|
| Step1 | 이름 | student_name | text | Y | - |
| Step1 | 생년월일 | birth_date | date | Y | - |
| Step1 | 성별 | gender | 드롭다운 | Y | 남/여 |
| Step1 | 국적 | nationality | 드롭다운 | Y | - |
| Step1 | 연락처 | contact_phone | text | Y | - |
| Step2 | 여권번호 | passport_no | text | Y | - |
| Step2 | 발급일 | passport_issue_dt | date | Y | - |
| Step2 | 만료일 | passport_expire_dt | date | Y | - |
| Step2 | 발급국 | passport_country | text | Y | - |
| Step3 | 최종학교 | last_school | text | Y | - |
| Step3 | 졸업년도 | graduation_year | text | Y | YYYY |
| Step3 | 전공 | major | text | Y | - |
| Step4 | 부모 이름 | parent_name | text | N | - |
| Step4 | 부모 연락처 | parent_phone | text | N | - |
| Step5 | 국내 연락처 | emergency_phone | text | N | - |
| Step6 | 자기소개서 | self_intro | textarea | N | 최대 2000자 |
| Step7 | 이용약관 동의 | agree_terms | checkbox | Y | 체크 필수 |
| Step8 | 제출서류 | file_url | file | N | PDF·JPG·PNG·DOCX·XLSX · 최대 10MB |

**Components — 버튼**

| Button | 유형 | 동작 |
|---|---|---|
| [임시저장] | secondary | 현재 Step 데이터 저장 → Toast('임시저장 완료') |
| [제출] | primary | 처리로직 실행 |
| [취소] | secondary | 교육과정 목록 이동 |

**Transition Table**

| 트리거 | Case | To State / Action |
|---|---|---|
| 임시저장 클릭 | - | 현재 Step 저장 → Toast → 현재 State 유지 |
| 제출 클릭 | Case1 정상 | DB 저장 → 상태=접수 → 신청내역 이동 |
| 제출 클릭 | Case2 중복 신청 불가(설정) | Alert('이미 신청한 과정입니다') |
| 제출 클릭 | Case3 접수기간 종료 | Alert('접수기간이 종료되었습니다') |
| 제출 클릭 | Case4 필수값 미입력 | validation-error (Step별 인라인 에러) |

**Validation**

| 필드 | 규칙 |
|---|---|
| file | 허용 형식 5종 (PDF·JPG·PNG·DOCX·XLSX) · 최대 10MB |
| self_intro | 최대 2000자 |
| Step별 필수 항목 | 미입력 검사 |

**Error Message**
- `"이미 신청한 과정입니다."`
- `"접수기간이 종료되었습니다."`
- `"[필드명]을(를) 입력해주세요."`
- `"허용되지 않는 파일 형식입니다."`
- `"파일 크기는 10MB 이하여야 합니다."`

**정책**
- 파일 허용 형식: PDF·JPG·PNG·DOCX·XLSX / 최대 10MB
- 중복 신청 허용 여부: 학교별 설정
- 서류합격 후 신청서 수정 불가 (첨부파일 추가 제외)

**DB 컬럼 / 권한**
- `application_id, course_id, student_name, birth_date, gender, nationality, contact_phone, passport_no, passport_issue_dt, passport_expire_dt, passport_country, last_school, graduation_year, major, parent_name, parent_phone, emergency_phone, self_intro, agree_terms, file_url, file_size`
- 권한: 입학지원자 ✅

---

### Scene AP.RA.00.01 · 임시저장 이어쓰기

```
Surface         : Page·Form
Content Pattern : Form
States          : default / edit
Entry           : 신청내역 > 임시저장 건 '이어쓰기' 클릭
Exit            : 제출 완료 → 신청내역 Page
```

**Region**
- Header: 로고 + Step 진행 표시
- Body: 마지막 저장 Step부터 재개
- Footer: [이전] [임시저장] [다음/제출]

**Components**
- 기존 저장 데이터 자동 로딩 (별도 입력 없음)
- 이후 AP.RA.00.00 Components와 동일

**Transition Table**

| 트리거 | Case | Action |
|---|---|---|
| 이어쓰기 진입 | 정상 | 마지막 저장 Step 자동 로딩 → 이후 AP.RA.00.00 처리로직 동일 |
| 이어쓰기 진입 | 임시저장 데이터 없음 (삭제) | Alert('신청서를 불러올 수 없습니다') → 교육과정 목록 |

**Validation**
- AP.RA.00.00과 동일

**Error Message**
- `"신청서를 불러올 수 없습니다."`

**정책**
- 임시저장 보관 기간: **[미결]**

**DB 컬럼 / 권한**
- `application_id` (기존 건)
- 권한: 입학지원자 ✅

---

### Scene AP.HI.00.00 · 신청내역 목록

```
Surface         : Page·List
Content Pattern : List
States          : loading / empty / default
Entry           : 상단 메뉴 '신청내역' / 과정접수 완료 후 자동 이동
Exit            : 행 클릭 → 신청내역 상세 (AP.HI.00.01)
```

**Region**
- Header: 로고 + 다국어 전환 + 상단 메뉴
- Body: 신청 목록 (과정명, 처리 상태, 신청일, 상태별 버튼)
- Empty: '신청한 과정이 없습니다'

**Components**

| 구분 | 항목 | 노출 조건 | 동작 |
|---|---|---|---|
| Table | 과정명, 처리상태, 신청일 | - | 행 클릭 → 상세 |
| Button | [신청취소] | 접수·서류검토중 상태 | → AP.HI.01.00 |
| Button | [이어쓰기] | 임시저장 상태 | → AP.RA.00.01 |
| Button | [환불신청] | 납부완료 상태 | → AP.HI.04.00 |

**Transition Table**

| 트리거 | To State / Action |
|---|---|
| 행 클릭 | → AP.HI.00.01 신청내역 상세 |
| 신청취소 클릭 | → AP.HI.01.00 Confirm Dialog |
| 이어쓰기 클릭 | → AP.RA.00.01 |
| 환불신청 클릭 | → AP.HI.04.00 Dialog |
| 데이터 로딩 완료 | loading → default |
| 신청 내역 없음 | loading → empty |

**Error Message**
- `"신청한 과정이 없습니다."` (empty state)

**정책**
- 버튼 노출 조건 상태별 상이 — 상세 조건 **[미결]**

**DB 컬럼 / 권한**
- `application_id, course_name, status, applied_dt`
- 권한: 입학지원자 ✅

---

### Scene AP.HI.00.01 · 신청내역 상세

```
Surface         : Page·Detail
Content Pattern : Detail
States          : loading / default / readonly
Entry           : 신청내역 목록 > 행 클릭
Exit            : 뒤로가기 → 신청내역 목록
```

**Region**
- Header: 뒤로가기 버튼 + 과정명
- Body: 진행 현황 Step 표시 + 신청서 내용 readonly 조회
- Footer: 상태별 버튼 영역

**Components**

| 구분 | 항목 | 노출 조건 | 동작 |
|---|---|---|---|
| Step | 진행 현황 (접수→서류합격→면접합격→최종합격) | 항상 | 현황 표시 |
| Detail | 신청서 내용 | readonly | - |
| Button | [수정하기] | 서류합격 전 | 과정접수 수정모드 |
| Button | [파일 추가] | 서류합격 이후 | 첨부파일 추가 |
| Button | [합격통지서 출력] | 면접합격 이후 | → AP.HI.02.00 |
| Button | [납부고지서 출력] | 등록대기·납부대기 | → AP.HI.03.00 |
| Button | [납부영수증 출력] | 납부완료 | → AP.HI.03.00 |
| Button | [환불신청] | 납부완료 | → AP.HI.04.00 |

**Transition Table**

| 트리거 | Case | Action |
|---|---|---|
| 수정하기 클릭 | 서류합격 전 | 과정접수 수정모드 |
| 권한 없는 접근 | - | 목록 Page 복귀 |

**정책**
- 서류합격 이후 신청서 수정 불가
- 첨부파일 추가는 서류합격 이후에도 가능

**DB 컬럼 / 권한**
- `application_id, status` + 신청서 전체 컬럼
- 권한: 입학지원자 (본인 건만) ✅

---

### Scene AP.HI.01.00 · 신청취소 Confirm

> **Overlay** — 부모 Scene: AP.HI.00.00 신청내역 목록

```
Surface         : Alert Dialog·Confirm
Content Pattern : Confirm
Surface depth   : depth2
States          : default
Entry           : 신청내역 목록 > '신청취소' 버튼 클릭
Exit            : 확인 → 취소 처리 후 목록 갱신 / 취소 → Dialog 닫기
```

**Components**

| 구분 | 항목 | 동작 |
|---|---|---|
| Button | [확인] primary | 취소 처리 실행 |
| Button | [취소] secondary | Dialog 닫기 |

**Transition Table**

| 트리거 | Case | Action |
|---|---|---|
| 확인 클릭 | Case1 정상 | 상태→등록취소 → 목록 갱신 → Toast('신청이 취소되었습니다') |
| 확인 클릭 | Case2 이미 처리된 건 | Alert('취소할 수 없는 상태입니다') |
| 취소 클릭 | - | Dialog 닫기 |

**Error Message**
- `"취소할 수 없는 상태입니다."`
- `"신청이 취소되었습니다."` (Toast)

**정책**
- 취소 가능 상태: 접수·서류검토중

**DB 컬럼 / 권한**
- `application_id, status`
- 권한: 입학지원자 (본인 건만) ✅

---

### Scene AP.HI.02.00 · 합격통지서 출력

```
Surface         : Page·Detail
Content Pattern : Detail
States          : default
Entry           : 신청내역 상세 > '합격통지서 출력' 버튼 클릭 (면접합격 이후 노출)
Exit            : PDF 출력 후 현재 Page 유지
```

**Region**
- Header: 뒤로가기 + 제목
- Body: 합격통지서 미리보기 (문서번호 포함)
- Footer: [PDF 출력/다운로드] 버튼

**Components**

| 구분 | 항목 | 동작 |
|---|---|---|
| Button | [PDF 출력] primary | 브라우저 프린트 다이얼로그 또는 파일 다운로드 |
| Text | 문서번호 | 자동 부여 (형식 **[미결]**) |

**Transition Table**

| 트리거 | Action |
|---|---|
| PDF 출력 클릭 | PDF 생성 → 브라우저 프린트 또는 다운로드 |

**정책**
- 면접합격 이후부터 출력 가능
- 문서번호 자동 부여 / 문서번호 형식 **[미결]**

**DB 컬럼 / 권한**
- `document_no, application_id, student_name, course_name, issue_dt`
- 권한: 입학지원자 (본인 건만) ✅

---

### Scene AP.HI.03.00 · 납부고지서·납부영수증 출력

```
Surface         : Page·Detail
Content Pattern : Detail
States          : default
Entry           : 신청내역 상세 > 각 출력 버튼 클릭
Exit            : PDF 출력 후 현재 Page 유지
```

**Region**
- Header: 뒤로가기 + 제목 (납부고지서 or 납부영수증)
- Body: 문서 미리보기 (문서번호 포함)
- Footer: [PDF 출력/다운로드] 버튼

**Components**

| 구분 | 항목 | 노출 조건 | 동작 |
|---|---|---|---|
| Tab | [납부고지서] | 등록대기·납부대기 | 해당 문서 표시 |
| Tab | [납부영수증] | 납부완료 | 해당 문서 표시 |
| Button | [PDF 출력] primary | - | 브라우저 프린트 또는 다운로드 |

**정책**
- 납부고지서: 등록대기·납부대기 상태 노출
- 납부영수증: 납부완료 상태 노출
- 문서번호 자동 부여

**DB 컬럼 / 권한**
- `document_no, payment_id, amount, bank_account, paid_dt`
- 권한: 입학지원자 (본인 건만) ✅

---

### Scene AP.HI.04.00 · 환불신청 Dialog

> **Overlay** — 부모 Scene: AP.HI.00.00 신청내역 목록 / AP.HI.00.01 신청내역 상세

```
Surface         : Dialog·Form
Content Pattern : Form
Surface depth   : depth1
States          : default / submitting / result / validation-error
Entry           : 신청내역 목록/상세 > '환불신청' 버튼 클릭 (납부완료 상태)
Exit            : 신청완료 → Dialog 닫기 + 목록 갱신 / 취소 → Dialog 닫기
```

**Components**

| 구분 | 필드명 | db_column | 타입 | 필수 | 제약 |
|---|---|---|---|---|---|
| Radio | 환불 유형 | refund_type | radio | Y | 국내환불 / 해외환불 |
| Input | 은행명 | bank_name | text | Y | 유형 선택 후 |
| Input | 계좌번호 | account_no | text | Y | 유형 선택 후 |
| Input | 예금주 | account_holder | text | Y | 유형 선택 후 |
| Input | SWIFT 코드 | swift_code | text | Y (해외) | 해외환불 선택 시 |
| Input | 국가 | refund_country | text | Y (해외) | 해외환불 선택 시 |
| Textarea | 환불 사유 | refund_reason | textarea | Y | 최대 500자 |
| File | 첨부파일 | file_url | file | N | 최대 10MB |
| Button | [신청] | - | primary | - | 처리로직 실행 |
| Button | [취소] | - | secondary | - | Dialog 닫기 |

**Transition Table**

| 트리거 | Case | Action |
|---|---|---|
| 신청 클릭 | Case1 정상 | 환불신청 상태 저장 → Toast('환불 신청이 완료되었습니다') → Dialog 닫기 |
| 신청 클릭 | Case2 필수값 미입력 | validation-error (인라인 에러) |
| 신청 클릭 | Case3 이미 환불신청 중 | Alert |
| 취소 클릭 | - | Dialog 닫기 |

**Validation**

| 필드 | 규칙 |
|---|---|
| refund_type | 필수 |
| 계좌정보 | 필수 (선택 유형에 따라) |
| refund_reason | 필수 · 최대 500자 |

**Error Message**
- `"환불 신청이 완료되었습니다."` (Toast)
- `"[필드명]을(를) 입력해주세요."`

**정책**
- 환불 가능 상태: 납부완료
- 환불 금액은 행정 담당자 입력 후 포털에 표시
- 이미 환불신청 중인 건 재신청 불가

**DB 컬럼 / 권한**
- `refund_id, application_id, refund_type, bank_name, account_no, account_holder, swift_code, refund_reason, file_url`
- 권한: 입학지원자 (본인 건만) ✅

---

## 오픈 이슈

| ID | 항목 | 내용 |
|---|---|---|
| OI-CM-01 | Toast 자동 소멸 시간 | AP.CM.00.02 — 미결 |
| OI-CO-01 | 과정 카드 표시 항목 | AP.CO.00.00 — 카드 내 추가 표시 항목 미결 |
| OI-RA-01 | 임시저장 보관 기간 | AP.RA.00.01 — 미결 |
| OI-LG-01 | 비밀번호 재설정 링크 유효시간 | AP.LG.02.00 — 미결 |
| OI-HI-01 | 신청내역 버튼 노출 조건 | AP.HI.00.00 — 상태별 상세 조건 미결 |
| OI-DOC-01 | 합격통지서 문서번호 형식 | AP.HI.02.00 — 미결 |
| OI-DOC-02 | 납부문서 문서번호 형식 | AP.HI.03.00 — 미결 |

---

## 버전 이력

| 버전 | 작성일 | 변경 내용 |
|---|---|---|
| v1.0 | 2026.04 | 최초 작성 — 요구사항정의서_입학포털_v1.0 기준 15개 화면 전체 작성 |
