import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import React from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
}

const CustomSelectionPanel: React.FC<Props> = ({
  value,
  onChange,
  onApply,
}) => {
  return (
    <div style={{ padding: "1rem", width: "220px" }}>
      <h4>Select Rows</h4>

      <InputText
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        placeholder="Enter number"
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <Button label="Apply" onClick={onApply} />
    </div>
  );
};

export default CustomSelectionPanel;
