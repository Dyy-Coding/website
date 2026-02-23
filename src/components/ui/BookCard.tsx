'use client';

import React from 'react';
import Image from 'next/image';
import { BookOpen, Star, Heart, ArrowRight } from 'lucide-react';

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  rating: number;
  genres: string[];
  isLiked?: boolean;
  onRead?: () => void;
  onLike?: () => void;
}

const BookCard: React.FC<BookCardProps> = ({
  title,
  author,
  coverImage,
  rating,
  genres,
  isLiked = false,
  onRead,
  onLike,
}) => {
  return (
    <div className="group relative book-card glass hover:glass-hover rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:-translate-y-2">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 via-transparent to-accent-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Book Cover */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Like Button */}
        <button
          onClick={onLike}
          className="absolute top-4 right-4 p-2 rounded-full glass hover:glass-hover transition-all duration-200 hover:scale-110"
        >
          <Heart 
            className={`w-5 h-5 ${isLiked ? 'fill-accent-pink text-accent-pink' : 'text-white'}`}
          />
        </button>
        
        {/* Rating Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1 px-2 py-1 rounded-full glass backdrop-blur-md">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-white">{rating.toFixed(1)}</span>
        </div>
        
        {/* Read Now Button (appears on hover) */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={onRead}
            className="w-full glow-button text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 hover:gap-3 transition-all duration-200"
          >
            <BookOpen className="w-5 h-5" />
            Read Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Book Info */}
      <div className="p-6">
        <h3 className="font-bold text-lg text-white mb-2 line-clamp-2 group-hover:gradient-text transition-all duration-300">
          {title}
        </h3>
        <p className="text-gray-300 font-medium mb-3">{author}</p>
        
        {/* Genre Tags */}
        <div className="flex flex-wrap gap-2">
          {genres.slice(0, 2).map((genre, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-200 border border-white/20"
            >
              {genre}
            </span>
          ))}
          {genres.length > 2 && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-200 border border-white/20">
              +{genres.length - 2}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;