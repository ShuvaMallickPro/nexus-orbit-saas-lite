"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import { registerSchema, type RegisterSchema } from "@/lib/zod-schemas";
import { Eye, EyeOff } from "lucide-react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { FormProvider, FormField } from "@/components/forms";
import { toast } from "sonner";
import { authRegisterAction } from "@/actions/register-actions";
import { Typography } from "@mui/material";

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    const result = await authRegisterAction(values);

    if (result.status === "error") {
      toast.error("Something went wrong.", {
        description: result?.message || "Your registration request failed. Please try again."
      });

      return;
    }

    console.log("result", result);

    toast.success("Registered successfully", {
      description: "You are now registered. Please login to continue."
    });

    router.push("/login");
  });

  return (
    <>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Demo mode: registration is simulated and does not create a real account.
      </Typography>
      <FormProvider form={form}>
        <form onSubmit={onSubmit}>
          <Stack spacing={2.5} alignItems="flex-end">
            <FormField name="name" label="Name" />
            <FormField name="email" label="Email address" />

            <FormField
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              slotProps={{
                input: {
                  endAdornment: (
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </IconButton>
                  )
                }
              }}
            />

            <FormField
              name="confirmPassword"
              label="Confirm Password"
              type={showConfirmPassword ? "text" : "password"}
              slotProps={{
                input: {
                  endAdornment: (
                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                      {showConfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </IconButton>
                  )
                }
              }}
            />

            <Button
              fullWidth
              color="inherit"
              size="large"
              type="submit"
              variant="contained"
              loading={isSubmitting}
            >
              Register
            </Button>
          </Stack>
        </form>
      </FormProvider>
    </>
  );
}
