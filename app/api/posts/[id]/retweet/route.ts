import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { Post } from "@/fetures/posts/api/types/post";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");
const CURRENT_USER_FILE = path.join(DATA_DIR, "currentUser.json");

// 리트윗 토글
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const originalPostId = Number(id);

    // 현재 사용자 정보 읽기
    const userContent = await fs.readFile(CURRENT_USER_FILE, "utf-8");
    const currentUser = JSON.parse(userContent);

    // 게시물 목록 읽기
    const fileContent = await fs.readFile(POSTS_FILE, "utf-8");
    const posts: Post[] = JSON.parse(fileContent);

    // 원본 포스트 찾기
    const originalPostIndex = posts.findIndex((p) => p.id === originalPostId);
    if (originalPostIndex === -1) {
      return NextResponse.json(
        { error: "게시물을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const originalPost = posts[originalPostIndex];

    // 이미 리트윗했는지 확인 (현재 사용자가 리트윗한 포스트 찾기)
    const existingRetweetIndex = posts.findIndex(
      (p) =>
        p.retweetedPostId === originalPostId &&
        p.author.username === currentUser.username
    );

    if (existingRetweetIndex !== -1) {
      // 이미 리트윗한 경우: 리트윗 포스트 삭제 및 원본 포스트 retweets 감소
      const retweetPost = posts[existingRetweetIndex];
      posts.splice(existingRetweetIndex, 1);

      // 원본 포스트의 retweets 감소
      const updatedOriginalPost: Post = {
        ...originalPost,
        retweets: originalPost.retweets - 1,
        isRetweeted: false,
      };
      posts[originalPostIndex] = updatedOriginalPost;

      await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));

      return NextResponse.json(updatedOriginalPost);
    } else {
      // 리트윗하지 않은 경우: 새로운 리트윗 포스트 생성
      // 기존 포스트 중 가장 큰 ID를 찾아서 +1
      const maxId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) : 0;
      const newPostId = maxId + 1;

      const retweetPost: Post = {
        id: newPostId,
        author: {
          name: currentUser.name,
          username: currentUser.username,
          profileImage: currentUser.profileImage,
          verified: currentUser.verified,
        },
        content: "", // 리트윗 포스트는 내용이 없음
        images: [],
        createdAt: new Date().toISOString(),
        likes: 0,
        retweets: 0,
        comments: 0,
        isLiked: false,
        isRetweeted: true,
        retweetedPostId: originalPostId, // 원본 포스트 ID 참조
      };

      // 원본 포스트의 retweets 증가 및 isRetweeted 설정
      const updatedOriginalPost: Post = {
        ...originalPost,
        retweets: originalPost.retweets + 1,
        isRetweeted: true,
      };
      posts[originalPostIndex] = updatedOriginalPost;

      // 리트윗 포스트를 맨 앞에 추가 (최신순)
      posts.unshift(retweetPost);

      await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));

      return NextResponse.json(updatedOriginalPost);
    }
  } catch (error) {
    console.error("리트윗 토글 실패:", error);
    return NextResponse.json(
      { error: "리트윗 처리에 실패했습니다." },
      { status: 500 }
    );
  }
}
