"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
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
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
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

// src/lib/theme/index.tsx
var theme_exports = {};
__export(theme_exports, {
  ThemeProvider: () => ThemeProvider,
  applyTheme: () => applyTheme,
  defaultTheme: () => defaultTheme,
  generateCSSVariables: () => generateCSSVariables,
  getThemeClass: () => getThemeClass,
  getThemeStyles: () => getThemeStyles,
  themes: () => themes,
  useTheme: () => useTheme
});
module.exports = __toCommonJS(theme_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var defaultTheme = {
  colors: {
    // Background colors
    bgForm: "#A8D5D8",
    bgFormAlt: "#9CCBCE",
    bgPaper: "#F5F2E8",
    bgMuted: "#E8E5DC",
    bgWhite: "#FFFFFF",
    // Text colors
    textPrimary: "#324D88",
    textSecondary: "#4A6BA8",
    textMuted: "#6B8BC8",
    textOnDark: "#F5F2E8",
    textError: "#C41E3A",
    textSuccess: "#2D5A27",
    // Border colors
    borderPrimary: "#324D88",
    borderLight: "#4A6BA8",
    borderMuted: "#6B8BC8",
    borderFocus: "#8B1538",
    // Header colors
    headerPrimary: "#8B1538",
    headerSecondary: "#4A0D1F",
    headerAccent: "#C41E3A",
    // Semantic colors
    error: "#C41E3A",
    errorBg: "#FFF5F5",
    success: "#2D5A27",
    successBg: "#F0FFF4",
    warning: "#B8860B",
    warningBg: "#FFFBEB",
    // Interactive colors
    interactiveFocus: "#8B1538",
    interactiveHover: "#E8E5DC",
    interactiveActive: "#C41E3A",
    interactiveHighlight: "#FFE4B5"
  },
  fonts: {
    typewriter: '"Courier Prime", "American Typewriter", "Courier New", Courier, monospace',
    mono: '"IBM Plex Mono", "Consolas", "Monaco", "Liberation Mono", monospace',
    handwriting: '"Caveat", "Dancing Script", cursive',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem"
  },
  borders: {
    thin: "1px solid",
    medium: "2px solid",
    thick: "3px solid"
  },
  radii: {
    none: "0",
    sm: "1px",
    md: "2px",
    lg: "4px",
    full: "9999px"
  },
  density: "default",
  scale: "md"
};
var themes = {
  default: defaultTheme,
  // Warmer, sepia-toned variant
  sepia: __spreadProps(__spreadValues({}, defaultTheme), {
    colors: __spreadProps(__spreadValues({}, defaultTheme.colors), {
      bgForm: "#F4E9D9",
      bgFormAlt: "#EDE2D0",
      bgPaper: "#FFF8F0",
      bgMuted: "#E8DCC8",
      textPrimary: "#5C4033",
      textSecondary: "#8B7355",
      textMuted: "#A89070",
      borderPrimary: "#8B7355",
      borderLight: "#A89070",
      borderMuted: "#C4B090"
    })
  }),
  // High contrast dark mode
  dark: __spreadProps(__spreadValues({}, defaultTheme), {
    colors: __spreadProps(__spreadValues({}, defaultTheme.colors), {
      bgForm: "#1A1A2E",
      bgFormAlt: "#16213E",
      bgPaper: "#242442",
      bgMuted: "#2D2D4A",
      bgWhite: "#16213E",
      textPrimary: "#E8E8E8",
      textSecondary: "#A8D5D8",
      textMuted: "#A0A0A0",
      textOnDark: "#E8E8E8",
      borderPrimary: "#4A5568",
      borderLight: "#5A6578",
      borderMuted: "#3A4558",
      interactiveHover: "#2D2D4A"
    })
  }),
  // Minimal grayscale
  minimal: __spreadProps(__spreadValues({}, defaultTheme), {
    colors: __spreadProps(__spreadValues({}, defaultTheme.colors), {
      bgForm: "#FFFFFF",
      bgFormAlt: "#F5F5F5",
      bgPaper: "#FFFFFF",
      bgMuted: "#E5E5E5",
      textPrimary: "#333333",
      textSecondary: "#666666",
      textMuted: "#888888",
      borderPrimary: "#CCCCCC",
      borderLight: "#DDDDDD",
      borderMuted: "#E5E5E5",
      headerPrimary: "#333333",
      headerAccent: "#000000"
    })
  })
};
function generateCSSVariables(theme) {
  return `
    --cc-bg-form: ${theme.colors.bgForm};
    --cc-bg-form-alt: ${theme.colors.bgFormAlt};
    --cc-bg-paper: ${theme.colors.bgPaper};
    --cc-bg-muted: ${theme.colors.bgMuted};
    --cc-bg-white: ${theme.colors.bgWhite};

    --cc-text-primary: ${theme.colors.textPrimary};
    --cc-text-secondary: ${theme.colors.textSecondary};
    --cc-text-muted: ${theme.colors.textMuted};
    --cc-text-on-dark: ${theme.colors.textOnDark};
    --cc-text-error: ${theme.colors.textError};
    --cc-text-success: ${theme.colors.textSuccess};

    --cc-border-primary: ${theme.colors.borderPrimary};
    --cc-border-light: ${theme.colors.borderLight};
    --cc-border-muted: ${theme.colors.borderMuted};
    --cc-border-focus: ${theme.colors.borderFocus};

    --cc-header-primary: ${theme.colors.headerPrimary};
    --cc-header-secondary: ${theme.colors.headerSecondary};
    --cc-header-accent: ${theme.colors.headerAccent};

    --cc-semantic-error: ${theme.colors.error};
    --cc-semantic-error-bg: ${theme.colors.errorBg};
    --cc-semantic-success: ${theme.colors.success};
    --cc-semantic-success-bg: ${theme.colors.successBg};
    --cc-semantic-warning: ${theme.colors.warning};
    --cc-semantic-warning-bg: ${theme.colors.warningBg};

    --cc-interactive-focus: ${theme.colors.interactiveFocus};
    --cc-interactive-hover: ${theme.colors.interactiveHover};
    --cc-interactive-active: ${theme.colors.interactiveActive};
    --cc-interactive-highlight: ${theme.colors.interactiveHighlight};

    --cc-font-typewriter: ${theme.fonts.typewriter};
    --cc-font-mono: ${theme.fonts.mono};
    --cc-font-handwriting: ${theme.fonts.handwriting};
    --cc-font-sans: ${theme.fonts.sans};

    --cc-space-xs: ${theme.spacing.xs};
    --cc-space-sm: ${theme.spacing.sm};
    --cc-space-md: ${theme.spacing.md};
    --cc-space-lg: ${theme.spacing.lg};
    --cc-space-xl: ${theme.spacing.xl};
  `.trim();
}
function getThemeStyles(theme) {
  return {
    "--cc-bg-form": theme.colors.bgForm,
    "--cc-bg-form-alt": theme.colors.bgFormAlt,
    "--cc-bg-paper": theme.colors.bgPaper,
    "--cc-bg-muted": theme.colors.bgMuted,
    "--cc-bg-white": theme.colors.bgWhite,
    "--cc-text-primary": theme.colors.textPrimary,
    "--cc-text-secondary": theme.colors.textSecondary,
    "--cc-text-muted": theme.colors.textMuted,
    "--cc-text-on-dark": theme.colors.textOnDark,
    "--cc-text-error": theme.colors.textError,
    "--cc-text-success": theme.colors.textSuccess,
    "--cc-border-primary": theme.colors.borderPrimary,
    "--cc-border-light": theme.colors.borderLight,
    "--cc-border-muted": theme.colors.borderMuted,
    "--cc-border-focus": theme.colors.borderFocus,
    "--cc-header-primary": theme.colors.headerPrimary,
    "--cc-header-secondary": theme.colors.headerSecondary,
    "--cc-header-accent": theme.colors.headerAccent,
    "--cc-semantic-error": theme.colors.error,
    "--cc-semantic-error-bg": theme.colors.errorBg,
    "--cc-semantic-success": theme.colors.success,
    "--cc-semantic-success-bg": theme.colors.successBg,
    "--cc-interactive-focus": theme.colors.interactiveFocus,
    "--cc-interactive-hover": theme.colors.interactiveHover,
    "--cc-font-typewriter": theme.fonts.typewriter,
    "--cc-font-mono": theme.fonts.mono,
    "--cc-font-handwriting": theme.fonts.handwriting,
    "--cc-font-sans": theme.fonts.sans
  };
}
var ThemeContext = (0, import_react.createContext)({
  theme: defaultTheme,
  themeName: "default"
});
function ThemeProvider({ theme = "default", children }) {
  const value = (0, import_react.useMemo)(() => {
    if (typeof theme === "string") {
      return {
        theme: themes[theme],
        themeName: theme
      };
    }
    return {
      theme,
      themeName: "default"
    };
  }, [theme]);
  const style = (0, import_react.useMemo)(() => getThemeStyles(value.theme), [value.theme]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, { value, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "cc-root", style, children }) });
}
function useTheme() {
  return (0, import_react.useContext)(ThemeContext);
}
function applyTheme(themeName) {
  return {
    "data-cc-theme": themeName
  };
}
function getThemeClass(themeName) {
  return `cc-theme-${themeName}`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ThemeProvider,
  applyTheme,
  defaultTheme,
  generateCSSVariables,
  getThemeClass,
  getThemeStyles,
  themes,
  useTheme
});
//# sourceMappingURL=index.js.map