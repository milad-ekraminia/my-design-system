import { SvgProps } from "@/types/icons/types";

export const ArrowUpRight = ({
  width = "24",
  height = "24",
  fill = "none",
  stroke = "var(--fg-tertiary-600)",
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
        d="M7 17L17 7M17 7H7M17 7V17"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
