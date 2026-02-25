/**
 * @tscircuit/knockout-silkscreen
 *
 * A library for creating knockout silkscreen text in tscircuit PCB designs.
 *
 * Knockout text removes the background silkscreen material around the text,
 * making it more readable when placed over copper pours or other silkscreen elements.
 *
 * @example
 * ```tsx
 * import {
 *   createKnockoutSilkscreenText,
 *   KnockoutSilkscreenText,
 *   SilkscreenPresets
 * } from '@tscircuit/knockout-silkscreen'
 *
 * // Using the component
 * export default () => (
 *   <board width="20mm" height="20mm">
 *     <KnockoutSilkscreenText
 *       text="Hello World"
 *       {...SilkscreenPresets.label}
 *       pcbX={0}
 *       pcbY={0}
 *     />
 *   </board>
 * )
 * ```
 *
 * @packageDocumentation
 */

// Types
export type {
  KnockoutSilkscreenProps,
  KnockoutPadding,
  AnchorAlignment,
  SilkscreenTextElement,
} from "./types"

// Core functionality
export {
  createKnockoutSilkscreenText,
  createMultipleKnockoutSilkscreenTexts,
  toSilkscreenTextJSX,
  validateSilkscreenTextElement,
} from "./knockout-silkscreen"

// React component and utilities
export {
  KnockoutSilkscreenText,
  withSilkscreenStyle,
  SilkscreenPresets,
} from "./component"
