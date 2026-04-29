"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/lib/tokens/index.ts
var tokens_exports = {};
__export(tokens_exports, {
  borderTokens: () => borderTokens,
  borders: () => borders,
  colorTokens: () => colorTokens,
  colors: () => colors,
  componentTokens: () => componentTokens,
  effectTokens: () => effectTokens,
  generateCSSVariables: () => generateCSSVariables,
  spacing: () => spacing,
  spacingTokens: () => spacingTokens,
  tokens: () => tokens,
  typography: () => typography,
  typographyTokens: () => typographyTokens,
  zIndexTokens: () => zIndexTokens
});
module.exports = __toCommonJS(tokens_exports);

// src/lib/tokens/colors.ts
var colors = {
  // Backgrounds
  background: {
    form: "#A8D5D8",
    // Teal/seafoam - main form background
    formAlt: "#9CCBCE",
    // Slightly darker teal for alternating rows
    paper: "#F5F2E8",
    // Aged paper white for input areas
    muted: "#E8E5DC"
    // Muted cream for disabled states
  },
  // Headers & Accents
  header: {
    primary: "#8B1538",
    // Deep burgundy/maroon for main headers
    secondary: "#4A0D1F",
    // Darker variant for hover/active
    accent: "#C41E3A"
    // Brighter red for emphasis
  },
  // Borders & Lines
  border: {
    primary: "#1A1A1A",
    // Near-black for primary borders
    thin: "#2D2D2D",
    // Slightly lighter for thin rules
    muted: "#666666"
    // Gray for subtle divisions
  },
  // Text
  text: {
    primary: "#1A1A1A",
    // Near-black for main text
    secondary: "#333333",
    // Dark gray for secondary
    onDark: "#F5F2E8",
    // Light text on dark backgrounds
    muted: "#666666",
    // Muted text for labels
    typewriter: "#0A0A0A"
    // Intense black for typewriter effect
  },
  // Interactive
  interactive: {
    checkbox: "#1A1A1A",
    // Black for checkbox marks
    strikethrough: "#1A1A1A",
    // Black for N/A diagonal lines
    highlight: "#FFE4B5"
    // Muted yellow for highlights
  }
};

// src/lib/tokens/typography.ts
var typography = {
  fonts: {
    // Primary typewriter font stack
    typewriter: '"American Typewriter", "Courier Prime", "Courier New", Courier, monospace',
    // Alternative mono for code/technical
    mono: '"IBM Plex Mono", "Consolas", "Monaco", monospace',
    // Sans-serif fallback for accessibility
    sans: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif'
  },
  sizes: {
    xs: "0.625rem",
    // 10px - fine print
    sm: "0.75rem",
    // 12px - labels, footnotes
    base: "0.875rem",
    // 14px - body text
    md: "1rem",
    // 16px - standard inputs
    lg: "1.125rem",
    // 18px - section headers
    xl: "1.25rem",
    // 20px - major headers
    "2xl": "1.5rem"
    // 24px - page titles
  },
  weights: {
    normal: 400,
    medium: 500,
    bold: 700
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75
  },
  letterSpacing: {
    tight: "-0.02em",
    normal: "0",
    wide: "0.05em",
    wider: "0.1em",
    typewriter: "0.08em"
    // Authentic typewriter spacing
  }
};

// src/lib/tokens/spacing.ts
var spacing = {
  // Base unit: 4px
  0: "0",
  px: "1px",
  0.5: "0.125rem",
  // 2px
  1: "0.25rem",
  // 4px
  2: "0.5rem",
  // 8px
  3: "0.75rem",
  // 12px
  4: "1rem",
  // 16px
  5: "1.25rem",
  // 20px
  6: "1.5rem",
  // 24px
  8: "2rem",
  // 32px
  10: "2.5rem",
  // 40px
  12: "3rem"
  // 48px
};
var borders = {
  width: {
    thin: "1px",
    medium: "2px",
    thick: "3px"
  },
  // Border radii - vintage forms have sharp corners
  radius: {
    none: "0",
    sm: "1px",
    // Subtle rounding for print imperfections
    md: "2px"
  }
};

