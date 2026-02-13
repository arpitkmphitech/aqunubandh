import React from "react";
import Modal from "@/components/common/Modal";
import Button from "@/components/custom/Button";

const DeleteModal = ({
  open,
  handleClose,
  title,
  description,
  icon,
  handleConfirm,
  isPending = false,
}) => {
  return (
    <Modal
      open={open}
      icon={icon}
      title={title}
      description={description}
      handleClose={handleClose}
      isPending={isPending}
    >
      <>
        <Button
          type="button"
          onClick={handleClose}
          className="font-medium bg-light-white text-grey"
          disabled={isPending}
        >
          No
        </Button>
        <Button
          type="button"
          onClick={handleConfirm}
          className="font-medium bg-primary text-white"
          loader={isPending}
          disabled={isPending}
        >
          Yes
        </Button>
      </>
    </Modal>
  );
};

export default DeleteModal;
