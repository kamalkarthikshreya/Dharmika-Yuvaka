'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import styles from './Cart.module.css';
import Image from 'next/image';
import Link from 'next/link';

import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export default function CartPage() {
  const { cart, removeFromCart, totalPrice, totalItems, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your order! This is a demo. We will contact you soon.');
    clearCart();
    setIsCheckingOut(false);
  };

  if (cart.length === 0 && !isCheckingOut) {
    return (
      <main className={styles.main}>
        <Navbar />
        <div className="container py-32 text-center">
          <h1 className="text-4xl font-newsreader mb-8">Your cart is empty</h1>
          <Link href="/shop" className="px-8 py-3 bg-primary text-on-primary font-manrope font-bold uppercase tracking-widest">
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <Navbar />
      
      <header className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>{isCheckingOut ? 'Checkout' : 'Your Shopping Cart'}</h1>
        </div>
      </header>
      
      <section className={styles.cartSection}>
        <div className="container">
          <div className={styles.grid}>
            {isCheckingOut ? (
              <div className={styles.checkoutForm}>
                <h2 className="text-2xl font-newsreader mb-8">Shipping Details</h2>
                <form onSubmit={handlePlaceOrder} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-60">Full Name</label>
                      <input required name="name" value={formData.name} onChange={handleInputChange} className="bg-surface border border-outline-variant p-4 text-sm focus:border-primary outline-none" placeholder="John Doe" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-60">Email Address</label>
                      <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="bg-surface border border-outline-variant p-4 text-sm focus:border-primary outline-none" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-60">Contact Number</label>
                    <input required name="phone" value={formData.phone} onChange={handleInputChange} className="bg-surface border border-outline-variant p-4 text-sm focus:border-primary outline-none" placeholder="+91 98765 43210" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-60">Full Address</label>
                    <textarea required name="address" rows={4} value={formData.address} onChange={handleInputChange} className="bg-surface border border-outline-variant p-4 text-sm focus:border-primary outline-none resize-none" placeholder="Street, Apartment, landmark..." />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <button type="submit" className="flex-1 py-4 bg-primary text-on-primary font-manrope font-black uppercase tracking-[0.2em] hover:bg-primary/90 transition-all">
                      Place Order
                    </button>
                    <button type="button" onClick={() => setIsCheckingOut(false)} className="px-8 py-4 border border-outline-variant font-manrope font-bold uppercase text-[10px] tracking-widest hover:bg-surface-variant transition-all">
                      Back to Cart
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className={styles.items}>
                {cart.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.itemImage}>
                      <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className={styles.itemInfo}>
                      <h3 className="font-newsreader">{item.name}</h3>
                      <p className="font-manrope text-[10px] uppercase tracking-widest">Quantity: {item.quantity}</p>
                    </div>
                    <div className={styles.itemPrice}>
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className={styles.remove}>×</button>
                  </div>
                ))}
              </div>
            )}
            
            <div className={styles.summary}>
              <div className={styles.summaryCard}>
                <h3 className="font-newsreader">Order Summary</h3>
                <div className={styles.row}>
                  <span>Items</span>
                  <span>{totalItems}</span>
                </div>
                <div className={styles.row}>
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className={styles.row}>
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className={`${styles.row} ${styles.total}`}>
                  <span className="font-newsreader">Total</span>
                  <span className="font-newsreader">₹{totalPrice.toLocaleString()}</span>
                </div>
                {!isCheckingOut && (
                  <button onClick={() => setIsCheckingOut(true)} className={styles.checkoutBtn}>Proceed to Checkout</button>
                )}
                <Link href="/shop" className={styles.continue}>Continue Shopping</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
