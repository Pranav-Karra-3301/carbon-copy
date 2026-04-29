var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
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
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};

// src/lib/components/VintageTable/VintageTable.tsx
import { forwardRef } from "react";

// src/lib/utils/classNames.ts
function cn(...inputs) {
  const classes = [];
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === "string" || typeof input === "number") {
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      const inner = cn(...input);
      if (inner) classes.push(inner);
    } else if (typeof input === "object") {
      for (const [key, value] of Object.entries(input)) {
        if (value) classes.push(key);
      }
    }
  }
  return classes.join(" ");
}
function ccClass(name) {
  return name.startsWith("cc-") ? name : `cc-${name}`;
}
function bem(block, element, modifier) {
  let className = `cc-${block}`;
  if (element) className += `__${element}`;
  if (modifier) className += `--${modifier}`;
  return className;
}
function variant(component, variantType, value) {
  return `cc-${component}--${variantType}-${value}`;
}
function mergeClasses(componentClasses, customClassName) {
  return customClassName ? `${componentClasses} ${customClassName}` : componentClasses;
}

// src/lib/components/VintageTable/VintageTable.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var VintageTable = forwardRef((_a, ref) => {
  var _b = _a, {
    children,
    caption,
    variant: variant2 = "default",
    borderStyle = "thin",
    background = "teal",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "caption",
    "variant",
    "borderStyle",
    "background",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs(
    "table",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-vintage-table",
        `cc-vintage-table--${variant2}`,
        `cc-vintage-table--border-${borderStyle}`,
        `cc-vintage-table--bg-${background}`,
        className,
        classNames == null ? void 0 : classNames.table
      )
    }, props), {
      children: [
        caption && /* @__PURE__ */ jsx("caption", { className: cn("cc-vintage-table__caption", classNames == null ? void 0 : classNames.caption), children: caption }),
        children
      ]
    })
  );
});
var VintageTableRow = forwardRef((_a, ref) => {
  var _b = _a, {
    children,
    variant: variant2 = "default",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "variant",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsx(
    "tr",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-vintage-table__row",
        `cc-vintage-table__row--${variant2}`,
        className,
        classNames == null ? void 0 : classNames.row
      )
    }, props), {
      children
    })
  );
});
var VintageTableCell = forwardRef((_a, ref) => {
  var _b = _a, {
    children,
    colSpan,
    rowSpan,
    as: Component = "td",
    align = "left",
    valign = "middle",
    variant: variant2 = "default",
    width,
    minWidth,
    borderRight,
    borderBottom,
    borderLeft,
    borderTop,
    noBorder,
    className,
    classNames,
    onClick,
    scope
  } = _b, props = __objRest(_b, [
    "children",
    "colSpan",
    "rowSpan",
    "as",
    "align",
    "valign",
    "variant",
    "width",
    "minWidth",
    "borderRight",
    "borderBottom",
    "borderLeft",
    "borderTop",
    "noBorder",
    "className",
    "classNames",
    "onClick",
    "scope"
  ]);
  const style = {
    textAlign: align,
    verticalAlign: valign,
    width: typeof width === "number" ? `${width}px` : width,
    minWidth: typeof minWidth === "number" ? `${minWidth}px` : minWidth
  };
  return /* @__PURE__ */ jsx(
    Component,
    __spreadProps(__spreadValues({
      ref,
      colSpan,
      rowSpan,
      className: cn(
        "cc-vintage-table__cell",
        `cc-vintage-table__cell--${variant2}`,
        borderRight && "cc-vintage-table__cell--border-right",
        borderBottom && "cc-vintage-table__cell--border-bottom",
        borderLeft && "cc-vintage-table__cell--border-left",
        borderTop && "cc-vintage-table__cell--border-top",
        noBorder && "cc-vintage-table__cell--no-border",
        onClick && "cc-vintage-table__cell--clickable",
        className,
        classNames == null ? void 0 : classNames.cell
      ),
      style,
      onClick,
      scope,
      tabIndex: onClick ? 0 : void 0,
      role: onClick ? "button" : void 0,
      onKeyDown: onClick ? (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      } : void 0
    }, props), {
      children
    })
  );
});
var VintageTableHeader = forwardRef((_a, ref) => {
  var _b = _a, {
    children,
    variant: variant2 = "primary",
    colSpan,
    align = "left",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "variant",
    "colSpan",
    "align",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsx(
    "th",
    __spreadProps(__spreadValues({
      ref,
      colSpan,
      className: cn(
        "cc-vintage-table__header",
        `cc-vintage-table__header--${variant2}`,
        className,
        classNames == null ? void 0 : classNames.header
      ),
      style: { textAlign: align },
      scope: "col"
    }, props), {
      children
    })
  );
});
VintageTable.displayName = "VintageTable";
VintageTableRow.displayName = "VintageTableRow";
VintageTableCell.displayName = "VintageTableCell";
VintageTableHeader.displayName = "VintageTableHeader";

// src/lib/components/StrikethroughCell/StrikethroughCell.tsx
import { forwardRef as forwardRef2 } from "react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var StrikethroughCell = forwardRef2((_a, ref) => {
  var _b = _a, {
    children,
    direction = "both",
    lineWeight = "thin",
    colSpan,
    rowSpan,
    as: Component = "td",
    className,
    classNames,
    "aria-label": ariaLabel = "Not applicable"
  } = _b, props = __objRest(_b, [
    "children",
    "direction",
    "lineWeight",
    "colSpan",
    "rowSpan",
    "as",
    "className",
    "classNames",
    "aria-label"
  ]);
  return /* @__PURE__ */ jsxs2(
    Component,
    __spreadProps(__spreadValues({
      ref,
      colSpan,
      rowSpan,
      className: cn(
        "cc-strikethrough-cell",
        `cc-strikethrough-cell--${direction}`,
        `cc-strikethrough-cell--${lineWeight}`,
        className,
        classNames == null ? void 0 : classNames.cell
      ),
      "aria-label": ariaLabel
    }, props), {
      children: [
        children && /* @__PURE__ */ jsx2("span", { className: cn("cc-strikethrough-cell__content", classNames == null ? void 0 : classNames.content), children }),
        /* @__PURE__ */ jsx2("div", { className: cn("cc-strikethrough-cell__pattern", classNames == null ? void 0 : classNames.pattern), "aria-hidden": "true" })
      ]
    })
  );
});
StrikethroughCell.displayName = "StrikethroughCell";

