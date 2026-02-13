import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup";
import { LoginSchema } from "@/lib/schema";
import { LOCK_ICON, LOGIN_ICON, LOGIN_IMAGE, SMS_ICON } from "@/lib/images";
import FormProvider from "@/form/FormProvider";
import TextField from "@/form/TextField";
import PasswordField from "@/form/PasswordField";
import Button from "@/components/custom/Button";
import AuthWrapper from "./AuthWrapper";
import { useLogin } from "@/hooks/auth/useLogin";
import md5 from "md5";

const Login = () => {
  const { login, isPending } = useLogin();
  const defaultValues = { email: "", password: "" };
  const methods = useForm({
    defaultValues,
    resolver: yupResolver(LoginSchema),
  });

  const { handleSubmit } = methods;

  const onSubmit = (values) => {
    login({ email: values.email, password: md5(values.password) });
  };

  return (
    <AuthWrapper
      image={LOGIN_IMAGE}
      title="Welcome Back!"
      description="Please sign in to continue"
      iconWrapper={
        <div className="size-[100px] bg-primary rounded-[20px] flex justify-center items-center p-3">
          <img src={LOGIN_ICON} alt="icon" />
        </div>
      }
    >
      <FormProvider onSubmit={handleSubmit(onSubmit)} methods={methods}>
        <div className="flex flex-col gap-6 sm:gap-10">
          <div className="space-y-5">
            <div>
              <TextField
                label="Email"
                prefix={<img src={SMS_ICON} />}
                name="email"
              />
            </div>
            <div className="space-y-[10px]">
              <PasswordField
                label="Password"
                prefix={<img src={LOCK_ICON} />}
                name="password"
              />
              <div className="flex justify-end">
                <Link
                  to={"/forgot-password"}
                  className="block w-max text-base  font-medium text-black text-end"
                >
                  Forgot Password ?
                </Link>
              </div>
            </div>
          </div>
          <div>
            <Button
              type="submit"
              className="h-[60px]"
              disabled={isPending}
              loader={isPending}
            >
              Sign In
            </Button>
          </div>
        </div>
      </FormProvider>
    </AuthWrapper>
  );
};

export default Login;
