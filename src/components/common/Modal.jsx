import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const Modal = ({
  open,
  handleClose,
  showCloseButton = false,
  title,
  description,
  children,
  icon,
  isPending = false,
}) => {
  const handleDialogChange = (isOpen) => {
    if (!isPending && !isOpen) {
      handleClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => isPending && e.preventDefault()}
        onEscapeKeyDown={(e) => isPending && e.preventDefault()}
        className="!max-w-[375px] rounded-[24px] p-0 gap-0"
        showCloseButton={showCloseButton}
      >
        <DialogTitle></DialogTitle>
        <div className="flex flex-col justify-between items-center gap-[25px] w-full text-center">
          <div className="w-full">
            <p className="text-[22px] font-semibold text-black py-[20px]">
              {title}
            </p>
            <div className="border-t-2 border-solid border-[#F5F5F8] w-full" />
          </div>
          <div className="p-6 !pt-0 flex flex-col justify-center items-center space-y-[25px] w-full">
            <div className="flex items-center bg-[rgba(50,99,254,0.1)] rounded-[28px] justify-center sm:size-[90px] size-[80px]">
              <img src={icon} alt="icon" className="w-12 h-12" />
            </div>
            <p className="sm:text-lg text-center text-base font-normal text-grey">
              {description}
            </p>
            <div className="flex items-center justify-center gap-4 w-full">
              {children}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
