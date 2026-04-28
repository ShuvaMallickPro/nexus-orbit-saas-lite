import type { Components, Theme } from "@mui/material/styles";

import Card from "./Card";
import Chip from "./Chip";
import Input from "./Input";
import Button from "./Button";
import Accordion from "./Accordion";

export function components(theme: Theme) {
  return Object.assign(
    Card(theme),
    Button(theme),
    Chip(theme),
    Input(theme),
    Accordion(theme)
  ) as Components;
}
