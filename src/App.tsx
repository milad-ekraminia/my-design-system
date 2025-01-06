import { useState } from "react";
import { Button } from "./components/ui/button/Button";
import { DropdownWrapper } from "./components/ui/dropdown-wrapper/DropDownWrapper";
import { Input } from "./components/ui/input/Input";
import Modal from "./components/ui/modal-wrapper/ModalWrapper";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  return (
    <>
      <Button onClick={openModal} label="test">
        Hello
      </Button>
      <Input placeholder="test placeholder" label="test" />
      <DropdownWrapper
        closeButton={true}
        toggleBtn={<Button label="click me">click me</Button>}
      >
        {/* Dropdown Trigger Button */}

        {/* Dropdown Content */}
        <div>
          <p>This is some content inside the dropdown.</p>
          <ul>
            <li>Option 1</li>
            <li>Option 2</li>
            <li>Option 3</li>
          </ul>
        </div>

        {/* Optional Bottom Buttons */}
        <div>
          <button>Save</button>
          <button>Cancel</button>
        </div>
      </DropdownWrapper>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2>Modal Title</h2>
        <p>This is a modal content.</p>
        <button onClick={closeModal}>Close Modal</button>
      </Modal>
    </>
  );
}

export default App;
