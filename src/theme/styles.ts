export const globalStyles = {
  html: {
    scrollBehavior: "smooth"
  },
  // "*": {
  //   boxSizing: "border-box"
  // },
  // html: {
  //   margin: 0,
  //   padding: 0,
  //   width: "100%",
  //   height: "100%",
  //   scrollBehavior: "smooth",
  //   WebkitOverflowScrolling: "touch"
  // },
  // body: {
  //   margin: 0,
  //   padding: 0,
  //   width: "100%",
  //   height: "100%"
  // },
  input: {
    "&[type=number]": {
      MozAppearance: "textfield",
      "&::-webkit-outer-spin-button": {
        margin: 0,
        WebkitAppearance: "none"
      },
      "&::-webkit-inner-spin-button": {
        margin: 0,
        WebkitAppearance: "none"
      }
    }
  },
  img: {
    display: "block",
    maxWidth: "100%"
  },
  a: {
    textDecoration: "none",
    color: "inherit"
  }
} as const;
