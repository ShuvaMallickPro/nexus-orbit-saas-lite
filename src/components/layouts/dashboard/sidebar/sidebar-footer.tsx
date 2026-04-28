"use client";

import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import { alpha } from "@mui/material/styles";

export function SidebarFooter() {
  return (
    <Box p={2.2} mt="auto" display="flex" flexDirection="column" gap={1}>
      <Card
        elevation={0}
        sx={(theme) => ({
          bgcolor: alpha(theme.palette.action.active, 0.05),
          border: 1,
          borderColor: "divider",
          borderRadius: 2
        })}
      >
        <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
          <Box mb={2}>
            <Stack direction="row" alignItems="center" gap={1.5} mb={1.5}>
              <Box display="flex" color="primary.main">
                <Crown size={16} />
              </Box>

              <Typography variant="subtitle2" fontWeight={600} color="primary.main">
                On Trial
              </Typography>
            </Stack>

            <Typography variant="caption" color="text.secondary" lineHeight={0.1}>
              Unlock all features and get unlimited access to our support team.
            </Typography>
          </Box>

          <Link href="/dashboard/billing" style={{ textDecoration: "none" }}>
            <Button
              variant="contained"
              size="small"
              fullWidth
              sx={{ "&:hover .arrow-icon": { transform: "translateX(2px)" } }}
            >
              Upgrade
              <Box
                component="span"
                display="flex"
                ml={1}
                className="arrow-icon"
                sx={{ transition: "transform 0.2s" }}
              >
                <ArrowRight size={14} />
              </Box>
            </Button>
          </Link>
        </CardContent>
      </Card>
    </Box>
  );
}
