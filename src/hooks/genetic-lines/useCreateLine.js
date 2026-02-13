import { createGeneticLine } from "@/services/genetic-lines.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/utils/constants";
import { PAGINATION_DISPATCH_TYPES } from "@/utils/constants";
import usePagination from "@/hooks/usePagination";

export const useCreateLine = () => {
  const queryClient = useQueryClient();
  const { state, dispatch } = usePagination();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data) => createGeneticLine(data),
    onSuccess: (data) => {
      toast.success(data?.message);

      const queryKey = [queryKeys.GENETIC_LINE_LIST];
      const queries = queryClient
        .getQueryCache()
        .findAll({ queryKey, exact: false });
      queries.forEach((query) => {
        queryClient.setQueryData(query.queryKey, (oldData) => {
          const currentData = oldData?.data?.list || [];
          if (state.page === 1) {
            const newData = [
              data?.data,
              ...(currentData.length >= state?.limit
                ? currentData.slice(0, -1)
                : currentData),
            ];
            return {
              ...oldData,
              data: {
                ...oldData?.data,
                list: newData,
                totalRecord: oldData?.data?.totalRecord + 1,
              },
            };
          } else {
            dispatch({
              type: PAGINATION_DISPATCH_TYPES.SET_PAGE,
              payload: 1,
            });
          }
        });
      });
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  return { createLine: mutateAsync, isPending };
};
