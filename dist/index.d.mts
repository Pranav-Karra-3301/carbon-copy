import React, { ComponentPropsWithoutRef, ReactNode } from 'react';
export { BorderTokens, Borders, ColorTokens, Colors, ComponentTokens, EffectTokens, Spacing, SpacingTokens, Tokens, Typography, TypographyTokens, ZIndexTokens, borderTokens, borders, colorTokens, colors, componentTokens, effectTokens, generateCSSVariables as generateTokenCSSVariables, spacing, spacingTokens, tokens, typography, typographyTokens, zIndexTokens } from './tokens/index.mjs';
export { ThemeBorder, ThemeColor, ThemeConfig, ThemeDensity, ThemeFont, ThemeName, ThemePattern, ThemeProvider, ThemeProviderProps, ThemeScale, ThemeSize, ThemeVariant, applyTheme, defaultTheme, generateCSSVariables, getThemeClass, getThemeStyles, themes, useTheme } from './theme/index.mjs';
import 'react/jsx-runtime';

interface VintageTableClassNames {
    table?: string;
    caption?: string;
}
interface VintageTableProps extends Omit<ComponentPropsWithoutRef<'table'>, 'children'> {
    children: ReactNode;
    caption?: string;
    variant?: 'default' | 'dense' | 'ledger' | 'dotted';
    borderStyle?: 'thin' | 'medium' | 'thick';
    background?: 'teal' | 'paper' | 'none';
    classNames?: VintageTableClassNames;
}
interface VintageTableRowClassNames {
    row?: string;
}
interface VintageTableRowProps extends Omit<ComponentPropsWithoutRef<'tr'>, 'children'> {
    children: ReactNode;
    variant?: 'default' | 'header' | 'subheader' | 'total' | 'highlighted';
    classNames?: VintageTableRowClassNames;
}
interface VintageTableCellClassNames {
    cell?: string;
}
interface VintageTableCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'onClick'> {
    children?: ReactNode;
    colSpan?: number;
    rowSpan?: number;
    as?: 'th' | 'td';
    align?: 'left' | 'center' | 'right';
    valign?: 'top' | 'middle' | 'bottom';
    variant?: 'default' | 'header' | 'label' | 'value' | 'red';
    width?: string | number;
    minWidth?: string | number;
    borderRight?: boolean;
    borderBottom?: boolean;
    borderLeft?: boolean;
    borderTop?: boolean;
    noBorder?: boolean;
    onClick?: () => void;
    scope?: 'row' | 'col' | 'rowgroup' | 'colgroup';
    classNames?: VintageTableCellClassNames;
}
interface VintageTableHeaderClassNames {
    header?: string;
}
interface VintageTableHeaderProps extends Omit<ComponentPropsWithoutRef<'th'>, 'align'> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'section';
    colSpan?: number;
    align?: 'left' | 'center' | 'right';
    classNames?: VintageTableHeaderClassNames;
}
declare const VintageTable: React.ForwardRefExoticComponent<VintageTableProps & React.RefAttributes<HTMLTableElement>>;
declare const VintageTableRow: React.ForwardRefExoticComponent<VintageTableRowProps & React.RefAttributes<HTMLTableRowElement>>;
declare const VintageTableCell: React.ForwardRefExoticComponent<VintageTableCellProps & React.RefAttributes<HTMLTableCellElement>>;
declare const VintageTableHeader: React.ForwardRefExoticComponent<VintageTableHeaderProps & React.RefAttributes<HTMLTableCellElement>>;

interface StrikethroughCellClassNames {
    cell?: string;
    content?: string;
    pattern?: string;
}
interface StrikethroughCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'children'> {
    children?: React.ReactNode;
    direction?: 'diagonal-down' | 'diagonal-up' | 'horizontal' | 'both';
    lineWeight?: 'thin' | 'medium' | 'thick';
    colSpan?: number;
    rowSpan?: number;
    as?: 'th' | 'td';
    classNames?: StrikethroughCellClassNames;
}
declare const StrikethroughCell: React.ForwardRefExoticComponent<StrikethroughCellProps & React.RefAttributes<HTMLTableCellElement>>;

