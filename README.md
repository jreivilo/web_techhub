# Swiss Tech Ecosystem Map 🇨🇭

An interactive map showcasing Switzerland's vibrant technology ecosystem, featuring leading companies, research institutions, and innovative startups.

![Swiss Tech Map](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## 🚀 Features

- **Interactive Map**: Built with Leaflet and React Leaflet for smooth navigation
- **Real-time Filtering**: Filter companies by category (Corporate, Academia, Startups)
- **Rich Company Profiles**: View detailed information including location, employee count, and websites
- **Beautiful Design**: Modern UI with Tailwind CSS and smooth animations
- **Open Source**: Community-driven platform for additions and improvements

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/swiss-tech-map.git
cd swiss-tech-map
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🤝 Contributing

We welcome contributions! Here's how you can add a company to the map:

### Adding a New Company

1. **Fork the repository**

2. **Prepare your company's logo**:
   - Create or obtain an SVG logo
   - Place it in `/public/logos/` directory
   - Name it appropriately (e.g., `company-name.svg`)

3. **Add company data**:
   - Open `src/data/companies.ts`
   - Add a new entry with the following structure:

```typescript
{
  id: 'unique-company-id',
  name: 'Company Name',
  logo: '/logos/company-name.svg',
  location: {
    lat: 47.3769,  // Latitude
    lng: 8.5417    // Longitude
  },
  address: 'Street Address, City',  // Optional
  employees: 1000,  // Optional
  website: 'https://www.company.com',
  category: 'corporate', // or 'academia' or 'startup'
  description: 'Brief company description',  // Optional
}
```

4. **Required Fields**:
   - `id`: Unique identifier (lowercase, hyphenated)
   - `name`: Official company name
   - `logo`: Path to SVG logo in `/public/logos/`
   - `location`: Exact coordinates (use [Google Maps](https://maps.google.com) to find coordinates)
   - `website`: Official website URL
   - `category`: One of: `'corporate'`, `'academia'`, or `'startup'`

5. **Optional Fields**:
   - `address`: Physical address
   - `employees`: Number of employees
   - `description`: Short description (1-2 sentences)

6. **Submit a Pull Request**:
   - Commit your changes with a clear message
   - Push to your fork
   - Open a Pull Request with:
     - Company name in the title
     - Why this company should be included
     - Any relevant links or information

### Finding Coordinates

To get exact coordinates for a location:
1. Go to [Google Maps](https://maps.google.com)
2. Right-click on the exact location
3. Click on the coordinates to copy them
4. Use format: `{ lat: 47.3769, lng: 8.5417 }`

### Logo Guidelines

- **Format**: SVG (vector format)
- **Size**: Optimized, ideally under 50KB
- **Quality**: Clean, professional logo
- **Rights**: Ensure you have the right to use the logo

## 📁 Project Structure

```
swiss-tech-map/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── SwissMap.tsx
│   ├── data/
│   │   └── companies.ts      # Add companies here
│   └── types/
│       └── company.ts
├── public/
│   └── logos/                # Place logos here
├── package.json
└── README.md
```

## 🛠️ Built With

- [Next.js 15](https://nextjs.org/) - React framework
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Leaflet](https://leafletjs.com/) - Interactive maps
- [React Leaflet](https://react-leaflet.js.org/) - React components for Leaflet

## 📊 Categories

- **Corporate**: Established tech companies with significant presence
- **Academia**: Universities, research institutions, and innovation centers
- **Startups**: Emerging tech companies and scale-ups

## 🌟 Featured Companies

The map currently features major tech players including:
- Google, Microsoft, NVIDIA
- ETH Zürich, EPFL, CERN
- Swiss innovators like On Running, Logitech
- And many more!

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 💬 Community

- Report bugs or request features via [GitHub Issues](https://github.com/yourusername/swiss-tech-map/issues)
- Contribute via [Pull Requests](https://github.com/yourusername/swiss-tech-map/pulls)
- Star ⭐ the project if you find it useful!

## 🙏 Acknowledgments

- Inspired by Switzerland's thriving tech ecosystem
- Map data from OpenStreetMap contributors
- Built with ❤️ for the Swiss tech community

---

**Made with 🇨🇭 Swiss precision**
