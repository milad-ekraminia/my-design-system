import "./selectInput.scss";

const SelectInput = ({ title, name }: { title: string; name: string }) => {
  return (
    <div className="select-input">
      <label className="select-input-label" htmlFor={name}>{title}</label>
      <select id={name} className="select-input-select">
        <option className="select-input-placeholder" value="" disabled selected>İlinizi seçin</option>
        <option value="0">Test 2</option>
        <option value="0">Test 3</option>
      </select>
    </div>
  );
};

export default SelectInput;
