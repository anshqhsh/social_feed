import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

interface UseInfiniteScrollOptions {
  threshold?: number;
  root?: Element | null;
  rootMargin?: string;
  enabled?: boolean;
  hasMore?: boolean;
  isLoading?: boolean;
}

interface UseInfiniteScrollReturn {
  targetRef: (node?: Element | null) => void;
  isIntersecting: boolean;
}

export const useInfiniteScroll = (
  options: UseInfiniteScrollOptions = {}
): UseInfiniteScrollReturn => {
  const {
    threshold = 0.1,
    root = null,
    rootMargin = "0px",
    enabled = true,
    hasMore = false,
    isLoading = false,
  } = options;

  const { ref, inView } = useInView({
    threshold,
    root,
    rootMargin,
    skip: !enabled || !hasMore || isLoading,
  });

  return {
    targetRef: ref,
    isIntersecting: inView,
  };
};
