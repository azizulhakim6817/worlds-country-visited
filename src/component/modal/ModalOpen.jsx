import { useState } from "react";

const ModalOpen = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-5">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Open Row Modal
      </button>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <div className="flex space-x-4">
          <div className="p-2 bg-blue-200 rounded">Item 1</div>
          <div className="p-2 bg-green-200 rounded">Item 2</div>
          <div className="p-2 bg-red-200 rounded">Item 3</div>
        </div>
      </Modal>
    </div>
  );
};

export default ModalOpen;
