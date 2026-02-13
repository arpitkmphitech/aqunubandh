import Datatable from "@/components/common/Datatable";
import SearchField from "@/components/common/SearchField";
import { employeeData } from "@/data/data";
import useColumnDef from "@/hooks/useColumnDef";
import useDebounce from "@/hooks/useDebounce";
import usePagination from "@/hooks/usePagination";
import useSearch from "@/hooks/useSearch";
import React, { useEffect } from "react";
import { useGetFarmList } from "@/hooks/farm/useGetFarmList";
import { PAGINATION_DISPATCH_TYPES } from "@/utils/constants";

const FarmsList = () => {
  const { search } = useSearch();
  const { state, dispatch } = usePagination();
  const debouncedSearch = useDebounce(search, 500);
  const { farmList, isLoading, total } = useGetFarmList({
    offset: ((state.page - 1) * state.limit).toString(),
    limit: state.limit.toString(),
    search: debouncedSearch,
  });

  useEffect(() => {
    dispatch({
      type: PAGINATION_DISPATCH_TYPES.RESET,
    });
  }, []);

  useEffect(() => {
    dispatch({
      type: PAGINATION_DISPATCH_TYPES.SET_TOTALRECORD,
      payload: total || 0,
    });
  }, [total, dispatch]);

  const { farm } = useColumnDef();

  return (
    <>
      <div className="md:p-[30px] sm:p-[20px] p-[15px]">
        <SearchField />
      </div>
      <div className="flex-1 overflow-y-auto md:p-[30px] sm:p-[20px] p-[15px] !pt-0">
        <Datatable data={farmList} columns={farm} loading={isLoading} />
      </div>
    </>
  );
};

export default FarmsList;
