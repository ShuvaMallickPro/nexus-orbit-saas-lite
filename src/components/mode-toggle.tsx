import IconButton from "@mui/material/IconButton";
import { SunMoon } from "lucide-react";
import { useSettings } from "@/hooks/use-settings";

export function ModeToggle() {
  const { setTheme } = useSettings();

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <IconButton aria-label="Toggle Theme" onClick={handleToggleTheme}>
      <SunMoon size={21} />
    </IconButton>
  );
}
