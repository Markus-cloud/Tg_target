# Design Guidelines: Telegram SaaS Parsing & Broadcasting Web App

## Design Approach: SaaS Dashboard System

**Selected Approach:** Modern SaaS Design System (inspired by Linear, Vercel, and Telegram's native design language)

**Justification:** This is a utility-focused, data-intensive application requiring clear information hierarchy, efficient workflows, and professional dashboard aesthetics. The design must balance functionality with visual polish suitable for a SaaS product.

---

## Core Design Elements

### A. Color Palette

**Dark Mode Primary (Default):**
- Background Base: 222 15% 8%
- Surface Elevated: 222 15% 12%
- Surface Interactive: 222 15% 16%
- Border Subtle: 222 10% 20%
- Border Interactive: 222 10% 30%

**Telegram Brand Integration:**
- Primary Accent: 200 100% 50% (Telegram Blue)
- Primary Hover: 200 100% 45%
- Success: 142 70% 45% (for completed actions)
- Warning: 38 92% 50% (for limits/alerts)
- Error: 0 72% 51%

**Text Hierarchy:**
- Primary Text: 222 10% 95%
- Secondary Text: 222 10% 65%
- Tertiary Text: 222 10% 45%

### B. Typography

**Font System:**
- Primary: 'Inter' via Google Fonts (all weights 400-700)
- Monospace: 'JetBrains Mono' for API keys, data lists

**Scale:**
- Headers (H1): text-4xl font-bold (dashboard titles)
- Headers (H2): text-2xl font-semibold (tab titles)
- Headers (H3): text-lg font-semibold (section headers)
- Body: text-base (primary content)
- Small: text-sm (metadata, timestamps)
- Tiny: text-xs (helper text, labels)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 24 (e.g., p-4, gap-8, mb-6)

**Container Structure:**
- Main Container: max-w-7xl mx-auto px-4 lg:px-8
- Dashboard Grid: grid gap-6 (for stat cards)
- Tab Content: Space content with py-6 between sections

**Responsive Breakpoints:**
- Mobile-first approach
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (wide screens)

### D. Component Library

**Navigation:**
- Top Bar: Fixed header with logo, user profile, subscription status badge
- Tab Navigation: Horizontal tabs with active indicator (border-b-2 border-primary)
- Mobile: Bottom navigation bar for tabs

**Dashboard Elements:**
- Stat Cards: Elevated surface (bg-surface-elevated) with icon, number (text-3xl font-bold), and label
- Charts: Minimal line/bar charts using Chart.js or Recharts with primary accent color
- Activity Feed: Timeline-style list with timestamps

**Data Display:**
- Tables: Striped rows with hover states, sticky header for long lists
- Cards: Rounded-lg border border-subtle p-6 for channel/chat results
- List Items: Flex layout with avatar/icon, title, metadata, and action buttons

**Forms & Inputs:**
- Input Fields: Dark background (bg-surface-interactive) with border-border-subtle, focus:border-primary
- Dropdowns/Selects: Custom styled with chevron icons
- File Upload: Drag-and-drop zone with dashed border and upload icon
- Checkboxes/Toggles: Telegram blue accent when active

**Actions:**
- Primary Buttons: bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-lg font-medium
- Secondary Buttons: border border-border-interactive hover:bg-surface-interactive
- Icon Buttons: p-2 hover:bg-surface-interactive rounded-md
- Download/Export: Icon button with arrow-down icon (Heroicons)

**Feedback:**
- Toast Notifications: Fixed top-right, slide-in animation, auto-dismiss
- Loading States: Skeleton loaders for tables/cards, spinner for actions
- Empty States: Centered icon, heading, description, and primary CTA

**Modals:**
- Authentication Modal: For Telegram login with QR code display
- Confirmation Dialogs: For destructive actions (clear data, cancel broadcast)
- Filter Modal: Overlay with form inputs for advanced filtering

### E. Iconography

**Icon Library:** Heroicons (outline for navigation, solid for status indicators)

**Usage:**
- Navigation tabs: Outline icons (DocumentTextIcon, PaperAirplaneIcon, UsersIcon)
- Status indicators: Solid icons (CheckCircleIcon, ExclamationCircleIcon)
- Action buttons: Outline icons (DownloadIcon, TrashIcon, PlusIcon)
- Stats cards: Solid icons within colored circles (bg-primary/20)

---

## Page-Specific Layouts

### Dashboard Overview (Landing View)
- Hero Stats: 4-column grid (lg) / 2-column (md) / 1-column (mobile) showing total parsed channels, messages sent, active users, success rate
- Recent Activity: 2-column layout - Activity feed (left) + Quick actions card (right)
- Performance Charts: Full-width chart showing broadcast performance over time

### Tab 1: Channel Parsing
- Filter Panel: Top section with inline form inputs (city, topic, member count sliders)
- Results Table: Scrollable table with columns: Channel name, Members, Category, Location, Actions (Export button per row)
- Batch Actions: Floating action button for "Export All" with download icon

### Tab 2: Broadcasting
- Two-Column Layout: Upload section (left) with file drop zone + Message composer (right) with textarea
- Preview Panel: Show parsed recipients count and sample preview
- Send Control: Bottom fixed bar with progress indicator and send button

### Tab 3: Audience Parsing
- Channel Input: Multi-select dropdown or textarea for channel list
- Criteria Toggles: Toggle group for "Reactions" and "Comments" filters
- Results Grid: Card-based layout showing parsed users with engagement metrics
- Export Options: Download as CSV/JSON with column selection

---

## Visual Enhancements

**Micro-interactions:**
- Button press: scale-95 on active state
- Card hover: subtle elevation increase (shadow-lg)
- Input focus: glow effect with primary color ring
- Tab switch: slide animation for content

**Data Visualization:**
- Use gradient fills for area charts (from primary to transparent)
- Dot indicators for data points on line charts
- Animated number counters for stats (count-up effect on load)

**Progressive Disclosure:**
- Collapsible filter sections with chevron indicators
- Expandable table rows for detailed channel info
- Accordion FAQ/Help section in settings

---

## Platform Integration

**Telegram Web App Specific:**
- Use Telegram's color scheme detection (tg.themeParams)
- Respect safe area insets for iOS devices
- Implement haptic feedback for actions (Telegram.WebApp.HapticFeedback)
- Header color matches Telegram's header when embedded

**Subscription Gate:**
- Non-intrusive banner at top showing "Subscribe to unlock full features" with CTA
- Blur effect on advanced features until subscribed
- Check mark indicator when subscription verified

---

This design creates a professional, data-rich SaaS experience optimized for Telegram's ecosystem while maintaining high usability and visual appeal.