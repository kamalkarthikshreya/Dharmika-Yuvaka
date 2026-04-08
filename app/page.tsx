'use client';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import FeaturedProducts from '../components/FeaturedProducts';
import BrandStory from '../components/BrandStory';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <FeaturedProducts />
      <BrandStory />
      <Footer />
      
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/your-number" 
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-2.32 0-4.519.903-6.16 2.544-1.64 1.64-2.543 3.838-2.543 6.158 0 1.61.442 3.193 1.28 4.588l-1.36 4.965 5.084-1.332c1.35.82 2.89 1.253 4.464 1.254h.004c2.32 0 4.519-.903 6.16-2.544 1.64-1.64 2.543-3.839 2.543-6.158 0-4.808-3.912-8.721-8.721-8.721zm4.968 12.336c-.66.66-1.538 1.023-2.472 1.023h-.003c-.63 0-1.25-.132-1.838-.393l-.132-.066-2.73 0.716 0.728-2.658-.073-.116c-.287-.456-.438-.988-.438-1.537 0-1.597 1.3-2.896 2.897-2.896 1.596 0 2.896 1.3 2.896 2.897 0 .934-.363 1.812-1.023 2.472zm2.083-4.148c-.068-.113-.251-.18-.526-.316-.275-.136-1.62-.801-1.871-.892-.25-.091-.434-.136-.617.136-.184.272-.711.892-.871 1.074-.159.182-.32.205-.595.068-.275-.136-1.16-.427-2.21-1.363-.817-.728-1.37-1.628-1.53-1.9-.158-.273-.017-.42.12-.556.124-.122.275-.318.413-.477.138-.159.183-.273.275-.455.092-.182.046-.341-.023-.477-.068-.136-.617-1.485-.845-2.035-.22-.533-.443-.46-.613-.469-.155-.008-.335-.01-.515-.01-.18 0-.472.068-.718.341-.247.273-.941.921-.941 2.246 0 1.325.964 2.606 1.1 2.788.136.182 1.897 2.897 4.594 4.06.64.277 1.141.442 1.53.567.644.204 1.23.175 1.692.106.516-.076 1.62-.663 1.85-1.303.228-.64.228-1.187.16-1.303z"/></svg>
      </a>
    </main>
  );
}
