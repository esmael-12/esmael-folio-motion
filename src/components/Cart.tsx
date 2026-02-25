import React from 'react';
import { motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';

interface CartProps {
  onClose: () => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ onClose, onCheckout }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-zinc-900/40 backdrop-blur-sm flex justify-end"
    >
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
      >
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
               <span className="text-white text-[10px] font-bold">AB</span>
            </div>
            <h2 className="text-xl font-black">YOUR BAG</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="text-zinc-300" size={40} />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">Your bag is empty</h3>
              <p className="text-zinc-500 text-sm mb-6">Looks like you haven't added any AB Style shoes to your bag yet.</p>
              <Button onClick={onClose} className="bg-zinc-900 text-white rounded-full font-bold px-8">
                Start Shopping
              </Button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4 group">
                <div className="w-24 h-24 bg-zinc-100 rounded-2xl overflow-hidden flex-shrink-0 border border-zinc-50">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-zinc-900 text-sm">{item.name}</h4>
                      <button 
                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                        className="text-zinc-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase mt-1 tracking-wider">
                      {item.selectedColor} | SIZE {item.selectedSize}
                    </p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        className="p-1 px-2 hover:bg-zinc-100 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        className="p-1 px-2 hover:bg-zinc-100 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-black text-zinc-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-zinc-100 bg-zinc-50 space-y-4 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500 font-medium">Subtotal</span>
                <span className="font-bold">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500 font-medium">Standard Shipping</span>
                <span className="text-green-600 font-bold uppercase text-[10px]">Free</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-zinc-200">
                <span className="text-lg font-black uppercase tracking-tighter">Total</span>
                <span className="text-2xl font-black text-orange-600">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <Button 
              onClick={onCheckout}
              className="w-full py-8 bg-zinc-900 hover:bg-zinc-800 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-xl border-none"
            >
              Checkout Now <ArrowRight size={20} />
            </Button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Cart;