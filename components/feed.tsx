"use client";

import { PostList } from "@/components/post-list";
import { usePosts } from "@/hooks/use-posts";
import { useUpdatePost } from "@/hooks/use-update-post";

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

  return (
    <div className="w-full max-w-[600px] mx-auto bg-background">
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
