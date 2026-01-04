# Diamond Gym Website - Design Guidelines

## Design Approach
**Local Service Website** - Professional, trustworthy design optimized for conversions and local customers. Focus on clarity, bold visual hierarchy, and mobile-first responsive design.

## Brand & Visual Identity

**Color Palette:**
- Primary: Black (#000000)
- Secondary: Dark Grey (#1a1a1a, #2d2d2d)
- Accent: Blue (#0066cc or similar vibrant blue)
- Supporting: White for text contrast

**Typography:**
- Headings: Bold, impactful sans-serif (Weight: 700-900)
- Body: Clean, readable sans-serif (Weight: 400-500)
- Hierarchy: Extra large hero text, large section headings, medium subheadings, readable body

**Style Keywords:** Fitness-focused, strong, premium, motivational, modern, clean

## Layout System

**Spacing:** Use Tailwind units of 4, 6, 8, 12, 16, and 24 (p-4, py-8, gap-6, etc.)

**Container:** Max-width of 7xl (1280px) for content sections, full-width for hero

**Responsive Breakpoints:**
- Mobile: Single column, stacked elements
- Tablet (md): 2-column grids where appropriate
- Desktop (lg): Full layout with 3-4 column grids for pricing/features

## Component Specifications

### Navigation
Sticky header with logo left, menu items right (Home, About, Plans, Timings, Contact). Mobile: Hamburger menu. Include prominent "Call Now" button in header.

### Hero Section
- Full viewport height (min-h-screen)
- Background: High-impact gym workout/fitness image with overlay
- Content: Centered alignment
- Headline: "Diamond Gym – Build Your Strength, Shape Your Future" (Very large, bold)
- Subheading: "Best fitness & strength training gym in Sasaram" (Large, medium weight)
- Two CTAs: "Call Now" (primary accent blue) and "Get Membership" (secondary outline)
- Buttons: Blurred background treatment when over image, no hover states needed

### About Section
- Standard content width (max-w-4xl)
- Title: "About Diamond Gym" (Large heading)
- Content: Well-spaced paragraph text
- Clean, simple layout with generous padding (py-16 to py-24)

### Timings Section
- Title: "Gym Timings"
- Display as clean cards/table with icons
- Morning slot: 6:00 AM – 10:00 AM
- Evening slot: 4:00 PM – 10:00 PM
- Use clock/time icons from icon library

### Membership Plans Section
- Title: "Membership Plans"
- 4 pricing cards in responsive grid (1 col mobile, 2 cols tablet, 4 cols desktop)
- Each card includes:
  - Plan name (Bronze, Silver, Gold, Diamond)
  - Duration
  - Original price (strikethrough for discounted plans)
  - Discount badge (for Silver, Gold, Diamond)
  - Final price (large, prominent)
  - "Join Now" button (accent blue)
- Highlight Diamond plan as premium option
- Card design: Elevated with border/shadow, clean spacing

### Facilities Section
- Title: "Why Choose Diamond Gym"
- Icon + text grid layout (2 cols mobile, 3 cols desktop)
- Features:
  - Modern gym equipment
  - Strength & weight training
  - Clean & hygienic environment
  - Suitable for beginners & advanced users
  - Friendly and supportive atmosphere
- Use fitness-related icons (dumbbell, checkmark, etc.)

### Location Section
- Title: "Our Location"
- Two-column layout (stacked on mobile):
  - Left: Address details with icon
  - Right: Embedded Google Maps iframe
- Address:
  Hasnu Market, Grand Trunk Rd,
  Above The ICICI Bank,
  Khilanganj, Laxkariganj,
  Sasaram, Bihar – 821115

### Contact Section
- Title: "Contact Us"
- Prominent phone number: 8340642760
- Location: Sasaram, Bihar
- Two action buttons: "Call Now" and "Get Directions"
- Icons for phone and location
- Center-aligned or card-based layout

### Footer
- Simple, clean footer
- Copyright: "© Diamond Gym – All Rights Reserved"
- Tagline: "Designed for local fitness growth"
- Optional: Quick links, social icons

## Icons
Use **Heroicons** via CDN for all interface icons (phone, location, clock, checkmark, menu, etc.)

## Images

**Hero Background:** Full-width, high-resolution gym workout image showing strength training equipment, active gym environment, or determined athlete. Dark overlay (30-50% opacity) for text readability.

**Optional Supporting Images:** Consider adding facility photos in About or Facilities section if available.

## Key Design Principles

1. **Bold & Strong:** Large typography, high contrast, confident layout
2. **Trust Signals:** Professional imagery, clear pricing, complete contact info
3. **Mobile-Optimized:** Touch-friendly buttons, readable text sizes, stacked layouts
4. **Conversion-Focused:** Multiple prominent CTAs, easy-to-find contact information
5. **Local Focus:** Emphasize location, accessibility, community atmosphere

## Animations
Minimal - use only subtle fade-ins on scroll for sections. No distracting animations. Focus on performance and clarity.