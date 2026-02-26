# Moroccan ERP Design System

## Overview

A blended design system combining the best elements from Leapfrog, Vyaguta, and Sypher interfaces to create a modern, professional ERP for Moroccan businesses.

---

## Colors

### Primary Palette

| Name | Hex | Usage |
|------|-----|-------|
| **Primary Green** | `#10B981` | CTAs, success states, active elements |
| **Primary Green Dark** | `#059669` | Hover states, emphasis |
| **Primary Blue** | `#3B82F6` | Links, navigation, highlights |
| **Primary Blue Dark** | `#2563EB` | Hover states |

### Neutral Palette

| Name | Hex | Usage |
|------|-----|-------|
| **White** | `#FFFFFF` | Card backgrounds, inputs |
| **Gray 50** | `#F9FAFB` | Page background |
| **Gray 100** | `#F3F4F6` | Section backgrounds, hover |
| **Gray 200** | `#E5E7EB` | Borders, dividers |
| **Gray 300** | `#D1D5DB` | Disabled states |
| **Gray 400** | `#9CA3AF` | Placeholder text |
| **Gray 500** | `#6B7280` | Secondary text |
| **Gray 600** | `#4B5563` | Body text |
| **Gray 700** | `#374151` | Headings |
| **Gray 900** | `#111827` | Primary text |

### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Success** | `#10B981` | Positive metrics, completed |
| **Warning** | `#F59E0B` | Alerts, pending states |
| **Error** | `#EF4444` | Errors, negative values |
| **Info** | `#3B82F6` | Information, tips |

### Category Colors (for modules)

| Module | Hex | Light Hex |
|--------|-----|-----------|
| Accounting | `#8B5CF6` (Purple) | `#EDE9FE` |
| Sales | `#10B981` (Green) | `#D1FAE5` |
| Purchases | `#F59E0B` (Yellow) | `#FEF3C7` |
| Inventory | `#3B82F6` (Blue) | `#DBEAFE` |
| Payroll | `#EC4899` (Pink) | `#FCE7F3` |
| Tax | `#EF4444` (Red) | `#FEE2E2` |
| Reports | `#06B6D4` (Cyan) | `#CFFAFE` |

---

## Typography

### Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Font Sizes

| Name | Size | Line Height | Weight | Usage |
|------|------|-------------|--------|-------|
| xs | 12px | 16px | 400 | Captions, labels |
| sm | 14px | 20px | 400 | Body small, table cells |
| base | 16px | 24px | 400 | Body text |
| lg | 18px | 28px | 500 | Section titles |
| xl | 20px | 28px | 600 | Card titles |
| 2xl | 24px | 32px | 700 | Page titles |
| 3xl | 30px | 36px | 700 | Dashboard headers |

---

## Spacing

Based on 4px grid:

| Token | Value |
|-------|-------|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-10 | 40px |
| space-12 | 48px |
| space-16 | 64px |

---

## Layout

### Page Structure
```
┌─────────────────────────────────────────────┐
│ Top Navigation Bar (64px)                   │
├───────────┬─────────────────────────────────┤
│ Sidebar   │ Main Content                    │
│ (240px)   │                                 │
│           │ ┌─────────────────────────────┐ │
│           │ │ Page Header                 │ │
│           │ ├─────────────────────────────┤ │
│           │ │ Content Area                │ │
│           │ │                             │ │
│           │ └─────────────────────────────┘ │
└───────────┴─────────────────────────────────┘
```

### Container Widths

| Name | Max Width | Usage |
|------|-----------|-------|
| sm | 640px | Forms, modals |
| md | 768px | Tables |
| lg | 1024px | Dashboard |
| xl | 1280px | Full width |
| 2xl | 1536px | Wide tables |

---

## Components

### Cards

```css
/* Default Card */
background: #FFFFFF;
border-radius: 12px;
border: 1px solid #E5E7EB;
padding: 24px;
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

/* Hover State */
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
```

### Buttons

