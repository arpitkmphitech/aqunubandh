import { updateGeneticLine } from "@/services/genetic-lines.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/utils/constants";

export const useUpdateLine = () => {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateGeneticLine,
    onSuccess: (data, variables) => {
      toast.success(data?.message);
      const queryKey = [queryKeys.GENETIC_LINE_LIST];
      const queries = queryClient
        .getQueryCache()
        .findAll({ queryKey, exact: false });
      queries.forEach((query) => {
        queryClient.setQueryData(query.queryKey, (oldData) => {
          const currentData = oldData?.data?.list || [];
          const newData = currentData.map((item) => {
            if (item?._id === variables?.geneticLineId) {
              return data?.data;
            }
            return item;
          });
          return { ...oldData, data: { ...oldData?.data, list: newData } };
        });
      });
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  return { updateLine: mutateAsync, isPending };
};
