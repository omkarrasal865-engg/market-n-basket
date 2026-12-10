export const business = {
  brand: 'Market N Basket',
  registeredName: '10G Market N Basket Mart',
  tagline: 'Your Everyday Needs, All in One Basket.',
  logoPath: '',
  established: 2023,
  phone: '+918007335000',
  phoneDisplay: '+91 8007335000',
  whatsapp: '919370400500',
  whatsappDisplay: '+91 9370400500',
  email: '10gmarketnbasket@gmail.com',
  hours: '9:00 AM to 10:00 PM',
  location: 'Latur, Maharashtra, India',
  homeDelivery: true,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? '',
  social: { instagram: '', facebook: '' },
  branches: [
    {
      name: 'Katpur Road',
      address: 'Katpur Road, Beside Parvati Mangal Karyalay, Latur, Maharashtra, India.',
      mapQuery: 'Market N Basket Katpur Road, Beside Parvati Mangal Karyalay, Latur, Maharashtra, India',
      image: '',
      imageAlt: '',
    },
    {
      name: 'Ausa Road',
      address: 'Near ICICI Bank, Ausa Road, Latur, Maharashtra, India.',
      mapQuery: 'Market N Basket Near ICICI Bank, Ausa Road, Latur, Maharashtra, India',
      image: '',
      imageAlt: '',
    },
  ],
  categories: [
    { name: 'Grocery & Staples', description: 'Everyday essentials for your kitchen.', image: 'https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=900&q=85', alt: 'Grains and pantry staples' },
    { name: 'Snacks & Packaged Foods', description: 'Something tasty for every moment.', image: 'https://images.unsplash.com/photo-1621939514649-280e2aa2f1c9?auto=format&fit=crop&w=900&q=85', alt: 'A selection of packaged snacks' },
    { name: 'Dairy Products', description: 'Daily dairy and chilled favourites.', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85', alt: 'Fresh milk and dairy products' },
    { name: 'Beverages', description: 'Refreshments for every day.', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85', alt: 'Colorful refreshing beverages' },
    { name: 'Personal Care', description: 'Care for you and your family.', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85', alt: 'Personal care and skincare essentials' },
    { name: 'Home & Cleaning Essentials', description: 'Keep your home fresh and cared for.', image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=85', alt: 'Home cleaning essentials' },
    { name: 'Kitchen & Household', description: 'Useful everyday things for your home.', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85', alt: 'Kitchen utensils and household items' },
    { name: 'Chocolates & Confectionery', description: 'A little sweetness for the day.', image: 'https://images.unsplash.com/photo-1548907040-4d42a4e1d7e7?auto=format&fit=crop&w=900&q=85', alt: 'Chocolate confectionery' },
    { name: 'Baby Care Products', description: 'Everyday care for little ones.', image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85', alt: 'Baby care essentials' },
  ],
  offers: [
    { title: 'Weekly Offers', description: 'Ask us about this week’s in-store highlights.', image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=900&q=85', alt: 'Fresh ingredients arranged on a table' },
    { title: 'Festive Specials', description: 'Find seasonal favourites for your celebrations.', image: 'https://images.unsplash.com/photo-1603905179139-d2c3a46f85f9?auto=format&fit=crop&w=900&q=85', alt: 'Festive sweets and treats' },
    { title: 'Everyday Savings', description: 'Discover value across your everyday shopping.', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85', alt: 'Fresh vegetables and everyday groceries' },
  ],
  gallery: [] as { src: string; alt: string }[],
}

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}

export function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
