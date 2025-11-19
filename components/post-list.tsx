"use client";

import { PostCard } from "@/components/post-card";
import type { Post } from "@/fetures/posts/api/types/post";

interface PostListProps {
  posts: Post[];
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  targetRef: (node?: Element | null) => void;
  refetch: () => void;
  updatePost?: (updatedPost: Post) => void;
  emptyMessage?: string;
  className?: string;
}

export function PostList({
  posts,
  loading,
  loadingMore,
  hasMore,
  error,
  targetRef,
  refetch,
  updatePost,
  emptyMessage,
}: PostListProps) {
  const loadingContent = (
    <div className="p-8 text-center text-muted-foreground">
      게시물을 불러오는 중...
    </div>
  );

  const errorContent = (
    <div className="p-8 text-center">
      <p className="text-destructive mb-4">{error}</p>
      <button
        onClick={() => refetch()}
        className="text-primary hover:underline text-sm font-medium"
      >
        다시 시도
      </button>
    </div>
  );

  const emptyContent = emptyMessage ? (
    <div className="p-8 text-center">
      <p className="text-muted-foreground">{emptyMessage}</p>
    </div>
  ) : null;

  if (loading) {
    return loadingContent;
  }

  if (error) {
    return errorContent;
  }

  if (posts.length === 0 && emptyMessage) {
    return emptyContent;
  }

  const content = (
    <div className="container mx-auto max-w-[600px] px-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onUpdate={updatePost}
          onRefetch={refetch}
        />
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

  return content;
}
