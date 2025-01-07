import "./selectInput.scss";

const SelectInput = ({ title, name }: { title: string; name: string }) => {
  const selectOptions = [
    {
      displayName: "Test 1",
      value: 1,
      id: 1,
    },
    {
      displayName: "Test 2",
      value: 2,
      id: 2,
    },
    {
      displayName: "Test 3",
      value: 3,
      id: 3,
    },
  ];
  return (
    <div className="select-input">
      <label className="select-input-label" htmlFor={name}>
        {title}
      </label>
      <select id={name} className="select-input-select">
        <option className="select-input-placeholder" value="" disabled selected>
          İlinizi seçin
        </option>
        {selectOptions.map((option) => (
          <option key={option.id} value={option.value}>
            {option.displayName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;
