import Layout from "@/layout/main";
import { BASE_PATH } from "@/lib/config";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import Login from "@/pages/auth/Login";
import ResetPassword from "@/pages/auth/ResetPassword";
import VerifyOTP from "@/pages/auth/VerifyOTP";
import Dashboard from "@/pages/dashboard";
import EmployeeList from "@/pages/employee";
import EmployeeDetail from "@/pages/employee/EmployeeDetail";
import ErrorPage from "@/pages/error";
import FarmsList from "@/pages/farms";
import FarmDetail from "@/pages/farms/FarmDetail";
import Finance from "@/pages/finance";
import UpdatePrice from "@/pages/finance/UpdatePrice";
import GeneticLinesList from "@/pages/genetic-lines";
import { createBrowserRouter, Navigate } from "react-router";
import AuthGuard from "@/guard/AuthGuard";
import LoginGuard from "@/guard/LoginGuard";
import OtpGuard from "@/guard/OtpGuard";
import ResetPasswordGuard from "@/guard/ResetPasswordGuard";

const router = createBrowserRouter(
  [
    {
      path: "",
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Navigate to="/login" replace />,
        },
        {
          path: "/login",
          element: (
            <LoginGuard>
              <Login />
            </LoginGuard>
          ),
        },
        {
          path: "/forgot-password",
          element: (
            <LoginGuard>
              <ForgotPassword />
            </LoginGuard>
          ),
        },
        {
          path: "/verify-otp",
          element: (
            <OtpGuard>
              <VerifyOTP />
            </OtpGuard>
          ),
        },
        {
          path: "/reset-password",
          element: (
            <ResetPasswordGuard>
              <ResetPassword />
            </ResetPasswordGuard>
          ),
        },
        {
          path: "/",
          element: (
            <AuthGuard>
              <Layout />
            </AuthGuard>
          ),
          children: [
            {
              path: "/users",
              element: <EmployeeList />,
            },
            {
              path: "/users/:id",
              element: <EmployeeDetail />,
            },
            {
              path: "/farms",
              element: <FarmsList />,
            },
            {
              path: "/farms/:id",
              element: <FarmDetail />,
            },
            {
              path: "/finance",
              element: <Finance />,
            },
            {
              path: "/finance/update-price",
              element: <UpdatePrice />,
            },
            {
              path: "/genetic-lines",
              element: <GeneticLinesList />,
            },
          ],
        },
      ],
    },
  ],
  { basename: BASE_PATH },
);

export default router;
