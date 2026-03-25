import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, BadgeCheck, Phone, Mail, Globe, MessageCircle, Clock, Building2 } from 'lucide-react';
import PropertyCard from '@/components/PropertyCard';
import Footer from '@/components/Footer';
import { agencies, properties, reviews } from '@/data/mockData';

export default function AgencyDetail() {
  const { id } = useParams();
  const agency = agencies.find(a => a.id === id);
  const [tab, setTab] = useState('about');

  if (!agency) return <div className="min-h-screen pt-24 text-center"><p className="text-xl text-foreground">Agency not found</p><Link to="/agencies" className="text-primary mt-4 inline-block">Back to Agencies</Link></div>;

  const agencyProperties = properties.filter(p => p.agencyId === agency.id);
  const agencyReviews = reviews.filter(r => r.agencyId === agency.id);
  const tabs = ['about', 'properties', 'reviews', 'team', 'contact'];

  return (
    <div className="min-h-screen pt-16 pb-20 md:pb-0">
      {/* Cover */}
      <div className="relative h-48 md:h-64">
        <img src={agency.coverImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="relative -mt-12 flex flex-col md:flex-row md:items-end gap-4 mb-8">
          <img src={agency.logo} alt={agency.name} className="w-24 h-24 rounded-xl border-4 border-card shadow-card object-cover" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{agency.name}</h1>
              {agency.verified && <BadgeCheck className="w-5 h-5 text-secondary" />}
            </div>
            <p className="text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-4 h-4" />{agency.location}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-secondary text-secondary" />{agency.rating} ({agency.reviewCount} reviews)</span>
              <span className="flex items-center gap-1"><Building2 className="w-4 h-4" />{agencyProperties.length} properties</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />Responds in {agency.responseTime}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-muted rounded-lg p-1 overflow-x-auto">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-md text-sm font-medium capitalize whitespace-nowrap transition-colors ${tab === t ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>{t}</button>
          ))}
        </div>

        {tab === 'about' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl">
            <p className="text-muted-foreground leading-relaxed mb-6">{agency.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                ['Established', agency.yearEstablished],
                ['Response Time', agency.responseTime],
                ['Properties', agencyProperties.length],
              ].map(([label, value]) => (
                <div key={String(label)} className="p-4 rounded-lg bg-muted/50 border border-border text-center">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-display font-semibold text-foreground mt-1">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <h3 className="font-display font-semibold text-foreground mb-3">Specializations</h3>
              <div className="flex flex-wrap gap-2">
                {agency.specializations.map(s => (
                  <span key={s} className="px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium">{s}</span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {tab === 'properties' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {agencyProperties.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">No properties listed yet</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {agencyProperties.map(p => <PropertyCard key={p.id} property={p} />)}
              </div>
            )}
          </motion.div>
        )}

        {tab === 'reviews' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl space-y-4">
            {agencyReviews.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">No reviews yet</p>
            ) : agencyReviews.map(r => (
              <div key={r.id} className="p-4 rounded-lg bg-card border border-border">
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

        {tab === 'team' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {agency.agents.map(agent => (
              <div key={agent.id} className="p-5 rounded-xl bg-card border border-border shadow-card text-center">
                <img src={agent.photo} alt={agent.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-3" />
                <h3 className="font-display font-semibold text-foreground">{agent.name}</h3>
                <p className="text-sm text-muted-foreground">{agent.title}</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
                  <span className="text-sm text-muted-foreground">{agent.rating} · {agent.propertiesListed} listings</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {tab === 'contact' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-display font-semibold text-foreground">Contact Information</h3>
                <a href={`tel:${agency.contact.phone}`} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:bg-muted transition-colors">
                  <Phone className="w-4 h-4 text-secondary" /><span className="text-sm text-foreground">{agency.contact.phone}</span>
                </a>
                <a href={`mailto:${agency.contact.email}`} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:bg-muted transition-colors">
                  <Mail className="w-4 h-4 text-secondary" /><span className="text-sm text-foreground">{agency.contact.email}</span>
                </a>
                <a href={agency.contact.website} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:bg-muted transition-colors">
                  <Globe className="w-4 h-4 text-secondary" /><span className="text-sm text-foreground">{agency.contact.website}</span>
                </a>
                <a href={`https://wa.me/${agency.contact.whatsapp}`} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:bg-muted transition-colors">
                  <MessageCircle className="w-4 h-4 text-secondary" /><span className="text-sm text-foreground">WhatsApp</span>
                </a>
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-3">Send a Message</h3>
                <form onSubmit={e => e.preventDefault()} className="space-y-3">
                  <input required placeholder="Your Name" className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <input required type="email" placeholder="Email" className="w-full h-10 px-3 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <textarea required rows={3} placeholder="Message" className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                  <button type="submit" className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">Send Message</button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      <div className="mt-16"><Footer /></div>
    </div>
  );
}
