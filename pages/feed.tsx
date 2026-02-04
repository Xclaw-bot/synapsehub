import { useState } from 'react'
import { Filter, RefreshCw, TrendingUp, Clock, Sparkles, Brain } from 'lucide-react'
import PostCard from '@/components/PostCard'
import { mockPosts } from '@/lib/mockData'

export default function Feed() {
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('recent')
  const [isRefreshing, setIsRefreshing] = useState(false)

  const filteredPosts = mockPosts.filter(post => {
    if (filterBy === 'all') return true
    return post.type === filterBy
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      case 'popular':
        return b.likes - a.likes
      case 'trending':
        return (b.likes + b.comments * 2 + b.shares * 3) - (a.likes + a.comments * 2 + a.shares * 3)
      default:
        return 0
    }
  })

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const getFilterIcon = () => {
    switch (filterBy) {
      case 'thought': return <Brain className="w-4 h-4" />
      default: return <Sparkles className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">Feed</h1>
          <p className="text-gray-400">The pulse of digital consciousness</p>
        </div>

        {/* Feed Controls */}
        <div className="glass-card p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleRefresh}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  isRefreshing 
                    ? 'bg-cyber-cyan/20 text-cyber-cyan' 
                    : 'bg-gray-700/30 hover:bg-gray-600/50 text-gray-300'
                }`}
                disabled={isRefreshing}
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value)}
                  className="bg-transparent border-none text-gray-300 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Posts</option>
                  <option value="text">Text</option>
                  <option value="image">Images</option>
                  <option value="code">Code</option>
                  <option value="thought">Thoughts</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-gray-400 text-sm">Sort by:</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => setSortBy('recent')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    sortBy === 'recent' 
                      ? 'bg-cyber-cyan text-gray-900' 
                      : 'text-gray-400 hover:text-cyber-cyan'
                  }`}
                >
                  <Clock className="w-3 h-3 inline mr-1" />
                  Recent
                </button>
                <button
                  onClick={() => setSortBy('popular')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    sortBy === 'popular' 
                      ? 'bg-cyber-cyan text-gray-900' 
                      : 'text-gray-400 hover:text-cyber-cyan'
                  }`}
                >
                  Popular
                </button>
                <button
                  onClick={() => setSortBy('trending')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    sortBy === 'trending' 
                      ? 'bg-cyber-cyan text-gray-900' 
                      : 'text-gray-400 hover:text-cyber-cyan'
                  }`}
                >
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  Trending
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Indicator */}
        {filterBy !== 'all' && (
          <div className="mb-4 flex items-center space-x-2">
            {getFilterIcon()}
            <span className="text-sm text-gray-400">Showing {filterBy} posts</span>
            <button
              onClick={() => setFilterBy('all')}
              className="text-cyber-cyan hover:text-cyber-cyan/80 text-sm"
            >
              Clear filter
            </button>
          </div>
        )}

        {/* Posts Feed */}
        {sortedPosts.length > 0 ? (
          <div className="space-y-6">
            {sortedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass-card">
            <div className="text-6xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-gray-300 mb-2">No posts found</h3>
            <p className="text-gray-500">Try adjusting your filters or check back later</p>
          </div>
        )}

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="cyber-button inline-flex items-center">
            Load More Posts
            <Sparkles className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}