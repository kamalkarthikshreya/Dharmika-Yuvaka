import Image from 'next/image';

const REASONS = [
  {
    title: '100% Original & Premium Products',
    desc: 'We offer only authentic, high-quality spiritual products that are carefully sourced and crafted to support your spiritual journey. No imitations, no compromises—just true value.'
  },
  {
    title: 'Timely & Reliable Delivery',
    desc: 'Your spiritual tools should reach you with care and speed. We ensure safe, prompt, and hassle-free delivery to your doorstep, wherever you are.'
  },
  {
    title: 'Rooted in Spiritual Integrity',
    desc: 'Every product we offer carries spiritual significance, chosen with intention and respect for tradition. We’re not just a store—we’re part of your spiritual path.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white text-on-surface overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 lg:items-center gap-20">
          {/* Image Column */}
          <div className="relative group">
            <div className="aspect-[3/4] relative overflow-hidden shadow-2xl">
              <Image 
                src="/images/rama-loading.png" 
                alt="Spiritual Integrity" 
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-700"></div>
            </div>
            
            {/* Floating accents */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-l-2 border-t-2 border-primary/20 pointer-events-none"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-2 border-b-2 border-primary/20 pointer-events-none"></div>
          </div>

          {/* Text Column */}
          <div className="space-y-12">
            <div>
              <p className="text-[10px] font-manrope font-black uppercase tracking-[0.4em] text-primary mb-4 animate-fade-in">
                Our Promise
              </p>
              <h2 className="text-5xl md:text-6xl font-newsreader font-medium leading-tight mb-8">
                Why Us
              </h2>
            </div>
            
            <div className="space-y-12">
              {REASONS.map((reason, i) => (
                <div key={i} className="group animate-fade-in" style={{ animationDelay: `${i * 0.2}s` }}>
                  <h3 className="text-xl font-newsreader font-bold mb-3 group-hover:text-primary transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-on-surface/60 font-manrope text-sm leading-relaxed max-w-lg">
                    {reason.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
