import type { Post } from "@/lib/types/post";
import { getMockPosts, updateMockPosts } from "./posts";

/**
 * 좋아요 토글
 * @param postId 게시물 ID
 * @returns 업데이트된 게시물 정보
 */
export const toggleLike = async (postId: number): Promise<Post | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const mockPosts = getMockPosts();
  const post = mockPosts.find((p) => p.id === postId);
  if (!post) {
    return null;
  }

  const updatedPost: Post = {
    ...post,
    isLiked: !post.isLiked,
    likes: post.isLiked ? post.likes - 1 : post.likes + 1,
  };

  // 로컬 상태 업데이트
  const index = mockPosts.findIndex((p) => p.id === postId);
  if (index !== -1) {
    mockPosts[index] = updatedPost;
    updateMockPosts(mockPosts);
  }

  return updatedPost;
};

/**
 * 리트윗 토글
 * @param postId 게시물 ID
 * @returns 업데이트된 게시물 정보
 */
export const toggleRetweet = async (postId: number): Promise<Post | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const mockPosts = getMockPosts();
  const post = mockPosts.find((p) => p.id === postId);
  if (!post) {
    return null;
  }

  const updatedPost: Post = {
    ...post,
    isRetweeted: !post.isRetweeted,
    retweets: post.isRetweeted ? post.retweets - 1 : post.retweets + 1,
  };

  // 로컬 상태 업데이트
  const index = mockPosts.findIndex((p) => p.id === postId);
  if (index !== -1) {
    mockPosts[index] = updatedPost;
    updateMockPosts(mockPosts);
  }

  return updatedPost;
};

/**
 * 댓글 추가
 * @param postId 게시물 ID
 * @returns 업데이트된 게시물 정보
 */
export const addComment = async (postId: number): Promise<Post | null> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const mockPosts = getMockPosts();
  const post = mockPosts.find((p) => p.id === postId);
  if (!post) {
    return null;
  }

  const updatedPost: Post = {
    ...post,
    comments: post.comments + 1,
  };

  // 로컬 상태 업데이트
  const index = mockPosts.findIndex((p) => p.id === postId);
  if (index !== -1) {
    mockPosts[index] = updatedPost;
    updateMockPosts(mockPosts);
  }

  return updatedPost;
};