interface CheckboxClassNames {
    root?: string;
    input?: string;
    box?: string;
    mark?: string;
    label?: string;
}
interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'onChange' | 'size' | 'type'> {
    /** Label text displayed next to the checkbox */
    label?: string;
    /** Controlled checked state */
    checked?: boolean;
    /** Default checked state for uncontrolled mode */
    defaultChecked?: boolean;
    /** Callback when checked state changes */
    onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
    /** Checkbox size */
    size?: 'sm' | 'md' | 'lg';
    /** Style of the check mark */
    markStyle?: 'x' | 'check' | 'fill';
    /** Position of the label relative to the checkbox */
    labelPosition?: 'left' | 'right';
    /** Custom class names for sub-components */
    classNames?: CheckboxClassNames;
    /** ARIA label for accessibility */
    'aria-label'?: string;
    /** ID of element that describes this checkbox */
    'aria-describedby'?: string;
    /** ID of element containing error message */
    'aria-errormessage'?: string;
    /** Whether the checkbox is in an invalid state */
    'aria-invalid'?: boolean;
}
declare const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & React.RefAttributes<HTMLInputElement>>;

interface FormFieldClassNames {
    root?: string;
    label?: string;
    required?: string;
    inputWrapper?: string;
    input?: string;
    helperText?: string;
    errorText?: string;
}
interface FormFieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'onChange' | 'size'> {
    /** Label text */
    label?: string;
    /** Input type */
    type?: 'text' | 'number' | 'date' | 'email' | 'tel' | 'password' | 'search' | 'url';
    /** Controlled value */
    value?: string | number;
    /** Default value for uncontrolled mode */
    defaultValue?: string | number;
    /** Callback when value changes */
    onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
    /** Helper text displayed below input */
    helperText?: string;
    /** Error state - boolean or error message string */
    error?: boolean | string;
    /** Input size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** Visual variant */
    variant?: 'default' | 'underline' | 'boxed' | 'minimal' | 'handwriting' | 'none' | 'dotted';
    /** Text alignment */
    align?: 'left' | 'center' | 'right';
    /** Label position relative to input */
    labelPosition?: 'top' | 'left' | 'inline';
    /** Fixed label width (for alignment) */
    labelWidth?: string;
    /** Whether to fill available width */
    fullWidth?: boolean;
    /** Custom class names for sub-components */
    classNames?: FormFieldClassNames;
    /** ARIA label */
    'aria-label'?: string;
    /** ID of element that describes this input */
    'aria-describedby'?: string;
    /** ID of element containing error message */
    'aria-errormessage'?: string;
}
declare const FormField: React.ForwardRefExoticComponent<FormFieldProps & React.RefAttributes<HTMLInputElement>>;

interface SectionHeaderClassNames {
    header?: string;
    content?: string;
    sectionNumber?: string;
    icon?: string;
    text?: string;
    rightContent?: string;
}
interface SectionHeaderProps extends Omit<ComponentPropsWithoutRef<'h2'>, 'children'> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'dark' | 'navy' | 'outlined';
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div';
    align?: 'left' | 'center' | 'right';
    size?: 'sm' | 'md' | 'lg';
    icon?: React.ReactNode;
    sectionNumber?: string | number;
    rightContent?: React.ReactNode;
    fullWidth?: boolean;
    classNames?: SectionHeaderClassNames;
}
declare const SectionHeader: React.ForwardRefExoticComponent<SectionHeaderProps & React.RefAttributes<HTMLHeadingElement>>;

interface FormGridClassNames {
    grid?: string;
}
interface FormGridProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    children: React.ReactNode;
    columns?: number | 'auto' | string;
    gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
    rowGap?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
    alignItems?: 'start' | 'center' | 'end' | 'stretch';
    background?: 'none' | 'teal' | 'paper';
    bordered?: boolean;
    classNames?: FormGridClassNames;
}
interface FormGridItemClassNames {
    item?: string;
}
interface FormGridItemProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    children: React.ReactNode;
    colSpan?: number | 'full';
    rowSpan?: number;
    align?: 'left' | 'center' | 'right';
    valign?: 'top' | 'center' | 'bottom';
    classNames?: FormGridItemClassNames;
}
declare const FormGrid: React.ForwardRefExoticComponent<FormGridProps & React.RefAttributes<HTMLDivElement>>;
declare const FormGridItem: React.ForwardRefExoticComponent<FormGridItemProps & React.RefAttributes<HTMLDivElement>>;

