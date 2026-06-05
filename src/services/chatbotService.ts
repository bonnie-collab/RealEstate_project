// Mock AI Chatbot Service
// Returns helpful responses based on user queries about the real estate platform

export interface BotResponse {
  message: string;
  suggestedPage?: string;
}

const PROPERTY_KEYWORDS = ['property', 'properties', 'house', 'houses', 'home', 'apartment', 'condo', 'listing', 'listings'];
const RENTAL_KEYWORDS = ['rent', 'rental', 'lease', 'available'];
const BUY_KEYWORDS = ['buy', 'purchase', 'sale', 'for sale'];
const AGENCY_KEYWORDS = ['agency', 'agent', 'real estate agent', 'broker', 'agencies'];
const SEARCH_KEYWORDS = ['search', 'find', 'look', 'browse'];
const CONTACT_KEYWORDS = ['contact', 'call', 'phone', 'email', 'reach'];

export async function getBotResponse(userMessage: string): Promise<BotResponse> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const message = userMessage.toLowerCase();

  // Property/Listing Queries
  if (PROPERTY_KEYWORDS.some((keyword) => message.includes(keyword))) {
    if (RENTAL_KEYWORDS.some((keyword) => message.includes(keyword))) {
      return {
        message: "Looking for rental properties? Visit our **Properties** page to browse available apartments, homes, and condos for rent. Use our search bar at the top to filter by location and category!",
        suggestedPage: "Properties",
      };
    }
    if (BUY_KEYWORDS.some((keyword) => message.includes(keyword))) {
      return {
        message: "Want to buy a property? Check out our **Properties** page for all available listings. Filter by price, location, and amenities to find your perfect home!",
        suggestedPage: "Properties",
      };
    }
    return {
      message: "You can browse all our properties on the **Properties** page. We have a wide selection of homes, apartments, and commercial spaces available. Use the search and category filters to narrow down your options!",
      suggestedPage: "Properties",
    };
  }

  // Agency/Agent Queries
  if (AGENCY_KEYWORDS.some((keyword) => message.includes(keyword))) {
    return {
      message: "Looking for a real estate agent or agency? Visit our **Agencies** page to find trusted professionals in your area. View their profiles, expertise, and available listings!",
      suggestedPage: "Agencies",
    };
  }

  // Search/Navigation Queries
  if (SEARCH_KEYWORDS.some((keyword) => message.includes(keyword))) {
    return {
      message: "Our **Hero Search** bar at the top of the page is your best starting point! Enter your location, property type, and budget to find exactly what you're looking for. You can also browse our **Properties** or **Agencies** pages.",
      suggestedPage: "Index",
    };
  }

  // Contact Queries
  if (CONTACT_KEYWORDS.some((keyword) => message.includes(keyword))) {
    return {
      message: "To connect with agents, visit the **Agencies** page and select an agency to view their contact information. You can also reach out to specific agents through individual property listings!",
      suggestedPage: "Agencies",
    };
  }

  // Features/General Questions
  if (message.includes('feature') || message.includes('how') || message.includes('help')) {
    return {
      message: "Welcome to our Real Estate platform! 🏠\n\n**Key Features:**\n- 🔍 **Search Bar** - Find properties by location and type\n- 🏘️ **Properties** - Browse all available listings\n- 👥 **Agencies** - Connect with real estate professionals\n- 📊 **Stats** - Learn about our market insights\n- ⭐ **Testimonials** - See what our satisfied clients say\n\nHow can I help you today?",
    };
  }

  // Default friendly response
  return {
    message: "Hi! I'm your real estate assistant. I can help you:\n\n• Find properties for sale or rent\n• Locate a real estate agent or agency\n• Navigate our platform\n• Answer questions about available listings\n\nWhat would you like to know?",
  };
}
