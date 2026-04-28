"use client";

import { Loader, Mail, Save, User } from "lucide-react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import InputAdornment from "@mui/material/InputAdornment";
import type { User as UserType } from "@/types/user";
import { useGeneralSettingForm } from "./use-general-setting-form";
import { AvatarUploadSection } from "./AvatarUpload";

export function GeneralSettingForm({ user }: { user: UserType }) {
  const { form, isUploading, avatarPreview, isSubmitting, handleFileChange, onSubmit } =
    useGeneralSettingForm({ user });

  const { errors } = form.formState;

  return (
    <Card
      variant="outlined"
      sx={{
        maxWidth: 768,
        borderRadius: 2,
        boxShadow: "none"
      }}
    >
      <CardHeader
        title="Personal information"
        subheader="Your main account information"
        slotProps={{
          subheader: { variant: "body2", color: "text.secondary" }
        }}
      />

      <CardContent>
        <Box
          component="form"
          onSubmit={(e) => {
            onSubmit(e);
          }}
          noValidate
        >
          <Stack spacing={4}>
            <AvatarUploadSection
              user={user}
              avatarPreview={avatarPreview}
              isUploading={isUploading}
              handleFileChange={handleFileChange}
            />

            <Divider />

            <TextField
              fullWidth
              label="Name"
              disabled={isSubmitting}
              {...form.register("name")}
              error={!!errors.name}
              helperText={errors.name?.message || "Your name as it appears across the platform"}
              slotProps={{
                inputLabel: {
                  shrink: true
                },
                input: {
                  startAdornment: (
                    <InputAdornment position="start" sx={{ marginLeft: -0.2 }}>
                      <User size={18} style={{ opacity: 0.6 }} />
                    </InputAdornment>
                  )
                }
              }}
            />

            <Divider />

            <TextField
              fullWidth
              label="Email address"
              value={user?.email || ""}
              disabled
              helperText="Used to sign in and for important notifications"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Mail size={18} style={{ opacity: 0.6 }} />
                    </InputAdornment>
                  )
                }
              }}
            />
          </Stack>

          <Button
            variant="contained"
            type="submit"
            disabled={isSubmitting || isUploading}
            startIcon={
              isSubmitting ? <Loader className="animate-spin" size={16} /> : <Save size={16} />
            }
            sx={{ mt: 2 }}
          >
            {isSubmitting ? "Saving changes..." : "Save changes"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
