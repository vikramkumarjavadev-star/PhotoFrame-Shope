
import React from 'react';
import { Page } from '../types';

interface HomePageProps {
    setCurrentPage: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  return (
    <div className="text-center py-16 sm:py-24">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('https://picsum.photos/id/219/1920/1080')" }}
      ></div>
      <div className="relative">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight">
          Frame Your Perfect Moments
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-secondary">
          Discover our curated collection of high-quality, handcrafted photo frames that bring your memories to life.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => setCurrentPage('collection')}
            className="inline-block bg-primary text-white font-semibold px-8 py-3 rounded-md shadow-lg hover:bg-accent transition-transform transform hover:scale-105"
          >
            Explore Collection
          </button>
          <button
            onClick={() => setCurrentPage('about')}
            className="inline-block bg-light text-primary font-semibold px-8 py-3 rounded-md hover:bg-slate-200 transition-colors"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