// src/lib/components/Checkbox/Checkbox.tsx
import { forwardRef as forwardRef3, useId } from "react";
import { Fragment, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var Checkbox = forwardRef3((_a, ref) => {
  var _b = _a, {
    label,
    checked,
    defaultChecked,
    onChange,
    disabled = false,
    name,
    value,
    size = "md",
    markStyle = "x",
    labelPosition = "right",
    className,
    classNames,
    required = false,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-errormessage": ariaErrorMessage,
    "aria-invalid": ariaInvalid,
    id: providedId
  } = _b, props = __objRest(_b, [
    "label",
    "checked",
    "defaultChecked",
    "onChange",
    "disabled",
    "name",
    "value",
    "size",
    "markStyle",
    "labelPosition",
    "className",
    "classNames",
    "required",
    "aria-label",
    "aria-describedby",
    "aria-errormessage",
    "aria-invalid",
    "id"
  ]);
  const generatedId = useId();
  const id = providedId || generatedId;
  const handleChange = (event) => {
    onChange == null ? void 0 : onChange(event.target.checked, event);
  };
  const rootClasses = cn(
    "cc-checkbox",
    `cc-checkbox--size-${size}`,
    labelPosition === "left" ? "cc-checkbox--label-left" : "cc-checkbox--label-right",
    disabled && "cc-checkbox--disabled",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsxs3("label", { className: rootClasses, children: [
    /* @__PURE__ */ jsx3(
      "input",
      __spreadValues({
        ref,
        type: "checkbox",
        id,
        name,
        value,
        checked,
        defaultChecked,
        onChange: handleChange,
        disabled,
        required,
        className: cn("cc-checkbox__input", classNames == null ? void 0 : classNames.input),
        "aria-label": ariaLabel || label,
        "aria-describedby": ariaDescribedBy,
        "aria-errormessage": ariaErrorMessage,
        "aria-invalid": ariaInvalid
      }, props)
    ),
    /* @__PURE__ */ jsx3("span", { className: cn("cc-checkbox__box", classNames == null ? void 0 : classNames.box), "aria-hidden": "true", children: /* @__PURE__ */ jsxs3(
      "svg",
      {
        className: cn(
          "cc-checkbox__mark",
          markStyle === "fill" && "cc-checkbox__mark--fill",
          classNames == null ? void 0 : classNames.mark
        ),
        viewBox: "0 0 16 16",
        children: [
          markStyle === "x" && /* @__PURE__ */ jsxs3(Fragment, { children: [
            /* @__PURE__ */ jsx3("line", { x1: "3", y1: "3", x2: "13", y2: "13" }),
            /* @__PURE__ */ jsx3("line", { x1: "13", y1: "3", x2: "3", y2: "13" })
          ] }),
          markStyle === "check" && /* @__PURE__ */ jsx3("polyline", { points: "3,8 6,12 13,4" }),
          markStyle === "fill" && /* @__PURE__ */ jsx3("rect", { x: "3", y: "3", width: "10", height: "10" })
        ]
      }
    ) }),
    label && /* @__PURE__ */ jsx3("span", { className: cn("cc-checkbox__label", classNames == null ? void 0 : classNames.label), children: label })
  ] });
});
Checkbox.displayName = "Checkbox";

// src/lib/components/FormField/FormField.tsx
import { forwardRef as forwardRef4, useId as useId2 } from "react";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var FormField = forwardRef4((_a, ref) => {
  var _b = _a, {
    label,
    type = "text",
    placeholder,
    value,
    defaultValue,
    onChange,
    onBlur,
    onFocus,
    disabled = false,
    readOnly = false,
    required = false,
    name,
    helperText,
    error,
    size = "md",
    variant: variant2 = "default",
    align = "left",
    maxLength,
    min,
    max,
    step,
    pattern,
    autoComplete,
    className,
    classNames,
    labelPosition = "top",
    labelWidth,
    fullWidth = false,
    id: providedId,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-errormessage": ariaErrorMessage
  } = _b, props = __objRest(_b, [
    "label",
    "type",
    "placeholder",
    "value",
    "defaultValue",
    "onChange",
    "onBlur",
    "onFocus",
    "disabled",
    "readOnly",
    "required",
    "name",
    "helperText",
    "error",
    "size",
    "variant",
    "align",
    "maxLength",
    "min",
    "max",
    "step",
    "pattern",
    "autoComplete",
    "className",
    "classNames",
    "labelPosition",
    "labelWidth",
    "fullWidth",
    "id",
    "aria-label",
    "aria-describedby",
    "aria-errormessage"
  ]);
  const generatedId = useId2();
  const id = providedId || generatedId;
  const errorId = useId2();
  const helperId = useId2();
  const hasError = Boolean(error);
  const errorMessage = typeof error === "string" ? error : void 0;
  const handleChange = (event) => {
    onChange == null ? void 0 : onChange(event.target.value, event);
  };
  const describedBy = [
    ariaDescribedBy,
    helperText ? helperId : void 0,
    errorMessage ? errorId : void 0
  ].filter(Boolean).join(" ") || void 0;
  const rootClasses = cn(
    "cc-form-field",
    `cc-form-field--position-${labelPosition}`,
    `cc-form-field--variant-${variant2}`,
    `cc-form-field--size-${size}`,
    hasError && "cc-form-field--has-error",
    disabled && "cc-form-field--disabled",
    fullWidth && "cc-form-field--full-width",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsxs4("div", { className: rootClasses, children: [
    label && /* @__PURE__ */ jsxs4(
      "label",
      {
        htmlFor: id,
        className: cn("cc-form-field__label", classNames == null ? void 0 : classNames.label),
        style: labelWidth ? { width: labelWidth } : void 0,
        children: [
          label,
          required && /* @__PURE__ */ jsx4("span", { className: cn("cc-form-field__required", classNames == null ? void 0 : classNames.required), "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    /* @__PURE__ */ jsx4("div", { className: cn("cc-form-field__input-wrapper", classNames == null ? void 0 : classNames.inputWrapper), children: /* @__PURE__ */ jsx4(
      "input",
      __spreadValues({
        ref,
        id,
        type,
        name,
        value,
        defaultValue,
        placeholder,
        onChange: handleChange,
        onBlur,
        onFocus,
        disabled,
        readOnly,
        required,
        maxLength,
        min,
        max,
        step,
        pattern,
        autoComplete,
        className: cn("cc-form-field__input", classNames == null ? void 0 : classNames.input),
        style: { textAlign: align },
        "aria-label": ariaLabel || label,
        "aria-describedby": describedBy,
        "aria-errormessage": errorMessage ? ariaErrorMessage || errorId : ariaErrorMessage,
        "aria-invalid": hasError,
        "aria-required": required
      }, props)
    ) }),
    helperText && !hasError && /* @__PURE__ */ jsx4(
      "span",
      {
        id: helperId,
        className: cn("cc-form-field__helper-text", classNames == null ? void 0 : classNames.helperText),
        children: helperText
      }
    ),
    errorMessage && /* @__PURE__ */ jsx4(
      "span",
      {
        id: errorId,
        className: cn("cc-form-field__error-text", classNames == null ? void 0 : classNames.errorText),
        role: "alert",
        children: errorMessage
      }
    )
  ] });
});
FormField.displayName = "FormField";

// src/lib/components/SectionHeader/SectionHeader.tsx
import { forwardRef as forwardRef5 } from "react";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var SectionHeader = forwardRef5((_a, ref) => {
  var _b = _a, {
    children,
    variant: variant2 = "primary",
    as: Component = "h2",
    align = "left",
    size = "md",
    icon,
    sectionNumber,
    rightContent,
    fullWidth = false,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "variant",
    "as",
    "align",
    "size",
    "icon",
    "sectionNumber",
    "rightContent",
    "fullWidth",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs5(
    Component,
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-section-header",
        `cc-section-header--${variant2}`,
        `cc-section-header--${size}`,
        `cc-section-header--align-${align}`,
        fullWidth && "cc-section-header--full-width",
        className,
        classNames == null ? void 0 : classNames.header
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsxs5("span", { className: cn("cc-section-header__content", classNames == null ? void 0 : classNames.content), children: [
          sectionNumber !== void 0 && /* @__PURE__ */ jsxs5("span", { className: cn("cc-section-header__section-number", classNames == null ? void 0 : classNames.sectionNumber), children: [
            sectionNumber,
            "."
          ] }),
          icon && /* @__PURE__ */ jsx5("span", { className: cn("cc-section-header__icon", classNames == null ? void 0 : classNames.icon), children: icon }),
          /* @__PURE__ */ jsx5("span", { className: cn("cc-section-header__text", classNames == null ? void 0 : classNames.text), children })
        ] }),
        rightContent && /* @__PURE__ */ jsx5("span", { className: cn("cc-section-header__right-content", classNames == null ? void 0 : classNames.rightContent), children: rightContent })
      ]
    })
  );
});
SectionHeader.displayName = "SectionHeader";

// src/lib/components/FormGrid/FormGrid.tsx
import { forwardRef as forwardRef6 } from "react";
import { jsx as jsx6 } from "react/jsx-runtime";
var FormGrid = forwardRef6((_a, ref) => {
  var _b = _a, {
    children,
    columns = "auto",
    gap = "sm",
    rowGap,
    alignItems = "stretch",
    background = "none",
    bordered = false,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "columns",
    "gap",
    "rowGap",
    "alignItems",
    "background",
    "bordered",
    "className",
    "classNames"
  ]);
  const columnStyle = typeof columns === "number" ? `repeat(${columns}, 1fr)` : columns === "auto" ? "repeat(auto-fit, minmax(120px, 1fr))" : columns;
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-form-grid",
        `cc-form-grid--gap-${gap}`,
        rowGap && `cc-form-grid--row-gap-${rowGap}`,
        `cc-form-grid--align-${alignItems}`,
        `cc-form-grid--bg-${background}`,
        bordered && "cc-form-grid--bordered",
        className,
        classNames == null ? void 0 : classNames.grid
      ),
      style: { gridTemplateColumns: columnStyle }
    }, props), {
      children
    })
  );
});
var FormGridItem = forwardRef6((_a, ref) => {
  var _b = _a, {
    children,
    colSpan,
    rowSpan,
    align = "left",
    valign = "center",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "colSpan",
    "rowSpan",
    "align",
    "valign",
    "className",
    "classNames"
  ]);
  const style = {
    gridColumn: colSpan === "full" ? "1 / -1" : colSpan ? `span ${colSpan}` : void 0,
    gridRow: rowSpan ? `span ${rowSpan}` : void 0,
    textAlign: align,
    alignSelf: valign === "top" ? "start" : valign === "bottom" ? "end" : "center"
  };
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn("cc-form-grid__item", className, classNames == null ? void 0 : classNames.item),
      style
    }, props), {
      children
    })
  );
});
FormGrid.displayName = "FormGrid";
FormGridItem.displayName = "FormGridItem";

