export type Review = {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
};

export type Package = {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
};

export type Photographer = {
  id: string;
  name: string;
  location: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  bio: string;
  avatarImageId: string;
  portfolioImageIds: string[];
  packages: Package[];
  reviews: Review[];
};

export const photographers: Photographer[] = [
  {
    id: 'olivia-chen',
    name: 'Olivia Chen',
    location: 'San Francisco, CA',
    specialties: ['Wedding', 'Engagement', 'Portraits'],
    rating: 4.9,
    reviewCount: 128,
    bio: "I'm Olivia, a passionate wedding photographer who believes in capturing the authentic, emotional, and fleeting moments of your special day. My style is a blend of documentary and fine art, creating timeless images that tell your unique love story.",
    avatarImageId: 'avatar-1',
    portfolioImageIds: [
      'portfolio-1-1',
      'portfolio-1-2',
      'portfolio-1-3',
      'portfolio-1-4',
    ],
    packages: [
      {
        id: 'p1-1',
        name: 'The Elopement',
        price: 2500,
        description: 'Perfect for intimate ceremonies and elopements.',
        features: [
          '4 hours of coverage',
          'Online gallery',
          'High-resolution downloads',
        ],
      },
      {
        id: 'p1-2',
        name: 'The Classic',
        price: 4500,
        description: 'Our most popular package for a full wedding day.',
        features: [
          '8 hours of coverage',
          'Second photographer',
          'Online gallery',
          '10x10 Album',
        ],
      },
      {
        id: 'p1-3',
        name: 'The Grand',
        price: 6500,
        description: 'Comprehensive coverage from start to finish.',
        features: [
          '12 hours of coverage',
          'Second photographer',
          'Engagement session',
          'Luxury 12x12 Album',
          'Online gallery with prints',
        ],
      },
    ],
    reviews: [
      {
        id: 'r1-1',
        customerName: 'Sarah & Tom',
        rating: 5,
        comment:
          "Olivia was an absolute dream to work with! She made us feel so comfortable and the photos are beyond stunning. We can't stop looking at them!",
        date: '2023-10-15',
      },
      {
        id: 'r1-2',
        customerName: 'Jessica L.',
        rating: 5,
        comment:
          'Her work speaks for itself. True artistry. She captured moments we will cherish forever. Highly recommend!',
        date: '2023-09-01',
      },
    ],
  },
  {
    id: 'rohan-sonawane',
    name: 'Rohan Sonawane',
    location: 'New York, NY',
    specialties: ['Family', 'Portraits', 'Maternity'],
    rating: 4.8,
    reviewCount: 94,
    bio: 'As a father myself, I understand the importance of preserving family memories. I specialize in creating fun, relaxed, and natural portraits that capture the unique personality of your family, from the giggles to the quiet moments.',
    avatarImageId: 'avatar-2',
    portfolioImageIds: [
      'portfolio-2-1',
      'portfolio-2-2',
      'portfolio-2-3',
      'portfolio-2-4',
    ],
    packages: [
      {
        id: 'p2-1',
        name: 'Mini Session',
        price: 450,
        description: 'A quick and easy session, perfect for updating family photos.',
        features: [
          '30-minute session',
          '1 location',
          '15 digital images',
        ],
      },
      {
        id: 'p2-2',
        name: 'Full Family Session',
        price: 850,
        description: 'A complete session to capture your family story.',
        features: [
          '90-minute session',
          'Up to 2 locations',
          '50+ digital images',
          'Style guide included',
        ],
      },
    ],
    reviews: [
      {
        id: 'r2-1',
        customerName: 'The Miller Family',
        rating: 5,
        comment:
          'Ben was amazing with our kids! He was so patient and got the most incredible shots. These are photos we will treasure forever.',
        date: '2023-11-05',
      },
    ],
  },
  {
    id: 'sophia-nguyen',
    name: 'Sophia Nguyen',
    location: 'Los Angeles, CA',
    specialties: ['Commercial', 'Fashion', 'Product'],
    rating: 5.0,
    reviewCount: 72,
    bio: "I help brands tell their story through clean, vibrant, and impactful imagery. With a background in marketing, I understand how to create visuals that not only look beautiful but also drive results. Let's create something amazing together.",
    avatarImageId: 'avatar-3',
    portfolioImageIds: [
      'portfolio-3-1',
      'portfolio-3-2',
      'portfolio-3-3',
      'portfolio-3-4',
    ],
    packages: [
      {
        id: 'p3-1',
        name: 'Half-Day Rate',
        price: 2000,
        description: 'Ideal for smaller projects and lookbooks.',
        features: [
          '4 hours of shooting',
          'Studio or location',
          'Basic retouching',
        ],
      },
      {
        id: 'p3-2',
        name: 'Full-Day Rate',
        price: 3800,
        description: 'For larger campaigns and e-commerce projects.',
        features: [
          '8 hours of shooting',
          'Advanced retouching',
          'Usage rights for web & social',
        ],
      },
    ],
    reviews: [
      {
        id: 'r3-1',
        customerName: 'Aura Skincare Co.',
        rating: 5,
        comment:
          'Sophia is a true professional. Her attention to detail is unmatched, and she delivered a gallery that exceeded all our expectations. Our product has never looked better!',
        date: '2023-10-22',
      },
    ],
  },
   {
    id: 'liam-rodriguez',
    name: 'Liam Rodriguez',
    location: 'Denver, CO',
    specialties: ['Landscape', 'Adventure', 'Travel'],
    rating: 4.9,
    reviewCount: 55,
    bio: "The wild is my studio. I'm a landscape and adventure photographer dedicated to capturing the raw beauty of the natural world. I work with brands that share my passion for the outdoors and conservation.",
    avatarImageId: 'avatar-4',
    portfolioImageIds: [
      'portfolio-4-1',
      'portfolio-4-2',
      'portfolio-4-3',
      'portfolio-4-4',
    ],
    packages: [
      {
        id: 'p4-1',
        name: 'Image Licensing',
        price: 500,
        description: 'License existing images from my portfolio for your project.',
        features: [
          'Per image pricing',
          'High-resolution digital file',
          'Specific usage rights',
        ],
      },
      {
        id: 'p4-2',
        name: 'Adventure Assignment',
        price: 5000,
        description: 'Commission me for your next adventure or travel campaign.',
        features: [
          'Custom daily rate + travel',
          'Full creative collaboration',
          'Exclusive image library',
        ],
      },
    ],
    reviews: [
      {
        id: 'r4-1',
        customerName: 'Peak Gear',
        rating: 5,
        comment:
          "Liam's images were the cornerstone of our latest campaign. He captured the spirit of our brand perfectly. A true adventurer and a talented artist.",
        date: '2023-08-19',
      },
    ],
  },
  {
    id: 'aanya-sharma',
    name: 'Aanya Sharma',
    location: 'Delhi, India',
    specialties: ['Wedding', 'Pre-wedding', 'Portraits'],
    rating: 4.9,
    reviewCount: 150,
    bio: 'Capturing the vibrant and diverse stories of love in the heart of India. My style is a mix of modern and traditional, creating a colorful tapestry of your most precious memories.',
    avatarImageId: 'avatar-5',
    portfolioImageIds: [
      'portfolio-5-1',
      'portfolio-5-2',
      'portfolio-5-3',
      'portfolio-5-4',
    ],
    packages: [
      {
        id: 'p5-1',
        name: 'Intimate Wedding',
        price: 75000,
        description: 'For small, heartfelt wedding ceremonies.',
        features: [
          '6 hours of coverage',
          'Online gallery',
          '20-page album',
        ],
      },
      {
        id: 'p5-2',
        name: 'Grand Celebration',
        price: 150000,
        description: 'Full coverage for traditional Indian weddings.',
        features: [
          '12 hours of coverage over 2 days',
          'Second photographer',
          'Pre-wedding shoot included',
          'Luxury 40-page album',
        ],
      },
    ],
    reviews: [
      {
        id: 'r5-1',
        customerName: 'Priya & Rohan',
        rating: 5,
        comment:
          'Aanya captured our wedding beautifully! The photos are so full of life and color. She was a pleasure to work with.',
        date: '2023-12-10',
      },
    ],
  },
  {
    id: 'vikram-singh',
    name: 'Vikram Singh',
    location: 'Mumbai, India',
    specialties: ['Fashion', 'Commercial', 'Celebrity'],
    rating: 4.8,
    reviewCount: 110,
    bio: 'Based in the city of dreams, I create striking visuals for fashion and commercial brands. My work is bold, cinematic, and aims to make a statement.',
    avatarImageId: 'avatar-6',
    portfolioImageIds: [
      'portfolio-6-1',
      'portfolio-6-2',
      'portfolio-6-3',
      'portfolio-6-4',
    ],
    packages: [
      {
        id: 'p6-1',
        name: 'Fashion Lookbook',
        price: 60000,
        description: 'A full-day shoot for your fashion collection.',
        features: [
          '8 hours of shooting',
          'Professional model coordination (optional)',
          'High-end retouching',
        ],
      },
      {
        id: 'p6-2',
        name: 'Commercial Campaign',
        price: 200000,
        description: 'Comprehensive package for brand advertising.',
        features: [
          'Multi-day shoot',
          'Full production team',
          'Extensive usage rights',
        ],
      },
    ],
    reviews: [
      {
        id: 'r6-1',
        customerName: 'Urban Threads',
        rating: 5,
        comment:
          "Vikram's vision is incredible. He took our campaign to the next level. The images are stunning and have performed exceptionally well.",
        date: '2023-11-20',
      },
    ],
  },
  {
    id: 'priya-das',
    name: 'Priya Das',
    location: 'Bangalore, India',
    specialties: ['Tech Events', 'Corporate', 'Startups'],
    rating: 4.9,
    reviewCount: 85,
    bio: 'In the Silicon Valley of India, I specialize in capturing the energy and innovation of corporate events and startup culture. Professional, clean, and dynamic imagery for your brand.',
    avatarImageId: 'avatar-7',
    portfolioImageIds: [
      'portfolio-7-1',
      'portfolio-7-2',
      'portfolio-7-3',
      'portfolio-7-4',
    ],
    packages: [
      {
        id: 'p7-1',
        name: 'Conference Coverage',
        price: 90000,
        description: 'Full-day coverage for tech conferences and summits.',
        features: [
          '8 hours of coverage',
          'Keynote and breakout sessions',
          'Candid networking shots',
          '24-hour turnaround for key images',
        ],
      },
      {
        id: 'p7-2',
        name: 'Startup Branding Kit',
        price: 50000,
        description: 'Essential photos for a new startup.',
        features: [
          'Team headshots',
          'Office environment photos',
          'Product-in-use shots',
        ],
      },
    ],
    reviews: [
      {
        id: 'r7-1',
        customerName: 'Innovate Summit',
        rating: 5,
        comment:
          'Priya was fantastic. She was professional, discreet, and captured the essence of our event perfectly. The photos were delivered incredibly fast!',
        date: '2024-01-15',
      },
    ],
  },
  {
    id: 'arjun-kumar',
    name: 'Arjun Kumar',
    location: 'Jaipur, India',
    specialties: ['Travel', 'Culture', 'Heritage'],
    rating: 4.8,
    reviewCount: 95,
    bio: 'Exploring the royal heritage and vibrant culture of Rajasthan through my lens. My work focuses on storytelling and capturing the essence of a place.',
    avatarImageId: 'avatar-8',
    portfolioImageIds: [
      'portfolio-8-1',
      'portfolio-8-2',
      'portfolio-8-3',
      'portfolio-8-4',
    ],
    packages: [
      {
        id: 'p8-1',
        name: 'Jaipur City Tour',
        price: 15000,
        description: 'A personal photo tour of the Pink City.',
        features: [
          '4-hour guided photo walk',
          'Iconic landmarks and hidden gems',
          'A mix of portraits and street photography',
        ],
      },
      {
        id: 'p8-2',
        name: 'Rajasthan Editorial',
        price: 120000,
        description: 'Commissioned work for travel publications.',
        features: [
          '5-day assignment',
          'Covering multiple cities',
          'Full editorial rights',
        ],
      },
    ],
    reviews: [
      {
        id: 'r8-1',
        customerName: 'Wanderlust Magazine',
        rating: 5,
        comment:
          'Arjun has a unique eye for capturing the spirit of Rajasthan. His photos are evocative and tell a powerful story. A true talent.',
        date: '2023-11-28',
      },
    ],
  },
];
