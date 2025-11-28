import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, ShoppingBag, Heart, Settings, LogOut, 
  Package, Clock, CheckCircle, XCircle, Edit 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useNavigate, Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user, logout, updateUser } = useAuth();
  const { getOrdersByUser } = useOrders();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || ''
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    updateUser(formData);
    setEditMode(false);
  };

  const userOrders = getOrdersByUser(user?.id);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'orders', label: 'My Orders', icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: Settings }
  ];

  const statusIcons = {
    pending: Clock,
    processing: Package,
    completed: CheckCircle,
    cancelled: XCircle
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    processing: 'bg-blue-100 text-blue-700 border-blue-300',
    completed: 'bg-green-100 text-green-700 border-green-300',
    cancelled: 'bg-red-100 text-red-700 border-red-300'
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-black to-gray-900 rounded-2xl p-8 mb-8 text-white"
        >
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-black mb-2">
                Welcome back, <span className="text-primary">{user?.name}</span>!
              </h1>
              <p className="text-gray-400">Manage your orders and account settings</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </motion.button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <ShoppingBag className="w-8 h-8 text-primary mb-2" />
              <p className="text-3xl font-bold">{userOrders.length}</p>
              <p className="text-gray-400 text-sm">Total Orders</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Clock className="w-8 h-8 text-yellow-400 mb-2" />
              <p className="text-3xl font-bold">
                {userOrders.filter(o => o.status === 'pending').length}
              </p>
              <p className="text-gray-400 text-sm">Pending Orders</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <CheckCircle className="w-8 h-8 text-green-400 mb-2" />
              <p className="text-3xl font-bold">
                {userOrders.filter(o => o.status === 'completed').length}
              </p>
              <p className="text-gray-400 text-sm">Completed Orders</p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-black'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-black mb-6">Account Overview</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Personal Information</h3>
                  <div className="space-y-2">
                    <p><span className="font-semibold">Name:</span> {user?.name}</p>
                    <p><span className="font-semibold">Email:</span> {user?.email}</p>
                    <p><span className="font-semibold">Phone:</span> {user?.phone}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Quick Actions</h3>
                  <div className="space-y-2">
                    <Link to="/shop">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="w-full bg-primary hover:bg-yellow-500 text-black py-3 rounded-lg font-bold text-left px-4"
                      >
                        Continue Shopping →
                      </motion.button>
                    </Link>
                    <Link to="/cart">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-lg font-bold text-left px-4"
                      >
                        View Cart →
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-black mb-6">Recent Orders</h2>
              {userOrders.length > 0 ? (
                <div className="space-y-4">
                  {userOrders.slice(0, 3).map((order) => {
                    const StatusIcon = statusIcons[order.status];
                    return (
                      <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold text-lg">Order #{order.id}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              {order.items.length} items • ₱{order.totalPrice.toFixed(2)}
                            </p>
                          </div>
                          <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${statusColors[order.status]} flex items-center space-x-2`}>
                            <StatusIcon className="w-4 h-4" />
                            <span className="capitalize">{order.status}</span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No orders yet</p>
                  <Link to="/shop">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className="mt-4 bg-primary hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold"
                    >
                      Start Shopping
                    </motion.button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-black mb-6">Order History</h2>
            {userOrders.length > 0 ? (
              <div className="space-y-4">
                {userOrders.map((order) => {
                  const StatusIcon = statusIcons[order.status];
                  return (
                    <div key={order.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-bold text-xl">Order #{order.id}</p>
                          <p className="text-sm text-gray-600">
                            Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${statusColors[order.status]} flex items-center space-x-2`}>
                          <StatusIcon className="w-4 h-4" />
                          <span className="capitalize">{order.status}</span>
                        </span>
                      </div>

                      <div className="border-t border-gray-200 pt-4 mt-4">
                        <h4 className="font-semibold mb-3">Order Items:</h4>
                        <div className="space-y-2">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>{item.name} × {item.quantity}</span>
                              <span className="font-semibold">₱{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between font-bold text-lg">
                          <span>Total:</span>
                          <span className="text-primary">₱{order.totalPrice.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm"><strong>Delivery Address:</strong> {order.address}</p>
                        <p className="text-sm"><strong>Payment Method:</strong> {order.paymentMethod}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
                <Link to="/shop">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-primary hover:bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold"
                  >
                    Browse Products
                  </motion.button>
                </Link>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-black">Profile Settings</h2>
              {!editMode && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setEditMode(true)}
                  className="bg-primary hover:bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold flex items-center space-x-2"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </motion.button>
              )}
            </div>

            {editMode ? (
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email (Cannot be changed)
                  </label>
                  <input
                    type="email"
                    value={user?.email}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                  />
                </div>

                <div className="flex space-x-4">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    className="flex-1 bg-primary hover:bg-yellow-500 text-black py-3 rounded-lg font-bold"
                  >
                    Save Changes
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => {
                      setEditMode(false);
                      setFormData({ name: user?.name || '', phone: user?.phone || '' });
                    }}
                    whileHover={{ scale: 1.02 }}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-bold"
                  >
                    Cancel
                  </motion.button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Full Name</label>
                    <p className="text-lg font-bold">{user?.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Email Address</label>
                    <p className="text-lg font-bold">{user?.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Phone Number</label>
                    <p className="text-lg font-bold">{user?.phone}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">Account Type</label>
                    <p className="text-lg font-bold text-primary capitalize">{user?.role}</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;
