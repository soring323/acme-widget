# Acme Widget Co - Shopping Basket

A proof of concept shopping basket implementation for Acme Widget Co, built with React and TypeScript.

## Features

- **Product Catalogue**: Three widget products (Red, Green, Blue)
- **Dynamic Pricing**: Tiered delivery costs based on order value
- **Special Offers**: "Buy one red widget, get the second half price" promotion
- **Real-time Totals**: Instant calculation of subtotal, discounts, delivery, and total

## Products

| Product      | Code | Price  |
| ------------ | ---- | ------ |
| Red Widget   | R01  | $32.95 |
| Green Widget | G01  | $24.95 |
| Blue Widget  | B01  | $7.95  |

## Delivery Rules

| Order Value  | Delivery Cost |
| ------------ | ------------- |
| Under $50    | $4.95         |
| $50 - $89.99 | $2.95         |
| $90+         | FREE          |

## Special Offers

- **Red Widget Deal**: Buy one red widget, get the second half price

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install --legacy-peer-deps
```

> **Note**: The `--legacy-peer-deps` flag is required due to Storybook 7's peer dependency on React 18, while this project uses React 19.

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Testing

```bash
# Unit tests
npm test

# E2E tests (requires Playwright browsers)
npm run test:e2e

# Install Playwright browsers (first time only)
npx playwright install chromium
```

### Storybook

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to view component documentation.

### Build

```bash
npm run build
```

## Architecture

### Core Library (`src/lib/`)

The basket logic is implemented as a standalone TypeScript library:

- **`Basket.ts`** - Main basket class with `add()`, `remove()`, `clear()`, and `total()` methods
- **`catalogue.ts`** - Product definitions
- **`deliveryRules.ts`** - Tiered delivery cost calculation
- **`offers.ts`** - Extensible offer system (currently: buy-one-get-second-half-price)
- **`types.ts`** - TypeScript interfaces

### React UI (`src/components/`)

- **`ProductCard.tsx`** - Individual product display with add/remove controls
- **`BasketSummary.tsx`** - Order summary with breakdown of costs

### State Management (`src/hooks/`)

- **`useBasket.ts`** - React hook wrapping the Basket class

## Example Totals

These test cases are verified by the unit tests:

| Products                | Total  |
| ----------------------- | ------ |
| B01, G01                | $37.85 |
| R01, R01                | $54.37 |
| R01, G01                | $60.85 |
| B01, B01, R01, R01, R01 | $98.27 |

## Assumptions

1. **Rounding**: Prices are rounded to 2 decimal places using standard rounding (half up)
2. **Offer Application**: The "half price" discount is calculated per pair of red widgets and rounded to the nearest cent
3. **Delivery Threshold**: Delivery cost is determined by the subtotal AFTER discounts are applied
4. **Multiple Offers**: The system is designed to support multiple offers, though only one is currently implemented

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Vitest** - Unit testing
- **Playwright** - E2E testing
- **Storybook** - Component documentation
