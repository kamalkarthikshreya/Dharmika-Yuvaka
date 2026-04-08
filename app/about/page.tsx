import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import BrandStory from '../../components/BrandStory';
import styles from './About.module.css';

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      <header className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>About Dharmika Yuvaka</h1>
          <p className={styles.desc}>We are on a mission to bridge the gap between ancient wisdom and the modern lifestyle.</p>
        </div>
      </header>
      
      <BrandStory />
      
      <section className={styles.vision}>
         <div className="container">
            <div className={styles.card}>
               <h2>Our Vision</h2>
               <p>To see every young Indian empowered by their roots, living with purpose, and carrying the light of Dharma wherever they go. We believe spirituality is not an escape from life, but the very foundation of it.</p>
            </div>
         </div>
      </section>
      
      <Footer />
    </main>
  );
}
