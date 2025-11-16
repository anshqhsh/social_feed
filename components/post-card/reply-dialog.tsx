"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Image as ImageIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Post } from "@/fetures/posts/api/types/post";
import { addComment } from "@/fetures/posts/api/posts";
import currentUserData from "@/mocks/data/currentUser.json";
import { PostContent } from "./post";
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
  const [content, setContent] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim() || content.length > MAX_REPLY_TEXT_LENGTH) return;

    setIsSubmitting(true);
    try {
      const updatedPost = await addComment(post.id, content, images);
      if (updatedPost) {
        setContent("");
        setImages([]);
        onOpenChange(false);
        onSuccess?.(updatedPost);
      }
    } catch (error) {
      console.error("댓글 작성 실패:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && images.length < 4) {
      setImages([...images, URL.createObjectURL(file)]);
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const remainingChars = MAX_REPLY_TEXT_LENGTH - content.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[600px] max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader>
          {/* 접근성을 위한 제목 숨김 */}
          <DialogTitle className="sr-only">댓글 작성</DialogTitle>
        </DialogHeader>
        <div className="px-4 py-3">
          {/* 원본 게시물 */}
          <div className="pb-4 border-b border-border">
            <PostContent post={post} />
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
          <div className="flex gap-3 pt-4">
            <Avatar className="h-10 w-10 shrink-0">
              <AvatarImage
                src={currentUserData.profileImage}
                alt={currentUserData.name}
              />
              <AvatarFallback>
                {currentUserData.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <Textarea
                placeholder="Post your reply"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={MAX_REPLY_TEXT_LENGTH}
                className="min-h-[100px] resize-none border-0 p-0 text-[15px] focus-visible:ring-0 focus-visible:ring-offset-0"
              />

              {/* 이미지 미리보기 */}
              {images.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-2 max-w-[510px]">
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-video rounded-2xl overflow-hidden border border-border"
                    >
                      <Image
                        src={image}
                        alt={`Upload ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 510px) 50vw, 255px"
                      />
                      <button
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-2 right-2 p-1 rounded-full bg-black/50 hover:bg-black/70 text-white"
                        aria-label="이미지 제거"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* 하단 액션 바 */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={images.length >= 4}
                    aria-label="이미지 업로드"
                  />
                  <ImageIcon className="h-5 w-5 text-primary hover:text-primary/80" />
                </label>

                <div className="flex items-center gap-4">
                  <span
                    className={`text-sm ${
                      remainingChars < 20
                        ? "text-orange-500"
                        : remainingChars < 0
                        ? "text-red-500"
                        : "text-muted-foreground"
                    }`}
                  >
                    {remainingChars}
                  </span>
                  <Button
                    onClick={handleSubmit}
                    disabled={
                      !content.trim() ||
                      content.length > MAX_REPLY_TEXT_LENGTH ||
                      isSubmitting
                    }
                    size="sm"
                    className="rounded-full"
                  >
                    {isSubmitting ? "게시 중..." : "Reply"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
