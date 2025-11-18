import { create } from "zustand";
import type { CurrentUser } from "@/fetures/posts/api/types/post";
import { fetchCurrentUser } from "@/fetures/user/api/user";

interface UserState {
  user: CurrentUser | null;
  isLoading: boolean;
  error: string | null;
  fetchUser: () => Promise<void>;
  setUser: (user: CurrentUser) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isLoading: false,
  error: null,
  fetchUser: async () => {
    set({ isLoading: true, error: null });
    try {
      const user = await fetchCurrentUser();
      set({ user, isLoading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : "사용자 정보를 불러오는데 실패했습니다.",
        isLoading: false,
      });
    }
  },
  setUser: (user: CurrentUser) => set({ user }),
}));
