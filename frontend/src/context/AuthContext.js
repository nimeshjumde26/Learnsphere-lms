
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const AuthContext = createContext(null);

// Extract role from JWT access token
const getRoleFromToken = () => {
  const token = localStorage.getItem("accessToken");

  if (!token) {
    return null;
  }

  try {
    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    return payload.role || null;
  } catch (error) {
    console.error("Unable to decode JWT:", error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      return null;
    }

    try {
      const parsedUser = JSON.parse(savedUser);

      return {
        ...parsedUser,
        role: getRoleFromToken() || parsedUser.role || null
      };
    } catch (error) {
      console.error("Unable to load user:", error);
      return null;
    }
  });

  const isAuthenticated = Boolean(
    user && localStorage.getItem("accessToken")
  );

  const role = user?.role || null;

  // Keep user information synchronized with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // Login and update authenticated user
  const login = (userData) => {
    const updatedUser = {
      ...userData,
      role: getRoleFromToken() || userData?.role || null
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);

    return updatedUser;
  };

  // Logout and clear authentication data
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access authentication context
export const useAuth = () => {
  return useContext(AuthContext);
};
