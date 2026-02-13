import { cn } from "@/lib/utils";
import Loading from "../common/Loading";

const Button = ({
  type = "button",
  className = "",
  children,
  loader,
  ...props
}) => {
  return (
    <button
      type={type}
      className={cn(
        "bg-primary cursor-pointer flex justify-center items-center text-center text-base sm:text-lg font-semibold px-8 disabled:bg-opacity-70 text-white w-full rounded-[14px] py-3 h-[52px]",
        className,
      )}
      {...props}
    >
      {loader ? <Loading /> : <>{children}</>}
    </button>
  );
};

export default Button;