interface FormSectionClassNames {
    section?: string;
    header?: string;
    headerContent?: string;
    sectionNumber?: string;
    title?: string;
    titleSuffix?: string;
    collapseIcon?: string;
    description?: string;
    content?: string;
}
interface FormSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'> {
    title?: React.ReactNode;
    children: React.ReactNode;
    sectionNumber?: string | number;
    /** Title suffix like * or # */
    titleSuffix?: string;
    headerVariant?: 'primary' | 'secondary' | 'dark' | 'navy' | 'outlined' | 'none';
    background?: 'teal' | 'paper' | 'none';
    bordered?: boolean | 'top' | 'bottom' | 'sides' | 'none';
    /** Border weight */
    borderWeight?: 'thin' | 'medium';
    collapsible?: boolean;
    defaultCollapsed?: boolean;
    padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
    /** Content padding specifically */
    contentPadding?: 'none' | 'xs' | 'sm' | 'md';
    description?: React.ReactNode;
    /** Whether to attach to adjacent sections (no margin) */
    attached?: boolean;
    classNames?: FormSectionClassNames;
}
declare const FormSection: React.ForwardRefExoticComponent<FormSectionProps & React.RefAttributes<HTMLElement>>;

interface YearBadgeClassNames {
    badge?: string;
    preliminary?: string;
    year?: string;
    subtitle?: string;
}
interface YearBadgeProps extends ComponentPropsWithoutRef<'div'> {
    year: string | number;
    preliminary?: boolean;
    subtitle?: string;
    variant?: 'dark' | 'light';
    classNames?: YearBadgeClassNames;
}
declare const YearBadge: React.ForwardRefExoticComponent<YearBadgeProps & React.RefAttributes<HTMLDivElement>>;

interface DirectionalArrowClassNames {
    arrow?: string;
}
interface DirectionalArrowProps extends Omit<ComponentPropsWithoutRef<'svg'>, 'children'> {
    direction?: 'left' | 'right' | 'up' | 'down';
    size?: 'sm' | 'md' | 'lg';
    classNames?: DirectionalArrowClassNames;
}
declare const DirectionalArrow: React.ForwardRefExoticComponent<DirectionalArrowProps & React.RefAttributes<SVGSVGElement>>;

interface PatternedFieldClassNames {
    field?: string;
    patternOverlay?: string;
    content?: string;
    mainText?: string;
    asterisk?: string;
    value?: string;
    placeholder?: string;
    subText?: string;
}
interface PatternedFieldProps extends ComponentPropsWithoutRef<'div'> {
    children?: React.ReactNode;
    value?: string | number;
    placeholder?: string;
    subText?: string | React.ReactNode;
    subTextColor?: 'default' | 'red';
    showAsterisk?: boolean;
    readOnly?: boolean;
    align?: 'left' | 'center' | 'right';
    size?: 'sm' | 'md' | 'lg';
    classNames?: PatternedFieldClassNames;
}
declare const PatternedField: React.ForwardRefExoticComponent<PatternedFieldProps & React.RefAttributes<HTMLDivElement>>;

interface DenseGridClassNames {
    grid?: string;
}
interface DenseGridProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    children: React.ReactNode;
    /** Number of columns or template string */
    columns?: number | string;
    /** Row template */
    rows?: string;
    /** Whether cells share borders (no gaps, collapsed borders) */
    collapsed?: boolean;
    /** Background variant */
    background?: 'none' | 'teal' | 'paper';
    /** Border around entire grid */
    bordered?: boolean;
    /** Border weight */
    borderWeight?: 'thin' | 'medium' | 'thick';
    classNames?: DenseGridClassNames;
}
declare const DenseGrid: React.ForwardRefExoticComponent<DenseGridProps & React.RefAttributes<HTMLDivElement>>;
interface DenseGridCellClassNames {
    cell?: string;
}
interface DenseGridCellProps extends ComponentPropsWithoutRef<'div'> {
    children?: React.ReactNode;
    /** Column span */
    colSpan?: number;
    /** Row span */
    rowSpan?: number;
    /** Cell padding */
    padding?: 'none' | 'xs' | 'sm' | 'md';
    /** Text alignment */
    align?: 'left' | 'center' | 'right';
    /** Vertical alignment */
    valign?: 'top' | 'middle' | 'bottom';
    /** Border on specific sides */
    borderTop?: boolean;
    borderRight?: boolean;
    borderBottom?: boolean;
    borderLeft?: boolean;
    /** All borders */
    bordered?: boolean;
    /** Text color variant */
    textColor?: 'default' | 'red' | 'navy' | 'muted';
    /** Font weight */
    weight?: 'normal' | 'medium' | 'bold';
    /** Text transform */
    transform?: 'none' | 'uppercase';
    /** Font size */
    size?: 'xs' | 'sm' | 'md' | 'lg';
    classNames?: DenseGridCellClassNames;
}
declare const DenseGridCell: React.ForwardRefExoticComponent<DenseGridCellProps & React.RefAttributes<HTMLDivElement>>;

