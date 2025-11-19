"use client";

import Link from "next/link";
import { Verified } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Post } from "@/fetures/posts/api/types/post";
import { formatPostDate } from "@/utils/date";
import { ImageContainer } from "./image-container";
import { ImageModal } from "./image-modal";
import { useState } from "react";
import { parseContent } from "@/utils/parse-content";

interface PostContentProps {
  post: Post;
  showImages?: boolean;
}

/**
 * 게시물 내용을 표시하는 재사용 가능한 컴포넌트
 */
export function PostContent({ post, showImages = true }: PostContentProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (index: number) => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="flex gap-3">
      {/* 프로필 이미지 */}

      <Avatar className="h-10 w-10">
        <AvatarImage src={post.author.profileImage} alt={post.author.name} />
        <AvatarFallback>
          {post.author.name.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      {/* 게시물 내용 */}
      <div className="flex-1 min-w-0">
        {/* 헤더 */}
        <div className="flex items-center gap-1 mb-1">
          {post.author.name}

          {post.author.verified && (
            <Verified className="h-4 w-4 text-primary fill-primary" />
          )}
          <Link
            href={`/${post.author.username}`}
            className="text-muted-foreground hover:underline"
          >
            @{post.author.username}
          </Link>
          <span className="text-muted-foreground">·</span>
          <time
            dateTime={post.createdAt}
            className="text-muted-foreground hover:underline"
          >
            {formatPostDate(post.createdAt)}
          </time>
        </div>

        {/* 본문 */}
        <div className="mb-3">
          <div className="text-[15px] leading-5 whitespace-pre-wrap wrap-break-word">
            {parseContent(post.content)}
          </div>
        </div>

        {/* 이미지 */}
        {showImages && post.images.length > 0 && (
          <>
            <ImageContainer
              images={post.images}
              onImageClick={handleOpenModal}
            />
            <ImageModal
              images={post.images}
              open={isModalOpen}
              onOpenChange={handleCloseModal}
            />
          </>
        )}
      </div>
    </div>
  );
}
