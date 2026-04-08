import Image from 'next/image';

export default function BrandStory() {
  return (
    <section className="py-24 bg-surface-container-low text-on-surface overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 lg:items-center gap-20">
          <div className="relative">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-[1px] bg-primary"></span>
              <span className="text-xs font-manrope font-bold uppercase tracking-[0.3em] text-primary">
                The Movement
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-newsreader font-medium leading-tight mb-10">
              Anchoring the Modern Seeker in <br />
              <span className="italic font-normal">Timeless Wisdom.</span>
            </h2>
            
            <div className="space-y-6 text-on-surface/70 font-manrope text-sm leading-relaxed max-w-lg mb-12">
              <p>
                In a rapidly moving world, we seek to anchor the modern Indian youth in the timeless wisdom of Dharma. Dharmika Yuvaka is not just a brand; it is a movement to reclaim our spiritual heritage with dignity and style.
              </p>
              <p>
                Every artifact we offer is more than an accessory—it is an energized tool for mindfulness, designed to remind you of your roots while you conquer your modern goals.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-outline-variant">
              {[
                { val: '10k+', label: 'Seekers' },
                { val: '100%', label: 'Authentic' },
                { val: 'Pure', label: 'Intent' }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-2xl font-newsreader font-medium mb-1">{stat.val}</p>
                  <p className="text-[10px] font-manrope font-black uppercase tracking-[0.2em] text-on-surface/40">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative group">
            <div className="aspect-[3/4] overflow-hidden relative border border-outline-variant">
              <Image 
                src="/images/product1.png" 
                alt="Brand Ethos" 
                fill
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-700"></div>
              
              {/* Decorative motif */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[300px] text-on-surface select-none">
                  flare
                </span>
              </div>
            </div>
            
            {/* Floating Info Box */}
            <div className="absolute -bottom-10 -left-10 bg-surface border border-outline-variant p-10 max-w-xs shadow-2xl hidden md:block group-hover:-translate-y-2 transition-transform duration-700">
              <p className="text-[10px] font-manrope font-black uppercase tracking-[0.3em] text-primary mb-4">
                Our Promise
              </p>
              <p className="text-sm font-newsreader italic font-medium leading-relaxed">
                "Crafted by traditional artisans preserving centuries-old techniques for the next generation of seekers."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
