export const INITIAL_USER = {
  name: 'Tanisha Gupta',
  email: 'tanisha.gupta@globetrotter.io',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  role: 'Premium Traveler',
  memberSince: 'Jan 2025',
  language: 'English (US)',
  currency: '₹',
  savedDestinations: ['Tokyo', 'Paris', 'Goa', 'Rome', 'Kyoto', 'Bali']
};

export const POPULAR_DESTINATIONS = [
  {
    id: 'dest-1',
    cityName: 'Paris',
    country: 'France',
    region: 'Europe',
    costIndex: '$$$',
    popularity: 4.9,
    description: 'The City of Light offers world-class art, culinary magic, and iconic landmarks like the Eiffel Tower.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    tags: ['Romance', 'Art', 'Cuisine']
  },
  {
    id: 'dest-2',
    cityName: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    costIndex: '$$$$',
    popularity: 4.95,
    description: 'A dazzling blend of ultra-modern skyscrapers, neon lights, historic temples, and legendary street food.',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    tags: ['Tech', 'Culture', 'Food']
  },
  {
    id: 'dest-3',
    cityName: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    costIndex: '$$$',
    popularity: 4.88,
    description: 'Famed for classical Buddhist temples, gardens, imperial palaces, Shinto shrines, and geisha traditions.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    tags: ['Heritage', 'Zen', 'Nature']
  },
  {
    id: 'dest-4',
    cityName: 'Goa',
    country: 'India',
    region: 'Asia',
    costIndex: '$$',
    popularity: 4.82,
    description: 'Golden beaches, Portuguese heritage architecture, palm-fringed coastlines, and vibrant night markets.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    tags: ['Beach', 'Nightlife', 'Seafood']
  },
  {
    id: 'dest-5',
    cityName: 'Agra & Delhi',
    country: 'India',
    region: 'Asia',
    costIndex: '$$',
    popularity: 4.91,
    description: 'Home to the magnificent Taj Mahal monument of love and centuries of Mughal imperial heritage.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    tags: ['Monuments', 'History', 'Spices']
  },
  {
    id: 'dest-6',
    cityName: 'Rome',
    country: 'Italy',
    region: 'Europe',
    costIndex: '$$$',
    popularity: 4.87,
    description: 'Step into a living museum filled with ancient ruins, Renaissance art, espresso bars, and pasta.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    tags: ['Ancient History', 'Gelato', 'Art']
  },
  {
    id: 'dest-7',
    cityName: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    costIndex: '$$',
    popularity: 4.93,
    description: 'Lush terraced rice fields, volcanic peaks, sacred water temples, and world-class surfing beaches.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    tags: ['Surfing', 'Temples', 'Wellness']
  },
  {
    id: 'dest-8',
    cityName: 'Zurich & Alps',
    country: 'Switzerland',
    region: 'Europe',
    costIndex: '$$$$$',
    popularity: 4.92,
    description: 'Pristine glacial lakes, snow-capped alpine summits, world-famous rail journeys, and Swiss chocolate.',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    tags: ['Mountains', 'Skiing', 'Scenic Rail']
  }
];

