"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { PostList } from "@/components/post-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUserStore } from "@/stores/user-store";
import { usePosts } from "@/hooks/use-posts";

import { useBookmarkedPosts } from "@/hooks/use-bookmarked-posts";
import { PostCard } from "@/components/post-card";

export default function MyPostsPage() {
  const user = useUserStore((state) => state.user);
  const [activeTab, setActiveTab] = useState("posts");

  // 작성한 글
  const {
    posts: myPosts,
    loading: postsLoading,
    loadingMore: postsLoadingMore,
    hasMore: postsHasMore,
    error: postsError,
    targetRef: postsTargetRef,
    refetch: postsRefetch,
    updatePost,
  } = usePosts({ username: user?.username });

  // 저장한 포스트
  const {
    posts: bookmarkedPosts,
    loading: bookmarkedLoading,
    loadingMore: bookmarkedLoadingMore,
    hasMore: bookmarkedHasMore,
    error: bookmarkedError,
    targetRef: bookmarkedTargetRef,
    refetch: bookmarkedRefetch,
  } = useBookmarkedPosts();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="w-full max-w-[600px] mx-auto bg-background">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="posts">작성한 글</TabsTrigger>
            <TabsTrigger value="bookmarked">저장한 포스트</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-0">
            <PostList
              posts={myPosts}
              loading={postsLoading}
              loadingMore={postsLoadingMore}
              hasMore={postsHasMore}
              error={postsError}
              targetRef={postsTargetRef}
              refetch={postsRefetch}
              updatePost={updatePost}
              emptyMessage="작성한 글이 없습니다."
            />
          </TabsContent>

          <TabsContent value="bookmarked" className="mt-0">
            <PostList
              posts={bookmarkedPosts}
              loading={bookmarkedLoading}
              loadingMore={bookmarkedLoadingMore}
              hasMore={bookmarkedHasMore}
              error={bookmarkedError}
              targetRef={bookmarkedTargetRef}
              refetch={bookmarkedRefetch}
              updatePost={updatePost}
              emptyMessage="저장한 포스트가 없습니다."
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
