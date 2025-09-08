import { SvgProps } from "@/types/icons/types";

export const PlannedOutageCardSvg = ({
  width = "76",
  height = "76",
  fill = "none",
  stroke = "#FDB022",
}: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 76 76"
      fill={fill}
    >
      <path
        d="M24.1195 10.2384V19.4923"
        stroke={stroke}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M51.8809 10.2384V19.4923"
        stroke={stroke}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M31.8309 65.7616H19.4924C14.3816 65.7616 10.2385 61.6185 10.2385 56.5077V24.1192C10.2385 19.0084 14.3816 14.8654 19.4924 14.8654H56.5078C61.6186 14.8654 65.7616 19.0084 65.7616 24.1192V31.8308"
        stroke={stroke}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M51.5508 47.2014V52.6242L55.8137 55.2245"
        stroke={stroke}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M51.8808 65.7616C48.1993 65.7616 44.6685 64.2994 42.0653 61.6962C39.4621 59.093 38 55.5623 38 51.8808C38.114 44.2576 44.2698 38.1073 51.8931 38C56.8522 38.0022 61.4335 40.6499 63.9111 44.9457C66.3888 49.2416 66.3864 54.5329 63.905 58.8265C61.4235 63.1201 56.8399 65.7638 51.8808 65.7616"
        stroke={stroke}
        stroke-width="4"
      />
    </svg>
  );
};
