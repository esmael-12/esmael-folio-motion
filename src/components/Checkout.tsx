import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, User, Phone, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';

interface CheckoutProps {
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onSuccess }) => {
  const { cartTotal, clearCart, cart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      onSuccess();
    }, 2000);
  };

  return (
    <div className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-zinc-900 rounded-md flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">AB</span>
            </div>
            <span className="text-lg font-black tracking-tighter">AB STYLE</span>
          </div>
          <h2 className="text-4xl font-black text-zinc-900 mb-2">COMPLETE YOUR ORDER</h2>
          <p className="text-zinc-500">Premium footwear is just a few steps away.</p>
        </div>
        
        <div className="grid lg:grid-cols-12 gap-12">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2 border-b border-zinc-100 pb-4">
                <User className="text-orange-600" size={20} /> Personal Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="First Name" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
                <input required placeholder="Last Name" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input required type="email" placeholder="Email Address" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
                <input required type="tel" placeholder="Phone Number" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2 border-b border-zinc-100 pb-4">
                <MapPin className="text-orange-600" size={20} /> Shipping Address
              </h3>
              <input required placeholder="Street Address" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
              <div className="grid grid-cols-3 gap-4">
                <input required placeholder="City" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
                <input required placeholder="State/Province" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
                <input required placeholder="ZIP Code" className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl w-full outline-none focus:border-zinc-900 transition-colors" />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2 border-b border-zinc-100 pb-4">
                <CreditCard className="text-orange-600" size={20} /> Payment Details
              </h3>
              <div className="p-6 border-2 border-zinc-900 rounded-2xl flex items-center justify-between bg-zinc-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-zinc-800 rounded flex items-center justify-center text-[10px] text-white font-bold">VISA</div>
                  <div>
                    <p className="font-bold">Visa Debit Card</p>
                    <p className="text-xs text-zinc-500">Ending in 4242</p>
                  </div>
                </div>
                <CheckCircle2 className="text-orange-600" size={24} />
              </div>
              <button type="button" className="text-zinc-500 text-sm font-bold hover:text-zinc-900 flex items-center gap-2">
                + ADD ANOTHER PAYMENT METHOD
              </button>
            </div>

            <Button 
              type="submit"
              disabled={isProcessing || cart.length === 0}
              className="w-full py-8 text-xl font-black bg-zinc-900 text-white rounded-2xl shadow-2xl hover:bg-zinc-800 transition-all"
            >
              {isProcessing ? 'PROCESSING SECURELY...' : `CONFIRM AND PAY $${cartTotal.toFixed(2)}`}
            </Button>
          </form>

          <div className="lg:col-span-5 space-y-8">
            <div className="bg-zinc-900 text-white p-8 rounded-[2rem] shadow-2xl sticky top-24">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                ORDER SUMMARY
              </h3>
              
              <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-white/10 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                        {item.selectedColor} | SIZE {item.selectedSize}
                      </p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-zinc-500">Qty: {item.quantity}</span>
                        <span className="font-bold text-orange-400">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
                {cart.length === 0 && <p className="text-zinc-500 text-center py-4 italic">Your cart is empty</p>}
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Shipping (Express)</span>
                  <span className="text-green-400 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Duties & Taxes</span>
                  <span className="font-bold">$0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Total Amount</p>
                  <span className="text-3xl font-black text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="text-right text-[10px] text-zinc-500 font-bold italic">
                  VAT INCLUDED
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl">
                <ShieldCheck size={24} className="text-orange-600" />
                <div>
                  <p className="text-[10px] font-bold">AB STYLE PROTECTION</p>
                  <p className="text-[9px] text-zinc-400">Your purchase is protected by our global warranty.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;