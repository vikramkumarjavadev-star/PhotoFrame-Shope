
import { Product } from '../types';

// --- IMPORTANT ---
// This is a MOCK service. It simulates fetching data from a Google Drive folder structure.
// In a real-world application, you MUST NOT expose Google Drive API keys on the frontend.
//
// HOW TO IMPLEMENT THIS FOR REAL:
// 1. Create a Google Apps Script deployed as a web app.
//    - This script will have access to your Google Drive folder.
//    - It will list folders, read the `data.json` and image files.
//    - It will create a public, read-only API endpoint that returns the product data as JSON.
// 2. Or, create a serverless function (e.g., on Vercel, Netlify, or Google Cloud Functions).
//    - This function will securely store and use your Google Drive API credentials.
//    - It will act as a proxy between your frontend app and the Google Drive API.
// 3. Update the `getProducts` function below to fetch data from your new API endpoint URL.

const MOCK_PRODUCTS: Product[] = [
  {
    id: '2x2-frame',
    name: '2x2 Classic Frame',
    price: 12.99,
    stock: 15,
    imageUrl: 'https://picsum.photos/id/1015/500/500',
  },
  {
    id: '4x6-frame',
    name: '4x6 Wooden Frame',
    price: 24.50,
    stock: 8,
    imageUrl: 'https://picsum.photos/id/1016/500/500',
  },
  {
    id: '8x10-frame',
    name: '8x10 Metallic Frame',
    price: 35.00,
    stock: 20,
    imageUrl: 'https://picsum.photos/id/1018/500/500',
  },
  {
    id: 'poster-frame',
    name: 'Large Poster Frame',
    price: 49.99,
    stock: 5,
    imageUrl: 'https://picsum.photos/id/1019/500/500',
  },
  {
    id: 'vintage-frame',
    name: 'Vintage Oval Frame',
    price: 42.00,
    stock: 0, // Out of stock example
    imageUrl: 'https://picsum.photos/id/1025/500/500',
  },
  {
    id: 'gallery-set',
    name: 'Gallery Wall Set (7 pcs)',
    price: 129.99,
    stock: 3,
    imageUrl: 'https://picsum.photos/id/103/500/500',
  },
    {
    id: 'desk-frame',
    name: 'Minimalist Desk Frame',
    price: 18.75,
    stock: 30,
    imageUrl: 'https://picsum.photos/id/1040/500/500',
  },
  {
    id: 'floating-frame',
    name: 'Acrylic Floating Frame',
    price: 55.50,
    stock: 12,
    imageUrl: 'https://picsum.photos/id/1043/500/500',
  },
];

export const getProducts = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      resolve(MOCK_PRODUCTS);
    }, 1000);
  });
};
