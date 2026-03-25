import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid3X3, List, SlidersHorizontal, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PropertyCard from '@/components/PropertyCard';
import Footer from '@/components/Footer';
import { properties } from '@/data/mockData';
import { Property } from '@/data/types';

const ITEMS_PER_PAGE = 12;
const propertyTypes: Property['type'][] = ['apartment', 'house', 'land', 'commercial', 'condo'];

export default function Properties() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('location') || '');
  const [type, setType] = useState<string>(searchParams.get('type') || '');
  const [sort, setSort] = useState('newest');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000]);
  const [beds, setBeds] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let result = [...properties];
    if (search) result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.location.city.toLowerCase().includes(search.toLowerCase()) || p.location.area.toLowerCase().includes(search.toLowerCase()));
    if (type) result = result.filter(p => p.type === type);
    if (beds) result = result.filter(p => p.features.bedrooms >= beds);
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    else result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return result;
  }, [search, type, sort, priceRange, beds]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const hasFilters = type || beds || search || priceRange[0] > 0 || priceRange[1] < 10000000;

  const clearFilters = () => { setType(''); setBeds(null); setSearch(''); setPriceRange([0, 10000000]); setPage(1); };

  return (
    <div className="min-h-screen pt-20 pb-20 md:pb-0">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-foreground">Properties</h1>
          <p className="text-muted-foreground mt-1">{filtered.length} properties found</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search properties..." className="w-full h-10 pl-10 pr-3 rounded-lg bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} className="h-10 px-3 rounded-lg bg-card border border-border text-sm text-foreground">
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
          <div className="flex gap-2">
            <button onClick={() => setShowFilters(!showFilters)} className="h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground flex items-center gap-2 hover:bg-muted transition-colors">
              <SlidersHorizontal className="w-4 h-4" /> Filters {hasFilters && <span className="w-5 h-5 rounded-full bg-secondary text-secondary-foreground text-xs flex items-center justify-center">!</span>}
            </button>
            <button onClick={() => setLayout('grid')} className={`h-10 w-10 rounded-lg border flex items-center justify-center ${layout === 'grid' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-foreground'}`}><Grid3X3 className="w-4 h-4" /></button>
            <button onClick={() => setLayout('list')} className={`h-10 w-10 rounded-lg border flex items-center justify-center ${layout === 'list' ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-foreground'}`}><List className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Filters panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mb-6">
              <div className="p-4 rounded-xl bg-card border border-border shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-foreground">Filters</h3>
                  {hasFilters && <button onClick={clearFilters} className="text-sm text-destructive flex items-center gap-1"><X className="w-3.5 h-3.5" />Clear all</button>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Property Type</label>
                    <select value={type} onChange={e => { setType(e.target.value); setPage(1); }} className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground">
                      <option value="">All Types</option>
                      {propertyTypes.map(t => <option key={t} value={t} className="capitalize">{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Min Price (KES)</label>
                    <input type="number" value={priceRange[0]} onChange={e => { setPriceRange([Number(e.target.value), priceRange[1]]); setPage(1); }} className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Max Price (KES)</label>
                    <input type="number" value={priceRange[1]} onChange={e => { setPriceRange([priceRange[0], Number(e.target.value)]); setPage(1); }} className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Bedrooms (min)</label>
                    <div className="flex gap-2">
                      {[null, 1, 2, 3, 4].map(b => (
                        <button key={String(b)} onClick={() => { setBeds(b); setPage(1); }} className={`flex-1 h-10 rounded-lg text-sm font-medium border transition-colors ${beds === b ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-foreground border-border hover:bg-muted/80'}`}>
                          {b === null ? 'Any' : `${b}+`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        {paged.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl font-display font-semibold text-foreground mb-2">No properties found</p>
            <p className="text-muted-foreground mb-4">Try adjusting your filters</p>
            <button onClick={clearFilters} className="px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Clear Filters</button>
          </div>
        ) : (
          <div className={layout === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {paged.map(p => <PropertyCard key={p.id} property={p} layout={layout} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground disabled:opacity-40">Previous</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} onClick={() => setPage(i + 1)} className={`h-10 w-10 rounded-lg text-sm font-medium ${page === i + 1 ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground hover:bg-muted'}`}>{i + 1}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground disabled:opacity-40">Next</button>
          </div>
        )}
      </div>
      <div className="mt-16"><Footer /></div>
    </div>
  );
}
