import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductListing from './components/ProductListing';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderTracking from './components/OrderTracking';
import Footer from './components/Footer';
import { Toaster } from 'sonner';
import { CartProvider } from './context/CartContext';
import { Product, AppView } from './types';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleShopNow = () => {
    setView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderSuccess = () => {
    setView('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <>
            <Hero onShopClick={handleShopNow} />
            <ProductListing onSelectProduct={handleProductSelect} />
          </>
        );
      case 'shop':
        return <ProductListing onSelectProduct={handleProductSelect} />;
      case 'checkout':
        return <Checkout onSuccess={handleOrderSuccess} />;
      case 'tracking':
        return <OrderTracking />;
      default:
        return <Hero onShopClick={handleShopNow} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-orange-100 selection:text-orange-900 tracking-tight">
        <Toaster position="top-center" expand={true} richColors />
        
        <Navbar 
          setView={(v) => {
            if (v === 'cart') setIsCartOpen(true);
            else setView(v);
          }} 
          currentView={view} 
        />

        <main className="pt-20">
          {renderView()}
        </main>

        <Footer />

        <AnimatePresence>
          {selectedProduct && (
            <ProductDetail 
              product={selectedProduct} 
              onClose={() => setSelectedProduct(null)} 
            />
          )}
          
          {isCartOpen && (
            <Cart 
              onClose={() => setIsCartOpen(false)} 
              onCheckout={handleCheckout}
            />
          )}
        </AnimatePresence>
      </div>
    </CartProvider>
  );
};

export default App;