import { NotificationModal } from "@/components/ui/notification-modal/NotificationModal";
import { useState } from "react";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>
      <NotificationModal
        description="Bildirimi iptal etmek istiyor musunuz?"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Bildirimi İptal Et"
        onConfirm={() => alert("Confirmed")}
        onCancel={() => setIsModalOpen(false)}
        submitButtonText="Devam Et"
        cancelButtonText="Vazgeç"
      >
        <p>
          Seçtiğimiz bildirimin iptal edilmesi durumunda bağlı olduğu XX
          kesintisinin başlangıç GG/AA/YYYY-SS/DD değişebilir.
        </p>
      </NotificationModal>
    </div>
  );
};

export default Home;
