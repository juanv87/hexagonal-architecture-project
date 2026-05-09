### Stack
- Next.js
- Tailwind CSS
- TypeScript

### Architecture
- Clean / Hexagonal Architecture

### Project information
This is a simple system to buy products online. The products are in a list and the user can add them to a cart. The user can see the cart and remove items from it. The user can also see the total of the products in the cart. The products can be filtered by category. Get mocked data from /api endpoints. The data will be persisted in the localStorage. Use tailwind for styling. This is a educational project to learn about CRUD, cache, server actions, and other concepts in app routing.

### Project structure
{
    "/app": "Root layout, public routes, global error, templates",
    "/ui": "Components for the frontend",
    "/domain": "Domain models",
    "/infrastructure": "Infrastructure",
    "/adapters": "Adapters for external APIs",
    "/api": "Mock API endpoints",
    "/store": "Zustand stores",
    "/types": "Global TypeScript types",
    "/hooks": "Custom hooks",
}

