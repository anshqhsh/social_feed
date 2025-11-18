"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { X, Image as ImageIcon } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUserStore } from "@/stores/user-store";
import { MAX_REPLY_TEXT_LENGTH } from "@/constants/policy";

interface PostComposerProps {
  type: "reply" | "retweet" | "post";
  placeholder?: string;
  submitLabel?: string;
  submittingLabel?: string;
  onSubmit: (content: string, images: string[]) => Promise<void>;
  onCancel?: () => void;
  showAvatar?: boolean;
  initialContent?: string;
  initialImages?: string[];
}

const TYPE_CONFIG = {
  reply: {
    placeholder: "Post your reply",
    submitLabel: "Reply",
    submittingLabel: "게시 중...",
    maxLength: MAX_REPLY_TEXT_LENGTH,
  },
  retweet: {
    placeholder: "리트윗에 메시지 추가...",
    submitLabel: "리트윗",
    submittingLabel: "리트윗 중...",
    maxLength: MAX_REPLY_TEXT_LENGTH,
  },
  post: {
    placeholder: "무슨 일이 일어나고 있나요?",
    submitLabel: "게시",
    submittingLabel: "게시 중...",
    maxLength: MAX_REPLY_TEXT_LENGTH,
  },
};

export function PostComposer({
  type,
  placeholder,
  submitLabel,
  submittingLabel,
  onSubmit,
  onCancel,
  showAvatar = true,
  initialContent = "",
  initialImages = [],
}: PostComposerProps) {
  const user = useUserStore((state) => state.user);
  const [content, setContent] = useState(initialContent);
  const [images, setImages] = useState<string[]>(initialImages);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // type에 따른 기본값 설정
  const config = useMemo(() => TYPE_CONFIG[type], [type]);
  const finalPlaceholder = placeholder ?? config.placeholder;
  const finalSubmitLabel = submitLabel ?? config.submitLabel;
  const finalSubmittingLabel = submittingLabel ?? config.submittingLabel;
  const maxLength = config.maxLength;

  const handleSubmit = async () => {
    if (!content.trim() || content.length > maxLength) return;

    setIsSubmitting(true);
    try {
      await onSubmit(content, images);
      setContent("");
      setImages([]);
    } catch (error) {
      console.error("게시물 작성 실패:", error);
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

  const remainingChars = maxLength - content.length;

  return (
    <div className="flex gap-3">
      {/* 프로필 이미지 */}
      {showAvatar && user && (
        <Avatar className="h-10 w-10 shrink-0">
          <AvatarImage src={user.profileImage} alt={user.name} />
          <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      )}

      {/* 게시물 작성 영역 */}
      <div className="flex-1 min-w-0">
        <Textarea
          placeholder={finalPlaceholder}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={maxLength}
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
            {onCancel && (
              <Button
                variant="outline"
                onClick={onCancel}
                disabled={isSubmitting}
                size="sm"
                className="rounded-full"
              >
                취소
              </Button>
            )}
            <Button
              onClick={handleSubmit}
              disabled={
                !content.trim() || content.length > maxLength || isSubmitting
              }
              size="sm"
              className="rounded-full"
            >
              {isSubmitting ? finalSubmittingLabel : finalSubmitLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