// src/lib/components/FormSection/FormSection.tsx
import { useState, forwardRef as forwardRef7 } from "react";
import { jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
var FormSection = forwardRef7((_a, ref) => {
  var _b = _a, {
    title,
    children,
    sectionNumber,
    titleSuffix,
    headerVariant = "primary",
    background = "teal",
    bordered = true,
    borderWeight = "thin",
    collapsible = false,
    defaultCollapsed = false,
    padding = "md",
    contentPadding,
    description,
    attached = false,
    className,
    classNames,
    id
  } = _b, props = __objRest(_b, [
    "title",
    "children",
    "sectionNumber",
    "titleSuffix",
    "headerVariant",
    "background",
    "bordered",
    "borderWeight",
    "collapsible",
    "defaultCollapsed",
    "padding",
    "contentPadding",
    "description",
    "attached",
    "className",
    "classNames",
    "id"
  ]);
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const handleToggle = () => {
    if (collapsible) {
      setIsCollapsed(!isCollapsed);
    }
  };
  const handleKeyDown = (e) => {
    if (collapsible && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setIsCollapsed(!isCollapsed);
    }
  };
  const getBorderClass = () => {
    if (bordered === true) return "cc-form-section--bordered";
    if (bordered === "top") return "cc-form-section--bordered-top";
    if (bordered === "bottom") return "cc-form-section--bordered-bottom";
    if (bordered === "sides") return "cc-form-section--bordered-sides";
    return "";
  };
  return /* @__PURE__ */ jsxs6(
    "section",
    __spreadProps(__spreadValues({
      ref,
      id,
      className: cn(
        "cc-form-section",
        `cc-form-section--bg-${background}`,
        `cc-form-section--padding-${padding}`,
        `cc-form-section--border-weight-${borderWeight}`,
        getBorderClass(),
        attached && "cc-form-section--attached",
        className,
        classNames == null ? void 0 : classNames.section
      )
    }, props), {
      children: [
        title && headerVariant !== "none" && /* @__PURE__ */ jsxs6(
          "header",
          {
            className: cn(
              "cc-form-section__header",
              `cc-form-section__header--${headerVariant}`,
              classNames == null ? void 0 : classNames.header
            ),
            onClick: handleToggle,
            onKeyDown: handleKeyDown,
            role: collapsible ? "button" : void 0,
            "aria-expanded": collapsible ? !isCollapsed : void 0,
            tabIndex: collapsible ? 0 : void 0,
            children: [
              /* @__PURE__ */ jsxs6("span", { className: cn("cc-form-section__header-content", classNames == null ? void 0 : classNames.headerContent), children: [
                sectionNumber !== void 0 && /* @__PURE__ */ jsxs6("span", { className: cn("cc-form-section__section-number", classNames == null ? void 0 : classNames.sectionNumber), children: [
                  sectionNumber,
                  "."
                ] }),
                /* @__PURE__ */ jsx7("span", { className: cn("cc-form-section__title", classNames == null ? void 0 : classNames.title), children: title }),
                titleSuffix && /* @__PURE__ */ jsx7("span", { className: cn("cc-form-section__title-suffix", classNames == null ? void 0 : classNames.titleSuffix), children: titleSuffix })
              ] }),
              collapsible && /* @__PURE__ */ jsx7(
                "span",
                {
                  className: cn(
                    "cc-form-section__collapse-icon",
                    isCollapsed && "cc-form-section__collapse-icon--collapsed",
                    classNames == null ? void 0 : classNames.collapseIcon
                  ),
                  "aria-hidden": "true",
                  children: "\u25BC"
                }
              )
            ]
          }
        ),
        description && /* @__PURE__ */ jsx7("div", { className: cn("cc-form-section__description", classNames == null ? void 0 : classNames.description), children: description }),
        /* @__PURE__ */ jsx7(
          "div",
          {
            className: cn(
              "cc-form-section__content",
              isCollapsed && "cc-form-section__content--hidden",
              contentPadding && `cc-form-section__content--padding-${contentPadding}`,
              classNames == null ? void 0 : classNames.content
            ),
            "aria-hidden": isCollapsed,
            children
          }
        )
      ]
    })
  );
});
FormSection.displayName = "FormSection";

// src/lib/components/YearBadge/YearBadge.tsx
import { forwardRef as forwardRef8 } from "react";
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
var YearBadge = forwardRef8((_a, ref) => {
  var _b = _a, {
    year,
    preliminary = true,
    subtitle,
    variant: variant2 = "dark",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "year",
    "preliminary",
    "subtitle",
    "variant",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs7(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-year-badge",
        `cc-year-badge--${variant2}`,
        className,
        classNames == null ? void 0 : classNames.badge
      )
    }, props), {
      children: [
        preliminary && /* @__PURE__ */ jsx8("span", { className: cn("cc-year-badge__preliminary", classNames == null ? void 0 : classNames.preliminary), children: "PRELIMINARY" }),
        /* @__PURE__ */ jsx8("span", { className: cn("cc-year-badge__year", classNames == null ? void 0 : classNames.year), children: year }),
        subtitle && /* @__PURE__ */ jsx8("span", { className: cn("cc-year-badge__subtitle", classNames == null ? void 0 : classNames.subtitle), children: subtitle })
      ]
    })
  );
});
YearBadge.displayName = "YearBadge";

