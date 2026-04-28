import { Fragment, Suspense } from "react";
import Link from "next/link";
import Typography from "@mui/material/Typography";
import { LoginForm } from "./login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Next.js SaaS Starter Kit Boilerplate",
  alternates: {
    canonical: "/login"
  }
};

export default function LoginPage() {
  return (
    <Fragment>
      <div>
        <Typography variant="h3">Login</Typography>

        <Typography variant="body2" color="text.secondary">
          {`Don’t have an account? `}
          <Link href="/register">
            <Typography component="span" variant="subtitle2" color="primary">
              Get started
            </Typography>
          </Link>
        </Typography>
      </div>

      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </Fragment>
  );
}
