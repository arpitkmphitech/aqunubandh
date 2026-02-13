import React, { useRef, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { get } from "lodash";

const OtpField = ({ name }) => {
  const { control } = useFormContext();
  const containerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (containerRef.current) {
        const input = containerRef.current.querySelector("input");
        if (input) {
          input.focus();
        }
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <FormField
      name={name}
      control={control}
      render={({ field, formState: { errors } }) => {
        const fieldError = get(errors, name);
        return (
          <div className="space-y-[12px]">
            <FormItem>
              <FormControl>
                <div ref={containerRef}>
                  <InputOTP
                    className=""
                    maxLength={4}
                    {...field}
                    onKeyDown={(e) => {
                      if (
                        e.key === "Enter" &&
                        field.value &&
                        field.value.length === 4
                      ) {
                        e.preventDefault();
                        const form = containerRef.current?.closest("form");
                        if (form) {
                          const submitButton = form.querySelector(
                            'button[type="submit"]',
                          );
                          if (submitButton && !submitButton.disabled) {
                            submitButton.click();
                          }
                        }
                        return;
                      }

                      if (
                        !/^\d$/.test(e.key) &&
                        ![
                          "Backspace",
                          "Delete",
                          "ArrowLeft",
                          "ArrowRight",
                          "Tab",
                          "Enter",
                        ].includes(e.key)
                      ) {
                        e.preventDefault();
                      }
                    }}
                  >
                    <InputOTPGroup className="gap-x-3 w-full flex md:gap-x-[12px]">
                      <InputOTPSlot
                        className={cn(
                          " h-[58px] xl:h-[60px] shadow-none flex-1 border-none data-[active=true]:ring-1 text-lg sm:text-xl font-medium  !bg-gray-100 !rounded-[10px]",
                          fieldError?.message
                            ? "text-red-500 data-[active=true]:ring-red-500"
                            : "text-black data-[active=true]:ring-grey",
                        )}
                        index={0}
                      />
                      <InputOTPSlot
                        className={cn(
                          " h-[58px] xl:h-[60px] flex-1 border-none shadow-none data-[active=true]:ring-1 text-lg sm:text-xl font-medium !bg-gray-100  !rounded-[10px]",
                          fieldError?.message
                            ? "text-red-500 data-[active=true]:ring-red-500"
                            : "text-black data-[active=true]:ring-grey",
                        )}
                        index={1}
                      />
                      <InputOTPSlot
                        className={cn(
                          "h-[58px] xl:h-[60px] flex-1 border-none shadow-none data-[active=true]:ring-1 text-lg sm:text-xl font-medium  !bg-gray-100  !rounded-[10px]",
                          fieldError?.message
                            ? "text-red-500 data-[active=true]:ring-red-500"
                            : "text-black data-[active=true]:ring-grey",
                        )}
                        index={2}
                      />
                      <InputOTPSlot
                        className={cn(
                          "h-[58px] xl:h-[60px] flex-1 border-none shadow-none data-[active=true]:ring-1 text-lg sm:text-xl font-medium  !bg-gray-100  !rounded-[10px]",
                          fieldError?.message
                            ? "text-red-500 data-[active=true]:ring-red-500"
                            : "text-black data-[active=true]:ring-grey",
                        )}
                        index={3}
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </FormControl>
            </FormItem>
            {fieldError?.message && (
              <div className="pt-2 pl-1 text-[13px] sm:text-[15px]  font-normal text-red-500">
                {fieldError?.message}
              </div>
            )}
          </div>
        );
      }}
    />
  );
};

export default OtpField;
