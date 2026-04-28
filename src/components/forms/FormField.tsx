import { useFormContext, Controller } from "react-hook-form";
import TextField, { type TextFieldProps } from "@mui/material/TextField";

interface FormFieldProps {
  name: string;
}

export function FormField({
  name,
  helperText,
  ...other
}: FormFieldProps & Omit<TextFieldProps, "name">) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          fullWidth
          error={!!error}
          helperText={error ? error?.message : helperText}
          value={typeof field.value === "number" && field.value === 0 ? "" : field.value}
          {...other}
        />
      )}
    />
  );
}
