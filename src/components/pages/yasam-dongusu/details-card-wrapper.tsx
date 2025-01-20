interface DetailsCardWrapperProps {
  children: React.ReactNode;
}

const DetailsCardWrapper = ({ children }: DetailsCardWrapperProps) => {
  return <ul className="details-card">{children}</ul>;
};

export default DetailsCardWrapper;
