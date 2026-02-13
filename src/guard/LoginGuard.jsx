import { useAuthStore } from "@/hooks/useAuthStore";
import { Navigate } from "react-router";

const LoginGuard = ({ children }) => {
  const { token } = useAuthStore();
  if (token) {
    return <Navigate to="/users" />;
  }
  return children;
};

export default LoginGuard;
