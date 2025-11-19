import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PostComposer } from "@/components/post-composer";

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

describe("PostComposer Component", () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockOnSubmit.mockResolvedValue(undefined);
  });

  it("✅ 게시물 작성 시 글자 수 제한이 적용되는가?", async () => {
    const user = userEvent.setup();
    const MAX_LENGTH = 280;

    render(<PostComposer type="post" onSubmit={mockOnSubmit} />);

    const textarea = screen.getByPlaceholderText(
      "무슨 일이 일어나고 있나요?"
    ) as HTMLTextAreaElement;

    // textarea에 maxLength 속성이 280으로 설정되어 있는지 확인
    expect(textarea).toHaveAttribute("maxLength", String(MAX_LENGTH));

    // 280자 정확히 입력
    const text280 = "a".repeat(280);
    await user.clear(textarea);
    await user.type(textarea, text280);

    // 280자는 허용되므로 버튼 활성화
    const submitButton = screen.getByRole("button", { name: /게시/ });
    await waitFor(() => {
      expect(submitButton).not.toBeDisabled();
    });

    // maxLength로 인해 280자 이상은 입력되지 않음
    expect(textarea.value.length).toBe(280);
  });

  it("남은 글자 수가 표시되는가?", async () => {
    const user = userEvent.setup();
    render(<PostComposer type="post" onSubmit={mockOnSubmit} />);

    const textarea = screen.getByPlaceholderText("무슨 일이 일어나고 있나요?");

    // 280자 표시되어야 함
    expect(screen.getByText("280")).toBeInTheDocument();

    // 10자 입력
    await user.type(textarea, "1234567890");

    // 270자 표시되어야 함
    await waitFor(() => {
      expect(screen.getByText("270")).toBeInTheDocument();
    });
  });

  it("내용이 비어있으면 게시 버튼이 비활성화되는가?", () => {
    render(<PostComposer type="post" onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByRole("button", { name: /게시/ });
    expect(submitButton).toBeDisabled();
  });

  it("게시물 작성 후 onSubmit이 호출되는가?", async () => {
    const user = userEvent.setup();
    render(<PostComposer type="post" onSubmit={mockOnSubmit} />);

    const textarea = screen.getByPlaceholderText("무슨 일이 일어나고 있나요?");
    await user.type(textarea, "테스트 게시물");

    const submitButton = screen.getByRole("button", { name: /게시/ });
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith("테스트 게시물", []);
    });
  });

  it("취소 버튼이 있으면 표시되는가?", () => {
    const mockOnCancel = jest.fn();
    render(
      <PostComposer
        type="reply"
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
      />
    );

    const cancelButton = screen.getByRole("button", { name: /취소/ });
    expect(cancelButton).toBeInTheDocument();
  });
});
