import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Demo users for testing
const DEMO_USERS = [
  {
    id: 1,
    email: 'admin@probuild.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    phone: '+63 912 345 6789'
  },
  {
    id: 2,
    email: 'customer@example.com',
    password: 'customer123',
    name: 'John Doe',
    role: 'customer',
    phone: '+63 923 456 7890'
  }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('allUsers');
    return savedUsers ? JSON.parse(savedUsers) : DEMO_USERS;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('allUsers', JSON.stringify(users));
  }, [users]);

  const login = (email, password) => {
    const foundUser = users.find(
      u => u.email === email && u.password === password
    );
    
    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      return { success: true, user: userWithoutPassword };
    }
    
    return { success: false, message: 'Invalid email or password' };
  };

  const register = (userData) => {
    // Check if email already exists
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser = {
      id: users.length + 1,
      ...userData,
      role: 'customer' // New registrations are customers by default
    };

    setUsers([...users, newUser]);
    
    const { password, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    
    return { success: true, user: userWithoutPassword };
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    
    // Update in users list
    setUsers(users.map(u => u.id === updatedUser.id ? { ...u, ...updatedData } : u));
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  const isCustomer = () => {
    return user?.role === 'customer';
  };

  const getAllUsers = () => {
    return users.map(({ password, ...user }) => user);
  };

  const updateUserById = (userId, updates) => {
    setUsers(users.map(u => u.id === userId ? { ...u, ...updates } : u));
    
    // If updating current user
    if (user?.id === userId) {
      setUser({ ...user, ...updates });
    }
  };

  const deleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateUser,
        isAdmin,
        isCustomer,
        getAllUsers,
        updateUserById,
        deleteUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
