# Task: 전화번호부 구현 체크리스트

## M1 — 프로젝트 세팅 + 연락처 CRUD

### 1. 프로젝트 초기화
- [ ] `npm create vite@latest sad-phonebook -- --template react-ts` 실행
- [ ] Tailwind CSS 설치 및 설정 (`tailwind.config.ts`, `postcss.config.js`)
- [ ] `uuid` 패키지 설치 (`npm i uuid @types/uuid`)
- [ ] 폴더 구조 생성
  ```
  src/
    components/
    hooks/
    types/
    utils/
    store/
  ```

### 2. 타입 정의
- [ ] `src/types/index.ts` 작성
  - `Contact` 인터페이스 (id, name, phone, email?, address?, memo?, groupId, createdAt, updatedAt)
  - `Group` 인터페이스 (id, name, isDefault)

### 3. localStorage 유틸리티
- [ ] `src/utils/storage.ts` 작성
  - `getContacts()` — 전체 연락처 불러오기
  - `saveContacts(contacts)` — 연락처 배열 저장
  - `getGroups()` — 전체 그룹 불러오기
  - `saveGroups(groups)` — 그룹 배열 저장
  - 기본 그룹 초기값 시드 (가족, 친구, 직장, 기타)

### 4. 상태 관리 훅
- [ ] `src/hooks/useContacts.ts` 작성
  - `contacts` state, `addContact`, `updateContact`, `deleteContact`, `deleteContacts` (다중)
  - 변경 시 localStorage 자동 동기화
- [ ] `src/hooks/useGroups.ts` 작성
  - `groups` state, `addGroup`, `updateGroup`, `deleteGroup`
  - 그룹 삭제 시 해당 연락처 groupId → "기타" 자동 이전

### 5. 연락처 추가
- [ ] `src/components/ContactForm.tsx` 작성
  - 필드: 이름(필수), 전화번호(필수), 이메일, 주소, 메모, 그룹 선택
  - 전화번호 유효성 검사 (숫자·`-`·`+`만 허용)
  - 이름 중복 감지 시 경고 배너 표시
  - 저장 / 취소 버튼
- [ ] 모달 래퍼 `src/components/Modal.tsx` 작성 (ESC 키로 닫기 지원)
- [ ] "연락처 추가" 버튼 → 모달 열기 연결

### 6. 연락처 목록
- [ ] `src/components/ContactList.tsx` 작성
  - 이름 가나다순 정렬
  - 각 항목에 이름 이니셜 아바타, 이름, 전화번호 표시
  - 항목 클릭 → 상세 보기 열기
  - 다중 선택 체크박스 표시

### 7. 연락처 상세 보기
- [ ] `src/components/ContactDetail.tsx` 작성
  - 모든 필드 표시
  - "편집" 버튼 → ContactForm을 편집 모드로 전환
  - "삭제" 버튼 → 삭제 확인 다이얼로그 후 삭제

### 8. 연락처 삭제
- [ ] `src/components/ConfirmDialog.tsx` 작성 (단건 삭제 확인)
- [ ] 목록 하단 "선택 삭제" 버튼 (다중 선택 시 활성화) + 확인 다이얼로그 연결

---

## M2 — 검색 + 그룹 필터

### 9. 실시간 검색
- [ ] `src/hooks/useSearch.ts` 작성
  - 검색어로 이름, 전화번호, 이메일 필드 필터링
  - 디바운스 없이 즉시 반영 (100ms 이내)
- [ ] `src/components/SearchBar.tsx` 작성
  - 검색 입력창 (placeholder: "이름, 전화번호, 이메일 검색")
  - 검색어 초기화(X) 버튼
- [ ] 검색 결과 없을 때 빈 상태 메시지 표시

### 10. 그룹 필터 사이드바
- [ ] `src/components/GroupSidebar.tsx` 작성
  - "전체" + 그룹 목록 버튼 나열
  - 선택된 그룹 강조 표시
  - 그룹 옆 연락처 수 뱃지
- [ ] 그룹 선택 시 ContactList 필터링 연결

### 11. 그룹 관리
- [ ] `src/components/GroupForm.tsx` 작성 (그룹 생성·수정)
- [ ] 사이드바에 "그룹 추가" 버튼 및 그룹별 수정·삭제 메뉴 추가
- [ ] 기본 그룹(가족·친구·직장·기타) 삭제 비활성화

---

## M3 — UI 다듬기 + 반응형

### 12. 레이아웃 완성
- [ ] `src/components/Layout.tsx` — 상단 헤더(검색창 + 추가 버튼), 좌측 사이드바, 우측 목록 구조
- [ ] 데스크탑: 2단 레이아웃 (사이드바 240px + 목록 영역)
- [ ] 모바일: 사이드바 드로어(햄버거 메뉴), 전체 너비 목록

### 13. 아바타
- [ ] 이름 첫 글자(한글/영문) 이니셜을 색상 배경과 함께 표시
- [ ] `src/utils/avatar.ts` — 이름으로 배경 색상 결정 (해시 기반)

### 14. 접근성
- [ ] 모든 버튼에 `aria-label` 추가
- [ ] 모달 열릴 때 포커스 트랩 (Tab 키 순환)
- [ ] ESC로 모달·사이드바 닫기

### 15. 빈 상태 화면
- [ ] 연락처 0건일 때 "연락처를 추가해 보세요" 안내 + 추가 버튼

### 16. 최종 점검
- [ ] TypeScript 타입 에러 0건 확인 (`tsc --noEmit`)
- [ ] 주요 흐름 수동 테스트
  - 연락처 추가 → 목록 반영
  - 검색 → 필터링 동작
  - 그룹 필터 → 전환 동작
  - 수정 → 저장 후 반영
  - 삭제 → 목록에서 제거
  - 새로고침 후 데이터 유지 확인
- [ ] 모바일 뷰포트(375px) 레이아웃 깨짐 확인

---

## 미결 사항 (결정 후 태스크 추가)

- [ ] CSV / vCard 가져오기·내보내기
- [ ] 즐겨찾기(별표) 기능
- [ ] 다크 모드
