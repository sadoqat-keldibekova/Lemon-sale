# Limon Bog'i

An animated concept landing page for a lemon farm, built with React. The page tells the farm's story in four steps as the visitor scrolls, then leads to the products and an order form.

This is a personal project, not client work. The brand is a concept, and the interface is in Uzbek.

## Features

- **Scroll story:** four steps, each with its own text and illustration. GSAP ScrollTrigger tracks the active step, and Framer Motion animates the change of scene.
- **Illustrations in code:** the hero lemon is an SVG written in JSX, so it needs no image file.
- **Products:** four product cards. Choosing one opens the order form with that product already selected.
- **Order form:** a pop-up window with required fields. It closes with the Escape key, the close button or a click outside, and the page behind it does not scroll while it is open.
- **Responsive layout** for phone and desktop.
- **Reduced motion:** CSS animations and transitions are switched off for visitors who ask their system for less motion.

## Built with

React 18, Vite 6, GSAP (ScrollTrigger), Framer Motion, Tailwind CSS, custom CSS, Lucide icons

## Run it locally

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/sadoqat-keldibekova/Lemon-sale.git
cd Lemon-sale
npm ci
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```text
src/
  App.jsx                  Page sections and order form state
  components/
    Navbar.jsx
    StoryScroll.jsx        Four-step scroll story
    SceneIllustration.jsx  Illustration for each step
    ProductCard.jsx
    OrderModal.jsx         Order form in a pop-up window
  data/products.js         Product list and price format
  index.css                Styles and media queries
```

## Limitations

- The order form is a demo. It does not send or save any data, and it tells the visitor so after submitting.
- The products, prices, phone number and Instagram link are placeholders.
- The reduced-motion setting covers CSS animations only. The GSAP and Framer Motion scene changes still play.
- There are no automated tests.
