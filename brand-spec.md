# Brand Specification — style—me

> Generated using the **Brand Asset Protocol** and **Design Tokens** framework from `swiftui-design-skill`.

## Brand Name
**style—me** (*Digital Closet & Personal Wardrobe Studio*)

## Design Philosophy
**Editorial + Warm Minimal** — Inspired by tactile lookbooks, travertine interiors, and intentional capsule wardrobes. Generous whitespace, warm stone neutrals, serif display typography, and one signature interactive capsule detail per screen.

---

## Colors

### Primary Accent
- **Color**: Burnished Terracotta / Camel Bronze
- **Hex**: `#9A5B37` (Light Mode) / `#D3966E` (Dark Mode)
- **Usage**: Brand em-dash mark, active focus borders, eyebrow labels, text action links, active indicator dot

### Accent Light
- **Hex**: `#F4E9E1` (`rgba(154, 91, 55, 0.10)`)
- **Usage**: Subtle hover tints, focus rings, active capsule indicator glow

### Accent Dark
- **Hex**: `#7D4728` (Light hover) / `#E3AA84` (Dark hover)
- **Usage**: Hover and pressed feedback on links and accent controls

### Neutrals
| Token           | Light Mode | Dark Mode | Usage                               |
| --------------- | ---------- | --------- | ----------------------------------- |
| Background      | `#FAF7F2`  | `#181614` | Main warm alabaster / espresso page |
| Surface         | `#FCFBF8`  | `#211E1B` | Elevated auth card, active pill     |
| Surface Subtle  | `#F1ECE3`  | `#2B2723` | Segmented switcher track, stat tiles|
| Text Primary    | `#181615`  | `#F4F0EA` | Headlines, body text, primary CTA   |
| Text Secondary  | `#5F574F`  | `#B8AFA6` | Subtitles, metadata (WCAG AA >= 4.5:1)|
| Text Muted      | `#6E665D`  | `#9C938A` | Captions, placeholders, legal copy  |
| Divider         | `rgba(24, 22, 21, 0.12)` | `rgba(244, 240, 234, 0.14)` | Hairline borders & separators |

### Semantic Colors
| Token   | Light Mode | Dark Mode | Usage                     |
| ------- | ---------- | --------- | ------------------------- |
| Success | `#2C6A4A`  | `#58B382` | Confirmation, strong pass |
| Warning | `#9E6118`  | `#E0A354` | Caps Lock & fair pass     |
| Error   | `#B9382C`  | `#E47166` | Validation errors         |
| Info    | `#4A6670`  | `#86A7B3` | Neutral system status     |

---

## Typography

### Display Font
- **Font**: `Instrument Serif` (fallback: `Georgia`, serif)
- **Usage**: Brand wordmark, screen titles (`Welcome back`), lookbook editorial headlines

### Body Font
- **Font**: `Plus Jakarta Sans` (fallback: `-apple-system`, `BlinkMacSystemFont`, sans-serif)
- **Usage**: Form labels, input values, buttons, helper text, captions

### Type Scale (4-Level Hierarchy)
| Level    | Size               | Line Height | Weight   | Font       |
| -------- | ------------------ | ----------- | -------- | ---------- |
| Display  | `36px` (`2.25rem`) | `1.10`      | Regular  | Serif      |
| Heading  | `24px` (`1.5rem`)  | `1.20`      | Regular  | Serif      |
| Body     | `15px` (`0.9375rem`)| `1.45`     | Regular / Semibold | Sans-serif |
| Caption  | `12px` (`0.75rem`) | `1.40`      | Medium / Semibold | Sans-serif |

---

## Spacing (8pt Grid)
- **Grid**: `8px` base (`4px` half-step only for hairline/tight gaps)
- **Tokens**:
  - `space-xs`: `4px`
  - `space-s`: `8px`
  - `space-m`: `16px`
  - `space-l`: `24px`
  - `space-xl`: `32px`
  - `space-xxl`: `48px`
- **Horizontal padding**: `16px` (mobile), `24px` (desktop panel)
- **Minimum touch target**: `44×44px` on every interactive element

## Corner Radius
| Level  | Value  | Usage                          |
| ------ | ------ | ------------------------------ |
| Small  | `8px`  | Checkboxes, icon toggles       |
| Medium | `12px` | Inputs, primary & SSO buttons  |
| Large  | `16px` | Glass lookbook overlay card    |
| XLarge | `24px` | Editorial photo frame & auth card |
| Pill   | `999px`| Mode switcher, garment chips   |

## Logo Usage
- **Wordmark**: `style—me` with italicized terracotta em-dash (`—`)
- **Minimum touch area**: `44px` height
- **Clear space**: `16px` minimum on all sides
- **Variations**: Light (`#181615` + `#9A5B37`), Dark (`#F4F0EA` + `#D3966E`)
