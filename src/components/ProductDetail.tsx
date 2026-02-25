import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ShoppingBag, Truck, ShieldCheck, RefreshCw, Palette, Ruler } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-[2.5rem] overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-white/80 rounded-full hover:bg-white shadow-lg transition-colors border border-zinc-100"
        >
          <X size={20} />
        </button>

        <div className="md:w-1/2 bg-zinc-50 flex items-center justify-center p-8">
          <motion.img 
            layoutId={`img-${product.id}`}
            src={product.image} 
            alt={product.name}
            className="w-full h-auto drop-shadow-3xl transform hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="md:w-1/2 p-8 lg:p-12 overflow-y-auto">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-orange-600 font-bold text-xs tracking-widest uppercase">AB STYLE PREMIUM</span>
              <div className="h-px w-6 bg-orange-600" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-zinc-900 mb-4">{product.name}</h2>
            <p className="text-3xl font-bold text-zinc-900 mb-6">${product.price}</p>
            <p className="text-zinc-500 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-8 mb-10">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-xs uppercase flex items-center gap-2">
                  <Palette size={14} className="text-orange-600" /> Select Color
                </span>
                <span className="text-xs font-bold text-zinc-400">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedColor === color 
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-md' 
                      : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-900'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-xs uppercase flex items-center gap-2">
                  <Ruler size={14} className="text-orange-600" /> Select Size
                </span>
                <button className="text-xs text-orange-600 font-bold underline">Size Chart</button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-xl text-sm font-bold border transition-all ${
                      selectedSize === size 
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-md' 
                      : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-900'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-10">
            <Button 
              onClick={() => {
                addToCart(product, selectedSize, selectedColor);
                onClose();
              }}
              className="w-full py-8 text-lg font-bold bg-orange-600 hover:bg-orange-700 text-white rounded-2xl flex items-center justify-center gap-3 shadow-xl border-none"
            >
              <ShoppingBag size={22} /> Add to Bag
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 py-6 border-t border-zinc-100">
            <div className="flex flex-col items-center text-center">
              <Truck size={20} className="mb-2 text-zinc-400" />
              <span className="text-[10px] font-bold uppercase text-zinc-500">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center text-center border-x border-zinc-100">
              <ShieldCheck size={20} className="mb-2 text-zinc-400" />
              <span className="text-[10px] font-bold uppercase text-zinc-500">Authentic</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <RefreshCw size={20} className="mb-2 text-zinc-400" />
              <span className="text-[10px] font-bold uppercase text-zinc-500">Returnable</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProductDetail;