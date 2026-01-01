import { SvgProps } from "@/types/icons/types";

export const FlipBackSvg = ({
  width = "20",
  height = "15",
  fill = "none",
  stroke = "var(--fg-tertiary-600)",
}: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20 15"
      fill={fill}
    >
      <path
        d="M0.75 4.75H14.25C16.7353 4.75 18.75 6.76472 18.75 9.25C18.75 11.7353 16.7353 13.75 14.25 13.75H9.75M0.75 4.75L4.75 0.75M0.75 4.75L4.75 8.75"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
