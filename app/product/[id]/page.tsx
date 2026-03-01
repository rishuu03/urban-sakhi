'use client';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { useCart } from '@/lib/CartContext';
import { useState } from 'react';
import { MessageCircle, Check } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) {
    return <div className="py-24 text-center">Product not found.</div>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16">
        <div className="relative aspect-[4/5] bg-stone-200">
          <Image 
            src={product.image} 
            alt={product.name} 
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-widest text-primary mb-4">{product.category}</p>
          <h1 className="text-4xl lg:text-5xl font-display italic mb-6">{product.name}</h1>
          <p className="text-2xl text-stone-600 mb-8">₹{product.price.toLocaleString('en-IN')}</p>
          
          <p className="text-stone-600 leading-relaxed mb-10">
            {product.description}
          </p>

          <div className="space-y-4">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-stone-900 text-white py-4 font-medium tracking-widest uppercase text-sm hover:bg-primary transition-all flex items-center justify-center gap-2"
            >
              {added ? <><Check size={18} /> Added to Cart</> : 'Add to Cart'}
            </button>
            <a 
              href={`https://wa.me/1234567890?text=I'm interested in ${product.name}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full border border-stone-300 text-stone-900 py-4 font-medium tracking-widest uppercase text-sm hover:border-primary transition-all flex items-center justify-center gap-3"
            >
              <MessageCircle size={18} /> WhatsApp Order
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-stone-200 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-stone-500 uppercase tracking-widest">Material</span>
              <span className="font-medium text-stone-800">Gold Plated Brass</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-500 uppercase tracking-widest">Shipping</span>
              <span className="font-medium text-stone-800">Free over ₹5,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
