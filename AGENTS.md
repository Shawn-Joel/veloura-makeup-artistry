# Project Rules & Guidelines

## 1. Project Overview
- **Goal:** Build a modern, professional, fully responsive makeup artist portfolio and shop website for a fictional business (Task 01 internship assignment).
- **Required Sections:**
  - Home
  - About Us
  - Services / Products (with interactive filtering and shopping bag/cart or inquiry flow)
  - Why Choose Us
  - Contact Us (with working client-side form validation and submission feedback)
- **Deployment Target:** Vercel (via GitHub repository).

## 2. Tech Stack & Constraints
- **Framework:** React with Vite (JavaScript).
- **Styling:** Tailwind CSS (mobile-first responsive design).
- **Icons:** `lucide-react`.
- **Constraint:** Do not install additional libraries or switch frameworks/tooling without asking first.

## 3. Architecture & Code Quality
- **Reusable Components:** Keep components small, focused, and modular inside `src/components/` (e.g., `Navbar`, `HeroSection`, `AboutSection`, `ServiceCard`, `ProductCard`, `WhyChooseUs`, `ContactForm`, `Footer`).
- **Mock Data Separation:** Store services, shop products, testimonials, and other static content in `src/data/` instead of hardcoding large arrays inside UI components.
- **Readability:** Write clear, straightforward code with descriptive variable/function names. Avoid unnecessary over-engineering so the code is easy to explain during a technical review.

## 4. UI/UX & Responsiveness
- Design **mobile-first** so every section adapts smoothly across mobile, tablet, and desktop viewports with zero horizontal overflow.
- Ensure navigation links, buttons, modals/drawers, and form inputs are accessible and easy to tap on smaller screens.
- Maintain a consistent color palette, typography hierarchy, and spacing scale throughout the site.

## 5. Workflow & Collaboration Rules
- **One section at a time:** Do not generate or rewrite the entire application in a single step. Wait for confirmation before moving to the next section.
- **Explain changes:** After each edit, briefly explain what files were changed and why the approach was chosen (so I can understand and demonstrate it in my technical review).
- **Verification:** Run the build/lint check after making meaningful changes and fix any warnings or errors before finishing a task.
- **Git safety:** Never commit or push changes to Git/GitHub automatically unless I explicitly ask.