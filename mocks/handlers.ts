import { http, HttpResponse, delay } from "msw";
import postsData from "./data/posts.json";
import currentUserData from "./data/currentUser.json";
import type { Post, FetchPostsResponse } from "@/fetures/posts/api/types/post";

// 메모리 기반 상태 관리
let mockPosts: Post[] = [...postsData] as Post[];

export const handlers = [
  // 게시물 목록 조회 (무한 스크롤)
  http.get("/api/posts", async ({ request }) => {
    await delay(1000); // 로딩 시뮬레이션

    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") || "1", 10);
    const limit = parseInt(url.searchParams.get("limit") || "10", 10);

    const posts = mockPosts;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPosts = posts.slice(startIndex, endIndex);
    const hasMore = endIndex < posts.length;

    const response: FetchPostsResponse = {
      posts: paginatedPosts,
      hasMore,
      nextPage: hasMore ? page + 1 : page,
    };

    return HttpResponse.json(response);
  }),

  // 특정 게시물 조회
  http.get("/api/posts/:id", async ({ params }) => {
    await delay(500);

    const { id } = params;
    const posts = mockPosts;
    const post = posts.find((p) => p.id === Number(id));

    if (!post) {
      return HttpResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    return HttpResponse.json(post);
  }),

  // 게시물 생성
  http.post("/api/posts", async ({ request }) => {
    await delay(800);

    const body = (await request.json()) as {
      content: string;
      images?: string[];
    };

    if (!body.content || body.content.trim().length === 0) {
      return HttpResponse.json(
        { error: "게시물 내용을 입력해주세요." },
        { status: 400 }
      );
    }

    if (body.content.length > 280) {
      return HttpResponse.json(
        { error: "게시물은 280자 이하여야 합니다." },
        { status: 400 }
      );
    }

    const posts = mockPosts;
    const newPost: Post = {
      id: Math.max(...posts.map((p) => p.id), 0) + 1,
      author: {
        name: currentUserData.name,
        username: currentUserData.username,
        profileImage: currentUserData.profileImage,
        verified: currentUserData.verified,
      },
      content: body.content,
      images: body.images || [],
      createdAt: new Date().toISOString(),
      likes: 0,
      retweets: 0,
      comments: 0,
      isLiked: false,
      isRetweeted: false,
    };

    mockPosts = [newPost, ...posts];

    return HttpResponse.json(newPost, { status: 201 });
  }),

  // 게시물 삭제
  http.delete("/api/posts/:id", async ({ params }) => {
    await delay(500);

    const { id } = params;
    const posts = mockPosts;
    const index = posts.findIndex((p) => p.id === Number(id));

    if (index === -1) {
      return HttpResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    mockPosts = posts.filter((p) => p.id !== Number(id));

    return HttpResponse.json({ success: true });
  }),

  // 좋아요 토글
  http.post("/api/posts/:id/like", async ({ params }) => {
    await delay(300);

    const { id } = params;
    const posts = mockPosts;
    const index = posts.findIndex((p) => p.id === Number(id));

    if (index === -1) {
      return HttpResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const post = posts[index];
    const updatedPost: Post = {
      ...post,
      isLiked: !post.isLiked,
      likes: post.isLiked ? post.likes - 1 : post.likes + 1,
    };

    posts[index] = updatedPost;
    mockPosts = posts;

    return HttpResponse.json(updatedPost);
  }),

  // 리트윗 토글
  http.post("/api/posts/:id/retweet", async ({ params }) => {
    await delay(300);

    const { id } = params;
    const posts = mockPosts;
    const index = posts.findIndex((p) => p.id === Number(id));

    if (index === -1) {
      return HttpResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const post = posts[index];
    const updatedPost: Post = {
      ...post,
      isRetweeted: !post.isRetweeted,
      retweets: post.isRetweeted ? post.retweets - 1 : post.retweets + 1,
    };

    posts[index] = updatedPost;
    mockPosts = posts;

    return HttpResponse.json(updatedPost);
  }),

  // 댓글 추가
  http.post("/api/posts/:id/comment", async ({ params, request }) => {
    await delay(500);

    const { id } = params;
    const body = (await request.json()) as {
      content: string;
      images?: string[];
    };

    if (!body.content || body.content.trim().length === 0) {
      return HttpResponse.json(
        { error: "댓글 내용을 입력해주세요." },
        { status: 400 }
      );
    }

    if (body.content.length > 280) {
      return HttpResponse.json(
        { error: "댓글은 280자 이하여야 합니다." },
        { status: 400 }
      );
    }

    const posts = mockPosts;
    const index = posts.findIndex((p) => p.id === Number(id));

    if (index === -1) {
      return HttpResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const post = posts[index];
    const updatedPost: Post = {
      ...post,
      comments: post.comments + 1,
    };

    posts[index] = updatedPost;
    mockPosts = posts;

    return HttpResponse.json(updatedPost);
  }),

  // 현재 사용자 정보 조회
  http.get("/api/user/me", async () => {
    await delay(200);

    return HttpResponse.json(currentUserData);
  }),
];
