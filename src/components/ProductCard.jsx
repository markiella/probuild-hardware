import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
          {/* Image Container */}
          <div className="relative h-64 overflow-hidden bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                className="bg-white/90 p-3 rounded-full"
              >
                <Eye className="w-6 h-6 text-black" />
              </motion.div>
            </div>

            {/* Badge */}
            {product.featured && (
              <div className="absolute top-3 right-3">
                <div className="bg-primary text-black px-3 py-1 rounded-full text-xs font-bold">
                  10% OFF
                </div>
              </div>
            )}

            {/* Stock Badge */}
            {product.stock < 10 && (
              <div className="absolute top-3 left-3">
                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  Low Stock
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Category */}
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {product.category}
            </span>

            {/* Name */}
            <h3 className="text-lg font-bold text-gray-900 mt-2 mb-3 line-clamp-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Price and Button */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold text-black">
                  ₱{product.price.toFixed(2)}
                </span>
                {product.featured && (
                  <span className="block text-xs text-gray-500 line-through mt-1">
                    ₱{(product.price * 1.11).toFixed(2)}
                  </span>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                className="bg-black hover:bg-primary text-white hover:text-black p-3 rounded-lg transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
