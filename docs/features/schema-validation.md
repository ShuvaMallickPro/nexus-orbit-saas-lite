---
outline: deep
---

# Schema Validation

Using Zod to validate data in your API routes and Server Actions.

## Schema Validation with Zod

Validating incoming data is a critical step for maintaining your application's security and data integrity. While TypeScript is excellent for checking types during development, it cannot validate data that your application receives at runtime—for example, from an API call or a form submission. Zod is a library designed to solve this exact problem.

> **ℹ️** **The Need for Runtime Validation**: It's important to remember that TypeScript types exist only during development. They are erased when your code is compiled into JavaScript. Therefore, you must use a runtime validation tool to check data coming from users or other services to ensure it is safe and correctly formatted.

## Why Use Zod?

Zod is a popular schema validation library built with TypeScript in mind. Its key features include:

1. Defining clear schemas to check your data as it arrives.
2. Automatically inferring TypeScript types directly from your validation schemas, reducing code duplication.
3. Providing detailed and well-structured error messages when validation fails.
4. Cleaning, transforming, or parsing data into the format you need.

## Setting Up Zod Schemas

To get started, the first step is to define your schemas in a centralized file or folder:

::: code-group

```tsx [⚛️ lib/validation-schemas]
import { z } from "zod";

export const generalSettingsSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(2, { message: "Name must be at least 50 characters long" })
    .max(50, { message: "Name cannot exceed 100 characters" }),
  email: z.string().email().optional().readonly(),
  image: z.string().optional(),
});

// Export the inferred type for use in TypeScript
export type GeneralSettingsSchema = z.infer<typeof generalSettingsSchema>;
```

:::

## Using safeParse for Validation

The `safeParse` method is the recommended way to validate data. Unlike `parse`, which throws an error on invalid data, `safeParse` returns an object with a success flag and either the validated data or error information.

::: code-group

```tsx [⚛️ Server Actions | actions/lead-actions.ts]
"use server";
import {
  LeadFormSchema,
  leadFormSchema,
} from "@/lib/validation-schemas/lead-validations";
import { createLead } from "@/queries/lead-queries";

export const generateLead = async (data: LeadFormSchema) => {
  try {
    // Validate the incoming data
    const validationResult = leadFormSchema.safeParse(data);

    // Handle validation failure
    if (!validationResult.success) {
      return {
        status: "error",
        errors: validationResult.error.flatten(),
      };
    }

    // Use the validated data with type safety
    const validatedData = validationResult.data;
    await createLead(validatedData.email);

    return { status: "success" };
  } catch (error) {
    console.error("Error creating lead:", error);
    return { status: "error" };
  }
};
```

```tsx [⚛️ API Routes | actions/lead-actions.ts]
import { NextResponse } from "next/server";
import { createLead } from "@/queries/lead-queries";
import { leadFormSchema } from "@/lib/validation-schemas/lead-validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate the incoming data
    const validationResult = leadFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          status: "error",
          errors: validationResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    // Data is now validated and typed
    const validatedData = validationResult.data;
    await createLead(validatedData.email);

    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to create lead",
      },
      { status: 500 }
    );
  }
}
```

:::

## Understanding the Error Structure

When validation fails, `safeParse` returns an object with `success: false` and an `error` property. The `flatten()` method creates a user-friendly structure:

::: code-group

```tsx
{
  status: "error",
  errors: {
    // Field-specific errors
    fieldErrors: {
      email: ["Please enter a valid email address"],
      name: ["Name must be at least 2 characters"]
    },
    // Form-level errors (if any)
    formErrors: []
  }
}

```

:::

This structure makes it easy to:

- Identify which fields have errors
- Display specific error messages for each field
- Handle form-level errors separately

## Client-Side Error Handling

::: code-group

```tsx [⚛️ EServer Actions | components/lead-form.tsx]
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LeadFormSchema,
  leadFormSchema,
} from "@/lib/validation-schemas/lead-validations";

// pass the schema and the inferred type for use in TypeScript

const form = useForm<LeadFormSchema>({
  resolver: zodResolver(leadFormSchema),
  defaultValues: {
    email: "",
  },
});

const {
  handleSubmit,
  formState: { isSubmitting },
} = form;

const handleSubmit = async (data) => {
  const result = await serverAction(data);

  if (result.status === "success") {
    toast.success("Success message");
    form.reset();
  } else if (result.errors?.fieldErrors) {
    // Approach 1:
    // Map server errors to form fields and these wil be treated like react hook form errors
    Object.entries(result.errors.fieldErrors).forEach(([field, errors]) => {
      if (errors?.[0]) {
        form.setError(field as any, {
          type: "server",
          message: errors[0],
        });
      }
    });
    // Approach 2:
    // Display all validation errors in toaster
    // Object.values(result.errors.fieldErrors || {})
    //   .flat()
    //   .forEach((error) => error && toast.error(error));
  }
};
```

```tsx [⚛️ API Calls | components/lead-form.tsx]
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LeadFormSchema,
  leadFormSchema,
} from "@/lib/validation-schemas/lead-validations";

// pass the schema and the inferred type for use in TypeScript

const form = useForm<LeadFormSchema>({
  resolver: zodResolver(leadFormSchema),
  defaultValues: {
    email: "",
  },
});

const {
  handleSubmit,
  formState: { isSubmitting },
} = form;

const handleSubmit = async (data) => {
  try {
    const response = await apiClient.post("/lead", data);
    toast.success("Subscribed successfully.");
    form.reset();
  } catch (error) {
    console.log(error);

    if (error?.response?.data?.errors) {
      // Approach 1:
      // Set field errors in the form if they exist
      Object.entries(error.response.data.errors.fieldErrors).forEach(
        ([field, errors]) => {
          if (errors && errors.length > 0) {
            form.setError(field as any, {
              type: "server",
              message: errors[0],
            });
          }
        }
      );

      // Approach 2:
      // Display all validation errors in toaster
      // Object.values(error.response.data.errors.fieldErrors || {})
      //   .flat()
      //   .forEach((error) => error && toast.error(error));
    } else {
      toast.error("Error while subscribing");
    }
  }
};
```

:::

## Best Practices

1. **Standardize Error Handling**: Implement a single, consistent method for managing validation errors across your entire application to ensure predictability.
2. **Organize Your Schemas**: Keep all validation schemas in a dedicated directory (e.g., lib/validators) to maintain a clean and rganized codebase.
3. **Leverage Type Inference**: Let Zod generate your TypeScript types from your schemas. This ensures your static types always match your runtime validation rules.
4. **Create Clear Error Messages**: Use custom error messages within your schemas to provide helpful feedback that makes it easy for users to correct their input.

## Conclusion

By using Zod for schema validation, you add a powerful layer of runtime protection to your `Next.js` application. The practice of using `safeParse` and managing validation failures gracefully enables you to build a secure, robust, and intuitive user experience that effectively prevents data-related errors before they can impact your system.
