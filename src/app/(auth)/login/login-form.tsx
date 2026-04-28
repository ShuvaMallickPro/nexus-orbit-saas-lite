"use client";

import NextLink from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useShowPassword } from "@/hooks/use-show-password";
import { FormProvider, FormField } from "@/components/forms";
import { loginSchema, type LoginSchema } from "@/lib/zod-schemas";
import { toast } from "sonner";
import { appConfig } from "@/config";
import { loginDemoAction } from "@/actions/demo-auth-actions";

import Stack from "@mui/material/Stack";
import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import { Typography } from "@mui/material";

const DEMO_EMAIL = "demo@example.com";
const DEMO_PASSWORD = "demo1234";

export function LoginForm() {
  const router = useRouter();
  const { showPassword, handleShowPassword } = useShowPassword();

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD
    }
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting, isLoading }
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    await new Promise((r) => setTimeout(r, 400));
    const result = await loginDemoAction({
      email: values.email.toLowerCase(),
      password: values.password
    });

    if (result.status !== "success") {
      toast.error("Login failed", { description: "Please try again." });
      return;
    }

    toast.success("Demo login successful", {
      description: "Welcome to the Lite/Public Preview."
    });

    router.push(appConfig.auth.afterLogin || "/dashboard");
  });

  return (
    <>
      <Alert severity="info" sx={{ mb: 2 }}>
        <AlertTitle sx={{ fontWeight: 800 }}>Demo Credentials</AlertTitle>
        <Typography variant="body2" color="text.secondary">
          Email: <b>{DEMO_EMAIL}</b>
          <br />
          Password: <b>{DEMO_PASSWORD}</b>
        </Typography>
      </Alert>
      <FormProvider form={form}>
        <form onSubmit={onSubmit}>
          <Stack spacing={2.5} alignItems="flex-end">
            <FormField name="email" label="Email address" />

            <FormField
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              slotProps={{
                input: {
                  endAdornment: (
                    <IconButton onClick={handleShowPassword}>
                      {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </IconButton>
                  )
                }
              }}
            />

            <Link
              component={NextLink}
              href="/forgot-password"
              variant="body2"
              underline="always"
              color="text.secondary"
            >
              Forgot password?
            </Link>

            <Button
              fullWidth
              color="inherit"
              size="large"
              type="submit"
              variant="contained"
              loading={isSubmitting || isLoading}
            >
              Login
            </Button>
          </Stack>
        </form>
      </FormProvider>
    </>
  );
}
