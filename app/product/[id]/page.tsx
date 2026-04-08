'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import styles from './ProductDetail.module.css';

const PRODUCTS = [
  { 
    id: 1, 
    name: 'Karungali Mala (108 Beads)', 
    category: 'Malas', 
    price: 2499, 
    image: '/images/product1.png',
    description: 'Our hand-polished Karungali (Black Ebony) Mala is crafted from the rarest ebony wood, known for its spiritual grounding and protective properties.',
    benefits: ['Brings success in all endeavors', 'Protects from negative energies', 'Calms the mind and body', 'Balances the root chakra'],
    details: 'Each bead is 8mm in size, meticulously strung on a durable sacred thread. Certified for authenticity.'
  },
  { 
    id: 2, 
    name: 'Panchmukhi Rudraksha Pendant', 
    category: 'Pendants', 
    price: 1899, 
    image: '/images/product2.png',
    description: 'A premium 5-faced Rudraksha bead sourced from the foothills of the Himalayas, capped in 18k gold for the modern seeker.',
    benefits: ['Enhances memory and focus', 'Brings peace and harmony', 'Reduces stress and anxiety', 'General health and wellbeing'],
    details: 'Lab-certified Nepal origin Rudraksha with high-quality gold capping.'
  },
  { 
    id: 3, 
    name: 'Gomati Chakra Aura Ring', 
    category: 'Jewelry', 
    price: 3299, 
    image: '/images/product3.png',
    description: 'The Gomati Chakra is a rare natural shell found in the Gomati River, symbolizing the Sudarshan Chakra of Lord Vishnu.',
    benefits: ['Attracts wealth and prosperity', 'Heals from within', 'Brings good luck', 'Vastu correction tool'],
    details: 'Natural shell set in a premium gold-plated adjustable ring.'
  }
];

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === Number(id)) || PRODUCTS[0];

  return (
    <main className={styles.main}>
      <Navbar />
      
      <section className={styles.detailSection}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                 <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
            
            <div className={styles.info}>
              <span className={styles.category}>{product.category}</span>
              <h1 className={styles.name}>{product.name}</h1>
              <p className={styles.price}>₹{product.price.toLocaleString()}</p>
              
              <div className={styles.description}>
                <p>{product.description}</p>
              </div>
              
              <div className={styles.benefits}>
                <h3>Spiritual Benefits</h3>
                <ul>
                  {product.benefits.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
              
              <div className={styles.purchase}>
                 <div className={styles.quantity}>
                   <button>-</button>
                   <span>1</span>
                   <button>+</button>
                 </div>
                 <button className={styles.addBtn}>Add to Cart</button>
              </div>
              
              <button className={styles.whatsappBtn}>
                 Enquire on WhatsApp
              </button>
              
              <div className={styles.extra}>
                 <p><strong>Authenticity:</strong> Lab Certified</p>
                 <p><strong>Shipping:</strong> 3-5 Business Days</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
