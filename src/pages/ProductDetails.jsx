import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Package, Shield, TrendingUp, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <Link to="/shop">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-black px-6 py-3 rounded-lg font-bold"
            >
              Back to Shop
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const features = [
    { icon: Package, title: 'Free Delivery', desc: 'For orders over ₱5,000' },
    { icon: Shield, title: 'Quality Guarantee', desc: '100% authentic products' },
    { icon: TrendingUp, title: 'Best Price', desc: 'Competitive pricing' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/shop">
          <motion.button
            whileHover={{ x: -5 }}
            className="flex items-center space-x-2 text-gray-600 hover:text-primary font-semibold mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Shop</span>
          </motion.button>
        </Link>

        {/* Product Details Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl sticky top-28">
              <div className="relative h-[500px] bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.featured && (
                  <div className="absolute top-6 right-6">
                    <div className="bg-primary text-black px-6 py-3 rounded-full text-lg font-bold shadow-lg">
                      10% OFF
                    </div>
                  </div>
                )}
                {product.stock < 10 && (
                  <div className="absolute top-6 left-6">
                    <div className="bg-red-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg">
                      Only {product.stock} Left!
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
              {product.category}
            </span>

            <h1 className="text-4xl md:text-5xl font-black text-black mb-4">
              {product.name}
            </h1>

            <div className="flex items-baseline space-x-4 mb-6">
              <span className="text-5xl font-bold text-black">
                ₱{product.price.toFixed(2)}
              </span>
              {product.featured && (
                <span className="text-2xl text-gray-500 line-through">
                  ₱{(product.price * 1.11).toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Specifications */}
            <div className="bg-gray-100 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-bold text-black mb-3">Specifications</h3>
              <p className="text-gray-700">{product.specifications}</p>
            </div>

            {/* Stock Status */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${product.stock > 10 ? 'bg-green-500' : 'bg-orange-500'}`} />
                <span className="font-semibold text-gray-700">
                  {product.stock > 10 ? 'In Stock' : `Only ${product.stock} left`}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                  className="bg-primary h-2 rounded-full"
                />
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Quantity
              </label>
              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg font-bold text-xl"
                >
                  -
                </motion.button>
                <span className="text-2xl font-bold w-16 text-center">{quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg font-bold text-xl"
                >
                  +
                </motion.button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              disabled={addedToCart}
              className={`w-full py-5 rounded-xl font-bold text-xl flex items-center justify-center space-x-3 transition-colors ${
                addedToCart
                  ? 'bg-green-500 text-white'
                  : 'bg-primary hover:bg-yellow-500 text-black'
              }`}
            >
              {addedToCart ? (
                <>
                  <Check className="w-6 h-6" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-6 h-6" />
                  <span>Add to Cart</span>
                </>
              )}
            </motion.button>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-sm text-gray-900">{feature.title}</h4>
                  <p className="text-xs text-gray-600 mt-1">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-black text-black mb-2">
                Related <span className="text-primary">Products</span>
              </h2>
              <p className="text-gray-600">You might also be interested in these items</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <ProductCard product={relatedProduct} />
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
