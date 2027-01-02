
import axios from "axios";

const BASE_URL = "http://localhost:8080";

const api = axios.create({
  baseURL: BASE_URL
});

// Separate Axios instance prevents refresh requests
// from triggering the same response interceptor.
const refreshApi = axios.create({
  baseURL: BASE_URL
});

let isRefreshing = false;
let failedQueue = [];

// Process requests waiting for token refresh.
const processQueue = (error, token = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

// Request interceptor:
// Attach the latest access token to every API request.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    config.headers = config.headers || {};

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor:
// Handle expired access tokens automatically.
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // Only refresh when:
    // 1. Server returns 401.
    // 2. Original request exists.
    // 3. Request has not already been retried.
    // 4. Request is not an authentication endpoint.
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/api/auth/")
    ) {

      originalRequest._retry = true;

      originalRequest.headers = originalRequest.headers || {};

      // If another request is already refreshing the token,
      // wait for its result instead of starting another refresh.
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;

          return api(originalRequest);
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");

        if (!refreshToken) {
          throw new Error("Refresh token not found");
        }

        // Request a new access token.
        const response = await refreshApi.post(
          "/api/auth/refresh",
          {
            refreshToken
          }
        );

        const {
          accessToken,
          refreshToken: newRefreshToken
        } = response.data;

        if (!accessToken || !newRefreshToken) {
          throw new Error("Invalid token refresh response");
        }

        // Update localStorage first.
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", newRefreshToken);

        // Update React authentication state without
        // introducing a circular AuthContext import.
        window.dispatchEvent(
          new CustomEvent("auth:tokens-updated", {
            detail: {
              accessToken,
              refreshToken: newRefreshToken
            }
          })
        );

        // Release all waiting requests.
        processQueue(null, accessToken);

        // Retry the original failed request.
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        return api(originalRequest);

      } catch (refreshError) {

        // Reject all waiting requests.
        processQueue(refreshError, null);

        // Notify AuthContext that authentication has failed.
        window.dispatchEvent(
          new Event("auth:logout")
        );

        // Clear stored authentication data as a fallback.
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        // Redirect to login.
        window.location.href = "/login";

        return Promise.reject(refreshError);

      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
