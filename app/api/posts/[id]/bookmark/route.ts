import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post } from "@/fetures/posts/api/types/post";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");
const BOOKMARKS_FILE = path.join(DATA_DIR, "bookmarks.json");
const CURRENT_USER_FILE = path.join(DATA_DIR, "currentUser.json");

interface Bookmark {
  userId: string;
  postId: number;
}

// 북마크 토글
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const postId = Number(id);

    // 현재 사용자 정보 읽기
    const userContent = await fs.readFile(CURRENT_USER_FILE, "utf-8");
    const currentUser = JSON.parse(userContent);
    const currentUserId = currentUser.id;

    // 게시물 확인
    const postsContent = await fs.readFile(POSTS_FILE, "utf-8");
    const posts: Post[] = JSON.parse(postsContent);
    const post = posts.find((p) => p.id === postId);

    if (!post) {
      return NextResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    // 북마크 데이터 읽기
    const bookmarksContent = await fs.readFile(BOOKMARKS_FILE, "utf-8");
    let bookmarks: Bookmark[] = JSON.parse(bookmarksContent);

    // 북마크 상태 확인 및 토글
    const bookmarkIndex = bookmarks.findIndex(
      (b) => b.userId === currentUserId && b.postId === postId
    );
    const isBookmarked = bookmarkIndex !== -1;

    if (isBookmarked) {
      // 북마크 제거
      bookmarks = bookmarks.filter(
        (b) => !(b.userId === currentUserId && b.postId === postId)
      );
    } else {
      // 북마크 추가
      bookmarks.push({ userId: currentUserId, postId });
    }

    // 북마크 데이터 저장
    await fs.writeFile(BOOKMARKS_FILE, JSON.stringify(bookmarks, null, 2));

    return NextResponse.json(post);
  } catch (error) {
    console.error("북마크 토글 실패:", error);
    return NextResponse.json(
      { error: "북마크 처리에 실패했습니다." },
      { status: 500 }
    );
  }
}
