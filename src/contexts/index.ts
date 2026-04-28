"use client";

import { createContext } from "react";
import type { SettingsContextOptions } from "@/app/types";

const SettingsContext = createContext<SettingsContextOptions>({
  theme: "light",
  direction: "ltr",
  setTheme: () => {},
  setDirection: () => {}
});

export { SettingsContext };
