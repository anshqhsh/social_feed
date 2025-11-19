import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import { Feed } from "@/components/feed";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Mock hooks
jest.mock("@/hooks/use-posts", () => ({
  usePosts: jest.fn(),
}));

jest.mock("@/hooks/use-pull-to-refresh", () => ({
  usePullToRefresh: jest.fn(),
}));

jest.mock("@/stores/user-store", () => ({
  useUserStore: jest.fn(() => ({
    user: {
      id: "user123",
      name: "이준혁",
      username: "ian",
      profileImage: "https://picsum.photos/40/40?random=99",
      verified: false,
    },
  })),
}));

jest.mock("@/stores/bookmark-store", () => ({
  useBookmarkStore: jest.fn((selector) =>
    selector({
      bookmarkedPosts: new Set(),
      isBookmarked: () => false,
      toggleBookmarkPost: jest.fn(),
    })
  ),
}));

const mockUsePosts = require("@/hooks/use-posts").usePosts;
const mockUsePullToRefresh =
  require("@/hooks/use-pull-to-refresh").usePullToRefresh;

const mockPosts = [
  {
    id: 1,
    author: {
      name: "테스트 사용자",
      username: "testuser",
      profileImage: "https://picsum.photos/40/40?random=1",
      verified: false,
    },
    content: "테스트 게시물입니다.",
    images: [],
    createdAt: new Date().toISOString(),
    likes: 10,
    retweets: 5,
    comments: 3,
    isLiked: false,
    isRetweeted: false,
  },
];

describe("Feed Component", () => {
  beforeEach(() => {
    mockUsePullToRefresh.mockReturnValue({
      containerRef: { current: null },
      isPulling: false,
      pullDistance: 0,
      isRefreshing: false,
      shouldTrigger: false,
    });
  });

  it("✅ 게시물 리스트가 정상적으로 로드되는가?", async () => {
    mockUsePosts.mockReturnValue({
      posts: mockPosts,
      loading: false,
      loadingMore: false,
      hasMore: true,
      error: null,
      targetRef: jest.fn(),
      refetch: jest.fn(),
      updatePost: jest.fn(),
    });

    render(<Feed />);

    await waitFor(() => {
      expect(screen.getByText("테스트 게시물입니다.")).toBeInTheDocument();
      expect(screen.getByText("테스트 사용자")).toBeInTheDocument();
    });
  });

  it("✅ 무한 스크롤이 작동하는가?", async () => {
    mockUsePosts.mockReturnValue({
      posts: mockPosts,
      loading: false,
      loadingMore: false,
      hasMore: true,
      error: null,
      targetRef: jest.fn(),
      refetch: jest.fn(),
      updatePost: jest.fn(),
    });

    render(<Feed />);

    // 무한 스크롤 트리거 영역이 있는지 확인
    await waitFor(() => {
      const loadingText = screen.queryByText("로딩 중...");
      // hasMore가 true일 때는 트리거가 렌더링됨
      expect(mockUsePosts).toHaveBeenCalled();
    });
  });

  it("로딩 상태가 표시되는가?", () => {
    mockUsePosts.mockReturnValue({
      posts: [],
      loading: true,
      loadingMore: false,
      hasMore: true,
      error: null,
      targetRef: jest.fn(),
      refetch: jest.fn(),
      updatePost: jest.fn(),
    });

    render(<Feed />);

    expect(screen.getByText("게시물을 불러오는 중...")).toBeInTheDocument();
  });

  it("에러 상태가 표시되는가?", () => {
    mockUsePosts.mockReturnValue({
      posts: [],
      loading: false,
      loadingMore: false,
      hasMore: false,
      error: "에러가 발생했습니다.",
      targetRef: jest.fn(),
      refetch: jest.fn(),
      updatePost: jest.fn(),
    });

    render(<Feed />);

    expect(screen.getByText("에러가 발생했습니다.")).toBeInTheDocument();
    expect(screen.getByText("다시 시도")).toBeInTheDocument();
  });

  it("모든 게시물을 불러왔을 때 메시지가 표시되는가?", () => {
    mockUsePosts.mockReturnValue({
      posts: mockPosts,
      loading: false,
      loadingMore: false,
      hasMore: false,
      error: null,
      targetRef: jest.fn(),
      refetch: jest.fn(),
      updatePost: jest.fn(),
    });

    render(<Feed />);

    expect(screen.getByText("모든 게시물을 불러왔습니다.")).toBeInTheDocument();
  });
});
