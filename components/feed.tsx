"use client";

import { PostList } from "@/components/post-list";
import { usePosts } from "@/hooks/use-posts";
import { usePullToRefresh } from "@/hooks/use-pull-to-refresh";
import { Loader2 } from "lucide-react";

export function Feed() {
  const {
    posts,
    loading,
    loadingMore,
    hasMore,
    error,
    targetRef,
    refetch,
    updatePost,
  } = usePosts();

  const { containerRef, isPulling, pullDistance, isRefreshing, shouldTrigger } =
    usePullToRefresh({
      onRefresh: async () => {
        await refetch();
      },
      threshold: 80,
      enabled: !loading,
    });

  return (
    <div
      ref={containerRef}
      className="w-full  mx-auto bg-background overflow-y-auto h-screen"
    >
      {/* Pull to Refresh 인디케이터 */}
      {(isPulling || isRefreshing) && (
        <div
          className="flex items-center justify-center py-4 transition-all"
          style={{
            opacity: pullDistance / 80,
          }}
        >
          <Loader2
            className={`h-6 w-6 text-primary ${
              isRefreshing || shouldTrigger ? "animate-spin" : ""
            }`}
          />
        </div>
      )}

      <PostList
        posts={posts}
        loading={loading}
        loadingMore={loadingMore}
        hasMore={hasMore}
        error={error}
        targetRef={targetRef}
        refetch={refetch}
        updatePost={updatePost}
        className="w-full max-w-[600px] mx-auto bg-background"
      />
    </div>
  );
}
