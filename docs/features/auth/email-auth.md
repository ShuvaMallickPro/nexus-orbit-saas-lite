---
outline: deep
---

# Email & Password Authentication

Enable secure sign-up and login using email and password credentials for your SaaS users.

This method requires the user to enter a valid email and a secure password (minimum 6 characters) during registration.

Once registered, the credentials are stored securely (passwords are hashed), and users can immediately log in to your application using their email and password.

There is no email confirmation step by default, but it can be added optionally via email verification flows if needed.

## How It Works

- Users enter their email and password in the login form.
- Credentials are sent to the `/api/auth/callback/credentials` endpoint provided by NextAuth.js.
- The backend verifies the user:
  - Looks up the email in your database.
  - Compares the submitted password with the hashed password using bcrypt.
- If valid, a secure session is established.

## 🧪 What’s Already Done

- ✅ LoginForm component handles login using next-auth/react.
- ✅ signIn("credentials", {...}) is used in the onSubmit handler.
- ✅ Form validation is done with zod + react-hook-form.
- ✅ Password is masked and toggleable with eye icon.
- ✅ Google OAuth login is also included.
- ✅ Errors like OAuthAccountNotLinked are handled with UI alerts.
- ✅ Environment variables for auth behavior are pulled from appConfig.

## 🧭 File Overview

- Login Page UI: src/app/login/page.tsx → Renders the <LoginForm /> inside a styled layout.
- Login Form Logic: components/forms/auth/login-form.tsx → Handles form rendering, validation, signIn call, and toast notifications.
- API Route (default from NextAuth): /api/auth/[...nextauth].ts (not shown here) should include a Credentials Provider using authorize logic to verify user from DB.

::: code-group

```tsx [auth/login-form.ts]
"Login-Form";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, EyeIcon, EyeOffIcon, Loader } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { appConfig } from "@/config";
import { cn } from "@/lib/utils";
import { LoginSchema, loginSchema } from "@/lib/zod-schemas";

import { GoogleLogin } from "./google-login";

interface LoginFormProps {
  className?: string;
}

export function LoginForm({ className = "" }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const error = searchParams.get("error");

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    const result = await signIn("credentials", {
      redirect: false,
      password: values.password,
      email: values.email.toLowerCase(),
      redirectTo: searchParams.get("redirectTo") || appConfig.auth.afterLogin,
    });

    if (result?.error) {
      toast.error("Something went wrong.", {
        description: "Your sign-in request failed. Please try again.",
      });

      return;
    }

    toast.success("Logged in successfully", {
      description: "You are now logged in.",
    });

    router.push(result.url!);
  });

  return (
    <div className={cn("grid gap-6", className)}>
      {/* if error is OAuthAccountNotLinked, show the alert */}
      {error && error === "OAuthAccountNotLinked" && (
        <Alert variant="destructive">
          <AlertCircle className="size-5" />
          <AlertTitle>An account with this email already exists.</AlertTitle>
        </Alert>
      )}

      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-8">
          <div className="grid gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="grid gap-0">
                  <FormLabel htmlFor="email" className="pb-3">
                    Email
                  </FormLabel>

                  <FormControl>
                    <Input
                      placeholder="johndoe@mail.com"
                      autoComplete="email"
                      {...field}
                    />
                  </FormControl>

                  <FormMessage className="mt-2" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="grid gap-0">
                  <FormLabel htmlFor="password" className="pb-3">
                    Password
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="********"
                        autoComplete="password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeIcon className="text-muted-foreground size-4" />
                        ) : (
                          <EyeOffIcon className="text-muted-foreground size-4" />
                        )}
                      </button>
                    </div>
                  </FormControl>

                  <FormMessage className="mt-2" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || isLoading}
            >
              {isSubmitting && <Loader className="me-3 animate-spin" />}
              Sign In with Email
            </Button>
          </div>
        </form>
      </Form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>

        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background text-muted-foreground px-2">
            Or continue with
          </span>
        </div>
      </div>

      <GoogleLogin
        type="login"
        isLoading={isLoading}
        isSubmitting={isSubmitting}
        setIsLoading={setIsLoading}
      />
    </div>
  );
}
```

:::

### Cient Side

::: code-group

```tsx [auth/register-form.tsx]
"Register Form";

import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";
import { registerSchema, RegisterSchema } from "@/lib/zod-schemas";

import { authRegisterAction } from "@/actions/register-actions";
import { GoogleLogin } from "./google-login";

interface RegisterFormProps {
  className?: string;
}

export function RegisterForm({ className = "" }: RegisterFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    const result = await authRegisterAction(values);

    if (result.status === "error") {
      toast.error("Something went wrong.", {
        description:
          result?.message ||
          "Your registration request failed. Please try again.",
      });

      return;
    }

    toast.success("Registered successfully", {
      description: "You are now registered. Please login to continue.",
    });

    router.push("/login");
  });

  return (
    <div className={cn("grid gap-6", className)}>
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-8">
          <div className="grid gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="grid gap-0">
                  <FormLabel htmlFor="name" className="pb-3">
                    Name
                  </FormLabel>

                  <FormControl>
                    <Input
                      placeholder="John Doe"
                      autoComplete="name"
                      {...field}
                    />
                  </FormControl>

                  <FormMessage className="mt-2" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="grid gap-0">
                  <FormLabel htmlFor="email" className="pb-3">
                    Email
                  </FormLabel>

                  <FormControl>
                    <Input
                      placeholder="johndoe@mail.com"
                      autoComplete="email"
                      {...field}
                    />
                  </FormControl>

                  <FormMessage className="mt-2" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="grid gap-0">
                  <FormLabel htmlFor="password" className="pb-3">
                    Password
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="********"
                        autoComplete="password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeIcon className="text-muted-foreground size-4" />
                        ) : (
                          <EyeOffIcon className="text-muted-foreground size-4" />
                        )}
                      </button>
                    </div>
                  </FormControl>

                  <FormMessage className="mt-2" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem className="grid gap-0">
                  <FormLabel htmlFor="confirmPassword" className="pb-3">
                    Confirm Password
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="********"
                        autoComplete="password"
                        type={showConfirmPassword ? "text" : "password"}
                        {...field}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-3"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeIcon className="text-muted-foreground size-4" />
                        ) : (
                          <EyeOffIcon className="text-muted-foreground size-4" />
                        )}
                      </button>
                    </div>
                  </FormControl>

                  <FormMessage className="mt-2" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || isLoading}
            >
              {isSubmitting && <Loader className="me-3 animate-spin" />}
              Register account
            </Button>
          </div>
        </form>
      </Form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>

        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background text-muted-foreground px-2">
            Or continue with
          </span>
        </div>
      </div>

      <GoogleLogin
        type="login"
        isLoading={isLoading}
        isSubmitting={isSubmitting}
        setIsLoading={setIsLoading}
      />
    </div>
  );
}
```

:::
