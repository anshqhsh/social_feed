import postsData from "@/mocks/data/posts.json";
import bookmarksData from "@/mocks/data/bookmarks.json";
import { useUserStore } from "@/stores/user-store";
import type {
  Post,
  FetchPostsResponse,
  CurrentUser,
  Bookmark,
} from "@/fetures/posts/api/types/post";

// store에서 현재 사용자 정보 가져오기
const getCurrentUser = (): CurrentUser | null => {
  return useUserStore.getState().user;
};

const getPosts = (): Post[] => {
  return [...postsData] as Post[];
};

const getBookmarks = (): Bookmark[] => {
  return [...bookmarksData] as Bookmark[];
};

// 특정 사용자의 북마크한 포스트 ID 목록을 Set으로 관리
const getBookmarkedPostIds = (userId: string): Set<number> => {
  const bookmarks = getBookmarks();
  return new Set(
    bookmarks.filter((b) => b.userId === userId).map((b) => b.postId)
  );
};

// 북마크 상태는 store에서 관리하므로 Post 타입에 포함하지 않음

// 지연 시뮬레이션
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  // 게시물 목록 조회
  async fetchPosts(
    page: number = 1,
    limit: number = 10,
    username?: string
  ): Promise<FetchPostsResponse> {
    await delay(500);

    let posts = getPosts();

    // 특정 사용자의 게시물만 필터링
    if (username) {
      posts = posts.filter((post) => post.author.username === username);
    }

    // 최신순 정렬
    posts.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    // 페이지네이션
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPosts = posts.slice(startIndex, endIndex);

    const hasMore = endIndex < posts.length;

    return {
      posts: paginatedPosts,
      hasMore,
      nextPage: hasMore ? page + 1 : page,
    };
  },

  // 특정 게시물 조회
  async fetchPostById(postId: number): Promise<Post | null> {
    await delay(300);

    const posts = getPosts();
    const post = posts.find((p) => p.id === postId);
    if (!post) return null;

    return post;
  },

  // 게시물 생성
  async createPost(content: string, images: string[] = []): Promise<Post> {
    await delay(500);

    const currentUser = getCurrentUser();
    if (!currentUser) {
      throw new Error("사용자 정보를 찾을 수 없습니다.");
    }

    const posts = getPosts();
    const newPostId = Math.max(...posts.map((p) => p.id), 0) + 1;
    const newPost: Post = {
      id: newPostId,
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

    // 메모리 상태 저장 없이 바로 반환 (실제로는 서버에 저장됨)
    return newPost;
  },

  // 게시물 삭제
  async deletePost(postId: number): Promise<boolean> {
    await delay(300);

    // 메모리 상태 저장 없이 바로 반환 (실제로는 서버에서 삭제됨)
    return true;
  },

  // 좋아요 토글
  async toggleLike(postId: number): Promise<Post | null> {
    await delay(300);

    const posts = getPosts();
    const post = posts.find((p) => p.id === postId);
    if (!post) return null;

    // JSON의 원본 데이터를 기반으로 토글
    return {
      ...post,
      isLiked: !post.isLiked,
      likes: post.isLiked ? post.likes - 1 : post.likes + 1,
    };
  },

  // 리트윗
  async retweet(postId: number): Promise<Post | null> {
    await delay(300);

    const posts = getPosts();
    const post = posts.find((p) => p.id === postId);
    if (!post) return null;

    // JSON의 원본 데이터를 기반으로 토글
    return {
      ...post,
      isRetweeted: !post.isRetweeted,
      retweets: post.isRetweeted ? post.retweets - 1 : post.retweets + 1,
    };
  },

  // 댓글 추가
  async addComment(
    postId: number,
    content: string,
    images: string[] = []
  ): Promise<Post | null> {
    await delay(500);

    const posts = getPosts();
    const post = posts.find((p) => p.id === postId);
    if (!post) return null;

    // JSON의 원본 데이터를 기반으로 댓글 수 증가
    return {
      ...post,
      comments: post.comments + 1,
    };
  },

  // 북마크 토글
  async toggleBookmark(postId: number): Promise<Post | null> {
    await delay(300);

    const posts = getPosts();
    const post = posts.find((p) => p.id === postId);
    if (!post) return null;

    const currentUser = getCurrentUser();
    if (!currentUser) {
      throw new Error("사용자 정보를 찾을 수 없습니다.");
    }

    // 북마크는 bookmarks.json에서 직접 관리하므로 여기서는 Post만 반환
    // 실제 북마크 상태는 store에서 관리됨
    return post;
  },

  // 북마크한 포스트 조회 (북마크 상태는 store에서 관리)
  async fetchBookmarkedPosts(
    page: number = 1,
    limit: number = 10
  ): Promise<FetchPostsResponse> {
    await delay(500);

    const currentUser = getCurrentUser();
    if (!currentUser) {
      throw new Error("사용자 정보를 찾을 수 없습니다.");
    }

    const currentUserId = currentUser.id;
    const bookmarkedIds = getBookmarkedPostIds(currentUserId);
    const posts = getPosts();

    // 북마크한 포스트 ID에 해당하는 게시물들 필터링
    const bookmarkedPosts = posts.filter((post) => bookmarkedIds.has(post.id));

    // 최신순으로 정렬
    bookmarkedPosts.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    // 페이지네이션
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPosts = bookmarkedPosts.slice(startIndex, endIndex);

    const hasMore = endIndex < bookmarkedPosts.length;

    return {
      posts: paginatedPosts,
      hasMore,
      nextPage: hasMore ? page + 1 : page,
    };
  },

  // 현재 사용자 정보 조회
  async fetchCurrentUser(): Promise<CurrentUser> {
    await delay(200);
    const currentUser = getCurrentUser();
    if (!currentUser) {
      // store에 사용자 정보가 없으면 초기 데이터 반환 (fallback)
      const currentUserData = await import("@/mocks/data/currentUser.json");
      return currentUserData.default as CurrentUser;
    }
    return currentUser;
  },
};
