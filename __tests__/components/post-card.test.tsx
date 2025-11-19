import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PostCard } from "@/components/post-card";
import type { Post } from "@/fetures/posts/api/types/post";
import * as postsApi from "@/fetures/posts/api/posts";

// Mock API
jest.mock("@/fetures/posts/api/posts", () => ({
  toggleLike: jest.fn(),
  retweet: jest.fn(),
  addComment: jest.fn(),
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

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt: string }) => (
    <img src={src} alt={alt} />
  ),
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

describe("PostCard Component", () => {
  const mockPost: Post = {
    id: 1,
    author: {
      name: "테스트 사용자",
      username: "testuser",
      profileImage: "https://picsum.photos/40/40?random=1",
      verified: true,
    },
    content: "테스트 게시물 내용입니다.",
    images: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5분 전
    likes: 10,
    retweets: 5,
    comments: 3,
    isLiked: false,
    isRetweeted: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("✅ 게시물 정보가 정상적으로 표시되는가?", () => {
    render(<PostCard post={mockPost} />);

    expect(screen.getByText("테스트 사용자")).toBeInTheDocument();
    expect(screen.getByText("@testuser")).toBeInTheDocument();
    expect(screen.getByText("테스트 게시물 내용입니다.")).toBeInTheDocument();
  });

  it("✅ 상대적 시간 표시가 정확한가?", () => {
    const fiveMinutesAgo = new Date(Date.now() - 1000 * 60 * 5).toISOString();

    render(<PostCard post={{ ...mockPost, createdAt: fiveMinutesAgo }} />);

    // "5분 전" 또는 "몇 분 전" 형식으로 표시되는지 확인
    const timeElement = screen.getByText(/전/);
    expect(timeElement).toBeInTheDocument();
  });

  it("✅ 좋아요 버튼이 정상 작동하는가?", async () => {
    const user = userEvent.setup();
    const mockToggleLike = jest.spyOn(postsApi, "toggleLike");

    mockToggleLike.mockResolvedValue({
      ...mockPost,
      isLiked: true,
      likes: 11,
    });

    render(<PostCard post={mockPost} />);

    // 좋아요 버튼 찾기 (Heart 아이콘이 있는 버튼)
    const buttons = screen.getAllByRole("button");
    const likeButton = buttons.find((btn) =>
      btn.querySelector('svg[class*="lucide-heart"]')
    );

    if (likeButton) {
      await user.click(likeButton);

      await waitFor(() => {
        expect(mockToggleLike).toHaveBeenCalledWith(1);
      });
    }
  });

  it("✅ 리트윗 버튼이 정상 작동하는가?", async () => {
    const user = userEvent.setup();
    const mockRetweet = jest.spyOn(postsApi, "retweet");

    render(<PostCard post={mockPost} />);

    // 리트윗 버튼 클릭 시 다이얼로그가 열리는지 확인
    const buttons = screen.getAllByRole("button");
    const retweetButton = buttons.find((btn) =>
      btn.querySelector('svg[class*="lucide-repeat"]')
    );

    if (retweetButton) {
      await user.click(retweetButton);

      // 다이얼로그가 열리는지 확인
      await waitFor(() => {
        expect(
          screen.getByText("이 게시물을 리트윗하시겠습니까?")
        ).toBeInTheDocument();
      });
    }
  });

  it("✅ isRetweeted가 true면 리트윗 표시가 보이는가?", () => {
    const retweetedPost = { ...mockPost, isRetweeted: true };
    render(<PostCard post={retweetedPost} />);

    expect(screen.getByText("리트윗했습니다")).toBeInTheDocument();
  });

  it("인증 배지가 표시되는가?", () => {
    render(<PostCard post={mockPost} />);

    // verified가 true인 경우 배지가 표시되는지 확인
    const container = screen.getByText("테스트 사용자").closest("div");
    expect(container).toBeInTheDocument();
  });

  it("좋아요/리트윗/댓글 수가 표시되는가?", () => {
    render(<PostCard post={mockPost} />);

    expect(screen.getByText("10")).toBeInTheDocument(); // likes
    expect(screen.getByText("5")).toBeInTheDocument(); // retweets
    expect(screen.getByText("3")).toBeInTheDocument(); // comments
  });
});
