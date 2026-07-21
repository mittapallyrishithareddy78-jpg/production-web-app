export const products = [
  {
    id: 1,
    name: 'Aurora Headphones',
    category: 'Audio',
    price: 129,
    discount: 15,
    rating: 4.8,
    description: 'Immersive sound with adaptive noise cancellation for focused work and travel.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    availability: 'In Stock',
    newest: true,
  },
  {
    id: 2,
    name: 'Luma Smart Watch',
    category: 'Wearables',
    price: 189,
    discount: 10,
    rating: 4.6,
    description: 'Track fitness goals and stay connected with a sleek, premium smartwatch.',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80',
    availability: 'In Stock',
    newest: false,
  },
  {
    id: 3,
    name: 'Vertex Laptop',
    category: 'Computers',
    price: 899,
    discount: 20,
    rating: 4.9,
    description: 'Powerful performance designed for creators, developers, and multitaskers.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    availability: 'Limited',
    newest: true,
  },
  {
    id: 4,
    name: 'Nimbus Backpack',
    category: 'Accessories',
    price: 79,
    discount: 8,
    rating: 4.4,
    description: 'A versatile everyday backpack with smart pockets and weather-ready fabric.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    availability: 'In Stock',
    newest: false,
  },
  {
    id: 5,
    name: 'Halo Camera',
    category: 'Photography',
    price: 549,
    discount: 12,
    rating: 4.7,
    description: 'Capture vivid imagery with a compact camera built for adventure.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    availability: 'In Stock',
    newest: true,
  },
  {
    id: 6,
    name: 'Orion Speaker',
    category: 'Audio',
    price: 99,
    discount: 5,
    rating: 4.5,
    description: 'Portable bass-rich audio that brings your playlists to life.',
    image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80',
    availability: 'Out of Stock',
    newest: false,
  },
];

export function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}

export function getCategories() {
  return [...new Set(products.map((product) => product.category))];
}
