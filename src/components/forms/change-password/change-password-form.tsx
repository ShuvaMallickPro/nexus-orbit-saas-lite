"use client";

import { Eye, EyeOff, Loader, Lock, Save } from "lucide-react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { useChangePasswordForm } from "./use-change-password-form";

export function ChangePasswordForm() {
  const {
    form,
    onSubmit,
    isSubmitting,
    showCurrentPassword,
    showNewPassword,
    showConfirmPassword,
    handleShowCurrentPassword,
    handleShowNewPassword,
    handleShowConfirmPassword
  } = useChangePasswordForm();

  // Helper to get errors cleanly
  const { errors } = form.formState;

  return (
    <Card
      variant="outlined"
      sx={{
        maxWidth: 672,
        borderRadius: 2,
        boxShadow: "none"
      }}
    >
      <CardContent>
        <Box component="form" onSubmit={onSubmit} noValidate>
          <Stack spacing={3}>
            <TextField
              fullWidth
              label="Current Password"
              placeholder="Enter your current password"
              type={showCurrentPassword ? "text" : "password"}
              {...form.register("currentPassword")}
              error={!!errors.currentPassword}
              helperText={errors.currentPassword?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock size={18} style={{ opacity: 0.6 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleShowCurrentPassword} edge="end" size="small">
                        {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
            />

            <TextField
              fullWidth
              label="New Password"
              placeholder="Enter your new password"
              type={showNewPassword ? "text" : "password"}
              {...form.register("newPassword")}
              error={!!errors.newPassword}
              helperText={errors.newPassword?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock size={18} style={{ opacity: 0.6 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleShowNewPassword} edge="end" size="small">
                        {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              placeholder="Confirm your new password"
              type={showConfirmPassword ? "text" : "password"}
              {...form.register("confirmPassword")}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock size={18} style={{ opacity: 0.6 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleShowConfirmPassword} edge="end" size="small">
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
            />
          </Stack>
        </Box>
      </CardContent>

      <CardActions sx={{ px: 3.2, pb: 3 }}>
        <Button
          variant="contained"
          onClick={onSubmit}
          disabled={isSubmitting}
          startIcon={
            isSubmitting ? <Loader className="animate-spin" size={16} /> : <Save size={16} />
          }
        >
          {isSubmitting ? "Updating password..." : "Update password"}
        </Button>
      </CardActions>
    </Card>
  );
}
