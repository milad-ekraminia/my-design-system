import React from "react";
interface DetailsWrapperProps {
  title: string;
  children: React.ReactNode;
}
export const DetailsWrapper = ({ title, children }: DetailsWrapperProps) => {
  return (
    <div className="details-wrapper">
      <div className="details-wrapper-header">
        <span className="title">{title}</span>
      </div>
      <div className="details-wrapper-body">{children}</div>
    </div>
  );
};
