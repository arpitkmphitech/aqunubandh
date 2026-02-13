import Modal from "@/components/common/Modal";
import Button from "@/components/custom/Button";
import { LOGOUT_IMAGE } from "@/lib/images";
import React from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "@/hooks/useAuthStore";

const SignOutModal = ({ open, handleClose }) => {
  const navigate = useNavigate();
  const { removeToken } = useAuthStore();
  ``;
  const handleConfirm = () => {
    handleClose();
    removeToken();
    navigate("/login", { replace: true });
  };

  return (
    <Modal
      open={open}
      handleClose={handleClose}
      title="Sign Out"
      description="Are you sure you want to
 sign out?"
      icon={LOGOUT_IMAGE}
    >
      <>
        <Button
          type="button"
          onClick={handleConfirm}
          className="font-medium bg-light-white text-grey"
        >
          Yes
        </Button>
        <Button
          type="button"
          onClick={handleClose}
          className="font-medium bg-primary text-white"
        >
          No
        </Button>
      </>
    </Modal>
  );
};

export default SignOutModal;
