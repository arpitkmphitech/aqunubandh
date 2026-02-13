import { updateFinanceData } from "@/services/finance.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { queryKeys } from "@/utils/constants";

export const useUpdateFinance = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateFinanceData,
    onSuccess: (response) => {
      if (response?.data?.list) {
        queryClient.setQueryData([queryKeys.FINANCE_LIST], response);
      }
      toast.success(response?.message || "Finance data updated successfully");
      navigate("/finance");
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  return { updateFinance: mutateAsync, isPending };
};
