import Link from 'next/link';
import { Instagram, Facebook, MessageCircle, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-soft-tan pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h2 className="text-4xl font-display italic font-bold text-primary mb-6">Urban Sakhi</h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              Bringing the richness of Indian heritage to the modern wardrobe through handcrafted, artisanal jewelry designed for the Urban Sakhi.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-stone-600">
              <li><Link href="#" className="hover:text-primary">Bangle Size Guide</Link></li>
              <li><Link href="#" className="hover:text-primary">Care Instructions</Link></li>
              <li><Link href="#" className="hover:text-primary">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-primary">Track Order</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold mb-6">About</h4>
            <ul className="space-y-4 text-sm text-stone-600">
              <li><Link href="/about" className="hover:text-primary">Our Story</Link></li>
              <li><Link href="/custom-bridal" className="hover:text-primary">Custom Bridal</Link></li>
              <li><Link href="#" className="hover:text-primary">Testimonials</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-stone-600 mb-4">Join our community for festive updates and early access to sales.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Email Address" className="bg-white border border-stone-300 focus:ring-primary focus:border-primary text-sm flex-1 px-4 py-2 outline-none" />
              <button type="button" className="bg-stone-900 text-white px-4 py-2 hover:bg-primary transition-colors flex items-center justify-center">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-stone-300 pt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs uppercase tracking-[0.2em] text-stone-500">
          <p>© 2024 Urban Sakhi Crafted. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-stone-800">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-stone-800">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