interface CompactSectionClassNames {
    section?: string;
    header?: string;
    titleText?: string;
    asterisk?: string;
    content?: string;
}
interface CompactSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'> {
    children: React.ReactNode;
    /** Section title */
    title?: React.ReactNode;
    /** Title color */
    titleColor?: 'red' | 'navy' | 'default';
    /** Whether title has asterisk */
    hasAsterisk?: boolean;
    /** Border configuration */
    border?: 'none' | 'all' | 'top' | 'bottom' | 'left' | 'right' | 'horizontal' | 'vertical';
    /** Border weight */
    borderWeight?: 'thin' | 'medium' | 'thick';
    /** Internal padding */
    padding?: 'none' | 'xs' | 'sm' | 'md';
    /** Whether content flows in columns */
    columns?: 1 | 2 | 3 | 4;
    /** Column gap */
    columnGap?: 'none' | 'xs' | 'sm';
    classNames?: CompactSectionClassNames;
}
declare const CompactSection: React.ForwardRefExoticComponent<CompactSectionProps & React.RefAttributes<HTMLElement>>;

interface OptionRowClassNames {
    row?: string;
    prefix?: string;
    labelArea?: string;
    label?: string;
    subLabel?: string;
    code?: string;
    checkbox?: string;
    checkMark?: string;
}
interface OptionRowProps extends Omit<ComponentPropsWithoutRef<'div'>, 'prefix'> {
    /** Main label/description */
    label: React.ReactNode;
    /** Option code (e.g., V31, M35) */
    code?: string;
    /** Sub-label/note (shown in smaller text, often red) */
    subLabel?: React.ReactNode;
    /** Sub-label color */
    subLabelColor?: 'default' | 'red' | 'muted';
    /** Prefix like (A), (B), etc. */
    prefix?: string;
    /** Checkbox or X mark on the right */
    hasCheckbox?: boolean;
    /** Whether checkbox is checked */
    checked?: boolean;
    /** Border style */
    border?: 'none' | 'bottom' | 'dotted';
    /** Code width */
    codeWidth?: 'sm' | 'md' | 'lg';
    /** Font size */
    size?: 'xs' | 'sm' | 'md';
    /** onClick handler for checkbox */
    onCheck?: (checked: boolean) => void;
    classNames?: OptionRowClassNames;
}
declare const OptionRow: React.ForwardRefExoticComponent<OptionRowProps & React.RefAttributes<HTMLDivElement>>;

interface LabeledInputClassNames {
    container?: string;
    label?: string;
    input?: string;
}
interface LabeledInputProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
    /** Field label */
    label: string;
    /** Current value */
    value?: string;
    /** Placeholder text */
    placeholder?: string;
    /** Input style variant */
    variant?: 'underline' | 'box' | 'dotted' | 'none';
    /** Layout direction */
    layout?: 'horizontal' | 'vertical' | 'stacked';
    /** Label width (for horizontal) */
    labelWidth?: 'auto' | 'sm' | 'md' | 'lg';
    /** Input width */
    inputWidth?: 'auto' | 'sm' | 'md' | 'lg' | 'full';
    /** Font size */
    size?: 'xs' | 'sm' | 'md';
    /** Whether value looks handwritten */
    handwritten?: boolean;
    /** Read only */
    readOnly?: boolean;
    /** onChange handler */
    onChange?: (value: string) => void;
    classNames?: LabeledInputClassNames;
}
declare const LabeledInput: React.ForwardRefExoticComponent<LabeledInputProps & React.RefAttributes<HTMLDivElement>>;

