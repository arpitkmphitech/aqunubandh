import { getGeneticLineList } from "@/services/genetic-lines.service";
import { queryKeys } from "@/utils/constants";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetLinesList = (params, enabled) => {
  const { isLoading, isPending, isFetching, data, refetch } = useQuery({
    queryKey: [queryKeys.GENETIC_LINE_LIST, params],
    queryFn: () => getGeneticLineList(params),
    onError: (error) => {
      toast.error(error?.message);
    },
    enabled,
  });

  return {
    isLoading: isLoading || isPending || isFetching,
    geneticLineList: data?.data?.list || [],
    refetch,
    total: data?.data?.totalRecord || 0,
  };
};
