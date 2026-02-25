import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star, Filter } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';

export const products: Product[] = [
  {
    id: '1',
    name: 'AB Swift Runners',
    price: 189.99,
    category: 'Performance',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/ab-style-premium-sneakers-3ffa2409-1772026994777.webp',
    description: 'Ultra-lightweight mesh upper with responsive foam cushioning for explosive speed.',
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['Sonic White', 'Carbon Black', 'Neon Blue']
  },
  {
    id: '2',
    name: 'AB Elite Brogues',
    price: 249.99,
    category: 'Luxury',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/ab-style-luxury-collection-a6bd4318-1772026994114.webp',
    description: 'Handcrafted premium leather with intricate detailing. The pinnacle of sophistication.',
    sizes: ['8', '9', '10', '11', '12'],
    colors: ['Mahogany Brown', 'Classic Black']
  },
  {
    id: '3',
    name: 'AB Urban High-Tops',
    price: 159.99,
    category: 'Streetwear',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/ab-style-urban-high-tops-077f6eb0-1772026993903.webp',
    description: 'Iconic street style meets modern durability. Reinforced ankles for all-day support.',
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['Phantom Red', 'Midnight Grey', 'White']
  },
  {
    id: '4',
    name: 'AB Velocity Mesh',
    price: 129.99,
    category: 'Performance',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/performance-runners-27cc0668-1772026188630.webp',
    description: 'Breathable engineering designed for high-intensity training and cardio.',
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['Electric Blue', 'Jet Black']
  },
  {
    id: '5',
    name: 'AB Desert Nomad',
    price: 175.00,
    category: 'Lifestyle',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/suede-desert-boots-2e831355-1772026193040.webp',
    description: 'Premium Italian suede with a natural crepe sole. Effortlessly versatile.',
    sizes: ['7', '8', '9', '10', '11'],
    colors: ['Sahara Tan', 'Sand Stone']
  },
  {
    id: '6',
    name: 'AB Cyber Trainers',
    price: 299.99,
    category: 'Future-Tech',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/cyberpunk-trainers-c0c93a82-1772026188390.webp',
    description: 'Smart-reactive materials that adapt to your stride. Limited edition glow finish.',
    sizes: ['8', '9', '10', '11'],
    colors: ['Neon Iridescent', 'Eclipse Black']
  }
];

interface ProductListingProps {
  onSelectProduct: (product: Product) => void;
}

const ProductListing: React.FC<ProductListingProps> = ({ onSelectProduct }) => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-orange-600 font-bold text-sm tracking-widest uppercase">AB Style</span>
              <div className="h-px w-8 bg-orange-600" />
            </div>
            <h2 className="text-4xl font-black text-zinc-900 mb-2 uppercase italic tracking-tighter">Curated Footwear</h2>
            <p className="text-zinc-500">Engineered for excellence, designed for you.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 mr-4 bg-zinc-50 px-3 py-2 rounded-full border border-zinc-100 text-xs font-bold text-zinc-400">
              <Filter size={14} /> FILTER BY:
            </div>
            {['All', 'Performance', 'Lifestyle', 'Luxury', 'Streetwear'].map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full border text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-zinc-900 text-white border-zinc-900 shadow-lg' 
                    : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-900 hover:bg-zinc-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl bg-zinc-100 aspect-[4/5] mb-4 shadow-sm border border-zinc-50">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-20 group-hover:translate-y-0 transition-transform duration-300">
                  <Button 
                    onClick={() => onSelectProduct(product)}
                    className="flex-1 bg-white text-zinc-900 hover:bg-zinc-100 rounded-xl py-6 font-bold shadow-xl border-none"
                  >
                    <Eye size={18} className="mr-2" /> SELECT STYLE
                  </Button>
                  <Button 
                    onClick={() => addToCart(product, product.sizes[0], product.colors[0])}
                    className="bg-orange-600 text-white hover:bg-orange-700 rounded-xl w-12 h-12 p-0 flex items-center justify-center shadow-xl border-none"
                  >
                    <ShoppingCart size={18} />
                  </Button>
                </div>

                <div className="absolute top-4 left-4">
                  <span className="bg-zinc-900 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                    {product.category}
                  </span>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg text-zinc-900">{product.name}</h3>
                  <span className="font-black text-orange-600">${product.price}</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < 4 ? "fill-orange-400 text-orange-400" : "fill-zinc-200 text-zinc-200"} />
                  ))}
                  <span className="text-xs text-zinc-400 ml-1">({Math.floor(Math.random() * 100) + 10} reviews)</span>
                </div>
                <div className="flex gap-1 mt-2">
                  {product.colors.map(color => (
                    <div 
                      key={color} 
                      className="w-3 h-3 rounded-full border border-zinc-200"
                      title={color}
                      style={{ backgroundColor: color.includes('White') ? '#fff' : color.includes('Black') ? '#000' : color.includes('Red') ? '#ef4444' : color.includes('Blue') ? '#3b82f6' : '#a1a1aa' }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;