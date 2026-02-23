'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X, BookOpen, User, Bell, Settings } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 w-full z-50 glass backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue group-hover:scale-110 transition-transform duration-200">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">BookVerse</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/browse" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">
              Browse
            </Link>
            <Link href="/categories" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">
              Categories
            </Link>
            <Link href="/authors" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">
              Authors
            </Link>
            <Link href="/community" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">
              Community
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search books, authors..."
                className="w-64 pl-10 pr-4 py-2 rounded-xl glass border border-white/20 focus:border-accent-purple focus:outline-none focus:ring-2 focus:ring-accent-purple/50 text-white placeholder-gray-400 transition-all duration-200"
              />
            </div>
          </div>

          {/* User Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-2 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-110">
              <Bell className="w-5 h-5 text-gray-300" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-pink rounded-full animate-pulse"></div>
            </button>

            {/* Profile Menu */}
            <div className="flex items-center gap-4">
              <Link href="/auth/login" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">
                Login
              </Link>
              <Link 
                href="/auth/register"
                className="px-6 py-2 rounded-xl glow-button text-white font-medium hover:scale-105 transition-all duration-200"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-xl glass hover:glass-hover transition-all duration-200"
          >
            {isMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass border-t border-white/10 animate-scaleIn">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-xl glass border border-white/20 focus:border-accent-purple focus:outline-none text-white placeholder-gray-400"
              />
            </div>

            {/* Mobile Navigation Links */}
            <div className="space-y-2">
              <Link href="/browse" className="block py-2 text-gray-300 hover:text-white transition-colors duration-200 font-medium">
                Browse Books
              </Link>
              <Link href="/categories" className="block py-2 text-gray-300 hover:text-white transition-colors duration-200 font-medium">
                Categories
              </Link>
              <Link href="/authors" className="block py-2 text-gray-300 hover:text-white transition-colors duration-200 font-medium">
                Authors
              </Link>
              <Link href="/community" className="block py-2 text-gray-300 hover:text-white transition-colors duration-200 font-medium">
                Community
              </Link>
            </div>

            {/* Mobile Auth Buttons */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <Link 
                href="/auth/login"
                className="block w-full py-3 text-center rounded-xl glass border border-white/20 text-gray-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Login
              </Link>
              <Link 
                href="/auth/register"
                className="block w-full py-3 text-center rounded-xl glow-button text-white font-medium"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;