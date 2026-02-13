import { getFinanceList } from "@/services/finance.service";
import { queryKeys } from "@/utils/constants";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetFinanceList = () => {
  const { isLoading, isPending, isFetching, data, refetch } = useQuery({
    queryKey: [queryKeys.FINANCE_LIST],
    queryFn: getFinanceList,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  return {
    isLoading: isLoading || isPending || isFetching,
    financeList: data?.data?.list || [],
    refetch,
  };
};
