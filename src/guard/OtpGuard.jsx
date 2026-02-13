import { Navigate, useLocation } from "react-router";

const OtpGuard = ({ children }) => {
  const { state } = useLocation();
  if (!state?.email) {
    return <Navigate to="/forgot-password" />;
  }
  return children;
};

export default OtpGuard;