// src/lib/components/DirectionalArrow/DirectionalArrow.tsx
import { forwardRef as forwardRef9 } from "react";
import { jsx as jsx9 } from "react/jsx-runtime";
var DirectionalArrow = forwardRef9((_a, ref) => {
  var _b = _a, {
    direction = "right",
    size = "md",
    className,
    classNames,
    "aria-label": ariaLabel = `Arrow pointing ${direction}`
  } = _b, props = __objRest(_b, [
    "direction",
    "size",
    "className",
    "classNames",
    "aria-label"
  ]);
  const getPath = () => {
    switch (direction) {
      case "right":
        return "M 0 0 L 8 4 L 0 8 Z";
      case "left":
        return "M 8 0 L 0 4 L 8 8 Z";
      case "up":
        return "M 0 8 L 4 0 L 8 8 Z";
      case "down":
        return "M 0 0 L 4 8 L 8 0 Z";
      default:
        return "M 0 0 L 8 4 L 0 8 Z";
    }
  };
  const getViewBox = () => {
    return "0 0 8 8";
  };
  return /* @__PURE__ */ jsx9(
    "svg",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-directional-arrow",
        `cc-directional-arrow--${direction}`,
        `cc-directional-arrow--${size}`,
        className,
        classNames == null ? void 0 : classNames.arrow
      ),
      viewBox: getViewBox(),
      "aria-label": ariaLabel,
      role: "img"
    }, props), {
      children: /* @__PURE__ */ jsx9("path", { d: getPath(), fill: "currentColor" })
    })
  );
});
DirectionalArrow.displayName = "DirectionalArrow";

// src/lib/components/PatternedField/PatternedField.tsx
import { forwardRef as forwardRef10 } from "react";
import { Fragment as Fragment2, jsx as jsx10, jsxs as jsxs8 } from "react/jsx-runtime";
var PatternedField = forwardRef10((_a, ref) => {
  var _b = _a, {
    children,
    value,
    placeholder,
    subText,
    subTextColor = "default",
    showAsterisk = false,
    readOnly = false,
    align = "left",
    size = "md",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "value",
    "placeholder",
    "subText",
    "subTextColor",
    "showAsterisk",
    "readOnly",
    "align",
    "size",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs8(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-patterned-field",
        `cc-patterned-field--${size}`,
        `cc-patterned-field--align-${align}`,
        readOnly && "cc-patterned-field--read-only",
        className,
        classNames == null ? void 0 : classNames.field
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsx10("div", { className: cn("cc-patterned-field__pattern-overlay", classNames == null ? void 0 : classNames.patternOverlay), "aria-hidden": "true" }),
        /* @__PURE__ */ jsx10("div", { className: cn("cc-patterned-field__content", classNames == null ? void 0 : classNames.content), children: children ? children : /* @__PURE__ */ jsxs8(Fragment2, { children: [
          value !== void 0 && value !== "" ? /* @__PURE__ */ jsxs8("div", { className: cn("cc-patterned-field__main-text", classNames == null ? void 0 : classNames.mainText), children: [
            showAsterisk && /* @__PURE__ */ jsx10("span", { className: cn("cc-patterned-field__asterisk", classNames == null ? void 0 : classNames.asterisk), children: "*" }),
            /* @__PURE__ */ jsx10("span", { className: cn("cc-patterned-field__value", classNames == null ? void 0 : classNames.value), children: value })
          ] }) : placeholder ? /* @__PURE__ */ jsx10("span", { className: cn("cc-patterned-field__placeholder", classNames == null ? void 0 : classNames.placeholder), children: placeholder }) : null,
          subText && /* @__PURE__ */ jsx10("div", { className: cn(
            "cc-patterned-field__sub-text",
            `cc-patterned-field__sub-text--${subTextColor}`,
            classNames == null ? void 0 : classNames.subText
          ), children: subText })
        ] }) })
      ]
    })
  );
});
PatternedField.displayName = "PatternedField";

// src/lib/components/DenseGrid/DenseGrid.tsx
import { forwardRef as forwardRef11 } from "react";
import { jsx as jsx11 } from "react/jsx-runtime";
var DenseGrid = forwardRef11((_a, ref) => {
  var _b = _a, {
    children,
    columns = 1,
    rows,
    collapsed = true,
    background = "none",
    bordered = false,
    borderWeight = "thin",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "columns",
    "rows",
    "collapsed",
    "background",
    "bordered",
    "borderWeight",
    "className",
    "classNames"
  ]);
  const gridTemplateColumns = typeof columns === "number" ? `repeat(${columns}, 1fr)` : columns;
  return /* @__PURE__ */ jsx11(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-dense-grid",
        collapsed && "cc-dense-grid--collapsed",
        bordered && "cc-dense-grid--bordered",
        `cc-dense-grid--bg-${background}`,
        `cc-dense-grid--border-${borderWeight}`,
        className,
        classNames == null ? void 0 : classNames.grid
      ),
      style: __spreadValues({
        gridTemplateColumns
      }, rows && { gridTemplateRows: rows })
    }, props), {
      children
    })
  );
});
DenseGrid.displayName = "DenseGrid";
var DenseGridCell = forwardRef11((_a, ref) => {
  var _b = _a, {
    children,
    colSpan,
    rowSpan,
    padding = "sm",
    align = "left",
    valign = "middle",
    borderTop,
    borderRight,
    borderBottom,
    borderLeft,
    bordered,
    textColor = "default",
    weight = "normal",
    transform = "none",
    size = "sm",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "colSpan",
    "rowSpan",
    "padding",
    "align",
    "valign",
    "borderTop",
    "borderRight",
    "borderBottom",
    "borderLeft",
    "bordered",
    "textColor",
    "weight",
    "transform",
    "size",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsx11(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-dense-grid__cell",
        `cc-dense-grid__cell--padding-${padding}`,
        `cc-dense-grid__cell--align-${align}`,
        `cc-dense-grid__cell--valign-${valign}`,
        `cc-dense-grid__cell--text-${textColor}`,
        `cc-dense-grid__cell--weight-${weight}`,
        `cc-dense-grid__cell--size-${size}`,
        transform === "uppercase" && "cc-dense-grid__cell--uppercase",
        bordered && "cc-dense-grid__cell--bordered",
        borderTop && "cc-dense-grid__cell--border-top",
        borderRight && "cc-dense-grid__cell--border-right",
        borderBottom && "cc-dense-grid__cell--border-bottom",
        borderLeft && "cc-dense-grid__cell--border-left",
        className,
        classNames == null ? void 0 : classNames.cell
      ),
      style: __spreadValues(__spreadValues({}, colSpan && { gridColumn: `span ${colSpan}` }), rowSpan && { gridRow: `span ${rowSpan}` })
    }, props), {
      children
    })
  );
});
DenseGridCell.displayName = "DenseGridCell";

