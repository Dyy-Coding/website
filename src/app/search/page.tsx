'use client';

import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import BookCard from '../../components/ui/BookCard';
import { Search as SearchIcon, TrendingUp, Clock, BookOpen } from 'lucide-react';

// Mock search data
const searchResults = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    coverImage: '/api/placeholder/300/400',
    rating: 4.8,
    genres: ['Fiction', 'Philosophy', 'Fantasy'],
  },
  {
    id: '2',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    coverImage: '/api/placeholder/300/400',
    rating: 4.9,
    genres: ['Sci-Fi', 'Adventure', 'Humor'],
  },
];

const trendingSearches = [
  'The Midnight Library',
  'Project Hail Mary',
  'Atomic Habits',
  'The Seven Husbands',
  'Where the Crawdads Sing',
];

const recentSearches = [
  'fantasy books',
  'self help',
  'Matt Haig',
  'thriller 2024',
];

export default function SearchPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Search Header */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              Search Books
            </h1>
            <p className="text-xl text-gray-300">
              Find your next favorite story
            </p>
          </div>

          {/* Large Search Bar */}
          <div className="relative mb-8">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Search for books, authors, genres, or topics..."
              className="w-full pl-12 pr-6 py-4 text-lg rounded-2xl glass border border-white/20 focus:border-accent-purple focus:outline-none focus:ring-2 focus:ring-accent-purple/50 text-white placeholder-gray-400 transition-all duration-200"
              autoFocus
            />
          </div>
        </div>
      </section>

      {/* Search Suggestions */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Trending Searches */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-accent-purple" />
                <h3 className="text-lg font-bold text-white">Trending Now</h3>
              </div>
              <div className="space-y-2">
                {trendingSearches.map((search, index) => (
                  <button
                    key={index}
                    className="block w-full text-left px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-accent-blue" />
                <h3 className="text-lg font-bold text-white">Recent Searches</h3>
              </div>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    className="block w-full text-left px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Categories */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-accent-pink" />
                <h3 className="text-lg font-bold text-white">Popular Categories</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Romance', 'Thriller', 'Fantasy', 'Self-Help', 'Sci-Fi', 'Mystery'].map((category) => (
                  <button
                    key={category}
                    className="px-3 py-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-all duration-200 text-sm"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search Results (if any) */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Search Results</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {searchResults.map((book) => (
                <BookCard
                  key={book.id}
                  {...book}
                  onRead={() => console.log('Reading book:', book.id)}
                  onLike={() => console.log('Liked book:', book.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}