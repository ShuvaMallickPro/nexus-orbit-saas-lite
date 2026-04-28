import { zodResolver } from "@hookform/resolvers/zod";
// import { useSession } from "next-auth/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { FieldErrors } from "react-hook-form";
import { uploadFileToStorage } from "@/actions/file-actions";
import { updateUserProfile } from "@/actions/setting-actions";
import { generalSettingsSchema, GeneralSettingsSchema } from "@/lib/zod-schemas";
import type { User } from "@/types/user";
import { toast } from "sonner";

export function useGeneralSettingForm({ user }: { user: User }) {
  // const { data: session } = useSession();
  const [isUploading, setIsUploading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(user?.image || null);

  const form = useForm<GeneralSettingsSchema>({
    resolver: zodResolver(generalSettingsSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      image: user?.image || ""
    }
  });

  const {
    setValue,
    handleSubmit,
    formState: { isSubmitting }
  } = form;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setIsUploading(true);

      // Show local preview image immediately
      const objectUrl = URL.createObjectURL(file);
      setAvatarPreview(objectUrl);

      // Replace the old image with the new one
      const result = await uploadFileToStorage(file);
      console.log("uploadFileToStorage result", result);

      if (result.status === "success") {
        setValue("image", result.url);
      } else {
        toast.error(result.message || "Error while uploading avatar");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const onValid = async (data: GeneralSettingsSchema) => {
    console.log("GeneralSettingForm onValid data", data);

    const result = await updateUserProfile(data);

    if (result.status === "success") {
      // update();
      toast.success("Profile updated successfully");
    } else if (result.errors && result.errors.fieldErrors) {
      // Set field errors in the form if they exist
      Object.entries(result.errors.fieldErrors).forEach(([field, errors]) => {
        if (errors && errors.length > 0) {
          form.setError(field as keyof GeneralSettingsSchema, {
            type: "server",
            message: errors[0]
          });
        }
      });
      toast.error("Please correct the errors in the form");
    } else {
      toast.error("Error while updating profile");
    }
  };

  const onInvalid = (errors: FieldErrors<GeneralSettingsSchema>) => {
    console.log("GeneralSettingForm onInvalid errors", errors);
    toast.error("Form validation failed. Please fix the highlighted fields.");
  };

  const onSubmit = handleSubmit(onValid, onInvalid);

  return {
    form,
    isUploading,
    avatarPreview,
    isSubmitting,
    handleFileChange,
    onSubmit
  };
}
