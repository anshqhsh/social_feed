import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ComposeCard } from "@/components/compose-card";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as postsApi from "@/fetures/posts/api/posts";
import { MAX_POST_TEXT_LENGTH } from "@/constants/policy";

// Mock API
jest.mock("@/fetures/posts/api/posts", () => ({
  createPost: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    back: jest.fn(),
  })),
}));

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

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt: string }) => (
    <img src={src} alt={alt} />
  ),
}));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe("ComposeCard Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("✅ 게시물 작성 시 글자 수 제한이 적용되는가?", async () => {
    const user = userEvent.setup();

    render(<ComposeCard />, { wrapper });

    const textarea = screen.getByPlaceholderText(
      /무슨 일이 일어나고 있나요/i
    ) as HTMLTextAreaElement;

    expect(textarea).toHaveAttribute("maxLength", String(MAX_POST_TEXT_LENGTH));

    // 최대 길이까지 입력 시도
    const longText = "a".repeat(MAX_POST_TEXT_LENGTH);
    await user.type(textarea, longText);

    expect(textarea).toHaveValue(longText);
    expect(textarea.value.length).toBeLessThanOrEqual(MAX_POST_TEXT_LENGTH);
  });

  it("글자 수 카운터가 표시되는가?", async () => {
    render(<ComposeCard />, { wrapper });

    // 초기 최대 글자 수 표시
    expect(screen.getByText(String(MAX_POST_TEXT_LENGTH))).toBeInTheDocument();
  });

  it("텍스트 입력이 정상적으로 작동하는가?", async () => {
    const user = userEvent.setup();

    render(<ComposeCard />, { wrapper });

    const textarea = screen.getByPlaceholderText(/무슨 일이/i);
    await user.type(textarea, "테스트 게시물");

    expect(textarea).toHaveValue("테스트 게시물");
  });

  it("이미지 업로드 버튼이 있는가?", () => {
    render(<ComposeCard />, { wrapper });

    const imageInput = screen.getByLabelText(/이미지 업로드/i);
    expect(imageInput).toBeInTheDocument();
  });

  it("게시 버튼이 있는가?", () => {
    render(<ComposeCard />, { wrapper });

    const submitButton = screen.getByRole("button", { name: /게시/i });
    expect(submitButton).toBeInTheDocument();
  });

  it("빈 내용일 때 게시 버튼이 비활성화되는가?", () => {
    render(<ComposeCard />, { wrapper });

    const submitButton = screen.getByRole("button", { name: /게시/i });
    expect(submitButton).toBeDisabled();
  });
});
