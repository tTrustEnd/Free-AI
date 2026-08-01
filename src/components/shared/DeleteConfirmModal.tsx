import { useState } from 'react';

const DeleteConfirmModal = ({ isOpen, chatId, onConfirm, onClose }: { isOpen: boolean; chatId: string; onConfirm: () => void; onClose: () => void }) => {
  const [show, setShow] = useState(isOpen);
  const handleConfirm = () => {
    onConfirm();
    setShow(false);
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-2">Xóa Chat</h3>
        <p className="mb-4">Bạn có chắc muốn xóa cuộc trò chuyện này không?</p>
        <button
          onClick={handleConfirm}
          className="w-full py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Xóa
        </button>
        <button
          onClick={onClose}
          className="mt-2 text-gray-600 hover:text-gray-900"
        >
          Hủy
        </button>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;