import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import {
  createKnockoutSilkscreenText,
  toSilkscreenTextJSX,
  createMultipleKnockoutSilkscreenTexts,
  validateSilkscreenTextElement,
} from "../knockout-silkscreen"

describe("createKnockoutSilkscreenText", () => {
  it("should create a basic silkscreen text element", () => {
    const element = createKnockoutSilkscreenText({
      text: "Hello World",
    })

    expect(element.text).toBe("Hello World")
    expect(element.isKnockout).toBe(false)
    expect(element.anchorAlignment).toBe("center")
  })

  it("should create a knockout silkscreen text element", () => {
    const element = createKnockoutSilkscreenText({
      text: "KNOCKOUT",
      isKnockout: true,
      knockoutPadding: "0.5mm",
    })

    expect(element.text).toBe("KNOCKOUT")
    expect(element.isKnockout).toBe(true)
    expect(element.knockoutPadding).toBe("0.5mm")
  })

  it("should handle all configuration options", () => {
    const element = createKnockoutSilkscreenText({
      text: "Test",
      isKnockout: true,
      knockoutPadding: { top: "0.3mm", right: "0.5mm", bottom: "0.3mm", left: "0.5mm" },
      fontSize: "1mm",
      font: "tscircuit2024",
      anchorAlignment: "top_left",
      pcbX: 5,
      pcbY: -3,
    })

    expect(element.text).toBe("Test")
    expect(element.isKnockout).toBe(true)
    expect(element.knockoutPadding).toEqual({
      top: "0.3mm",
      right: "0.5mm",
      bottom: "0.3mm",
      left: "0.5mm",
    })
    expect(element.fontSize).toBe("1mm")
    expect(element.font).toBe("tscircuit2024")
    expect(element.anchorAlignment).toBe("top_left")
    expect(element.pcbX).toBe(5)
    expect(element.pcbY).toBe(-3)
  })

  it("should trim whitespace from text", () => {
    const element = createKnockoutSilkscreenText({
      text: "  Trimmed Text  ",
    })

    expect(element.text).toBe("Trimmed Text")
  })

  it("should throw an error for empty text", () => {
    expect(() => createKnockoutSilkscreenText({ text: "" })).toThrow(
      "Silkscreen text cannot be empty",
    )
  })

  it("should throw an error for whitespace-only text", () => {
    expect(() => createKnockoutSilkscreenText({ text: "   " })).toThrow(
      "Silkscreen text cannot be empty",
    )
  })

  it("should handle numeric font size", () => {
    const element = createKnockoutSilkscreenText({
      text: "Numeric Size",
      fontSize: 1.5,
    })

    expect(element.fontSize).toBe(1.5)
  })

  it("should handle string font size with units", () => {
    const element = createKnockoutSilkscreenText({
      text: "String Size",
      fontSize: "40mil",
    })

    expect(element.fontSize).toBe("40mil")
  })

  it("should default anchorAlignment to center", () => {
    const element = createKnockoutSilkscreenText({
      text: "Default Alignment",
    })

    expect(element.anchorAlignment).toBe("center")
  })

  it("should not include optional properties when not specified", () => {
    const element = createKnockoutSilkscreenText({
      text: "Minimal",
    })

    expect(element.knockoutPadding).toBeUndefined()
    expect(element.fontSize).toBeUndefined()
    expect(element.font).toBeUndefined()
    expect(element.pcbX).toBeUndefined()
    expect(element.pcbY).toBeUndefined()
  })
})

