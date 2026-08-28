# Digital Timezone Clock

A beautiful, responsive web application that displays the current time in multiple timezones around the world.

## Features

✨ **Real-time Updates**: Clock updates every second

🌍 **Multiple Timezones**: Displays time for 8 major cities:
- New York (EST)
- London (GMT)
- Paris (CET)
- Dubai (GST)
- Tokyo (JST)
- Sydney (AEDT)
- Los Angeles (PST)
- Singapore (SGT)

📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

🎨 **Modern UI**: Clean, attractive design with smooth animations

⚡ **Lightweight**: Pure HTML, CSS, and JavaScript - no dependencies

## How to Use

1. Clone the repository:
```bash
git clone https://github.com/jorgeabalo/digital-timezone-clock.git
```

2. Open `index.html` in your web browser

3. Enjoy watching the world time!

## Files

- **index.html** - Main HTML structure
- **styles.css** - Styling and responsive design
- **script.js** - JavaScript logic for timezone handling and clock updates
- **README.md** - This file

## Customization

You can easily add or modify timezones by editing the `timezones` array in `script.js`:

```javascript
const timezones = [
    { id: 'your-id', timezone: 'Continent/City', label: 'Your City' },
    // Add more timezones here
];
```

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- CSS Grid
- Intl API for timezone handling

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Author

Created by [jorgeabalo](https://github.com/jorgeabalo)
