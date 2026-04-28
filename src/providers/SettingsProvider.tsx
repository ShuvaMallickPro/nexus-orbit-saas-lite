"use client";

import { type Direction } from "@mui/material/styles";
import { type PropsWithChildren, useCallback, useMemo } from "react";
import { useStorage } from "@/hooks/use-storage";
import { SettingsContext } from "@/contexts";
import type { SetWithUpdater, Theme } from "@/app/types";

export function SettingsProvider({ children }: PropsWithChildren) {
  const { storedValue: theme, setValue: setTheme } = useStorage<Theme>("sass:theme", "light");

  const { storedValue: direction, setValue: setDirection } = useStorage<Direction>(
    "sass:direction",
    "ltr"
  );

  const handleSetTheme = useCallback(
    (value: SetWithUpdater<Theme>) => {
      setTheme(value);
    },
    [setTheme]
  );

  const handleSetDirection = useCallback(
    (value: SetWithUpdater<Direction>) => {
      setDirection(value);
    },
    [setDirection]
  );

  const contextValue = useMemo(
    () => ({
      theme,
      direction,
      setTheme: handleSetTheme,
      setDirection: handleSetDirection
    }),
    [theme, direction, handleSetTheme, handleSetDirection]
  );

  return <SettingsContext value={contextValue}>{children}</SettingsContext>;
}
