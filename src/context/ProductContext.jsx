import { createContext, useContext, useEffect, useState } from 'react';
import { products as initialProducts } from '../data/products';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    try {
      const stored = localStorage.getItem('products');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to parse products from localStorage', error);
    }
    return initialProducts;
  });

  useEffect(() => {
    try {
      localStorage.setItem('products', JSON.stringify(products));
    } catch (error) {
      console.error('Failed to save products to localStorage', error);
    }
  }, [products]);

  const addProduct = (data) => {
    const nextId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

    const newProduct = {
      id: nextId,
      name: data.name?.trim() || 'New Product',
      category: data.category || 'Hand Tools',
      price: Number(data.price) || 0,
      image:
        data.image?.trim() ||
        'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500',
      description: data.description?.trim() || 'No description provided.',
      specifications: data.specifications?.trim() || 'No specifications provided.',
      stock: Number.isNaN(Number(data.stock)) ? 0 : Number(data.stock),
      featured: Boolean(data.featured)
    };

    setProducts((prev) => [...prev, newProduct]);
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              ...updates,
              price:
                updates.price !== undefined
                  ? Number(updates.price)
                  : product.price,
              stock:
                updates.stock !== undefined
                  ? Number(updates.stock)
                  : product.stock
            }
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const decreaseStockForItems = (items) => {
    setProducts((prev) =>
      prev.map((product) => {
        const matchingItem = items.find((item) => item.id === product.id);
        if (!matchingItem) {
          return product;
        }

        const newStock = Math.max(product.stock - matchingItem.quantity, 0);
        return {
          ...product,
          stock: newStock,
        };
      })
    );
  };

  const getProductById = (id) => products.find((product) => product.id === id);

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct, decreaseStockForItems, getProductById }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
