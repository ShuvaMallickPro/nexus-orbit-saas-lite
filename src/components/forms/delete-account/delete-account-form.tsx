"use client";

import Link from "next/link";
import { AlertTriangle, Trash2, Loader2 } from "lucide-react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import { useDeleteAccountForm } from "./use-delete-account-form";

export function DeleteAccountForm() {
  const { isDeleting, showDialog, handleDeleteAccount, handleOpenDialog, handleCloseDialog } =
    useDeleteAccountForm();

  return (
    <>
      <Card
        sx={{
          maxWidth: 768,
          overflow: "hidden"
        }}
      >
        <CardHeader
          title="Remove account"
          subheader="This action is permanent. All your data will be removed and cannot be recovered."
          slotProps={{
            title: { variant: "h6", fontWeight: 600 },
            subheader: { variant: "body2", color: "text.secondary" }
          }}
          sx={{ pb: 1 }}
        />

        <CardContent sx={{ pt: 2, px: 3, pb: 3 }}>
          <Box
            sx={{
              borderRadius: 1.5,
              bgcolor: (theme) => alpha(theme.palette.background.paper, 1),
              px: 2,
              py: 1.5
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="flex-start">
              <Box color="error.main" sx={{ mt: 0.25, flexShrink: 0 }}>
                <AlertTriangle size={18} strokeWidth={2} />
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                <Box component="span" fontWeight={600} color="text.primary">
                  Important:
                </Box>{" "}
                Deleting your account will permanently remove all your data. It will not cancel your
                active subscription—cancel it in the{" "}
                <Button
                  component={Link}
                  href="/dashboard/billing"
                  variant="text"
                  size="small"
                  color="primary"
                  sx={{
                    p: 0,
                    minWidth: 0,
                    height: "auto",
                    fontSize: "inherit",
                    fontWeight: 600,
                    textTransform: "none",
                    "&:hover": { bgcolor: "transparent", textDecoration: "underline" }
                  }}
                >
                  Billing section
                </Button>{" "}
                before deleting to avoid future charges.
              </Typography>
            </Stack>
          </Box>
        </CardContent>

        <CardActions
          sx={{
            px: 3,
            py: 2,
            pt: 2,
            borderTop: 1,
            borderColor: "divider"
          }}
        >
          <Button
            variant="contained"
            color="error"
            disableElevation
            startIcon={<Trash2 size={16} strokeWidth={2} />}
            sx={{ textTransform: "none", fontWeight: 600 }}
            onClick={handleOpenDialog}
          >
            Delete my account
          </Button>
        </CardActions>
      </Card>

      <Dialog
        open={showDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: {
              borderRadius: 2,
              boxShadow: "none",
              border: "1px solid",
              borderColor: "divider"
            }
          }
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            fontWeight: 700,
            fontSize: "1.125rem"
          }}
        >
          <Box
            color="error.main"
            display="flex"
            alignItems="center"
            justifyContent="center"
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              bgcolor: (theme) => alpha(theme.palette.error.main, 0.08)
            }}
          >
            <AlertTriangle size={22} strokeWidth={2} />
          </Box>
          Delete account
        </DialogTitle>

        <DialogContent>
          <DialogContentText sx={{ color: "text.secondary", lineHeight: 1.6 }}>
            Are you sure you want to delete your account? All of your data will be permanently
            removed. This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2, pt: 0, gap: 1 }}>
          <Button
            variant="outlined"
            color="inherit"
            sx={{ textTransform: "none" }}
            onClick={handleCloseDialog}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            disableElevation
            sx={{ textTransform: "none", fontWeight: 600 }}
            onClick={handleDeleteAccount}
            disabled={isDeleting}
            startIcon={isDeleting ? <Loader2 size={16} className="animate-spin" /> : undefined}
          >
            {isDeleting ? "Processing..." : "Delete account"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
