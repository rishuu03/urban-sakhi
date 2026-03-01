import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ product }: { product: any }) {
  return (
    <Link href={`/product/${product.id}`} className="group cursor-pointer block">
      <div className="relative overflow-hidden aspect-[4/5] bg-stone-200 mb-6">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-white text-stone-900 px-8 py-3 text-sm font-medium tracking-widest uppercase hover:bg-primary hover:text-white transition-all">
            Quick View
          </button>
        </div>
      </div>
      <h4 className="text-xl font-display italic">{product.name}</h4>
      <p className="text-sm tracking-widest uppercase text-primary mt-2">₹{product.price.toLocaleString('en-IN')}</p>
    </Link>
  );
}
