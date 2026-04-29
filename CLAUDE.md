### Stack
- Next.js
- Tailwind CSS
- TypeScript

### Architecture
- Featured-Based Architecture

### Project information
This is a simple system to make reservations. Get mocked data from /api endpoints. The data will be persisted in the localStorage. Use tailwind for styling. This is a educational project to learn about CRUD, cache, server actions, and other concepts in app routing.

### Project structure
{
    "/app": "Root layout, public routes, global error, templates",
    "/lib": "Core utilities, auth, providers",
    "/store": "Zustand stores",
    "/types": "Global TypeScript types",
    "/api": "Mock API endpoints",
    "/features": "Feature-based modules"
    "/features/[feature-name]": {
        "page.tsx": "Feature entry point",
        "layout.tsx": "Feature-scoped layout",
        "components/": "Feature-specific components",
        "types.ts": "Feature types",
        "actions.ts": "Server actions",
        "constants.ts": "Feature constants",
        "utils.ts": "Feature utilities"
    },
    "/ui": "Shared UI primitives (radix components)"
}

