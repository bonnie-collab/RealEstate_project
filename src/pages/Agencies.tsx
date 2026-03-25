import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Search, BadgeCheck, Building2 } from 'lucide-react';
import Footer from '@/components/Footer';
import { agencies } from '@/data/mockData';

export default function Agencies() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('rating');

  const filtered = useMemo(() => {
    let result = [...agencies];
    if (search) result = result.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.location.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sort === 'properties') result.sort((a, b) => b.propertyCount - a.propertyCount);
    else if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [search, sort]);

  return (
    <div className="min-h-screen pt-20 pb-20 md:pb-0">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-foreground">Real Estate Agencies</h1>
          <p className="text-muted-foreground mt-1">{filtered.length} agencies found</p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search agencies..." className="w-full h-10 pl-10 pr-3 rounded-lg bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} className="h-10 px-3 rounded-lg bg-card border border-border text-sm text-foreground">
            <option value="rating">Highest Rated</option>
            <option value="properties">Most Properties</option>
            <option value="name">Alphabetical</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((agency, i) => (
            <motion.div
              key={agency.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all overflow-hidden"
            >
              <div className="h-32 relative">
                <img src={agency.coverImage} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <img src={agency.logo} alt={agency.name} className="absolute bottom-0 left-4 translate-y-1/2 w-16 h-16 rounded-xl border-4 border-card object-cover shadow-card" />
              </div>
              <div className="p-4 pt-10">
                <div className="flex items-center gap-2">
                  <Link to={`/agency/${agency.id}`} className="font-display font-semibold text-foreground hover:text-primary transition-colors">{agency.name}</Link>
                  {agency.verified && <BadgeCheck className="w-4 h-4 text-secondary" />}
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5" />{agency.location}</p>
                <div className="flex items-center gap-3 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-secondary text-secondary" />{agency.rating}</span>
                  <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" />{agency.propertyCount} properties</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {agency.specializations.slice(0, 3).map(s => (
                    <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{s}</span>
                  ))}
                </div>
                <Link to={`/agency/${agency.id}`} className="mt-4 w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center hover:opacity-90 transition-opacity">View Profile</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mt-16"><Footer /></div>
    </div>
  );
}
