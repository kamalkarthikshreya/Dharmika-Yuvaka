import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface pt-24 pb-12 border-t border-outline-variant text-on-surface">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-10">
              <div className="flex flex-col">
                <span className="text-xl font-newsreader font-bold -mb-1">
                  DHARMIKA
                </span>
                <span className="text-[10px] font-manrope font-bold uppercase tracking-[0.4em] text-primary">
                  YUVAKA
                </span>
              </div>
            </Link>
            <p className="text-sm font-manrope text-on-surface/60 leading-relaxed max-w-xs mb-8">
              A spiritual lifestyle brand dedicated to anchoring the modern seeker in timeless Vedic wisdom.
            </p>
            <div className="flex gap-6">
              {['instagram', 'youtube', 'facebook'].map(social => (
                <Link key={social} href={`#${social}`} className="text-on-surface/40 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">{social === 'instagram' ? 'photo_camera' : social === 'youtube' ? 'smart_display' : 'public'}</span>
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-manrope font-black uppercase tracking-[0.3em] text-primary mb-10">Store</h4>
            <ul className="space-y-4">
              {['New Arrivals', 'Best Sellers', 'Sacred Malas', 'Rudraksha'].map(item => (
                <li key={item}>
                  <Link href="/store" className="text-xs font-manrope text-on-surface/50 hover:text-primary transition-colors tracking-wide">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-manrope font-black uppercase tracking-[0.3em] text-primary mb-10">Journal</h4>
            <ul className="space-y-4">
              {['Our Story', 'Philosophy', 'Artisan Craft', 'Spiritual Wisdom'].map(item => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-xs font-manrope text-on-surface/50 hover:text-primary transition-colors tracking-wide">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-manrope font-black uppercase tracking-[0.3em] text-primary mb-10">Newsletter</h4>
            <p className="text-xs font-manrope text-on-surface/60 mb-8 leading-relaxed">
              Subscribe to receive sacred insights and exclusive collection previews.
            </p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-outline-variant py-3 pr-10 focus:outline-none focus:border-primary text-xs font-manrope transition-all"
              />
              <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-on-surface/40 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[18px]">east</span>
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-outline-variant flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-[9px] font-manrope font-bold uppercase tracking-[0.4em] text-on-surface/30">
            &copy; 2026 Dharmika Yuvaka. Roots in Tradition, Eyes on the Future.
          </p>
          <div className="flex gap-10">
            {['Privacy Policy', 'Terms of Service', 'Shipping'].map(item => (
              <Link key={item} href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-[9px] font-manrope font-bold uppercase tracking-[0.3em] text-on-surface/30 hover:text-primary transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
