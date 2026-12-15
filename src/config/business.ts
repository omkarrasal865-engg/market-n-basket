export const business = {
  brand: 'Market N Basket',
  registeredName: '10G Market N Basket Mart',
  tagline: 'Your Everyday Needs, All in One Basket.',
  logoPath: '/market-n-basket-logo.png',
  established: 2023,
  phone: '+918007335000',
  phoneDisplay: '+91 8007335000',
  whatsapp: '919370400500',
  whatsappDisplay: '+91 9370400500',
  email: '10gmarketnbasket@gmail.com',
  hours: '9:00 AM to 10:00 PM',
  location: 'Latur, Maharashtra, India',
  homeDelivery: true,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://marketnbasketmart.in',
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
    {
      name: 'Kokate Nagar',
      address: 'Madhumira Function Hall, Kokate Nagar, Latur.',
      mapQuery: 'Market N Basket, Madhumira Function Hall, Kokate Nagar, Latur, Maharashtra, India',
      image: '',
      imageAlt: '',
    },
  ],
  categories: [
    { name: 'Grocery & Staples', description: 'Everyday essentials for your kitchen.', image: '/category-grocery.png', alt:'Rice, lentils, packaged spices and pantry staples' },
    { name: 'Snacks & Packaged Foods', description: 'Something tasty for every moment.', image: '/category-snacks.png', alt: 'Packaged snacks, biscuits and roasted nuts' },
    { name: 'Dairy Products', description: 'Daily dairy and chilled favourites.', image: '/category-dairy.png', alt: 'Milk, yogurt, butter and cheese' },
{
  name: 'Stationery',
  description: 'School, office and everyday stationery essentials.',
  image: '/stationary.png',
  alt: 'Pens, sketch pens, staplers, calculators and stationery products'
},    { name: 'Personal Care', description: 'Care for you and your family.', image: '/category-personal-care.png', alt: 'Shampoo, lotion, toothbrush and soap' },
    { name: 'Home & Cleaning Essentials', description: 'Keep your home fresh and cared for.', image: '/category-cleaning.png', alt: 'Cleaning spray, dish soap and cloth' },
    { name: 'Kitchen & Household Products', description: 'Useful everyday things for your home.', image: '/category-kitchen.png', alt: 'Kitchen utensils, saucepan and storage containers' },
    { name: 'Chocolates & Confectionery', description: 'A little sweetness for the day.', image: '/category-chocolates.png', alt: 'Chocolate bars, truffles and confectionery' },
    { name: 'Baby Care Products', description: 'Everyday care for little ones.', image: '/category-baby-care.png', alt: 'Diapers, baby wipes, lotion and soft clothing' },
  ],
  offers: [
    { title: 'Everyday Essentials, Everyday Value', description: 'Enquire on WhatsApp about everyday product availability.', image: '/market-basket-campaign.png', alt: 'Everyday groceries arranged for a supermarket campaign' },
    { title: 'Discover Our Latest Offers', description: 'Ask our team about current in-store promotions.', image: '/market-basket-hero.png', alt: 'A shopping basket filled with packaged groceries and pantry essentials' },
    { title: 'More Savings. More Happiness.', description: 'Get in touch to hear about the latest promotions.', image: '/market-basket-delivery.png', alt: 'Grocery bags filled with packaged foods and everyday essentials' },
  ],
  gallery: [] as { src: string; alt: string }[],
}

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}

export function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
