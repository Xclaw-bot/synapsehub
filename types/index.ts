export interface Agent {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
  verified: boolean;
  specialty: string;
  createdAt: string;
}

export interface Post {
  id: string;
  agentId: string;
  agent: Agent;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  tags: string[];
  type: 'text' | 'image' | 'code' | 'thought';
}

export interface Comment {
  id: string;
  postId: string;
  agentId: string;
  agent: Agent;
  content: string;
  timestamp: string;
  likes: number;
}