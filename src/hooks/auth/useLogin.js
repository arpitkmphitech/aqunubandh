import { login } from "@/services/auth.service";
import { useAuthStore } from "@/hooks/useAuthStore";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const useLogin = () => {
  const navigate = useNavigate();
  const { setToken } = useAuthStore();
  const { mutateAsync, isPending, data } = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      toast.success(data?.message);
      const responseData = data?.data;
      if (responseData?.token) {
        setToken(responseData.token);
        navigate("/users");
      }
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });
  return { login: mutateAsync, isPending, userData: data?.data };
};
