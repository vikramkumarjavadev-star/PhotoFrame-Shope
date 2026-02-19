
import React from 'react';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const isOutOfStock = product.stock === 0;

  return (
    <div className="group relative flex flex-col border border-slate-200 rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <div className="aspect-w-1 aspect-h-1 w-full bg-slate-100 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      {isOutOfStock && (
        <div className="absolute top-3 left-3 bg-secondary text-white text-xs font-semibold px-2 py-1 rounded-full">
          Out of Stock
        </div>
      )}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-primary">{product.name}</h3>
        <p className="mt-1 text-md text-secondary">${product.price.toFixed(2)}</p>
        <div className="mt-4 flex-grow flex items-end">
          <button
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
            className={`w-full px-4 py-2 rounded-md font-semibold text-sm transition-colors duration-200 ${
              isOutOfStock
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-primary text-white hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent'
            }`}
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
