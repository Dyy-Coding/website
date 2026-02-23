'use client';

import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import BookCard from '../../../components/ui/BookCard';
import { 
  Star, 
  Heart, 
  Share2, 
  BookOpen, 
  Clock, 
  User, 
  Tag,
  Eye,
  MessageCircle,
  ThumbsUp
} from 'lucide-react';
import Image from 'next/image';

// Mock book data
const book = {
  id: '1',
  title: 'The Midnight Library',
  author: 'Matt Haig',
  coverImage: '/api/placeholder/400/600',
  rating: 4.8,
  ratingsCount: 12847,
  genres: ['Fiction', 'Philosophy', 'Fantasy', 'Contemporary'],
  description: `Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?

A dazzling novel about all the choices that go into a life well lived, from the internationally bestselling author of Reasons to Stay Alive and How To Stop Time.

Somewhere out beyond the edge of the universe there is a library that contains an infinite number of books, each one the story of another reality. One tells the story of your life as it is, along with another book for the other life you could have lived if you had made a different choice at any point in your life. While we all wonder how our lives might have been, what if you had the chance to go to the library and see for yourself? Would any of these other lives truly be better?`,
  publishedYear: 2020,
  pages: 288,
  language: 'English',
  isbn: '9781787474437',
  publisher: 'Canongate Books',
  tags: ['Philosophical Fiction', 'Magical Realism', 'Self-Discovery', 'Life Choices'],
  averageReadTime: '4 hours 32 minutes',
  isLiked: false,
};

// Mock related books
const relatedBooks = [
  {
    id: '2',
    title: 'The Invisible Life of Addie LaRue',
    author: 'V.E. Schwab',
    coverImage: '/api/placeholder/300/400',
    rating: 4.6,
    genres: ['Fantasy', 'Romance', 'Historical'],
  },
  {
    id: '3',
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    coverImage: '/api/placeholder/300/400',
    rating: 4.4,
    genres: ['Fiction', 'Sci-Fi', 'Literary Fiction'],
  },
  {
    id: '4',
    title: 'Anxious People',
    author: 'Fredrik Backman',
    coverImage: '/api/placeholder/300/400',
    rating: 4.7,
    genres: ['Fiction', 'Humor', 'Contemporary'],
  },
];

// Mock reviews
const reviews = [
  {
    id: '1',
    userName: 'Sarah M.',
    rating: 5,
    comment: 'Absolutely beautiful and thought-provoking. Made me reflect on my own life choices.',
    date: '2 days ago',
    likes: 24,
    avatar: '/api/placeholder/40/40'
  },
  {
    id: '2',
    userName: 'Alex R.',
    rating: 4,
    comment: 'A unique concept executed brilliantly. Emotional and philosophical.',
    date: '1 week ago',
    likes: 18,
    avatar: '/api/placeholder/40/40'
  },
  {
    id: '3',
    userName: 'Emma K.',
    rating: 5,
    comment: 'One of those books that stays with you long after you finish reading.',
    date: '2 weeks ago',
    likes: 32,
    avatar: '/api/placeholder/40/40'
  },
];

export default function BookDetailPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Book Detail Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Book Cover */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-purple via-accent-blue to-accent-pink rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative">
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    width={400}
                    height={600}
                    className="rounded-2xl shadow-2xl"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="p-3 rounded-full glass hover:glass-hover transition-all duration-200 hover:scale-110">
                      <Heart className={`w-6 h-6 ${book.isLiked ? 'fill-accent-pink text-accent-pink' : 'text-white'}`} />
                    </button>
                    <button className="p-3 rounded-full glass hover:glass-hover transition-all duration-200 hover:scale-110">
                      <Share2 className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Information */}
            <div className="space-y-6">
              {/* Title and Author */}
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4 leading-tight">
                  {book.title}
                </h1>
                <p className="text-2xl text-gray-300 font-medium">by {book.author}</p>
              </div>

              {/* Rating and Stats */}
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(book.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xl font-bold text-white">{book.rating}</span>
                  <span className="text-gray-400">({book.ratingsCount.toLocaleString()} ratings)</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Clock className="w-5 h-5" />
                  <span>{book.averageReadTime}</span>
                </div>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2">
                {book.genres.map((genre, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full glass border border-white/20 text-white font-medium hover:glass-hover transition-all duration-200"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 flex-wrap">
                <button className="flex-1 min-w-[200px] glow-button text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:scale-105 transition-all duration-200">
                  <BookOpen className="w-6 h-6" />
                  Read Now
                </button>
                <button className="px-8 py-4 rounded-xl glass border border-white/20 text-white font-bold hover:glass-hover transition-all duration-300">
                  Add to Library
                </button>
              </div>

              {/* Book Details */}
              <div className="glass rounded-2xl p-6 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-400 text-sm">Published</span>
                  <p className="text-white font-medium">{book.publishedYear}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Pages</span>
                  <p className="text-white font-medium">{book.pages}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Language</span>
                  <p className="text-white font-medium">{book.language}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Publisher</span>
                  <p className="text-white font-medium">{book.publisher}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-white mb-6">About This Book</h2>
            <div className="glass rounded-2xl p-8">
              <p className="text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                {book.description}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-white mb-6">Tags</h2>
            <div className="flex flex-wrap gap-3">
              {book.tags.map((tag, index) => (
                <button
                  key={index}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-accent-purple/20 to-accent-blue/20 border border-accent-purple/30 text-accent-purple font-medium hover:scale-105 transition-all duration-200"
                >
                  <Tag className="w-4 h-4 inline mr-2" />
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white">Reader Reviews</h2>
              <button className="px-6 py-3 rounded-xl glow-button text-white font-medium">
                Write Review
              </button>
            </div>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="glass rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <Image
                      src={review.avatar}
                      alt={review.userName}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="font-bold text-white">{review.userName}</span>
                        <div className="flex items-center gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <span className="text-gray-400 text-sm">{review.date}</span>
                      </div>
                      <p className="text-gray-300 mb-3">{review.comment}</p>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{review.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200">
                          <MessageCircle className="w-4 h-4" />
                          Reply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related Books */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedBooks.map((relatedBook) => (
                <BookCard
                  key={relatedBook.id}
                  {...relatedBook}
                  onRead={() => console.log('Reading book:', relatedBook.id)}
                  onLike={() => console.log('Liked book:', relatedBook.id)}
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