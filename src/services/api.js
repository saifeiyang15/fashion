// API 基础配置
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// 通用请求函数
const request = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const config = { ...defaultOptions, ...options };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

// 用户相关 API
export const userAPI = {
  // 登录或注册
  login: (userData) => request('/users/login', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  // 获取用户信息
  getUser: (userId) => request(`/users/${userId}`),

  // 更新用户信息
  updateUser: (userId, userData) => request(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  }),

  // 登出
  logout: () => request('/users/logout', {
    method: 'POST',
  }),
};

// 服装相关 API
export const outfitAPI = {
  // 获取所有服装
  getAll: (style) => request(`/outfits${style ? `?style=${style}` : ''}`),

  // 获取单个服装
  getById: (id) => request(`/outfits/${id}`),

  // 按风格获取服装
  getByStyle: (style) => request(`/outfits/style/${style}`),
};

// 宠物相关 API
export const petAPI = {
  // 获取所有宠物
  getAll: (type) => request(`/pets${type && type !== 'all' ? `?type=${type}` : ''}`),

  // 获取单个宠物
  getById: (id) => request(`/pets/${id}`),

  // 按类型获取宠物
  getByType: (type) => request(`/pets/type/${type}`),
};

// 宠物商品相关 API
export const productAPI = {
  // 获取所有商品
  getAll: (category) => request(`/products${category ? `?category=${category}` : ''}`),

  // 获取单个商品
  getById: (id) => request(`/products/${id}`),

  // 按分类获取商品
  getByCategory: (category) => request(`/products/category/${category}`),
};

// 试穿历史相关 API
export const historyAPI = {
  // 添加试穿记录
  add: (userId, outfitId) => request('/history', {
    method: 'POST',
    body: JSON.stringify({ userId, outfitId }),
  }),

  // 获取用户的试穿历史
  getByUser: (userId, limit = 10) => request(`/history/user/${userId}?limit=${limit}`),

  // 删除试穿记录
  delete: (id) => request(`/history/${id}`, {
    method: 'DELETE',
  }),

  // 清空所有试穿历史
  clearAll: (userId) => request(`/history/user/${userId}/all`, {
    method: 'DELETE',
  }),
};

// 收藏相关 API
export const favoriteAPI = {
  // 添加收藏
  add: (userId, itemType, itemId) => request('/favorites', {
    method: 'POST',
    body: JSON.stringify({ userId, itemType, itemId }),
  }),

  // 获取用户的收藏列表
  getByUser: (userId, itemType) => 
    request(`/favorites/user/${userId}${itemType ? `?itemType=${itemType}` : ''}`),

  // 检查是否已收藏
  check: (userId, itemType, itemId) => 
    request(`/favorites/check?userId=${userId}&itemType=${itemType}&itemId=${itemId}`),

  // 删除收藏
  delete: (id) => request(`/favorites/${id}`, {
    method: 'DELETE',
  }),

  // 取消收藏
  unfavorite: (userId, itemType, itemId) => request('/favorites/unfavorite', {
    method: 'DELETE',
    body: JSON.stringify({ userId, itemType, itemId }),
  }),
};

// 购物车相关 API
export const cartAPI = {
  // 添加到购物车
  add: (userId, productId, quantity = 1) => request('/cart', {
    method: 'POST',
    body: JSON.stringify({ userId, productId, quantity }),
  }),

  // 获取用户的购物车
  getByUser: (userId) => request(`/cart/user/${userId}`),

  // 更新购物车商品数量
  updateQuantity: (id, quantity) => request(`/cart/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  }),

  // 删除购物车商品
  delete: (id) => request(`/cart/${id}`, {
    method: 'DELETE',
  }),

  // 清空购物车
  clearAll: (userId) => request(`/cart/user/${userId}/all`, {
    method: 'DELETE',
  }),
};

export default {
  user: userAPI,
  outfit: outfitAPI,
  pet: petAPI,
  product: productAPI,
  history: historyAPI,
  favorite: favoriteAPI,
  cart: cartAPI,
};
