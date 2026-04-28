"use client";

import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { LockKeyhole, X } from "lucide-react";
import { appConfig } from "@/config";

export type PremiumModalProps = {
  open: boolean;
  onClose: () => void;
};

export function PremiumModal({ open, onClose }: PremiumModalProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        <Stack direction="row" alignItems="center" spacing={1.25}>
          <Box
            width={36}
            height={36}
            borderRadius={1.5}
            display="flex"
            alignItems="center"
            justifyContent="center"
            sx={(theme) => ({
              bgcolor: theme.palette.action.hover,
              color: theme.palette.text.primary
            })}
          >
            <LockKeyhole size={18} />
          </Box>
          <Typography variant="h6" fontWeight={800}>
            Premium Feature Locked
          </Typography>
        </Stack>

        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 12, top: 12 }}
          aria-label="Close"
        >
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Typography variant="body2" color="text.secondary">
          This module is available in the Full Boilerplate.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} color="inherit" variant="outlined">
          Not now
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={() => window.open(appConfig.salesLink, "_blank", "noopener,noreferrer")}
        >
          Upgrade to Pro
        </Button>
      </DialogActions>
    </Dialog>
  );
}

