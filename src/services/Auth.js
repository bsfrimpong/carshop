import { api } from './api';

// Mock user data for demo purposes
const mockUsers = [
  {
    id: 1,
    name: 'John Admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    id: 2,
    name: 'Jane Customer',
    email: 'user@example.com',
    password: 'user123',
    role: 'customer'
  }
];

// In a real application, these functions would call your backend API
// For this demo, we're using mock data and localStorage

// Login a user
export const loginUser = async (email, password) => {
  // In a real implementation, this would be:
  // const response = await api.post('/auth/login', { email, password });
  // localStorage.setItem('token', response.token);
  // return response.user;
  
  // Mock implementation
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(
        (u) => u.email === email && u.password === password
      );
      
      if (user) {
        // Create a copy without the password
        const { password, ...userWithoutPassword } = user;
        
        // In a real app, the API would return a JWT token
        const token = `mock-jwt-token-${user.id}`;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        
        resolve(userWithoutPassword);
      } else {
        reject(new Error('Invalid email or password'));
      }
    }, 500);
  });
};

// Register a new user
export const registerUser = async (userData) => {
  // In a real implementation, this would be:
  // const response = await api.post('/auth/register', userData);
  // localStorage.setItem('token', response.token);
  // return response.user;
  
  // Mock implementation
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check if user with this email already exists
      const existingUser = mockUsers.find((u) => u.email === userData.email);
      
      if (existingUser) {
        reject(new Error('Email already in use'));
        return;
      }
      
      // Create new user
      const newUser = {
        id: mockUsers.length + 1,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: 'customer' // By default, new users are customers
      };
      
      // In a real app, the user would be added to the database
      // Here we're just simulating it
      mockUsers.push(newUser);
      
      // Create a copy without the password
      const { password, ...userWithoutPassword } = newUser;
      
      // In a real app, the API would return a JWT token
      const token = `mock-jwt-token-${newUser.id}`;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      
      resolve(userWithoutPassword);
    }, 800);
  });
};

// Logout a user
export const logoutUser = async () => {
  // In a real implementation, this might be:
  // await api.post('/auth/logout');
  // localStorage.removeItem('token');
  
  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      resolve(true);
    }, 300);
  });
};

// Get the current user
export const getCurrentUser = async () => {
  // In a real implementation, this would be:
  // return api.get('/auth/me');
  
  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      const userJson = localStorage.getItem('user');
      if (userJson) {
        resolve(JSON.parse(userJson));
      } else {
        resolve(null);
      }
    }, 300);
  });
};

// Check if user is logged in
export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

// Update user profile
export const updateUserProfile = async (userData) => {
  // In a real implementation, this would be:
  // return api.put('/auth/profile', userData);
  
  // Mock implementation
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const currentUserJson = localStorage.getItem('user');
      
      if (!currentUserJson) {
        reject(new Error('User not authenticated'));
        return;
      }
      
      const currentUser = JSON.parse(currentUserJson);
      
      // Update user data
      const updatedUser = {
        ...currentUser,
        ...userData
      };
      
      // In a real app, this would update the user in the database
      
      // Update local storage
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      resolve(updatedUser);
    }, 500);
  });
};

// Change password
export const changePassword = async (currentPassword, newPassword) => {
  // In a real implementation, this would be:
  // return api.put('/auth/password', { currentPassword, newPassword });
  
  // Mock implementation
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const currentUserJson = localStorage.getItem('user');
      
      if (!currentUserJson) {
        reject(new Error('User not authenticated'));
        return;
      }
      
      const currentUser = JSON.parse(currentUserJson);
      const user = mockUsers.find((u) => u.id === currentUser.id);
      
      if (!user || user.password !== currentPassword) {
        reject(new Error('Current password is incorrect'));
        return;
      }
      
      // Update password in mock database
      user.password = newPassword;
      
      resolve({ success: true });
    }, 500);
  });
};

// Request password reset
export const requestPasswordReset = async (email) => {
  // In a real implementation, this would be:
  // return api.post('/auth/forgot-password', { email });
  
  // Mock implementation
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find((u) => u.email === email);
      
      if (user) {
        resolve({ success: true, message: 'Password reset email sent' });
      } else {
        reject(new Error('User not found'));
      }
    }, 500);
  });
};