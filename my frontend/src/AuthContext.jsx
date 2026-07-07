import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./api/axios";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  // =========================
  // Register
  // =========================
  const register = async (fullName, email, password) => {
    try {
      await API.post("/auth/register", {
        fullName,
        email,
        password,
      });

      alert("Registration Successful");

      navigate("/login");

      return true;
    } catch (error) {
      console.error(error);

      alert(error.response?.data || "Registration Failed");

      return false;
    }
  };

  // =========================
  // Login
  // =========================
  const login = async (email, password) => {
    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      console.log("Login Response:", response.data);

      // Save JWT Token
      localStorage.setItem("token", response.data.token);

      // Save Current User
      const currentUser = {
        fullName: response.data.fullName,
        role: response.data.role,
        email: email,
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
      );

      setUser(currentUser);

      navigate("/dashboard");

      return true;
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Invalid Email or Password"
      );

      return false;
    }
  };

  // =========================
  // Logout
  // =========================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");

    setUser(null);

    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;