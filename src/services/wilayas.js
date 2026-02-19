import { request } from './api';

export function getWilayas() {
  return request('/api/wilayas');
}
