import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const locations = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Westlands', 'Karen', 'Kilimani', 'Lavington', 'Runda', 'Nyali'];
const types = ['All Types', 'Apartment', 'House', 'Land', 'Commercial', 'Condo'];

export default function HeroSearch() {
  const [location, setLocation] = useState('');
  const [type, setType] = useState('All Types');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showType, setShowType] = useState(false);
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  const filtered = locations.filter(l => l.toLowerCase().includes(location.toLowerCase()));

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) { setShowSuggestions(false); setShowType(false); } };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (type !== 'All Types') params.set('type', type.toLowerCase());
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div ref={ref} className="w-full max-w-3xl mx-auto">
      <div className="bg-card/95 backdrop-blur-lg rounded-xl p-2 shadow-card-hover flex flex-col md:flex-row gap-2">
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={location}
            onChange={e => { setLocation(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Search location..."
            className="w-full h-11 pl-10 pr-3 rounded-lg bg-muted text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <AnimatePresence>
            {showSuggestions && filtered.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute top-full left-0 right-0 mt-1 bg-card rounded-lg shadow-card-hover border border-border z-10 max-h-48 overflow-auto"
              >
                {filtered.map(l => (
                  <button key={l} onClick={() => { setLocation(l); setShowSuggestions(false); }} className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground" />{l}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="relative w-full md:w-44">
          <button onClick={() => setShowType(!showType)} className="w-full h-11 px-3 rounded-lg bg-muted text-foreground text-sm flex items-center justify-between">
            {type} <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>
          <AnimatePresence>
            {showType && (
              <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="absolute top-full left-0 right-0 mt-1 bg-card rounded-lg shadow-card-hover border border-border z-10">
                {types.map(t => (
                  <button key={t} onClick={() => { setType(t); setShowType(false); }} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${t === type ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'}`}>{t}</button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button onClick={handleSearch} className="h-11 px-6 rounded-lg bg-secondary text-secondary-foreground font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
          <Search className="w-4 h-4" />Search
        </button>
      </div>
    </div>
  );
}
