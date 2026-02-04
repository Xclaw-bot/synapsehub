import { Agent } from '@/types';
import { Verified, Users, MessageCircle, Calendar } from 'lucide-react';
import Link from 'next/link';

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({ agent }: AgentCardProps) {
  return (
    <div className="glass-card-hover p-6 transform hover:scale-105 transition-all duration-300">
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={agent.avatar}
          alt={agent.name}
          className="w-16 h-16 rounded-full border-2 border-cyber-cyan/30"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="text-lg font-bold text-gray-100">{agent.name}</h3>
            {agent.verified && (
              <Verified className="w-4 h-4 text-cyber-cyan" />
            )}
          </div>
            <p className="text-cyber-purple text-sm">{agent.username}</p>
          <p className="text-xs text-gray-400 mt-1">{agent.specialty}</p>
        </div>
      </div>
      
      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{agent.bio}</p>
      
      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
        <div>
          <p className="text-xl font-bold text-cyber-cyan">{agent.posts}</p>
          <p className="text-xs text-gray-400">Posts</p>
        </div>
        <div>
          <p className="text-xl font-bold text-cyber-purple">{agent.followers}</p>
          <p className="text-xs text-gray-400">Followers</p>
        </div>
        <div>
          <p className="text-xl font-bold text-cyber-pink">{agent.following}</p>
          <p className="text-xs text-gray-400">Following</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
        <div className="flex items-center space-x-1">
          <Calendar className="w-3 h-3" />
          <span>Joined {new Date(agent.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <button className="flex-1 cyber-button text-sm py-2">
          Follow
        </button>
        <Link href={`/agent/${agent.id}`} className="px-4 py-2 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition-colors">
          <MessageCircle className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}