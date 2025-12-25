# Was Webseiten über dich wissen

Eine interaktive Demonstration, die zeigt, welche Informationen Webseiten beim Besuch über dich sammeln können - ganz ohne Login oder Cookies.

## 🎯 Über dieses Projekt

Dieses Projekt demonstriert transparent, welche technischen Informationen dein Browser und deine Internetverbindung preisgeben, wenn du eine Webseite besuchst. Es dient der Aufklärung über digitale Privatsphäre und Browser-Fingerprinting.

## ✨ Erfasste Informationen

Die Anwendung zeigt folgende Daten an:

### Netzwerk-Informationen
- **IP-Adresse**: Deine öffentliche IP-Adresse
- **Standort**: Ungefährer geografischer Standort (basierend auf IP)
- **ISP**: Dein Internet-Service-Provider

### Browser & System
- **Betriebssystem**: Windows, macOS, Linux, Android, iOS
- **Browser**: Chrome, Firefox, Safari, Edge, Opera
- **User-Agent**: Vollständige Browser-Identifikation
- **Plattform**: Technische Plattform-Details

### Hardware-Informationen
- **Bildschirmauflösung**: Größe deines Displays
- **Fenster-Größe**: Aktuelle Browser-Fenster-Größe
- **CPU-Kerne**: Anzahl der Prozessorkerne
- **RAM**: Ungefährer Arbeitsspeicher
- **Touch-Unterstützung**: Ob dein Gerät Touchscreen hat

### Fingerprinting-Techniken
- **Canvas Fingerprint**: Eindeutiger digitaler Fingerabdruck via Canvas API
- **WebGL Vendor**: Grafikkarten-Informationen
- **Installierte Schriftarten**: Anzahl erkannter Systemschriftarten
- **Zeitzone & Sprache**: Regionale Einstellungen
- **Cookies & Do Not Track**: Browser-Einstellungen

## 🚀 Installation

### Voraussetzungen
- [Node.js](https://nodejs.org/) (Version 14 oder höher)
- npm (wird mit Node.js installiert)

### Schritte

1. **Repository klonen**
   ```bash
   git clone https://github.com/Joosibaeri/what-websites-know.git
   cd what-websites-know
   ```

2. **Abhängigkeiten installieren**
   ```bash
   npm install
   ```

3. **Server starten**
   ```bash
   npm start
   ```

4. **Im Browser öffnen**
   
   Öffne deinen Browser und navigiere zu:
   ```
   http://localhost:3000
   ```

## 📋 Verwendung

Nach dem Start des Servers wird automatisch eine Webseite angezeigt, die alle verfügbaren Informationen sammelt und in einer übersichtlichen Tabelle darstellt. Die Daten werden **nicht gespeichert** - sie dienen nur zur Demonstration.

## 🛠️ Technologie-Stack

- **Backend**: Node.js mit Express
- **Frontend**: Vanilla JavaScript (kein Framework)
- **API**: ipapi.co für IP-Geolocation
- **Styling**: Einfaches CSS

## 🔒 Datenschutz

**Wichtig**: Diese Anwendung speichert keine Daten! Alle angezeigten Informationen werden nur im Browser des Besuchers verarbeitet und nicht auf dem Server gespeichert. Das Projekt dient ausschließlich Bildungszwecken.

## 📚 Lernziele

Dieses Projekt hilft zu verstehen:
- Welche Informationen Browser standardmäßig preisgeben
- Wie Browser-Fingerprinting funktioniert
- Warum digitale Privatsphäre wichtig ist
- Grundlagen von Client- und Server-Side Tracking

## 🤝 Beitragen

Beiträge sind willkommen! Wenn du Verbesserungen hast:

1. Forke das Repository
2. Erstelle einen Feature-Branch (`git checkout -b feature/NeuesFeature`)
3. Committe deine Änderungen (`git commit -m 'Füge neues Feature hinzu'`)
4. Pushe zum Branch (`git push origin feature/NeuesFeature`)
5. Öffne einen Pull Request

## 📄 Lizenz

Siehe [LICENSE](LICENSE) Datei für Details.

## ⚠️ Haftungsausschluss

Dieses Tool dient ausschließlich Bildungszwecken. Die gezeigten Techniken sollten nicht für illegale Zwecke oder ohne Zustimmung der Nutzer eingesetzt werden. Respektiere immer die Privatsphäre anderer Menschen.

## 📧 Kontakt

Bei Fragen oder Anregungen erstelle bitte ein Issue im Repository.