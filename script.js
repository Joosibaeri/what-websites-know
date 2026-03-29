// Browser & System Informationen
function detectOS() {
    const userAgent = navigator.userAgent;
    if (userAgent.indexOf("Win") !== -1) return "Windows";
    if (userAgent.indexOf("Mac") !== -1) return "macOS";
    if (userAgent.indexOf("Linux") !== -1) return "Linux";
    if (userAgent.indexOf("Android") !== -1) return "Android";
    if (userAgent.indexOf("iOS") !== -1) return "iOS";
    return "Unbekannt";
}

function detectBrowser() {
    const userAgent = navigator.userAgent;
    if (userAgent.indexOf("Firefox") !== -1) return "Firefox";
    if (userAgent. indexOf("Chrome") !== -1 && userAgent.indexOf("Edg") === -1) return "Chrome";
    if (userAgent.indexOf("Safari") !== -1 && userAgent.indexOf("Chrome") === -1) return "Safari";
    if (userAgent. indexOf("Edg") !== -1) return "Edge";
    if (userAgent.indexOf("Opera") !== -1 || userAgent.indexOf("OPR") !== -1) return "Opera";
    return "Unbekannt";
}

// Canvas Fingerprinting
function getCanvasFingerprint() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText('Browser Fingerprint', 2, 2);
    return canvas.toDataURL().slice(-50);
}

// WebGL Fingerprinting
function getWebGLVendor() {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return "Nicht verfügbar";
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    return debugInfo ? gl.getParameter(debugInfo. UNMASKED_VENDOR_WEBGL) : "Nicht verfügbar";
}

// Schriftarten Detection
function detectFonts() {
    const baseFonts = ['monospace', 'sans-serif', 'serif'];
    const testFonts = ['Arial', 'Verdana', 'Times New Roman', 'Courier New', 'Georgia', 'Palatino', 'Garamond', 'Bookman', 'Comic Sans MS', 'Trebuchet MS', 'Impact'];
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    const baselines = {};
    baseFonts.forEach(font => {
        ctx.font = '72px ' + font;
        baselines[font] = ctx.measureText('mmmmmmmmmmlli').width;
    });
    
    let detected = 0;
    testFonts.forEach(font => {
        baseFonts.forEach(baseFont => {
            ctx.font = '72px ' + font + ', ' + baseFont;
            const width = ctx.measureText('mmmmmmmmmmlli').width;
            if (width !== baselines[baseFont]) {
                detected++;
                return;
            }
        });
    });
    
    return detected;
}

// IP & Location Informationen direkt von externer API holen (kein Backend nötig)
async function getIPInfo() {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();

        const location = [data.city, data.region, data.country_name]
            .filter(part => part && part.trim())
            .join(', ') || 'Unbekannt';

        document.getElementById('ip').textContent = data.ip || 'Nicht verfügbar';
        document.getElementById('location').textContent = location;
        document.getElementById('isp').textContent = data.org || 'Nicht verfügbar';
        document.getElementById('ip').classList.remove('loading');
        document.getElementById('location').classList.remove('loading');
        document.getElementById('isp').classList.remove('loading');
    } catch (error) {
        document.getElementById('ip').textContent = 'Fehler beim Laden';
        document.getElementById('location').textContent = 'Fehler beim Laden';
        document.getElementById('isp').textContent = 'Fehler beim Laden';
    }
}

// Alle Daten sammeln und anzeigen
document.getElementById('os').textContent = detectOS();
document.getElementById('browser').textContent = detectBrowser();
document.getElementById('screen').textContent = `${screen.width} x ${screen.height}`;
document.getElementById('window').textContent = `${window.innerWidth} x ${window.innerHeight}`;
document.getElementById('timezone').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
document.getElementById('language').textContent = navigator.language;
document.getElementById('cookies').textContent = navigator.cookieEnabled ? 'Ja' :  'Nein';
document.getElementById('dnt').textContent = navigator.doNotTrack === '1' ? 'Aktiviert' : 'Nicht aktiviert';
document.getElementById('useragent').textContent = navigator. userAgent;
document.getElementById('platform').textContent = navigator.platform;
document.getElementById('cores').textContent = navigator.hardwareConcurrency || 'Nicht verfügbar';
document.getElementById('ram').textContent = navigator. deviceMemory ?  navigator.deviceMemory + ' GB' : 'Nicht verfügbar';
document.getElementById('touch').textContent = navigator.maxTouchPoints > 0 ? 'Ja' : 'Nein';
document.getElementById('canvas').textContent = getCanvasFingerprint();
document.getElementById('webgl').textContent = getWebGLVendor();
document.getElementById('fonts').textContent = detectFonts();

// IP Info laden
getIPInfo();