import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post, FetchPostsResponse } from "@/fetures/posts/api/types/post";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");
const BOOKMARKS_FILE = path.join(DATA_DIR, "bookmarks.json");
const CURRENT_USER_FILE = path.join(DATA_DIR, "currentUser.json");

interface Bookmark {
  userId: string;
  postId: number;
}

// 북마크한 포스트 조회
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    // 현재 사용자 정보 읽기
    const userContent = await fs.readFile(CURRENT_USER_FILE, "utf-8");
    const currentUser = JSON.parse(userContent);
    const currentUserId = currentUser.id;

    // 북마크 데이터 읽기
    const bookmarksContent = await fs.readFile(BOOKMARKS_FILE, "utf-8");
    const bookmarks: Bookmark[] = JSON.parse(bookmarksContent);

    // 현재 사용자의 북마크한 포스트 ID 목록
    const bookmarkedIds = new Set(
      bookmarks.filter((b) => b.userId === currentUserId).map((b) => b.postId)
    );

    // 게시물 목록 읽기
    const postsContent = await fs.readFile(POSTS_FILE, "utf-8");
    const posts: Post[] = JSON.parse(postsContent);

    // 북마크한 포스트 필터링
    const bookmarkedPosts = posts.filter((post) => bookmarkedIds.has(post.id));

    // 최신순 정렬
    bookmarkedPosts.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    // 페이지네이션
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPosts = bookmarkedPosts.slice(startIndex, endIndex);

    const hasMore = endIndex < bookmarkedPosts.length;

    const response: FetchPostsResponse = {
      posts: paginatedPosts,
      hasMore,
      nextPage: hasMore ? page + 1 : page,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("북마크한 포스트 조회 실패:", error);
    return NextResponse.json(
      { error: "북마크한 포스트를 불러오는데 실패했습니다." },
      { status: 500 }
    );
  }
}
