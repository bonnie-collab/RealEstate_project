export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  type: 'apartment' | 'house' | 'land' | 'commercial' | 'condo';
  status: 'for-sale' | 'for-rent';
  location: {
    city: string;
    area: string;
    address: string;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    size: number;
    sizeUnit: string;
    yearBuilt: number;
    parking: boolean;
    furnished: 'furnished' | 'unfurnished' | 'semi-furnished';
  };
  amenities: string[];
  images: string[];
  agencyId: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  createdAt: string;
}

export interface Agency {
  id: string;
  name: string;
  logo: string;
  coverImage: string;
  description: string;
  location: string;
  rating: number;
  reviewCount: number;
  propertyCount: number;
  verified: boolean;
  specializations: string[];
  yearEstablished: number;
  responseTime: string;
  agents: Agent[];
  contact: {
    phone: string;
    email: string;
    website: string;
    whatsapp: string;
  };
}

export interface Agent {
  id: string;
  name: string;
  photo: string;
  title: string;
  rating: number;
  propertiesListed: number;
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerPhoto: string;
  rating: number;
  text: string;
  date: string;
  helpful: number;
  propertyId?: string;
  agencyId?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  rating: number;
  text: string;
  role: string;
}
