declare const colors: {
    readonly background: {
        readonly form: "#A8D5D8";
        readonly formAlt: "#9CCBCE";
        readonly paper: "#F5F2E8";
        readonly muted: "#E8E5DC";
    };
    readonly header: {
        readonly primary: "#8B1538";
        readonly secondary: "#4A0D1F";
        readonly accent: "#C41E3A";
    };
    readonly border: {
        readonly primary: "#1A1A1A";
        readonly thin: "#2D2D2D";
        readonly muted: "#666666";
    };
    readonly text: {
        readonly primary: "#1A1A1A";
        readonly secondary: "#333333";
        readonly onDark: "#F5F2E8";
        readonly muted: "#666666";
        readonly typewriter: "#0A0A0A";
    };
    readonly interactive: {
        readonly checkbox: "#1A1A1A";
        readonly strikethrough: "#1A1A1A";
        readonly highlight: "#FFE4B5";
    };
};
type Colors = typeof colors;

declare const typography: {
    readonly fonts: {
        readonly typewriter: "\"American Typewriter\", \"Courier Prime\", \"Courier New\", Courier, monospace";
        readonly mono: "\"IBM Plex Mono\", \"Consolas\", \"Monaco\", monospace";
        readonly sans: "\"Inter\", -apple-system, BlinkMacSystemFont, sans-serif";
    };
    readonly sizes: {
        readonly xs: "0.625rem";
        readonly sm: "0.75rem";
        readonly base: "0.875rem";
        readonly md: "1rem";
        readonly lg: "1.125rem";
        readonly xl: "1.25rem";
        readonly '2xl': "1.5rem";
    };
    readonly weights: {
        readonly normal: 400;
        readonly medium: 500;
        readonly bold: 700;
    };
    readonly lineHeights: {
        readonly tight: 1.2;
        readonly normal: 1.5;
        readonly relaxed: 1.75;
    };
    readonly letterSpacing: {
        readonly tight: "-0.02em";
        readonly normal: "0";
        readonly wide: "0.05em";
        readonly wider: "0.1em";
        readonly typewriter: "0.08em";
    };
};
type Typography = typeof typography;

declare const spacing: {
    readonly 0: "0";
    readonly px: "1px";
    readonly 0.5: "0.125rem";
    readonly 1: "0.25rem";
    readonly 2: "0.5rem";
    readonly 3: "0.75rem";
    readonly 4: "1rem";
    readonly 5: "1.25rem";
    readonly 6: "1.5rem";
    readonly 8: "2rem";
    readonly 10: "2.5rem";
    readonly 12: "3rem";
};
declare const borders: {
    readonly width: {
        readonly thin: "1px";
        readonly medium: "2px";
        readonly thick: "3px";
    };
    readonly radius: {
        readonly none: "0";
        readonly sm: "1px";
        readonly md: "2px";
    };
};
type Spacing = typeof spacing;
type Borders = typeof borders;

/**
 * Carbon Copy Design Tokens
 * Single source of truth for all design values
 * These tokens generate both TypeScript constants and CSS variables
 */
