"use client";

import { PostCard } from "@/components/post-card";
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

  if (loading) {
    return (
      <div className="w-full max-w-[600px] mx-auto bg-background">
        <div className="p-8 text-center text-muted-foreground">
          게시물을 불러오는 중...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-[600px] mx-auto bg-background">
        <div className="p-8 text-center">
          <p className="text-destructive mb-4">{error}</p>
          <button
            onClick={() => refetch()}
            className="text-primary hover:underline text-sm font-medium"
          >
            다시 시도
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[600px] mx-auto bg-background">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onUpdate={updatePost} />
      ))}

      {/* 무한 스크롤 트리거 */}
      {hasMore && (
        <div ref={targetRef} className="p-4 text-center">
          {loadingMore && (
            <p className="text-muted-foreground text-sm">로딩 중...</p>
          )}
        </div>
      )}

      {/* 더 이상 불러올 게시물이 없을 때 */}
      {!hasMore && posts.length > 0 && (
        <div className="p-4 text-center">
          <p className="text-muted-foreground text-sm">
            모든 게시물을 불러왔습니다.
          </p>
        </div>
      )}
    </div>
  );
}
