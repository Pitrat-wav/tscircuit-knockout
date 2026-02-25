import type { KnockoutSilkscreenProps } from "./types"
import { createKnockoutSilkscreenText } from "./knockout-silkscreen"

/**
 * React component for rendering knockout silkscreen text in tscircuit
 *
 * This component wraps the tscircuit <silkscreentext> element and provides
 * a convenient API for creating knockout text with proper padding.
 *
 * @example
 * ```tsx
 * import { KnockoutSilkscreenText } from '@tscircuit/knockout-silkscreen'
 *
 * export default () => (
 *   <board width="20mm" height="20mm">
 *     <KnockoutSilkscreenText
 *       text="Hello World"
 *       isKnockout
 *       knockoutPadding="0.5mm"
 *       fontSize="1mm"
 *       pcbX={0}
 *       pcbY={0}
 *     />
 *   </board>
 * )
 * ```
 */
export function KnockoutSilkscreenText(props: KnockoutSilkscreenProps) {
  const element = createKnockoutSilkscreenText(props)

  // In a real tscircuit environment, this would render the actual component
  // For now, we return the configuration that can be used to render it
  return {
    type: "silkscreentext",
    props: element,
  }
}

/**
 * Higher-order component for creating silkscreen text with preset styles
 *
 * @example
 * ```tsx
 * const LabelText = withSilkscreenStyle({
 *   isKnockout: true,
 *   knockoutPadding: "0.3mm",
 *   fontSize: "0.8mm"
 * })
 *
 * // Use with custom text
 * <LabelText text="R1" pcbX={5} pcbY={5} />
 * ```
 */
export function withSilkscreenStyle(defaultProps: Partial<KnockoutSilkscreenProps>) {
  return function SilkscreenTextWithStyle(props: KnockoutSilkscreenProps) {
    const mergedProps: KnockoutSilkscreenProps = {
      ...defaultProps,
      ...props,
    }
    return KnockoutSilkscreenText(mergedProps)
  }
}

/**
 * Preset configurations for common silkscreen text use cases
 */
export const SilkscreenPresets = {
  /**
   * Reference designator style - small knockout text for component labels
   */
  referenceDesignator: {
    isKnockout: true,
    knockoutPadding: "0.2mm",
    fontSize: "0.5mm",
  } as const,

  /**
   * Label style - medium knockout text for general labels
   */
  label: {
    isKnockout: true,
    knockoutPadding: "0.3mm",
    fontSize: "0.8mm",
  } as const,

  /**
   * Title style - large knockout text for board titles
   */
  title: {
    isKnockout: true,
    knockoutPadding: "0.5mm",
    fontSize: "1.5mm",
  } as const,

  /**
   * Warning style - prominent knockout text for warnings
   */
  warning: {
    isKnockout: true,
    knockoutPadding: "0.5mm",
    fontSize: "1mm",
  } as const,
} as const
