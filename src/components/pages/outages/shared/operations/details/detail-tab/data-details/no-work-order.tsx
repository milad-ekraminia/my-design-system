import React, { useEffect } from "react";
import { Button } from "@/components/ui/button/button";
import { useCountdownTo } from "@/hooks/use-count-down-to";
import { WorkAvatarSvg } from "@/assets/icons/work-avatar-svg";

type Props = {
  sendingDelayedUntilDateTime?: string | null;
  onSendNow: () => void;
  isSending?: boolean;
  refetchOutageDetail: () => Promise<any>;
};

export const WorkOrderNotSent: React.FC<Props> = ({
  sendingDelayedUntilDateTime,
  onSendNow,
  isSending,
  refetchOutageDetail,
}) => {
  const { justFinished, label } = useCountdownTo(sendingDelayedUntilDateTime);

  useEffect(() => {
    if (justFinished) {
      refetchOutageDetail(); // ✅ refetch once when timer hits zero
    }
  }, [justFinished, refetchOutageDetail]);
        console.log("🚀 ~ WorkOrderNotSent ~ label:", label)
  return (
    <div className="workorder-empty">
      <WorkAvatarSvg />
      <div className="workorder-empty__timer">
        <strong>{sendingDelayedUntilDateTime ? label : "-"}</strong>
      <div className="workorder-empty__hint">
        Süre tamamlandığında otomatik olarak sahaya gönderilecektir.{" "}
      </div>
      </div>
      <Button
        variant="secondary-color"
        onClick={onSendNow}
        disabled={isSending}
        isPending={isSending}
      >
        Hemen Sahaya Gönder
      </Button>
    </div>
  );
};
