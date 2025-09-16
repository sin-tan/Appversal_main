# Apple Search Ads Dashboard

A modern React dashboard for visualizing Apple Search Ads data, styled with Tailwind CSS and powered by Vite.

## Features
- Interactive dashboard UI
- Responsive design
- Custom components for KPIs, charts, tables, and storefronts
- Tailwind CSS for rapid styling
- Vite for fast development and builds

## Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)
- npm

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to GitHub Pages
```bash
npm run deploy
```

## Project Structure
```
src/
  components/        # Reusable React components
  layout/            # Layout components (Sidebar, Topbar, etc.)
  pages/             # Page-level components
  AppleSearchAdsDashboard.jsx  # Main dashboard component
  main.jsx           # App entry point
  index.css          # Tailwind and custom styles
  mockData.js        # Example/mock data
index.html           # Main HTML file
```

## Customization
- Edit `src/mockData.js` to change the data displayed.
- Add new components in `src/components/` as needed.

## License
MIT
