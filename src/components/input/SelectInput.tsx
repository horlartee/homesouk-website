import { Select } from "antd";

interface SelectInputProps {
  placeholder?: string | any;
  options?: any[];
  onChange?: (value: any) => void;
  value?: any;
  mode?: "multiple" | "tags" | undefined;
}

const SelectInput = ({
  placeholder,
  options,
  onChange,
  value,
  mode,
}: SelectInputProps) => {
  return (
    <Select
      placeholder={placeholder}
      options={options}
      onChange={onChange}
      value={value}
      className="App-select-input"
      mode={mode}
      virtual={false}
    />
  );
};

export default SelectInput;
