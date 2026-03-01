'use client';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/lib/CartContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useCart();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <div className="bg-primary text-white py-2 text-center text-xs tracking-widest uppercase font-medium">
        Free Shipping on Orders Over ₹5,000 | Handcrafted with Love by Urban Sakhi
      </div>
      <nav className="sticky top-0 z-50 bg-background-light/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <div className="hidden lg:flex gap-8 text-sm uppercase tracking-widest font-medium">
            <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
            <Link href="/about" className="hover:text-primary transition-colors">Our Story</Link>
            <Link href="/custom-bridal" className="hover:text-primary transition-colors">Process</Link>
          </div>
          
          <Link href="/" className="text-3xl font-display italic font-bold tracking-tight text-primary">
            Urban Sakhi
          </Link>
          
          <div className="flex items-center gap-6">
            <button className="text-stone-600 hover:text-primary transition-colors hidden sm:block"><Search size={20} /></button>
            <button className="text-stone-600 hover:text-primary transition-colors hidden sm:block"><Heart size={20} /></button>
            <Link href="/cart" className="text-stone-600 hover:text-primary transition-colors relative">
              <ShoppingBag size={20} />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="text-stone-600 hover:text-primary transition-colors lg:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="lg:hidden bg-background-light border-b border-stone-200 px-6 py-4 flex flex-col gap-4 text-sm uppercase tracking-widest font-medium">
            <Link href="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
            <Link href="/about" onClick={() => setIsOpen(false)}>Our Story</Link>
            <Link href="/custom-bridal" onClick={() => setIsOpen(false)}>Process</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>
    </>
  );
}
