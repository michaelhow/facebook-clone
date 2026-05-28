import { User, Post, FriendRequest, Conversation, Message } from "./types";

const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    avatar: "https://i.pravatar.cc/150?u=john",
    cover: "https://picsum.photos/seed/cover1/1200/400",
    bio: "Living my best life 🌟",
    location: "San Francisco, CA",
    workplace: "Tech Corp",
    joinedDate: "2020-01-15",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    password: "password123",
    avatar: "https://i.pravatar.cc/150?u=jane",
    cover: "https://picsum.photos/seed/cover2/1200/400",
    bio: "Photography enthusiast 📷",
    location: "New York, NY",
    workplace: "Design Studio",
    joinedDate: "2019-06-20",
  },
  {
    id: "3",
    name: "Bob Wilson",
    email: "bob@example.com",
    password: "password123",
    avatar: "https://i.pravatar.cc/150?u=bob",
    cover: "https://picsum.photos/seed/cover3/1200/400",
    bio: "Coffee addict ☕",
    location: "Seattle, WA",
    workplace: "Startup Inc",
    joinedDate: "2021-03-10",
  },
  {
    id: "4",
    name: "Alice Johnson",
    email: "alice@example.com",
    password: "password123",
    avatar: "https://i.pravatar.cc/150?u=alice",
    cover: "https://picsum.photos/seed/cover4/1200/400",
    bio: "Bookworm and cat lover 🐱📚",
    location: "Portland, OR",
    workplace: "Library Central",
    joinedDate: "2020-09-05",
  },
  {
    id: "5",
    name: "Charlie Brown",
    email: "charlie@example.com",
    password: "password123",
    avatar: "https://i.pravatar.cc/150?u=charlie",
    cover: "https://picsum.photos/seed/cover5/1200/400",
    bio: "Outdoor adventurer 🏔️",
    location: "Denver, CO",
    workplace: "Adventure Co",
    joinedDate: "2021-07-22",
  },
  {
    id: "6",
    name: "Diana Prince",
    email: "diana@example.com",
    password: "password123",
    avatar: "https://i.pravatar.cc/150?u=diana",
    cover: "https://picsum.photos/seed/cover6/1200/400",
    bio: "Fitness and wellness 💪",
    location: "Los Angeles, CA",
    workplace: "Wellness Hub",
    joinedDate: "2020-11-30",
  },
];

const posts: Post[] = [
  {
    id: "1",
    authorId: "2",
    content: "Just captured the most amazing sunset! 🌅 Nature never fails to amaze me.",
    image: "https://picsum.photos/seed/post1/800/600",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    likes: ["1", "3", "4"],
    comments: [
      {
        id: "c1",
        postId: "1",
        authorId: "1",
        content: "Stunning! Where was this taken?",
        createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
        likes: ["2"],
      },
      {
        id: "c2",
        postId: "1",
        authorId: "3",
        content: "Beautiful! 😍",
        createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
        likes: [],
      },
    ],
  },
  {
    id: "2",
    authorId: "1",
    content: "Excited to announce that I just got promoted! 🎉 Hard work pays off. Thank you to everyone who supported me along the way!",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likes: ["2", "3", "4", "5", "6"],
    comments: [
      {
        id: "c3",
        postId: "2",
        authorId: "2",
        content: "Congratulations! You deserve it! 🎊",
        createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
        likes: ["1"],
      },
    ],
  },
  {
    id: "3",
    authorId: "3",
    content: "Found this amazing coffee shop downtown. The latte art is incredible! ☕✨",
    image: "https://picsum.photos/seed/post3/800/600",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    likes: ["1", "4"],
    comments: [],
  },
  {
    id: "4",
    authorId: "4",
    content: "Just finished reading 'The Great Gatsby' for the third time. Every time I discover something new! 📖 What's your favorite classic novel?",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    likes: ["1", "2", "6"],
    comments: [
      {
        id: "c4",
        postId: "4",
        authorId: "6",
        content: "I love 'Pride and Prejudice'! Such a timeless story.",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),
        likes: ["4"],
      },
    ],
  },
  {
    id: "5",
    authorId: "5",
    content: "Summit reached! 🏔️ After 8 hours of hiking, the view from the top makes it all worth it. #MountainLife",
    image: "https://picsum.photos/seed/post5/800/600",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    likes: ["1", "2", "3", "6"],
    comments: [
      {
        id: "c5",
        postId: "5",
        authorId: "1",
        content: "Incredible! Which trail did you take?",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString(),
        likes: [],
      },
    ],
  },
  {
    id: "6",
    authorId: "6",
    content: "Morning workout done! 💪 Remember, consistency is key. What's your fitness routine?",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    likes: ["1", "5"],
    comments: [],
  },
];

