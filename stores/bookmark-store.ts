import { create } from "zustand";
import {
  toggleBookmark,
  fetchBookmarkedPosts,
} from "@/fetures/posts/api/posts";
import type { Post } from "@/fetures/posts/api/types/post";

interface BookmarkState {
  bookmarkedPostIds: number[];
  isLoading: boolean;
  error: string | null;
  toggleBookmarkPost: (postId: number) => Promise<void>;
  fetchBookmarkedPostIds: () => Promise<void>;
  isBookmarked: (postId: number) => boolean;
}

export const useBookmarkStore = create<BookmarkState>((set, get) => ({
  bookmarkedPostIds: [],
  isLoading: false,
  error: null,

  toggleBookmarkPost: async (postId: number) => {
    const currentIds = get().bookmarkedPostIds;
    const isCurrentlyBookmarked = currentIds.includes(postId);

    try {
      await toggleBookmark(postId);
      // 북마크 상태 토글
      if (isCurrentlyBookmarked) {
        set({
          bookmarkedPostIds: currentIds.filter((id) => id !== postId),
        });
      } else {
        set({
          bookmarkedPostIds: [...currentIds, postId],
        });
      }
    } catch (error) {
      console.error("북마크 토글 실패:", error);
      throw error;
    }
  },

  fetchBookmarkedPostIds: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetchBookmarkedPosts(1, 1000); // 모든 북마크 조회
      const bookmarkedIds = response.posts.map((post) => post.id);
      set({ bookmarkedPostIds: bookmarkedIds, isLoading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "북마크한 포스트를 불러오는데 실패했습니다.",
        isLoading: false,
      });
    }
  },

  isBookmarked: (postId: number) => {
    return get().bookmarkedPostIds.includes(postId);
  },
}));
