import React, { useEffect, useState } from "react";
import Datatable from "@/components/common/Datatable";
import SearchField from "@/components/common/SearchField";
import useColumnDef from "@/hooks/useColumnDef";
import Button from "@/components/custom/Button";
import GeneticLineActionModal from "@/modal/GeneticLineActionModal";
import DeleteModal from "@/modal/DeleteModal";
import { DELETE_LINE_ICON } from "@/lib/images";
import { useGetLinesList } from "@/hooks/genetic-lines/useGetLinesList";
import { useCreateLine } from "@/hooks/genetic-lines/useCreateLine";
import { useUpdateLine } from "@/hooks/genetic-lines/useUpdateLine";
import { useDeleteLine } from "@/hooks/genetic-lines/useDeleteLine";
import useSearch from "@/hooks/useSearch";
import usePagination from "@/hooks/usePagination";
import useDebounce from "@/hooks/useDebounce";
import { PAGINATION_DISPATCH_TYPES } from "@/utils/constants";

const GeneticLinesList = () => {
  const { search } = useSearch();
  const { state, dispatch } = usePagination();
  const debouncedSearch = useDebounce(search, 500);
  const { geneticLineList, isLoading, total } = useGetLinesList({
    offset: ((state.page - 1) * state.limit).toString(),
    limit: state.limit.toString(),
    search: debouncedSearch,
  });
  const [geneticLineModal, setGeneticLineModal] = useState({
    open: false,
    data: null,
  });
  const [deleteModal, setDeleteModal] = useState({ open: false, data: null });

  const handleEditClick = (row) => {
    setGeneticLineModal({ open: true, data: row });
  };
  const handleDeleteClick = (row) => {
    setDeleteModal({ open: true, data: row });
  };

  const handleClose = () => {
    setGeneticLineModal({ open: false, data: null });
    setDeleteModal({ open: false, data: null });
  };
  const { geneticLine } = useColumnDef({
    onEditClick: handleEditClick,
    onDeleteClick: handleDeleteClick,
  });
  const { createLine, isPending: isCreating } = useCreateLine();
  const { updateLine, isPending: isUpdating } = useUpdateLine();
  const { deleteLine, isPending: isDeleting } = useDeleteLine();

  const handleSubmit = async (data) => {
    if (geneticLineModal.data) {
      await updateLine({ ...data, geneticLineId: geneticLineModal.data._id });
    } else {
      await createLine(data);
    }
    handleClose();
  };

  const handleDeleteConfirm = async () => {
    if (deleteModal.data) {
      await deleteLine({ id: deleteModal.data._id });
      handleClose();
    }
  };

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
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:p-[30px] sm:p-[20px] p-[15px]">
        <div className="flex-1 max-w-[480px]">
          <SearchField />
        </div>

        <Button
          className="w-fit flex items-center gap-2"
          onClick={() => setGeneticLineModal({ open: true, data: null })}
        >
          Add New Line
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto md:p-[30px] sm:p-[20px] p-[15px] !pt-0">
        <Datatable
          data={geneticLineList}
          columns={geneticLine}
          loading={isLoading}
        />
      </div>
      {geneticLineModal.open && (
        <GeneticLineActionModal
          open={geneticLineModal.open}
          initialData={geneticLineModal.data}
          handleClose={handleClose}
          onSubmit={handleSubmit}
          isPending={isCreating || isUpdating}
        />
      )}
      {deleteModal.open && (
        <DeleteModal
          open={deleteModal.open}
          title="Delete Genetic Line"
          description="Are you sure you want to delete this genetic line?"
          icon={DELETE_LINE_ICON}
          handleClose={handleClose}
          handleConfirm={handleDeleteConfirm}
          isPending={isDeleting}
        />
      )}
    </>
  );
};

export default GeneticLinesList;