export const INITIAL_TRIPS = [
  {
    id: 'trip-1',
    name: 'Golden Triangle & Beach Escape',
    description: 'A 10-day cultural journey across Delhi, Agra, and Jaipur, ending with relaxing beach vibes in Goa.',
    startDate: '2026-10-12',
    endDate: '2026-10-22',
    totalBudget: 125000,
    spentBudget: 89400,
    dailyBudgetLimit: 13000,
    currency: '₹',
    status: 'Upcoming',
    progress: 45,
    coverImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    routeCodes: ['DEL', 'AGR', 'JAI', 'GOA'],
    stops: [
      {
        id: 'stop-1',
        cityName: 'New Delhi',
        code: 'DEL',
        country: 'India',
        nights: 2,
        arrivalDate: '2026-10-12',
        departureDate: '2026-10-14',
        accommodation: 'The Heritage Imperial Hotel',
        transportType: 'Flight + Express Train',
        activities: [
          { id: 'act-1', day: 1, title: 'Old Delhi Food & Spice Market Walk', category: 'Meals', cost: 3500, time: '14:00', duration: '3h', completed: true, location: 'Chandni Chowk', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&q=80' },
          { id: 'act-2', day: 1, title: 'Qutub Minar Sunset Heritage Tour', category: 'Sightseeing', cost: 1200, time: '17:30', duration: '2h', completed: true, location: 'Mehrauli', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80' },
          { id: 'act-3', day: 2, title: 'Humayun Tomb Architecture Photography', category: 'Sightseeing', cost: 800, time: '09:00', duration: '2.5h', completed: false, location: 'Nizamuddin', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=400&q=80' }
        ]
      },
      {
        id: 'stop-2',
        cityName: 'Agra',
        code: 'AGR',
        country: 'India',
        nights: 1,
        arrivalDate: '2026-10-14',
        departureDate: '2026-10-15',
        accommodation: 'Taj View Suites',
        transportType: 'Gatimaan Express Train',
        activities: [
          { id: 'act-4', day: 3, title: 'Sunrise Taj Mahal Guided Tour', category: 'Sightseeing', cost: 4500, time: '05:45', duration: '3.5h', completed: false, location: 'Taj Mahal Complex', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80' },
          { id: 'act-5', day: 3, title: 'Rooftop Dinner Overlooking Taj Mahal', category: 'Meals', cost: 6200, time: '19:30', duration: '2h', completed: false, location: 'Pinch of Spice', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80' }
        ]
      },
      {
        id: 'stop-3',
        cityName: 'Jaipur',
        code: 'JAI',
        country: 'India',
        nights: 3,
        arrivalDate: '2026-10-15',
        departureDate: '2026-10-18',
        accommodation: 'Shahpura Haveli & Spa',
        transportType: 'Private Chauffeur Car',
        activities: [
          { id: 'act-7', day: 4, title: 'Amer Fort Open-Top Jeep Safari', category: 'Adventure', cost: 5500, time: '09:30', duration: '4h', completed: false, location: 'Amer', image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80' },
          { id: 'act-8', day: 5, title: 'Exclusive Palace Fine Dining Experience', category: 'Meals', cost: 14400, time: '20:00', duration: '2.5h', completed: false, location: 'City Palace Jaipur', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80' }
        ]
      },
      {
        id: 'stop-4',
        cityName: 'North Goa',
        code: 'GOA',
        country: 'India',
        nights: 4,
        arrivalDate: '2026-10-18',
        departureDate: '2026-10-22',
        accommodation: 'Seaside Palm Villa Resort',
        transportType: 'Direct Flight',
        activities: [
          { id: 'act-11', day: 7, title: 'Mandovi River Luxury Catamaran Sunset Cruise', category: 'Transport', cost: 9500, time: '16:30', duration: '3h', completed: false, location: 'Panjim Pier', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=400&q=80' },
          { id: 'act-12', day: 8, title: 'Fontainhas Latin Quarter Heritage Trail', category: 'Culture', cost: 2500, time: '09:00', duration: '3h', completed: false, location: 'Fontainhas', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80' }
        ]
      }
    ],
    budgetLimits: {
      Transport: 32000,
      Accommodation: 48000,
      Activities: 28000,
      Meals: 22000
    }
  },
  {
    id: 'trip-2',
    name: 'Japan Cherry Blossom Trail',
    description: 'Exploring Tokyo metropolis, ancient shrines of Kyoto, and street food in Osaka.',
    startDate: '2026-11-05',
    endDate: '2026-11-15',
    totalBudget: 280000,
    spentBudget: 145000,
    dailyBudgetLimit: 28000,
    currency: '₹',
    status: 'Upcoming',
    progress: 20,
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    routeCodes: ['TYO', 'KYO', 'OSA'],
    stops: [
      {
        id: 'stop-201',
        cityName: 'Tokyo',
        code: 'TYO',
        country: 'Japan',
        nights: 4,
        arrivalDate: '2026-11-05',
        departureDate: '2026-11-09',
        accommodation: 'Shinjuku Prince Hotel',
        transportType: 'Direct Flight',
        activities: [
          { id: 'act-201', day: 1, title: 'Shibuya Crossing & Skytree Sunset', category: 'Sightseeing', cost: 3800, time: '16:00', duration: '3h', completed: false, location: 'Shibuya', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=400&q=80' }
        ]
      },
      {
        id: 'stop-202',
        cityName: 'Kyoto',
        code: 'KYO',
        country: 'Japan',
        nights: 4,
        arrivalDate: '2026-11-09',
        departureDate: '2026-11-13',
        accommodation: 'Kyoto Traditional Ryokan',
        transportType: 'Shinkansen Bullet Train',
        activities: [
          { id: 'act-202', day: 6, title: 'Fushimi Inari Torii Gate Early Walk', category: 'Culture', cost: 1500, time: '07:00', duration: '3h', completed: false, location: 'Fushimi Inari', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80' }
        ]
      }
    ],
    budgetLimits: {
      Transport: 75000,
      Accommodation: 110000,
      Activities: 55000,
      Meals: 40000
    }
  },
  {
    id: 'trip-3',
    name: 'Alpine Peaks & Bavarian Lakes',
    description: 'Scenic mountain rail trip starting in Zurich, winding through Lugano and Innsbruck to Munich.',
    startDate: '2026-06-10',
    endDate: '2026-06-18',
    totalBudget: 210000,
    spentBudget: 210000,
    dailyBudgetLimit: 26000,
    currency: '₹',
    status: 'Completed',
    progress: 100,
    coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    routeCodes: ['ZRH', 'INN', 'MUC'],
    stops: [
      {
        id: 'stop-301',
        cityName: 'Zurich',
        code: 'ZRH',
        country: 'Switzerland',
        nights: 3,
        arrivalDate: '2026-06-10',
        departureDate: '2026-06-13',
        accommodation: 'Limmat River Hotel',
        transportType: 'Flight',
        activities: []
      }
    ],
    budgetLimits: {
      Transport: 55000,
      Accommodation: 90000,
      Activities: 40000,
      Meals: 25000
    }
  }
];

export const SEARCHABLE_ACTIVITIES = [
  { id: 'sa-1', name: 'Eiffel Tower Sunset Summit Access', category: 'Sightseeing', city: 'Paris', cost: 4200, duration: '2.5h', rating: 4.9, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&q=80' },
  { id: 'sa-2', name: 'Louvre Museum Priority Guided Masterpieces', category: 'Culture', city: 'Paris', cost: 5800, duration: '3h', rating: 4.95, image: 'https://images.unsplash.com/photo-1565099824688-e93eb20fe622?auto=format&fit=crop&w=500&q=80' },
  { id: 'sa-3', name: 'Shibuya Sky & Harajuku Food Tasting', category: 'Food', city: 'Tokyo', cost: 6500, duration: '4h', rating: 4.88, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=500&q=80' },
  { id: 'sa-4', name: 'Traditional Tea Ceremony in Gion', category: 'Culture', city: 'Kyoto', cost: 3900, duration: '2h', rating: 4.92, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=500&q=80' },
  { id: 'sa-5', name: 'Catamaran Sunset Cruise with Snorkeling', category: 'Adventure', city: 'Goa', cost: 4500, duration: '3.5h', rating: 4.85, image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=500&q=80' },
  { id: 'sa-6', name: 'Colosseum Underground & Forum Private Tour', category: 'Sightseeing', city: 'Rome', cost: 6200, duration: '3.5h', rating: 4.91, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=500&q=80' },
  { id: 'sa-7', name: 'Mount Batur Sunrise ATV Trekking', category: 'Adventure', city: 'Bali', cost: 5200, duration: '6h', rating: 4.89, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=500&q=80' },
  { id: 'sa-8', name: 'Glacier 3000 Suspension Bridge Walk', category: 'Adventure', city: 'Zurich', cost: 11500, duration: '5h', rating: 4.96, image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=500&q=80' }
];

export const ADMIN_STATS = {
  totalUsers: 24890,
  totalTrips: 41230,
  activeUsers: 8450,
  topCities: ['Tokyo', 'Paris', 'Goa', 'Kyoto', 'Rome'],
  tripsGrowth: [
    { month: 'Jan', trips: 2800 },
    { month: 'Feb', trips: 3400 },
    { month: 'Mar', trips: 4100 },
    { month: 'Apr', trips: 4800 },
    { month: 'May', trips: 5600 },
    { month: 'Jun', trips: 6900 },
  ],
  userTable: [
    { id: 1, name: 'Ananya Sharma', email: 'ananya@example.com', trips: 8, status: 'Active', role: 'Premium' },
    { id: 2, name: 'Rohan Verma', email: 'rohan@example.com', trips: 4, status: 'Active', role: 'Free' },
    { id: 3, name: 'Claire Dubois', email: 'claire@example.fr', trips: 12, status: 'Active', role: 'Premium' },
    { id: 4, name: 'Kenji Sato', email: 'kenji@example.jp', trips: 6, status: 'Inactive', role: 'Free' },
    { id: 5, name: 'Elena Rostova', email: 'elena@example.com', trips: 15, status: 'Active', role: 'Premium' },
  ]
};
