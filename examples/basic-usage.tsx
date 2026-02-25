/**
 * Example: Basic Knockout Silkscreen Text
 * 
 * This example demonstrates how to use knockout silkscreen text
 * in a tscircuit PCB design.
 */

import {
  KnockoutSilkscreenText,
  SilkscreenPresets,
  withSilkscreenStyle,
} from "../src/index"

// Example 1: Simple knockout text
export function Example1_BasicKnockout() {
  return (
    <board width="20mm" height="20mm">
      <KnockoutSilkscreenText
        text="Hello World"
        isKnockout
        knockoutPadding="0.5mm"
        fontSize="1mm"
        pcbX={0}
        pcbY={0}
      />
    </board>
  )
}

// Example 2: Using presets
export function Example2_UsingPresets() {
  return (
    <board width="30mm" height="30mm">
      {/* Reference designator */}
      <KnockoutSilkscreenText
        text="R1"
        {...SilkscreenPresets.referenceDesignator}
        pcbX={-5}
        pcbY={5}
      />

      {/* Label */}
      <KnockoutSilkscreenText
        text="Power"
        {...SilkscreenPresets.label}
        pcbX={0}
        pcbY={0}
      />

      {/* Title */}
      <KnockoutSilkscreenText
        text="My Board"
        {...SilkscreenPresets.title}
        pcbX={0}
        pcbY={-10}
      />
    </board>
  )
}

// Example 3: Custom styled component
const CustomWarningText = withSilkscreenStyle({
  isKnockout: true,
  knockoutPadding: "0.5mm",
  fontSize: "1.2mm",
  font: "tscircuit2024",
})

export function Example3_CustomStyle() {
  return (
    <board width="25mm" height="25mm">
      <CustomWarningText
        text="HIGH VOLTAGE"
        pcbX={0}
        pcbY={0}
      />
    </board>
  )
}

// Example 4: Multiple alignments
export function Example4_Alignments() {
  return (
    <board width="30mm" height="30mm">
      <KnockoutSilkscreenText
        text="Top Left"
        anchorAlignment="top_left"
        pcbX={-10}
        pcbY={10}
        isKnockout
        knockoutPadding="0.3mm"
      />
      <KnockoutSilkscreenText
        text="Center"
        anchorAlignment="center"
        pcbX={0}
        pcbY={0}
        isKnockout
        knockoutPadding="0.3mm"
      />
      <KnockoutSilkscreenText
        text="Bottom Right"
        anchorAlignment="bottom_right"
        pcbX={10}
        pcbY={-10}
        isKnockout
        knockoutPadding="0.3mm"
      />
    </board>
  )
}

// Example 5: Asymmetric padding
export function Example5_AsymmetricPadding() {
  return (
    <board width="20mm" height="20mm">
      <KnockoutSilkscreenText
        text="Wide Horizontally"
        isKnockout
        knockoutPadding={{
          top: "0.2mm",
          right: "1mm",
          bottom: "0.2mm",
          left: "1mm",
        }}
        fontSize="0.8mm"
        pcbX={0}
        pcbY={5}
      />
      <KnockoutSilkscreenText
        text="Tall Vertically"
        isKnockout
        knockoutPadding={{
          top: "1mm",
          right: "0.2mm",
          bottom: "1mm",
          left: "0.2mm",
        }}
        fontSize="0.8mm"
        pcbX={0}
        pcbY={-5}
      />
    </board>
  )
}

// Example 6: Component labels
export function Example6_ComponentLabels() {
  return (
    <board width="40mm" height="40mm">
      {/* Simulated components */}
      <resistor name="R1" pcbX={-10} pcbY={10} />
      <resistor name="R2" pcbX={10} pcbY={10} />
      <capacitor name="C1" pcbX={-10} pcbY={-10} />
      <capacitor name="C2" pcbX={10} pcbY={-10} />

      {/* Labels with knockout */}
      <KnockoutSilkscreenText
        text="R1"
        {...SilkscreenPresets.referenceDesignator}
        pcbX={-10}
        pcbY={13}
      />
      <KnockoutSilkscreenText
        text="R2"
        {...SilkscreenPresets.referenceDesignator}
        pcbX={10}
        pcbY={13}
      />
      <KnockoutSilkscreenText
        text="C1"
        {...SilkscreenPresets.referenceDesignator}
        pcbX={-10}
        pcbY={-7}
      />
      <KnockoutSilkscreenText
        text="C2"
        {...SilkscreenPresets.referenceDesignator}
        pcbX={10}
        pcbY={-7}
      />

      {/* Board title */}
      <KnockoutSilkscreenText
        text="Component Demo"
        {...SilkscreenPresets.title}
        pcbX={0}
        pcbY={0}
      />
    </board>
  )
}

export default Example1_BasicKnockout
