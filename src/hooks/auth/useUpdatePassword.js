import { resetPassword } from "@/services/auth.service";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useNavigate } from "react-router";

export const useUpdatePassword = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      toast.success(data?.message);
      navigate("/login");
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });
  return { updatePassword: mutateAsync, isPending };
};