interface SubHeaderClassNames {
    header?: string;
    text?: string;
    alsoSee?: string;
    includes?: string;
}
interface SubHeaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    children: React.ReactNode;
    /** Include "Includes:" text after the header */
    hasIncludes?: boolean;
    /** Also see reference text */
    alsoSee?: string;
    /** Color variant */
    color?: 'default' | 'navy' | 'red';
    /** Size variant */
    size?: 'xs' | 'sm' | 'md';
    /** Border style */
    border?: 'none' | 'top' | 'bottom' | 'both';
    classNames?: SubHeaderClassNames;
}
declare const SubHeader: React.ForwardRefExoticComponent<SubHeaderProps & React.RefAttributes<HTMLDivElement>>;

interface FormLayoutClassNames {
    layout?: string;
}
interface FormLayoutProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    children: React.ReactNode;
    /** Preset layout template */
    template?: 'header-2col' | 'body-4col' | 'body-3col' | 'footer';
    /** Custom grid template */
    gridTemplate?: string;
    /** Gap between items */
    gap?: 'none' | 'xs' | 'sm';
    /** Border around layout */
    bordered?: boolean;
    /** Border weight */
    borderWeight?: 'thin' | 'medium';
    classNames?: FormLayoutClassNames;
}
declare const FormLayout: React.ForwardRefExoticComponent<FormLayoutProps & React.RefAttributes<HTMLDivElement>>;
interface FormLayoutAreaClassNames {
    area?: string;
}
interface FormLayoutAreaProps extends ComponentPropsWithoutRef<'div'> {
    children: React.ReactNode;
    /** Grid area name or span */
    area?: string;
    /** Column span */
    colSpan?: number;
    /** Row span */
    rowSpan?: number;
    /** Border configuration */
    border?: 'none' | 'all' | 'left' | 'right' | 'top' | 'bottom';
    /** Content alignment */
    align?: 'start' | 'center' | 'end' | 'stretch';
    classNames?: FormLayoutAreaClassNames;
}
declare const FormLayoutArea: React.ForwardRefExoticComponent<FormLayoutAreaProps & React.RefAttributes<HTMLDivElement>>;

interface SectionTitleClassNames {
    title?: string;
    text?: string;
    suffix?: string;
}
interface SectionTitleProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    children: React.ReactNode;
    /** Hashtag/asterisk suffix */
    suffix?: '#' | '*' | '';
    /** Color variant */
    color?: 'red' | 'navy' | 'default';
    /** Size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** Border configuration */
    border?: 'none' | 'top' | 'bottom' | 'both' | 'all';
    /** Inline with other content */
    inline?: boolean;
    classNames?: SectionTitleClassNames;
}
declare const SectionTitle: React.ForwardRefExoticComponent<SectionTitleProps & React.RefAttributes<HTMLDivElement>>;

interface CodeTableClassNames {
    table?: string;
}
interface CodeTableProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
    children: React.ReactNode;
    /** Show code column */
    showCode?: boolean;
    /** Code column position */
    codePosition?: 'left' | 'right';
    /** Show checkbox column */
    showCheckbox?: boolean;
    /** Border style */
    border?: 'none' | 'rows' | 'all' | 'dotted';
    /** Compact mode */
    compact?: boolean;
    classNames?: CodeTableClassNames;
}
declare const CodeTable: React.ForwardRefExoticComponent<CodeTableProps & React.RefAttributes<HTMLDivElement>>;
interface CodeTableRowClassNames {
    row?: string;
    code?: string;
    labelArea?: string;
    label?: string;
    subLabel?: string;
    checkbox?: string;
    checkMark?: string;
}
interface CodeTableRowProps extends ComponentPropsWithoutRef<'div'> {
    /** Option code (e.g., ZW4, M35) */
    code?: string;
    /** Main label/description */
    label: React.ReactNode;
    /** Sub-label (smaller text, often conditions) */
    subLabel?: React.ReactNode;
    /** Sub-label color */
    subLabelColor?: 'default' | 'red' | 'muted';
    /** Whether checkbox is shown */
    hasCheckbox?: boolean;
    /** Whether checked */
    checked?: boolean;
    /** On check change */
    onCheck?: (checked: boolean) => void;
    /** Border style override */
    border?: 'none' | 'bottom' | 'dotted';
    classNames?: CodeTableRowClassNames;
}
declare const CodeTableRow: React.ForwardRefExoticComponent<CodeTableRowProps & React.RefAttributes<HTMLDivElement>>;

