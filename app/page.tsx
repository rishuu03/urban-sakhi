import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, Sparkles, PenTool } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGzlkNpDIjw67lL-JTYSKPygXqSimqPaOAv1Z8ggJa3LAQaLLne6EaIcta3jXJt1LMKm4mnDP87KX7vdwMnLv2BQcnXYuFTWSUmDHX4eFgyUp8ePJE-rEtX3PBet_1NK9F-qnWvAYxKY9WxEYxrWzSUhq1h0Zo9XHDHCfq4JLa4wPOcmQqUTIEYx2MAve-7ee70QNV-8wVR2Ykt7nqWIDdV-Y0nfJwlsMfiqiGZAAd6qWwupnbLo8fO38ddIBzKq12_NWUdPOeIS0"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full text-center lg:text-left">
          <div className="max-w-2xl text-white">
            <p className="uppercase tracking-[0.4em] text-sm mb-6 font-semibold opacity-90">The Urban Sakhi Collection</p>
            <h1 className="text-6xl lg:text-8xl font-display italic mb-8 leading-tight drop-shadow-lg">Crafted to be <br/>Cherished.</h1>
            <p className="text-lg lg:text-xl font-light mb-12 opacity-90 leading-relaxed max-w-lg drop-shadow-md">
              Timeless elegance for your most precious moments. Every Urban Sakhi piece is an heirloom, meticulously handcrafted by our master artisans.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <Link href="/shop" className="bg-primary text-white px-10 py-5 font-medium tracking-widest uppercase text-sm hover:bg-opacity-90 transition-all shadow-xl inline-block text-center">
                Shop Now
              </Link>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-xl border border-white/40 text-white px-10 py-5 font-medium tracking-widest uppercase text-sm hover:bg-white/20 transition-all flex items-center justify-center gap-3">
                <MessageCircle size={20} /> WhatsApp Order
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-soft-tan border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-primary font-display text-2xl italic">100%</p>
            <p className="text-xs uppercase tracking-widest mt-1 opacity-70">Handmade</p>
          </div>
          <div>
            <p className="text-primary font-display text-2xl italic">Gold Plated</p>
            <p className="text-xs uppercase tracking-widest mt-1 opacity-70">Premium Materials</p>
          </div>
          <div>
            <p className="text-primary font-display text-2xl italic">Customizable</p>
            <p className="text-xs uppercase tracking-widest mt-1 opacity-70">Design Service</p>
          </div>
          <div>
            <p className="text-primary font-display text-2xl italic">Global</p>
            <p className="text-xs uppercase tracking-widest mt-1 opacity-70">Shipping</p>
          </div>
        </div>
      </section>

      {/* About/Process Snippet */}
      <section className="py-24 bg-background-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative w-full h-[600px]">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCEvcPB5V3SE3KUnfkcaxtz93QBqE1g68pxuAKOPb5vfiJbXOpjxswCJul5zK6tI9Ffib5U0lI0KRp3uCSVJBs4I1_OP07MK0V7zdyxOVBIEOXl9DAkcFk25PK_V2O4id3M6U2XzCOepveIfhfU_rJAv3zMRxTWSp0XFoMFNWoMEUpJoNkJdY2_XPQxRv56zMHJto9IAnnxxNeRDGo_Jlqx4pRVge6XLJWTtxyTES1DqGvoQFo3H5CizwAdLTWwrvk5Gd_v3sycB8"
                  alt="Artisan working on jewelry"
                  fill
                  className="object-cover grayscale-[20%]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 border-8 border-primary/20 hidden lg:block"></div>
            </div>
            <div className="space-y-8">
              <h2 className="text-sm uppercase tracking-[0.4em] text-primary font-bold">The Urban Sakhi Touch</h2>
              <h3 className="text-4xl lg:text-5xl font-display italic leading-tight">Preserving Artistry in Every Curve</h3>
              <p className="text-stone-600 leading-relaxed text-lg">
                Each Urban Sakhi bangle tells a story of tradition. Our artisans spend upwards of 24 hours on a single pair, hand-setting mirrors and polishing the intricate gold-work to perfection.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Sparkles className="text-primary shrink-0" />
                  <div>
                    <h4 className="font-medium text-lg mb-1">Authentic Materials</h4>
                    <p className="text-sm opacity-70">Sourced from the heart of Jaipur, ensuring longevity and shine.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <PenTool className="text-primary shrink-0" />
                  <div>
                    <h4 className="font-medium text-lg mb-1">Intricate Carvings</h4>
                    <p className="text-sm opacity-70">Motifs inspired by royal architecture and festive floral patterns.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-background-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl lg:text-5xl font-display italic mb-4">Most Loved Sets</h2>
              <p className="text-stone-600">Our community&apos;s favorite festive selections from Urban Sakhi.</p>
            </div>
            <div className="flex gap-4">
              <Link href="/shop?category=Bridal" className="px-6 py-2 border border-stone-200 hover:border-primary transition-all text-sm uppercase tracking-widest">Bridal</Link>
              <Link href="/shop?category=Festive" className="px-6 py-2 bg-stone-900 text-white text-sm uppercase tracking-widest">Festive</Link>
              <Link href="/shop" className="px-6 py-2 border border-stone-200 hover:border-primary transition-all text-sm uppercase tracking-widest">Classic</Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {products.slice(0, 3).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Customization Service */}
      <section className="py-24 bg-stone-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm uppercase tracking-[0.4em] text-primary font-bold mb-4">Bespoke Design</h2>
            <h3 className="text-5xl font-display italic mb-8 leading-tight">Personalize Your Story</h3>
            <p className="text-stone-400 text-lg mb-10 leading-relaxed">
              Make your wedding day truly yours. Custom-engraved names, specific color palettes to match your lehenga, and choice of stones. Urban Sakhi design consultants are here to help.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <p className="text-primary font-display text-xl italic">Colors</p>
                <p className="text-xs uppercase tracking-widest mt-1 opacity-60">Over 50+ Shades</p>
              </div>
              <div>
                <p className="text-primary font-display text-xl italic">Engraving</p>
                <p className="text-xs uppercase tracking-widest mt-1 opacity-60">Names & Dates</p>
              </div>
            </div>
            <Link href="/custom-bridal" className="inline-block border-b-2 border-primary pb-2 text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors">
              Start Customization
            </Link>
          </div>
          <div className="relative h-[500px]">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK3Nj0GGR7g2J8BONaBt1ShLXmDFwZ1AXJV5Q0HWAAwyBo-eEEnrOJezz0Sr1QijS1xRq1o8b4jxYBEKgnBW7HoAvcH7c4wkcdVJ5zgzHQ95gEZxqIBlPXTc8mK4ZI_j3isCR-fJ7me3XajPhMi4ItJZktr4kwLN5gR_OSDSP87HvtvvWflcEWcO3eRpZKvqpFMDKmIYLbivZYnHdz9QBtDuS3p03_LV7SDOX_0Jr8s5WQAnmhBIV8MNbfTAuPmxzuc_-2LCYZb30"
              alt="Close up of customized bangles"
              fill
              className="object-cover rounded shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Video Showcase */}
      <section className="py-24 bg-background-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-sm uppercase tracking-[0.4em] text-primary font-bold mb-4">The Experience</h2>
          <h3 className="text-4xl lg:text-5xl font-display italic mb-12">Craftsmanship in Motion</h3>
          <div className="relative w-full aspect-video bg-stone-200 rounded-xl overflow-hidden shadow-2xl">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline 
              preload="auto"
              className="w-full h-full object-cover"
            >
              <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-soft-tan">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.4em] text-primary font-bold mb-4">Support</h2>
            <h3 className="text-4xl lg:text-5xl font-display italic">Frequently Asked Questions</h3>
          </div>
          <div className="space-y-6">
            {[
              { q: "Do you ship internationally?", a: "Yes, we ship worldwide. International shipping usually takes 7-14 business days." },
              { q: "How do I know my bangle size?", a: "We have a detailed size guide available. You can measure your hand or an existing bangle to find the perfect fit." },
              { q: "Can I customize the colors of a bridal set?", a: "Absolutely! Our bespoke service allows you to match the bangles perfectly with your bridal outfit." },
              { q: "How should I care for my jewelry?", a: "Keep them away from moisture, perfumes, and harsh chemicals. Store them in the provided Urban Sakhi box." }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded shadow-sm">
                <h4 className="font-medium text-lg mb-2">{faq.q}</h4>
                <p className="text-stone-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
