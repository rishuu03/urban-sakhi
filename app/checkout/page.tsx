'use client';
import { useCart } from '@/lib/CartContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + (subtotal > 5000 ? 0 : 150);

  useEffect(() => {
    if (cart.length === 0) {
      router.replace('/cart');
    }
  }, [cart.length, router]);

  if (cart.length === 0) {
    return (
      <div className="py-24 bg-background-light min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-stone-600 mb-4">Your cart is empty.</p>
        <Link href="/shop" className="bg-stone-900 text-white px-8 py-4 font-medium tracking-widest uppercase text-sm hover:bg-primary transition-all">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    alert('Order placed successfully! (This is a UI demo)');
    window.location.href = '/';
  };

  return (
    <div className="py-24 bg-background-light min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl font-display italic mb-8">Checkout</h1>
          <form onSubmit={handleCheckout} className="space-y-8">
            <div>
              <h3 className="text-sm uppercase tracking-widest font-bold mb-4">Contact Information</h3>
              <input type="email" required placeholder="Email Address" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
            </div>
            
            <div>
              <h3 className="text-sm uppercase tracking-widest font-bold mb-4">Shipping Address</h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" required placeholder="First Name" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
                <input type="text" required placeholder="Last Name" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
                <input type="text" required placeholder="Address" className="col-span-2 w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
                <input type="text" required placeholder="City" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
                <input type="text" required placeholder="Postal Code" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
              </div>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest font-bold mb-4">Payment</h3>
              <div className="border border-stone-300 p-4 bg-white">
                <p className="text-stone-600 text-sm mb-4">This is a demo. No actual payment will be processed.</p>
                <input type="text" placeholder="Card Number" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white mb-4" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="MM/YY" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
                  <input type="text" placeholder="CVC" className="w-full border border-stone-300 p-3 outline-none focus:border-primary bg-white" />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-stone-900 text-white py-4 font-medium tracking-widest uppercase text-sm hover:bg-primary transition-all">
              Place Order
            </button>
          </form>
        </div>

        <div className="bg-soft-tan p-8 rounded h-fit sticky top-28">
          <h3 className="text-xl font-display italic mb-6">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-stone-600">{item.name} x {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-300 pt-4 space-y-4 mb-8">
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
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
