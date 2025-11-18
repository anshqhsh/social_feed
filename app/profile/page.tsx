"use client";

import { useState } from "react";
import { ProfileHeader } from "@/components/profile-header";
import { PostList } from "@/components/post-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUserStore } from "@/stores/user-store";
import { usePosts } from "@/hooks/use-posts";
import { useBookmarkedPosts } from "@/hooks/use-bookmarked-posts";
import { MessageSquare, Image as ImageIcon } from "lucide-react";

export default function ProfilePage() {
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
  console.log(myPosts);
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

  // 이미지가 있는 포스트만 필터링

  return (
    <div className="bg-background">
      <div className="w-full max-w-[600px] mx-auto bg-background">
        {/* 프로필 헤더 */}
        {user && <ProfileHeader user={user} />}

        {/* 탭 메뉴 */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="min-w-[200px]">
            <TabsTrigger value="posts" className="py-3">
              게시물
            </TabsTrigger>
            <TabsTrigger value="bookmarked" className="py-3">
              저장됨
            </TabsTrigger>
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
              emptyMessage="저장한 포스트가 없습니다."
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
              // updatePost={updatePost}
              emptyMessage="저장한 포스트가 없습니다."
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
