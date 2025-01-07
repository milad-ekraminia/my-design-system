import SelectInput from "@/components/ui/select-input/SelectInput";
import "./home.scss";
import { Button } from "@/components/ui/button/Button";
import { useState } from "react";
import { NotificationModal } from "@/components/ui/notification-modal/NotificationModal";
import { Input } from "@/components/ui/input/Input";
import { CloseSvg } from "@/assets/icons/close-svg";
import { AlertSvg } from "@/assets/icons/alert-svg";
const Home = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setError(""); // Clear error on change
  };

  const handleBlur = () => {
    if (inputValue.trim() === "") {
      setError("This field is required.");
    }
  };
  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleConfirm = () => {
    console.log("Confirmed!");
    setModalOpen(false);
  };

  const handleCancel = () => {
    console.log("Cancelled!");
    setModalOpen(false);
  };
  return (
    <div className="home-container">
      <SelectInput title="Test" name="test" />
      <a href="#">test</a>
      <Button onClick={handleOpenModal}>Open Notification Modal</Button>
      <Button variant="primary">primary</Button>
      <Button variant="secondary">secondary</Button>
      <NotificationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Action Required"
        description="Please confirm your action."
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        submitButtonText="Confirm"
        cancelButtonText="Cancel"
      >
        <p>This is an additional message in the modal.</p>
      </NotificationModal>
      <Input
        id="username"
        name="username"
        label="Username"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        leftIcon={<CloseSvg />}
        rightIcon={<AlertSvg />}
        error={error}
        placeholder="Enter your username"
      />
    </div>
  );
};

export default Home;
