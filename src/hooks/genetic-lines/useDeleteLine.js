import { deleteGeneticLine } from "@/services/genetic-lines.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/utils/constants";
import { PAGINATION_DISPATCH_TYPES } from "@/utils/constants";
import usePagination from "@/hooks/usePagination";

export const useDeleteLine = () => {
  const queryClient = useQueryClient();
  const { state, dispatch } = usePagination();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: ({ id }) => deleteGeneticLine(id),
    onSuccess: (data, variables) => {
      toast.success(data?.message);
      const queryKey = [queryKeys.GENETIC_LINE_LIST];
      const queries = queryClient
        .getQueryCache()
        .findAll({ queryKey, exact: false });

      queries.forEach((query) => {
        queryClient.setQueryData(query.queryKey, (oldData) => {
          if (!oldData) return oldData;
          const currentPage = Number(state?.page);
          const totalPages = Math.ceil(
            oldData?.data?.totalRecord / state?.limit,
          );
          if (currentPage === totalPages) {
            const newList = (oldData?.data?.list || []).filter(
              (item) => item?._id !== variables?.id,
            );
            const newTotal = (oldData?.data?.totalRecord || 0) - 1;

            if (currentPage > 1 && newList.length === 0) {
              dispatch({
                type: PAGINATION_DISPATCH_TYPES.SET_PAGE,
                payload: currentPage - 1,
              });
            }
            return {
              ...oldData,
              data: { list: newList, totalRecord: newTotal },
            };
          } else {
            queryClient.invalidateQueries({ queryKey: query.queryKey });
            return oldData;
          }
        });
      });
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  return { deleteLine: mutateAsync, isPending };
};
