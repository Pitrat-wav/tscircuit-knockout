/**
 * Properties for configuring knockout silkscreen text
 */
export interface KnockoutSilkscreenProps {
  /**
   * The text to display on the silkscreen layer
   */
  text: string

  /**
   * Enable knockout mode - removes background silkscreen material around text
   * @default false
   */
  isKnockout?: boolean

  /**
   * Padding around the text when knockout mode is enabled
   * Can be a single value for all sides or specific values per side
   */
  knockoutPadding?: KnockoutPadding

  /**
   * Font size for the silkscreen text
   */
  fontSize?: string | number

  /**
   * Font family/type (e.g., "tscircuit2024")
   */
  font?: string

  /**
   * Text alignment anchor
   * @default "center"
   */
  anchorAlignment?: AnchorAlignment

  /**
   * X position on the PCB
   */
  pcbX?: number

  /**
   * Y position on the PCB
   */
  pcbY?: number
}

/**
 * Padding configuration for knockout text
 */
export type KnockoutPadding =
  | string
  | number
  | {
      top?: string | number
      right?: string | number
      bottom?: string | number
      left?: string | number
    }

/**
 * Text alignment options
 */
export type AnchorAlignment =
  | "center"
  | "top_left"
  | "top_right"
  | "bottom_left"
  | "bottom_right"

/**
 * Complete silkscreen text element configuration
 */
export interface SilkscreenTextElement extends KnockoutSilkscreenProps {
  /**
   * Unique identifier for the element
   */
  id?: string

  /**
   * Layer name (e.g., "top", "bottom")
   * @default "top"
   */
  layer?: string
}
