import React, { ChangeEvent } from "react";
import { Input } from "./style";

interface FormFieldProps {
  label: string;
  type: string;
  placeholder: string;
  value: any;
  onChange: (value: any) => void;
  regex?: RegExp;
  required?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  type,
  placeholder,
  value,
  onChange,
  regex,
  required = false,
}) => {
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (!required || inputValue === "" || (regex && regex.test(inputValue))) {
      onChange(inputValue);
    }
  };
  return (
    <>
      <div>{label}</div>
      <Input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={handleInputChange}
      />
    </>
  );
};

export default FormField;
