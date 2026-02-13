// API Configuration utility
import axios from 'axios';

/**
 * Returns API base URL (without resource path)
 */
export const getApiBaseUrl = () => {
  const apiUrl = 'http://103.180.237.120:8080';
  console.log('API Base URL:', apiUrl);
  return apiUrl;
};

// Create axios instance
export const apiClient = axios.create({
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    config.baseURL = getApiBaseUrl();

    // Prevent page refresh on 4xx errors
    config.validateStatus = function (status) {
      return status < 500;
    };

    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    try {
      if (error.response) {
        console.error(
          'API Error:',
          error.response.status,
          error.response.data
        );
      } else if (error.request) {
        console.error('Network Error:', error.request);
      } else {
        console.error('Error:', error.message);
      }
    } catch (e) {
      console.error('Error in interceptor:', e);
    }

    return Promise.reject(error);
  }
);
