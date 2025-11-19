"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Post } from "@/fetures/posts/api/types/post";
import { retweet } from "@/fetures/posts/api/posts";
import { useUserStore } from "@/stores/user-store";
import { PostContent } from "./post";

interface RetweetDialogProps {
  post: Post;
  setIsRetweeted: (isRetweeted: boolean) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (updatedPost: Post) => void;
}

export function RetweetDialog({
  post,
  setIsRetweeted,
  open,
  onOpenChange,
  onSuccess,
}: RetweetDialogProps) {
  const user = useUserStore((state) => state.user);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRetweet = async () => {
    setIsSubmitting(true);
    try {
      const updatedPost = await retweet(post.id);
      if (updatedPost) {
        onOpenChange(false);
        onSuccess?.(updatedPost);
        setIsRetweeted(updatedPost.isRetweeted);
      }
    } catch (error) {
      console.error("리트윗 실패:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[600px] max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader>
          <DialogTitle className="sr-only">리트윗</DialogTitle>
          <DialogDescription className="sr-only">
            게시물을 리트윗하거나 인용 리트윗할 수 있습니다.
          </DialogDescription>
        </DialogHeader>
        <div className="px-4 py-3">
          {/* 원본 게시물 */}
          <div className="pb-4 border-b border-border">
            <PostContent post={post} />
          </div>

          {/* 리트윗 확인 */}
          <div className="pt-4 space-y-3">
            <div className="flex items-center gap-3">
              {user && (
                <Avatar className="h-10 w-10 shrink-0">
                  <AvatarImage src={user.profileImage} alt={user.name} />
                  <AvatarFallback>
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              )}
              <div className="flex-1">
                <p className="text-[15px] text-muted-foreground">
                  이 게시물을 리트윗하시겠습니까?
                </p>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1 rounded-full"
                disabled={isSubmitting}
              >
                취소
              </Button>
              <Button
                onClick={handleRetweet}
                disabled={isSubmitting}
                className="flex-1 rounded-full bg-green-500 hover:bg-green-600 text-white"
              >
                {isSubmitting ? "리트윗 중..." : "리트윗"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
