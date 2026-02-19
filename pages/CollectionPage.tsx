
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getProducts } from '../services/driveService';
import ProductGrid from '../components/ProductGrid';
import Spinner from '../components/Spinner';

const CollectionPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const productData = await getProducts();
        setProducts(productData);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-primary mb-2">Our Collection</h1>
      <p className="text-lg text-secondary mb-8">
        Find the perfect frame to complement your cherished photos.
      </p>

      {loading && <Spinner />}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && !error && <ProductGrid products={products} />}
    </div>
  );
};

export default CollectionPage;
