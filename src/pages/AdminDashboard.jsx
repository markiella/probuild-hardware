import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Package, ShoppingBag, Users, Settings, 
  LogOut, Plus, Edit, Trash2, Search, Filter, Check, X 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const AdminDashboard = () => {
  const { user, logout, getAllUsers, updateUserById, deleteUser } = useAuth();
  const { getAllOrders, updateOrderStatus, deleteOrder } = useOrders();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  // Stats
  const allOrders = getAllOrders();
  const allUsers = getAllUsers();

  const totalRevenue = allOrders
    .filter((order) => order.status !== 'cancelled')
    .reduce((sum, order) => sum + order.totalPrice, 0);

  const pendingOrders = allOrders.filter((order) => order.status === 'pending').length;
  const processingOrders = allOrders.filter((order) => order.status === 'processing').length;
  const completedOrders = allOrders.filter((order) => order.status === 'completed').length;
  const cancelledOrders = allOrders.filter((order) => order.status === 'cancelled').length;

  const lowStockCount = products.filter((product) => product.stock > 0 && product.stock <= 10).length;
  const outOfStockCount = products.filter((product) => product.stock === 0).length;

  const customerCount = allUsers.filter((u) => u.role === 'customer').length;

  const stats = [
    {
      label: 'Total Products',
      value: products.length,
      color: 'bg-blue-500',
      subLabel: `${lowStockCount} low • ${outOfStockCount} out of stock`,
    },
    {
      label: 'Total Orders',
      value: allOrders.length,
      color: 'bg-green-500',
      subLabel: `${pendingOrders} pending • ${processingOrders} processing`,
    },
    {
      label: 'Total Users',
      value: allUsers.length,
      color: 'bg-purple-500',
      subLabel: `${customerCount} customers`,
    },
    {
      label: 'Revenue',
      value: `₱${totalRevenue.toFixed(2)}`,
      color: 'bg-primary',
      subLabel: `${completedOrders} completed • ${cancelledOrders} cancelled`,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-gray-800">
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Pro<span className="text-primary">Build</span> Admin
            </h1>
            <p className="text-sm text-gray-400">Welcome back, {user?.name}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </motion.button>
        </div>
      </div>

      <div className="flex pt-16">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-screen p-6 fixed left-0 top-20">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 5 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-black'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="ml-64 flex-1 p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <OverviewTab key="overview" stats={stats} />
            )}
            {activeTab === 'products' && (
              <ProductsTab 
                key="products" 
                products={products} 
                addProduct={addProduct}
                updateProduct={updateProduct}
                deleteProduct={deleteProduct}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
            )}
            {activeTab === 'orders' && (
              <OrdersTab 
                key="orders" 
                orders={getAllOrders()}
                updateOrderStatus={updateOrderStatus}
                deleteOrder={deleteOrder}
              />
            )}
            {activeTab === 'users' && (
              <UsersTab 
                key="users" 
                users={getAllUsers()}
                updateUserById={updateUserById}
                deleteUser={deleteUser}
              />
            )}
            {activeTab === 'settings' && (
              <SettingsTab key="settings" user={user} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// Overview Tab
const OverviewTab = ({ stats }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
  >
    <h2 className="text-3xl font-bold text-black mb-6">Dashboard Overview</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
            <span className="text-white text-2xl font-bold">
              {stat.value.toString().charAt(0)}
            </span>
          </div>
          <h3 className="text-gray-600 text-sm font-semibold mb-1">{stat.label}</h3>
          <p className="text-3xl font-bold text-black">{stat.value}</p>
          {stat.subLabel && (
            <p className="text-sm text-gray-500 mt-1">{stat.subLabel}</p>
          )}
        </motion.div>
      ))}
    </div>
  </motion.div>
);

