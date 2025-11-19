"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { createPost } from "@/fetures/posts/api/posts";
import { PostComposer } from "@/components/post-composer";

export function ComposeCard() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleSubmit = async (content: string, images: string[]) => {
    await createPost(content, images);

    // 모든 posts 쿼리 캐시 무효화 (새로고침)
    queryClient.invalidateQueries({ queryKey: ["posts"] });

    // 홈으로 리다이렉트
    router.push("/");
  };

  return (
    <div className="px-4 py-3 border-b border-border">
      <PostComposer type="post" onSubmit={handleSubmit} />
    </div>
  );
}
