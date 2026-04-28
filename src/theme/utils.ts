export function rem(value: number) {
  return `${value / 16}rem`;
}

export function responsiveFontSizes({ sm, md, lg }: { sm: number; md: number; lg: number }) {
  return {
    "@media (min-width:600px)": { fontSize: rem(sm) },
    "@media (min-width:900px)": { fontSize: rem(md) },
    "@media (min-width:1200px)": { fontSize: rem(lg) }
  };
}
