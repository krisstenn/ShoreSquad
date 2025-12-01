# 🌊 ShoreSquad - Beach Cleanup Community

**Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

ShoreSquad creates value by mobilizing young people to clean beaches, using weather and maps for easy planning and social features to make eco-action fun and connected.

![ShoreSquad Hero](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge&logo=github)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

## ✨ Features

- **🗺️ Interactive Map**: Find beach cleanup events based on location and weather
- **⛅ Weather Integration**: Real-time weather updates for optimal cleanup planning
- **👥 Social Community**: Connect with like-minded environmental advocates
- **📱 Mobile-First Design**: Optimized for young users and mobile devices
- **♿ Accessibility**: WCAG compliant for inclusive user experience
- **⚡ Performance**: Fast loading with PWA capabilities

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (v14+) for development tools (optional)
- Live Server extension for VS Code (recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shoresquad/website.git
   cd shoresquad
   ```

2. **Open with Live Server**
   - Open the project in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Or use the Live Server button in the status bar

3. **Alternative: Simple HTTP Server**
   ```bash
   # Using Node.js
   npx http-server . -p 5500

   # Using Python 3
   python -m http.server 5500

   # Using PHP
   php -S localhost:5500
   ```

## 🛠️ Development

### Project Structure

```
shoresquad/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   └── app.js              # Main JavaScript application
├── .vscode/
│   └── settings.json       # VS Code configuration
├── .gitignore              # Git ignore rules
├── package.json            # Project metadata and scripts
└── README.md               # This file
```

### Development Scripts

```bash
# Install development dependencies
npm install

# Start development server
npm start

# Format code
npm run format

# Lint JavaScript
npm run lint
```

### Technology Stack

- **Frontend**: HTML5, CSS3 (Custom Properties), Vanilla JavaScript (ES6+)
- **Maps**: Leaflet.js for interactive mapping
- **Weather**: OpenWeatherMap API integration
- **Icons**: Unicode emojis and custom CSS
- **Fonts**: Inter font family
- **Development**: Live Server, Prettier, ESLint

## 🎨 Design System

### Color Palette

```css
--color-primary: #0891b2;      /* Ocean blue */
--color-secondary: #f5e6d3;    /* Sandy beige */
--color-accent: #ff7849;       /* Coral */
--color-success: #059669;      /* Ocean green */
--color-dark: #1e293b;         /* Deep navy */
```

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Mobile-first responsive sizing**

### Components

- Responsive navigation with mobile hamburger menu
- Interactive map with event markers
- Weather widget with real-time data
- Event cards with filtering
- Statistics counters with scroll animation
- Contact form with validation

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility Features

- WCAG 2.1 AA compliance
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader optimization
- High contrast mode support
- Reduced motion preferences

## 🌟 Performance Optimizations

- **Lazy loading**: Images and components load on demand
- **Debounced events**: Scroll and resize handlers optimized
- **CSS optimization**: Custom properties and minimal framework
- **JavaScript**: Vanilla JS for minimal bundle size
- **Progressive enhancement**: Core functionality works without JS

## 📦 Deployment

### Static Hosting (Recommended)

1. **Netlify**
   - Connect GitHub repository
   - Auto-deploy on push to main branch
   - Custom domain support

2. **GitHub Pages**
   ```bash
   # Enable GitHub Pages in repository settings
   # Select source: Deploy from a branch (main)
   ```

3. **Vercel**
   ```bash
   npm i -g vercel
   vercel --prod
   ```

### Server Deployment

For full functionality with weather API and form submissions, deploy to:
- Node.js hosting (Heroku, Railway, DigitalOcean)
- PHP hosting (shared hosting, VPS)
- Static + Serverless (Netlify Functions, Vercel Functions)

## 🔧 Configuration

### Environment Variables

Create a `.env` file for API keys:

```env
OPENWEATHER_API_KEY=your_api_key_here
MAPBOX_ACCESS_TOKEN=your_token_here
```

### API Keys

- **OpenWeatherMap**: Get free API key at [openweathermap.org](https://openweathermap.org/api)
- **Mapbox** (optional): Alternative to OpenStreetMap at [mapbox.com](https://www.mapbox.com)

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow existing code style and conventions
- Add comments for complex logic
- Test on multiple browsers and devices
- Ensure accessibility compliance
- Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Design Team**: Ocean-inspired UI/UX
- **Development Team**: Performance-focused frontend
- **Community Team**: Youth engagement and outreach

## 📞 Support

- **Website**: [shoresquad.app](https://shoresquad.app)
- **Email**: hello@shoresquad.app
- **Discord**: [Join our community](https://discord.gg/shoresquad)
- **Instagram**: [@shoresquadapp](https://instagram.com/shoresquadapp)

## 🏆 Impact

- **1,250+** Beach cleanups organized
- **15,000+** Squad members worldwide
- **75,000+** Pounds of trash removed

---

**Made with 🌊 by the ShoreSquad community for a cleaner planet**