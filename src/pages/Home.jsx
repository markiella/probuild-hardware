import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Building2, Zap, Paintbrush, Star, TrendingUp, Shield } from 'lucide-react';
import { categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

const Home = () => {
  const { products } = useProducts();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const getCategoryIcon = (iconName) => {
    const icons = {
      Wrench: Wrench,
      Building2: Building2,
      Zap: Zap,
      Paintbrush: Paintbrush
    };
    return icons[iconName] || Wrench;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-black pt-32 pb-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-primary/5 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block bg-primary/20 border border-primary/50 rounded-full px-4 py-2 mb-6"
              >
                <span className="text-primary font-semibold text-sm">
                  🎉 Special Offer - 10% OFF on All Items
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
                Your One-Stop
                <span className="block text-primary mt-2">Hardware Supplies</span>
              </h1>

              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Quality tools and construction materials for professionals and DIY enthusiasts. 
                Build your dreams with ProBuild Hardware.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/shop">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-primary hover:bg-yellow-500 text-black px-8 py-4 rounded-xl font-bold text-lg flex items-center space-x-2 transition-colors shadow-lg shadow-primary/50"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>

                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg backdrop-blur-sm border border-white/20 transition-colors"
                  >
                    Contact Us
                  </motion.button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                {[
                  { number: '500+', label: 'Products' },
                  { number: '1000+', label: 'Happy Customers' },
                  { number: '10%', label: 'Discount' }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                  >
                    <div className="text-3xl font-bold text-primary">{stat.number}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Hexagon Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative hidden md:block"
            >
              <div className="relative w-full h-[500px]">
                {/* Large Hexagon */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 hexagon bg-gradient-to-br from-primary to-yellow-600 shadow-2xl shadow-primary/50"
                >
                  <div className="absolute inset-4 hexagon bg-black flex items-center justify-center">
                    <Wrench className="w-32 h-32 text-primary" />
                  </div>
                </motion.div>

                {/* Small Hexagons */}
                {[
                  { top: '10%', left: '20%', delay: 0 },
                  { top: '20%', right: '10%', delay: 0.2 },
                  { bottom: '20%', left: '10%', delay: 0.4 },
                  { bottom: '10%', right: '20%', delay: 0.6 }
                ].map((pos, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 3 + idx, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: pos.delay
                    }}
                    style={pos}
                    className="absolute w-16 h-16 hexagon bg-primary/20 border-2 border-primary"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Star, title: 'Quality Products', desc: 'Only the best materials and tools' },
              { icon: TrendingUp, title: 'Competitive Prices', desc: '10% discount on all items' },
              { icon: Shield, title: 'Trusted Service', desc: 'Serving Biliran for years' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center"
              >
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Shop by <span className="text-primary">Category</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Browse our wide range of hardware categories
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((category) => {
              const IconComponent = getCategoryIcon(category.icon);
              return (
                <motion.div
                  key={category.id}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                >
                  <Link to="/shop" state={{ category: category.name }}>
                    <div className="relative group overflow-hidden rounded-xl">
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-6">
                        <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <IconComponent className="w-8 h-8 text-black" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {category.name}
                        </h3>
                        <p className="text-gray-300 text-sm">{category.description}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Featured <span className="text-primary">Products</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Check out our best-selling items with exclusive discounts
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/shop">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary hover:bg-yellow-500 text-black px-8 py-4 rounded-xl font-bold text-lg inline-flex items-center space-x-2 transition-colors"
              >
                <span>View All Products</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-yellow-500 to-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-black text-black mb-6">
              Get 10% OFF Your First Order!
            </h2>
            <p className="text-black/80 text-xl mb-8 max-w-2xl mx-auto">
              Start shopping now and enjoy exclusive discounts on all hardware supplies
            </p>
            <Link to="/shop">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black hover:bg-gray-900 text-primary px-12 py-5 rounded-xl font-bold text-xl inline-flex items-center space-x-2 transition-colors shadow-2xl"
              >
                <span>Start Shopping</span>
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
