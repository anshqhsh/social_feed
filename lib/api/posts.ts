import postsData from "@/lib/data/posts.json";
import type { Post, FetchPostsResponse } from "@/lib/types/post";

// 로컬 상태 관리 (실제로는 서버에서 관리되지만 시뮬레이션용)
let mockPosts: Post[] = [...postsData] as Post[];

/**
 * 현재 상태의 게시물 목록 반환 (다른 모듈에서 사용)
 */
export const getMockPosts = (): Post[] => {
  return [...mockPosts];
};

/**
 * 게시물 목록 업데이트 (다른 모듈에서 사용)
 */
export const updateMockPosts = (posts: Post[]) => {
  mockPosts = [...posts];
};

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
  // 로딩 시뮬레이션
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const posts = mockPosts.slice(startIndex, endIndex);
  const hasMore = endIndex < mockPosts.length;

  return {
    posts,
    hasMore,
    nextPage: hasMore ? page + 1 : page,
  };
};

/**
 * 특정 게시물 조회
 * @param postId 게시물 ID
 * @returns 게시물 정보
 */
export const fetchPostById = async (postId: number): Promise<Post | null> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const post = mockPosts.find((p) => p.id === postId);
  return post || null;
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
  await new Promise((resolve) => setTimeout(resolve, 800));

  const currentUser = await import("@/lib/data/currentUser.json").then(
    (m) => m.default
  );

  const newPost: Post = {
    id: Math.max(...mockPosts.map((p) => p.id)) + 1,
    author: {
      name: currentUser.name,
      username: currentUser.username,
      profileImage: currentUser.profileImage,
      verified: currentUser.verified,
    },
    content,
    images,
    createdAt: new Date().toISOString(),
    likes: 0,
    retweets: 0,
    comments: 0,
    isLiked: false,
    isRetweeted: false,
  };

  mockPosts = [newPost, ...mockPosts];
  return newPost;
};

/**
 * 게시물 삭제
 * @param postId 게시물 ID
 * @returns 성공 여부
 */
export const deletePost = async (postId: number): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const index = mockPosts.findIndex((p) => p.id === postId);
  if (index === -1) {
    return false;
  }

  mockPosts = mockPosts.filter((p) => p.id !== postId);
  return true;
};
