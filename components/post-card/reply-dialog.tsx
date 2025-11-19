"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Post } from "@/fetures/posts/api/types/post";
import { addComment } from "@/fetures/posts/api/posts";
import { PostContent } from "./post";
import { PostComposer } from "@/components/post-composer";
import { MAX_REPLY_TEXT_LENGTH } from "@/constants/policy";

interface ReplyDialogProps {
  post: Post;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (updatedPost: Post) => void;
}

export function ReplyDialog({
  post,
  open,
  onOpenChange,
  onSuccess,
}: ReplyDialogProps) {
  const handleSubmit = async (content: string, images: string[]) => {
    const updatedPost = await addComment(post.id, content, images);
    if (updatedPost) {
      onOpenChange(false);
      onSuccess?.(updatedPost);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[600px] max-h-[90vh] p-0 flex flex-col">
        <DialogHeader>
          {/* 접근성을 위한 제목 숨김 */}
          <DialogTitle className="sr-only">댓글 작성</DialogTitle>
          <DialogDescription className="sr-only">
            게시물에 댓글을 작성할 수 있습니다.
          </DialogDescription>
        </DialogHeader>
        <div className="px-4 py-3 w-full max-h-full overflow-y-auto">
          {/* 원본 게시물 */}
          <div className="pb-4 border-b border-border">
            <PostContent post={post} showImages={false} />
            <div className="mt-3 text-sm text-muted-foreground">
              Replying to{" "}
              <Link
                href={`/${post.author.username}`}
                className="text-primary hover:underline"
              >
                @{post.author.username}
              </Link>
            </div>
          </div>

          {/* 댓글 작성 영역 */}
          <div className="pt-4">
            <PostComposer
              type="reply"
              onSubmit={handleSubmit}
              onCancel={() => onOpenChange(false)}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
