import "./Toggle.scss";

interface ToggleProps {
  isOn: boolean;
  setIsOn: (isOn: boolean) => void;
}

const Toggle = ({ isOn, setIsOn }: ToggleProps) => {
  return (
    <label className={`toggle ${isOn ? "active" : ""}`}>
      <input type="checkbox" checked={isOn} onChange={() => setIsOn(!isOn)} />
      <span className="toggle__slider"></span>
    </label>
  );
};

export default Toggle;
