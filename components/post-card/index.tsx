"use client";

import { useState } from "react";
import type { Post } from "@/fetures/posts/api/types/post";
import { toggleLike, toggleRetweet } from "@/fetures/posts/api/posts";
import { getPostShareUrl, shareContent } from "@/utils/share";
import { PostContent } from "./post";
import { ActionContainer } from "./action-container";
import { ReplyDialog } from "./reply-dialog";

interface PostCardProps {
  post: Post;
  onUpdate?: (updatedPost: Post) => void;
}

// 무한 스크롤 또는 페이지네이션으로 게시물 목록 표시
// 각 게시물 카드에 포함될 정보:
// 작성자 정보 (프로필 이미지, 이름, 사용자명)
// 게시물 내용 (텍스트, 이미지)
// 작성 시간 (상대적 시간: "3분 전", "1시간 전")
// 상호작용 버튼 (좋아요, 리트윗, 댓글 수)

export function PostCard({ post, onUpdate }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isRetweeted, setIsRetweeted] = useState(post.isRetweeted);
  const [likes, setLikes] = useState(post.likes);
  const [retweets, setRetweets] = useState(post.retweets);
  const [comments, setComments] = useState(post.comments);
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);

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

  const handleCommentClick = () => {
    setIsReplyDialogOpen(true);
  };

  const handleReplySuccess = (updatedPost: Post) => {
    setComments(updatedPost.comments);
    onUpdate?.(updatedPost);
  };

  const handleShare = async () => {
    const url = getPostShareUrl(post.id);
    const success = await shareContent(
      url,
      `${post.author.name}의 게시물`,
      post.content.slice(0, 100) // 처음 100자만 미리보기로
    );

    if (success && !navigator.share) {
      // 클립보드 복사 성공 시 피드백 (선택사항)
      // toast나 알림을 표시할 수 있음
    }
  };

  return (
    <article
      className="px-4 py-3 hover:bg-accent/50 transition-colors cursor-pointer border-b border-border"
      aria-label={`Post by ${post.author.name}`}
    >
      <PostContent post={post} />

      {/* 액션 버튼 */}

      <ActionContainer
        comments={comments}
        retweets={retweets}
        likes={likes}
        isLiked={isLiked}
        isRetweeted={isRetweeted}
        handleComment={handleCommentClick}
        handleRetweet={handleRetweet}
        handleLike={handleLike}
        handleShare={handleShare}
      />

      {/* 댓글 작성 다이얼로그 */}
      <ReplyDialog
        post={post}
        open={isReplyDialogOpen}
        onOpenChange={setIsReplyDialogOpen}
        onSuccess={handleReplySuccess}
      />
    </article>
  );
}
