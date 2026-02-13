import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { LOGO_IMAGE } from "@/lib/images";
import SignOutModal from "@/modal/SignOutModal";
import React, { useState } from "react";
import SideMenu from "./SideMenu";
import { useNavigate } from "react-router";

const Sidebar = ({ isSidebar, setIsSidebar }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleSignOut = () => {
    setOpen(!open);
  };

  return (
    <>
      <div className="min-w-[250px] xl:min-w-[250px] border-r border-white hidden lg:flex flex-col h-dvh bg-white overflow-hidden ">
        <div className="flex justify-center items-center py-[24px] px-[38px] relative">
          <div
            className="w-[175px] h-auto cursor-pointer"
            onClick={() => navigate("/users")}
          >
            <img
              src={LOGO_IMAGE}
              alt="LOGO"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-[1px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(126, 128, 140, 0) 0%, rgba(126, 128, 140, 0.3) 45%, rgba(126, 128, 140, 0) 100%)",
            }}
          ></div>
        </div>
        <div className="flex flex-col justify-between h-full py-7">
          <SideMenu handleSignOut={handleSignOut} />
        </div>
      </div>
      <Sheet open={isSidebar} onOpenChange={(e) => setIsSidebar(e)}>
        <SheetContent
          onOpenAutoFocus={(e) => e.preventDefault()}
          closeIcon={false}
          className="w-[300px] bg-white h-dvh p-0 pb-5 flex flex-col focus:ring-0 gap-y-0"
          side="left"
        >
          <SheetHeader asChild className="p-0">
            <div className="flex justify-center items-center py-[20px]">
              <div
                className="w-[175px] cursor-pointer"
                onClick={() => navigate("/users")}
              >
                <img src={LOGO_IMAGE} alt="LOGO" />
              </div>
            </div>
          </SheetHeader>
          <div className="flex flex-col justify-between h-full pt-4">
            <SideMenu handleSignOut={handleSignOut} />
          </div>
        </SheetContent>
      </Sheet>
      {open && <SignOutModal open={open} handleClose={handleSignOut} />}
    </>
  );
};

export default Sidebar;
