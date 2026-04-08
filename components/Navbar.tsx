'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-outline-variant py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-4 group">
          <Image 
            src="/images/logo_icon.png" 
            alt="Dharmika Yuvaka Icon" 
            width={48} 
            height={48} 
            className="h-10 md:h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
            priority
          />
          <div className="flex flex-col items-start">
            <span className={`text-lg md:text-xl font-newsreader font-bold -mb-1 transition-colors duration-500 ${isScrolled ? 'text-on-surface' : 'text-white'}`}>
              DHARMIKA
            </span>
            <span className={`text-[9px] font-manrope font-black uppercase tracking-[0.4em] transition-colors duration-500 ${isScrolled ? 'text-primary' : 'text-primary-container'}`}>
              YUVAKA
            </span>
          </div>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className={`text-[10px] font-manrope font-black uppercase tracking-[0.3em] transition-all hover:text-primary ${isScrolled ? 'text-on-surface/80' : 'text-on-surface'}`}>
            Home
          </Link>
          
          {/* Explore Collection Dropdown */}
          <div className="relative group py-4">
            <Link href="/shop" className={`text-[10px] font-manrope font-black uppercase tracking-[0.3em] transition-all hover:text-primary flex items-center gap-2 ${isScrolled ? 'text-on-surface/80' : 'text-on-surface'}`}>
              Explore Collection
              <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
            </Link>
            
            <div className="absolute top-full left-0 w-64 bg-white border border-outline-variant opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-500 shadow-2xl z-50 p-6">
              <div className="flex flex-col gap-6">
                {[
                  { name: 'Rudraksha', desc: 'Sacred beads for protection' },
                  { name: 'Malas', desc: 'Traditional prayer beads' },
                  { name: 'Bracelets', desc: 'Spiritual wrist wear' },
                  { name: 'Sacred Sets', desc: 'Curated altar essentials' }
                ].map((item) => (
                  <Link key={item.name} href="/shop" className="group/item">
                    <h4 className="text-sm font-newsreader font-bold text-on-surface group-hover/item:text-primary transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[9px] font-manrope uppercase tracking-widest text-on-surface/40 mt-1">
                      {item.desc}
                    </p>
                  </Link>
                ))}
                <div className="pt-4 border-t border-outline-variant">
                  <Link href="/shop" className="text-[9px] font-manrope font-black uppercase tracking-[0.2em] text-primary hover:underline">
                    View All Products
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {[
            { label: 'About Us', href: '/about' },
            { label: 'Blog', href: '/blog' },
            { label: 'Contact', href: '/contact' }
          ].map((link) => (
            <Link 
              key={link.label} 
              href={link.href} 
              className={`text-[10px] font-manrope font-black uppercase tracking-[0.3em] transition-all hover:text-primary ${
                isScrolled ? 'text-on-surface/80' : 'text-on-surface'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-8">
          <button className="text-on-surface hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>
          <button className="text-on-surface hover:text-primary transition-colors hidden sm:block">
            <span className="material-symbols-outlined text-[20px]">person</span>
          </button>
          <Link href="/cart" className="flex items-center gap-1 text-on-surface hover:text-primary transition-colors relative">
            <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-on-primary text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>
          <button className="md:hidden text-on-surface">
             <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
