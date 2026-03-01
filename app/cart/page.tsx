'use client';
import { useCart } from '@/lib/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Minus, Plus } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="py-32 text-center bg-background-light min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display italic mb-6">Your Cart is Empty</h1>
        <p className="text-stone-600 mb-8">Looks like you haven&apos;t added any items to your cart yet.</p>
        <Link href="/shop" className="bg-stone-900 text-white px-8 py-4 font-medium tracking-widest uppercase text-sm hover:bg-primary transition-all">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-24 bg-background-light min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h1 className="text-4xl font-display italic mb-12">Your Cart</h1>
        
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            {cart.map(item => (
              <div key={item.id} className="flex gap-6 border-b border-stone-200 pb-8">
                <div className="relative w-32 h-40 bg-stone-200 shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-display italic mb-2">{item.name}</h3>
                    <p className="text-stone-600">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-stone-300">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 hover:bg-stone-100"><Minus size={14} /></button>
                      <span className="px-4 text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-stone-100"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-stone-400 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-soft-tan p-8 rounded h-fit sticky top-28">
            <h3 className="text-xl font-display italic mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span>{subtotal > 5000 ? 'Free' : '₹150'}</span>
              </div>
              <div className="border-t border-stone-300 pt-4 flex justify-between font-medium text-lg">
                <span>Total</span>
                <span>₹{(subtotal + (subtotal > 5000 ? 0 : 150)).toLocaleString('en-IN')}</span>
              </div>
            </div>
            <Link href="/checkout" className="w-full block text-center bg-stone-900 text-white py-4 font-medium tracking-widest uppercase text-sm hover:bg-primary transition-all">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
