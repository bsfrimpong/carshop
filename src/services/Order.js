import { api } from './api';

// In a real implementation, these would be actual API calls
// For demonstration purposes, we'll use mock data

// Mock order data
const mockOrders = [
  {
    id: 'ORD-001',
    userId: 1,
    status: 'Delivered',
    date: '2025-04-05T12:30:00',
    items: [
      {
        productId: 1,
        name: 'Professional Drill Set',
        price: 129.99,
        quantity: 1,
        total: 129.99
      },
      {
        productId: 5,
        name: 'Heavy Duty Work Gloves',
        price: 24.99,
        quantity: 2,
        total: 49.98
      }
    ],
    shipping: {
      address: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zipCode: '12345',
      country: 'United States'
    },
    payment: {
      method: 'credit_card',
      last4: '4242'
    },
    subtotal: 179.97,
    tax: 14.40,
    shipping: 0,
    total: 194.37
  },
  {
    id: 'ORD-002',
    userId: 2,
    status: 'Processing',
    date: '2025-04-04T14:15:00',
    items: [
      {
        productId: 6,
        name: 'Cordless Circular Saw',
        price: 159.99,
        quantity: 1,
        total: 159.99
      },
      {
        productId: 8,
        name: 'Adjustable Wrench Set',
        price: 45.99,
        quantity: 1,
        total: 45.99
      },
      {
        productId: 9,
        name: 'Safety Goggles',
        price: 19.99,
        quantity: 3,
        total: 59.97
      }
    ],
    shipping: {
      address: '456 Oak Ave',
      city: 'Somewhere',
      state: 'NY',
      zipCode: '67890',
      country: 'United States'
    },
    payment: {
      method: 'credit_card',
      last4: '1234'
    },
    subtotal: 265.95,
    tax: 21.28,
    shipping: 0,
    total: 287.23
  }
];

// Get all orders for a user
export const getUserOrders = async (userId) => {
  // In a real implementation, this would be:
  // return api.get(`/users/${userId}/orders`);
  
  // Simulating API delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const userOrders = mockOrders.filter(order => order.userId === userId);
      resolve(userOrders);
    }, 500);
  });
};

// Get a single order by ID
export const getOrderById = async (orderId) => {
  // In a real implementation, this would be:
  // return api.get(`/orders/${orderId}`);
  
  // Simulating API delay
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const order = mockOrders.find(o => o.id === orderId);
      if (order) {
        resolve(order);
      } else {
        reject(new Error('Order not found'));
      }
    }, 300);
  });
};

// Create a new order
export const createOrder = async (orderData) => {
  // In a real implementation, this would be:
  // return api.post('/orders', orderData);
  
  // Simulating API delay and successful response
  return new Promise((resolve) => {
    setTimeout(() => {
      const newOrder = {
        id: `ORD-${Math.floor(Math.random() * 1000)}`,
        status: 'Processing',
        date: new Date().toISOString(),
        ...orderData
      };
      resolve(newOrder);
    }, 800);
  });
};

// Cancel an order
export const cancelOrder = async (orderId) => {
  // In a real implementation, this would be:
  // return api.post(`/orders/${orderId}/cancel`);
  
  // Simulating API delay and successful response
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const orderIndex = mockOrders.findIndex(o => o.id === orderId);
      if (orderIndex !== -1) {
        const updatedOrder = {
          ...mockOrders[orderIndex],
          status: 'Cancelled'
        };
        resolve(updatedOrder);
      } else {
        reject(new Error('Order not found'));
      }
    }, 500);
  });
};

// Get dashboard stats for admin
export const getDashboardStats = async () => {
  // In a real implementation, this would be:
  // return api.get('/admin/dashboard/stats');
  
  // Simulating API delay and mock data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        totalRevenue: 12580.65,
        totalOrders: 178,
        avgOrderValue: 70.68,
        totalCustomers: 124,
        lowStockItems: 7,
        revenueChange: 15.2,
        ordersChange: 8.7,
        customersChange: 12.4,
        salesData: [
          { month: 'Jan', revenue: 1200 },
          { month: 'Feb', revenue: 1900 },
          { month: 'Mar', revenue: 1500 },
          { month: 'Apr', revenue: 2100 },
          { month: 'May', revenue: 1800 },
          { month: 'Jun', revenue: 2400 },
        ],
        recentOrders: [
          { id: 'ORD-001', date: '2025-04-05', customer: 'John Smith', total: 125.99, status: 'Delivered' },
          { id: 'ORD-002', date: '2025-04-04', customer: 'Sarah Johnson', total: 349.50, status: 'Processing' },
          { id: 'ORD-003', date: '2025-04-03', customer: 'Mike Wilson', total: 89.99, status: 'Shipped' },
          { id: 'ORD-004', date: '2025-04-02', customer: 'Lisa Brown', total: 210.75, status: 'Delivered' },
        ]
      });
    }, 800);
  });
};

// Get monthly sales data
export const getMonthlySales = async (year) => {
  // In a real implementation, this would be:
  // return api.get(`/admin/sales/monthly?year=${year}`);
  
  // Simulating API delay and mock data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { month: 'Jan', revenue: 1200, orders: 17 },
        { month: 'Feb', revenue: 1900, orders: 28 },
        { month: 'Mar', revenue: 1500, orders: 22 },
        { month: 'Apr', revenue: 2100, orders: 31 },
        { month: 'May', revenue: 1800, orders: 26 },
        { month: 'Jun', revenue: 2400, orders: 35 },
        { month: 'Jul', revenue: 2200, orders: 32 },
        { month: 'Aug', revenue: 1700, orders: 25 },
        { month: 'Sep', revenue: 1900, orders: 27 },
        { month: 'Oct', revenue: 2300, orders: 34 },
        { month: 'Nov', revenue: 2500, orders: 36 },
        { month: 'Dec', revenue: 2800, orders: 40 },
      ]);
    }, 600);
  });
};