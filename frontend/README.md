# RegeneraX - AI-Powered Urban Planning Intelligence Platform

A visually stunning, fully responsive dashboard that treats cities as living organisms, integrating climate, economic, and ecological data for regenerative urban design.

## Features

- **Multi-Domain Data Integration**: Unified dashboard displaying climate, economic, and ecological data
- **Interactive Map**: Mapbox-powered map with layered data overlays
- **Real-time Data Panels**: Collapsible panels showing climate, economic, and ecological metrics
- **Responsive Design**: Mobile-first design with fluid layouts
- **Dark Theme**: Professional dark theme with teal accents (#38bdf8)

## Tech Stack

- **React 19** with **TypeScript**
- **Tailwind CSS** for styling
- **Mapbox GL JS** (via react-map-gl) for interactive maps
- **Chart.js** for data visualizations
- **Zustand** for state management
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your Mapbox token:
   - Get a free token from [Mapbox](https://account.mapbox.com/access-tokens/)
   - Create a `.env` file in the `frontend` directory:
   ```
   REACT_APP_MAPBOX_TOKEN=your_mapbox_token_here
   ```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx      # Main dashboard layout
│   │   ├── Sidebar.tsx         # Navigation sidebar
│   │   ├── MapView.tsx         # Interactive map component
│   │   └── DataPanel.tsx       # Collapsible data panels
│   ├── store/
│   │   └── dashboardStore.ts   # Zustand state management
│   ├── App.tsx                 # Main app component
│   ├── index.tsx               # Entry point
│   └── index.css               # Global styles with Tailwind
├── public/
└── package.json
```

## Features Overview

### Dashboard Layout
- **Sidebar Navigation**: Collapsible sidebar with menu items for different views
- **Map View**: Interactive Mapbox map with zoom controls and markers
- **Data Panels**: Three collapsible panels showing:
  - Climate Data (temperature, CO₂, air quality)
  - Economic Data (GDP, unemployment, housing)
  - Ecological Data (green space, biodiversity, water quality)

### Responsive Design
- Mobile-first approach
- Sidebar collapses on mobile devices
- Flexible grid layouts that adapt to screen size
- Touch-friendly controls

### Dark Theme
- Slate backgrounds (#0f172a, #1e293b)
- Teal/cyan accents (#38bdf8)
- Smooth transitions and animations
- Professional gradient effects

## Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

### Code Style

- TypeScript for type safety
- Functional components with hooks
- Tailwind CSS for styling
- Zustand for state management

## Future Enhancements

- [ ] Dynamic future simulations (10-20 year timeline)
- [ ] AI-based optimization with design alternatives
- [ ] Scenario comparison tools
- [ ] Export functionality (PDF/Excel)
- [ ] Collaborative sharing features
- [ ] Real-time data integration from APIs

## License

MIT
