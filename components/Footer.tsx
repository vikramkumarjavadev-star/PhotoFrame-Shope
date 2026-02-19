
import React from 'react';
import { CheckoutPlatform } from '../types';
import { SHOP_NAME } from '../constants';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { TelegramIcon } from './icons/TelegramIcon';

interface FooterProps {
  checkoutPlatform: CheckoutPlatform;
  setCheckoutPlatform: (platform: CheckoutPlatform) => void;
}

const Footer: React.FC<FooterProps> = ({ checkoutPlatform, setCheckoutPlatform }) => {
  return (
    <footer className="bg-light">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <p className="text-sm text-secondary">
          &copy; {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.
        </p>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-secondary">Checkout with:</span>
          <div className="flex items-center space-x-2 p-1 bg-slate-200 rounded-full">
            <button
              onClick={() => setCheckoutPlatform('whatsapp')}
              className={`p-1.5 rounded-full transition-colors duration-200 ${
                checkoutPlatform === 'whatsapp' ? 'bg-white shadow' : 'hover:bg-slate-300/50'
              }`}
              aria-label="Select WhatsApp for checkout"
            >
              <WhatsAppIcon />
            </button>
            <button
              onClick={() => setCheckoutPlatform('telegram')}
              className={`p-1.5 rounded-full transition-colors duration-200 ${
                checkoutPlatform === 'telegram' ? 'bg-white shadow' : 'hover:bg-slate-300/50'
              }`}
              aria-label="Select Telegram for checkout"
            >
              <TelegramIcon />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
