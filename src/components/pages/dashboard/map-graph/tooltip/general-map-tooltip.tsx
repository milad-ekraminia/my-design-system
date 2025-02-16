import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { GeneralTooltipDataType } from "@/types/components/pages/dashboard";

const GeneralMapTooltip = ({ data }: { data: GeneralTooltipDataType }) => {
  const { activeTab } = useTabContext() ?? { activeTab: "overview" };

  return (
    <div
      style={{ left: data.x - 90, top: data.y - 100 }}
      className="general-map-tooltip"
    >
      <p>
        {activeTab === "outages"
          ? "kesinti süresi (Saat):"
          : "Bildirim Sayısı:"}
      </p>
      <span>{data.info}</span>
    </div>
  );
};

export default GeneralMapTooltip;