describe("toSilkscreenTextJSX", () => {
  it("should convert basic element to JSX", () => {
    const element = createKnockoutSilkscreenText({
      text: "Hello",
    })

    const jsx = toSilkscreenTextJSX(element)
    expect(jsx).toBe('<silkscreentext text="Hello" />')
  })

  it("should convert knockout element to JSX", () => {
    const element = createKnockoutSilkscreenText({
      text: "Knockout",
      isKnockout: true,
      knockoutPadding: "0.5mm",
      fontSize: "1mm",
    })

    const jsx = toSilkscreenTextJSX(element)
    expect(jsx).toContain('<silkscreentext text="Knockout"')
    expect(jsx).toContain("isKnockout")
    expect(jsx).toContain('knockoutPadding={"0.5mm"}')
    expect(jsx).toContain('fontSize="1mm"')
  })

  it("should include position attributes", () => {
    const element = createKnockoutSilkscreenText({
      text: "Positioned",
      pcbX: 10,
      pcbY: -5,
    })

    const jsx = toSilkscreenTextJSX(element)
    expect(jsx).toContain("pcbX={10}")
    expect(jsx).toContain("pcbY={-5}")
  })

  it("should include anchorAlignment when not center", () => {
    const element = createKnockoutSilkscreenText({
      text: "Aligned",
      anchorAlignment: "top_right",
    })

    const jsx = toSilkscreenTextJSX(element)
    expect(jsx).toContain('anchorAlignment="top_right"')
  })

  it("should not include anchorAlignment when center (default)", () => {
    const element = createKnockoutSilkscreenText({
      text: "Center",
      anchorAlignment: "center",
    })

    const jsx = toSilkscreenTextJSX(element)
    expect(jsx).not.toContain("anchorAlignment")
  })

  it("should handle object padding", () => {
    const element = createKnockoutSilkscreenText({
      text: "Object Padding",
      isKnockout: true,
      knockoutPadding: { top: "0.2mm", right: "0.4mm" },
    })

    const jsx = toSilkscreenTextJSX(element)
    expect(jsx).toContain('knockoutPadding={{ top: "0.2mm", right: "0.4mm" }}')
  })
})

describe("createMultipleKnockoutSilkscreenTexts", () => {
  it("should create multiple elements with unique IDs", () => {
    const texts = [
      { text: "First", isKnockout: true },
      { text: "Second", fontSize: "1mm" },
      { text: "Third", pcbX: 5 },
    ]

    const elements = createMultipleKnockoutSilkscreenTexts(texts)

    expect(elements).toHaveLength(3)
    expect(elements[0].id).toBe("silkscreen-text-0")
    expect(elements[1].id).toBe("silkscreen-text-1")
    expect(elements[2].id).toBe("silkscreen-text-2")
  })

  it("should preserve individual configurations", () => {
    const texts = [
      { text: "A", isKnockout: true, knockoutPadding: "0.3mm" },
      { text: "B", fontSize: "2mm" },
    ]

    const elements = createMultipleKnockoutSilkscreenTexts(texts)

    expect(elements[0].isKnockout).toBe(true)
    expect(elements[0].knockoutPadding).toBe("0.3mm")
    expect(elements[1].fontSize).toBe("2mm")
  })

  it("should handle empty array", () => {
    const elements = createMultipleKnockoutSilkscreenTexts([])
    expect(elements).toHaveLength(0)
  })
})

describe("validateSilkscreenTextElement", () => {
  let consoleWarnSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    consoleWarnSpy = vi.spyOn(console, "warn").mockImplementation(() => {}) as ReturnType<typeof vi.spyOn>
  })

  afterEach(() => {
    consoleWarnSpy.mockRestore()
  })

  it("should validate a correct element", () => {
    const element = createKnockoutSilkscreenText({
      text: "Valid",
      fontSize: "1mm",
    })

    const result = validateSilkscreenTextElement(element)
    expect(result.success).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  it("should fail validation for empty text", () => {
    // Create a valid element first, then manually set empty text
    const element = createKnockoutSilkscreenText({ text: "Valid" })
    element.text = ""

    const result = validateSilkscreenTextElement(element)
    expect(result.success).toBe(false)
    expect(result.errors).toContain("Text is required")
  })

  it("should warn for knockout text without padding", () => {
    const element = createKnockoutSilkscreenText({
      text: "No Padding",
      isKnockout: true,
    })

    validateSilkscreenTextElement(element)
    expect(consoleWarnSpy).toHaveBeenCalledWith(
      expect.stringContaining("Knockout text without padding"),
    )
  })

  it("should fail validation for negative numeric font size", () => {
    const element = createKnockoutSilkscreenText({
      text: "Negative Size",
      fontSize: -1,
    })

    const result = validateSilkscreenTextElement(element)
    expect(result.success).toBe(false)
    expect(result.errors).toContain("Font size must be positive")
  })

  it("should fail validation for invalid font size string", () => {
    const element = createKnockoutSilkscreenText({
      text: "Invalid Size",
      fontSize: "invalid",
    })

    const result = validateSilkscreenTextElement(element)
    expect(result.success).toBe(false)
    expect(result.errors[0]).toMatch(/Font size must be a number or string with units/)
  })

  it("should accept valid font size strings with units", () => {
    const validSizes = ["1mm", "40mil", "0.5mm", "100px", "2.5mm"]

    for (const size of validSizes) {
      const element = createKnockoutSilkscreenText({
        text: "Valid Size",
        fontSize: size,
      })

      const result = validateSilkscreenTextElement(element)
      expect(result.success).toBe(true)
    }
  })
})
