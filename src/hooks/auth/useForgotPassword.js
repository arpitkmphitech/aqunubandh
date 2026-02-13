import { forgotPassword } from "@/services/auth.service";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const useForgotPassword = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: forgotPassword,
    onSuccess: (data) => {
      toast.success(data?.message);
      navigate("/verify-otp", {
        state: { email: data?.data?.email },
      });
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });
  return { forgotPassword: mutateAsync, isPending };
};