// Products Tab
const ProductsTab = ({ products, addProduct, updateProduct, deleteProduct, searchTerm, setSearchTerm }) => {
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const handleUpdate = (updatedProduct) => {
    updateProduct(updatedProduct.id, updatedProduct);
    setEditingProduct(null);
  };

  const handleAdd = (data) => {
    addProduct(data);
    setShowAddModal(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-black">Product Management</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="bg-primary hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Product</span>
        </motion.button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Product</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Category</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Price</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Stock</th>
              <th className="px-6 py-4 text-right text-sm font-bold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <span className="font-semibold text-gray-900">{product.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                <td className="px-6 py-4 font-semibold">₱{product.price.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {product.stock} units
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setEditingProduct(product)}
                      className="text-blue-500 hover:text-blue-600 p-2"
                    >
                      <Edit className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(product.id)}
                      className="text-red-500 hover:text-red-600 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleUpdate}
        />
      )}

      {/* Add Modal */}
      {showAddModal && (
        <AddProductModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAdd}
        />
      )}
    </motion.div>
  );
};

// Orders Tab
const OrdersTab = ({ orders, updateOrderStatus, deleteOrder }) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    processing: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <h2 className="text-3xl font-bold text-black mb-6">Order Management</h2>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Order ID</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Customer</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Total</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
              <th className="px-6 py-4 text-right text-sm font-bold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">#{order.id}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{order.customerName}</td>
                <td className="px-6 py-4 font-semibold">₱{order.totalPrice.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <select
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]} border-none focus:outline-none focus:ring-2 focus:ring-primary`}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-right">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      if (confirm('Delete this order?')) deleteOrder(order.id);
                    }}
                    className="text-red-500 hover:text-red-600 p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

// Users Tab
const UsersTab = ({ users, updateUserById, deleteUser }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <h2 className="text-3xl font-bold text-black mb-6">User Management</h2>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Name</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Email</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Phone</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Role</th>
              <th className="px-6 py-4 text-right text-sm font-bold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">{user.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.phone}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.role === 'admin' ? 'bg-primary text-black' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      if (confirm('Delete this user?')) deleteUser(user.id);
                    }}
                    className="text-red-500 hover:text-red-600 p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

// Settings Tab
const SettingsTab = ({ user }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
  >
    <h2 className="text-3xl font-bold text-black mb-6">Settings</h2>
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h3 className="text-xl font-bold mb-4">Account Information</h3>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-600">Name</label>
          <p className="text-lg font-bold">{user?.name}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">Email</label>
          <p className="text-lg font-bold">{user?.email}</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600">Role</label>
          <p className="text-lg font-bold text-primary">{user?.role}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

// Edit Product Modal
const EditProductModal = ({ product, onClose, onSave }) => {
  const [formData, setFormData] = useState(product);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <h3 className="text-2xl font-bold mb-6">Edit Product</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Product Name"
          />
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Price"
          />
          <input
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Stock"
          />
          <div className="flex space-x-3">
            <button
              type="submit"
              className="flex-1 bg-primary hover:bg-yellow-500 text-black py-3 rounded-lg font-bold"
            >
              Save
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// Add Product Modal
const AddProductModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Hand Tools',
    price: '',
    stock: '',
    image: '',
    description: '',
    specifications: '',
    featured: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <h3 className="text-2xl font-bold mb-6">Add Product</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Product Name"
            required
          />
          <input
            type="text"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Category"
            required
          />
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Price"
            min="0"
            step="0.01"
            required
          />
          <input
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Stock"
            min="0"
            required
          />
          <input
            type="text"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
            placeholder="Image URL (optional)"
          />
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary resize-none"
            placeholder="Description"
            rows={3}
          />
          <textarea
            value={formData.specifications}
            onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary resize-none"
            placeholder="Specifications"
            rows={3}
          />
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span>Mark as featured (10% OFF badge)</span>
          </label>
          <div className="flex space-x-3 mt-2">
            <button
              type="submit"
              className="flex-1 bg-primary hover:bg-yellow-500 text-black py-3 rounded-lg font-bold"
            >
              Add Product
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