declare const colorTokens: {
    readonly bg: {
        readonly form: "#A8D5D8";
        readonly formAlt: "#9CCBCE";
        readonly paper: "#F5F2E8";
        readonly muted: "#E8E5DC";
        readonly white: "#FFFFFF";
        readonly dark: "#1A1A2E";
        readonly darkSurface: "#16213E";
    };
    readonly text: {
        readonly primary: "#324D88";
        readonly secondary: "#4A6BA8";
        readonly muted: "#6B8BC8";
        readonly dark: "#1A1A1A";
        readonly onDark: "#F5F2E8";
        readonly typewriter: "#324D88";
        readonly error: "#C41E3A";
        readonly success: "#2D5A27";
    };
    readonly border: {
        readonly primary: "#324D88";
        readonly light: "#4A6BA8";
        readonly muted: "#6B8BC8";
        readonly dark: "#1A1A1A";
        readonly focus: "#8B1538";
    };
    readonly header: {
        readonly primary: "#8B1538";
        readonly secondary: "#4A0D1F";
        readonly accent: "#C41E3A";
        readonly navy: "#1E3A5F";
    };
    readonly interactive: {
        readonly focus: "#8B1538";
        readonly hover: "#E8E5DC";
        readonly active: "#C41E3A";
        readonly highlight: "#FFE4B5";
        readonly selection: "#B8D4E3";
    };
    readonly semantic: {
        readonly error: "#C41E3A";
        readonly errorBg: "#FFF5F5";
        readonly success: "#2D5A27";
        readonly successBg: "#F0FFF4";
        readonly warning: "#B8860B";
        readonly warningBg: "#FFFBEB";
        readonly info: "#324D88";
        readonly infoBg: "#EBF4FF";
    };
};
declare const typographyTokens: {
    readonly font: {
        readonly typewriter: "\"American Typewriter\", \"Courier Prime\", \"Courier New\", Courier, monospace";
        readonly mono: "\"Berkeley Mono\", \"IBM Plex Mono\", \"Consolas\", \"Monaco\", monospace";
        readonly handwriting: "\"Caveat\", \"Dancing Script\", cursive";
        readonly sans: "\"Inter\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
    };
    readonly size: {
        readonly '2xs': "0.625rem";
        readonly xs: "0.75rem";
        readonly sm: "0.8125rem";
        readonly base: "0.875rem";
        readonly md: "1rem";
        readonly lg: "1.125rem";
        readonly xl: "1.25rem";
        readonly '2xl': "1.5rem";
        readonly '3xl': "1.875rem";
        readonly '4xl': "2.25rem";
    };
    readonly weight: {
        readonly normal: "400";
        readonly medium: "500";
        readonly semibold: "600";
        readonly bold: "700";
    };
    readonly leading: {
        readonly none: "1";
        readonly tight: "1.2";
        readonly snug: "1.375";
        readonly normal: "1.5";
        readonly relaxed: "1.625";
        readonly loose: "2";
    };
    readonly tracking: {
        readonly tighter: "-0.05em";
        readonly tight: "-0.025em";
        readonly normal: "0";
        readonly wide: "0.025em";
        readonly wider: "0.05em";
        readonly widest: "0.1em";
        readonly typewriter: "0.08em";
    };
};
declare const spacingTokens: {
    readonly space: {
        readonly 0: "0";
        readonly px: "1px";
        readonly 0.5: "0.125rem";
        readonly 1: "0.25rem";
        readonly 1.5: "0.375rem";
        readonly 2: "0.5rem";
        readonly 2.5: "0.625rem";
        readonly 3: "0.75rem";
        readonly 3.5: "0.875rem";
        readonly 4: "1rem";
        readonly 5: "1.25rem";
        readonly 6: "1.5rem";
        readonly 7: "1.75rem";
        readonly 8: "2rem";
        readonly 9: "2.25rem";
        readonly 10: "2.5rem";
        readonly 11: "2.75rem";
        readonly 12: "3rem";
        readonly 14: "3.5rem";
        readonly 16: "4rem";
    };
};
declare const borderTokens: {
    readonly width: {
        readonly none: "0";
        readonly thin: "1px";
        readonly medium: "2px";
        readonly thick: "3px";
    };
    readonly radius: {
        readonly none: "0";
        readonly sm: "1px";
        readonly md: "2px";
        readonly lg: "4px";
        readonly xl: "8px";
        readonly full: "9999px";
    };
    readonly style: {
        readonly solid: "solid";
        readonly dashed: "dashed";
        readonly dotted: "dotted";
        readonly double: "double";
    };
};
declare const effectTokens: {
    readonly shadow: {
        readonly none: "none";
        readonly sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)";
        readonly md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)";
        readonly lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
        readonly inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)";
        readonly focus: "inset 0 0 0 1px #8B1538";
    };
    readonly transition: {
        readonly none: "none";
        readonly fast: "0.1s ease";
        readonly normal: "0.15s ease";
        readonly slow: "0.3s ease";
    };
    readonly opacity: {
        readonly disabled: "0.5";
        readonly muted: "0.6";
        readonly hover: "0.8";
        readonly full: "1";
    };
};
declare const zIndexTokens: {
    readonly z: {
        readonly hide: "-1";
        readonly base: "0";
        readonly raised: "1";
        readonly dropdown: "1000";
        readonly sticky: "1100";
        readonly modal: "1200";
        readonly popover: "1300";
        readonly tooltip: "1400";
        readonly toast: "1500";
        readonly max: "9999";
    };
};
declare const componentTokens: {
    readonly formField: {
        readonly labelSize: "0.75rem";
        readonly inputPaddingX: "0.5rem";
        readonly inputPaddingY: "0.375rem";
        readonly borderRadius: "1px";
    };
    readonly checkbox: {
        readonly sizeSm: "14px";
        readonly sizeMd: "18px";
        readonly sizeLg: "24px";
        readonly borderWidth: "2px";
    };
    readonly table: {
        readonly cellPaddingX: "0.5rem";
        readonly cellPaddingY: "0.375rem";
        readonly headerBg: "#8B1538";
        readonly rowAltBg: "#9CCBCE";
    };
    readonly section: {
        readonly headerHeight: "2rem";
        readonly padding: "1rem";
        readonly gap: "0.75rem";
    };
};
type ColorTokens = typeof colorTokens;
type TypographyTokens = typeof typographyTokens;
type SpacingTokens = typeof spacingTokens;
type BorderTokens = typeof borderTokens;
type EffectTokens = typeof effectTokens;
type ZIndexTokens = typeof zIndexTokens;
type ComponentTokens = typeof componentTokens;
declare function generateCSSVariables(): string;
declare const tokens: {
    readonly colors: {
        readonly bg: {
            readonly form: "#A8D5D8";
            readonly formAlt: "#9CCBCE";
            readonly paper: "#F5F2E8";
            readonly muted: "#E8E5DC";
            readonly white: "#FFFFFF";
            readonly dark: "#1A1A2E";
            readonly darkSurface: "#16213E";
        };
        readonly text: {
            readonly primary: "#324D88";
            readonly secondary: "#4A6BA8";
            readonly muted: "#6B8BC8";
            readonly dark: "#1A1A1A";
            readonly onDark: "#F5F2E8";
            readonly typewriter: "#324D88";
            readonly error: "#C41E3A";
            readonly success: "#2D5A27";
        };
        readonly border: {
            readonly primary: "#324D88";
            readonly light: "#4A6BA8";
            readonly muted: "#6B8BC8";
            readonly dark: "#1A1A1A";
            readonly focus: "#8B1538";
        };
        readonly header: {
            readonly primary: "#8B1538";
            readonly secondary: "#4A0D1F";
            readonly accent: "#C41E3A";
            readonly navy: "#1E3A5F";
        };
        readonly interactive: {
            readonly focus: "#8B1538";
            readonly hover: "#E8E5DC";
            readonly active: "#C41E3A";
            readonly highlight: "#FFE4B5";
            readonly selection: "#B8D4E3";
        };
        readonly semantic: {
            readonly error: "#C41E3A";
            readonly errorBg: "#FFF5F5";
            readonly success: "#2D5A27";
            readonly successBg: "#F0FFF4";
            readonly warning: "#B8860B";
            readonly warningBg: "#FFFBEB";
            readonly info: "#324D88";
            readonly infoBg: "#EBF4FF";
        };
    };
    readonly typography: {
        readonly font: {
            readonly typewriter: "\"American Typewriter\", \"Courier Prime\", \"Courier New\", Courier, monospace";
            readonly mono: "\"Berkeley Mono\", \"IBM Plex Mono\", \"Consolas\", \"Monaco\", monospace";
            readonly handwriting: "\"Caveat\", \"Dancing Script\", cursive";
            readonly sans: "\"Inter\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
        };
        readonly size: {
            readonly '2xs': "0.625rem";
            readonly xs: "0.75rem";
            readonly sm: "0.8125rem";
            readonly base: "0.875rem";
            readonly md: "1rem";
            readonly lg: "1.125rem";
            readonly xl: "1.25rem";
            readonly '2xl': "1.5rem";
            readonly '3xl': "1.875rem";
            readonly '4xl': "2.25rem";
        };
        readonly weight: {
            readonly normal: "400";
            readonly medium: "500";
            readonly semibold: "600";
            readonly bold: "700";
        };
        readonly leading: {
            readonly none: "1";
            readonly tight: "1.2";
            readonly snug: "1.375";
            readonly normal: "1.5";
            readonly relaxed: "1.625";
            readonly loose: "2";
        };
        readonly tracking: {
            readonly tighter: "-0.05em";
            readonly tight: "-0.025em";
            readonly normal: "0";
            readonly wide: "0.025em";
            readonly wider: "0.05em";
            readonly widest: "0.1em";
            readonly typewriter: "0.08em";
        };
    };
    readonly spacing: {
        readonly space: {
            readonly 0: "0";
            readonly px: "1px";
            readonly 0.5: "0.125rem";
            readonly 1: "0.25rem";
            readonly 1.5: "0.375rem";
            readonly 2: "0.5rem";
            readonly 2.5: "0.625rem";
            readonly 3: "0.75rem";
            readonly 3.5: "0.875rem";
            readonly 4: "1rem";
            readonly 5: "1.25rem";
            readonly 6: "1.5rem";
            readonly 7: "1.75rem";
            readonly 8: "2rem";
            readonly 9: "2.25rem";
            readonly 10: "2.5rem";
            readonly 11: "2.75rem";
            readonly 12: "3rem";
            readonly 14: "3.5rem";
            readonly 16: "4rem";
        };
    };
    readonly borders: {
        readonly width: {
            readonly none: "0";
            readonly thin: "1px";
            readonly medium: "2px";
            readonly thick: "3px";
        };
        readonly radius: {
            readonly none: "0";
            readonly sm: "1px";
            readonly md: "2px";
            readonly lg: "4px";
            readonly xl: "8px";
            readonly full: "9999px";
        };
        readonly style: {
            readonly solid: "solid";
            readonly dashed: "dashed";
            readonly dotted: "dotted";
            readonly double: "double";
        };
    };
    readonly effects: {
        readonly shadow: {
            readonly none: "none";
            readonly sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)";
            readonly md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)";
            readonly lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
            readonly inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)";
            readonly focus: "inset 0 0 0 1px #8B1538";
        };
        readonly transition: {
            readonly none: "none";
            readonly fast: "0.1s ease";
            readonly normal: "0.15s ease";
            readonly slow: "0.3s ease";
        };
        readonly opacity: {
            readonly disabled: "0.5";
            readonly muted: "0.6";
            readonly hover: "0.8";
            readonly full: "1";
        };
    };
    readonly zIndex: {
        readonly z: {
            readonly hide: "-1";
            readonly base: "0";
            readonly raised: "1";
            readonly dropdown: "1000";
            readonly sticky: "1100";
            readonly modal: "1200";
            readonly popover: "1300";
            readonly tooltip: "1400";
            readonly toast: "1500";
            readonly max: "9999";
        };
    };
    readonly components: {
        readonly formField: {
            readonly labelSize: "0.75rem";
            readonly inputPaddingX: "0.5rem";
            readonly inputPaddingY: "0.375rem";
            readonly borderRadius: "1px";
        };
        readonly checkbox: {
            readonly sizeSm: "14px";
            readonly sizeMd: "18px";
            readonly sizeLg: "24px";
            readonly borderWidth: "2px";
        };
        readonly table: {
            readonly cellPaddingX: "0.5rem";
            readonly cellPaddingY: "0.375rem";
            readonly headerBg: "#8B1538";
            readonly rowAltBg: "#9CCBCE";
        };
        readonly section: {
            readonly headerHeight: "2rem";
            readonly padding: "1rem";
            readonly gap: "0.75rem";
        };
    };
};
type Tokens = typeof tokens;

export { type BorderTokens, type Borders, type ColorTokens, type Colors, type ComponentTokens, type EffectTokens, type Spacing, type SpacingTokens, type Tokens, type Typography, type TypographyTokens, type ZIndexTokens, borderTokens, borders, colorTokens, colors, componentTokens, effectTokens, generateCSSVariables, spacing, spacingTokens, tokens, typography, typographyTokens, zIndexTokens };
