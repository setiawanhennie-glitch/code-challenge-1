# Product Catalog

A responsive product catalog built with React and Vite. Browse sample products and narrow the catalog by category, subcategory, and brand.

## Features

- Browse products with their prices.
- Filter products by category, subcategory, and brand.
- Use the breadcrumb to see the active filter path.
- Share or reload a filtered view using its URL query parameters.
- Reset filters to return to the full catalog.

## Tech stack

- React
- Vite
- React Router
- Tailwind CSS

## Getting started

Run these commands from the `product-catalog` directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├── components/     # Breadcrumb, filter controls, and product grid
├── data/           # Sample catalog data and loader
├── pages/          # Catalog page
├── App.jsx         # Router configuration
└── main.jsx        # React entry point
```

The catalog currently uses local sample data in `src/data/dummyData.js`.

## Screenshots and image documentation

The documentation of the application is shown as follow:

### Initial State
In the initial state, only the Main Category dropdown is enabled.

![Initial State](./product-catalog/public/initial_state.png)

### Category Selected
When Category dropdown is selected, Sub-Category dropdown becomes enabled and populated.

![Category Selected](./product-catalog/public/category_selected.png)

### Sub-Category Selected
When Sub-Category dropdown is selected, Brand dropdown becomes enabled and populated.

![Subcategory Selected](./product-catalog/public/sub_category_selected.png)

### Brand Selected
Product list and breadcrumb update based on full filter selection.

![Brand Selected](./product-catalog/public/brand_selected.png)

