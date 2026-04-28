import { Avatar, Box, Button, Stack, Typography } from "@mui/material";
import { Loader } from "lucide-react";
import type { ChangeEvent } from "react";

type AvatarUploadSectionUser = {
  name?: string | null;
  email?: string | null;
};

type AvatarUploadSectionProps = {
  user: AvatarUploadSectionUser;
  avatarPreview: string | null;
  isUploading: boolean;
  handleFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export function AvatarUploadSection({
  user,
  avatarPreview,
  isUploading,
  handleFileChange
}: AvatarUploadSectionProps) {
  return (
    <Stack direction="row" spacing={3} alignItems="center">
      <Avatar
        src={avatarPreview || undefined}
        alt={user?.name || ""}
        sx={{ width: 64, height: 64 }}
      >
        <Typography variant="h6">
          {user?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase()}
        </Typography>
      </Avatar>

      <Box>
        <Button
          component="label"
          variant="outlined"
          size="medium"
          disabled={isUploading}
          startIcon={isUploading && <Loader className="animate-spin" size={16} />}
          sx={{ mb: 0.5, textTransform: "none", fontWeight: 500 }}
        >
          {isUploading ? "Uploading..." : "Change avatar"}

          <input
            type="file"
            accept="image/jpeg,image/png,image/gif"
            hidden
            onChange={handleFileChange}
            disabled={isUploading}
          />
        </Button>

        <Typography variant="caption" color="text.secondary" display="block">
          JPG, GIF or PNG. 1MB Max.
        </Typography>
      </Box>
    </Stack>
  );
}
