const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }
  return payload;
}

export const api = {
  getHealth: () => request('/health'),
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products${query ? `?${query}` : ''}`);
  },
  createProduct: (data) =>
    request('/products', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  getProjects: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/projects${query ? `?${query}` : ''}`);
  },
  getDownloads: () => request('/downloads'),
  trackDownload: (id) => request(`/downloads/${id}/track`, { method: 'POST' }),
  getInquiries: () => request('/inquiries'),
  submitInquiry: (data) =>
    request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateInquiryStatus: (id, status) =>
    request(`/inquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    })
};
