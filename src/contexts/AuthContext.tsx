import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import axios from "axios";
import apiClient from "@/components/utils/apiclient";
import {useNavigate } from "react-router-dom";
import { ENV } from "@/components/utils/config.tsx";
interface User {
  id: number;
  email: string;
  phone: number;
  address: string;
  city: string;
  is_verified: boolean;
  role: "admin" | "citizen" | "collector";
  status: boolean;
  otp: number | null;
  created_at: Date;
  updated_at: Date;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (
    email: string,
    password: string,
    address: string,
    city: string,
    phone: number
  ) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Initialize state from localStorage if available
    const storedUser = localStorage.getItem("cityclean_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${ENV.apiUrl}/auth/login`,
        {
          email,
          password,
        }
      );
      if (response) {
        localStorage.setItem("cityclean_token", response.data.token);
        localStorage.setItem(
          "cityclean_user",
          JSON.stringify(response.data.user)
        );
        setUser(response.data.user);
        setIsLoading(false);
        return true;
      } else {
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
      return false;
    }
  };

  // ✅ Restore user if localStorage has it (runs once on mount)
  useEffect(() => {
    const storedUser = localStorage.getItem("cityclean_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const signup = async (
    email: string,
    password: string,
    address: string,
    city: string,
    phone: number
  ): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${ENV.apiUrl}/auth/register`,
        {
          email,
          password,
          password_confirmation: password,
          phone,
          address,
          city,
        }
      );
      setIsLoading(false);
      return response.data.success ? true : false;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const logout = async () => {
    setIsLoading(true);
     try {
      await apiClient.post("/logout")
      .then((response)=>{
        setUser(null);
        localStorage.removeItem("cityclean_token");
        localStorage.removeItem("cityclean_user");
        navigate("/signin");   
      })
      .catch((error)=>{
        console.error(error)
      });
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;
