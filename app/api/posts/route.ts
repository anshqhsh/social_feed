import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post, FetchPostsResponse } from "@/fetures/posts/api/types/post";
import { MAX_POST_TEXT_LENGTH } from "@/constants/policy";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");
const CURRENT_USER_FILE = path.join(DATA_DIR, "currentUser.json");

// 게시물 목록 조회
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const username = searchParams.get("username");

    const fileContent = await fs.readFile(POSTS_FILE, "utf-8");
    let posts: Post[] = JSON.parse(fileContent);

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

    const response: FetchPostsResponse = {
      posts: paginatedPosts,
      hasMore,
      nextPage: hasMore ? page + 1 : page,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("게시물 조회 실패:", error);
    return NextResponse.json(
      { error: "게시물을 불러오는데 실패했습니다." },
      { status: 500 }
    );
  }
}

// 게시물 생성
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, images = [] } = body;

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: "게시물 내용을 입력해주세요." },
        { status: 400 }
      );
    }

    if (content.length > MAX_POST_TEXT_LENGTH) {
      return NextResponse.json(
        { error: `게시물은 ${MAX_POST_TEXT_LENGTH}자 이하여야 합니다.` },
        { status: 400 }
      );
    }

    // 현재 사용자 정보 읽기
    const userContent = await fs.readFile(CURRENT_USER_FILE, "utf-8");
    const currentUser = JSON.parse(userContent);

    // 게시물 목록 읽기
    const fileContent = await fs.readFile(POSTS_FILE, "utf-8");
    const posts: Post[] = JSON.parse(fileContent);

    // 새 게시물 생성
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

    // 게시물 추가 및 저장
    const updatedPosts = [newPost, ...posts];
    await fs.writeFile(POSTS_FILE, JSON.stringify(updatedPosts, null, 2));

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error("게시물 생성 실패:", error);
    return NextResponse.json(
      { error: "게시물 작성에 실패했습니다." },
      { status: 500 }
    );
  }
}
