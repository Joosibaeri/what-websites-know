# What Websites Know About You

An interactive demonstration showing what information websites can collect about you when you visit them - without any login or cookies required.

## 🎯 About This Project

This project transparently demonstrates what technical information your browser and internet connection reveal when you visit a website. It serves as an educational tool about digital privacy and browser fingerprinting.

## ✨ Collected Information

The application displays the following data:

### Network Information
- **IP Address**: Your public IP address
- **Location**: Approximate geographic location (based on IP)
- **ISP**: Your Internet Service Provider

### Browser & System
- **Operating System**: Windows, macOS, Linux, Android, iOS
- **Browser**: Chrome, Firefox, Safari, Edge, Opera
- **User-Agent**: Complete browser identification string
- **Platform**: Technical platform details

### Hardware Information
- **Screen Resolution**: Size of your display
- **Window Size**: Current browser window dimensions
- **CPU Cores**: Number of processor cores
- **RAM**: Approximate memory available
- **Touch Support**: Whether your device has a touchscreen

### Fingerprinting Techniques
- **Canvas Fingerprint**: Unique digital fingerprint via Canvas API
- **WebGL Vendor**: Graphics card information
- **Installed Fonts**: Number of detected system fonts
- **Timezone & Language**: Regional settings
- **Cookies & Do Not Track**: Browser privacy settings

## 🚀 Installation

No server or build step required! The site runs entirely in your browser.

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Joosibaeri/what-websites-know.git
   cd what-websites-know
   ```

2. **Open in browser**

   Simply open `index.html` directly in your browser:
   ```
   open index.html        # macOS
   start index.html       # Windows
   xdg-open index.html    # Linux
   ```

   Or host it on any static file server / GitHub Pages.

## 📋 Usage

Open `index.html` in a browser. The page will automatically display all available information in a clear table format. IP geolocation data is fetched directly from [ipapi.co](https://ipapi.co) in the browser — no backend needed. The data is **not stored** - it's only for demonstration purposes.

## 🛠️ Technology Stack

- **Frontend**: Vanilla JavaScript (no framework, no build step)
- **API**: [ipapi.co](https://ipapi.co) for IP geolocation (called directly from the browser)
- **Styling**: Simple CSS

## 🔒 Privacy

**Important**: This application does not store any data! All displayed information is only processed in the visitor's browser and is not saved anywhere. IP geolocation is resolved directly by your browser via a public API. This project is for educational purposes only.

## 📚 Learning Objectives

This project helps you understand:
- What information browsers reveal by default
- How browser fingerprinting works
- Why digital privacy is important
- Basics of client-side and server-side tracking

## 🤝 Contributing

Contributions are welcome! If you have improvements:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/NewFeature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/NewFeature`)
5. Open a Pull Request

## 📄 License

See [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This tool is for educational purposes only. The techniques shown should not be used for illegal purposes or without user consent. Always respect other people's privacy.

## 📧 Contact

For questions or suggestions, please create an issue in the repository.