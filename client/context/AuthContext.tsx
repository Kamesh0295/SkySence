import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("skySenseUser");
    const storedToken = localStorage.getItem("skySenseToken");

    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse stored user:", error);
        localStorage.removeItem("skySenseUser");
        localStorage.removeItem("skySenseToken");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Mock login - replace with real API
      await new Promise((resolve) => setTimeout(resolve, 500));

      const mockUser: User = {
        id: "user_123",
        name: email.split("@")[0],
        email,
      };

      const mockToken = "jwt_token_" + Date.now();

      localStorage.setItem("skySenseUser", JSON.stringify(mockUser));
      localStorage.setItem("skySenseToken", mockToken);

      setUser(mockUser);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      // Mock signup - replace with real API
      await new Promise((resolve) => setTimeout(resolve, 500));

      const mockUser: User = {
        id: "user_" + Date.now(),
        name,
        email,
      };

      const mockToken = "jwt_token_" + Date.now();

      localStorage.setItem("skySenseUser", JSON.stringify(mockUser));
      localStorage.setItem("skySenseToken", mockToken);

      setUser(mockUser);
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("skySenseUser");
    localStorage.removeItem("skySenseToken");
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
