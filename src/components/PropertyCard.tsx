import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize, Star, Heart } from 'lucide-react';
import { Property } from '@/data/types';
import { agencies } from '@/data/mockData';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface PropertyCardProps {
  property: Property;
  layout?: 'grid' | 'list';
}

export default function PropertyCard({ property, layout = 'grid' }: PropertyCardProps) {
  const [liked, setLiked] = useState(false);
  const agency = agencies.find(a => a.id === property.agencyId);

  const formatPrice = (price: number) => {
    if (price >= 1000000) return `KES ${(price / 1000000).toFixed(1)}M`;
    if (price >= 1000) return `KES ${(price / 1000).toFixed(0)}K`;
    return `KES ${price.toLocaleString()}`;
  };

  if (layout === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex bg-card rounded-lg shadow-card hover:shadow-card-hover transition-shadow overflow-hidden border border-border"
      >
        <Link to={`/property/${property.id}`} className="w-48 h-36 md:w-64 md:h-44 flex-shrink-0">
          <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
        </Link>
        <div className="flex-1 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground uppercase">{property.status.replace('-', ' ')}</span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground"><Star className="w-3.5 h-3.5 fill-secondary text-secondary" />{property.rating}</span>
            </div>
            <Link to={`/property/${property.id}`}><h3 className="font-display font-semibold mt-1 text-foreground hover:text-primary transition-colors">{property.title}</h3></Link>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="w-3.5 h-3.5" />{property.location.area}, {property.location.city}</p>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {property.features.bedrooms > 0 && <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{property.features.bedrooms}</span>}
              {property.features.bathrooms > 0 && <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{property.features.bathrooms}</span>}
              <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" />{property.features.size} {property.features.sizeUnit}</span>
            </div>
            <span className="font-display font-bold text-lg text-primary">{formatPrice(property.price)}</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-card rounded-lg shadow-card hover:shadow-card-hover transition-all overflow-hidden border border-border group"
    >
      <div className="relative">
        <Link to={`/property/${property.id}`}>
          <img src={property.images[0]} alt={property.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
        </Link>
        <div className="absolute top-3 left-3">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground uppercase tracking-wide">{property.status.replace('-', ' ')}</span>
        </div>
        <button
          onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
        >
          <Heart className={`w-4 h-4 ${liked ? 'fill-destructive text-destructive' : 'text-foreground'}`} />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="font-display font-bold text-lg text-primary-foreground bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-md">{formatPrice(property.price)}</span>
        </div>
      </div>
      <div className="p-4">
        <Link to={`/property/${property.id}`}><h3 className="font-display font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">{property.title}</h3></Link>
        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5 flex-shrink-0" />{property.location.area}, {property.location.city}</p>
        <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
          {property.features.bedrooms > 0 && <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{property.features.bedrooms} Beds</span>}
          {property.features.bathrooms > 0 && <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{property.features.bathrooms} Baths</span>}
          <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" />{property.features.size} {property.features.sizeUnit}</span>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          {agency && <span className="text-xs text-muted-foreground truncate">{agency.name}</span>}
          <span className="flex items-center gap-1 text-xs"><Star className="w-3.5 h-3.5 fill-secondary text-secondary" />{property.rating}</span>
        </div>
      </div>
    </motion.div>
  );
}
