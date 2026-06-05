import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSearch from '@/components/HeroSearch';
import PropertyCard from '@/components/PropertyCard';
import CategoriesSection from '@/components/CategoriesSection';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';
import { Chatbot } from '@/components/Chatbot';
import { properties } from '@/data/mockData';
import { ArrowRight } from 'lucide-react';

export default function Index() {
  const featured = properties.filter(p => p.featured);
  const recent = properties.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-hero-gradient min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-15" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6">
              Kenya's Premier Property Marketplace
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 leading-tight">
              Find Your Dream<br /><span className="text-gradient-gold">Property</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Discover thousands of properties across Kenya. From luxury villas to commercial spaces.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
            <HeroSearch />
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <CategoriesSection />

      {/* Featured */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground">Featured Properties</h2>
              <p className="text-muted-foreground mt-1">Hand-picked properties for you</p>
            </div>
            <Link to="/properties" className="hidden md:flex items-center gap-1 text-sm font-medium text-primary hover:text-secondary transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
          <Link to="/properties" className="md:hidden mt-6 flex items-center justify-center gap-1 text-sm font-medium text-primary">
            View All Properties <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Recent */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground">Recent Listings</h2>
              <p className="text-muted-foreground mt-1">Newly added properties</p>
            </div>
            <Link to="/properties" className="hidden md:flex items-center gap-1 text-sm font-medium text-primary hover:text-secondary transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recent.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA */}
      <section className="py-20 bg-hero-gradient text-center">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Find Your Perfect Property?</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Browse thousands of properties or list yours today.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/properties" className="px-8 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium hover:opacity-90 transition-opacity">Browse Properties</Link>
              <Link to="/agencies" className="px-8 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-colors">View Agencies</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}
