import Button from "@/components/custom/Button";
import FormProvider from "@/form/FormProvider";
import OtpField from "@/form/OTPField";
import { VERIFY_OTP_ICON, VERIFY_OTP_IMAGE } from "@/lib/images";
import { OTPSchema } from "@/lib/schema";
import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import AuthWrapper from "./AuthWrapper";
import { useForgotPassword } from "@/hooks/auth/useForgotPassword";
import { useVerifyForgotPasswordOtp } from "@/hooks/auth/useVerifyForgotPasswordOtp";
import { useLocation } from "react-router";

const VerifyOTP = () => {
  const { verifyForgotPassOtp, isPending } = useVerifyForgotPasswordOtp();
  const { forgotPassword, isPending: isForgotPasswordPending } =
    useForgotPassword();
  const { email } = useLocation().state;

  const defaultValues = { otp: "" };

  const methods = useForm({
    defaultValues,
    resolver: yupResolver(OTPSchema),
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = (values) => {
    verifyForgotPassOtp({ ...values, email });
  };

  const handleResend = () => {
    forgotPassword({ email }, { onSuccess: () => reset() });
  };

  return (
    <AuthWrapper
      image={VERIFY_OTP_IMAGE}
      title="Authentication"
      description="Enter the verification code sent to your phone number"
      iconWrapper={
        <div className="size-[80px] bg-[rgba(50,99,254,0.1)] rounded-[20px] flex justify-center items-center">
          <img src={VERIFY_OTP_ICON} alt="FORGET_ICON" />
        </div>
      }
    >
      <FormProvider onSubmit={handleSubmit(onSubmit)} methods={methods}>
        <div className="flex flex-col gap-6 sm:gap-10">
          <div className="space-y-5">
            <div className="w-full">
              <OtpField name="otp" />
            </div>
            <p className="text-grey text-base font-normal text-center mt-6">
              Didn’t receive the code ?{" "}
              <span
                className="text-primary font-normal cursor-pointer"
                onClick={handleResend}
                disabled={isForgotPasswordPending}
              >
                Resend
              </span>
            </p>
          </div>
          <div>
            <Button
              className="h-[60px]"
              type="submit"
              disabled={isPending || isForgotPasswordPending}
              loader={isPending}
            >
              Verify
            </Button>
          </div>
        </div>
      </FormProvider>
    </AuthWrapper>
  );
};

export default VerifyOTP;
