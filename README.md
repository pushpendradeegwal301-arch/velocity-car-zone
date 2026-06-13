# Velocity Car Zone Demo

A modern, production-ready demo website for a used car dealership built with React, Vite, and Tailwind CSS.

## Features

- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, and structured schema markup
- **Responsive Design**: Mobile-first responsive UI with Tailwind CSS
- **Performance Optimizations**: Lazy loading, code splitting, optimized images
- **Enhanced UX**: Scroll-to-top button, smooth scrolling, hover animations, floating WhatsApp/Call buttons
- **Error Handling**: 404 page and error boundary
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Modern Tech Stack**: React 19, Vite, Tailwind CSS, Framer Motion, Lucide Icons, React Router, React Helmet Async

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v7
- **UI Components**: Lucide Icons
- **Animations**: Framer Motion
- **SEO**: React Helmet Async

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Builds the app for production to the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

Previews the production build locally.

## Deployment

### Deploy to Vercel

1. Connect your repository to Vercel
2. The deployment will be automatically configured (Vercel detects Vite projects automatically
3. The `vercel.json` file handles SPA routing
4. For environment variables can be set in Vercel dashboard

### Environment Variables

Create a `.env` file in the root (see `.env.example` for reference):

```env
VITE_APP_TITLE=Velocity Car Zone Demo
VITE_APP_URL=https://velocitycarzone.demo
```

## Project Structure

```
velocity-car-zone-demo/
├── src/
│   ├── assets/           # Static assets like images
│   ├── components/       # Reusable UI components
│   ├── data/           # Mock data and utilities
│   ├── hooks/          # Custom hooks
│   ├── layouts/        # Layout components
│   ├── pages/          # Page components
│   ├── routes/         # Route configuration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Available Scripts

In the project directory, you can run:

| Script | Description |
|--------|-------------|
| `npm run dev` | Runs the app in development mode |
| `npm run build` | Builds the app for production to the `dist` folder |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs eslint to check for code quality |

## Important Notes

This is a demo website created for presentation purposes only. This is not the official website of Velocity Car Zone.

## License

MIT
