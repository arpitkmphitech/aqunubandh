import { Navigate, useLocation } from "react-router";

const ResetPasswordGuard = ({ children }) => {
  const { state } = useLocation();
  if (!state?.email || !state?.isVerify) {
    return <Navigate to="/forgot-password" />;
  }
  return children;
};

export default ResetPasswordGuard;
