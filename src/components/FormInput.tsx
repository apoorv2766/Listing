import { TextField } from "@mui/material";

interface Props {
  name: string;
  label: string;
  value: any;
  error?: string | false;
  onChange: (e: React.ChangeEvent<any>) => void;
  type?: string;
  multiline?: boolean;
  rows?: number;
}

export function FormInput({
  name,
  label,
  value,
  onChange,
  error,
  type = "text",
  multiline = false,
  rows,
}: Props) {
  return (
    <TextField
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      error={!!error}
      helperText={error}
      type={type}
      multiline={multiline}
      rows={rows}
      fullWidth
    />
  );
}
