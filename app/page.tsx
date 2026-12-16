import ContactModalProvider from '@/components/ContactModalProvider';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Programs from '@/components/Programs';
import Reviews from '@/components/Reviews';
import Faqs from '@/components/Faqs';
import Instructors from '@/components/Instructors';
import Footer from '@/components/Footer';
import StickyGetStarted from '@/components/StickyGetStarted';

import styles from './page.module.css';

export default function Home() {
  return (
    <ContactModalProvider>
      <div>
        <div className={styles.background}>
          <Header />
          <Hero />
        </div>
        <Programs />
        <Instructors />
        <Reviews />
        <Faqs />
        <Footer />
        <StickyGetStarted />
      </div>
    </ContactModalProvider>
  );
}
