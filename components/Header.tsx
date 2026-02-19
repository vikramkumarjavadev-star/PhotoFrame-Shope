
import React, { useState } from 'react';
import { Page } from '../types';
import Cart from './Cart';
import { CartIcon } from './icons/CartIcon';
import { useCart } from '../hooks/useCart';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const navLinks: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'collection', label: 'Collection' },
    { page: 'about', label: 'About' },
    { page: 'contact', label: 'Contact' },
  ];

  const NavLink: React.FC<{ page: Page; label: string }> = ({ page, label }) => (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        setCurrentPage(page);
        setIsMenuOpen(false);
      }}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        currentPage === page
          ? 'bg-light text-primary'
          : 'text-secondary hover:text-primary hover:bg-light'
      }`}
    >
      {label}
    </a>
  );

  return (
    <>
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPage('home');
                }}
                className="text-2xl font-bold text-primary"
              >
                {`DCRS`}
                <span className="text-accent">Photography</span>
              </a>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navLinks.map((link) => (
                  <NavLink key={link.page} {...link} />
                ))}
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 rounded-full text-secondary hover:text-primary hover:bg-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
              >
                <span className="sr-only">View shopping cart</span>
                <CartIcon />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
              <div className="md:hidden ml-2">
                 <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-secondary hover:text-primary hover:bg-light focus:outline-none">
                    <span className="sr-only">Open main menu</span>
                    {isMenuOpen ? (
                        <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    ) : (
                        <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    )}
                </button>
              </div>
            </div>
          </div>
        </div>
        {isMenuOpen && (
            <div className="md:hidden">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navLinks.map((link) => (
                      <NavLink key={link.page} {...link} />
                    ))}
                </div>
            </div>
        )}
      </header>
      <Cart isOpen={isCartOpen} setIsOpen={setIsCartOpen} />
    </>
  );
};

export default Header;
