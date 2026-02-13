import Modal from "@/components/common/Modal";
import Button from "@/components/custom/Button";
import { SUCCESS_ICON } from "@/lib/images";
import React from "react";
import { useNavigate } from "react-router";

const SuccessModal = ({ open, handleClose }) => {
    const navigate = useNavigate();
    const handleConfirm = () => {
        handleClose();
        navigate('/login')
    }
    return (
        <Modal open={open} handleClose={handleClose} title="Successful" description="Your password has been reset successfully" icon={SUCCESS_ICON}>
            <Button
                type="button"
                onClick={handleConfirm}
                className="font-medium bg-primary text-white"
            >
                Ok
            </Button>
        </Modal>
    );
};

export default SuccessModal;
