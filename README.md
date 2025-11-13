📋 과제 개요
트위터/X와 유사한 소셜 미디어 피드 서비스의 프론트엔드를 개발하는 과제입니다.
사용자가 게시물을 보고, 검색하고, 상호작용할 수 있는 직관적이고 반응이 빠른 피드 화면을 만들어주세요.

제출 기한: 과제 수령일로부터 7일(일주일) (주말 포함)
기술 스택: Nextjs, React
🎯 핵심 요구사항

1. 메인 피드 화면 구현
   1-1. 게시물 리스트 (/)
   무한 스크롤 또는 페이지네이션으로 게시물 목록 표시
   각 게시물 카드에 포함될 정보:
   작성자 정보 (프로필 이미지, 이름, 사용자명)
   게시물 내용 (텍스트, 이미지)
   작성 시간 (상대적 시간: "3분 전", "1시간 전")
   상호작용 버튼 (좋아요, 리트윗, 댓글 수)
   1-2. 게시물 작성 (/compose)
   게시물 작성 모달 또는 별도 페이지
   텍스트 입력 (최대 280자 제한)
   이미지 첨부 기능 (미리보기 포함)
   실시간 글자 수 카운터
   작성 완료 후 피드에 새 게시물 반영
2. 상호작용 기능
   2-1. 좋아요 시스템
   게시물별 좋아요 버튼 (하트 아이콘)
   클릭 시 애니메이션 효과 및 카운트 증가/감소
   낙관적 업데이트 (즉시 UI 반영 후 서버 동기화)
   🧪 테스트 케이스
   Easy Level (10개)
   ✅ 게시물 리스트가 정상적으로 로드되는가?
   ✅ 무한 스크롤 또는 페이지네이션이 작동하는가?
   ✅ 상대적 시간 표시가 정확한가? ("방금 전", "1시간 전" 등)
   ✅ 좋아요 버튼이 정상 작동하는가?
   ✅ 리트윗 버튼이 정상 작동하는가?
   ✅ 게시물 작성 시 글자 수 제한이 적용되는가?
   ✅ 반응형 디자인이 모바일에서 정상 작동하는가?
   📦 더미 데이터
   게시물 데이터 (posts.json)
   const posts = [
   {
   id: 1,
   author: {
   name: "김개발",
   username: "kimdev",
   profileImage: "https://picsum.photos/40/40?random=1",
   verified: true
   },
   content: "오늘 React 18의 새로운 기능들을 공부했습니다! Concurrent Features가 정말 흥미롭네요 🚀 #React #개발자",
   images: ["https://picsum.photos/500/300?random=1"],
   createdAt: "2024-01-15T10:30:00Z",
   likes: 42,
   retweets: 12,
   comments: 8,
   isLiked: false,
   isRetweeted: false
   },
   {
   id: 2,
   author: {
   name: "이디자인",
   username: "leedesign",
   profileImage: "https://picsum.photos/40/40?random=2",
   verified: false
   },
   content: "새로운 디자인 시스템을 만들고 있어요. 일관성 있는 컴포넌트 라이브러리의 중요성을 다시 한번 느낍니다 ✨",
   images: [],
   createdAt: "2024-01-15T09:15:00Z",
   likes: 28,
   retweets: 5,
   comments: 3,
   isLiked: true,
   isRetweeted: false
   },
   // ... 총 50개 이상의 더미 데이터
   ];
   사용자 데이터
   const currentUser = {
   id: "user123",
   name: "내 이름",
   username: "myusername",
   profileImage: "https://picsum.photos/40/40?random=99",
   verified: false
   };
   ✨ 추가 개선 아이디어 (선택사항)
   UX 개선
   스켈레톤 로딩 적용
   풀 투 리프레시 (모바일)
   이미지 확대보기 모달
   게시물 북마크 기능
   기술적 개선
   TypeScript 적용
   Storybook 컴포넌트 문서화
   Jest + Testing Library 테스트
   PWA 기능
   고급 기능
   실시간 알림 시뮬레이션
   이미지 lazy loading
   텍스트 하이라이팅 (해시태그, 멘션)
   게시물 스레드 기능
   🌐 API 시뮬레이션
   실제 백엔드 대신 다음과 같이 구현해주세요:

게시물 조회
// 무한 스크롤용
const fetchPosts = async (page = 1, limit = 10) => {
// 로컬 데이터에서 페이지네이션 시뮬레이션
await new Promise(resolve => setTimeout(resolve, 1000)); // 로딩 시뮬레이션
return mockPosts.slice((page - 1) _ limit, page _ limit);
};
좋아요/리트윗
const toggleLike = async (postId) => {
await new Promise(resolve => setTimeout(resolve, 300));
// 로컬 상태 업데이트
return { success: true };
};
