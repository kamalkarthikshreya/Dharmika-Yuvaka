'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const PRODUCTS = [
  {
    id: 1,
    name: 'Sacred Karungali Mala',
    description: '108 Authenticated Beads • Ebony Wood',
    price: '₹2,499',
    image: '/images/product1.png',
    benefits: ['Inner Peace', 'Aura Protection', 'Focus']
  },
  {
    id: 2,
    name: 'Panchmukhi Rudraksha',
    description: 'Gold Capped • Certified Origin',
    price: '₹1,899',
    image: '/images/product2.png',
    benefits: ['Health', 'Success', 'Harmony']
  },
  {
    id: 3,
    name: 'Gomati Chakra Ring',
    description: '18k Gold Plated • Sacred Stone',
    price: '₹3,299',
    image: '/images/product3.png',
    benefits: ['Wealth', 'Prosperity', 'Growth']
  }
];

export default function FeaturedProducts() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<number | null>(null);

  const handleAddToCart = (product: any) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 2000);
  };
  return (
    <section className="py-24 bg-surface text-on-surface">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex items-baseline justify-between mb-16">
          <h2 className="text-5xl font-newsreader font-medium tracking-tight">
            Best Sellers
          </h2>
          <Link href="/store" className="text-xs font-manrope font-bold uppercase tracking-[0.2em] text-primary hover:underline transition-all">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group relative flex flex-col border border-outline-variant bg-white transition-all duration-500 hover:shadow-xl">
              {/* Product Image */}
              <div className="aspect-square relative overflow-hidden">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                {/* Sale Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-black text-white text-[10px] font-manrope font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                    Sale
                  </span>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="p-8 flex flex-col h-full bg-white">
                <Link href={`/product/${product.id}`} className="block group/title">
                  <h3 className="text-sm font-manrope font-semibold text-on-surface/80 group-hover/title:text-primary transition-colors mb-2">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-sm font-manrope font-bold text-on-surface">
                    {product.price}
                  </span>
                  <span className="text-xs font-manrope text-on-surface/40 line-through">
                    ₹{parseInt(product.price.replace('₹', '').replace(',', '')) + 500}
                  </span>
                </div>
                
                {/* Add to Cart Button */}
                <button 
                  onClick={() => handleAddToCart(product)}
                  className={`mt-auto w-full py-4 border border-on-surface text-[10px] font-manrope font-black uppercase tracking-[0.3em] transition-all duration-300 ${
                    addedId === product.id 
                      ? 'bg-green-600 border-green-600 text-white' 
                      : 'hover:bg-on-surface hover:text-white'
                  }`}
                >
                  {addedId === product.id ? 'Added to cart' : 'Add to cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