#### Primary (Green)
```css
background: #10B981;
color: #FFFFFF;
border-radius: 8px;
padding: 10px 20px;
font-weight: 500;

/* Hover */
background: #059669;
```

#### Secondary (Outline)
```css
background: transparent;
color: #374151;
border: 1px solid #D1D5DB;
border-radius: 8px;
padding: 10px 20px;

/* Hover */
background: #F3F4F6;
```

#### Danger
```css
background: #EF4444;
color: #FFFFFF;
border-radius: 8px;
padding: 10px 20px;
```

### Inputs
```css
background: #FFFFFF;
border: 1px solid #D1D5DB;
border-radius: 8px;
padding: 10px 14px;
font-size: 14px;

/* Focus */
border-color: #10B981;
box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
```

### Tables
```css
/* Header */
background: #F9FAFB;
font-weight: 600;
text-align: left;
padding: 12px 16px;
border-bottom: 1px solid #E5E7EB;

/* Rows */
padding: 12px 16px;
border-bottom: 1px solid #F3F4F6;

/* Hover */
background: #F9FAFB;
```

### Progress Bars
```css
/* Container */
background: #E5E7EB;
border-radius: 9999px;
height: 8px;

/* Fill */
background: #10B981;
border-radius: 9999px;
transition: width 0.3s ease;
```

### Badges
```css
/* Success */
background: #D1FAE5;
color: #065F46;

/* Warning */
background: #FEF3C7;
color: #92400E;

/* Error */
background: #FEE2E2;
color: #991B1B;

/* Info */
background: #DBEAFE;
color: #1E40AF;

border-radius: 9999px;
padding: 4px 12px;
font-size: 12px;
font-weight: 500;
```

---

## Navigation

### Top Bar
```css
height: 64px;
background: #FFFFFF;
border-bottom: 1px solid #E5E7EB;
display: flex;
align-items: center;
justify-content: space-between;
padding: 0 24px;
```

### Sidebar
```css
width: 240px;
background: #FFFFFF;
border-right: 1px solid #E5E7EB;
padding: 16px 0;

/* Nav Item */
padding: 10px 16px;
color: #6B7280;
border-radius: 8px;
margin: 2px 8px;

/* Active */
background: #D1FAE5;
color: #065F46;
```

---

## Charts & Data Viz

### Line Charts
- Primary line: `#10B981` (green)
- Secondary line: `#3B82F6` (blue)
- Negative/Costs: `#EF4444` (red)

### Bar Charts
- Primary bars: `#10B981`
- Secondary bars: `#3B82F6`
- Warning bars: `#F59E0B`

### Donut/Pie Charts
- Use category colors
- Maximum 6 segments
- Add legend below

---

## Icons

Using **Lucide Icons** (lucide-react):
- Size: 20px default, 16px small, 24px large
- Stroke width: 2
- Color: inherit from parent

---

## Animations

```css
/* Transition Default */
transition: all 0.2s ease;

/* Hover Scale */
transform: scale(1.02);

/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## Responsive Breakpoints

| Name | Min Width | Usage |
|------|-----------|-------|
| sm | 640px | Mobile landscape |
| md | 768px | Tablet |
| lg | 1024px | Desktop |
| xl | 1280px | Large desktop |
| 2xl | 1536px | Wide screens |

### Mobile Adaptations
- Sidebar becomes drawer (hamburger menu)
- Tables scroll horizontally
- Cards stack vertically
- Bottom navigation for key actions

---

## Dark Mode (Future)

Colors are defined to support dark mode toggle:
- Invert backgrounds
- Adjust text colors
- Reduce shadow intensity
- Maintain accent colors

---

## Accessibility

- Minimum contrast ratio: 4.5:1 for text
- Focus states visible
- Screen reader labels
- Keyboard navigation
- Color not sole indicator

---

## Moroccan Localization

- RTL support ready (Arabic)
- Number formatting: 1 234 567,89 MAD
- Date format: DD/MM/YYYY
- Currency: MAD (Dirham)
- Phone format: +212 X XX XX XX XX

---

*Design system v1.0 - February 2026*
