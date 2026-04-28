"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";

import { resetPasswordAction } from "@/actions/password-reset-actions";
import { resetPasswordSchema, ResetPasswordSchema } from "@/lib/zod-schemas";

interface ResetPasswordFormProps {
  token: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      token,
      newPassword: "",
      confirmPassword: ""
    }
  });

  const {
    handleSubmit,
    formState: { errors, isSubmitting }
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    const result = await resetPasswordAction(values);

    if (result.status === "error") {
      toast.error("Something went wrong.", {
        description: result?.message || "Failed to reset password. Please try again."
      });
      return;
    }

    toast.success("Password reset successful!", {
      description: result.message
    });

    router.push("/login");
  });

  return (
    <Stack spacing={4} width="100%">
      <Box textAlign="center">
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Reset your password
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Enter your new password below.
        </Typography>
      </Box>

      <Box component="form" onSubmit={onSubmit} noValidate>
        <Stack spacing={3}>
          <TextField
            fullWidth
            label="New Password"
            placeholder="********"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            {...form.register("newPassword")}
            error={!!errors.newPassword}
            helperText={errors.newPassword?.message}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </IconButton>
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            fullWidth
            label="Confirm New Password"
            placeholder="********"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            {...form.register("confirmPassword")}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      size="small"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </IconButton>
                  </InputAdornment>
                )
              }
            }}
          />

          <Button
            type="submit"
            variant="contained"
            color="inherit"
            size="large"
            fullWidth
            loading={isSubmitting}
          >
            Reset password
          </Button>
        </Stack>
      </Box>
    </Stack>
  );
}
