import { verifyOTP } from "@/services/auth.service";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useNavigate } from "react-router";

export const useVerifyForgotPasswordOtp = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: verifyOTP,
    onSuccess: (data, variables) => {
      toast.success(data?.message);
      navigate("/reset-password", {
        state: { email: variables?.email, isVerify: true },
      });
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });
  return { verifyForgotPassOtp: mutateAsync, isPending };
};
