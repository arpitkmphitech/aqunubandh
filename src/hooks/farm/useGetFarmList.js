import { getFarmList } from "@/services/farm.service";
import { queryKeys } from "@/utils/constants";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetFarmList = (params, enabled) => {
  const { isLoading, isPending, isFetching, data, refetch } = useQuery({
    queryKey: [queryKeys.FARM_LIST, params],
    queryFn: () => getFarmList(params),
    onError: (error) => {
      toast.error(error?.message);
    },
    enabled,
  });

  return {
    isLoading: isLoading || isPending || isFetching,
    farmList: data?.data?.list || [],
    refetch,
    total: data?.data?.totalRecord || 0,
  };
};
