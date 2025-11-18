import type { CurrentUser } from "@/fetures/posts/api/types/post";
import { mockApi } from "@/lib/api/mock-data";

// MSW 비활성화 - 직접 JSON 파일 사용
const USE_MOCK_API = true;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

/**
 * 현재 사용자 정보 조회
 * @returns 현재 사용자 정보
 */
export const fetchCurrentUser = async (): Promise<CurrentUser> => {
  if (USE_MOCK_API) {
    return mockApi.fetchCurrentUser();
  }

  const response = await fetch(`${API_BASE_URL}/user/me`);

  if (!response.ok) {
    throw new Error("사용자 정보를 불러오는데 실패했습니다.");
  }

  return response.json();
};