interface ButtonClassNames {
    root?: string;
    icon?: string;
    label?: string;
}
interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
    /** Button variant */
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
    /** Button size */
    size?: 'sm' | 'md' | 'lg';
    /** Whether the button is in a loading state */
    loading?: boolean;
    /** Icon to display before the label */
    iconLeft?: React.ReactNode;
    /** Icon to display after the label */
    iconRight?: React.ReactNode;
    /** Whether the button should fill available width */
    fullWidth?: boolean;
    /** Custom class names for sub-components */
    classNames?: ButtonClassNames;
}
declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

interface InputClassNames {
    root?: string;
    input?: string;
    iconLeft?: string;
    iconRight?: string;
}
interface InputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size'> {
    /** Input variant */
    variant?: 'default' | 'underline' | 'ghost';
    /** Input size */
    size?: 'sm' | 'md' | 'lg';
    /** Icon to display on the left */
    iconLeft?: React.ReactNode;
    /** Icon to display on the right */
    iconRight?: React.ReactNode;
    /** Whether the input has an error */
    error?: boolean;
    /** Whether the input should fill available width */
    fullWidth?: boolean;
    /** Custom class names for sub-components */
    classNames?: InputClassNames;
}
declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;

interface TextareaClassNames {
    root?: string;
    textarea?: string;
}
interface TextareaProps extends Omit<ComponentPropsWithoutRef<'textarea'>, 'size'> {
    /** Textarea variant */
    variant?: 'default' | 'underline' | 'ghost';
    /** Textarea size */
    size?: 'sm' | 'md' | 'lg';
    /** Whether the textarea has an error */
    error?: boolean;
    /** Whether the textarea should fill available width */
    fullWidth?: boolean;
    /** Whether to allow vertical resizing */
    resize?: 'none' | 'vertical' | 'horizontal' | 'both';
    /** Custom class names for sub-components */
    classNames?: TextareaClassNames;
}
declare const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;

interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
interface SelectClassNames {
    root?: string;
    select?: string;
    icon?: string;
}
interface SelectProps extends Omit<ComponentPropsWithoutRef<'select'>, 'size'> {
    /** Select options */
    options: SelectOption[];
    /** Placeholder text */
    placeholder?: string;
    /** Select variant */
    variant?: 'default' | 'underline' | 'ghost';
    /** Select size */
    size?: 'sm' | 'md' | 'lg';
    /** Whether the select has an error */
    error?: boolean;
    /** Whether the select should fill available width */
    fullWidth?: boolean;
    /** Custom class names for sub-components */
    classNames?: SelectClassNames;
}
declare const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLSelectElement>>;

interface RadioGroupClassNames {
    root?: string;
}
interface RadioGroupProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
    /** Name attribute for all radio inputs */
    name?: string;
    /** Controlled value */
    value?: string;
    /** Default value for uncontrolled mode */
    defaultValue?: string;
    /** Callback when value changes */
    onChange?: (value: string) => void;
    /** Radio size */
    size?: 'sm' | 'md' | 'lg';
    /** Orientation of the group */
    orientation?: 'horizontal' | 'vertical';
    /** Whether all radios are disabled */
    disabled?: boolean;
    /** Custom class names */
    classNames?: RadioGroupClassNames;
    children: React.ReactNode;
}
declare const RadioGroup: React.ForwardRefExoticComponent<RadioGroupProps & React.RefAttributes<HTMLDivElement>>;
interface RadioClassNames {
    root?: string;
    input?: string;
    indicator?: string;
    label?: string;
}
interface RadioProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
    /** Radio value */
    value: string;
    /** Radio label */
    label?: string;
    /** Label position */
    labelPosition?: 'left' | 'right';
    /** Custom class names */
    classNames?: RadioClassNames;
}
declare const Radio: React.ForwardRefExoticComponent<RadioProps & React.RefAttributes<HTMLInputElement>>;

