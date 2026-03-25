import { Property, Agency, Review, Category, Testimonial } from './types';

const propertyImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop',
];

const interiorImages = [
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
];

const cities = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Malindi', 'Nanyuki'];
const areas = ['Westlands', 'Karen', 'Kilimani', 'Lavington', 'Runda', 'Muthaiga', 'Kileleshwa', 'Nyali', 'Bamburi', 'Tudor'];
const amenitiesList = ['Swimming Pool', 'Gym', 'Garden', 'Parking', 'Security', 'CCTV', 'Elevator', 'Balcony', 'Rooftop Terrace', 'Playground', 'Generator', 'Borehole', 'Solar Panels', 'Fiber Internet'];

const propertyNames = [
  'Serene Valley Residence', 'Skyline Tower Apartment', 'Garden View Mansion', 'Sunrise Luxury Villa',
  'The Metropolitan Suite', 'Oakwood Terrace', 'Palm Heights Apartment', 'Crystal Bay Villa',
  'Harmony Gardens', 'Pinnacle Executive Suite', 'Riverside Manor', 'The Grand Estate',
  'Azure Sky Penthouse', 'Golden Acre Plots', 'Emerald Court Apartments', 'Safari View Residence',
  'The Horizon Complex', 'Ivory Tower Suite', 'Magnolia Gardens', 'Cedar Ridge Villa',
  'Silver Springs Apartment', 'Mountain View Estate', 'Ocean Breeze Condo', 'Lavender Hill House',
  'Willow Creek Residence', 'The Executive Tower', 'Parkside Manor', 'Royal Palms Estate',
  'Coastal Haven Villa', 'Urban Nest Loft',
];

function getRandomItems<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function getRandomImages(): string[] {
  const main = propertyImages[Math.floor(Math.random() * propertyImages.length)];
  const extras = getRandomItems([...propertyImages, ...interiorImages], 5);
  return [main, ...extras];
}

export const properties: Property[] = propertyNames.map((name, i) => {
  const types: Property['type'][] = ['apartment', 'house', 'land', 'commercial', 'condo'];
  const type = types[i % types.length];
  const city = cities[i % cities.length];
  const area = areas[i % areas.length];
  return {
    id: `prop-${i + 1}`,
    title: name,
    description: `Beautiful ${type} located in the heart of ${area}, ${city}. This property offers modern finishes, spacious rooms, and a serene environment perfect for comfortable living. Close to shopping centers, schools, and major transport routes.`,
    price: type === 'land' ? (500000 + Math.floor(Math.random() * 5000000)) : (15000 + Math.floor(Math.random() * 250000)),
    currency: 'KES',
    type,
    status: Math.random() > 0.3 ? 'for-sale' : 'for-rent',
    location: { city, area, address: `${Math.floor(Math.random() * 999) + 1} ${area} Road, ${city}` },
    features: {
      bedrooms: type === 'land' ? 0 : Math.floor(Math.random() * 5) + 1,
      bathrooms: type === 'land' ? 0 : Math.floor(Math.random() * 4) + 1,
      size: type === 'land' ? (500 + Math.floor(Math.random() * 5000)) : (45 + Math.floor(Math.random() * 400)),
      sizeUnit: type === 'land' ? 'acres' : 'sq ft',
      yearBuilt: type === 'land' ? 0 : (2010 + Math.floor(Math.random() * 15)),
      parking: Math.random() > 0.3,
      furnished: (['furnished', 'unfurnished', 'semi-furnished'] as const)[Math.floor(Math.random() * 3)],
    },
    amenities: getRandomItems(amenitiesList, 4 + Math.floor(Math.random() * 6)),
    images: getRandomImages(),
    agencyId: `agency-${(i % 8) + 1}`,
    rating: Number((3.5 + Math.random() * 1.5).toFixed(1)),
    reviewCount: Math.floor(Math.random() * 50) + 5,
    featured: i < 6,
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 86400000).toISOString(),
  };
});

const agencyNames = [
  'Prime Properties Kenya', 'Homeland Realtors', 'Knight Frank Kenya', 'Hass Consult',
  'Villa Care Properties', 'Pam Golding Properties', 'Buyrentkenya Realtors', 'Crystal Valuers',
];

const agentPhotos = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
];

