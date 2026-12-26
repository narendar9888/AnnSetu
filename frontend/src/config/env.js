export const ENV = {
  APP_NAME: 'AnnSetu',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  SOCKET_URL: import.meta.env.VITE_SOCKET_URL || '',
  GOOGLE_MAPS_API_KEY: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  USE_MOCK_BACKEND: import.meta.env.VITE_USE_MOCK_BACKEND !== 'false',
};
