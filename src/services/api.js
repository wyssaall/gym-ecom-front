const BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000').replace(/\/$/, '');

export function getBaseUrl() {
  return BASE_URL;
}

/** Build full URL for a product image path returned by the API (e.g. "uploads/xyz.jpg"). */
export function productImageUrl(imagePath) {
  if (!imagePath) return '';
  const path = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
  return `${BASE_URL}/${path}`;
}

export async function request(endpoint, options = {}) {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${BASE_URL}${path}`;
  let res;
  try {
    res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch (err) {
    throw new Error('Serveur inaccessible. Le backend est-il démarré sur ' + BASE_URL + ' ?');
  }
  if (!res.ok) {
    const contentType = res.headers.get('content-type');
    let message = res.statusText || 'Erreur de requête';
    if (contentType && contentType.includes('application/json')) {
      try {
        const data = await res.json();
        if (data.message) message = data.message;
      } catch (_) {}
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  const contentType = res.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    throw new Error('Réponse invalide du serveur');
  }
  return res.json();
}
