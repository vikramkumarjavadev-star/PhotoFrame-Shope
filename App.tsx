
import React, { useState } from 'react';
import { CartProvider } from './hooks/useCart';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { Page, CheckoutPlatform } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [checkoutPlatform, setCheckoutPlatform] = useState<CheckoutPlatform>('whatsapp');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'collection':
        return <CollectionPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-background font-sans text-primary">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderPage()}
        </main>
        <Footer
          checkoutPlatform={checkoutPlatform}
          setCheckoutPlatform={setCheckoutPlatform}
        />
      </div>
    </CartProvider>
  );
};

export default App;
