import { getUserDetails } from "@/services/user.service";
import { queryKeys } from "@/utils/constants";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetUserDetails = (id) => {
  const { isLoading, isPending, isFetching, data, refetch, isError, error } =
    useQuery({
      queryKey: [queryKeys.USER_DETAILS, id],
      queryFn: () => getUserDetails(id),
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
    userDetails: data?.data || {},
    refetch,
    isError,
  };
};
