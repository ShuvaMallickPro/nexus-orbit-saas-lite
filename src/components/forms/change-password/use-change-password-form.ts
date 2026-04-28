import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { changeUserPassword } from "@/actions/setting-actions";
import { ChangePasswordSchema, changePasswordSchema } from "@/lib/zod-schemas";

export function useChangePasswordForm() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    }
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { isSubmitting }
  } = form;

  const onSubmit = handleSubmit(async (data: ChangePasswordSchema) => {
    try {
      const result = await changeUserPassword(data);

      if (result.status === "success") {
        toast.success(result.message || "Password updated successfully");
        reset();
      } else if (result.status === "error") {
        if (result.errors) {
          // Handle field-specific errors
          Object.entries(result.errors.fieldErrors).forEach(([field, messages]) => {
            setError(field as keyof ChangePasswordSchema, {
              message: messages?.[0]
            });
          });
        } else if (result.message) {
          toast.error(result.message);
        }
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
    }
  });

  const handleShowCurrentPassword = useCallback(() => {
    setShowCurrentPassword((prev) => !prev);
  }, []);

  const handleShowNewPassword = useCallback(() => {
    setShowNewPassword((prev) => !prev);
  }, []);

  const handleShowConfirmPassword = useCallback(() => {
    setShowConfirmPassword((prev) => !prev);
  }, []);

  return {
    form,
    isSubmitting,
    onSubmit,
    showNewPassword,
    showConfirmPassword,
    showCurrentPassword,
    handleShowNewPassword,
    handleShowCurrentPassword,
    handleShowConfirmPassword
  };
}
