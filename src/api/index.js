const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = () => {
  const auth = localStorage.getItem('luxe-auth');
  if (auth) {
    try {
      const parsed = JSON.parse(auth);
      return parsed.token;
    } catch (error) {
      console.error('Failed to parse auth token:', error);
    }
  }
  return null;
};

// Helper function to make API calls
const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: (userData) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  login: (credentials) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  getProfile: () => apiCall('/auth/profile'),

  updateProfile: (data) => apiCall('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  changePassword: (data) => apiCall('/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
};

// Products API
export const productsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/products${queryString ? `?${queryString}` : ''}`);
  },

  getFeatured: () => apiCall('/products/featured'),

  getById: (id) => apiCall(`/products/${id}`),

  create: (productData) => apiCall('/products', {
    method: 'POST',
    body: JSON.stringify(productData),
  }),

  update: (id, productData) => apiCall(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productData),
  }),

  delete: (id) => apiCall(`/products/${id}`, {
    method: 'DELETE',
  }),

  getCategories: () => apiCall('/products/meta/categories'),

  getMetals: () => apiCall('/products/meta/metals'),
};

// Cart API
export const cartAPI = {
  get: () => apiCall('/cart'),

  add: (productId, quantity = 1) => apiCall('/cart', {
    method: 'POST',
    body: JSON.stringify({ product_id: productId, quantity }),
  }),

  update: (itemId, quantity) => apiCall(`/cart/${itemId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  }),

  remove: (itemId) => apiCall(`/cart/${itemId}`, {
    method: 'DELETE',
  }),

  clear: () => apiCall('/cart', {
    method: 'DELETE',
  }),
};

// Orders API
export const ordersAPI = {
  create: (orderData) => apiCall('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),

  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/orders${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id) => apiCall(`/orders/${id}`),

  cancel: (id) => apiCall(`/orders/${id}/cancel`, {
    method: 'PUT',
  }),

  // Admin endpoints
  admin: {
    getAll: (params = {}) => {
      const queryString = new URLSearchParams(params).toString();
      return apiCall(`/orders/admin/all${queryString ? `?${queryString}` : ''}`);
    },

    updateStatus: (id, status) => apiCall(`/orders/admin/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ order_status: status }),
    }),

    updatePaymentStatus: (id, status) => apiCall(`/orders/admin/${id}/payment`, {
      method: 'PUT',
      body: JSON.stringify({ payment_status: status }),
    }),
  },
};

// Payment API
export const paymentAPI = {
  createIntent: (amount, orderId) => apiCall('/payment/create-payment-intent', {
    method: 'POST',
    body: JSON.stringify({ amount, order_id: orderId }),
  }),

  confirm: (paymentIntentId, orderId) => apiCall('/payment/confirm-payment', {
    method: 'POST',
    body: JSON.stringify({ payment_intent_id: paymentIntentId, order_id: orderId }),
  }),
};

// Admin API
export const adminAPI = {
  getStats: () => apiCall('/admin/stats'),

  getAllUsers: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/admin/users${queryString ? `?${queryString}` : ''}`);
  },

  toggleUserStatus: (id) => apiCall(`/admin/users/${id}/toggle-status`, {
    method: 'PUT',
  }),

  getAllOrders: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/orders/admin/all${queryString ? `?${queryString}` : ''}`);
  },

  getOrderDetails: (id) => apiCall(`/orders/admin/${id}`),

  updateOrderStatus: (id, status) => apiCall(`/orders/admin/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ order_status: status }),
  }),

  updatePaymentStatus: (id, status) => apiCall(`/orders/admin/${id}/payment`, {
    method: 'PUT',
    body: JSON.stringify({ payment_status: status }),
  }),
};

export default {
  auth: authAPI,
  products: productsAPI,
  cart: cartAPI,
  orders: ordersAPI,
  payment: paymentAPI,
  admin: adminAPI,
};
