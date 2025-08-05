const API_BASE = 'http://localhost';

// Add error handling and logging
const fetchWithLogging = async (url: string, options?: RequestInit) => {
  console.log('API Request:', url, options);
  try {
    const response = await fetch(url, options);
    console.log('API Response status:', response.status);
    const data = await response.json();
    console.log('API Response data:', data);
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const api = {
  // Products API
  products: {
    getAll: (search?: string, category?: string) => {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      return fetchWithLogging(`${API_BASE}:8001/products?${params}`);
    },
    getById: (id: number) => 
      fetch(`${API_BASE}:8001/products/${id}`).then(r => r.json()),
    getCategories: () => 
      fetch(`${API_BASE}:8001/categories`).then(r => r.json())
  },

  // Cart API
  cart: {
    get: (userId: string) => 
      fetch(`${API_BASE}:8002/cart/${userId}`).then(r => r.json()),
    add: (userId: string, productId: number, quantity: number) =>
      fetch(`${API_BASE}:8002/cart/${userId}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: productId, quantity })
      }).then(r => r.json()),
    update: (userId: string, itemId: number, quantity: number) =>
      fetch(`${API_BASE}:8002/cart/${userId}/item/${itemId}?quantity=${quantity}`, {
        method: 'PUT'
      }).then(r => r.json()),
    remove: (userId: string, itemId: number) =>
      fetch(`${API_BASE}:8002/cart/${userId}/item/${itemId}`, {
        method: 'DELETE'
      }).then(r => r.json())
  },

  // Orders API
  orders: {
    getAll: (userId?: string) => {
      const params = userId ? `?user_id=${userId}` : '';
      return fetchWithLogging(`${API_BASE}:8003/orders${params}`);
    },
    create: (order: any) =>
      fetchWithLogging(`${API_BASE}:8003/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      }),
    getById: (orderId: string) =>
      fetchWithLogging(`${API_BASE}:8003/orders/${orderId}`),
    getItems: (orderId: string) =>
      fetchWithLogging(`${API_BASE}:8003/orders/${orderId}/items`),
    updateStatus: (orderId: string, status: string) =>
      fetchWithLogging(`${API_BASE}:8003/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
  },

  // Users API
  users: {
    register: (userData: any) =>
      fetch(`${API_BASE}:8004/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      }).then(r => r.json()),
    login: (credentials: any) =>
      fetch(`${API_BASE}:8004/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      }).then(r => r.json()),
    getProfile: (token: string) =>
      fetch(`${API_BASE}:8004/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      }).then(r => r.json()),
    updateProfile: (token: string, userData: any) =>
      fetch(`${API_BASE}:8004/users/me`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      }).then(r => r.json())
  }
};