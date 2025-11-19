# Social Feed 📱

트위터/X와 유사한 소셜 미디어 피드 서비스입니다. 실시간 상호작용, 무한 스크롤, 이미지 업로드 등 모던 웹 애플리케이션의 핵심 기능을 구현했습니다.

## 🚀 실행 방법

### 개발 환경 실행

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행 (localhost:3000)
pnpm run dev

# 빌드
pnpm run build

# 프로덕션 서버 실행
pnpm run start
```

### 테스트 실행

```bash
# 모든 테스트 실행
pnpm run test

# Watch 모드로 테스트
pnpm run test:watch

# Coverage 포함 CI 테스트
pnpm run test:ci

# 타입 체크
pnpm run type-check

# 린트 검사
pnpm run lint
```

## 🛠️ 사용한 기술 스택 및 선택 이유

### Core

- **Next.js 15.5** - App Router를 활용한 최신 React 프레임워크
  - 이유: SSR/SSG 지원, 파일 기반 라우팅, API Routes로 백엔드 시뮬레이션
- **React 19** - 최신 React 기능 활용
- **TypeScript** - 타입 안정성 및 개발자 경험 향상
  - 이유: 런타임 에러 방지, 자동완성, 리팩토링 안정성

### 상태 관리

- **TanStack Query (React Query)** - 서버 상태 관리
  - 이유: 캐싱, 낙관적 업데이트, 자동 리페치, 무한 스크롤 지원
- **Zustand** - 클라이언트 전역 상태
  - 이유: 가볍고 간단한 API, boilerplate 최소화

### UI/UX

- **shadcn/ui** - 재사용 가능한 컴포넌트 시스템
  - 이유: Radix UI 기반 접근성, Tailwind CSS 커스터마이징 용이
- **Tailwind CSS v4** - 유틸리티 퍼스트 CSS
  - 이유: 빠른 개발, 일관된 디자인, 번들 사이즈 최적화
- **Lucide React** - 아이콘 라이브러리
  - 이유: tree-shaking 지원, 일관된 디자인

### 테스트

- **Jest** - 테스트 프레임워크
- **Testing Library** - React 컴포넌트 테스트
  - 이유: 사용자 중심 테스트, 접근성 개선

### 도구

- **ESLint** - 코드 품질 관리
- **pnpm** - 빠른 패키지 매니저

## ✅ 구현한 기능 목록

### 1. 메인 피드 (/)

- [x] 무한 스크롤 (Intersection Observer 기반)
- [x] 게시물 리스트 표시
- [x] 상대적 시간 표시 ("5분 전", "1시간 전")
- [x] 풀 투 리프레시 (모바일)
- [x] 로딩 상태 (스켈레톤)

### 2. 게시물 카드

- [x] 작성자 정보 (프로필, 이름, 인증 배지)
- [x] 게시물 내용 (텍스트, 이미지)
- [x] 액션 버튼 (좋아요, 리트윗, 댓글, 북마크, 공유)
- [x] 이미지 캐러셀 (여러 장)
- [x] 이미지 확대보기 모달
- [x] 이미지 lazy loading + 스켈레톤
- [x] 리트윗 시각적 표시 (트위터 스타일)

### 3. 게시물 작성 (/compose)

- [x] 텍스트 입력 (280자 제한)
- [x] 실시간 글자 수 카운터
- [x] 이미지 업로드 (최대 4장)
- [x] 이미지 실제 저장 (`public/images/`)
- [x] 이미지 미리보기
- [x] 작성 완료 후 피드 자동 업데이트

### 4. 상호작용

- [x] 좋아요 (토글, 카운트 애니메이션)
- [x] 리트윗 (다이얼로그, 취소 가능)
- [x] 댓글 (다이얼로그)
- [x] 북마크 (Zustand로 상태 관리)
- [x] 공유 (Web Share API + 클립보드)
- [x] 낙관적 업데이트

### 5. 프로필 (/profile)

- [x] 내 게시물 목록
- [x] 저장한 포스트 목록
- [x] 탭 전환

### 6. 기타

- [x] 반응형 디자인 (모바일/태블릿/데스크톱)
- [x] 다크 모드 지원
- [x] 접근성 (a11y)

## 🧪 테스트 케이스 통과 현황

### 테스트 실행 결과

```
✅ Test Suites: 9 passed, 9 total
✅ Tests:       48 passed, 48 total
✅ Snapshots:   0 total
⚡ Time:        ~2.6s
```

### 테스트 커버리지

#### 컴포넌트 테스트 (31개)

- ✅ **PostCard** (7개) - 게시물 표시, 액션 버튼, 상태 관리
- ✅ **Feed** (5개) - 리스트 로딩, 무한 스크롤, 에러 처리
- ✅ **PostComposer** (5개) - 글자 수 제한, 이미지 업로드, 제출
- ✅ **ComposeCard** (6개) - 글 작성 후 캐시 무효화
- ✅ **Post Actions** (5개) - 좋아요/리트윗/댓글 통합 테스트
- ✅ **Date Format** (3개) - 상대적 시간 표시 정확도

#### 훅 테스트 (12개)

- ✅ **useInfiniteScroll** (4개) - threshold, enabled, hasMore, isLoading
- ✅ **usePullToRefresh** (8개) - 터치 이벤트, 스크롤 위치, refresh 트리거

#### 유틸 테스트 (5개)

- ✅ **Responsive** (3개) - 모바일/태블릿/데스크톱 뷰포트
- ✅ **Date Format** (2개) - 시간 계산 정확도

### 필수 요구사항 체크리스트

- [x] ✅ 게시물 리스트가 정상적으로 로드되는가?
- [x] ✅ 무한 스크롤 또는 페이지네이션이 작동하는가?
- [x] ✅ 상대적 시간 표시가 정확한가? ("방금 전", "1시간 전" 등)
- [x] ✅ 좋아요 버튼이 정상 작동하는가?
- [x] ✅ 리트윗 버튼이 정상 작동하는가?
- [x] ✅ 게시물 작성 시 글자 수 제한이 적용되는가?
- [x] ✅ 반응형 디자인이 모바일에서 정상 작동하는가?

## 💡 추가 구현한 기능

### UX 개선

1. **스켈레톤 로딩**
   - shadcn Skeleton 컴포넌트 사용
   - 이미지 로딩 중 시각적 피드백
2. **풀 투 리프레시**

   - 모바일 네이티브 앱 UX
   - 터치 이벤트 기반 구현
   - 로딩 인디케이터 애니메이션

3. **이미지 확대보기 모달**

   - 전체 화면 모달
   - 캐러셀 재사용 (여러 이미지 슬라이드)
   - 키보드 네비게이션 (ESC 닫기)

4. **이미지 Lazy Loading**

   - Next.js Image 최적화
   - 뷰포트 기반 로딩
   - 스켈레톤과 결합

5. **애니메이션**
   - 좋아요 카운트 애니메이션 (AnimatedCount)
   - 스무스한 트랜지션
   - Hover 효과

### 기술적 개선

1. **실제 이미지 업로드**

   - `/api/upload` 엔드포인트
   - FormData로 파일 전송
   - `public/images/`에 저장
   - 파일 크기/타입 검증 (5MB 제한)

2. **React Query 최적화**

   - 무한 스크롤 쿼리
   - 낙관적 업데이트
   - 캐시 무효화 전략
   - 모든 쿼리 동기화 (setQueriesData)

3. **TypeScript 적용**

   - 모든 컴포넌트 타입 안전성
   - API 응답 타입 정의
   - 엄격한 타입 체크

## 🤔 기술적 고민과 해결 과정

### 1. 리트윗 기능 구현 방식

**고민:**

- `isRetweeted` 플래그의 의미: "내가 리트윗했는지" vs "리트윗된 글인지"
- 데이터 구조: ID만 참조 vs 전체 객체 포함

**해결:**

```typescript
// 최종 선택: 단순한 플래그 방식
interface Post {
  isRetweeted: boolean; // 내가 이 글을 리트윗했는지
  retweets: number; // 전체 리트윗 수
}

