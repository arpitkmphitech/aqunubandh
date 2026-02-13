import Button from "@/components/custom/Button";
import FormProvider from "@/form/FormProvider";
import PasswordField from "@/form/PasswordField";
import {
  LOCK_ICON,
  RESET_PASSWORD_ICON,
  RESET_PASSWORD_IMAGE,
} from "@/lib/images";
import { ResetPasswordSchema } from "@/lib/schema";
import SuccessModal from "@/modal/SuccessModal";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import AuthWrapper from "./AuthWrapper";
import { useUpdatePassword } from "@/hooks/auth/useUpdatePassword";
import { useLocation } from "react-router";
import md5 from "md5";

const ResetPassword = () => {
  const { email } = useLocation().state;
  const { updatePassword, isPending } = useUpdatePassword();
  const [open, setOpen] = useState(false);

  const defualtValues = {
    new_password: "",
    confirm_password: "",
  };
  const methods = useForm({
    defualtValues,
    resolver: yupResolver(ResetPasswordSchema),
  });

  const { handleSubmit } = methods;

  const onSubmit = async (values) => {
    await updatePassword({
      email,
      newPassword: md5(values.new_password),
    });
    handleModal();
  };

  const handleModal = () => {
    setOpen(!open);
  };

  return (
    <>
      <AuthWrapper
        image={RESET_PASSWORD_IMAGE}
        title="Reset Password"
        description="Create a new password for your account. Make sure it’s strong and easy to remember"
        iconWrapper={
          <div className="size-[80px] bg-[rgba(50,99,254,0.1)] rounded-[20px] flex justify-center items-center">
            <img src={RESET_PASSWORD_ICON} alt="FORGET_ICON" />
          </div>
        }
      >
        <FormProvider onSubmit={handleSubmit(onSubmit)} methods={methods}>
          <div className="flex flex-col gap-6 sm:gap-10">
            <div className="space-y-5">
              <div>
                <PasswordField
                  label="New Password"
                  prefix={<img src={LOCK_ICON} />}
                  name="new_password"
                />
              </div>
              <div>
                <PasswordField
                  label="Confirm Password"
                  prefix={<img src={LOCK_ICON} />}
                  name="confirm_password"
                />
              </div>
            </div>
            <div>
              <Button
                className="h-[60px]"
                type="submit"
                disabled={isPending}
                loader={isPending}
              >
                Update
              </Button>
            </div>
          </div>
        </FormProvider>
      </AuthWrapper>
      {open && <SuccessModal open={open} handleClose={handleModal} />}
    </>
  );
};

export default ResetPassword;
