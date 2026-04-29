import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

/**
 * Carbon Copy Theme System
 * Provides consistent styling across all components
 */
type ThemeColor = 'navy' | 'red' | 'blue' | 'gold' | 'green' | 'muted' | 'paper' | 'teal';
type ThemeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type ThemeVariant = 'default' | 'dense' | 'loose' | 'minimal' | 'bordered' | 'filled';
type ThemeFont = 'typewriter' | 'mono' | 'handwriting' | 'system';
type ThemeBorder = 'none' | 'thin' | 'medium' | 'thick' | 'double' | 'dotted' | 'dashed';
type ThemePattern = 'none' | 'crosshatch' | 'diagonal' | 'horizontal' | 'vertical' | 'dots' | 'grid';
type ThemeDensity = 'compact' | 'default' | 'spacious';
type ThemeScale = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
interface ThemeConfig {
    colors: {
        bgForm: string;
        bgFormAlt: string;
        bgPaper: string;
        bgMuted: string;
        bgWhite: string;
        textPrimary: string;
        textSecondary: string;
        textMuted: string;
        textOnDark: string;
        textError: string;
        textSuccess: string;
        borderPrimary: string;
        borderLight: string;
        borderMuted: string;
        borderFocus: string;
        headerPrimary: string;
        headerSecondary: string;
        headerAccent: string;
        error: string;
        errorBg: string;
        success: string;
        successBg: string;
        warning: string;
        warningBg: string;
        interactiveFocus: string;
        interactiveHover: string;
        interactiveActive: string;
        interactiveHighlight: string;
    };
    fonts: {
        typewriter: string;
        mono: string;
        handwriting: string;
        sans: string;
    };
    spacing: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
    borders: {
        thin: string;
        medium: string;
        thick: string;
    };
    radii: {
        none: string;
        sm: string;
        md: string;
        lg: string;
        full: string;
    };
    density?: ThemeDensity;
    scale?: ThemeScale;
}
declare const defaultTheme: ThemeConfig;
declare const themes: {
    readonly default: ThemeConfig;
    readonly sepia: {
        readonly colors: {
            readonly bgForm: "#F4E9D9";
            readonly bgFormAlt: "#EDE2D0";
            readonly bgPaper: "#FFF8F0";
            readonly bgMuted: "#E8DCC8";
            readonly textPrimary: "#5C4033";
            readonly textSecondary: "#8B7355";
            readonly textMuted: "#A89070";
            readonly borderPrimary: "#8B7355";
            readonly borderLight: "#A89070";
            readonly borderMuted: "#C4B090";
            readonly bgWhite: string;
            readonly textOnDark: string;
            readonly textError: string;
            readonly textSuccess: string;
            readonly borderFocus: string;
            readonly headerPrimary: string;
            readonly headerSecondary: string;
            readonly headerAccent: string;
            readonly error: string;
            readonly errorBg: string;
            readonly success: string;
            readonly successBg: string;
            readonly warning: string;
            readonly warningBg: string;
            readonly interactiveFocus: string;
            readonly interactiveHover: string;
            readonly interactiveActive: string;
            readonly interactiveHighlight: string;
        };
        readonly fonts: {
            typewriter: string;
            mono: string;
            handwriting: string;
            sans: string;
        };
        readonly spacing: {
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
        };
        readonly borders: {
            thin: string;
            medium: string;
            thick: string;
        };
        readonly radii: {
            none: string;
            sm: string;
            md: string;
            lg: string;
            full: string;
        };
        readonly density?: ThemeDensity;
        readonly scale?: ThemeScale;
    };
    readonly dark: {
        readonly colors: {
            readonly bgForm: "#1A1A2E";
            readonly bgFormAlt: "#16213E";
            readonly bgPaper: "#242442";
            readonly bgMuted: "#2D2D4A";
            readonly bgWhite: "#16213E";
            readonly textPrimary: "#E8E8E8";
            readonly textSecondary: "#A8D5D8";
            readonly textMuted: "#A0A0A0";
            readonly textOnDark: "#E8E8E8";
            readonly borderPrimary: "#4A5568";
            readonly borderLight: "#5A6578";
            readonly borderMuted: "#3A4558";
            readonly interactiveHover: "#2D2D4A";
            readonly textError: string;
            readonly textSuccess: string;
            readonly borderFocus: string;
            readonly headerPrimary: string;
            readonly headerSecondary: string;
            readonly headerAccent: string;
            readonly error: string;
            readonly errorBg: string;
            readonly success: string;
            readonly successBg: string;
            readonly warning: string;
            readonly warningBg: string;
            readonly interactiveFocus: string;
            readonly interactiveActive: string;
            readonly interactiveHighlight: string;
        };
        readonly fonts: {
            typewriter: string;
            mono: string;
            handwriting: string;
            sans: string;
        };
        readonly spacing: {
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
        };
        readonly borders: {
            thin: string;
            medium: string;
            thick: string;
        };
        readonly radii: {
            none: string;
            sm: string;
            md: string;
            lg: string;
            full: string;
        };
        readonly density?: ThemeDensity;
        readonly scale?: ThemeScale;
    };
    readonly minimal: {
        readonly colors: {
            readonly bgForm: "#FFFFFF";
            readonly bgFormAlt: "#F5F5F5";
            readonly bgPaper: "#FFFFFF";
            readonly bgMuted: "#E5E5E5";
            readonly textPrimary: "#333333";
            readonly textSecondary: "#666666";
            readonly textMuted: "#888888";
            readonly borderPrimary: "#CCCCCC";
            readonly borderLight: "#DDDDDD";
            readonly borderMuted: "#E5E5E5";
            readonly headerPrimary: "#333333";
            readonly headerAccent: "#000000";
            readonly bgWhite: string;
            readonly textOnDark: string;
            readonly textError: string;
            readonly textSuccess: string;
            readonly borderFocus: string;
            readonly headerSecondary: string;
            readonly error: string;
            readonly errorBg: string;
            readonly success: string;
            readonly successBg: string;
            readonly warning: string;
            readonly warningBg: string;
            readonly interactiveFocus: string;
            readonly interactiveHover: string;
            readonly interactiveActive: string;
            readonly interactiveHighlight: string;
        };
        readonly fonts: {
            typewriter: string;
            mono: string;
            handwriting: string;
            sans: string;
        };
        readonly spacing: {
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
        };
        readonly borders: {
            thin: string;
            medium: string;
            thick: string;
        };
        readonly radii: {
            none: string;
            sm: string;
            md: string;
            lg: string;
            full: string;
        };
        readonly density?: ThemeDensity;
        readonly scale?: ThemeScale;
    };
};
type ThemeName = keyof typeof themes;
/**
 * Generates CSS custom properties from a theme config.
 * Use this to apply a theme dynamically via JavaScript.
 *
 * @example
 * ```tsx
 * const cssVars = generateCSSVariables(themes.dark);
 * <div style={{ cssVars }}>...</div>
 * ```
 */
