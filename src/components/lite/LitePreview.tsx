import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export interface LitePreviewProps {
  /** Public path under `/public` (e.g. `/lite/foo.jpg`) / পাবলিক ইমেজ পাথ */
  imageSrc: string;
}

/**
 * Static “pro block” preview with glass overlay.
 * ওভারলে সহ লাইট প্রিভিউ ব্লক।
 */
export function LitePreview({ imageSrc }: LitePreviewProps) {
  return (
    <Box
      position="relative"
      sx={{
        width: 1,
        borderRadius: "12px",
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden"
      }}
    >
      <Image
        src={imageSrc}
        alt=""
        width={1200}
        height={675}
        sizes="(max-width: 600px) 100vw, (max-width: 1200px) 90vw, 1120px"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          borderRadius: "12px"
        }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 3 },
          borderRadius: "12px",
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)",
          bgcolor: "rgba(255,255,255,0.1)"
        }}
      >
        <Typography
          variant="body1"
          component="p"
          textAlign="center"
          fontWeight={700}
          color="primary.main"
          sx={{ maxWidth: 560 }}
        >
          ✨ PRO VERSION PREVIEW: This section is a static image. Purchase the full NexusOrbit
          boilerplate to unlock the high-performance dynamic code for this block.
        </Typography>
      </Box>
    </Box>
  );
}
