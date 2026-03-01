import Image from 'next/image';
import { MessageCircle } from 'lucide-react';

export default function CustomBridal() {
  return (
    <div className="bg-background-light">
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h1 className="text-5xl lg:text-7xl font-display italic mb-8">Bespoke Bridal</h1>
        <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed mb-12">
          Your wedding day is unique, and your jewelry should be too. Work directly with our design consultants to create a custom bangle set that perfectly matches your vision and attire.
        </p>
        <a href="https://wa.me/1234567890?text=I'm interested in custom bridal bangles" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-stone-900 text-white px-10 py-5 font-medium tracking-widest uppercase text-sm hover:bg-primary transition-all">
          <MessageCircle size={20} /> Consult via WhatsApp
        </a>
      </section>

      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-display italic text-center mb-16">The Process</h2>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 rounded-full border border-primary text-primary flex items-center justify-center text-2xl font-display italic mx-auto mb-6">1</div>
              <h3 className="text-xl font-medium mb-4">Consultation</h3>
              <p className="text-stone-400">Share your outfit details, color preferences, and inspirations with our team.</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full border border-primary text-primary flex items-center justify-center text-2xl font-display italic mx-auto mb-6">2</div>
              <h3 className="text-xl font-medium mb-4">Design & Curation</h3>
              <p className="text-stone-400">We curate a selection of bangles and design a set tailored specifically to you.</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full border border-primary text-primary flex items-center justify-center text-2xl font-display italic mx-auto mb-6">3</div>
              <h3 className="text-xl font-medium mb-4">Crafting & Delivery</h3>
              <p className="text-stone-400">Our artisans meticulously craft your set, ensuring it reaches you in perfect condition.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
