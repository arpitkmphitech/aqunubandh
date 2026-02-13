import { getFarmDetails } from "@/services/farm.service";
import { queryKeys } from "@/utils/constants";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetFarmDetails = (id) => {
  const { isLoading, isPending, isFetching, data, refetch, isError, error } =
    useQuery({
      queryKey: [queryKeys.FARM_DETAILS, id],
      queryFn: () => getFarmDetails(id),
      onError: (error) => {
        toast.error(error?.message);
      },
      enabled: !!id,
    });

  if (isError) {
    toast.error(error?.message);
  }

  return {
    isLoading: isLoading || isPending || isFetching,
    farmDetails: data?.data || {},
    refetch,
    isError,
  };
};