// UI에서 조건부 렌더링
{
  isRetweeted && (
    <div className="...">
      <Repeat2 /> 리트윗했습니다
    </div>
  );
}

{
  isRetweeted ? (
    <Card>
      <PostContent post={post} />
    </Card>
  ) : (
    <PostContent post={post} />
  );
}
```

**이유:**

- 기존 데이터 구조 유지
- API 단순화 (단순 토글)
- UI만 트위터 스타일로 변경

### 2. 이미지 컨테이너 재사용성

**고민:**

- 썸네일과 모달에서 동일한 캐러셀 로직 사용
- 코드 중복 방지 vs 복잡도 증가

**해결:**

```typescript
// 단일 컴포넌트로 통합
interface ImageContainerProps {
  images: string[];
  onImageClick?: (index: number) => void;
  isModal?: boolean; // 모달 모드
}

// 조건부 스타일링
const containerClass = isModal
  ? "w-full h-full" // 모달: 전체 화면
  : "mb-3 rounded-2xl overflow-hidden border border-border max-w-[510px]";
```

**이유:**

- DRY 원칙
- 유지보수 편의성
- props로 동작 제어

### 3. 무한 스크롤 상태 관리

**고민:**

- 페이지네이션 로직 복잡도
- 새 글 작성 시 캐시 업데이트

**1차 시도: 수동 상태 관리**

```typescript
// ❌ 복잡하고 버그 발생 가능
const [posts, setPosts] = useState([]);
const [page, setPage] = useState(1);
```

**최종 해결: React Query**

```typescript
// ✅ 선언적이고 안정적
const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
  queryKey: ["posts", username],
  queryFn: ({ pageParam }) => fetchPosts(pageParam),
  getNextPageParam: (lastPage) =>
    lastPage.hasMore ? lastPage.nextPage : undefined,
});
```

**장점:**

- 자동 캐싱 및 리페치
- 페이지 상태 자동 관리
- 낙관적 업데이트 지원
- 에러 처리 내장

### 4. 북마크 상태 동기화

**고민:**

- 여러 페이지에서 북마크 상태 공유 필요
- API와 로컬 상태 불일치 가능성

**해결: Zustand + React Query 조합**

```typescript
// Zustand: 북마크 상태 관리
const useBookmarkStore = create<BookmarkStore>((set, get) => ({
  bookmarkedPosts: new Set<number>(),
  isBookmarked: (postId) => get().bookmarkedPosts.has(postId),
  toggleBookmarkPost: async (postId) => {
    // API 호출
    await toggleBookmark(postId);
    // 로컬 상태 업데이트
    set((state) => {
      const newSet = new Set(state.bookmarkedPosts);
      newSet.has(postId) ? newSet.delete(postId) : newSet.add(postId);
      return { bookmarkedPosts: newSet };
    });
  },
}));

