import React from "react";

const AuthWrapper = ({ image, title, description, iconWrapper, children }) => {
  return (
    <section className="min-h-dvh flex flex-col lg:flex-row p-[30px] gap-10">
      <div className="flex-1 flex flex-col justify-center relative items-center max-lg:hidden bg-[rgba(30,102,235,0.1)] rounded-[34px]">
        <div>
          <img src={image} alt="auth-image" className="max-w-[600px]" />
        </div>
      </div>
      <div className="flex-1 px-5 sm:px-5 md:px-8 lg:px-10 py-14 bg-white flex items-center justify-center gap-10">
        <div className="max-w-[520px] flex flex-col space-y-5 sm:space-y-10 w-full">
          {iconWrapper}
          <div className="sm:space-y-[4px">
            <h2 className="text-black font-semibold text-[24px] sm:text-[26px] md:text-[30px]">
              {title}
            </h2>
            <p className="sm:text-base md:text-[18px] text-sm font-normal text-grey">
              {description}
            </p>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
};

export default AuthWrapper;
