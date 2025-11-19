import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PostCard } from "@/components/post-card";
import type { Post } from "@/fetures/posts/api/types/post";
import * as postsApi from "@/fetures/posts/api/posts";

jest.mock("@/fetures/posts/api/posts");

jest.mock("@/stores/user-store", () => ({
  useUserStore: jest.fn((selector) =>
    selector({
      user: {
        id: "user123",
        name: "이준혁",
        username: "ian",
        profileImage: "https://picsum.photos/40/40?random=99",
        verified: false,
      },
    })
  ),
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

describe("Post Actions Integration Tests", () => {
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
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    likes: 10,
    retweets: 5,
    comments: 3,
    isLiked: false,
    isRetweeted: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("✅ 좋아요 버튼 클릭 시 카운트가 증가하는가?", async () => {
    const user = userEvent.setup();
    const mockToggleLike = jest.spyOn(postsApi, "toggleLike");
    const mockOnUpdate = jest.fn();

    mockToggleLike.mockResolvedValue({
      ...mockPost,
      isLiked: true,
      likes: 11,
    });

    render(<PostCard post={mockPost} onUpdate={mockOnUpdate} />);

    const buttons = screen.getAllByRole("button");
    const likeButton = buttons.find((btn) =>
      btn.querySelector('svg[class*="lucide-heart"]')
    );

    if (likeButton) {
      await user.click(likeButton);

      await waitFor(() => {
        expect(mockToggleLike).toHaveBeenCalledWith(1);
        expect(screen.getByText("11")).toBeInTheDocument();
      });
    }
  });

  it("✅ 리트윗 버튼 클릭 시 다이얼로그가 열리는가?", async () => {
    const user = userEvent.setup();

    render(<PostCard post={mockPost} />);

    const buttons = screen.getAllByRole("button");
    const retweetButton = buttons.find((btn) =>
      btn.querySelector('svg[class*="lucide-repeat"]')
    );

    if (retweetButton) {
      await user.click(retweetButton);

      await waitFor(() => {
        expect(
          screen.getByText("이 게시물을 리트윗하시겠습니까?")
        ).toBeInTheDocument();
      });
    }
  });

  it("✅ 댓글 버튼 클릭 시 다이얼로그가 열리는가?", async () => {
    const user = userEvent.setup();

    render(<PostCard post={mockPost} />);

    const buttons = screen.getAllByRole("button");
    const commentButton = buttons.find((btn) =>
      btn.querySelector('svg[class*="lucide-message-circle"]')
    );

    if (commentButton) {
      await user.click(commentButton);

      await waitFor(() => {
        expect(screen.getByText(/Replying to/)).toBeInTheDocument();
      });
    }
  });

  it("isLiked가 true면 좋아요 버튼이 활성화 상태인가?", () => {
    const likedPost = { ...mockPost, isLiked: true };
    render(<PostCard post={likedPost} />);

    const buttons = screen.getAllByRole("button");
    const likeButton = buttons.find((btn) =>
      btn.querySelector('svg[class*="lucide-heart"]')
    );

    expect(likeButton?.querySelector("svg")).toHaveClass("fill-current");
  });

  it("isRetweeted가 true면 리트윗 표시가 보이는가?", () => {
    const retweetedPost = { ...mockPost, isRetweeted: true };
    render(<PostCard post={retweetedPost} />);

    expect(screen.getByText("리트윗했습니다")).toBeInTheDocument();
  });
});
