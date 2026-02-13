"use client";

import React, { useEffect } from "react";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Button from "@/components/custom/Button";
import FormProvider from "@/form/FormProvider";
import TextField from "@/form/TextField";

const schema = yup.object({
  name: yup.string().trim().required("Genetic line name is required"),
});

const GeneticLineActionModal = ({
  open,
  handleClose,
  initialData,
  onSubmit,
  isPending = false,
}) => {
  const isEdit = Boolean(initialData);
  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: "" },
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    if (!open) {
      reset({ name: "" });
      return;
    }

    if (isEdit) {
      reset({ name: initialData?.name || "" });
    } else {
      reset({ name: "" });
    }
  }, [open, isEdit, initialData, reset]);

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => !isPending && !isOpen && handleClose()}
    >
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => isPending && e.preventDefault()}
        onEscapeKeyDown={(e) => isPending && e.preventDefault()}
        className="!max-w-[512px] rounded-[24px] p-0 gap-0"
      >
        <DialogTitle />
        <div className="flex flex-col w-full">
          <div className="w-full text-center">
            <p className="text-[22px] font-semibold text-black py-[20px]">
              {isEdit ? "Edit Genetic Line" : "Add Genetic Line"}
            </p>
            <div className="border-t-2 border-[#F5F5F8] w-full" />
          </div>

          <FormProvider
            methods={methods}
            onSubmit={handleSubmit(handleFormSubmit)}
            className="p-6 space-y-6"
          >
            <TextField
              name="name"
              label="Genetic Line"
              placeholder="Enter genetic line"
            />

            <div className="flex items-center justify-center gap-4 w-full pt-2">
              <Button
                type="button"
                onClick={handleClose}
                className="bg-light-white text-grey w-full"
                disabled={isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-primary text-white w-full"
                loader={isPending}
                disabled={isPending}
              >
                {isEdit ? "Save" : "Add"}
              </Button>
            </div>
          </FormProvider>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GeneticLineActionModal;
