import { useEffect, useRef, useState } from "react";

interface UsePullToRefreshOptions {
  onRefresh: () => void | Promise<void>;
  threshold?: number;
  enabled?: boolean;
}

export function usePullToRefresh({
  onRefresh,
  threshold = 80,
  enabled = true,
}: UsePullToRefreshOptions) {
  const [isPulling, setIsPulling] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const startY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const container = containerRef.current;
    if (!container) return;

    let startYValue = 0;

    const handleTouchStart = (e: TouchEvent) => {
      // 스크롤이 맨 위에 있을 때만 작동
      if (container.scrollTop === 0) {
        startYValue = e.touches[0].clientY;
        startY.current = startYValue;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (startY.current === 0 || container.scrollTop > 0 || isRefreshing)
        return;

      const currentY = e.touches[0].clientY;
      const distance = currentY - startY.current;

      // 아래로 당길 때만 (distance > 0)
      if (distance > 0) {
        setIsPulling(true);
        // 최대 거리 제한 (threshold의 1.5배)
        const limitedDistance = Math.min(distance, threshold * 1.5);
        setPullDistance(limitedDistance);

        // 기본 스크롤 동작 방지 (일정 거리 이상일 때만)
        if (distance > 10) {
          e.preventDefault();
        }
      }
    };

    const handleTouchEnd = async () => {
      if (pullDistance >= threshold && !isRefreshing) {
        setIsRefreshing(true);
        try {
          await onRefresh();
        } finally {
          setTimeout(() => {
            setIsRefreshing(false);
            setIsPulling(false);
            setPullDistance(0);
          }, 500);
        }
      } else {
        setIsPulling(false);
        setPullDistance(0);
      }
      startY.current = 0;
    };

    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchmove", handleTouchMove, {
      passive: false,
    });
    container.addEventListener("touchend", handleTouchEnd);

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [enabled, threshold, onRefresh, isRefreshing, pullDistance]);

  return {
    containerRef,
    isPulling,
    pullDistance,
    isRefreshing,
    shouldTrigger: pullDistance >= threshold,
  };
}
