import { SvgProps } from "@/types/icons/types";

export const UsersSettingSvg = ({
  width = "48",
  height = "48",
  fill = "none",
  stroke = "#D1E9FF",
}: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 106 85"
      fill={fill}
    >
      <path
        d="M66 82.3333V79.6667C66 69.3574 57.6427 61 47.3333 61H20.6667C10.3574 61 2 69.3574 2 79.6667V82.3333"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="33.9999"
        cy="21"
        rx="18.6667"
        ry="18.6667"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M103.333 82.3333V79.6667C103.333 69.3574 94.976 61 84.6667 61H82"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M71.3333 2.33331C81.6426 2.33331 89.9999 10.6907 89.9999 21C89.9999 31.3093 81.6426 39.6666 71.3333 39.6666"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
