import "react";

// Lets components pass custom properties (--x, --i) through the style prop.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
