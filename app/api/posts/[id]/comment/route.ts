import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post } from "@/fetures/posts/api/types/post";
import { MAX_REPLY_TEXT_LENGTH } from "@/constants/policy";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");

// 댓글 추가
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { content } = body;

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: "댓글 내용을 입력해주세요." },
        { status: 400 }
      );
    }

    if (content.length > MAX_REPLY_TEXT_LENGTH) {
      return NextResponse.json(
        { error: `댓글은 ${MAX_REPLY_TEXT_LENGTH}자 이하여야 합니다.` },
        { status: 400 }
      );
    }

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
      comments: post.comments + 1,
    };

    posts[index] = updatedPost;
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error("댓글 추가 실패:", error);
    return NextResponse.json(
      { error: "댓글 추가에 실패했습니다." },
      { status: 500 }
    );
  }
}
