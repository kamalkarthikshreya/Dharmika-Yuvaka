import Image from 'next/image';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-surface-dim">
      {/* Background Cinematic Loading Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/rama-loading.png" 
          alt="Lord Rama in Meditation" 
          fill 
          priority 
          className="object-cover"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Minimalist Logo/Brand */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-5xl font-newsreader font-medium tracking-tighter text-on-surface animate-fade-in-up">
            DH<span className="italic font-normal">Y</span>
          </div>
          <div className="w-12 h-[1px] bg-primary/40 animate-scale-x"></div>
          <div className="text-[10px] font-manrope font-bold uppercase tracking-[0.5em] text-primary/60 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            Dharmika Yuvaka
          </div>
        </div>

        {/* Spiritual Quote/Status */}
        <div className="flex flex-col items-center gap-2 mt-12 overflow-hidden">
          <p className="text-[12px] font-newsreader italic text-on-surface/40 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            Preparing your path...
          </p>
          <div className="h-[1px] w-full bg-outline-variant relative overflow-hidden">
            <div className="absolute inset-0 bg-primary w-1/3 animate-loading-slide"></div>
          </div>
        </div>
      </div>
      
      {/* Decorative Corners */}
      <div className="absolute top-10 left-10 border-t border-l border-primary/20 w-16 h-16 animate-fade-in"></div>
      <div className="absolute bottom-10 right-10 border-b border-r border-primary/20 w-16 h-16 animate-fade-in"></div>
    </div>
  );
}
