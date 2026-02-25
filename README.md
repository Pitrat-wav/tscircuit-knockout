# @tscircuit/knockout-silkscreen

Support for **knockout silkscreen text** in tscircuit PCB designs.

## What is Knockout Silkscreen Text?

Knockout text is a PCB design feature where text **removes** (knocks out) the background silkscreen material instead of adding to it. This creates readable text by creating contrast with the underlying layer, making it ideal for:

- Placing text over copper pours
- Adding labels on filled regions
- Creating high-contrast markings
- Improving text readability on complex boards

## Installation

```bash
npm install @tscircuit/knockout-silkscreen
```

## Quick Start

### Basic Usage

```tsx
import { KnockoutSilkscreenText } from '@tscircuit/knockout-silkscreen'

export default () => (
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
```

### Using Presets

```tsx
import { KnockoutSilkscreenText, SilkscreenPresets } from '@tscircuit/knockout-silkscreen'

export default () => (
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
      text="Power Input"
      {...SilkscreenPresets.label}
      pcbX={0}
      pcbY={0}
    />
    
    {/* Board title */}
    <KnockoutSilkscreenText
      text="My PCB Design"
      {...SilkscreenPresets.title}
      pcbX={0}
      pcbY={-10}
    />
  </board>
)
```

### Using the Functional API

```tsx
import { createKnockoutSilkscreenText, toSilkscreenTextJSX } from '@tscircuit/knockout-silkscreen'

// Create a silkscreen text element
const element = createKnockoutSilkscreenText({
  text: "KNOCKOUT",
  isKnockout: true,
  knockoutPadding: "0.5mm",
  fontSize: "1.5mm",
  pcbX: 0,
  pcbY: 0,
})

// Convert to JSX for use in your circuit
const jsx = toSilkscreenTextJSX(element)
// Returns: <silkscreentext text="KNOCKOUT" isKnockout fontSize="1.5mm" pcbX={0} pcbY={0} knockoutPadding={"0.5mm"} />
```

### Creating Custom Styles

```tsx
import { withSilkscreenStyle, KnockoutSilkscreenText } from '@tscircuit/knockout-silkscreen'

// Create a custom styled text component
const CustomLabel = withSilkscreenStyle({
  isKnockout: true,
  knockoutPadding: "0.4mm",
  fontSize: "0.9mm",
  font: "tscircuit2024",
})

export default () => (
  <board width="20mm" height="20mm">
    <CustomLabel text="Custom" pcbX={0} pcbY={0} />
  </board>
)
```

## API Reference

### `KnockoutSilkscreenText` Component

React component for rendering knockout silkscreen text.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | **required** | The text to display |
| `isKnockout` | `boolean` | `false` | Enable knockout mode |
| `knockoutPadding` | `string \| number \| object` | - | Padding around text (e.g., `"0.5mm"`) |
| `fontSize` | `string \| number` | - | Font size (e.g., `"1mm"`, `40`) |
| `font` | `string` | - | Font family (e.g., `"tscircuit2024"`) |
| `anchorAlignment` | `string` | `"center"` | Text alignment anchor |
| `pcbX` | `number` | - | X position on PCB |
| `pcbY` | `number` | - | Y position on PCB |

### `SilkscreenPresets`

Pre-configured styles for common use cases:

- **`referenceDesignator`** - Small text for component labels (R1, C5, etc.)
- **`label`** - Medium text for general labels
- **`title`** - Large text for board titles
- **`warning`** - Prominent text for warnings

### `createKnockoutSilkscreenText(props)`

Functional API to create silkscreen text element configuration.

### `toSilkscreenTextJSX(element)`

Convert an element configuration to JSX string format.

### `validateSilkscreenTextElement(element)`

Validate a silkscreen text element configuration.

## Examples

### Multiple Labels

```tsx
import { createMultipleKnockoutSilkscreenTexts } from '@tscircuit/knockout-silkscreen'

const labels = createMultipleKnockoutSilkscreenTexts([
  { text: "GND", isKnockout: true, pcbX: -10, pcbY: 0 },
  { text: "VCC", isKnockout: true, pcbX: -5, pcbY: 0 },
  { text: "OUT", isKnockout: true, pcbX: 0, pcbY: 0 },
  { text: "IN", isKnockout: true, pcbX: 5, pcbY: 0 },
])
```

### Text with Different Alignments

```tsx
import { KnockoutSilkscreenText } from '@tscircuit/knockout-silkscreen'

export default () => (
  <board width="30mm" height="30mm">
    <KnockoutSilkscreenText
      text="Top Left"
      anchorAlignment="top_left"
      pcbX={-10}
      pcbY={10}
      isKnockout
    />
    <KnockoutSilkscreenText
      text="Center"
      anchorAlignment="center"
      pcbX={0}
      pcbY={0}
      isKnockout
    />
    <KnockoutSilkscreenText
      text="Bottom Right"
      anchorAlignment="bottom_right"
      pcbX={10}
      pcbY={-10}
      isKnockout
    />
  </board>
)
```

### Custom Padding Per Side

```tsx
<KnockoutSilkscreenText
  text="Asymmetric Padding"
  isKnockout
  knockoutPadding={{
    top: "0.2mm",
    right: "0.5mm",
    bottom: "0.2mm",
    left: "0.5mm",
  }}
  fontSize="1mm"
/>
```

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Build the library
npm run build

# Watch mode for development
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint
```

## License

MIT

## Contributing

Contributions are welcome! This library is designed to complement the tscircuit ecosystem. Please feel free to submit issues and pull requests.

## Related Projects

- [tscircuit](https://tscircuit.com) - TypeScript-first circuit design
- [tscircuit/docs](https://docs.tscircuit.com) - Official documentation
- [@tscircuit/core](https://github.com/tscircuit/tscircuit) - Core library
