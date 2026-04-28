import { Fragment, Suspense } from "react";
import Link from "next/link";
import Typography from "@mui/material/Typography";
import { ForgotPasswordForm } from "./forgot-password-form";

import { createMetadata } from "@/lib/metadata";
import { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: "Forgot Password",
  canonicalUrlRelative: "/forgot-password"
});

export default function ForgotPasswordPage() {
  return (
    <Fragment>
      <div>
        <Typography variant="h3">Forgot Password</Typography>

        <Typography variant="body2" color="text.secondary">
          {`Remember your password? `}
          <Link href="/login">
            <Typography component="span" variant="subtitle2" color="primary">
              Login
            </Typography>
          </Link>
        </Typography>
      </div>

      <Suspense fallback={null}>
        <ForgotPasswordForm />
      </Suspense>
    </Fragment>
  );
}
