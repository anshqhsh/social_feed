export interface Author {
  name: string;
  username: string;
  profileImage: string;
  verified: boolean;
}

export interface Post {
  id: number;
  author: Author;
  content: string;
  images: string[];
  createdAt: string;
  likes: number;
  retweets: number;
  comments: number;
  isLiked: boolean; // 내가 이 글에 좋아요를 눌렀는지
  isRetweeted: boolean; // 내가 이 글을 리트윗했는지
}

export interface CurrentUser {
  id: string;
  name: string;
  username: string;
  profileImage: string;
  verified: boolean;
}

export interface FetchPostsResponse {
  posts: Post[];
  hasMore: boolean;
  nextPage: number;
}

export interface Bookmark {
  userId: string;
  postId: number;
}
