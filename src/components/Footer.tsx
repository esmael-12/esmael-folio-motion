import React from 'react';
import { Instagram, Twitter, Facebook, Youtube, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-zinc-900 pb-16">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-zinc-900 text-sm font-black">AB</span>
              </div>
              <span className="text-3xl font-black tracking-tighter italic">STYLE</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Disrupting the industry since 2024. AB Style merges high-fashion aesthetics with performance engineering for the modern individual.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-zinc-400">Collection</h4>
            <ul className="space-y-4 text-zinc-500 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors">New Releases</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Limited Edition</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Performance Gear</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Luxury Line</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-zinc-400">Company</h4>
            <ul className="space-y-4 text-zinc-500 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors">About AB Style</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Stores</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-zinc-400">Join the Club</h4>
            <p className="text-zinc-500 text-sm mb-6">Get early access to drops and exclusive content.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-sm w-full outline-none focus:border-orange-600 transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-white text-zinc-900 px-4 rounded-xl font-bold text-xs hover:bg-orange-600 hover:text-white transition-all">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">\u00a9 2024 AB STYLE FOOTWEAR GROUP. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 items-center">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-20 grayscale hover:opacity-100 hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-20 grayscale hover:opacity-100 hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4 opacity-20 grayscale hover:opacity-100 hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;