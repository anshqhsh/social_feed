import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Heart, MessageCircle, Repeat2, Share2, Bookmark } from "lucide-react";
import { AnimatedCount } from "@/components/ui/animated-count";

interface ActionContainerProps {
  comments: number;
  retweets: number;
  likes: number;
  isLiked: boolean;
  isRetweeted: boolean;
  isBookmarked?: boolean;

  handleComment: () => void;
  handleRetweet: () => void;
  handleLike: () => void;
  handleBookmark?: () => void;
  handleShare?: () => void;
}

export function ActionContainer({
  comments,
  retweets,
  likes,
  isLiked,
  isRetweeted,
  isBookmarked = false,

  handleComment,
  handleRetweet,
  handleLike,
  handleBookmark,
  handleShare,
}: ActionContainerProps) {
  return (
    <div className="flex items-center justify-between w-full mt-1">
      {/* 댓글 */}
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full h-8 px-2"
        onClick={handleComment}
      >
        <MessageCircle className="h-4 w-4" />
        {comments > 0 && (
          <AnimatedCount count={comments} className="ml-1 text-[13px]" />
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
          <AnimatedCount
            count={retweets}
            className={cn("ml-1 text-[13px]", isRetweeted && "text-green-500")}
          />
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
        {likes > 0 && (
          <AnimatedCount
            count={likes}
            className={cn("ml-1 text-[13px]", isLiked && "text-red-500")}
          />
        )}
      </Button>

      {/* 북마크 */}
      {handleBookmark && (
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full h-8 px-2",
            isBookmarked && "text-primary"
          )}
          onClick={handleBookmark}
        >
          <Bookmark className={cn("h-4 w-4", isBookmarked && "fill-current")} />
        </Button>
      )}

      {/* 공유 */}
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full h-8 px-2"
        onClick={handleShare}
      >
        <Share2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
