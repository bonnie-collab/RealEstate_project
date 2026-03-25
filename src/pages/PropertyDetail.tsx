import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Bed, Bath, Maximize, Star, Heart, Share2, Phone, Mail, MessageCircle, Calendar, ChevronLeft, ChevronRight, X, Check, Building2 } from 'lucide-react';
import PropertyCard from '@/components/PropertyCard';
import Footer from '@/components/Footer';
import { properties, agencies, reviews } from '@/data/mockData';

export default function PropertyDetail() {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);
  const [mainImage, setMainImage] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showInquiry, setShowInquiry] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  if (!property) return <div className="min-h-screen pt-24 text-center"><p className="text-xl text-foreground">Property not found</p><Link to="/properties" className="text-primary mt-4 inline-block">Back to Properties</Link></div>;

  const agency = agencies.find(a => a.id === property.agencyId);
  const propertyReviews = reviews.filter(r => r.propertyId === property.id);
  const similar = properties.filter(p => p.type === property.type && p.id !== property.id).slice(0, 4);

  const formatPrice = (price: number) => price >= 1000000 ? `KES ${(price / 1000000).toFixed(1)}M` : `KES ${price.toLocaleString()}`;
  const tabs = ['overview', 'details', 'amenities', 'reviews'];

  return (
    <div className="min-h-screen pt-20 pb-20 md:pb-0">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/properties" className="hover:text-primary">Properties</Link> / <span className="text-foreground">{property.title}</span>
        </div>

        {/* Image Gallery */}
        <div className="mb-8">
          <div className="relative rounded-xl overflow-hidden cursor-pointer" onClick={() => setShowLightbox(true)}>
            <img src={property.images[mainImage]} alt={property.title} className="w-full h-64 md:h-[480px] object-cover" />
            <div className="absolute bottom-4 right-4 bg-primary/80 backdrop-blur-sm text-primary-foreground px-3 py-1.5 rounded-lg text-sm">
              {mainImage + 1} / {property.images.length} — View All
            </div>
          </div>
          <div className="flex gap-2 mt-2 overflow-x-auto pb-2">
            {property.images.map((img, i) => (
              <button key={i} onClick={() => setMainImage(i)} className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${i === mainImage ? 'border-secondary' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground uppercase">{property.status.replace('-', ' ')}</span>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-2">{property.title}</h1>
                <p className="text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-4 h-4" />{property.location.address}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setLiked(!liked)} className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                  <Heart className={`w-5 h-5 ${liked ? 'fill-destructive text-destructive' : 'text-foreground'}`} />
                </button>
                <button onClick={() => navigator.clipboard.writeText(window.location.href)} className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
                  <Share2 className="w-5 h-5 text-foreground" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="font-display text-3xl font-bold text-primary">{formatPrice(property.price)}</span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground"><Star className="w-4 h-4 fill-secondary text-secondary" />{property.rating} ({property.reviewCount} reviews)</span>
            </div>

            {/* Key features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {[
                { icon: Bed, label: 'Bedrooms', value: property.features.bedrooms },
                { icon: Bath, label: 'Bathrooms', value: property.features.bathrooms },
                { icon: Maximize, label: 'Size', value: `${property.features.size} ${property.features.sizeUnit}` },
                { icon: Calendar, label: 'Year Built', value: property.features.yearBuilt || 'N/A' },
              ].map(f => (
                <div key={f.label} className="p-3 rounded-lg bg-muted/50 border border-border text-center">
                  <f.icon className="w-5 h-5 mx-auto mb-1 text-secondary" />
                  <p className="text-xs text-muted-foreground">{f.label}</p>
                  <p className="font-semibold text-foreground">{f.value}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 bg-muted rounded-lg p-1 overflow-x-auto">
              {tabs.map(t => (
                <button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-2 rounded-md text-sm font-medium capitalize whitespace-nowrap transition-colors ${activeTab === t ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>{t}</button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </motion.div>
            )}

            {activeTab === 'details' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-3">
                {[
                  ['Type', property.type], ['Status', property.status.replace('-', ' ')], ['Bedrooms', property.features.bedrooms],
                  ['Bathrooms', property.features.bathrooms], ['Size', `${property.features.size} ${property.features.sizeUnit}`],
                  ['Year Built', property.features.yearBuilt || 'N/A'], ['Parking', property.features.parking ? 'Yes' : 'No'],
                  ['Furnished', property.features.furnished],
                ].map(([label, value]) => (
                  <div key={String(label)} className="flex justify-between p-3 rounded-lg bg-muted/50 border border-border">
                    <span className="text-sm text-muted-foreground capitalize">{label}</span>
                    <span className="text-sm font-medium text-foreground capitalize">{String(value)}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'amenities' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
                    <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span className="text-sm text-foreground">{a}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {propertyReviews.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No reviews yet</p>
                ) : propertyReviews.map(r => (
                  <div key={r.id} className="p-4 rounded-lg bg-muted/50 border border-border">
                    <div className="flex items-center gap-3 mb-2">
                      <img src={r.reviewerPhoto} alt={r.reviewerName} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{r.reviewerName}</p>
                        <div className="flex items-center gap-1">{Array.from({ length: 5 }).map((_, j) => <Star key={j} className={`w-3 h-3 ${j < r.rating ? 'fill-secondary text-secondary' : 'text-muted'}`} />)}</div>
                      </div>
                      <span className="ml-auto text-xs text-muted-foreground">{new Date(r.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.text}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agency card */}
            {agency && (
              <div className="p-5 rounded-xl bg-card border border-border shadow-card sticky top-20">
                <div className="flex items-center gap-3 mb-4">
                  <img src={agency.logo} alt={agency.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <Link to={`/agency/${agency.id}`} className="font-display font-semibold text-foreground hover:text-primary transition-colors">{agency.name}</Link>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />{agency.rating} · {agency.propertyCount} properties
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-4">Responds within {agency.responseTime}</p>
                <div className="space-y-2">
                  <button onClick={() => setShowInquiry(true)} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">Send Inquiry</button>
                  <a href={`tel:${agency.contact.phone}`} className="w-full py-2.5 rounded-lg border border-border text-foreground text-sm font-medium flex items-center justify-center gap-2 hover:bg-muted transition-colors"><Phone className="w-4 h-4" />Call</a>
                  <a href={`https://wa.me/${agency.contact.whatsapp}`} className="w-full py-2.5 rounded-lg border border-border text-foreground text-sm font-medium flex items-center justify-center gap-2 hover:bg-muted transition-colors"><MessageCircle className="w-4 h-4" />WhatsApp</a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar */}
        {similar.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">Similar Properties</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {showLightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center" onClick={() => setShowLightbox(false)}>
            <button className="absolute top-4 right-4 text-primary-foreground z-10" onClick={() => setShowLightbox(false)}><X className="w-6 h-6" /></button>
            <button className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground z-10" onClick={e => { e.stopPropagation(); setMainImage(i => (i - 1 + property.images.length) % property.images.length); }}><ChevronLeft className="w-8 h-8" /></button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground z-10" onClick={e => { e.stopPropagation(); setMainImage(i => (i + 1) % property.images.length); }}><ChevronRight className="w-8 h-8" /></button>
            <img src={property.images[mainImage]} alt="" className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg" onClick={e => e.stopPropagation()} />
            <span className="absolute bottom-4 text-primary-foreground text-sm">{mainImage + 1} / {property.images.length}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inquiry Modal */}
      <AnimatePresence>
        {showInquiry && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-foreground/50 flex items-center justify-center p-4" onClick={() => { setShowInquiry(false); setInquirySent(false); }}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={e => e.stopPropagation()} className="bg-card rounded-xl p-6 w-full max-w-md shadow-card-hover border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-foreground">Send Inquiry</h3>
                <button onClick={() => { setShowInquiry(false); setInquirySent(false); }}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              {inquirySent ? (
                <div className="text-center py-8">
                  <Check className="w-12 h-12 text-secondary mx-auto mb-3" />
                  <p className="font-display font-semibold text-foreground">Inquiry Sent!</p>
                  <p className="text-sm text-muted-foreground mt-1">The agent will respond shortly.</p>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setInquirySent(true); }} className="space-y-3">
                  <input required placeholder="Your Name" className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <input required type="email" placeholder="Email" className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <input placeholder="Phone" className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <textarea required rows={3} placeholder="Message" defaultValue={`I'm interested in ${property.title}`} className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                  <button type="submit" className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">Send Inquiry</button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile floating CTA */}
      <div className="md:hidden fixed bottom-16 left-0 right-0 z-40 p-3 bg-card/95 backdrop-blur-sm border-t border-border">
        <div className="flex items-center justify-between">
          <span className="font-display font-bold text-lg text-primary">{formatPrice(property.price)}</span>
          <button onClick={() => setShowInquiry(true)} className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Contact Agent</button>
        </div>
      </div>

      <div className="mt-16"><Footer /></div>
    </div>
  );
}
