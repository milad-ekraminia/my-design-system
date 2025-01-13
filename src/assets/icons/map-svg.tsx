import { SvgProps } from "@/types/icons/types";

export const MapSvg = ({
  width = "24",
  height = "24",
  fill = "none",
  stroke = "#98A2B3",
}: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill={fill}
    >
      <path
        d="M15.9999 13L16.0099 7"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.4169 3.60454C18.1937 4.38129 18.1937 5.64066 17.4169 6.41741C16.6402 7.19416 15.3808 7.19416 14.604 6.41741C13.8273 5.64065 13.8273 4.38129 14.604 3.60454C15.3808 2.82778 16.6402 2.82778 17.4169 3.60454"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.5221 17.568L19.3221 11.568C19.1351 10.633 18.3141 9.95996 17.3611 9.95996H6.6401C5.6871 9.95996 4.8661 10.633 4.6791 11.568L3.4791 17.568C3.2311 18.806 4.1781 19.96 5.4401 19.96H18.5601C19.8221 19.961 20.7691 18.806 20.5221 17.568Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.0498 19.3799L12.5298 14.6699"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.54004 10.2998L20 19.3298"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
