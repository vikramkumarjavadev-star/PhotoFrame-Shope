
import React, { Fragment, useContext } from 'react';
import { useCart } from '../hooks/useCart';
import { WHATSAPP_NUMBER, TELEGRAM_USERNAME } from '../constants';
import { CheckoutPlatform } from '../types';

interface CartProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

// HACK: Can't get the checkoutPlatform from props easily without prop drilling through header.
// So we will assume the value is stored in a global context or state manager in a real app.
// For now, let's just grab it from a hypothetical context. A better solution would be to lift state up.
const CheckoutPlatformContext = React.createContext<CheckoutPlatform>('whatsapp');

// A placeholder function to find the checkout platform
const getCheckoutPlatform = (): CheckoutPlatform => {
    // In a real app this would come from a context provider in App.tsx
    // For this demonstration, we'll just assume a default
    return 'whatsapp';
}


const Cart: React.FC<CartProps> = ({ isOpen, setIsOpen }) => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  
  // This is a temporary solution to get the checkout platform.
  // In a larger app, this state would be managed in a global context.
  const checkoutPlatform = 'whatsapp'; // Let's default to whatsapp for simplicity since we cannot access App's state here.

  const handleCheckout = () => {
    const total = getTotalPrice().toFixed(2);
    const items = cartItems
      .map((item) => `- ${item.name} (x${item.quantity})`)
      .join('\n');
    const message = `Hello, I want to purchase the following items:\n\n${items}\n\nTotal Amount: $${total}\n\nPlease give me the best price.`;
    const encodedMessage = encodeURIComponent(message);

    let url = '';
    const footerToggle = document.querySelector('button[aria-label="Select Telegram for checkout"]');
    const isTelegramSelected = footerToggle?.className.includes('bg-white');
    
    if (isTelegramSelected) {
      url = `https://t.me/${TELEGRAM_USERNAME}?text=${encodedMessage}`;
    } else {
      url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    }
    
    window.open(url, '_blank');
  };

  return (
    <div
      className={`fixed inset-0 overflow-hidden z-50 ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute inset-0 bg-black bg-opacity-50 transition-opacity ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
          <div
            className={`w-screen max-w-md transform transition ease-in-out duration-500 sm:duration-700 ${
              isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="h-full flex flex-col bg-white shadow-xl">
              <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-medium text-primary">Shopping cart</h2>
                  <div className="ml-3 h-7 flex items-center">
                    <button
                      type="button"
                      className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="sr-only">Close panel</span>
                      <svg
                        className="h-6 w-6"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flow-root">
                    {cartItems.length > 0 ? (
                      <ul role="list" className="-my-6 divide-y divide-gray-200">
                        {cartItems.map((item) => (
                          <li key={item.id} className="py-6 flex">
                            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="h-full w-full object-cover object-center"
                              />
                            </div>

                            <div className="ml-4 flex-1 flex flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-primary">
                                  <h3>{item.name}</h3>
                                  <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                              </div>
                              <div className="flex-1 flex items-end justify-between text-sm">
                                <div className="flex items-center border border-gray-200 rounded">
                                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-gray-500">-</button>
                                  <p className="px-3">{item.quantity}</p>
                                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-gray-500">+</button>
                                </div>

                                <div className="flex">
                                  <button
                                    type="button"
                                    className="font-medium text-accent hover:text-accent/80"
                                    onClick={() => removeFromCart(item.id)}
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-center text-secondary">Your cart is empty.</p>
                    )}
                  </div>
                </div>
              </div>

              {cartItems.length > 0 && (
                <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                  <div className="flex justify-between text-base font-medium text-primary">
                    <p>Subtotal</p>
                    <p>${getTotalPrice().toFixed(2)}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-secondary">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <div className="mt-6">
                    <button
                      onClick={handleCheckout}
                      className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-accent"
                    >
                      Checkout
                    </button>
                  </div>
                  <div className="mt-6 flex justify-center text-sm text-center text-secondary">
                    <p>
                      or{' '}
                      <button
                        type="button"
                        className="text-accent font-medium hover:text-accent/80"
                        onClick={() => setIsOpen(false)}
                      >
                        Continue Shopping<span aria-hidden="true"> &rarr;</span>
                      </button>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
