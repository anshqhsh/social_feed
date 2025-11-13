"use client";

import { useEffect, useState } from "react";
import { PostCard } from "@/components/post-card";
import type { Post } from "@/lib/types/post";
import { fetchPosts } from "@/lib/api/posts";

interface FeedProps {
  initialPosts?: Post[];
}

export function Feed({ initialPosts = [] }: FeedProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialPosts.length === 0) {
      loadPosts(1);
    }
  }, []);

  const loadPosts = async (pageNum: number) => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const response = await fetchPosts(pageNum, 10);
      if (pageNum === 1) {
        setPosts(response.posts);
      } else {
        setPosts((prev) => [...prev, ...response.posts]);
      }
      setHasMore(response.hasMore);
      setPage(response.nextPage);
    } catch (error) {
      console.error("Failed to load posts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdatePost = (updatedPost: Post) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => (post.id === updatedPost.id ? updatedPost : post))
    );
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      loadPosts(page);
    }
  };

  return (
    <div className="w-full max-w-[600px] mx-auto bg-background">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onUpdate={handleUpdatePost} />
      ))}
      {hasMore && (
        <div className="p-4 text-center">
          <button
            onClick={handleLoadMore}
            disabled={isLoading}
            className="text-primary hover:underline text-sm font-medium disabled:opacity-50"
          >
            {isLoading ? "로딩 중..." : "더 보기"}
          </button>
        </div>
      )}
    </div>
  );
}