// src/lib/components/CompactSection/CompactSection.tsx
import { forwardRef as forwardRef12 } from "react";
import { jsx as jsx12, jsxs as jsxs9 } from "react/jsx-runtime";
var CompactSection = forwardRef12((_a, ref) => {
  var _b = _a, {
    children,
    title,
    titleColor = "navy",
    hasAsterisk = false,
    border = "all",
    borderWeight = "thin",
    padding = "none",
    columns = 1,
    columnGap = "none",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "title",
    "titleColor",
    "hasAsterisk",
    "border",
    "borderWeight",
    "padding",
    "columns",
    "columnGap",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs9(
    "section",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-compact-section",
        `cc-compact-section--border-${border}`,
        `cc-compact-section--border-weight-${borderWeight}`,
        `cc-compact-section--padding-${padding}`,
        className,
        classNames == null ? void 0 : classNames.section
      )
    }, props), {
      children: [
        title && /* @__PURE__ */ jsxs9(
          "header",
          {
            className: cn(
              "cc-compact-section__header",
              `cc-compact-section__header--title-${titleColor}`,
              classNames == null ? void 0 : classNames.header
            ),
            children: [
              /* @__PURE__ */ jsx12("span", { className: cn("cc-compact-section__title-text", classNames == null ? void 0 : classNames.titleText), children: title }),
              hasAsterisk && /* @__PURE__ */ jsx12("span", { className: cn("cc-compact-section__asterisk", classNames == null ? void 0 : classNames.asterisk), children: "*" })
            ]
          }
        ),
        /* @__PURE__ */ jsx12(
          "div",
          {
            className: cn(
              "cc-compact-section__content",
              `cc-compact-section__content--columns-${columns}`,
              `cc-compact-section__content--column-gap-${columnGap}`,
              classNames == null ? void 0 : classNames.content
            ),
            children
          }
        )
      ]
    })
  );
});
CompactSection.displayName = "CompactSection";

// src/lib/components/OptionRow/OptionRow.tsx
import { forwardRef as forwardRef13 } from "react";
import { jsx as jsx13, jsxs as jsxs10 } from "react/jsx-runtime";
var OptionRow = forwardRef13((_a, ref) => {
  var _b = _a, {
    label,
    code,
    subLabel,
    subLabelColor = "red",
    prefix,
    hasCheckbox = false,
    checked = false,
    border = "none",
    codeWidth = "md",
    size = "sm",
    onCheck,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "label",
    "code",
    "subLabel",
    "subLabelColor",
    "prefix",
    "hasCheckbox",
    "checked",
    "border",
    "codeWidth",
    "size",
    "onCheck",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs10(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-option-row",
        `cc-option-row--border-${border}`,
        `cc-option-row--size-${size}`,
        className,
        classNames == null ? void 0 : classNames.row
      )
    }, props), {
      children: [
        prefix && /* @__PURE__ */ jsx13("span", { className: cn("cc-option-row__prefix", classNames == null ? void 0 : classNames.prefix), children: prefix }),
        /* @__PURE__ */ jsxs10("div", { className: cn("cc-option-row__label-area", classNames == null ? void 0 : classNames.labelArea), children: [
          /* @__PURE__ */ jsx13("span", { className: cn("cc-option-row__label", classNames == null ? void 0 : classNames.label), children: label }),
          subLabel && /* @__PURE__ */ jsx13(
            "span",
            {
              className: cn(
                "cc-option-row__sub-label",
                `cc-option-row__sub-label--${subLabelColor}`,
                classNames == null ? void 0 : classNames.subLabel
              ),
              children: subLabel
            }
          )
        ] }),
        code && /* @__PURE__ */ jsx13(
          "span",
          {
            className: cn(
              "cc-option-row__code",
              `cc-option-row__code--width-${codeWidth}`,
              classNames == null ? void 0 : classNames.code
            ),
            children: code
          }
        ),
        hasCheckbox && /* @__PURE__ */ jsx13(
          "button",
          {
            type: "button",
            className: cn(
              "cc-option-row__checkbox",
              checked && "cc-option-row__checkbox--checked",
              classNames == null ? void 0 : classNames.checkbox
            ),
            onClick: () => onCheck == null ? void 0 : onCheck(!checked),
            "aria-checked": checked,
            role: "checkbox",
            children: checked && /* @__PURE__ */ jsx13("span", { className: cn("cc-option-row__check-mark", classNames == null ? void 0 : classNames.checkMark), children: "\xD7" })
          }
        )
      ]
    })
  );
});
OptionRow.displayName = "OptionRow";

// src/lib/components/LabeledInput/LabeledInput.tsx
import { forwardRef as forwardRef14 } from "react";
import { jsx as jsx14, jsxs as jsxs11 } from "react/jsx-runtime";
var LabeledInput = forwardRef14((_a, ref) => {
  var _b = _a, {
    label,
    value = "",
    placeholder,
    variant: variant2 = "underline",
    layout = "horizontal",
    labelWidth = "auto",
    inputWidth = "auto",
    size = "sm",
    handwritten = false,
    readOnly = false,
    onChange,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "label",
    "value",
    "placeholder",
    "variant",
    "layout",
    "labelWidth",
    "inputWidth",
    "size",
    "handwritten",
    "readOnly",
    "onChange",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs11(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-labeled-input",
        `cc-labeled-input--layout-${layout}`,
        `cc-labeled-input--size-${size}`,
        className,
        classNames == null ? void 0 : classNames.container
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsx14(
          "label",
          {
            className: cn(
              "cc-labeled-input__label",
              `cc-labeled-input__label--width-${labelWidth}`,
              classNames == null ? void 0 : classNames.label
            ),
            children: label
          }
        ),
        /* @__PURE__ */ jsx14(
          "input",
          {
            type: "text",
            value,
            placeholder,
            readOnly,
            onChange: (e) => onChange == null ? void 0 : onChange(e.target.value),
            className: cn(
              "cc-labeled-input__input",
              `cc-labeled-input__input--variant-${variant2}`,
              `cc-labeled-input__input--width-${inputWidth}`,
              handwritten && "cc-labeled-input__input--handwritten",
              classNames == null ? void 0 : classNames.input
            )
          }
        )
      ]
    })
  );
});
LabeledInput.displayName = "LabeledInput";

