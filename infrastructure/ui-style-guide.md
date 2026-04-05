# UAX-Eats: UI Style Guide

## Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| **Orange 500** (Brand) | `#F97316` | CTA buttons, active states, highlights |
| **Orange 600** (Hover) | `#EA580C` | Button hover states |
| **Orange 50** (Tint) | `#FFF7ED` | Section backgrounds, subtle highlights |
| **Orange 100** (Light) | `#FFEDD5` | Rating badges, hover backgrounds |
| **Black** | `#000000` | Borders (3px), shadows, text |
| **White** | `#FFFFFF` | Card backgrounds, button text on orange |
| **Muted Foreground** | `oklch(0.556 0 0)` | Secondary text, descriptions |

## Typography

- **Font Family:** Geist (sans-serif), Geist Mono (monospace)
- **Headings:** `font-black` (900 weight) -- used for all titles and emphasis
- **Body:** `font-medium` (500 weight) -- descriptions and secondary text
- **Buttons:** `font-bold` (700) or `font-black` (900) -- CTAs always bold

## Neo-Brutalism Design System

### Borders
All interactive elements and cards use thick black borders:
- Cards: `border-3 border-black`
- Buttons: `border-2 border-black` or `border-3 border-black`
- Inputs: `border-2 border-black`

### Shadows
Offset box shadows create the characteristic brutalist 3D effect:
- Large: `shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`
- Medium: `shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`
- Small: `shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`

### Hover Interactions
On hover, elements translate toward the shadow to create a "press" effect:
```
hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
```

### Status Badges
Color-coded badges for order status:
- **Placed:** `bg-blue-500 text-white`
- **Preparing:** `bg-yellow-400 text-black`
- **Ready:** `bg-purple-500 text-white`
- **On the Way:** `bg-orange-500 text-white`
- **Delivered:** `bg-green-500 text-white`

## Component Reference

| Component | Path | Description |
|-----------|------|-------------|
| Header | `components/header.tsx` | Sticky nav with cart badge, mobile sheet menu |
| Footer | `components/footer.tsx` | Minimal footer with navigation links |
| RestaurantCard | `components/restaurant-card.tsx` | Restaurant listing card with image, rating, delivery info |
| MenuItemCard | `components/menu-item-card.tsx` | Menu item with image, price, add-to-cart button |
| CartItemRow | `components/cart-item-row.tsx` | Cart item row with quantity stepper, remove button |
| OrderStatusStepper | `components/order-status-stepper.tsx` | Vertical step indicator for order tracking |
| OrderCard | `components/order-card.tsx` | Order summary card for My Orders page |
| DashboardOrderCard | `components/dashboard-order-card.tsx` | Restaurant dashboard order card with action buttons |
| CategoryPills | `components/category-pills.tsx` | Horizontal scrollable category filter chips |
| StatsBar | `components/stats-bar.tsx` | Dashboard statistics bar with 4 metric cards |

## Spacing

- Section padding: `py-12 px-4` (mobile), `md:px-6` (desktop)
- Card gaps: `gap-6`
- Max content width: `max-w-7xl`
- Component internal padding: `p-4` to `p-6`

## Responsive Breakpoints

- **Mobile first:** Default styles target mobile
- **md (768px):** Desktop navigation visible, larger hero text
- **lg (1024px):** 3-column grid layouts
- **sm (640px):** 2-column grid layouts
