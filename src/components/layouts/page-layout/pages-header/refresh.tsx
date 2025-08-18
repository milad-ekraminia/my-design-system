import { RefreshSvg } from "@/assets/icons/refresh-svg";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { setRefreshInterval } from "@/store/app/refresh-slice";
import { useIsFetching } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
type RefreshInterval = number | false;

const REFRESH_OPTIONS: { label: string; value: RefreshInterval }[] = [
  { label: "15 saniye", value: 15000 },
  { label: "30 saniye", value: 30000 },
  { label: "1 dakika", value: 60000 },
  { label: "Otomatik yenilemeyi durdur", value: false },
];

export const Refresh = ({ pageKey }: { pageKey: string }) => {
  console.log("pageKey", pageKey);
  const dispatch = useDispatch();
  const refreshInterval = useSelector(
    (state: any) => state.refresh[pageKey] ?? false
  );
  const isFetching = useIsFetching() > 0; // tracks *all* active queries
  console.log("🚀 ~ Refresh ~ isFetching:", isFetching, refreshInterval);

  return (
    <DropdownWrapper
      toggleBtn={
        <button
          style={{ backgroundColor: "unset" }}
          className="pages-header__actions-refresher"
        >
          <span className="refresh-icon">
            <RefreshSvg
              className={isFetching ? "rotate" : ""}
              stroke={isFetching ? "#1570ef" : "#344054"}
            />
          </span>
          <span className="refresh-time">
            <span className="title">Otomatik Yenileme:</span>
            <span className="value">
              {REFRESH_OPTIONS.find((opt) => opt.value === refreshInterval)
                ?.label ?? "Kapalı"}
            </span>
          </span>
        </button>
      }
      closeButton={false}
      leftOffset={"-220px"}
      size="small"
    >
      <ul className="pages-header__actions-refresh-list">
        {REFRESH_OPTIONS.map((opt) => (
          <li
            key={opt.label}
            className={`refresh-list-item ${
              opt.value === false ? "refresh-list-item-disable" : ""
            }`}
            onClick={() =>
              dispatch(
                setRefreshInterval({ page: pageKey, interval: opt.value })
              )
            }
          >
            <span>{opt.label}</span>
          </li>
        ))}
      </ul>
    </DropdownWrapper>
  );
};
