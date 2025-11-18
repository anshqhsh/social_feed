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
  isLiked: boolean;
  isRetweeted: boolean;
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
