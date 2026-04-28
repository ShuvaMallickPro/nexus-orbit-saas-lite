import type { Direction } from "@mui/material/styles";

export type Theme = "light" | "dark";

export type SetWithUpdater<T> = T | ((prev: T) => T);

export type SettingsContextOptions = {
  theme: Theme;
  direction: Direction;
  setTheme: (value: SetWithUpdater<Theme>) => void;
  setDirection: (value: SetWithUpdater<Direction>) => void;
};

export type { User } from "@/types/user";
