import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post } from "@/fetures/posts/api/types/post";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");

// 좋아요 토글
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const fileContent = await fs.readFile(POSTS_FILE, "utf-8");
    const posts: Post[] = JSON.parse(fileContent);
    const index = posts.findIndex((p) => p.id === Number(id));

    if (index === -1) {
      return NextResponse.json(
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
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error("좋아요 토글 실패:", error);
    return NextResponse.json(
      { error: "좋아요 처리에 실패했습니다." },
      { status: 500 }
    );
  }
}
