import Button from "@/components/custom/Button";
import FormProvider from "@/form/FormProvider";
import TextField from "@/form/TextField";
import { FORGET_ICON, FORGOT_PASSWORD_IMAGE, SMS_ICON } from "@/lib/images";
import { ForgotPasswordSchema } from "@/lib/schema";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import AuthWrapper from "./AuthWrapper";
import { useForgotPassword } from "@/hooks/auth/useForgotPassword";

const ForgotPassword = () => {
  const { forgotPassword, isPending } = useForgotPassword();
  const emailInputRef = useRef(null);
  const defaultValues = { email: "" };
  const methods = useForm({
    defaultValues,
    resolver: yupResolver(ForgotPasswordSchema),
  });

  const { handleSubmit } = methods;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (emailInputRef.current) {
        const input =
          emailInputRef.current.querySelector('input[name="email"]') ||
          emailInputRef.current.querySelector('input[type="email"]') ||
          emailInputRef.current.querySelector("input");
        if (input) {
          input.focus();
        }
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const onSubmit = (values) => {
    forgotPassword(values);
  };

  return (
    <AuthWrapper
      image={FORGOT_PASSWORD_IMAGE}
      title="Forgot Password?"
      description="No worries, we'll help you reset your password"
      iconWrapper={
        <div className="size-[80px] bg-[rgba(50,99,254,0.1)] rounded-[20px] flex justify-center items-center">
          <img src={FORGET_ICON} alt="FORGET_ICON" />
        </div>
      }
    >
      <FormProvider onSubmit={handleSubmit(onSubmit)} methods={methods}>
        <div className="flex flex-col gap-6 sm:gap-10">
          <div className="space-y-5">
            <div ref={emailInputRef}>
              <TextField
                label="Email"
                prefix={<img src={SMS_ICON} />}
                name="email"
              />
            </div>
          </div>
          <div className="max-sm:pt-1">
            <Button
              className="h-[60px]"
              type="submit"
              disabled={isPending}
              loader={isPending}
            >
              Send
            </Button>
          </div>
        </div>
      </FormProvider>
    </AuthWrapper>
  );
};

export default ForgotPassword;
