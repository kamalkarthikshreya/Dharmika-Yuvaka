'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-surface">
      {/* Background Image Container with improved contrast */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/rama-loading.png" 
          alt="Dharmika Yuvaka Hero" 
          fill
          priority
          sizes="100vw"
          className="w-full h-full object-cover object-center opacity-90 transition-opacity duration-1000"
        />
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        {/* Removed heavy bottom gradient that obscured the floor */}
      </div>

      {/* Hero Content - Centered Title and Button (Minimalist) */}
      <div className="container relative z-20 max-w-7xl mx-auto px-6 text-center">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-2xl md:text-3xl font-newsreader font-extralight text-white tracking-[0.3em] uppercase opacity-80">
            Dharmika Yuvaka
          </h1>
          <div className="flex justify-center pt-2">
            <Link 
              href="/shop"
              className="px-5 py-2 border border-white/20 text-white text-[9px] font-manrope font-bold tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all duration-700 backdrop-blur-sm"
            >
              Shop All
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40 animate-fade-in">
        <span className="text-[9px] font-manrope font-bold uppercase tracking-[0.4em] text-white">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
}