// React Query: 게시물 캐시 업데이트
queryClient.setQueriesData({ queryKey: ["posts"] }, ...);
```

**이유:**

- Set 자료구조로 O(1) 조회
- 모든 페이지에서 즉시 반영
- API 호출과 상태 업데이트 원자적 처리

### 5. 이미지 업로드 구현

**고민:**

- Mock URL vs 실제 파일 저장
- 파일 관리 방식

**해결: 실제 파일 시스템 사용**

```typescript
// /api/upload 엔드포인트
export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const files = formData.getAll("images") as File[];

  // 검증: 타입, 크기 (5MB)
  // 저장: public/images/ + 고유 파일명
  // 반환: /images/timestamp-random.jpg
}
```

**이유:**

- 실제 프로덕션과 유사한 구현
- 파일 검증 로직 연습
- Next.js의 public 폴더 활용

### 6. Pull to Refresh 구현

**고민:**

- 라이브러리 사용 vs 직접 구현
- 터치 이벤트 처리 복잡도

**해결: 커스텀 훅으로 직접 구현**

```typescript
export function usePullToRefresh({ onRefresh, threshold = 80 }) {
  useEffect(() => {
    const handleTouchStart = (e) => {
      if (container.scrollTop === 0) {
        startY.current = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      const distance = e.touches[0].clientY - startY.current;
      if (distance > 0) {
        setPullDistance(Math.min(distance, threshold * 1.5));
        if (distance > 10) e.preventDefault();
      }
    };

    const handleTouchEnd = async () => {
      if (pullDistance >= threshold) {
        await onRefresh();
      }
    };
  }, []);
}
```

**장점:**

- 의존성 없음
- 정확한 동작 제어
- 테스트 가능

### 7. 상태 업데이트 전략

**문제: 리트윗 포스트의 ID 불일치**

```typescript
// 문제 상황
리트윗 포스트(ID: 100) → 원본 글(ID: 1)에 좋아요
API 응답: Post { id: 1 }
onUpdate(updatedPost) → 리스트에서 ID: 1 찾음
하지만 업데이트해야 하는 건 ID: 100!
```

**해결:**

```typescript
// 현재 포스트 ID 유지
onUpdate?.({
  ...updatedPost, // API 응답 (원본 글 정보)
  id: post.id, // 현재 보고 있는 포스트 ID
  retweetedPostId: post.retweetedPostId,
});
```

→ **더 나은 방법:** 단순히 `onRefetch()` 호출로 전체 리스트 새로고침

### 8. 테스트 Mock 전략

**문제: Zustand store mocking**

```typescript
// ❌ 작동하지 않음
jest.mock("@/stores/user-store", () => ({
  useUserStore: jest.fn(() => ({ user: {...} })),
}));
```

**해결:**

```typescript
// ✅ selector 패턴 사용
jest.mock("@/stores/user-store", () => ({
  useUserStore: jest.fn((selector) =>
    selector({
      user: { id: "user123", name: "이준혁", ... }
    })
  ),
}));
```

**이유:**

- Zustand는 selector 함수를 받음
- selector를 직접 호출하여 상태 반환

## 📁 프로젝트 구조

```
social_feed/
├── app/                      # Next.js App Router
│   ├── (home)/              # 메인 피드
│   ├── api/                 # API Routes
│   │   ├── posts/          # 게시물 CRUD
│   │   ├── upload/         # 이미지 업로드
│   │   └── bookmarks/      # 북마크
│   ├── compose/            # 글 작성
│   └── profile/            # 프로필
├── components/              # React 컴포넌트
│   ├── ui/                 # shadcn/ui
│   ├── post-card/          # 게시물 카드
│   └── ...
├── hooks/                   # Custom Hooks
├── stores/                  # Zustand Stores
├── fetures/                 # Feature 별 API
├── __tests__/              # Jest 테스트
├── mocks/                   # Mock 데이터
└── public/images/          # 업로드된 이미지

```

## 🚀 CI/CD

### GitHub Actions Workflows

**`.github/workflows/ci.yml`** - 메인 브랜치 CI

- Lint 검사
- Type 체크
- 테스트 실행 (coverage)
- 빌드 검증

**`.github/workflows/pr-check.yml`** - PR 자동 검사

- 모든 CI 단계 실행
- 커버리지 리포트 업로드
- PR에 자동 코멘트

### 실행 조건

```yaml
on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main, develop]
```

## 📊 빌드 결과

```
Route (app)                         Size  First Load JS
┌ ○ /                            32.2 kB         202 kB
├ ○ /compose                     8.34 kB         179 kB
├ ○ /profile                     33.7 kB         204 kB
└ ƒ /api/*                          0 B            0 B

+ First Load JS shared by all     180 kB
```

## 🔍 주요 기술적 결정

### 1. App Router 선택

- Pages Router 대신 App Router 사용
- Server Components와 Client Components 분리
- API Routes로 백엔드 시뮬레이션

### 2. 파일 기반 Mock 데이터

- JSON 파일로 데이터 관리
- fs 모듈로 읽기/쓰기
- 실제 백엔드와 유사한 동작

### 3. Intersection Observer

- 무한 스크롤 구현
- 성능 최적화 (throttle 불필요)
- 브라우저 네이티브 API

### 4. 컴포넌트 설계

- 재사용 가능한 작은 컴포넌트
- Props로 유연한 동작 제어
- 단일 책임 원칙

## 🎯 성능 최적화

1. **이미지 최적화**

   - Next.js Image (자동 최적화)
   - Lazy loading
   - 적절한 sizes 속성

2. **코드 스플리팅**

   - 동적 import
   - Route 기반 분리
   - First Load JS 최소화

3. **캐싱 전략**

   - React Query 캐시
   - Stale-while-revalidate
   - 무효화 최소화

4. **렌더링 최적화**
   - useState로 로컬 상태 관리
   - useCallback, useMemo (필요시)
   - 불필요한 리렌더링 방지

## 📝 라이선스

MIT

## 👤 개발자

이준혁 (ian)
