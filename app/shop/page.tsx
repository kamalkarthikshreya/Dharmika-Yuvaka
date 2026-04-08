'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';

const ALL_PRODUCTS = [
  { id: 1, name: 'Karungali Mala (108 Beads)', category: 'Malas', price: 2499, image: '/images/product1.png' },
  { id: 2, name: 'Panchmukhi Rudraksha Pendant', category: 'Pendants', price: 1899, image: '/images/product2.png' },
  { id: 3, name: 'Gomati Chakra Aura Ring', category: 'Jewelry', price: 3299, image: '/images/product3.png' },
  { id: 4, name: 'Siddha Rudraksha Bracelet', category: 'Bracelets', price: 1599, image: '/images/product1.png' },
  { id: 5, name: 'Crystal Quartz Mala', category: 'Malas', price: 2199, image: '/images/product1.png' },
  { id: 6, name: 'Silver Om Pendant', category: 'Pendants', price: 1299, image: '/images/product2.png' },
];

export default function ShopPage() {
  const [filter, setFilter] = useState('All');
  
  const filteredProducts = filter === 'All' 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === filter);

  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      
      <header className="pt-40 pb-20 bg-surface-dim border-b border-outline-variant">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-[1px] bg-primary"></span>
            <span className="text-xs font-manrope font-bold uppercase tracking-[0.3em] text-primary">
              The Collection
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-newsreader font-medium mb-6">The <span className="italic font-normal">Sacred</span> Shop</h1>
          <p className="text-sm font-manrope text-on-surface/60 max-w-lg leading-relaxed">
            Authentic spiritual tools, energized for your journey. Every artifact is chosen with intention.
          </p>
        </div>
      </header>
      
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
            <div className="flex flex-wrap gap-4">
              {['All', 'Malas', 'Pendants', 'Bracelets', 'Jewelry'].map(cat => (
                <button 
                  key={cat} 
                  className={`px-6 py-2.5 text-[10px] font-manrope font-black uppercase tracking-[0.2em] transition-all border ${filter === cat ? 'bg-primary border-primary text-on-primary' : 'bg-transparent border-outline-variant text-on-surface/60 hover:border-primary/40'}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs font-manrope">
              <span className="text-on-surface/40 uppercase tracking-widest font-bold">Sort by:</span>
              <select className="bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primary text-on-surface font-bold uppercase tracking-tighter cursor-pointer">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
