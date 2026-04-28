"use client";

import Box from "@mui/material/Box";
import { keyframes } from "@mui/material/styles";

const blink = keyframes`
  from { opacity:0; } 
  to { opacity: 1; }
`;

export default function TypingEffect({ text = "Typing Effect" }: { text: string }) {
  return (
    <Box component="span">
      {text.split("").map((letter, index) => (
        <Box
          component="span"
          key={index}
          sx={{
            opacity: 0,
            animation: `${blink} 0.5s forwards`,
            animationDelay: `${index * 0.1}s`,
            display: "inline-block",
            whiteSpace: "pre"
          }}
        >
          {letter}
        </Box>
      ))}
    </Box>
  );
}
