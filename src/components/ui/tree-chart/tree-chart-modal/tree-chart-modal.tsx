import Modal from "@/components/ui/modal-wrapper/modal-wrapper";
import TreeChart from "../tree-chart";
import { useState } from "react";

interface TreeChartModalProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
}
const TreeChartModal = ({ isOpen, setIsOpen, title }: TreeChartModalProps) => {
  const [modalSize, setModalSize] = useState<"lg" | "full" | "sm" | "md">("lg");
  const modalSizeHanlder = () => {
    setModalSize(modalSize === "lg" ? "full" : "lg");
  };
  return (
    <Modal
      modalSize={modalSize}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
    >
      <TreeChart title={title} modalSizeHanlder={modalSizeHanlder} />
    </Modal>
  );
};

export default TreeChartModal;
