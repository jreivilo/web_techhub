# Swiss Tech Ecosystem Map - Quick Start Guide

## 🚀 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 15 (latest)
- React 19
- TypeScript 5
- Tailwind CSS 3.4
- Leaflet & React Leaflet (map libraries)
- Framer Motion (animations)

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the map!

### 3. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Overview

```
web_swiss_map/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main entry point
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   └── SwissMap.tsx      # Main map component
│   ├── data/
│   │   └── companies.ts      # ⭐ ADD COMPANIES HERE
│   └── types/
│       └── company.ts        # TypeScript types
├── public/
│   └── logos/                # ⭐ ADD LOGOS HERE
└── [config files]
```

## 🏢 Adding a Company

### Quick Steps:

1. **Add logo** to `public/logos/company-name.svg`

2. **Add data** to `src/data/companies.ts`:
   ```typescript
   {
     id: 'company-name',
     name: 'Company Name',
     logo: '/logos/company-name.svg',
     location: { lat: 47.xxxx, lng: 8.xxxx },
     website: 'https://...',
     category: 'corporate', // or 'academia' or 'startup'
     address: 'Optional address',
     employees: 1000, // optional
     description: 'Optional description',
   }
   ```

3. **Test**: The map auto-updates on save!

## 🎨 Customization

### Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  swiss: {
    red: '#FF0000',
    blue: '#0066CC',    // Change primary color
    gray: '#F5F5F7',
    dark: '#1A1A1A',
  },
}
```

### Map Style

In `src/components/SwissMap.tsx`, change the TileLayer URL:
```typescript
// Current: Light theme
url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"

// Dark theme:
url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"

// Satellite:
url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
```

### Marker Colors

Edit the `createCustomIcon` function in `SwissMap.tsx`:
```typescript
const colors = {
  corporate: '#0066CC',   // Blue
  academia: '#9333EA',    // Purple
  startup: '#10B981',     // Green
};
```

## 🐛 Common Issues

### Map Not Showing
- Check browser console for errors
- Ensure you're using client-side rendering (`'use client'`)
- Leaflet CSS might not be loaded

### Logo Not Appearing
- Verify path: `/logos/filename.svg`
- Check SVG is valid
- Clear browser cache

### TypeScript Errors
```bash
npm run lint
```

## 📦 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Deploy! ✨

### Other Platforms
- Netlify
- AWS Amplify
- DigitalOcean App Platform

Build command: `npm run build`
Output directory: `.next`

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

Quick checklist:
- [ ] Logo is SVG format
- [ ] Coordinates are accurate
- [ ] All required fields included
- [ ] Tested locally
- [ ] Pull request submitted

## 📚 Tech Stack Details

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.1.0 | React framework |
| React | 19.0.0 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.4.1 | Styling |
| Leaflet | 1.9.4 | Map engine |
| React Leaflet | 4.2.1 | React integration |

## 💡 Tips

- Use React DevTools to inspect components
- Check Network tab to debug API calls
- Use Lighthouse for performance audits
- Test on mobile devices

## 🎯 Next Steps

1. Add more companies
2. Improve logos (use official ones)
3. Add search functionality
4. Create company detail pages
5. Add statistics/insights

## 📞 Support

- 📖 [Full Documentation](README.md)
- 🐛 [Report Issues](https://github.com/yourusername/swiss-tech-map/issues)
- 💬 [Discussions](https://github.com/yourusername/swiss-tech-map/discussions)

Happy mapping! 🇨🇭
