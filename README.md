# GlassTrust — SaaS Landing Page

A visually stunning glassmorphism SaaS landing page with a Trust-Blue palette, featuring a hero section, value proposition, feature grid (3–5 glass cards), CTA banner, and footer. Built on React with shadcn/ui and Tailwind CSS, it prioritizes visual polish through layered translucent panels, subtle depth with soft/glow shadows, smooth micro-interactions, and carefully tuned typography and spacing.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/tain03/glasstrust-saas-landing-glassmorphism)

## Features

- **Hero Section**: Bold headline, subheadline, primary and secondary CTAs, paired with a floating hero illustration using gradient mesh backgrounds.
- **Value Proposition**: Concise explanation of core benefits with elegant typography and spacing.
- **Feature Grid**: Responsive 3-column layout (stacked on mobile) with glassmorphism cards, each including Lucide icons, titles, and summaries with hover elevations.
- **CTA Banner**: Full-width gradient or mesh background with centered call-to-action and supporting copy.
- **Footer**: Slim design with navigation links, social icons, and a mock newsletter signup.
- **Interactive Polish**: Hover/focus/active states, loading spinners, success toasts (via Sonner), and subtle animations (fade-in, float) using Framer Motion.
- **Responsive Design**: Mobile-first layout with flawless adaptation across devices using Tailwind breakpoints.
- **Glassmorphism Aesthetic**: Custom utilities for backdrop blur, translucent backgrounds, and glass shadows, with fallbacks for browser compatibility.
- **Accessibility**: High contrast ratios, keyboard navigation, and ARIA attributes via shadcn/ui primitives.
- **Performance**: Optimized SVGs, CSS-only fallbacks, and no external dependencies for core functionality.

## Tech Stack

- **Frontend**: React 18, React Router
- **UI Components**: shadcn/ui (built on Radix UI primitives)
- **Styling**: Tailwind CSS 3 (with custom glassmorphism utilities and animations)
- **Icons**: Lucide React
- **Animations**: Framer Motion (subtle interactions)
- **Toasts/Notifications**: Sonner
- **Forms/State**: React Hook Form, Zod (for validation), Zustand (state management)
- **Build Tools**: Vite, TypeScript
- **Backend/Deployment**: Cloudflare Workers (Hono routing, optional API integration)
- **Utilities**: clsx, tailwind-merge, date-fns, UUID
- **Fonts**: Inter (via Google Fonts)

The project uses a lightweight setup without heavy dependencies, ensuring fast load times and easy maintenance.

## Quick Start

To get started immediately, deploy to Cloudflare Workers with one click:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/tain03/glasstrust-saas-landing-glassmorphism)

## Installation

This project uses Bun as the package manager for faster installs and development. Ensure you have Bun installed (version 1.0+).

1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd glasstrust
   ```

2. Install dependencies:
   ```
   bun install
   ```

3. Run the development server:
   ```
   bun dev
   ```

   The app will be available at `http://localhost:3000` (or the port specified in your environment).

## Development

### Scripts

- `bun dev`: Start the development server with hot reloading.
- `bun build`: Build the production bundle.
- `bun lint`: Run ESLint for code quality checks.
- `bun preview`: Preview the production build locally.
- `bun cf-typegen`: Generate TypeScript types from Cloudflare Workers bindings.

### Project Structure

- `src/`: React source code.
  - `pages/HomePage.tsx`: Main landing page (hero, features, etc.).
  - `components/`: Reusable UI components (e.g., HeroIllustration, FeatureCard, Footer).
  - `ui/`: shadcn/ui primitives (do not modify).
  - `hooks/`: Custom hooks (e.g., use-theme.ts).
  - `lib/`: Utilities (e.g., utils.ts for class merging).
- `worker/`: Cloudflare Workers backend (add routes in `userRoutes.ts`).
- `tailwind.config.js`: Tailwind configuration with custom colors, shadows, and animations.
- `src/index.css`: Global styles, including glassmorphism classes.

### Customization

- **Styling**: Extend Tailwind in `tailwind.config.js` or add utilities to `src/index.css`. Avoid CDN Tailwind; use the built-in PostCSS/Vite pipeline.
- **Components**: Import shadcn/ui from `@/components/ui/*` (e.g., `Button`, `Card`, `Input`). Create new components in `src/components/`.
- **Animations**: Use Framer Motion for hero floats and interactions; CSS keyframes are defined in Tailwind config.
- **Forms**: The hero signup uses optimistic UI with Sonner toasts. Extend with React Hook Form for validation.
- **Dark Mode**: Toggle via `ThemeToggle` component (uses localStorage and prefers-color-scheme).
- **API Integration**: Add routes in `worker/userRoutes.ts` (e.g., `/api/contact` for form submissions). Use Hono for handling.

### Best Practices

- Follow the UI Non-Negotiables: Use root wrappers for gutters and shadcn/ui for components.
- Ensure responsive perfection: Test with Tailwind breakpoints (sm, md, lg, xl).
- Avoid infinite loops: Adhere to React/Zustand rules (primitive selectors only).
- Accessibility: Maintain >=4.5:1 contrast; use focus rings and ARIA labels.

For local testing of Workers, use `wrangler dev` after setting up your Cloudflare account.

## Deployment

Deploy to Cloudflare Workers for global edge delivery, static asset serving, and optional serverless API routes.

1. Install Wrangler CLI:
   ```
   bun add -g wrangler
   ```

2. Authenticate with Cloudflare:
   ```
   wrangler login
   ```

3. Configure secrets (if needed, e.g., API keys):
   ```
   wrangler secret put <SECRET_NAME>
   ```

4. Deploy:
   ```
   bun deploy
   ```

   This builds the frontend and deploys the Worker. The app will be live at your Worker URL (e.g., `https://glasstrust-fw6abgioqwi2gtsnyu4wj.your-subdomain.workers.dev`).

For one-click deployment:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/tain03/glasstrust-saas-landing-glassmorphism)

### Custom Domain

After deployment, bind a custom domain via the Cloudflare dashboard:
- Go to Workers > Your Worker > Triggers > Custom Domains.
- Add your domain and update DNS records.

### CI/CD

Integrate with GitHub Actions or Cloudflare Pages for automated deployments. See Wrangler docs for Git integration.

## Contributing

Contributions are welcome! Please:
- Fork the repo and create a feature branch.
- Run `bun lint` before submitting.
- Follow the codebase structure and TypeScript conventions.
- Test responsiveness and interactions.

Report issues or suggest features via GitHub Issues.

## License

This project is MIT licensed. See [LICENSE](LICENSE) for details.