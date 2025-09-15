import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import axios from "axios";
import apiClient from "@/components/utils/apiclient";
import { useNavigate } from "react-router-dom";
import { ENV } from "@/components/utils/config.tsx";
import Cookies from "js-cookie";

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
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${ENV.apiUrl}/auth/login`, {
        email,
        password,
      });

      if (response?.data?.token && response?.data?.user) {
        Cookies.set("cityclean_token", response.data.token, { expires: 7 });
        Cookies.set("cityclean_user", JSON.stringify(response.data.user), {
          expires: 7,
        });
        setUser(response.data.user);
        setIsLoading(false);
        return true;
      } else {
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      return false;
    }
  };

  useEffect(() => {
    const rawUser = Cookies.get("cityclean_user");
    if (rawUser) {
      try {
        const parsedUser = JSON.parse(rawUser);
        setUser(parsedUser);
      } catch (err) {
        console.error("Invalid cookie format:", err);
        Cookies.remove("cityclean_user");
      }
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
      const response = await axios.post(`${ENV.apiUrl}/auth/register`, {
        email,
        password,
        password_confirmation: password,
        phone,
        address,
        city,
      });

      setIsLoading(false);
      return response.data.success ? true : false;
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      return false;
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await apiClient.post("/logout")
      .then((response)=>{
        Cookies.remove("cityclean_token");
      Cookies.remove("cityclean_user");
      setUser(null)
      navigate("/signin");
      });
      setIsLoading(false);
      return true;
    } catch (error) {
      console.log(error)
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
