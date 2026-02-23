'use client';

import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import TrendingBooks from '../components/TrendingBooks';
import CategoriesSection from '../components/CategoriesSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <TrendingBooks />
      <CategoriesSection />
      <Footer />
    </main>
  );
}
