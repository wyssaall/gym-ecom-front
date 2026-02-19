import { request } from './api';

export function getProducts(params = {}) {
  const search = new URLSearchParams(params).toString();
  const query = search ? `?${search}` : '';
  return request(`/api/products${query}`);
}

export function getProductById(id) {
  return request(`/api/products/${id}`);
}

export function getNewCollection() {
  return request('/api/products/newCollection');
}

export function getProductsByCategory(categoryName) {
  return request(`/api/products/category/${encodeURIComponent(categoryName)}`);
}
