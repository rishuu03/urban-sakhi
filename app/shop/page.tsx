import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

export default async function Shop({ searchParams }: { searchParams?: Promise<{ category?: string | string[] }> }) {
  const params = await searchParams;
  const category = params?.category;
  const cat = typeof category === 'string' ? category : Array.isArray(category) ? category[0] : undefined;
  const filteredProducts = cat ? products.filter(p => p.category === cat) : products;

  return (
    <div className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display italic mb-4">Shop The Collection</h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Discover our meticulously handcrafted bangles, designed to celebrate your most precious moments.
          </p>
        </div>
        
        <div className="flex gap-4 mb-12 justify-center flex-wrap">
          <Link
            href="/shop"
            className={`px-6 py-2 text-sm uppercase tracking-widest transition-all ${!cat ? 'bg-stone-900 text-white' : 'border border-stone-200 hover:border-primary'}`}
          >
            All
          </Link>
          <Link
            href="/shop?category=Bridal"
            className={`px-6 py-2 text-sm uppercase tracking-widest transition-all ${cat === 'Bridal' ? 'bg-stone-900 text-white' : 'border border-stone-200 hover:border-primary'}`}
          >
            Bridal
          </Link>
          <Link
            href="/shop?category=Festive"
            className={`px-6 py-2 text-sm uppercase tracking-widest transition-all ${cat === 'Festive' ? 'bg-stone-900 text-white' : 'border border-stone-200 hover:border-primary'}`}
          >
            Festive
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-stone-500 py-12">No products found in this category.</p>
          )}
        </div>
      </div>
    </div>
  );
}
