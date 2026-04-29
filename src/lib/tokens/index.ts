// Legacy exports for backwards compatibility
export { colors } from './colors';
export type { Colors } from './colors';

export { typography } from './typography';
export type { Typography } from './typography';

export { spacing, borders } from './spacing';
export type { Spacing, Borders } from './spacing';

// New unified token system
export {
  colorTokens,
  typographyTokens,
  spacingTokens,
  borderTokens,
  effectTokens,
  zIndexTokens,
  componentTokens,
  tokens,
  generateCSSVariables,
} from './tokens';

export type {
  ColorTokens,
  TypographyTokens,
  SpacingTokens,
  BorderTokens,
  EffectTokens,
  ZIndexTokens,
  ComponentTokens,
  Tokens,
} from './tokens';