// src/lib/components/SubHeader/SubHeader.tsx
import { forwardRef as forwardRef15 } from "react";
import { jsx as jsx15, jsxs as jsxs12 } from "react/jsx-runtime";
var SubHeader = forwardRef15((_a, ref) => {
  var _b = _a, {
    children,
    hasIncludes = false,
    alsoSee,
    color = "navy",
    size = "sm",
    border = "top",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "hasIncludes",
    "alsoSee",
    "color",
    "size",
    "border",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs12(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-sub-header",
        `cc-sub-header--color-${color}`,
        `cc-sub-header--size-${size}`,
        `cc-sub-header--border-${border}`,
        className,
        classNames == null ? void 0 : classNames.header
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsx15("span", { className: cn("cc-sub-header__text", classNames == null ? void 0 : classNames.text), children }),
        alsoSee && /* @__PURE__ */ jsxs12("span", { className: cn("cc-sub-header__also-see", classNames == null ? void 0 : classNames.alsoSee), children: [
          "Also see ",
          alsoSee
        ] }),
        hasIncludes && /* @__PURE__ */ jsx15("span", { className: cn("cc-sub-header__includes", classNames == null ? void 0 : classNames.includes), children: "Includes:" })
      ]
    })
  );
});
SubHeader.displayName = "SubHeader";

// src/lib/components/FormLayout/FormLayout.tsx
import { forwardRef as forwardRef16 } from "react";
import { jsx as jsx16 } from "react/jsx-runtime";
var FormLayout = forwardRef16((_a, ref) => {
  var _b = _a, {
    children,
    template,
    gridTemplate,
    gap = "none",
    bordered = false,
    borderWeight = "thin",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "template",
    "gridTemplate",
    "gap",
    "bordered",
    "borderWeight",
    "className",
    "classNames"
  ]);
  const getTemplateStyle = () => {
    if (gridTemplate) return { gridTemplateColumns: gridTemplate };
    switch (template) {
      case "header-2col":
        return { gridTemplateColumns: "1fr 1fr" };
      case "body-4col":
        return { gridTemplateColumns: "repeat(4, 1fr)" };
      case "body-3col":
        return { gridTemplateColumns: "repeat(3, 1fr)" };
      case "footer":
        return { gridTemplateColumns: "1fr auto 1fr" };
      default:
        return {};
    }
  };
  return /* @__PURE__ */ jsx16(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-form-layout",
        template && `cc-form-layout--${template}`,
        `cc-form-layout--gap-${gap}`,
        bordered && "cc-form-layout--bordered",
        `cc-form-layout--border-weight-${borderWeight}`,
        className,
        classNames == null ? void 0 : classNames.layout
      ),
      style: getTemplateStyle()
    }, props), {
      children
    })
  );
});
FormLayout.displayName = "FormLayout";
var FormLayoutArea = forwardRef16((_a, ref) => {
  var _b = _a, {
    children,
    area,
    colSpan,
    rowSpan,
    border = "none",
    align = "stretch",
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "area",
    "colSpan",
    "rowSpan",
    "border",
    "align",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsx16(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-form-layout__area",
        `cc-form-layout__area--border-${border}`,
        `cc-form-layout__area--align-${align}`,
        className,
        classNames == null ? void 0 : classNames.area
      ),
      style: __spreadValues(__spreadValues(__spreadValues({}, area && { gridArea: area }), colSpan && { gridColumn: `span ${colSpan}` }), rowSpan && { gridRow: `span ${rowSpan}` })
    }, props), {
      children
    })
  );
});
FormLayoutArea.displayName = "FormLayoutArea";

// src/lib/components/SectionTitle/SectionTitle.tsx
import { forwardRef as forwardRef17 } from "react";
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
var SectionTitle = forwardRef17((_a, ref) => {
  var _b = _a, {
    children,
    suffix = "",
    color = "navy",
    size = "sm",
    border = "bottom",
    inline = false,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "suffix",
    "color",
    "size",
    "border",
    "inline",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs13(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-section-title",
        `cc-section-title--color-${color}`,
        `cc-section-title--size-${size}`,
        `cc-section-title--border-${border}`,
        inline && "cc-section-title--inline",
        className,
        classNames == null ? void 0 : classNames.title
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsx17("span", { className: cn("cc-section-title__text", classNames == null ? void 0 : classNames.text), children }),
        suffix && /* @__PURE__ */ jsx17("span", { className: cn("cc-section-title__suffix", classNames == null ? void 0 : classNames.suffix), children: suffix })
      ]
    })
  );
});
SectionTitle.displayName = "SectionTitle";

// src/lib/components/CodeTable/CodeTable.tsx
import { forwardRef as forwardRef18 } from "react";
import { jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";
var CodeTable = forwardRef18((_a, ref) => {
  var _b = _a, {
    children,
    showCode = true,
    codePosition = "left",
    showCheckbox = true,
    border = "none",
    compact = true,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "children",
    "showCode",
    "codePosition",
    "showCheckbox",
    "border",
    "compact",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsx18(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-code-table",
        `cc-code-table--code-${codePosition}`,
        `cc-code-table--border-${border}`,
        compact && "cc-code-table--compact",
        !showCode && "cc-code-table--hide-code",
        !showCheckbox && "cc-code-table--hide-checkbox",
        className,
        classNames == null ? void 0 : classNames.table
      )
    }, props), {
      children
    })
  );
});
CodeTable.displayName = "CodeTable";
var CodeTableRow = forwardRef18((_a, ref) => {
  var _b = _a, {
    code,
    label,
    subLabel,
    subLabelColor = "red",
    hasCheckbox = true,
    checked = false,
    onCheck,
    border,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "code",
    "label",
    "subLabel",
    "subLabelColor",
    "hasCheckbox",
    "checked",
    "onCheck",
    "border",
    "className",
    "classNames"
  ]);
  return /* @__PURE__ */ jsxs14(
    "div",
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        "cc-code-table__row",
        border && `cc-code-table__row--border-${border}`,
        className,
        classNames == null ? void 0 : classNames.row
      )
    }, props), {
      children: [
        code !== void 0 && /* @__PURE__ */ jsx18("span", { className: cn("cc-code-table__code", classNames == null ? void 0 : classNames.code), children: code }),
        /* @__PURE__ */ jsxs14("div", { className: cn("cc-code-table__label-area", classNames == null ? void 0 : classNames.labelArea), children: [
          /* @__PURE__ */ jsx18("span", { className: cn("cc-code-table__label", classNames == null ? void 0 : classNames.label), children: label }),
          subLabel && /* @__PURE__ */ jsx18(
            "span",
            {
              className: cn(
                "cc-code-table__sub-label",
                `cc-code-table__sub-label--${subLabelColor}`,
                classNames == null ? void 0 : classNames.subLabel
              ),
              children: subLabel
            }
          )
        ] }),
        hasCheckbox && /* @__PURE__ */ jsx18(
          "button",
          {
            type: "button",
            className: cn(
              "cc-code-table__checkbox",
              checked && "cc-code-table__checkbox--checked",
              classNames == null ? void 0 : classNames.checkbox
            ),
            onClick: () => onCheck == null ? void 0 : onCheck(!checked),
            "aria-checked": checked,
            role: "checkbox",
            children: checked && /* @__PURE__ */ jsx18("span", { className: cn("cc-code-table__check-mark", classNames == null ? void 0 : classNames.checkMark), children: "\xD7" })
          }
        )
      ]
    })
  );
});
CodeTableRow.displayName = "CodeTableRow";

