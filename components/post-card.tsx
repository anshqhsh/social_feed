"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ko";
import { Heart, MessageCircle, Repeat2, Share2, Verified } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Post } from "@/lib/types/post";
import { toggleLike, toggleRetweet, addComment } from "@/lib/api/interactions";

dayjs.extend(relativeTime);
dayjs.locale("ko");

interface PostCardProps {
  post: Post;
  onUpdate?: (updatedPost: Post) => void;
}

export function PostCard({ post, onUpdate }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isRetweeted, setIsRetweeted] = useState(post.isRetweeted);
  const [likes, setLikes] = useState(post.likes);
  const [retweets, setRetweets] = useState(post.retweets);
  const [comments, setComments] = useState(post.comments);

  const handleLike = async () => {
    const updatedPost = await toggleLike(post.id);
    if (updatedPost) {
      setIsLiked(updatedPost.isLiked);
      setLikes(updatedPost.likes);
      onUpdate?.(updatedPost);
    }
  };

  const handleRetweet = async () => {
    const updatedPost = await toggleRetweet(post.id);
    if (updatedPost) {
      setIsRetweeted(updatedPost.isRetweeted);
      setRetweets(updatedPost.retweets);
      onUpdate?.(updatedPost);
    }
  };

  const handleComment = async () => {
    const updatedPost = await addComment(post.id);
    if (updatedPost) {
      setComments(updatedPost.comments);
      onUpdate?.(updatedPost);
    }
  };

  const formatDate = (dateString: string) => {
    const date = dayjs(dateString);
    const now = dayjs();
    const diffInHours = now.diff(date, "hour");

    if (diffInHours < 24) {
      return date.fromNow();
    }
    return date.format("MMM D");
  };

  return (
    <article
      className="px-4 py-3 hover:bg-accent/50 transition-colors cursor-pointer border-b border-border"
      aria-label={`Post by ${post.author.name}`}
    >
      <div className="flex gap-3">
        {/* 프로필 이미지 */}
        <Link href={`/${post.author.username}`} className="shrink-0">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={post.author.profileImage}
              alt={post.author.name}
            />
            <AvatarFallback>
              {post.author.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </Link>

        {/* 게시물 내용 */}
        <div className="flex-1 min-w-0">
          {/* 헤더 */}
          <div className="flex items-center gap-1 mb-1">
            <Link
              href={`/${post.author.username}`}
              className="font-semibold hover:underline"
            >
              {post.author.name}
            </Link>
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
              {formatDate(post.createdAt)}
            </time>
          </div>

          {/* 본문 */}
          <div className="mb-3">
            <p className="text-[15px] leading-5 whitespace-pre-wrap wrap-break-word">
              {post.content}
            </p>
          </div>

          {/* 이미지 */}
          {post.images.length > 0 && (
            <div
              className={cn(
                "mb-3 rounded-2xl overflow-hidden border border-border",
                post.images.length === 1
                  ? "max-w-[510px]"
                  : "grid grid-cols-2 gap-0.5 max-w-[510px]"
              )}
            >
              {post.images.slice(0, 4).map((image, index) => (
                <div
                  key={index}
                  className={cn(
                    "relative aspect-video bg-muted",
                    post.images.length === 1
                      ? "w-full"
                      : post.images.length === 3 && index === 0
                      ? "row-span-2"
                      : ""
                  )}
                >
                  <Image
                    src={image}
                    alt={`Post image ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 510px) 100vw, 510px"
                  />
                </div>
              ))}
            </div>
          )}

          {/* 액션 버튼 */}
          <div className="flex items-center justify-between max-w-[425px] mt-1">
            {/* 댓글 */}
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full h-8 px-2"
              onClick={handleComment}
            >
              <MessageCircle className="h-4 w-4" />
              {comments > 0 && (
                <span className="ml-1 text-[13px]">{comments}</span>
              )}
            </Button>

            {/* 리트윗 */}
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "text-muted-foreground hover:text-green-500 hover:bg-green-500/10 rounded-full h-8 px-2",
                isRetweeted && "text-green-500"
              )}
              onClick={handleRetweet}
            >
              <Repeat2 className="h-4 w-4" />
              {retweets > 0 && (
                <span className="ml-1 text-[13px]">{retweets}</span>
              )}
            </Button>

            {/* 좋아요 */}
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-full h-8 px-2",
                isLiked && "text-red-500"
              )}
              onClick={handleLike}
            >
              <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
              {likes > 0 && <span className="ml-1 text-[13px]">{likes}</span>}
            </Button>

            {/* 공유 */}
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full h-8 px-2"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