export const agencies: Agency[] = agencyNames.map((name, i) => ({
  id: `agency-${i + 1}`,
  name,
  logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1a365d&color=fff&size=128&bold=true`,
  coverImage: propertyImages[i % propertyImages.length],
  description: `${name} is a leading real estate company with years of experience in the Kenyan property market. We specialize in residential, commercial, and land properties across major cities.`,
  location: cities[i % cities.length],
  rating: Number((3.8 + Math.random() * 1.2).toFixed(1)),
  reviewCount: Math.floor(Math.random() * 100) + 20,
  propertyCount: properties.filter(p => p.agencyId === `agency-${i + 1}`).length,
  verified: Math.random() > 0.3,
  specializations: getRandomItems(['Residential', 'Commercial', 'Land', 'Luxury', 'Rental Management', 'Property Valuation'], 3),
  yearEstablished: 2005 + Math.floor(Math.random() * 15),
  responseTime: `${Math.floor(Math.random() * 3) + 1} hours`,
  agents: Array.from({ length: 3 }, (_, j) => ({
    id: `agent-${i}-${j}`,
    name: ['James Mwangi', 'Sarah Otieno', 'David Kimani', 'Grace Wanjiru'][j % 4],
    photo: agentPhotos[j % agentPhotos.length],
    title: ['Senior Agent', 'Property Consultant', 'Sales Manager'][j % 3],
    rating: Number((4.0 + Math.random() * 1.0).toFixed(1)),
    propertiesListed: Math.floor(Math.random() * 30) + 5,
  })),
  contact: {
    phone: `+254 7${Math.floor(Math.random() * 9)}${Math.floor(Math.random() * 9)} ${Math.floor(100 + Math.random() * 900)} ${Math.floor(100 + Math.random() * 900)}`,
    email: `info@${name.toLowerCase().replace(/\s+/g, '')}.co.ke`,
    website: `https://${name.toLowerCase().replace(/\s+/g, '')}.co.ke`,
    whatsapp: `+254700000000`,
  },
}));

export const reviews: Review[] = Array.from({ length: 40 }, (_, i) => ({
  id: `review-${i + 1}`,
  reviewerName: ['John Kamau', 'Mary Njeri', 'Peter Ochieng', 'Agnes Chebet', 'Michael Mutua', 'Faith Wambui'][i % 6],
  reviewerPhoto: agentPhotos[i % agentPhotos.length],
  rating: Math.floor(Math.random() * 2) + 4,
  text: [
    'Excellent service! The property was exactly as described. Very professional team.',
    'Great experience working with this agency. Found my dream home in just two weeks.',
    'Professional and responsive. Would highly recommend to anyone looking for property.',
    'The agent was very knowledgeable about the area and helped us find the perfect place.',
    'Smooth transaction from start to finish. Very happy with the purchase.',
    'Outstanding customer service. They went above and beyond to meet our needs.',
  ][i % 6],
  date: new Date(Date.now() - Math.floor(Math.random() * 180) * 86400000).toISOString(),
  helpful: Math.floor(Math.random() * 20),
  propertyId: `prop-${(i % 30) + 1}`,
  agencyId: `agency-${(i % 8) + 1}`,
}));

export const categories: Category[] = [
  { id: 'cat-1', name: 'Apartments', icon: 'Building2', count: properties.filter(p => p.type === 'apartment').length, slug: 'apartment' },
  { id: 'cat-2', name: 'Houses', icon: 'Home', count: properties.filter(p => p.type === 'house').length, slug: 'house' },
  { id: 'cat-3', name: 'Land', icon: 'Trees', count: properties.filter(p => p.type === 'land').length, slug: 'land' },
  { id: 'cat-4', name: 'Commercial', icon: 'Store', count: properties.filter(p => p.type === 'commercial').length, slug: 'commercial' },
  { id: 'cat-5', name: 'Condos', icon: 'Castle', count: properties.filter(p => p.type === 'condo').length, slug: 'condo' },
];

export const testimonials: Testimonial[] = [
  { id: 't-1', name: 'Elizabeth Wangari', photo: agentPhotos[1], rating: 5, text: 'Found my dream home in Karen through this platform. The process was seamless and the agents were incredibly helpful throughout.', role: 'Homeowner' },
  { id: 't-2', name: 'Robert Kipchoge', photo: agentPhotos[0], rating: 5, text: 'As a first-time buyer, I was nervous about the process. The team made everything easy to understand and guided me step by step.', role: 'First-time Buyer' },
  { id: 't-3', name: 'Amina Hassan', photo: agentPhotos[3], rating: 4, text: 'Excellent platform for property search. The filters are very detailed and helped me narrow down exactly what I was looking for.', role: 'Investor' },
];

export const stats = [
  { label: 'Properties Listed', value: 2500, icon: 'Home' },
  { label: 'Trusted Agencies', value: 150, icon: 'Building2' },
  { label: 'Transactions', value: 5000, icon: 'HandshakeIcon' },
  { label: 'Happy Clients', value: 10000, icon: 'Users' },
];
