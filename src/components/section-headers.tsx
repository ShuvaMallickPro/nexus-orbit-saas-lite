import Box, { BoxProps } from "@mui/material/Box";
import Container, { ContainerProps } from "@mui/material/Container";
import Typography, { TypographyProps } from "@mui/material/Typography";

export function SectionHeader({ children, sx, ...props }: ContainerProps) {
  return (
    <Container
      component="section"
      maxWidth="lg"
      sx={{ py: { xs: 5, md: 8 }, px: { xs: 3, sm: 4 }, ...sx }}
      {...props}
    >
      {children}
    </Container>
  );
}

function SectionHeaderContent({ children, sx, ...props }: BoxProps) {
  return (
    <Box
      sx={{
        mx: "auto",
        maxWidth: "md",
        display: "flex",
        textAlign: "center",
        mb: { xs: 6, md: 8 },
        flexDirection: "column",
        ...sx
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

function SectionHeading({ children, sx, ...props }: TypographyProps) {
  return (
    <Typography
      variant="h3"
      component="h2"
      sx={{
        mt: 2,
        mb: 1.5,
        lineHeight: 1.2,
        fontWeight: 800,
        color: "text.primary",
        letterSpacing: "-0.02em",
        fontSize: { xs: "1.875rem", sm: "2.25rem" },
        ...sx
      }}
      {...props}
    >
      {children}
    </Typography>
  );
}

function SectionText({ children, sx, ...props }: TypographyProps) {
  return (
    <Typography
      variant="body1"
      sx={{
        lineHeight: 1.7,
        fontSize: "1rem",
        color: "text.secondary",
        ...sx
      }}
      {...props}
    >
      {children}
    </Typography>
  );
}

function SectionContent({ children, ...props }: BoxProps) {
  return <Box {...props}>{children}</Box>;
}

SectionHeader.HeaderContent = SectionHeaderContent;
SectionHeader.Heading = SectionHeading;
SectionHeader.Text = SectionText;
SectionHeader.Content = SectionContent;
