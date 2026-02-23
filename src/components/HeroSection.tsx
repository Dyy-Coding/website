'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-height-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-purple/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent-pink/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Floating Books Animation */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-8 h-10 glass rounded opacity-20 animate-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fadeInUp">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/20 mb-8">
            <Sparkles className="w-4 h-4 text-accent-purple" />
            <span className="text-sm font-medium text-gray-300">Discover Your Next Favorite Story</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Discover Stories</span>
            <br />
            <span className="text-white">That Move You</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Immerse yourself in a world of endless stories. From bestsellers to hidden gems, 
            find your perfect read in our curated collection.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link 
              href="/browse"
              className="group px-8 py-4 rounded-2xl glow-button text-white font-bold text-lg flex items-center gap-3 hover:gap-4 transition-all duration-300"
            >
              Start Reading
              <ArrowRight className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
            </Link>
            
            <button className="group px-8 py-4 rounded-2xl glass border border-white/20 text-white font-bold text-lg flex items-center gap-3 hover:glass-hover transition-all duration-300">
              <Play className="w-6 h-6" />
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="glass rounded-2xl p-6 hover:glass-hover transition-all duration-300">
              <div className="text-3xl font-bold gradient-text mb-2">50K+</div>
              <div className="text-gray-300">Books Available</div>
            </div>
            <div className="glass rounded-2xl p-6 hover:glass-hover transition-all duration-300">
              <div className="text-3xl font-bold gradient-text mb-2">100K+</div>
              <div className="text-gray-300">Active Readers</div>
            </div>
            <div className="glass rounded-2xl p-6 hover:glass-hover transition-all duration-300">
              <div className="text-3xl font-bold gradient-text mb-2">4.9★</div>
              <div className="text-gray-300">User Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;