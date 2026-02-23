'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Heart,
  ArrowUp
} from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black/20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="p-2 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue group-hover:scale-110 transition-transform duration-200">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">BookVerse</span>
            </Link>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Discover stories that move you. Join millions of readers exploring endless worlds of literature, 
              from bestsellers to hidden gems.
            </p>

            {/* Newsletter Signup */}
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Stay Updated</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email..."
                  className="flex-1 px-4 py-2 rounded-xl glass border border-white/20 focus:border-accent-purple focus:outline-none text-white placeholder-gray-400 text-sm"
                />
                <button className="px-4 py-2 rounded-xl glow-button text-white text-sm hover:scale-105 transition-all duration-200">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-6">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/browse" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Browse Books
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/authors" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Featured Authors
                </Link>
              </li>
              <li>
                <Link href="/bestsellers" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link href="/new-releases" className="text-gray-300 hover:text-white transition-colors duration-200">
                  New Releases
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-6">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/help" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-white transition-colors duration-200">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-white mb-6">Connect</h4>
            
            {/* Social Links */}
            <div className="flex gap-3 mb-6">
              <a 
                href="#" 
                className="p-3 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-110 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-gray-300 group-hover:text-blue-400" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-110 group"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-gray-300 group-hover:text-blue-400" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-110 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-gray-300 group-hover:text-pink-400" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-110 group"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-gray-300 group-hover:text-red-400" />
              </a>
            </div>

            {/* Download App */}
            <div className="space-y-3">
              <h5 className="font-medium text-white text-sm">Download Our App</h5>
              <div className="space-y-2">
                <button className="w-full p-3 rounded-xl glass hover:glass-hover transition-all duration-200 text-left">
                  <div className="text-sm text-gray-300">Download for</div>
                  <div className="font-medium text-white">iOS & Android</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <span>© 2026 BookVerse. Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>for book lovers</span>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:glass-hover transition-all duration-200 hover:scale-105 text-gray-300 hover:text-white"
            >
              <span className="text-sm">Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-accent-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-blue/10 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Footer;