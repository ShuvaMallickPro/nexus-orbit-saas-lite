import { Fragment, Suspense } from "react";
import Link from "next/link";
import Typography from "@mui/material/Typography";
import { RegisterForm } from "./register-form";

export default function RegisterPage() {
  return (
    <Fragment>
      <div>
        <Typography variant="h3">Register</Typography>

        <Typography variant="body2" color="text.secondary">
          {`Already have an account? `}
          <Link href="/login">
            <Typography component="span" variant="subtitle2" color="primary">
              Login
            </Typography>
          </Link>
        </Typography>
      </div>

      <Suspense fallback={null}>
        <RegisterForm />
      </Suspense>
    </Fragment>
  );
}
