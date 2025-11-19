"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedCountProps {
  count: number;
  className?: string;
}

/**
 * 숫자가 변경될 때 애니메이션 효과를 적용하는 컴포넌트
 */
export function AnimatedCount({ count, className }: AnimatedCountProps) {
  const [displayCount, setDisplayCount] = useState(count);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevCountRef = useRef(count);

  useEffect(() => {
    if (prevCountRef.current !== count) {
      setIsAnimating(true);
      setDisplayCount(count);

      // 애니메이션 완료 후 상태 초기화
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 300);

      prevCountRef.current = count;

      return () => clearTimeout(timer);
    }
  }, [count]);

  return (
    <span
      className={cn(
        "inline-block transition-all duration-300 ease-out",
        isAnimating && "scale-145 text-primary",
        className
      )}
    >
      {displayCount}
    </span>
  );
}
