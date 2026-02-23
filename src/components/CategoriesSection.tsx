'use client';

import React, { useState } from 'react';
import { 
  Heart, 
  Zap, 
  BookOpen, 
  Users, 
  Lightbulb, 
  Globe, 
  Star, 
  Timer,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const categories = [
  {
    id: 'romance',
    name: 'Romance',
    icon: Heart,
    color: 'from-pink-500 to-rose-400',
    count: '12.5K',
    description: 'Love stories that warm your heart',
    books: ['The Hating Game', 'Beach Read', 'It Ends with Us']
  },
  {
    id: 'thriller',
    name: 'Thriller',
    icon: Zap,
    color: 'from-red-500 to-orange-500',
    count: '8.3K',
    description: 'Edge-of-your-seat suspense',
    books: ['Gone Girl', 'The Silent Patient', 'The Girl with the Dragon Tattoo']
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    icon: Star,
    color: 'from-purple-500 to-indigo-500',
    count: '15.7K',
    description: 'Magical worlds and epic adventures',
    books: ['Harry Potter', 'Lord of the Rings', 'The Name of the Wind']
  },
  {
    id: 'self-help',
    name: 'Self-Help',
    icon: Lightbulb,
    color: 'from-green-500 to-emerald-500',
    count: '6.2K',
    description: 'Transform your life and mindset',
    books: ['Atomic Habits', 'Think and Grow Rich', 'The 7 Habits']
  },
  {
    id: 'biography',
    name: 'Biography',
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
    count: '4.8K',
    description: 'Real stories of remarkable people',
    books: ['Steve Jobs', 'Educated', 'Becoming']
  },
  {
    id: 'sci-fi',
    name: 'Sci-Fi',
    icon: Globe,
    color: 'from-teal-500 to-blue-500',
    count: '9.1K',
    description: 'Future worlds and space adventures',
    books: ['Dune', 'The Martian', 'Project Hail Mary']
  },
  {
    id: 'mystery',
    name: 'Mystery',
    icon: BookOpen,
    color: 'from-gray-600 to-gray-500',
    count: '7.4K',
    description: 'Puzzles and detective stories',
    books: ['Sherlock Holmes', 'Agatha Christie', 'The Girl on the Train']
  },
  {
    id: 'young-adult',
    name: 'Young Adult',
    icon: Timer,
    color: 'from-yellow-500 to-orange-400',
    count: '11.3K',
    description: 'Coming-of-age stories for every age',
    books: ['The Fault in Our Stars', 'The Hunger Games', 'Divergent']
  },
];

const CategoriesSection: React.FC = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-6">
            Explore Categories
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Dive into your favorite genres and discover new worlds of stories waiting to be explored
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.id}
                href={`/categories/${category.id}`}
                className="group relative"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div className="glass hover:glass-hover rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`} />
                  
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${category.color} mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                    {category.name}
                  </h3>
                  
                  <p className="text-gray-300 text-sm mb-4 line-height-relaxed">
                    {category.description}
                  </p>

                  {/* Book Count */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold gradient-text">
                      {category.count}
                    </span>
                    <span className="text-gray-400 text-sm">books</span>
                  </div>

                  {/* Popular Books (on hover) */}
                  {hoveredCategory === category.id && (
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-sm rounded-2xl p-6 flex flex-col justify-center animate-scaleIn">
                      <h4 className="text-lg font-bold text-white mb-3">Popular in {category.name}</h4>
                      <ul className="space-y-2 mb-4">
                        {category.books.slice(0, 3).map((book, index) => (
                          <li key={index} className="text-gray-300 text-sm flex items-center gap-2">
                            <div className="w-1 h-1 bg-accent-purple rounded-full"></div>
                            {book}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-2 text-accent-purple font-medium text-sm">
                        Explore {category.name}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Categories Button */}
        <div className="text-center">
          <Link 
            href="/categories"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl glass border border-white/20 text-white font-medium hover:glass-hover transition-all duration-300 hover:scale-105 group"
          >
            View All Categories
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;