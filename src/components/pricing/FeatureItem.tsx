import { Box, Stack, Typography } from "@mui/material";
import { Feature } from "./type";
import { Check, X } from "lucide-react";

export function FeatureItem({ title, isIncluded }: Feature) {
  const getColor = () => {
    if (isIncluded) return "success.main";
    else if (isIncluded === false) return "error.main";
    else return "primary.main";
  };

  const textColor = isIncluded === false ? "text.disabled" : "text.primary";

  return (
    <Stack direction="row" alignItems="flex-start" gap={1.5}>
      <Box color={getColor()}>{isIncluded !== false ? <Check size={18} /> : <X size={18} />}</Box>

      <Typography variant="body2" fontWeight={500} color={textColor}>
        {title}
      </Typography>
    </Stack>
  );
}
