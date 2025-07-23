import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import React from "react";

export const InfoModal = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}) => {
  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} >
      <div className="info-container"></div>
    </Modal>
  );
};
