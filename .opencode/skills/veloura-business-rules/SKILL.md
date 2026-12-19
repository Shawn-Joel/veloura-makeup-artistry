---
name: Veloura-business-rules
description: Veloura Makeup Artistry shop cart, booking, pricing, and validation rules
---
# Service & Product Categories
Allowed services: Bridal, Editorial, Soft Glam, Special Occasion
Allowed shop products: Brushes, Lip Kits, Setting Sprays, Tools & Accessories

# Shopping Bag / Cart Rules
- Every item added to the cart must include id, name, price, category, and quantity.
- Quantity must always be an integer >= 1 (decreasing below 1 removes the item from the cart).
- Cart subtotal is strictly the sum of (price × quantity) across all items.
- Duplicate adds of the same product increment quantity instead of creating a second row.

# Contact / Booking Form Validation
- Name cannot be empty (minimum 2 characters).
- Email must match a valid email format.
- Message / inquiry cannot be empty.
- Show clear inline error messages before allowing submission, and display a confirmation state on success (client-side only, no backend call).

# UI & Code Constraints
- Never hardcode service/product arrays inside components; read from `src/data/`.
- Keep currency formatting consistent across all cards, modals, and the cart drawer.
- Never claim a build or feature works without running `npm run build` and checking for errors.
