import { describe, it, expect } from "vitest"
import {
  KnockoutSilkscreenText,
  withSilkscreenStyle,
  SilkscreenPresets,
} from "../component"

describe("KnockoutSilkscreenText", () => {
  it("should create a component with correct type", () => {
    const component = KnockoutSilkscreenText({
      text: "Test",
      isKnockout: true,
    })

    expect(component.type).toBe("silkscreentext")
    expect(component.props.text).toBe("Test")
    expect(component.props.isKnockout).toBe(true)
  })

  it("should pass all props to the element", () => {
    const component = KnockoutSilkscreenText({
      text: "Component Test",
      isKnockout: true,
      knockoutPadding: "0.5mm",
      fontSize: "1mm",
      pcbX: 5,
      pcbY: 10,
    })

    expect(component.props.text).toBe("Component Test")
    expect(component.props.isKnockout).toBe(true)
    expect(component.props.knockoutPadding).toBe("0.5mm")
    expect(component.props.fontSize).toBe("1mm")
    expect(component.props.pcbX).toBe(5)
    expect(component.props.pcbY).toBe(10)
  })
})

describe("withSilkscreenStyle", () => {
  it("should create a component with default styles", () => {
    const StyledText = withSilkscreenStyle({
      isKnockout: true,
      knockoutPadding: "0.3mm",
      fontSize: "0.8mm",
    })

    const component = StyledText({
      text: "Styled",
      pcbX: 5,
    })

    expect(component.props.isKnockout).toBe(true)
    expect(component.props.knockoutPadding).toBe("0.3mm")
    expect(component.props.fontSize).toBe("0.8mm")
    expect(component.props.pcbX).toBe(5)
  })

  it("should allow overriding default styles", () => {
    const StyledText = withSilkscreenStyle({
      isKnockout: true,
      fontSize: "0.8mm",
    })

    const component = StyledText({
      text: "Overridden",
      fontSize: "1.5mm", // Override the default
    })

    expect(component.props.fontSize).toBe("1.5mm")
    expect(component.props.isKnockout).toBe(true)
  })

  it("should merge props correctly", () => {
    const StyledText = withSilkscreenStyle({
      isKnockout: true,
      knockoutPadding: "0.2mm",
    })

    const component = StyledText({
      text: "Merged",
      pcbX: 10,
      pcbY: 20,
    })

    expect(component.props.isKnockout).toBe(true)
    expect(component.props.knockoutPadding).toBe("0.2mm")
    expect(component.props.pcbX).toBe(10)
    expect(component.props.pcbY).toBe(20)
  })
})

describe("SilkscreenPresets", () => {
  it("should have referenceDesignator preset", () => {
    expect(SilkscreenPresets.referenceDesignator).toEqual({
      isKnockout: true,
      knockoutPadding: "0.2mm",
      fontSize: "0.5mm",
    })
  })

  it("should have label preset", () => {
    expect(SilkscreenPresets.label).toEqual({
      isKnockout: true,
      knockoutPadding: "0.3mm",
      fontSize: "0.8mm",
    })
  })

  it("should have title preset", () => {
    expect(SilkscreenPresets.title).toEqual({
      isKnockout: true,
      knockoutPadding: "0.5mm",
      fontSize: "1.5mm",
    })
  })

  it("should have warning preset", () => {
    expect(SilkscreenPresets.warning).toEqual({
      isKnockout: true,
      knockoutPadding: "0.5mm",
      fontSize: "1mm",
    })
  })

  it("should work with KnockoutSilkscreenText", () => {
    const component = KnockoutSilkscreenText({
      text: "R1",
      ...SilkscreenPresets.referenceDesignator,
    })

    expect(component.props.isKnockout).toBe(true)
    expect(component.props.knockoutPadding).toBe("0.2mm")
    expect(component.props.fontSize).toBe("0.5mm")
  })
})
