import { useQueryClient } from "@tanstack/react-query";
import type { Post } from "@/fetures/posts/api/types/post";
import type { FetchPostsResponse } from "@/fetures/posts/api/types/post";

/**
 * 게시물 업데이트를 위한 커스텀 훅
 * React Query 캐시를 직접 업데이트하여 낙관적 업데이트를 수행합니다.
 */
export function useUpdatePost() {
  const queryClient = useQueryClient();

  const updatePost = (updatedPost: Post) => {
    // 모든 posts 관련 쿼리를 찾아서 업데이트
    // ["posts", undefined], ["posts", "username"] 등
    queryClient.setQueriesData<{ pages: FetchPostsResponse[] }>(
      { queryKey: ["posts"] },
      (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            posts: page.posts.map((post) =>
              post.id === updatedPost.id ? updatedPost : post
            ),
          })),
        };
      }
    );

    // 북마크된 포스트 목록도 업데이트
    queryClient.setQueriesData<{ pages: FetchPostsResponse[] }>(
      { queryKey: ["bookmarked-posts"] },
      (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            posts: page.posts.map((post) =>
              post.id === updatedPost.id ? updatedPost : post
            ),
          })),
        };
      }
    );
  };

  return { updatePost };
}
