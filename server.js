const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

// Statische Dateien servieren
app.use(express. static('. '));

// API Endpoint für IP-Informationen
app.get('/api/info', async (req, res) => {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    
    try {
        // Verwende ipapi.co für IP-Informationen (kostenlos, kein API-Key nötig)
        const response = await axios.get(`https://ipapi.co/${ip}/json/`);
        const data = response.data;
        
        res.json({
            ip: ip === ':: 1' ? '127.0.0.1 (Localhost)' : ip,
            location: `${data.city || 'Unbekannt'}, ${data.region || ''}, ${data.country_name || 'Unbekannt'}`,
            isp: data.org || 'Nicht verfügbar'
        });
    } catch (error) {
        // Fallback wenn API nicht funktioniert
        res.json({
            ip: ip === '::1' ? '127.0.0.1 (Localhost)' : ip,
            location: 'API nicht verfügbar',
            isp: 'API nicht verfügbar'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});