declare function generateCSSVariables(theme: ThemeConfig): string;
/**
 * Generates CSS variables as a style object for React.
 *
 * @example
 * ```tsx
 * <div style={getThemeStyles(themes.dark)}>...</div>
 * ```
 */
declare function getThemeStyles(theme: ThemeConfig): React.CSSProperties;

interface ThemeContextValue {
    theme: ThemeConfig;
    themeName: ThemeName;
}
interface ThemeProviderProps {
    theme?: ThemeName | ThemeConfig;
    children: React.ReactNode;
}
declare function ThemeProvider({ theme, children }: ThemeProviderProps): react_jsx_runtime.JSX.Element;
declare function useTheme(): ThemeContextValue;
/**
 * Apply a theme to an element using a data attribute.
 *
 * @example
 * ```tsx
 * <div {...applyTheme('dark')}>...</div>
 * ```
 */
declare function applyTheme(themeName: ThemeName): {
    'data-cc-theme': "default" | "dark" | "minimal" | "sepia";
};
/**
 * Get the CSS class for a theme.
 */
declare function getThemeClass(themeName: ThemeName): string;

export { type ThemeBorder, type ThemeColor, type ThemeConfig, type ThemeDensity, type ThemeFont, type ThemeName, type ThemePattern, ThemeProvider, type ThemeProviderProps, type ThemeScale, type ThemeSize, type ThemeVariant, applyTheme, defaultTheme, generateCSSVariables, getThemeClass, getThemeStyles, themes, useTheme };
