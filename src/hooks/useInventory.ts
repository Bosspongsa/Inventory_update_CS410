import { useState } from 'react';
import type { Product } from '../types';

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateQuantity = (id: number, delta: number) => {
    setProducts((prev) =>
      prev.map((product) => {
        if (product.id === id) {
          const newQuantity = Math.max(0, product.quantity + delta);
          return { ...product, quantity: newQuantity };
        }
        return product;
      })
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  // คำนวณสถิติต่างๆ สำหรับ Dashboard
  const totalItems = products.length;
  
  const totalValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );
  
  const outOfStock = products.filter((product) => product.quantity === 0).length;

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
    totalItems,
    totalValue,
    outOfStock,
  };
};
