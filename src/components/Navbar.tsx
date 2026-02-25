import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AppView } from '../types';

interface NavbarProps {
  setView: (view: AppView) => void;
  currentView: AppView;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { itemCount } = useCart();

  const navLinks = [
    { name: 'Shop', view: 'shop' as AppView },
    { name: 'Collections', view: 'shop' as AppView },
    { name: 'Orders', view: 'tracking' as AppView },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <button 
              onClick={() => setView('home')} 
              className="text-2xl font-black tracking-tighter text-zinc-900 flex items-center gap-2 group transition-all"
            >
              <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
                <span className="text-white text-xs font-bold">AB</span>
              </div>
              <span className="group-hover:text-orange-600 transition-colors">STYLE</span>
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => setView(link.view)}
                className={`text-sm font-medium transition-all hover:text-orange-600 ${
                  currentView === link.view ? 'text-orange-600' : 'text-gray-600'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-zinc-900 transition-colors">
              <Search size={20} />
            </button>
            <button className="hidden sm:block p-2 text-gray-600 hover:text-zinc-900 transition-colors">
              <Heart size={20} />
            </button>
            <button 
              onClick={() => setView('cart')}
              className="p-2 text-gray-600 hover:text-zinc-900 transition-colors relative"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 p-4 space-y-4"
        >
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                setView(link.view);
                setIsOpen(false);
              }}
              className="block w-full text-left text-lg font-medium text-gray-800"
            >
              {link.name}
            </button>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;