// src/lib/components/Button/Button.tsx
import { forwardRef as forwardRef19 } from "react";
import { jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
var Button = forwardRef19((_a, ref) => {
  var _b = _a, {
    children,
    variant: variant2 = "primary",
    size = "md",
    loading = false,
    disabled = false,
    iconLeft,
    iconRight,
    fullWidth = false,
    className,
    classNames,
    type = "button"
  } = _b, props = __objRest(_b, [
    "children",
    "variant",
    "size",
    "loading",
    "disabled",
    "iconLeft",
    "iconRight",
    "fullWidth",
    "className",
    "classNames",
    "type"
  ]);
  const isDisabled = disabled || loading;
  const rootClasses = cn(
    "cc-button",
    `cc-button--variant-${variant2}`,
    `cc-button--size-${size}`,
    loading && "cc-button--loading",
    isDisabled && "cc-button--disabled",
    fullWidth && "cc-button--full-width",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsxs15(
    "button",
    __spreadProps(__spreadValues({
      ref,
      type,
      disabled: isDisabled,
      className: rootClasses,
      "aria-busy": loading
    }, props), {
      children: [
        loading && /* @__PURE__ */ jsx19("span", { className: "cc-button__spinner", "aria-hidden": "true", children: /* @__PURE__ */ jsxs15("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
          /* @__PURE__ */ jsx19("circle", { cx: "12", cy: "12", r: "10", opacity: "0.25" }),
          /* @__PURE__ */ jsx19("path", { d: "M12 2a10 10 0 0 1 10 10" })
        ] }) }),
        iconLeft && !loading && /* @__PURE__ */ jsx19("span", { className: cn("cc-button__icon", "cc-button__icon--left", classNames == null ? void 0 : classNames.icon), children: iconLeft }),
        children && /* @__PURE__ */ jsx19("span", { className: cn("cc-button__label", classNames == null ? void 0 : classNames.label), children }),
        iconRight && /* @__PURE__ */ jsx19("span", { className: cn("cc-button__icon", "cc-button__icon--right", classNames == null ? void 0 : classNames.icon), children: iconRight })
      ]
    })
  );
});
Button.displayName = "Button";