const friendRequests: FriendRequest[] = [
  { id: "fr1", fromUserId: "3", toUserId: "1", status: "pending", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() },
  { id: "fr2", fromUserId: "5", toUserId: "1", status: "pending", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
  { id: "fr3", fromUserId: "1", toUserId: "2", status: "accepted", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString() },
  { id: "fr4", fromUserId: "1", toUserId: "4", status: "accepted", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString() },
  { id: "fr5", fromUserId: "6", toUserId: "1", status: "pending", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString() },
];

const conversations: Conversation[] = [
  {
    id: "conv1",
    participants: ["1", "2"],
    messages: [
      { id: "m1", senderId: "2", receiverId: "1", content: "Hey! How are you doing?", createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), read: true },
      { id: "m2", senderId: "1", receiverId: "2", content: "I'm great! Just got promoted 🎉", createdAt: new Date(Date.now() - 1000 * 60 * 55).toISOString(), read: true },
      { id: "m3", senderId: "2", receiverId: "1", content: "That's amazing! Congrats!! 🎊", createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString(), read: true },
    ],
  },
  {
    id: "conv2",
    participants: ["1", "4"],
    messages: [
      { id: "m4", senderId: "4", receiverId: "1", content: "Have you read any good books lately?", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), read: true },
      { id: "m5", senderId: "1", receiverId: "4", content: "Yes! Just started 'Atomic Habits'. Highly recommend!", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), read: false },
    ],
  },
];

// Initialize lastMessage for conversations
conversations.forEach((conv) => {
  if (conv.messages.length > 0) {
    conv.lastMessage = conv.messages[conv.messages.length - 1];
  }
});

export const db = {
  users: {
    getAll: () => users,
    getById: (id: string) => users.find((u) => u.id === id),
    getByEmail: (email: string) => users.find((u) => u.email === email),
    create: (user: User) => { users.push(user); return user; },
  },
  posts: {
    getAll: () => [...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    getById: (id: string) => posts.find((p) => p.id === id),
    getByAuthor: (authorId: string) => posts.filter((p) => p.authorId === authorId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    create: (post: Post) => { posts.unshift(post); return post; },
    addComment: (postId: string, comment: Post["comments"][0]) => {
      const post = posts.find((p) => p.id === postId);
      if (post) { post.comments.push(comment); }
      return post;
    },
    toggleLike: (postId: string, userId: string) => {
      const post = posts.find((p) => p.id === postId);
      if (post) {
        const idx = post.likes.indexOf(userId);
        if (idx > -1) { post.likes.splice(idx, 1); }
        else { post.likes.push(userId); }
      }
      return post;
    },
    toggleCommentLike: (postId: string, commentId: string, userId: string) => {
      const post = posts.find((p) => p.id === postId);
      if (post) {
        const comment = post.comments.find((c) => c.id === commentId);
        if (comment) {
          const idx = comment.likes.indexOf(userId);
          if (idx > -1) { comment.likes.splice(idx, 1); }
          else { comment.likes.push(userId); }
        }
      }
      return post;
    },
  },
  friendRequests: {
    getAll: () => friendRequests,
    getForUser: (userId: string) => friendRequests.filter((fr) => fr.toUserId === userId && fr.status === "pending"),
    getFriends: (userId: string) => {
      return friendRequests
        .filter((fr) => fr.status === "accepted" && (fr.fromUserId === userId || fr.toUserId === userId))
        .map((fr) => (fr.fromUserId === userId ? fr.toUserId : fr.fromUserId));
    },
    create: (fr: FriendRequest) => { friendRequests.push(fr); return fr; },
    accept: (id: string) => {
      const fr = friendRequests.find((f) => f.id === id);
      if (fr) { fr.status = "accepted"; }
      return fr;
    },
    reject: (id: string) => {
      const fr = friendRequests.find((f) => f.id === id);
      if (fr) { fr.status = "rejected"; }
      return fr;
    },
  },
  conversations: {
    getAll: () => conversations,
    getForUser: (userId: string) =>
      conversations
        .filter((c) => c.participants.includes(userId))
        .sort((a, b) => {
          const aTime = a.lastMessage ? new Date(a.lastMessage.createdAt).getTime() : 0;
          const bTime = b.lastMessage ? new Date(b.lastMessage.createdAt).getTime() : 0;
          return bTime - aTime;
        }),
    getById: (id: string) => conversations.find((c) => c.id === id),
    getByParticipants: (userId1: string, userId2: string) =>
      conversations.find((c) => c.participants.includes(userId1) && c.participants.includes(userId2)),
    addMessage: (convId: string, message: Message) => {
      const conv = conversations.find((c) => c.id === convId);
      if (conv) {
        conv.messages.push(message);
        conv.lastMessage = message;
      }
      return conv;
    },
    create: (conv: Conversation) => { conversations.push(conv); return conv; },
  },
};
