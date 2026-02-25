import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star } from 'lucide-react';
import { Button } from './ui/button';

const Hero: React.FC<{ onShopClick: () => void }> = ({ onShopClick }) => {
  return (
    <section className="relative pt-20 overflow-hidden bg-white">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-orange-50 rounded-full filter blur-[100px] opacity-60 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block py-1.5 px-4 rounded-full bg-zinc-900 text-white text-[10px] font-black uppercase tracking-widest">
                NEW SEASON
              </span>
              <div className="h-px w-12 bg-zinc-900"></div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Est. 2024</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black text-zinc-900 leading-[0.9] mb-8 tracking-tighter">
              AB STYLE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
                DEFINED.
              </span>
            </h1>
            
            <p className="text-xl text-zinc-600 mb-10 max-w-lg leading-relaxed">
              Uncompromising quality. Disruptive design. The future of premium footwear has arrived with AB Style's 2024 Collection.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onShopClick}
                className="h-16 px-10 text-lg font-bold bg-zinc-900 text-white hover:bg-zinc-800 rounded-2xl shadow-2xl transition-all hover:scale-105 border-none"
              >
                SHOP COLLECTION <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                className="h-16 px-10 text-lg font-bold border-2 border-zinc-200 text-zinc-900 hover:bg-zinc-50 rounded-2xl transition-all"
              >
                OUR STORY <Play className="ml-2 w-4 h-4 fill-current" />
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-zinc-100 pt-8">
              <div>
                <p className="text-3xl font-black text-zinc-900">12k+</p>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Sold Globally</p>
              </div>
              <div className="w-px h-10 bg-zinc-100"></div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-orange-400 text-orange-400" />)}
                </div>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Top Rated Brand</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-200/40 to-transparent rounded-full filter blur-[80px] opacity-50 animate-pulse"></div>
            <div className="relative z-10 p-12 bg-zinc-50/50 rounded-[3rem] border border-white backdrop-blur-sm">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/ab-style-premium-sneakers-3ffa2409-1772026994777.webp"
                alt="AB Style Premium Sneaker"
                className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.2)] hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-[2rem] shadow-2xl z-20 max-w-[240px] border border-zinc-50">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=ab${i}`} alt="user" />
                    </div>
                  ))}
                </div>
                <span className="text-[10px] font-black text-orange-600 bg-orange-50 px-2 py-1 rounded-full">+25K</span>
              </div>
              <p className="text-xs font-bold text-zinc-800 leading-tight italic">"AB Style redefined my sneaker game. Incredible comfort!"</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;