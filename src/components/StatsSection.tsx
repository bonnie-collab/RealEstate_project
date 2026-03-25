import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Handshake, Users } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = { Home, Building2, HandshakeIcon: Handshake, Users };
const statsData = [
  { label: 'Properties Listed', value: 2500, icon: 'Home' },
  { label: 'Trusted Agencies', value: 150, icon: 'Building2' },
  { label: 'Transactions', value: 5000, icon: 'HandshakeIcon' },
  { label: 'Happy Clients', value: 10000, icon: 'Users' },
];

function Counter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setStarted(true); }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}+</span>;
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat, i) => {
            const Icon = iconMap[stat.icon] || Home;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <Icon className="w-8 h-8 mx-auto mb-3 text-secondary" />
                <div className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
                  <Counter target={stat.value} />
                </div>
                <p className="text-sm text-primary-foreground/70 mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
