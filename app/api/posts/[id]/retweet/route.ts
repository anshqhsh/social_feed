import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post } from "@/fetures/posts/api/types/post";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");

// 리트윗 토글
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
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
      isRetweeted: !post.isRetweeted,
      retweets: post.isRetweeted ? post.retweets - 1 : post.retweets + 1,
    };

    posts[index] = updatedPost;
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
