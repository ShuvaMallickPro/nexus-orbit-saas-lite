"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { FormProvider, FormField } from "@/components/forms";
import { forgotPasswordSchema, ForgotPasswordSchema } from "@/lib/zod-schemas";
import { forgotPasswordAction } from "@/actions/password-reset-actions";
import { toast } from "sonner";

export function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" }
  });

  const {
    reset,
    handleSubmit,

    formState: { isSubmitting }
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    const result = await forgotPasswordAction(values);

    if (result.status === "error") {
      toast.error("Something went wrong.", {
        description: result?.message || "Failed to send reset email. Please try again."
      });
      reset();
      return;
    }

    toast.success("Email sent!", {
      description: result.message
    });
    reset();
  });

  return (
    <FormProvider form={form}>
      <form onSubmit={onSubmit}>
        <Stack spacing={2.5} alignItems="flex-end">
          <FormField name="email" label="Email address" />

          <Button
            fullWidth
            color="inherit"
            size="large"
            type="submit"
            variant="contained"
            loading={isSubmitting}
          >
            Send Reset Link
          </Button>
        </Stack>
      </form>
    </FormProvider>
  );
}
