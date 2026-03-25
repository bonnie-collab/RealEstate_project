import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <Home className="w-4 h-4 text-secondary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">PropVault</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Kenya's premier real estate marketplace. Find your dream property with ease.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[{ to: '/', label: 'Home' }, { to: '/properties', label: 'Properties' }, { to: '/agencies', label: 'Agencies' }].map(l => (
                <Link key={l.to} to={l.to} className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">{l.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Property Types</h4>
            <div className="space-y-2">
              {['Apartments', 'Houses', 'Land', 'Commercial'].map(t => (
                <Link key={t} to={`/properties?type=${t.toLowerCase()}`} className="block text-sm text-primary-foreground/70 hover:text-secondary transition-colors">{t}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-secondary" /> Nairobi, Kenya</div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-secondary" /> +254 700 000 000</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-secondary" /> info@propvault.co.ke</div>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} PropVault. All rights reserved. Portfolio Demo Project.
        </div>
      </div>
    </footer>
  );
}
