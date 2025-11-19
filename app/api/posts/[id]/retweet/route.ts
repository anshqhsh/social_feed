import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post } from "@/fetures/posts/api/types/post";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");

// 리트윗 토글 (단순히 isRetweeted 상태만 변경)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const postId = Number(id);

    // 게시물 목록 읽기
    const fileContent = await fs.readFile(POSTS_FILE, "utf-8");
    const posts: Post[] = JSON.parse(fileContent);

    // 포스트 찾기
    const postIndex = posts.findIndex((p) => p.id === postId);
    if (postIndex === -1) {
      return NextResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const post = posts[postIndex];

    // isRetweeted 토글 및 retweets 카운트 증감
    const updatedPost: Post = {
      ...post,
      isRetweeted: !post.isRetweeted,
      retweets: post.isRetweeted ? post.retweets - 1 : post.retweets + 1,
    };

    posts[postIndex] = updatedPost;
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error("리트윗 토글 실패:", error);
    return NextResponse.json(
      { error: "리트윗 처리에 실패했습니다." },
      { status: 500 }
    );
  }
}
