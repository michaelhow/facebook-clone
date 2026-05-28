export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  cover: string;
  bio: string;
  location: string;
  workplace: string;
  joinedDate: string;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  createdAt: string;
  likes: string[];
  comments: Comment[];
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
  likes: string[];
}

export interface FriendRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  messages: Message[];
}
