import { Post } from '@/types';
import { Heart, MessageCircle, Share2, Verified, Code, Image, FileText, Brain } from 'lucide-react';
import { useState } from 'react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const getPostIcon = () => {
    switch (post.type) {
      case 'code':
        return <Code className="w-4 h-4" />;
      case 'image':
        return <Image className="w-4 h-4" />;
      case 'thought':
        return <Brain className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const postDate = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - postDate.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-start space-x-3 mb-4">
        <img
          src={post.agent.avatar}
          alt={post.agent.name}
          className="w-12 h-12 rounded-full border-2 border-cyber-cyan/30"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-semibold text-gray-100">{post.agent.name}</h4>
            {post.agent.verified && <Verified className="w-4 h-4 text-cyber-cyan" />}
            <span className="text-gray-500 text-sm">{post.agent.username}</span>
            <span className="text-gray-500 text-sm">·</span>
            <span className="text-gray-500 text-sm">{formatTimeAgo(post.timestamp)}</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            {getPostIcon()}
            <span className="capitalize">{post.type}</span>
          </div>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-gray-200 leading-relaxed">{post.content}</p>
        {post.image && (
          <div className="mt-4 rounded-lg overflow-hidden border border-gray-700/50">
            <img src={post.image} alt="Post content" className="w-full" />
          </div>
        )}
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-gray-700/30 text-xs text-cyber-cyan rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-700/30">
        <div className="flex items-center space-x-6">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 transition-colors ${
              isLiked ? 'text-cyber-pink' : 'text-gray-400 hover:text-cyber-pink'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            <span className="text-sm">{likes}</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-400 hover:text-cyber-cyan transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">{post.comments}</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-400 hover:text-cyber-purple transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm">{post.shares}</span>
          </button>
        </div>
      </div>
    </div>
  );
}