// src/lib/tokens/tokens.ts
var colorTokens = {
  // Background colors
  bg: {
    form: "#A8D5D8",
    // Teal/seafoam - main form background
    formAlt: "#9CCBCE",
    // Slightly darker teal for alternating rows
    paper: "#F5F2E8",
    // Aged paper white for input areas
    muted: "#E8E5DC",
    // Muted cream for disabled states
    white: "#FFFFFF",
    // Pure white for input fields
    dark: "#1A1A2E",
    // Dark mode background
    darkSurface: "#16213E"
    // Dark mode surface
  },
  // Text colors
  text: {
    primary: "#324D88",
    // Navy blue - main text
    secondary: "#4A6BA8",
    // Lighter navy for secondary text
    muted: "#6B8BC8",
    // Muted blue for placeholder/disabled
    dark: "#1A1A1A",
    // Near black for high contrast
    onDark: "#F5F2E8",
    // Light text on dark backgrounds
    typewriter: "#324D88",
    // Typewriter ink color
    error: "#C41E3A",
    // Error text
    success: "#2D5A27"
    // Success text
  },
  // Border colors
  border: {
    primary: "#324D88",
    // Navy blue - main borders
    light: "#4A6BA8",
    // Lighter border variant
    muted: "#6B8BC8",
    // Muted borders
    dark: "#1A1A1A",
    // High contrast borders
    focus: "#8B1538"
    // Focus ring color
  },
  // Header/accent colors
  header: {
    primary: "#8B1538",
    // Deep burgundy/maroon
    secondary: "#4A0D1F",
    // Darker burgundy for hover
    accent: "#C41E3A",
    // Bright red for emphasis
    navy: "#1E3A5F"
    // Navy header variant
  },
  // Interactive/state colors
  interactive: {
    focus: "#8B1538",
    // Focus ring
    hover: "#E8E5DC",
    // Hover background
    active: "#C41E3A",
    // Active/pressed state
    highlight: "#FFE4B5",
    // Yellow highlight
    selection: "#B8D4E3"
    // Text selection
  },
  // Semantic colors
  semantic: {
    error: "#C41E3A",
    // Error red
    errorBg: "#FFF5F5",
    // Error background
    success: "#2D5A27",
    // Success green
    successBg: "#F0FFF4",
    // Success background
    warning: "#B8860B",
    // Warning amber
    warningBg: "#FFFBEB",
    // Warning background
    info: "#324D88",
    // Info blue
    infoBg: "#EBF4FF"
    // Info background
  }
};
var typographyTokens = {
  // Font families
  font: {
    typewriter: '"American Typewriter", "Courier Prime", "Courier New", Courier, monospace',
    mono: '"Berkeley Mono", "IBM Plex Mono", "Consolas", "Monaco", monospace',
    handwriting: '"Caveat", "Dancing Script", cursive',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  },
  // Font sizes
  size: {
    "2xs": "0.625rem",
    // 10px - fine print
    xs: "0.75rem",
    // 12px - labels, footnotes
    sm: "0.8125rem",
    // 13px - small text
    base: "0.875rem",
    // 14px - body text
    md: "1rem",
    // 16px - standard inputs
    lg: "1.125rem",
    // 18px - section headers
    xl: "1.25rem",
    // 20px - major headers
    "2xl": "1.5rem",
    // 24px - page titles
    "3xl": "1.875rem",
    // 30px - large titles
    "4xl": "2.25rem"
    // 36px - hero text
  },
  // Font weights
  weight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700"
  },
  // Line heights
  leading: {
    none: "1",
    tight: "1.2",
    snug: "1.375",
    normal: "1.5",
    relaxed: "1.625",
    loose: "2"
  },
  // Letter spacing
  tracking: {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
    typewriter: "0.08em"
    // Authentic typewriter spacing
  }
};
var spacingTokens = {
  space: {
    0: "0",
    px: "1px",
    0.5: "0.125rem",
    // 2px
    1: "0.25rem",
    // 4px
    1.5: "0.375rem",
    // 6px
    2: "0.5rem",
    // 8px
    2.5: "0.625rem",
    // 10px
    3: "0.75rem",
    // 12px
    3.5: "0.875rem",
    // 14px
    4: "1rem",
    // 16px
    5: "1.25rem",
    // 20px
    6: "1.5rem",
    // 24px
    7: "1.75rem",
    // 28px
    8: "2rem",
    // 32px
    9: "2.25rem",
    // 36px
    10: "2.5rem",
    // 40px
    11: "2.75rem",
    // 44px
    12: "3rem",
    // 48px
    14: "3.5rem",
    // 56px
    16: "4rem"
    // 64px
  }
};
var borderTokens = {
  width: {
    none: "0",
    thin: "1px",
    medium: "2px",
    thick: "3px"
  },
  radius: {
    none: "0",
    sm: "1px",
    // Subtle rounding for print imperfections
    md: "2px",
    lg: "4px",
    xl: "8px",
    full: "9999px"
  },
  style: {
    solid: "solid",
    dashed: "dashed",
    dotted: "dotted",
    double: "double"
  }
};
var effectTokens = {
  shadow: {
    none: "none",
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)",
    focus: "inset 0 0 0 1px #8B1538"
  },
  transition: {
    none: "none",
    fast: "0.1s ease",
    normal: "0.15s ease",
    slow: "0.3s ease"
  },
  opacity: {
    disabled: "0.5",
    muted: "0.6",
    hover: "0.8",
    full: "1"
  }
};
var zIndexTokens = {
  z: {
    hide: "-1",
    base: "0",
    raised: "1",
    dropdown: "1000",
    sticky: "1100",
    modal: "1200",
    popover: "1300",
    tooltip: "1400",
    toast: "1500",
    max: "9999"
  }
};
var componentTokens = {
  // FormField
  formField: {
    labelSize: typographyTokens.size.xs,
    inputPaddingX: spacingTokens.space[2],
    inputPaddingY: spacingTokens.space[1.5],
    borderRadius: borderTokens.radius.sm
  },
  // Checkbox
  checkbox: {
    sizeSm: "14px",
    sizeMd: "18px",
    sizeLg: "24px",
    borderWidth: borderTokens.width.medium
  },
  // Table
  table: {
    cellPaddingX: spacingTokens.space[2],
    cellPaddingY: spacingTokens.space[1.5],
    headerBg: colorTokens.header.primary,
    rowAltBg: colorTokens.bg.formAlt
  },
  // Section
  section: {
    headerHeight: "2rem",
    padding: spacingTokens.space[4],
    gap: spacingTokens.space[3]
  }
};
function flattenObject(obj, prefix = "") {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    const cssKey = prefix ? `${prefix}-${key}` : key;
    if (typeof value === "object" && value !== null) {
      Object.assign(result, flattenObject(value, cssKey));
    } else {
      result[cssKey] = String(value);
    }
  }
  return result;
}
function generateCSSVariables() {
  const allTokens = __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, flattenObject(colorTokens)), flattenObject(typographyTokens)), flattenObject(spacingTokens)), flattenObject(borderTokens)), flattenObject(effectTokens)), flattenObject(zIndexTokens));
  const lines = Object.entries(allTokens).map(([key, value]) => `  --cc-${key}: ${value};`).join("\n");
  return `:root {
${lines}
}`;
}
var tokens = {
  colors: colorTokens,
  typography: typographyTokens,
  spacing: spacingTokens,
  borders: borderTokens,
  effects: effectTokens,
  zIndex: zIndexTokens,
  components: componentTokens
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  borderTokens,
  borders,
  colorTokens,
  colors,
  componentTokens,
  effectTokens,
  generateCSSVariables,
  spacing,
  spacingTokens,
  tokens,
  typography,
  typographyTokens,
  zIndexTokens
});
//# sourceMappingURL=index.js.map