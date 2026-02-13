import React, { useEffect, useMemo } from "react";
import { breadCrumbItems, formatLabel } from "./helper";
import Button from "@/components/custom/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import FormProvider from "@/form/FormProvider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useLocation, useNavigate } from "react-router";
import { COIN_ICON } from "@/lib/images";
import TextField from "@/form/TextField";
import * as yup from "yup";
import BreadCrumbs from "@/components/common/BreadCrumbs";
import { useUpdateFinance } from "@/hooks/finance/useUpdateFinance";

const UpdatePrice = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const financeList = state?.financeList || [];
  const { updateFinance, isPending } = useUpdateFinance();

  const updatePriceSchema = useMemo(() => {
    return yup.object(
      financeList.reduce((acc, item) => {
        acc[item._id] = yup
          .string()
          .trim()
          .required("Please enter value")
          .test("is-number", "Please enter a valid number", (value) => {
            if (!value) return true;
            return !isNaN(parseFloat(value)) && isFinite(value);
          });
        return acc;
      }, {}),
    );
  }, [financeList]);

  const defaultValue = useMemo(() => {
    return financeList.reduce((acc, item) => {
      acc[item._id] = item.price?.toString() || "0";
      return acc;
    }, {});
  }, [financeList]);

  const methods = useForm({
    defaultValues: defaultValue,
    resolver: yupResolver(updatePriceSchema),
  });

  const { handleSubmit } = methods;

  const onSubmit = (values) => {
    const financePrice = financeList.map((item) => ({
      financeId: item._id,
      price: parseFloat(values[item._id]) || 0,
    }));

    updateFinance({ financePrice });
  };

  useEffect(() => {
    if (!financeList || financeList.length === 0) {
      navigate("/finance");
      return;
    }

    financeList.forEach((item) => {
      methods.setValue(item._id, item.price?.toString() || "0");
    });
  }, [financeList, methods, navigate]);

  return (
    <div className="md:p-[30px] sm:p-[20px] p-[15px] flex-1 flex flex-col overflow-hidden">
      <BreadCrumbs items={breadCrumbItems} className="mb-[30px]" />
      <FormProvider
        onSubmit={handleSubmit(onSubmit)}
        methods={methods}
        className="flex-1 flex flex-col overflow-hidden"
      >
        <div className="bg-white rounded-3xl overflow-hidden flex-1 flex flex-col gap-[40px]">
          <div className="md:px-[39px] sm:px-[29px] px-[19px] pt-[30px]">
            <h2 className="text-2xl md:text-[28px] font-bold text-primary">
              Update Price
            </h2>
            <div className="border-t-2 border-dashed border-light-grey mt-[30px] opacity-40" />
          </div>
          <div className="flex-1 overflow-hidden flex flex-col h-full">
            <ScrollArea
              className={cn(
                "flex-1 overflow-auto h-full md:p-[40px] sm:p-[30px] p-[20px] !pt-0",
              )}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] px-[1px]">
                {financeList.map((item) => (
                  <TextField
                    key={item._id}
                    name={item._id}
                    label={formatLabel(item)}
                    prefix={<img src={COIN_ICON} alt="coin" />}
                    numeric
                  />
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
        <Button
          type="submit"
          className="max-w-[220px] md:mt-[50px] sm:mt-[30px] mt-[20px] mb-[15px] md:mb-[20px]"
          disabled={isPending}
          loader={isPending}
        >
          Update
        </Button>
      </FormProvider>
    </div>
  );
};

export default UpdatePrice;
