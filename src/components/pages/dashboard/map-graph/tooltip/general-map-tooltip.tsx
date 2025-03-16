import { getClassNames } from "@/helpers/get-class-names";
import { useTabContext } from "@/providers/dashboard-tabs/tabs-context";
import { GeneralTooltipDataType } from "@/types/components/pages/dashboard";

const GeneralMapTooltip = ({
  data,
}: {
  data: GeneralTooltipDataType | null;
}) => {
  const { activeTab } = useTabContext() ?? { activeTab: "overview" };
  const isVisible = data !== null;
  const position = isVisible
    ? { left: data.x - 90, top: data.y - 100 }
    : { left: 250, top: 20 };

  return (
    <div
      className={getClassNames("general-map-tooltip", [[isVisible, "visible"]])}
      style={position}
    >
      <p>
        {activeTab === "outages"
          ? "Toplam Kesinti Sayısı:"
          : "Bildirim Sayısı:"}
      </p>
      <span>{data?.info}</span>
    </div>
  );
};

export default GeneralMapTooltip;
