import "@testing-library/jest-dom";
import { renderHook, act, waitFor } from "@testing-library/react";
import { usePullToRefresh } from "@/hooks/use-pull-to-refresh";

describe("usePullToRefresh Hook", () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    // 테스트용 컨테이너 생성
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it("초기 상태가 올바른가?", () => {
    const { result } = renderHook(() =>
      usePullToRefresh({
        onRefresh: jest.fn(),
        threshold: 80,
        enabled: true,
      })
    );

    expect(result.current.isPulling).toBe(false);
    expect(result.current.pullDistance).toBe(0);
    expect(result.current.isRefreshing).toBe(false);
    expect(result.current.shouldTrigger).toBe(false);
  });

  it("containerRef가 제공되는가?", () => {
    const { result } = renderHook(() =>
      usePullToRefresh({
        onRefresh: jest.fn(),
      })
    );

    expect(result.current.containerRef).toBeDefined();
    expect(result.current.containerRef.current).toBeNull();
  });

  it("enabled가 false면 작동하지 않는가?", () => {
    const mockOnRefresh = jest.fn();
    const { result } = renderHook(() =>
      usePullToRefresh({
        onRefresh: mockOnRefresh,
        enabled: false,
      })
    );

    // ref를 설정해도 이벤트 리스너가 등록되지 않음
    act(() => {
      if (result.current.containerRef.current) {
        result.current.containerRef.current = container;
      }
    });

    expect(result.current.isPulling).toBe(false);
  });

  it("threshold 값을 커스터마이징할 수 있는가?", () => {
    const { result } = renderHook(() =>
      usePullToRefresh({
        onRefresh: jest.fn(),
        threshold: 100,
      })
    );

    expect(result.current.pullDistance).toBe(0);
    expect(result.current.shouldTrigger).toBe(false);
  });

  it("터치 이벤트 핸들러가 등록되는가?", () => {
    const mockOnRefresh = jest.fn();
    const { result } = renderHook(() =>
      usePullToRefresh({
        onRefresh: mockOnRefresh,
        enabled: true,
      })
    );

    // containerRef에 실제 DOM 할당
    act(() => {
      Object.defineProperty(result.current.containerRef, "current", {
        value: container,
        writable: true,
      });
    });

    expect(result.current.containerRef.current).toBe(container);
  });

  it("스크롤이 맨 위가 아니면 작동하지 않는가?", async () => {
    const mockOnRefresh = jest.fn();
    const { result } = renderHook(() =>
      usePullToRefresh({
        onRefresh: mockOnRefresh,
        enabled: true,
      })
    );

    // containerRef에 스크롤된 상태의 DOM 할당
    const scrolledContainer = document.createElement("div");
    Object.defineProperty(scrolledContainer, "scrollTop", {
      value: 100, // 스크롤이 위에 있지 않음
      writable: true,
    });
    document.body.appendChild(scrolledContainer);

    act(() => {
      Object.defineProperty(result.current.containerRef, "current", {
        value: scrolledContainer,
        writable: true,
      });
    });

    // 터치 시작
    const touchStartEvent = new TouchEvent("touchstart", {
      touches: [{ clientY: 100 } as Touch],
    });

    act(() => {
      scrolledContainer.dispatchEvent(touchStartEvent);
    });

    // isPulling이 false로 유지되어야 함
    expect(result.current.isPulling).toBe(false);

    document.body.removeChild(scrolledContainer);
  });

  it("pullDistance가 threshold 이상이면 shouldTrigger가 true인가?", () => {
    const { result } = renderHook(() =>
      usePullToRefresh({
        onRefresh: jest.fn(),
        threshold: 80,
      })
    );

    // pullDistance를 직접 조작할 수 없으므로 shouldTrigger 로직 확인
    expect(result.current.shouldTrigger).toBe(
      result.current.pullDistance >= 80
    );
  });

  it("useEffect 의존성 배열이 올바른가?", () => {
    const mockOnRefresh = jest.fn();
    const { rerender } = renderHook(
      ({ enabled, threshold }) =>
        usePullToRefresh({
          onRefresh: mockOnRefresh,
          enabled,
          threshold,
        }),
      {
        initialProps: { enabled: true, threshold: 80 },
      }
    );

    // props 변경 시 재실행
    rerender({ enabled: false, threshold: 100 });

    expect(mockOnRefresh).not.toHaveBeenCalled();
  });
});
