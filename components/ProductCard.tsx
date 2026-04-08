'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="group flex flex-col h-full bg-surface border border-outline-variant hover:border-primary/30 transition-all duration-700 hover:-translate-y-2">
      <Link href={`/product/${product.id}`} className="block aspect-[4/5] relative overflow-hidden bg-surface-container">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute top-4 left-4">
          <span className="text-[9px] font-manrope font-bold uppercase tracking-tighter bg-surface/90 text-on-surface px-2 py-1 border border-outline-variant">
            {product.category}
          </span>
        </div>
      </Link>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <Link href={`/product/${product.id}`}>
            <h3 className="text-xl font-newsreader font-medium text-on-surface group-hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>
          <span className="text-sm font-manrope font-bold text-primary/80">₹{product.price.toLocaleString()}</span>
        </div>
        
        <div className="flex items-center justify-between pt-6 border-t border-outline-variant mt-auto">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <span key={i} className="material-symbols-outlined text-[10px] text-primary/40">star</span>
            ))}
          </div>
          <button className="text-[10px] font-manrope font-bold uppercase tracking-widest text-on-surface/40 hover:text-primary transition-colors flex items-center gap-2">
            Details <span className="material-symbols-outlined text-[12px]">open_in_new</span>
          </button>
        </div>
      </div>
    </div>
  );
}
