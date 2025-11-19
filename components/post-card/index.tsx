"use client";

import { useState } from "react";
import type { Post } from "@/fetures/posts/api/types/post";
import { toggleLike, retweet } from "@/fetures/posts/api/posts";
import { getPostShareUrl, shareContent } from "@/utils/share";
import { useBookmarkStore } from "@/stores/bookmark-store";
import { PostContent } from "./post";
import { ActionContainer } from "./action-container";
import { ReplyDialog } from "./reply-dialog";
import { RetweetDialog } from "./retweet-dialog";
import { Repeat2 } from "lucide-react";
import { useUserStore } from "@/stores/user-store";
import { Card } from "@/components/ui/card";

interface PostCardProps {
  post: Post;
  onUpdate?: (updatedPost: Post) => void;
  onRefetch?: () => void;
}

// isRetweeted: true면 내가 리트윗한 글로 표시
export function PostCard({ post, onUpdate, onRefetch }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isRetweeted, setIsRetweeted] = useState(post.isRetweeted);
  const [likes, setLikes] = useState(post.likes);
  const [retweets, setRetweets] = useState(post.retweets);
  const [comments, setComments] = useState(post.comments);
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);
  const [isRetweetDialogOpen, setIsRetweetDialogOpen] = useState(false);

  const user = useUserStore((state) => state.user);

  // 북마크 상태
  const isBookmarked = useBookmarkStore((state) => state.isBookmarked(post.id));
  const toggleBookmarkPost = useBookmarkStore(
    (state) => state.toggleBookmarkPost
  );

  const handleLike = async () => {
    const updatedPost = await toggleLike(post.id);
    if (updatedPost) {
      setIsLiked(updatedPost.isLiked);
      setLikes(updatedPost.likes);
      onUpdate?.(updatedPost);
    }
  };

  const handleRetweetClick = async () => {
    // 이미 리트윗한 경우: 리트윗 취소
    if (isRetweeted) {
      try {
        const updatedPost = await retweet(post.id);
        if (updatedPost) {
          setIsRetweeted(updatedPost.isRetweeted);
          setRetweets(updatedPost.retweets);
          onUpdate?.(updatedPost);
        }
      } catch (error) {
        console.error("리트윗 취소 실패:", error);
      }
    } else {
      // 리트윗하지 않은 경우: 다이얼로그 열기
      setIsRetweetDialogOpen(true);
    }
  };

  const handleRetweetSuccess = async (updatedPost: Post) => {
    setIsRetweeted(updatedPost.isRetweeted);
    setRetweets(updatedPost.retweets);
    onUpdate?.(updatedPost);
  };

  const handleCommentClick = () => {
    setIsReplyDialogOpen(true);
  };

  const handleReplySuccess = async (updatedPost: Post) => {
    setComments(updatedPost.comments);
    onUpdate?.(updatedPost);
  };

  const handleBookmark = async () => {
    try {
      await toggleBookmarkPost(post.id);
    } catch (error) {
      console.error("북마크 처리 실패:", error);
    }
  };

  const handleShare = async () => {
    const url = getPostShareUrl(post.id);
    const success = await shareContent(
      url,
      `${post.author.name}의 게시물`,
      post.content.slice(0, 100)
    );

    if (success && !navigator.share) {
      // 클립보드 복사 성공 시 피드백
    }
  };

  return (
    <article
      className="px-4 py-3 hover:bg-accent/50 transition-colors border-b border-border"
      aria-label={`Post by ${post.author.name}`}
    >
      {/* isRetweeted가 true면 내가 리트윗한 글로 표시 */}
      {isRetweeted && (
        <div className="flex items-center gap-2 mb-2 ml-2 text-sm text-muted-foreground">
          <Repeat2 className="h-4 w-4" />
          <span>리트윗했습니다</span>
        </div>
      )}

      {/* 리트윗한 글은 카드로 감싸서 표시 */}
      {isRetweeted ? (
        <Card className="p-4 mb-3 cursor-pointer hover:bg-accent/30 transition-colors">
          <PostContent post={post} />
        </Card>
      ) : (
        <PostContent post={post} />
      )}

      {/* 액션 버튼 */}
      <ActionContainer
        comments={comments}
        retweets={retweets}
        likes={likes}
        isLiked={isLiked}
        isRetweeted={isRetweeted}
        isBookmarked={isBookmarked}
        handleComment={handleCommentClick}
        handleRetweet={handleRetweetClick}
        handleLike={handleLike}
        handleBookmark={handleBookmark}
        handleShare={handleShare}
      />

      {/* 댓글 작성 다이얼로그 */}
      <ReplyDialog
        post={post}
        open={isReplyDialogOpen}
        onOpenChange={setIsReplyDialogOpen}
        onSuccess={handleReplySuccess}
      />

      {/* 리트윗 다이얼로그 */}
      <RetweetDialog
        post={post}
        setIsRetweeted={setIsRetweeted}
        open={isRetweetDialogOpen}
        onOpenChange={setIsRetweetDialogOpen}
        onSuccess={handleRetweetSuccess}
      />
    </article>
  );
}
