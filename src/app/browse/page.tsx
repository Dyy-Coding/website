'use client';

import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import BookCard from '../../components/ui/BookCard';
import { Search, Filter, Grid3X3, List, SortDesc } from 'lucide-react';

// Mock data for books
const books = [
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
  {
    id: '3',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    coverImage: '/api/placeholder/300/400',
    rating: 4.7,
    genres: ['Romance', 'Historical', 'Drama'],
  },
  {
    id: '4',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverImage: '/api/placeholder/300/400',
    rating: 4.6,
    genres: ['Self-Help', 'Psychology', 'Productivity'],
  },
  {
    id: '5',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    coverImage: '/api/placeholder/300/400',
    rating: 4.5,
    genres: ['Thriller', 'Mystery', 'Psychology'],
  },
  {
    id: '6',
    title: 'Educated',
    author: 'Tara Westover',
    coverImage: '/api/placeholder/300/400',
    rating: 4.8,
    genres: ['Memoir', 'Biography', 'Education'],
  },
  {
    id: '7',
    title: 'Where the Crawdads Sing',
    author: 'Delia Owens',
    coverImage: '/api/placeholder/300/400',
    rating: 4.4,
    genres: ['Fiction', 'Mystery', 'Coming-of-age'],
  },
  {
    id: '8',
    title: 'The Invisible Life of Addie LaRue',
    author: 'V.E. Schwab',
    coverImage: '/api/placeholder/300/400',
    rating: 4.6,
    genres: ['Fantasy', 'Romance', 'Historical'],
  },
];

const genres = ['All', 'Romance', 'Thriller', 'Fantasy', 'Self-Help', 'Biography', 'Sci-Fi', 'Mystery', 'Young Adult'];
const sortOptions = ['Most Popular', 'Newest', 'Highest Rated', 'A-Z', 'Z-A'];

export default function BrowsePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Page Header */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              Browse Books
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover your next favorite read from our curated collection
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-8">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search books, authors, genres..."
                className="w-full pl-10 pr-4 py-3 rounded-xl glass border border-white/20 focus:border-accent-purple focus:outline-none focus:ring-2 focus:ring-accent-purple/50 text-white placeholder-gray-400 transition-all duration-200"
              />
            </div>

            {/* Filter and Sort Controls */}
            <div className="flex gap-4 items-center">
              {/* View Toggle */}
              <div className="flex gap-2">
                <button className="p-2 rounded-lg glass hover:glass-hover border border-accent-purple">
                  <Grid3X3 className="w-5 h-5 text-accent-purple" />
                </button>
                <button className="p-2 rounded-lg glass hover:glass-hover">
                  <List className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <select className="px-4 py-2 rounded-xl glass border border-white/20 text-white bg-transparent focus:border-accent-purple focus:outline-none">
                {sortOptions.map((option) => (
                  <option key={option} value={option} className="bg-gray-900">
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="lg:w-64 space-y-6">
              {/* Genre Filter */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Genres
                </h3>
                <div className="space-y-2">
                  {genres.map((genre) => (
                    <label key={genre} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        defaultChecked={genre === 'All'}
                        className="w-4 h-4 rounded border-gray-600 text-accent-purple focus:ring-accent-purple focus:ring-2 bg-transparent"
                      />
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-200">
                        {genre}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Rating</h3>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-gray-600 text-accent-purple focus:ring-accent-purple focus:ring-2 bg-transparent"
                      />
                      <div className="flex items-center gap-1">
                        {[...Array(rating)].map((_, i) => (
                          <div key={i} className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                        ))}
                        <span className="text-gray-300 ml-2">& up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Publication Year */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Publication Year</h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="1900"
                    max="2026"
                    defaultValue="2020"
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>1900</span>
                    <span>2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Books Grid */}
            <div className="flex-1">
              {/* Results Count */}
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-300">
                  Showing <span className="font-bold gradient-text">1-8</span> of <span className="font-bold gradient-text">2,847</span> books
                </p>
              </div>

              {/* Books Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {books.map((book) => (
                  <BookCard
                    key={book.id}
                    {...book}
                    onRead={() => console.log('Reading book:', book.id)}
                    onLike={() => console.log('Liked book:', book.id)}
                  />
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12">
                <button className="px-8 py-4 rounded-2xl glow-button text-white font-medium hover:scale-105 transition-all duration-200">
                  Load More Books
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}