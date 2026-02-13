import Datatable from "@/components/common/Datatable";
import SearchField from "@/components/common/SearchField";
import useColumnDef from "@/hooks/useColumnDef";
import useDebounce from "@/hooks/useDebounce";
import usePagination from "@/hooks/usePagination";
import { useGetUserList } from "@/hooks/users/useGetUserList";
import useSearch from "@/hooks/useSearch";
import { PAGINATION_DISPATCH_TYPES } from "@/utils/constants";
import React, { useEffect } from "react";

const EmployeeList = () => {
  const { search } = useSearch();
  const { state, dispatch } = usePagination();
  const debouncedSearch = useDebounce(search, 500);
  const { userList, isLoading, total } = useGetUserList({
    offset: ((state.page - 1) * state.limit).toString(),
    limit: state.limit.toString(),
    search: debouncedSearch,
  });

  const { employee } = useColumnDef();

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

  return (
    <>
      <div className="md:p-[30px] sm:p-[20px] p-[15px]">
        <SearchField />
      </div>
      <div className="flex-1 overflow-y-auto md:p-[30px] sm:p-[20px] p-[15px] !pt-0">
        <Datatable data={userList} columns={employee} loading={isLoading} />
      </div>
    </>
  );
};

export default EmployeeList;
