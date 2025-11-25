# Unit Converter Pro 🔄

A stunning, production-ready mathematical conversion web application featuring 7 comprehensive conversion categories with premium design and offline PWA capabilities.

![Unit Converter Pro](./public/icon-512.png)

## ✨ Features

### 🎨 Premium Design
- **Dark Theme with Glassmorphism**: Modern card-based UI with backdrop blur effects
- **Vibrant Gradient Accents**: Purple, pink, and blue gradients throughout
- **Smooth Animations**: Micro-interactions and transitions
- **Fully Responsive**: Optimized for desktop, tablet, and mobile

### 📊 7 Conversion Categories

1. **Length** 📏 - Meter, Kilometer, Mile, Foot, Inch, and more
2. **Weight** ⚖️ - Kilogram, Gram, Pound, Ounce, Ton
3. **Temperature** 🌡️ - Celsius, Fahrenheit, Kelvin
4. **Volume** 🧪 - Liter, Gallon, Quart, Cup, and more
5. **Area** 📐 - Square Meter, Hectare, Acre, Square Foot
6. **Speed** 🚀 - km/h, mph, m/s, Knot
7. **Time** ⏱️ - Second, Minute, Hour, Day, Week, Month, Year

### 🚀 PWA Features

- **Installable**: Add to home screen on mobile and desktop
- **Offline Support**: Works without internet connection
- **Fast Loading**: Optimized performance with service worker caching
- **Auto-Updates**: Automatically updates when new version is available

### ⚡ Advanced Features

- **Live Conversion**: Converts as you type
- **Conversion History**: Saves last 20 conversions
- **Keyboard Shortcuts**:
  - `Ctrl/Cmd + S` - Save to history
  - `Ctrl/Cmd + Shift + S` - Swap units
  - `1-7` - Switch between categories (when not typing)
- **Persistent Storage**: History saved across sessions
- **High Precision**: Accurate calculations with error handling

## 🛠️ Tech Stack

- **Vite** - Fast build tool and dev server
- **Vanilla JavaScript** - No framework dependencies
- **CSS3** - Modern styling with custom properties
- **PWA** - Service worker for offline support
- **LocalStorage** - Persistent data storage

## 📦 Installation & Setup

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The production files will be in the `dist/` directory.

## 🌐 Deployment

### Deploy to Static Hosting

The app can be deployed to any static hosting service:

#### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

#### Vercel
```bash
npm run build
# Use Vercel CLI or connect your GitHub repo
```

#### GitHub Pages
```bash
npm run build
# Copy contents of 'dist' folder to your GitHub Pages repo
```

#### Simple HTTP Server
```bash
npm run build
cd dist
python -m http.server 8000
# Or use any static file server
```

### PWA Installation

Once deployed, users can install the app:

**Desktop (Chrome/Edge):**
- Click the install icon in the address bar
- Or go to Settings → Install Unit Converter Pro

**Mobile (iOS):**
- Open in Safari
- Tap Share → Add to Home Screen

**Mobile (Android):**
- Tap the menu → Add to Home Screen
- Or the browser will prompt automatically

## 🎯 Usage

### Basic Conversion
1. Select a category from the navigation
2. Enter a value in the "From" field
3. Choose your units from the dropdowns
4. See the result instantly!

### Keyboard Shortcuts
- **Save to History**: `Ctrl/Cmd + S`
- **Swap Units**: `Ctrl/Cmd + Shift + S`
- **Quick Category Switch**: Press `1-7` keys

### History Management
- Click "Save to History" to save important conversions
- Click the restore icon to reload a past conversion
- Click "Clear All" to remove all history

## 📱 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## 🔒 Privacy

All data is stored locally in your browser. No data is sent to any server. Your conversion history is private and never leaves your device.

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Credits

Built with modern web technologies and best practices for optimal performance and user experience.

---

**Enjoy converting! 🎉**
