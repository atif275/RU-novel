const API_HOST = `${window.location.protocol}//${window.location.hostname}:5001`;

export function fixImageUrl(url) {
  if (!url) return url;
  return url.replace('http://localhost:5001', API_HOST);
}

export default API_HOST;
