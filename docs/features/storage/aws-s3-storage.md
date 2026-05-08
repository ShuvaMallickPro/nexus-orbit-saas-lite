---
outline: deep
---

# AWS S3 for File Storage

In `NextSaaSPilot`, file uploads and management are handled by **AWS S3** (Amazon Simple Storage Service). This guide covers the complete setup process, from installing dependencies to configuring your AWS account and integrating the storage module into your application.

## 1. Initial Setup

### Dependency Installation

First, add the required AWS SDK v3 package to your project. This library allows your application to interact with the Amazon S3 API.

::: code-group

```tsx [>_ Terminal]
npm install @aws-sdk/client-s3
```

:::

### Environment Variables

Next, create a `.env` file in your project's root directory and add the necessary AWS S3 credentials and bucket information.

::: code-group

```tsx [>_ .env]
# Browse AWS S3 docs for detailed setup instructions and configuration options
AWS_REGION="your_aws_bucket_region"
AWS_S3_BUCKET_NAME="your_s3_bucket_name"
AWS_ACCESS_KEY="your_aws_access_key"
AWS_SECRET_KEY="your_aws_secret_key"
```

:::

### Obtaining AWS Credentials & Bucket Setup

To get the values for your `.env` file, you need an S3 bucket and an IAM (Identity and Access Management) user with the correct permissions.

1. **Create an S3 Bucket**:

- Log in to your [AWS Management Console](#).
- Navigate to the S3 service.
- Create a new bucket, choosing a globally unique name and your desired AWS region. Note these down for your `.env` file.
- **Permissions**: Configure the bucket permissions. For public assets like user avatars, you may need to disable "Block all public access" settings and add a bucket policy that grants public read access (`s3:GetObject`). For private files, keep public access blocked.

2. **Create an IAM User:**

- Navigate to the `IAM` service in the AWS Console.
- Create a new IAM user (e.g., `next-saas-pilot-s3-user`).
- **Attach Policies**: For production, it is highly recommended to create a restrictive custom policy that only allows the necessary actions (`s3:PutObject, s3:GetObject, s3:DeleteObject`) on your specific bucket. During development, you can start with the `AmazonS3FullAccess` policy for simplicity.
- **Generate Access Keys**: After creating the user, generate an access key. Copy the **Access Key** and **Secret Access Key** immediately and store them securely in your `.env` file. You will not be able to view the Secret Key again after this step.

> **AWS Credential Security**: Treat your `AWS_ACCESS_KEY` and `AWS_SECRET_KEY` like passwords. Never commit them to version control. Ensure your `.env` file is listed in your `.gitignore` file. For production deployments, consider using IAM roles for enhanced security.

## 2. Creating the S3 Helper Module

`NextSaaSPilot` uses a centralized helper module for all storage operations. Create a new file at `lib/s3.ts` and add the following code. This module will contain the core logic for uploading and deleting files from your S3 bucket.

::: code-group

```tsx [ts: lib/s3.ts]
import "server-only";

import { appConfig } from "@/config";
import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

/**
 * ============================================
 * Configure S3 client with environment variables
 * ============================================
 */
const s3Client = new S3Client({
  region: appConfig.s3.region!,
  credentials: {
    accessKeyId: appConfig.s3.accessKey!,
    secretAccessKey: appConfig.s3.secretKey!,
  },
});

const UPLOAD_FOLDER = "uploads";
const BUCKET_NAME = appConfig.s3.bucketName!;

export function extractKeyFromUrl(url: string) {
  try {
    if (!url) throw new Error("Empty URL provided");

    // Parse the URL to get the S3 Object Key
    const urlObject = new URL(url);

    // Extract the pathname and remove leading slash
    // pathname gives us "/path/to/object.jpg", we want "path/to/object.jpg"
    const key = urlObject.pathname.replace(/^\//, "");

    // If the URL contains the bucket name in the hostname (virtual-hosted style URL)
    if (urlObject.hostname.includes(BUCKET_NAME)) {
      // The key is the pathname without leading slash
      return key;
    }

    // If the URL is path-style (bucket name is in the path)
    if (key.startsWith(BUCKET_NAME + "/")) {
      return key.substring(BUCKET_NAME.length + 1);
    }

    return key;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to extract key from S3 URL: ${message}`);
  }
}

export async function uploadToStorage(
  file: File,
  options: { contentType?: string; folder?: string } = {}
) {
  try {
    const { contentType = file.type, folder = UPLOAD_FOLDER } = options;

    // Create a unique filename with timestamp and original name
    const timestamp = new Date().getTime();
    const originalName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `${folder}/${timestamp}-${originalName}`;

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Upload file to aws s3
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: buffer,
      ContentType: contentType,
      //   ACL: "public-read" // comment it if you want to make objects private
    });

    await s3Client.send(command);

    return `https://${BUCKET_NAME}.s3.${appConfig.s3.region}.amazonaws.com/${key}`;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to upload file to aws s3: ${message}`);
  }
}

export async function removeFromStorage(url: string) {
  try {
    if (!url) {
      throw new Error(
        "A valid URL must be provided to remove an object from storage."
      );
    }

    // Check if the provided URL belongs to the configured S3 bucket
    if (!url.includes(BUCKET_NAME)) {
      console.warn(
        `The provided URL does not belong to the configured S3 bucket (${BUCKET_NAME}). Skipping removal: ${url}`
      );

      return false;
    }

    const key = extractKeyFromUrl(url);

    // Delete file/image from aws s3
    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    await s3Client.send(command);
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to remove object from aws s3: ${message}`);
  }
}
```

:::

This `lib/s3.ts` module exports two primary functions: `uploadToCloud` and `removeFromCloud`, which handle all interactions with your S3 bucket.

## 3. Integrating with Server Actions

Your Server Actions orchestrate the file operations and apply security checks. Ensure your file-related actions import the functions from the S3 helper module you just created.

1. **Open** the relevant Server Action file, for example. , `actions/file-actions.ts`.
2. **Ensure the import statement** points to the S3 helper

::: code-group

```tsx [ts: actions/file-actions.ts]
// Ensure this line imports from your new S3 helper
import { uploadToCloud, removeFromCloud } from "@/lib/s3";

// ... rest of the file logic remains the same ...
// Your actions will call uploadToCloud() or removeFromCloud()
```

:::

With this setup, your application's file management logic will correctly use the S3 helper.

> **ℹ️** **Security with Auth.js is Intact**: All file management actions within actions/file-actions.ts are protected by Auth.js. This ensures that only authenticated and authorized users can upload or delete files, regardless of the storage backend.
