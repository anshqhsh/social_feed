import { useEffect, useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchBookmarkedPosts } from "@/fetures/posts/api/posts";
import { useInfiniteScroll } from "./use-infinite-scroll";
import type { Post, FetchPostsResponse } from "@/fetures/posts/api/types/post";
import { useUpdatePost } from "./use-update-post";

interface UseBookmarkedPostsOptions {
  pageSize?: number;
  threshold?: number;
}

interface UseBookmarkedPostsReturn {
  posts: Post[];
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  targetRef: (node?: Element | null) => void;
  refetch: () => void;
  updatePost: (updatedPost: Post) => void;
}

export function useBookmarkedPosts(
  options: UseBookmarkedPostsOptions = {}
): UseBookmarkedPostsReturn {
  const { pageSize = 10, threshold = 0.1 } = options;
  const { updatePost } = useUpdatePost();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["bookmarked-posts"],
    queryFn: ({ pageParam = 1 }: { pageParam: number }) =>
      fetchBookmarkedPosts(pageParam, pageSize),
    getNextPageParam: (lastPage: FetchPostsResponse) =>
      lastPage.hasMore ? lastPage.nextPage : undefined,
    initialPageParam: 1,
  });

  // 모든 페이지의 게시물을 하나의 배열로 합치기
  const posts = useMemo(
    () => data?.pages.flatMap((page) => page.posts) ?? [],
    [data?.pages]
  );

  // Intersection Observer로 무한 스크롤 감지
  const { targetRef, isIntersecting } = useInfiniteScroll({
    threshold,
    enabled: true,
    hasMore: hasNextPage ?? false,
    isLoading: isFetchingNextPage,
  });

  // 자동으로 다음 페이지 로드
  useEffect(() => {
    if (isIntersecting && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [isIntersecting, hasNextPage, isFetchingNextPage, fetchNextPage]);

  // 파생 상태 계산
  const loading = isFetching && !isFetchingNextPage;
  const loadingMore = isFetchingNextPage;
  const hasMore = hasNextPage ?? false;
  const errorMessage = error
    ? error instanceof Error
      ? error.message
      : "저장한 포스트를 불러오는데 실패했습니다."
    : null;

  return {
    posts,
    loading,
    loadingMore,
    hasMore,
    error: errorMessage,
    targetRef,
    refetch,
    updatePost,
  };
}
