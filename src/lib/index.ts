// =============================================================================
// COMPONENTS
// =============================================================================

// Tables
export {
  VintageTable,
  VintageTableRow,
  VintageTableCell,
  VintageTableHeader,
  StrikethroughCell,
  CodeTable,
  CodeTableRow,
} from './components';

export type {
  VintageTableProps,
  VintageTableRowProps,
  VintageTableCellProps,
  VintageTableHeaderProps,
  StrikethroughCellProps,
  CodeTableProps,
  CodeTableRowProps,
} from './components';

// Form Elements
export {
  Button,
  Input,
  Textarea,
  Select,
  RadioGroup,
  Radio,
  Switch,
  Checkbox,
  FormField,
  PatternedField,
  LabeledInput,
  OptionRow,
} from './components';

export type {
  ButtonProps,
  ButtonClassNames,
  InputProps,
  InputClassNames,
  TextareaProps,
  TextareaClassNames,
  SelectProps,
  SelectOption,
  SelectClassNames,
  RadioGroupProps,
  RadioGroupClassNames,
  RadioProps,
  RadioClassNames,
  SwitchProps,
  SwitchClassNames,
  CheckboxProps,
  CheckboxClassNames,
  FormFieldProps,
  FormFieldClassNames,
  PatternedFieldProps,
  LabeledInputProps,
  OptionRowProps,
} from './components';

// Layout
export {
  FormGrid,
  FormGridItem,
  FormLayout,
  FormLayoutArea,
  DenseGrid,
  DenseGridCell,
} from './components';

export type {
  FormGridProps,
  FormGridItemProps,
  FormLayoutProps,
  FormLayoutAreaProps,
  DenseGridProps,
  DenseGridCellProps,
} from './components';

// Sections
export {
  FormSection,
  CompactSection,
  SectionHeader,
  SubHeader,
  SectionTitle,
} from './components';

export type {
  FormSectionProps,
  CompactSectionProps,
  SectionHeaderProps,
  SubHeaderProps,
  SectionTitleProps,
} from './components';

// Misc
export {
  YearBadge,
  DirectionalArrow,
} from './components';

export type {
  YearBadgeProps,
  DirectionalArrowProps,
} from './components';

// =============================================================================
// DESIGN TOKENS
// =============================================================================

// Legacy token exports (backwards compatible)
export { colors, typography, spacing, borders } from './tokens';
export type { Colors, Typography, Spacing, Borders } from './tokens';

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
  generateCSSVariables as generateTokenCSSVariables,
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

// =============================================================================
// THEME SYSTEM
// =============================================================================

export {
  defaultTheme,
  themes,
  generateCSSVariables,
  getThemeStyles,
  ThemeProvider,
  useTheme,
  applyTheme,
  getThemeClass,
} from './theme';

export type {
  ThemeColor,
  ThemeSize,
  ThemeVariant,
  ThemeFont,
  ThemeBorder,
  ThemePattern,
  ThemeDensity,
  ThemeScale,
  ThemeConfig,
  ThemeName,
  ThemeProviderProps,
} from './theme';

// =============================================================================
// UTILITIES
// =============================================================================

export { cn, ccClass, bem, variant, mergeClasses } from './utils';
export type { ClassValue } from './utils';
