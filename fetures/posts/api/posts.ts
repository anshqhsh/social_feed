import type { Post, FetchPostsResponse } from "@/fetures/posts/api/types/post";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

/**
 * 게시물 조회 (무한 스크롤용)
 * @param page 페이지 번호 (1부터 시작)
 * @param limit 페이지당 게시물 수
 * @returns 게시물 목록과 다음 페이지 정보
 */
export const fetchPosts = async (
  page: number = 1,
  limit: number = 10
): Promise<FetchPostsResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/posts?page=${page}&limit=${limit}`
  );

  if (!response.ok) {
    throw new Error("게시물을 불러오는데 실패했습니다.");
  }

  return response.json();
};

/**
 * 특정 게시물 조회
 * @param postId 게시물 ID
 * @returns 게시물 정보
 */
export const fetchPostById = async (postId: number): Promise<Post | null> => {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}`);

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    throw new Error("게시물을 불러오는데 실패했습니다.");
  }

  return response.json();
};

/**
 * 게시물 생성
 * @param content 게시물 내용
 * @param images 이미지 URL 배열
 * @returns 생성된 게시물
 */
export const createPost = async (
  content: string,
  images: string[] = []
): Promise<Post> => {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ content, images }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "게시물 작성에 실패했습니다.");
  }

  return response.json();
};

/**
 * 게시물 삭제
 * @param postId 게시물 ID
 * @returns 성공 여부
 */
export const deletePost = async (postId: number): Promise<boolean> => {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("게시물 삭제에 실패했습니다.");
  }

  return response.json().then((data) => data.success);
};

/**
 * 좋아요 토글
 * @param postId 게시물 ID
 * @returns 업데이트된 게시물 정보
 */
export const toggleLike = async (postId: number): Promise<Post | null> => {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/like`, {
    method: "POST",
  });

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    throw new Error("좋아요 처리에 실패했습니다.");
  }

  return response.json();
};

/**
 * 리트윗 토글
 * @param postId 게시물 ID
 * @returns 업데이트된 게시물 정보
 */
export const toggleRetweet = async (postId: number): Promise<Post | null> => {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/retweet`, {
    method: "POST",
  });

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    throw new Error("리트윗 처리에 실패했습니다.");
  }

  return response.json();
};

/**
 * 댓글 추가
 * @param postId 게시물 ID
 * @param content 댓글 내용
 * @param images 이미지 URL 배열 (선택)
 * @returns 업데이트된 게시물 정보
 */
export const addComment = async (
  postId: number,
  content: string,
  images: string[] = []
): Promise<Post | null> => {
  const response = await fetch(`${API_BASE_URL}/posts/${postId}/comment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ content, images }),
  });

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    const error = await response.json();
    throw new Error(error.error || "댓글 추가에 실패했습니다.");
  }

  return response.json();
};
