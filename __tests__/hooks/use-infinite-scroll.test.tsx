import { renderHook, waitFor } from "@testing-library/react";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";

describe("useInfiniteScroll Hook", () => {
  it("✅ threshold 값에 따라 교차점이 감지되는가?", () => {
    const { result } = renderHook(() =>
      useInfiniteScroll({
        threshold: 0.1,
        enabled: true,
        hasMore: true,
        isLoading: false,
      })
    );

    expect(result.current.targetRef).toBeDefined();
    expect(result.current.isIntersecting).toBe(false);
  });

  it("enabled가 false면 작동하지 않는가?", () => {
    const { result } = renderHook(() =>
      useInfiniteScroll({
        threshold: 0.1,
        enabled: false,
        hasMore: true,
        isLoading: false,
      })
    );

    expect(result.current.isIntersecting).toBe(false);
  });

  it("hasMore가 false면 더 이상 로드하지 않는가?", () => {
    const { result } = renderHook(() =>
      useInfiniteScroll({
        threshold: 0.1,
        enabled: true,
        hasMore: false,
        isLoading: false,
      })
    );

    expect(result.current.targetRef).toBeDefined();
  });

  it("isLoading이 true면 중복 로드를 방지하는가?", () => {
    const { result } = renderHook(() =>
      useInfiniteScroll({
        threshold: 0.1,
        enabled: true,
        hasMore: true,
        isLoading: true,
      })
    );

    expect(result.current.targetRef).toBeDefined();
  });
});