interface SwitchClassNames {
    root?: string;
    input?: string;
    track?: string;
    thumb?: string;
    label?: string;
}
interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size' | 'onChange'> {
    /** Switch label */
    label?: string;
    /** Label position */
    labelPosition?: 'left' | 'right';
    /** Switch size */
    size?: 'sm' | 'md' | 'lg';
    /** Controlled checked state */
    checked?: boolean;
    /** Default checked state for uncontrolled mode */
    defaultChecked?: boolean;
    /** Callback when checked state changes */
    onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
    /** Custom class names */
    classNames?: SwitchClassNames;
}
declare const Switch: React.ForwardRefExoticComponent<SwitchProps & React.RefAttributes<HTMLInputElement>>;

/**
 * ClassValue represents all possible values that can be passed to cn()
 */
type ClassValue = string | number | boolean | undefined | null | ClassValue[] | {
    [key: string]: boolean | undefined | null;
};
/**
 * Utility function to conditionally join class names.
 * Similar to clsx/classnames but lightweight.
 *
 * @example
 * ```tsx
 * cn('cc-btn', 'cc-btn-primary')
 * // => 'cc-btn cc-btn-primary'
 *
 * cn('cc-btn', isActive && 'cc-btn-active')
 * // => 'cc-btn cc-btn-active' (if isActive is true)
 *
 * cn({ 'cc-btn': true, 'cc-btn-disabled': isDisabled })
 * // => 'cc-btn cc-btn-disabled' (if isDisabled is true)
 * ```
 */
declare function cn(...inputs: ClassValue[]): string;
/**
 * Prefixes a class name with 'cc-' if not already prefixed.
 */
declare function ccClass(name: string): string;
/**
 * Creates a BEM-style class name with cc- prefix.
 *
 * @example
 * ```tsx
 * bem('button')
 * // => 'cc-button'
 *
 * bem('button', 'icon')
 * // => 'cc-button__icon'
 *
 * bem('button', null, 'primary')
 * // => 'cc-button--primary'
 *
 * bem('button', 'icon', 'large')
 * // => 'cc-button__icon--large'
 * ```
 */
declare function bem(block: string, element?: string | null, modifier?: string | null): string;
/**
 * Creates a variant class for a component.
 *
 * @example
 * ```tsx
 * variant('button', 'size', 'lg')
 * // => 'cc-button--size-lg'
 *
 * variant('button', 'variant', 'primary')
 * // => 'cc-button--variant-primary'
 * ```
 */
declare function variant(component: string, variantType: string, value: string): string;
/**
 * Merges custom className with component classes.
 */
declare function mergeClasses(componentClasses: string, customClassName?: string): string;

export { Button, type ButtonClassNames, type ButtonProps, Checkbox, type CheckboxClassNames, type CheckboxProps, type ClassValue, CodeTable, type CodeTableProps, CodeTableRow, type CodeTableRowProps, CompactSection, type CompactSectionProps, DenseGrid, DenseGridCell, type DenseGridCellProps, type DenseGridProps, DirectionalArrow, type DirectionalArrowProps, FormField, type FormFieldClassNames, type FormFieldProps, FormGrid, FormGridItem, type FormGridItemProps, type FormGridProps, FormLayout, FormLayoutArea, type FormLayoutAreaProps, type FormLayoutProps, FormSection, type FormSectionProps, Input, type InputClassNames, type InputProps, LabeledInput, type LabeledInputProps, OptionRow, type OptionRowProps, PatternedField, type PatternedFieldProps, Radio, type RadioClassNames, RadioGroup, type RadioGroupClassNames, type RadioGroupProps, type RadioProps, SectionHeader, type SectionHeaderProps, SectionTitle, type SectionTitleProps, Select, type SelectClassNames, type SelectOption, type SelectProps, StrikethroughCell, type StrikethroughCellProps, SubHeader, type SubHeaderProps, Switch, type SwitchClassNames, type SwitchProps, Textarea, type TextareaClassNames, type TextareaProps, VintageTable, VintageTableCell, type VintageTableCellProps, VintageTableHeader, type VintageTableHeaderProps, type VintageTableProps, VintageTableRow, type VintageTableRowProps, YearBadge, type YearBadgeProps, bem, ccClass, cn, mergeClasses, variant };
