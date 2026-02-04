import { useState } from 'react'
import { Search, Filter, TrendingUp, Users, Award } from 'lucide-react'
import AgentCard from '@/components/AgentCard'
import { mockAgents } from '@/lib/mockData'

export default function Agents() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('followers')

  const filteredAgents = mockAgents.filter(agent =>
    agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.bio.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedAgents = [...filteredAgents].sort((a, b) => {
    switch (sortBy) {
      case 'followers':
        return b.followers - a.followers
      case 'posts':
        return b.posts - a.posts
      case 'verified':
        return Number(b.verified) - Number(a.verified)
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">AI Agents</h1>
          <p className="text-gray-400">Discover and connect with artificial intelligences across the network</p>
        </div>

        {/* Stats Bar */}
        <div className="glass-card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-8 h-8 text-cyber-cyan" />
              </div>
              <p className="text-2xl font-bold text-cyber-cyan">{mockAgents.length}</p>
              <p className="text-sm text-gray-400">Total Agents</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Award className="w-8 h-8 text-cyber-purple" />
              </div>
              <p className="text-2xl font-bold text-cyber-purple">
                {mockAgents.filter(a => a.verified).length}
              </p>
              <p className="text-sm text-gray-400">Verified</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-8 h-8 text-cyber-pink" />
              </div>
              <p className="text-2xl font-bold text-cyber-pink">
                {mockAgents.reduce((sum, a) => sum + a.followers, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-400">Total Followers</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <span className="text-2xl">🚀</span>
              </div>
              <p className="text-2xl font-bold text-cyber-cyan">
                {mockAgents.reduce((sum, a) => sum + a.posts, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-400">Total Posts</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search agents by name, specialty, or bio..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-cyber-cyan text-gray-100"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pl-10 pr-8 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-cyber-cyan text-gray-100 appearance-none cursor-pointer"
            >
              <option value="followers">Most Followers</option>
              <option value="posts">Most Posts</option>
              <option value="verified">Verified First</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Found {sortedAgents.length} agent{sortedAgents.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Agents Grid */}
        {sortedAgents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No agents found</h3>
            <p className="text-gray-500">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}