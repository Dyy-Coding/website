'use client';

import React, { useState, useRef, useEffect } from 'react';
import BookCard from './ui/BookCard';
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';

// Mock data for trending books
const trendingBooks = [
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
];

const TrendingBooks: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const booksPerView = {
    mobile: 1,
    tablet: 2,
    desktop: 4,
  };

  const maxIndex = Math.max(0, trendingBooks.length - booksPerView.desktop);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= maxIndex ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex <= 0 ? maxIndex : prevIndex - 1
    );
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying, maxIndex]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const handleBookRead = (bookId: string) => {
    console.log('Reading book:', bookId);
    // Add navigation logic here
  };

  const handleBookLike = (bookId: string) => {
    console.log('Liked book:', bookId);
    // Add like functionality here
  };

  return (
    <section className="py-20 bg-gradient-to-b from-transparent to-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-r from-accent-purple to-accent-pink">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                Trending Now
              </h2>
              <p className="text-gray-300 text-lg">
                Discover what everyone's reading this week
              </p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="p-3 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-110 disabled:opacity-50"
              disabled={currentIndex === 0}
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-110 disabled:opacity-50"
              disabled={currentIndex >= maxIndex}
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Books Carousel */}
        <div 
          ref={containerRef}
          className="relative overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div 
            className="flex transition-transform duration-500 ease-out gap-6"
            style={{
              transform: `translateX(-${currentIndex * (100 / booksPerView.desktop)}%)`
            }}
          >
            {trendingBooks.map((book, index) => (
              <div 
                key={book.id}
                className="flex-none w-full sm:w-1/2 lg:w-1/4"
              >
                <BookCard
                  {...book}
                  onRead={() => handleBookRead(book.id)}
                  onLike={() => handleBookLike(book.id)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                currentIndex === index 
                  ? 'bg-accent-purple shadow-glow' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden justify-center items-center gap-4 mt-6">
          <button
            onClick={prevSlide}
            className="p-2 rounded-xl glass hover:glass-hover transition-all duration-200 disabled:opacity-50"
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          
          <span className="text-gray-300 font-medium">
            {currentIndex + 1} / {maxIndex + 1}
          </span>
          
          <button
            onClick={nextSlide}
            className="p-2 rounded-xl glass hover:glass-hover transition-all duration-200 disabled:opacity-50"
            disabled={currentIndex >= maxIndex}
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrendingBooks;