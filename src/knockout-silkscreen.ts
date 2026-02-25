import type {
  KnockoutSilkscreenProps,
  SilkscreenTextElement,
  KnockoutPadding,
} from "./types"

/**
 * Creates a silkscreen text element with optional knockout functionality
 *
 * @param props - Configuration for the silkscreen text
 * @returns A silkscreen text element configuration object
 *
 * @example
 * ```typescript
 * const text = createKnockoutSilkscreenText({
 *   text: "Hello World",
 *   isKnockout: true,
 *   knockoutPadding: "0.5mm",
 *   fontSize: "1mm"
 * })
 * ```
 */
export function createKnockoutSilkscreenText(
  props: KnockoutSilkscreenProps,
): SilkscreenTextElement {
  const {
    text,
    isKnockout = false,
    knockoutPadding,
    fontSize,
    font,
    anchorAlignment = "center",
    pcbX,
    pcbY,
  } = props

  if (!text || text.trim() === "") {
    throw new Error("Silkscreen text cannot be empty")
  }

  const element: SilkscreenTextElement = {
    text: text.trim(),
    isKnockout,
    anchorAlignment,
  }

  if (knockoutPadding !== undefined) {
    element.knockoutPadding = normalizePadding(knockoutPadding)
  }

  if (fontSize !== undefined) {
    element.fontSize = fontSize
  }

  if (font !== undefined) {
    element.font = font
  }

  if (pcbX !== undefined) {
    element.pcbX = pcbX
  }

  if (pcbY !== undefined) {
    element.pcbY = pcbY
  }

  return element
}

/**
 * Normalizes padding values into a consistent format
 */
function normalizePadding(padding: KnockoutPadding): KnockoutPadding {
  if (typeof padding === "number" || typeof padding === "string") {
    return padding
  }

  // If it's an object with padding sides, ensure all sides are present
  const normalized: Record<string, string | number> = {}
  const sides = ["top", "right", "bottom", "left"] as const

  for (const side of sides) {
    const value = padding[side]
    if (value !== undefined) {
      normalized[side] = value
    }
  }

  return normalized as KnockoutPadding
}

/**
 * Converts a silkscreen text element to JSX/TSX format for use in tscircuit
 *
 * @param element - The silkscreen text element
 * @returns JSX string representation
 *
 * @example
 * ```typescript
 * const element = createKnockoutSilkscreenText({
 *   text: "KNOCKOUT",
 *   isKnockout: true,
 *   fontSize: "1.5mm"
 * })
 * const jsx = toSilkscreenTextJSX(element)
 * // Returns: <silkscreentext text="KNOCKOUT" isKnockout fontSize="1.5mm" />
 * ```
 */
export function toSilkscreenTextJSX(element: SilkscreenTextElement): string {
  const attrs: string[] = [`text="${element.text}"`]

  if (element.isKnockout) {
    attrs.push("isKnockout")
  }

  if (element.fontSize !== undefined) {
    attrs.push(`fontSize="${element.fontSize}"`)
  }

  if (element.font !== undefined) {
    attrs.push(`font="${element.font}"`)
  }

  if (element.anchorAlignment && element.anchorAlignment !== "center") {
    attrs.push(`anchorAlignment="${element.anchorAlignment}"`)
  }

  if (element.pcbX !== undefined) {
    attrs.push(`pcbX={${element.pcbX}}`)
  }

  if (element.pcbY !== undefined) {
    attrs.push(`pcbY={${element.pcbY}}`)
  }

  if (element.knockoutPadding !== undefined) {
    const paddingStr = formatPadding(element.knockoutPadding)
    attrs.push(`knockoutPadding={${paddingStr}}`)
  }

  return `<silkscreentext ${attrs.join(" ")} />`
}

/**
 * Formats padding value for JSX output
 */
function formatPadding(padding: KnockoutPadding): string {
  if (typeof padding === "string" || typeof padding === "number") {
    return `"${padding}"`
  }

  const parts: string[] = []
  if (padding.top !== undefined) parts.push(`top: "${padding.top}"`)
  if (padding.right !== undefined) parts.push(`right: "${padding.right}"`)
  if (padding.bottom !== undefined) parts.push(`bottom: "${padding.bottom}"`)
  if (padding.left !== undefined) parts.push(`left: "${padding.left}"`)

  return `{ ${parts.join(", ")} }`
}

/**
 * Creates multiple silkscreen text elements with knockout support
 * Useful for adding labels, reference designators, or other markings
 *
 * @param texts - Array of text configurations
 * @returns Array of silkscreen text elements
 */
export function createMultipleKnockoutSilkscreenTexts(
  texts: Array<KnockoutSilkscreenProps>,
): SilkscreenTextElement[] {
  return texts.map((config, index) => {
    const element = createKnockoutSilkscreenText(config)
    element.id = `silkscreen-text-${index}`
    return element
  })
}

/**
 * Validates a silkscreen text element configuration
 *
 * @param element - The element to validate
 * @returns Validation result with success flag and any errors
 */
export function validateSilkscreenTextElement(
  element: SilkscreenTextElement,
): { success: boolean; errors: string[] } {
  const errors: string[] = []

  if (!element.text || element.text.trim() === "") {
    errors.push("Text is required")
  }

  if (element.isKnockout && element.knockoutPadding === undefined) {
    // Warning only - knockout padding is optional
    console.warn(
      "Knockout text without padding may not render as expected. Consider adding knockoutPadding.",
    )
  }

  if (element.fontSize !== undefined) {
    const fontSize = element.fontSize
    if (typeof fontSize === "number" && fontSize <= 0) {
      errors.push("Font size must be positive")
    }
    if (typeof fontSize === "string" && !fontSize.match(/^(\d+\.?\d*|\.\d+)(mm|mil|px)?$/)) {
      errors.push("Font size must be a number or string with units (e.g., '1mm', '40mil')")
    }
  }

  return {
    success: errors.length === 0,
    errors,
  }
}
