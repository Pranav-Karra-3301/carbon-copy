/**
 * Carbon Copy Theme System
 * Provides consistent styling across all components
 */

// =============================================================================
// THEME TYPES
// =============================================================================

export type ThemeColor =
  | 'navy'
  | 'red'
  | 'blue'
  | 'gold'
  | 'green'
  | 'muted'
  | 'paper'
  | 'teal';

export type ThemeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ThemeVariant =
  | 'default'
  | 'dense'
  | 'loose'
  | 'minimal'
  | 'bordered'
  | 'filled';

export type ThemeFont =
  | 'typewriter'
  | 'mono'
  | 'handwriting'
  | 'system';

export type ThemeBorder =
  | 'none'
  | 'thin'
  | 'medium'
  | 'thick'
  | 'double'
  | 'dotted'
  | 'dashed';

export type ThemePattern =
  | 'none'
  | 'crosshatch'
  | 'diagonal'
  | 'horizontal'
  | 'vertical'
  | 'dots'
  | 'grid';

export type ThemeDensity = 'compact' | 'default' | 'spacious';

export type ThemeScale = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// =============================================================================
// THEME CONFIG
// =============================================================================

export interface ThemeConfig {
  colors: {
    // Background colors
    bgForm: string;
    bgFormAlt: string;
    bgPaper: string;
    bgMuted: string;
    bgWhite: string;

    // Text colors
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnDark: string;
    textError: string;
    textSuccess: string;

    // Border colors
    borderPrimary: string;
    borderLight: string;
    borderMuted: string;
    borderFocus: string;

    // Header colors
    headerPrimary: string;
    headerSecondary: string;
    headerAccent: string;

    // Semantic colors
    error: string;
    errorBg: string;
    success: string;
    successBg: string;
    warning: string;
    warningBg: string;

    // Interactive colors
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

  // Global density and scale
  density?: ThemeDensity;
  scale?: ThemeScale;
}

// =============================================================================
// DEFAULT THEME
// =============================================================================

export const defaultTheme: ThemeConfig = {
  colors: {
    // Background colors
    bgForm: '#A8D5D8',
    bgFormAlt: '#9CCBCE',
    bgPaper: '#F5F2E8',
    bgMuted: '#E8E5DC',
    bgWhite: '#FFFFFF',

    // Text colors
    textPrimary: '#324D88',
    textSecondary: '#4A6BA8',
    textMuted: '#6B8BC8',
    textOnDark: '#F5F2E8',
    textError: '#C41E3A',
    textSuccess: '#2D5A27',

    // Border colors
    borderPrimary: '#324D88',
    borderLight: '#4A6BA8',
    borderMuted: '#6B8BC8',
    borderFocus: '#8B1538',

    // Header colors
    headerPrimary: '#8B1538',
    headerSecondary: '#4A0D1F',
    headerAccent: '#C41E3A',

    // Semantic colors
    error: '#C41E3A',
    errorBg: '#FFF5F5',
    success: '#2D5A27',
    successBg: '#F0FFF4',
    warning: '#B8860B',
    warningBg: '#FFFBEB',

    // Interactive colors
    interactiveFocus: '#8B1538',
    interactiveHover: '#E8E5DC',
    interactiveActive: '#C41E3A',
    interactiveHighlight: '#FFE4B5',
  },

  fonts: {
    typewriter: '"Courier Prime", "American Typewriter", "Courier New", Courier, monospace',
    mono: '"IBM Plex Mono", "Consolas", "Monaco", "Liberation Mono", monospace',
    handwriting: '"Caveat", "Dancing Script", cursive',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },

  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },

  borders: {
    thin: '1px solid',
    medium: '2px solid',
    thick: '3px solid',
  },

  radii: {
    none: '0',
    sm: '1px',
    md: '2px',
    lg: '4px',
    full: '9999px',
  },

  density: 'default',
  scale: 'md',
};

// =============================================================================
// PRESET THEMES
// =============================================================================

