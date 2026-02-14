# Specification

## Summary
**Goal:** Add a new “Service Pricing” section to the single-page site that displays VDMS service prices in Indian Rupees (₹) using modern, responsive pricing cards/tables consistent with the existing blue/orange theme.

**Planned changes:**
- Create a dedicated React “Service Pricing” section component and insert it into the existing page flow directly after the current Services section.
- Render 6 pricing categories as distinct groupings, each listing the provided service line items with exact names and exact price text/qualifiers (e.g., “/month”, “(One Time)”, “Starting”, “per design”) and consistent ₹ formatting.
- Add category-level (and/or card-level) icons using the existing icon approach (e.g., lucide-react) styled to match the site’s blue/orange theme.
- Visually highlight at least one option with a “Best Value” badge and stronger styling while keeping the design professional and mobile-friendly (single-column on small screens; multi-column on desktop) with no horizontal scrolling on common mobile widths.

**User-visible outcome:** Visitors can scroll to a new “Service Pricing” section and clearly view VDMS pricing in ₹ across all service categories, with icons and a highlighted “Best Value” option, on both mobile and desktop.
