import { useAuthStore } from "@/hooks/useAuthStore";
import { Navigate } from "react-router";

const AuthGuard = ({ children }) => {
  const { token } = useAuthStore();
  if (!token) {
    return <Navigate to="/login" />;
  }
  return children;
};

export default AuthGuard;
