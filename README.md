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

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 14 or higher)
- npm (installed with Node.js)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Joosibaeri/what-websites-know.git
   cd what-websites-know
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open in browser**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## 📋 Usage

After starting the server, a webpage will automatically display all available information collected in a clear table format. The data is **not stored** - it's only for demonstration purposes.

## 🛠️ Technology Stack

- **Backend**: Node.js with Express
- **Frontend**: Vanilla JavaScript (no framework)
- **API**: ipapi.co for IP geolocation
- **Styling**: Simple CSS

## 🔒 Privacy

**Important**: This application does not store any data! All displayed information is only processed in the visitor's browser and is not saved on the server. This project is for educational purposes only.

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