// src/lib/components/Input/Input.tsx
import { forwardRef as forwardRef20, useId as useId3 } from "react";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";
var Input = forwardRef20((_a, ref) => {
  var _b = _a, {
    variant: variant2 = "default",
    size = "md",
    iconLeft,
    iconRight,
    error = false,
    fullWidth = false,
    disabled = false,
    className,
    classNames,
    id: providedId
  } = _b, props = __objRest(_b, [
    "variant",
    "size",
    "iconLeft",
    "iconRight",
    "error",
    "fullWidth",
    "disabled",
    "className",
    "classNames",
    "id"
  ]);
  const generatedId = useId3();
  const id = providedId || generatedId;
  const rootClasses = cn(
    "cc-input",
    `cc-input--variant-${variant2}`,
    `cc-input--size-${size}`,
    error && "cc-input--error",
    disabled && "cc-input--disabled",
    fullWidth && "cc-input--full-width",
    !!iconLeft && "cc-input--has-icon-left",
    !!iconRight && "cc-input--has-icon-right",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsxs16("div", { className: rootClasses, children: [
    iconLeft && /* @__PURE__ */ jsx20("span", { className: cn("cc-input__icon", "cc-input__icon--left", classNames == null ? void 0 : classNames.iconLeft), children: iconLeft }),
    /* @__PURE__ */ jsx20(
      "input",
      __spreadValues({
        ref,
        id,
        disabled,
        "aria-invalid": error,
        className: cn("cc-input__field", classNames == null ? void 0 : classNames.input)
      }, props)
    ),
    iconRight && /* @__PURE__ */ jsx20("span", { className: cn("cc-input__icon", "cc-input__icon--right", classNames == null ? void 0 : classNames.iconRight), children: iconRight })
  ] });
});
Input.displayName = "Input";

// src/lib/components/Textarea/Textarea.tsx
import { forwardRef as forwardRef21, useId as useId4 } from "react";
import { jsx as jsx21 } from "react/jsx-runtime";
var Textarea = forwardRef21((_a, ref) => {
  var _b = _a, {
    variant: variant2 = "default",
    size = "md",
    error = false,
    fullWidth = false,
    resize = "vertical",
    disabled = false,
    className,
    classNames,
    id: providedId,
    rows = 4
  } = _b, props = __objRest(_b, [
    "variant",
    "size",
    "error",
    "fullWidth",
    "resize",
    "disabled",
    "className",
    "classNames",
    "id",
    "rows"
  ]);
  const generatedId = useId4();
  const id = providedId || generatedId;
  const rootClasses = cn(
    "cc-textarea",
    `cc-textarea--variant-${variant2}`,
    `cc-textarea--size-${size}`,
    `cc-textarea--resize-${resize}`,
    error && "cc-textarea--error",
    disabled && "cc-textarea--disabled",
    fullWidth && "cc-textarea--full-width",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsx21("div", { className: rootClasses, children: /* @__PURE__ */ jsx21(
    "textarea",
    __spreadValues({
      ref,
      id,
      rows,
      disabled,
      "aria-invalid": error,
      className: cn("cc-textarea__field", classNames == null ? void 0 : classNames.textarea)
    }, props)
  ) });
});
Textarea.displayName = "Textarea";

// src/lib/components/Select/Select.tsx
import { forwardRef as forwardRef22, useId as useId5 } from "react";
import { jsx as jsx22, jsxs as jsxs17 } from "react/jsx-runtime";
var Select = forwardRef22((_a, ref) => {
  var _b = _a, {
    options,
    placeholder,
    variant: variant2 = "default",
    size = "md",
    error = false,
    fullWidth = false,
    disabled = false,
    className,
    classNames,
    id: providedId
  } = _b, props = __objRest(_b, [
    "options",
    "placeholder",
    "variant",
    "size",
    "error",
    "fullWidth",
    "disabled",
    "className",
    "classNames",
    "id"
  ]);
  const generatedId = useId5();
  const id = providedId || generatedId;
  const rootClasses = cn(
    "cc-select",
    `cc-select--variant-${variant2}`,
    `cc-select--size-${size}`,
    error && "cc-select--error",
    disabled && "cc-select--disabled",
    fullWidth && "cc-select--full-width",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsxs17("div", { className: rootClasses, children: [
    /* @__PURE__ */ jsxs17(
      "select",
      __spreadProps(__spreadValues({
        ref,
        id,
        disabled,
        "aria-invalid": error,
        className: cn("cc-select__field", classNames == null ? void 0 : classNames.select)
      }, props), {
        children: [
          placeholder && /* @__PURE__ */ jsx22("option", { value: "", disabled: true, children: placeholder }),
          options.map((option) => /* @__PURE__ */ jsx22("option", { value: option.value, disabled: option.disabled, children: option.label }, option.value))
        ]
      })
    ),
    /* @__PURE__ */ jsx22("span", { className: cn("cc-select__icon", classNames == null ? void 0 : classNames.icon), "aria-hidden": "true", children: /* @__PURE__ */ jsx22("svg", { viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ jsx22("path", { d: "M4 6l4 4 4-4" }) }) })
  ] });
});
Select.displayName = "Select";

// src/lib/components/RadioGroup/RadioGroup.tsx
import React23, { forwardRef as forwardRef23, useId as useId6, createContext, useContext } from "react";
import { jsx as jsx23, jsxs as jsxs18 } from "react/jsx-runtime";
var RadioGroupContext = createContext(null);
var RadioGroup = forwardRef23((_a, ref) => {
  var _b = _a, {
    name: providedName,
    value,
    defaultValue,
    onChange,
    size = "md",
    orientation = "vertical",
    disabled = false,
    className,
    classNames,
    children
  } = _b, props = __objRest(_b, [
    "name",
    "value",
    "defaultValue",
    "onChange",
    "size",
    "orientation",
    "disabled",
    "className",
    "classNames",
    "children"
  ]);
  const generatedName = useId6();
  const name = providedName || generatedName;
  const [internalValue, setInternalValue] = React23.useState(defaultValue);
  const currentValue = value !== void 0 ? value : internalValue;
  const handleChange = (newValue) => {
    if (value === void 0) {
      setInternalValue(newValue);
    }
    onChange == null ? void 0 : onChange(newValue);
  };
  const rootClasses = cn(
    "cc-radio-group",
    `cc-radio-group--${orientation}`,
    disabled && "cc-radio-group--disabled",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsx23(RadioGroupContext.Provider, { value: { name, value: currentValue, onChange: handleChange, disabled, size }, children: /* @__PURE__ */ jsx23("div", __spreadProps(__spreadValues({ ref, role: "radiogroup", className: rootClasses }, props), { children })) });
});
RadioGroup.displayName = "RadioGroup";
var Radio = forwardRef23((_a, ref) => {
  var _b = _a, {
    value,
    label,
    labelPosition = "right",
    disabled: radioDisabled,
    className,
    classNames
  } = _b, props = __objRest(_b, [
    "value",
    "label",
    "labelPosition",
    "disabled",
    "className",
    "classNames"
  ]);
  const context = useContext(RadioGroupContext);
  const id = useId6();
  if (!context) {
    throw new Error("Radio must be used within a RadioGroup");
  }
  const { name, value: groupValue, onChange, disabled: groupDisabled, size } = context;
  const isDisabled = radioDisabled || groupDisabled;
  const isChecked = groupValue === value;
  const handleChange = () => {
    if (!isDisabled) {
      onChange == null ? void 0 : onChange(value);
    }
  };
  const rootClasses = cn(
    "cc-radio",
    `cc-radio--size-${size}`,
    labelPosition === "left" ? "cc-radio--label-left" : "cc-radio--label-right",
    isDisabled && "cc-radio--disabled",
    isChecked && "cc-radio--checked",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsxs18("label", { className: rootClasses, children: [
    /* @__PURE__ */ jsx23(
      "input",
      __spreadValues({
        ref,
        type: "radio",
        id,
        name,
        value,
        checked: isChecked,
        onChange: handleChange,
        disabled: isDisabled,
        className: cn("cc-radio__input", classNames == null ? void 0 : classNames.input)
      }, props)
    ),
    /* @__PURE__ */ jsx23("span", { className: cn("cc-radio__indicator", classNames == null ? void 0 : classNames.indicator), "aria-hidden": "true", children: /* @__PURE__ */ jsx23("span", { className: "cc-radio__dot" }) }),
    label && /* @__PURE__ */ jsx23("span", { className: cn("cc-radio__label", classNames == null ? void 0 : classNames.label), children: label })
  ] });
});
Radio.displayName = "Radio";

// src/lib/components/Switch/Switch.tsx
import { forwardRef as forwardRef24, useId as useId7 } from "react";
import { jsx as jsx24, jsxs as jsxs19 } from "react/jsx-runtime";
var Switch = forwardRef24((_a, ref) => {
  var _b = _a, {
    label,
    labelPosition = "right",
    size = "md",
    checked,
    defaultChecked,
    onChange,
    disabled = false,
    className,
    classNames,
    id: providedId
  } = _b, props = __objRest(_b, [
    "label",
    "labelPosition",
    "size",
    "checked",
    "defaultChecked",
    "onChange",
    "disabled",
    "className",
    "classNames",
    "id"
  ]);
  const generatedId = useId7();
  const id = providedId || generatedId;
  const handleChange = (event) => {
    onChange == null ? void 0 : onChange(event.target.checked, event);
  };
  const rootClasses = cn(
    "cc-switch",
    `cc-switch--size-${size}`,
    labelPosition === "left" ? "cc-switch--label-left" : "cc-switch--label-right",
    disabled && "cc-switch--disabled",
    className,
    classNames == null ? void 0 : classNames.root
  );
  return /* @__PURE__ */ jsxs19("label", { className: rootClasses, children: [
    /* @__PURE__ */ jsx24(
      "input",
      __spreadValues({
        ref,
        type: "checkbox",
        role: "switch",
        id,
        checked,
        defaultChecked,
        onChange: handleChange,
        disabled,
        className: cn("cc-switch__input", classNames == null ? void 0 : classNames.input)
      }, props)
    ),
    /* @__PURE__ */ jsx24("span", { className: cn("cc-switch__track", classNames == null ? void 0 : classNames.track), "aria-hidden": "true", children: /* @__PURE__ */ jsx24("span", { className: cn("cc-switch__thumb", classNames == null ? void 0 : classNames.thumb) }) }),
    label && /* @__PURE__ */ jsx24("span", { className: cn("cc-switch__label", classNames == null ? void 0 : classNames.label), children: label })
  ] });
});
Switch.displayName = "Switch";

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

// src/lib/theme/index.tsx
import { createContext as createContext2, useContext as useContext2, useMemo } from "react";
import { jsx as jsx25 } from "react/jsx-runtime";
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
function generateCSSVariables2(theme) {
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
var ThemeContext = createContext2({
  theme: defaultTheme,
  themeName: "default"
});
function ThemeProvider({ theme = "default", children }) {
  const value = useMemo(() => {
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
  const style = useMemo(() => getThemeStyles(value.theme), [value.theme]);
  return /* @__PURE__ */ jsx25(ThemeContext.Provider, { value, children: /* @__PURE__ */ jsx25("div", { className: "cc-root", style, children }) });
}
function useTheme() {
  return useContext2(ThemeContext);
}
function applyTheme(themeName) {
  return {
    "data-cc-theme": themeName
  };
}
function getThemeClass(themeName) {
  return `cc-theme-${themeName}`;
}
export {
  Button,
  Checkbox,
  CodeTable,
  CodeTableRow,
  CompactSection,
  DenseGrid,
  DenseGridCell,
  DirectionalArrow,
  FormField,
  FormGrid,
  FormGridItem,
  FormLayout,
  FormLayoutArea,
  FormSection,
  Input,
  LabeledInput,
  OptionRow,
  PatternedField,
  Radio,
  RadioGroup,
  SectionHeader,
  SectionTitle,
  Select,
  StrikethroughCell,
  SubHeader,
  Switch,
  Textarea,
  ThemeProvider,
  VintageTable,
  VintageTableCell,
  VintageTableHeader,
  VintageTableRow,
  YearBadge,
  applyTheme,
  bem,
  borderTokens,
  borders,
  ccClass,
  cn,
  colorTokens,
  colors,
  componentTokens,
  defaultTheme,
  effectTokens,
  generateCSSVariables2 as generateCSSVariables,
  generateCSSVariables as generateTokenCSSVariables,
  getThemeClass,
  getThemeStyles,
  mergeClasses,
  spacing,
  spacingTokens,
  themes,
  tokens,
  typography,
  typographyTokens,
  useTheme,
  variant,
  zIndexTokens
};
//# sourceMappingURL=index.mjs.map