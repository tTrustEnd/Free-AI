import { useState } from 'react';

const RenameModal = ({ isOpen, chatTitle, onClose, onConfirm }: { isOpen: boolean; chatTitle: string; onClose: () => void; onConfirm: (newTitle: string) => void }) => {
  const [title, setTitle] = useState(chatTitle);
  const handleConfirm = () => {
    onConfirm(title);
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-2">Rename Chat</h3>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
        <button
          onClick={handleConfirm}
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save
        </button>
        <button
          onClick={onClose}
          className="mt-2 text-gray-500"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default RenameModal;