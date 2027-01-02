
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback
} from "react";

const AuthContext = createContext(null);

// Decode role from JWT payload.
// This is only for frontend UI decisions.
// Backend Spring Security validates and authorizes requests.
const getRoleFromToken = (token) => {
  if (!token) return null;

  try {
    const payload = token.split(".")[1];

    if (!payload) return null;

    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const paddedBase64 = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    );

    const decodedPayload = JSON.parse(
      atob(paddedBase64)
    );

    return decodedPayload.role || null;

  } catch (error) {
    console.error("Unable to decode JWT:", error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {

  // Restore user information after page reload.
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser);
    } catch (error) {
      console.error("Unable to restore user:", error);
      return null;
    }
  });

  // Get current role from access token.
  const role =
    getRoleFromToken(localStorage.getItem("accessToken")) ||
    user?.role ||
    null;

  // Check authentication.
  const isAuthenticated = Boolean(
    user && localStorage.getItem("accessToken")
  );

  // Persist user information.
  useEffect(() => {
    if (user) {
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // Handle successful login.
  const login = useCallback((userData) => {

    const accessToken = localStorage.getItem("accessToken");

    const updatedUser = {
      ...userData,
      role:
        getRoleFromToken(accessToken) ||
        userData?.role ||
        null
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);

    return updatedUser;

  }, []);

  // Handle refreshed access and refresh tokens.
  const updateTokens = useCallback(
    (accessToken, refreshToken) => {

      if (!accessToken || !refreshToken) {
        throw new Error(
          "Both authentication tokens are required."
        );
      }

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      setUser((currentUser) => {

        if (!currentUser) return null;

        const updatedUser = {
          ...currentUser,
          role:
            getRoleFromToken(accessToken) ||
            currentUser.role ||
            null
        };

        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );

        return updatedUser;
      });
    },
    []
  );

  // Handle token refresh and logout events from Axios.
  useEffect(() => {

    const handleTokenUpdate = (event) => {

      const { accessToken, refreshToken } = event.detail || {};

      if (!accessToken || !refreshToken) {
        console.error("Invalid token update event.");
        return;
      }

      // Keep React authentication state synchronized.
      setUser((currentUser) => {

        if (!currentUser) return null;

        const updatedUser = {
          ...currentUser,
          role:
            getRoleFromToken(accessToken) ||
            currentUser.role ||
            null
        };

        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );

        return updatedUser;
      });
    };

    const handleAuthLogout = () => {
      setUser(null);
    };

    window.addEventListener(
      "auth:tokens-updated",
      handleTokenUpdate
    );

    window.addEventListener(
      "auth:logout",
      handleAuthLogout
    );

    // Remove listeners when AuthProvider unmounts.
    return () => {

      window.removeEventListener(
        "auth:tokens-updated",
        handleTokenUpdate
      );

      window.removeEventListener(
        "auth:logout",
        handleAuthLogout
      );

    };

  }, []);

  // Handle logout.
  const logout = useCallback(() => {

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    setUser(null);

  }, []);

  const value = {
    user,
    role,
    isAuthenticated,
    login,
    logout,
    updateTokens
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom authentication hook.
export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};
