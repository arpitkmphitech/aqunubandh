import { getUserList } from "@/services/user.service";
import { queryKeys } from "@/utils/constants";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetUserList = (params, enabled) => {
  const { isLoading, isPending, isFetching, data, refetch } = useQuery({
    queryKey: [queryKeys.USER_LIST, params],
    queryFn: () => getUserList(params),
    onError: (error) => {
      toast.error(error?.message);
    },
    enabled,
  });

  return {
    isLoading: isLoading || isPending || isFetching,
    userList: data?.data?.list || [],
    refetch,
    total: data?.data?.totalRecord || 0,
  };
};
