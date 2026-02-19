
import React from 'react';
import { SHOP_NAME } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl mb-4">
        About {SHOP_NAME}
      </h1>
      <div className="mt-6 prose prose-lg text-secondary max-w-none">
        <p>
          At {SHOP_NAME}, we believe that every picture tells a story, and every story deserves a beautiful frame. Born from a passion for both photography and craftsmanship, our shop is dedicated to providing you with high-quality, stylish, and durable frames that protect and showcase your most precious memories.
        </p>
        <p>
          Our journey began in a small workshop with a simple mission: to create frames that are as meaningful as the moments they hold. We meticulously select our materials, from rich, sustainable woods to sleek, modern metals, ensuring that each frame is a work of art in itself.
        </p>
        <p>
          We are more than just a frame shop; we are curators of memories. We are honored to be a part of your story and to help you display the moments that matter most. Thank you for choosing {SHOP_NAME}.
        </p>
      </div>
       <div className="mt-12">
            <img className="rounded-xl shadow-lg" src="https://picsum.photos/id/160/1024/600" alt="Crafting a photo frame" />
        </div>
    </div>
  );
};

export default AboutPage;
