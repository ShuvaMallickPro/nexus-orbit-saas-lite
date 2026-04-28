"use client";

import { useState, useCallback } from "react";
import Box, { BoxProps } from "@mui/material/Box";
import { keyframes } from "@mui/material/styles";

const marqueeHorizontal = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
`;

const marqueeVertical = keyframes`
  0% { transform: translateY(0); }
  100% { transform: translateY(-100%); }
`;

interface MarqueeProps extends BoxProps {
  repeat?: number;
  reverse?: boolean;
  duration?: string;
  vertical?: boolean;
  pauseOnHover?: boolean;
}

export function Marquee({
  children,
  repeat = 4,
  duration = "40s",
  reverse = false,
  vertical = false,
  pauseOnHover = false,
  sx,
  ...props
}: MarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);

  const handleMouseEnter = useCallback(() => {
    if (pauseOnHover) {
      setIsPaused(true);
    }
  }, [pauseOnHover]);

  const handleMouseLeave = useCallback(() => {
    if (pauseOnHover) {
      setIsPaused(false);
    }
  }, [pauseOnHover]);

  return (
    <Box
      {...props}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        p: 1,
        gap: 2,
        display: "flex",
        overflow: "hidden",
        flexDirection: vertical ? "column" : "row",
        ...sx
      }}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <Box
          key={i}
          sx={{
            gap: 2,
            display: "flex",
            flexShrink: 0,
            justifyContent: "space-around",
            flexDirection: vertical ? "column" : "row",
            animationName: vertical ? `${marqueeVertical}` : `${marqueeHorizontal}`,
            animationDuration: duration,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationDirection: reverse ? "reverse" : "normal",
            animationPlayState: isPaused ? "paused" : "running"
          }}
        >
          {children}
        </Box>
      ))}
    </Box>
  );
}