export const themes = {
  default: defaultTheme,

  // Warmer, sepia-toned variant
  sepia: {
    ...defaultTheme,
    colors: {
      ...defaultTheme.colors,
      bgForm: '#F4E9D9',
      bgFormAlt: '#EDE2D0',
      bgPaper: '#FFF8F0',
      bgMuted: '#E8DCC8',
      textPrimary: '#5C4033',
      textSecondary: '#8B7355',
      textMuted: '#A89070',
      borderPrimary: '#8B7355',
      borderLight: '#A89070',
      borderMuted: '#C4B090',
    },
  },

  // High contrast dark mode
  dark: {
    ...defaultTheme,
    colors: {
      ...defaultTheme.colors,
      bgForm: '#1A1A2E',
      bgFormAlt: '#16213E',
      bgPaper: '#242442',
      bgMuted: '#2D2D4A',
      bgWhite: '#16213E',
      textPrimary: '#E8E8E8',
      textSecondary: '#A8D5D8',
      textMuted: '#A0A0A0',
      textOnDark: '#E8E8E8',
      borderPrimary: '#4A5568',
      borderLight: '#5A6578',
      borderMuted: '#3A4558',
      interactiveHover: '#2D2D4A',
    },
  },

  // Minimal grayscale
  minimal: {
    ...defaultTheme,
    colors: {
      ...defaultTheme.colors,
      bgForm: '#FFFFFF',
      bgFormAlt: '#F5F5F5',
      bgPaper: '#FFFFFF',
      bgMuted: '#E5E5E5',
      textPrimary: '#333333',
      textSecondary: '#666666',
      textMuted: '#888888',
      borderPrimary: '#CCCCCC',
      borderLight: '#DDDDDD',
      borderMuted: '#E5E5E5',
      headerPrimary: '#333333',
      headerAccent: '#000000',
    },
  },
} as const;

export type ThemeName = keyof typeof themes;

// =============================================================================
// CSS VARIABLE GENERATOR
// =============================================================================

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
export function generateCSSVariables(theme: ThemeConfig): string {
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

/**
 * Generates CSS variables as a style object for React.
 *
 * @example
 * ```tsx
 * <div style={getThemeStyles(themes.dark)}>...</div>
 * ```
 */
export function getThemeStyles(theme: ThemeConfig): React.CSSProperties {
  return {
    '--cc-bg-form': theme.colors.bgForm,
    '--cc-bg-form-alt': theme.colors.bgFormAlt,
    '--cc-bg-paper': theme.colors.bgPaper,
    '--cc-bg-muted': theme.colors.bgMuted,
    '--cc-bg-white': theme.colors.bgWhite,
    '--cc-text-primary': theme.colors.textPrimary,
    '--cc-text-secondary': theme.colors.textSecondary,
    '--cc-text-muted': theme.colors.textMuted,
    '--cc-text-on-dark': theme.colors.textOnDark,
    '--cc-text-error': theme.colors.textError,
    '--cc-text-success': theme.colors.textSuccess,
    '--cc-border-primary': theme.colors.borderPrimary,
    '--cc-border-light': theme.colors.borderLight,
    '--cc-border-muted': theme.colors.borderMuted,
    '--cc-border-focus': theme.colors.borderFocus,
    '--cc-header-primary': theme.colors.headerPrimary,
    '--cc-header-secondary': theme.colors.headerSecondary,
    '--cc-header-accent': theme.colors.headerAccent,
    '--cc-semantic-error': theme.colors.error,
    '--cc-semantic-error-bg': theme.colors.errorBg,
    '--cc-semantic-success': theme.colors.success,
    '--cc-semantic-success-bg': theme.colors.successBg,
    '--cc-interactive-focus': theme.colors.interactiveFocus,
    '--cc-interactive-hover': theme.colors.interactiveHover,
    '--cc-font-typewriter': theme.fonts.typewriter,
    '--cc-font-mono': theme.fonts.mono,
    '--cc-font-handwriting': theme.fonts.handwriting,
    '--cc-font-sans': theme.fonts.sans,
  } as React.CSSProperties;
}

// =============================================================================
// THEME PROVIDER (Optional - for React Context)
// =============================================================================

import React, { createContext, useContext, useMemo } from 'react';

interface ThemeContextValue {
  theme: ThemeConfig;
  themeName: ThemeName;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  themeName: 'default',
});

export interface ThemeProviderProps {
  theme?: ThemeName | ThemeConfig;
  children: React.ReactNode;
}

export function ThemeProvider({ theme = 'default', children }: ThemeProviderProps) {
  const value = useMemo(() => {
    if (typeof theme === 'string') {
      return {
        theme: themes[theme],
        themeName: theme,
      };
    }
    return {
      theme,
      themeName: 'default' as ThemeName,
    };
  }, [theme]);

  const style = useMemo(() => getThemeStyles(value.theme), [value.theme]);

  return (
    <ThemeContext.Provider value={value}>
      <div className="cc-root" style={style}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Apply a theme to an element using a data attribute.
 *
 * @example
 * ```tsx
 * <div {...applyTheme('dark')}>...</div>
 * ```
 */
export function applyTheme(themeName: ThemeName) {
  return {
    'data-cc-theme': themeName,
  };
}

/**
 * Get the CSS class for a theme.
 */
export function getThemeClass(themeName: ThemeName): string {
  return `cc-theme-${themeName}`;
}
