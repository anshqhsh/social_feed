import { useEffect } from "react";
import { useUserStore } from "@/stores/user-store";
import { useBookmarkStore } from "@/stores/bookmark-store";

/**
 * 앱 초기화 시 사용자 정보와 북마크 목록을 로드하는 훅
 */
export function useInitializeUser() {
  const fetchUser = useUserStore((state) => state.fetchUser);
  const fetchBookmarkedPostIds = useBookmarkStore(
    (state) => state.fetchBookmarkedPostIds
  );

  useEffect(() => {
    fetchUser();
    fetchBookmarkedPostIds();
  }, [fetchUser, fetchBookmarkedPostIds]);
}
