import { type PropsWithChildren } from "react";
import {
  type FieldValues,
  type UseFormReturn,
  FormProvider as ReactHookFormProvider
} from "react-hook-form";

interface FormProviderProps<T extends FieldValues> extends PropsWithChildren {
  form: UseFormReturn<T>;
}

export function FormProvider<T extends FieldValues>({ children, form }: FormProviderProps<T>) {
  return <ReactHookFormProvider {...form}>{children}</ReactHookFormProvider>;
}
