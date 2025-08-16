import { useState, useEffect } from 'react';
import { CartItem, Product, ProductVariation } from '../types/Product';

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product, variation: ProductVariation, quantity: number = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => 
        item.productId === product.id && item.variationId === variation.id
      );

      if (existingItem) {
        return prevItems.map(item =>
          item.productId === product.id && item.variationId === variation.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prevItems, {
        productId: product.id,
        variationId: variation.id,
        quantity,
        product,
        variation
      }];
    });
  };

  const removeFromCart = (productId: string, variationId: string) => {
    setCartItems(prevItems =>
      prevItems.filter(item =>
        !(item.productId === productId && item.variationId === variationId)
      )
    );
  };

  const updateQuantity = (productId: string, variationId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variationId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.productId === productId && item.variationId === variationId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.variation.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getTotalItems,
    clearCart
  };
};