/**
 * Welcome Screen Component
 * Screen 1: Landing page with cat mascot and "Let's Begin" button
 */

export function renderWelcomeScreen() {
    return `
    <div class="screen welcome-screen" id="welcome-screen">
      <span class="screen-label">AI Travel Agent</span>
      
      <div class="mascot-container">
        <div class="mascot-bg"></div>
        <svg class="mascot-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <!-- Background circle with city skyline -->
          <defs>
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#E8F8F5"/>
              <stop offset="100%" style="stop-color:#B2DFDB"/>
            </linearGradient>
            <linearGradient id="catGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#E0E0E0"/>
              <stop offset="100%" style="stop-color:#BDBDBD"/>
            </linearGradient>
          </defs>
          
          <!-- Main circle background -->
          <circle cx="100" cy="100" r="90" fill="url(#bgGradient)"/>
          
          <!-- Clouds -->
          <ellipse cx="45" cy="50" rx="15" ry="8" fill="#FFFFFF" opacity="0.8"/>
          <ellipse cx="55" cy="48" rx="12" ry="7" fill="#FFFFFF" opacity="0.8"/>
          <ellipse cx="155" cy="55" rx="18" ry="9" fill="#FFFFFF" opacity="0.8"/>
          <ellipse cx="145" cy="52" rx="12" ry="7" fill="#FFFFFF" opacity="0.8"/>
          
          <!-- City buildings in background -->
          <rect x="25" y="100" width="15" height="45" fill="#B0BEC5"/>
          <rect x="45" y="90" width="12" height="55" fill="#90A4AE"/>
          <rect x="62" y="105" width="10" height="40" fill="#78909C"/>
          
          <rect x="130" y="95" width="12" height="50" fill="#90A4AE"/>
          <rect x="147" y="85" width="15" height="60" fill="#B0BEC5"/>
          <rect x="167" y="100" width="10" height="45" fill="#78909C"/>
          
          <!-- Plane -->
          <g transform="translate(140, 35) rotate(15)">
            <path d="M0,5 L20,0 L20,3 L5,5 L20,7 L20,10 L0,5 Z" fill="#546E7A"/>
            <rect x="8" y="3" width="4" height="4" fill="#90A4AE"/>
          </g>
          
          <!-- Ground -->
          <ellipse cx="100" cy="165" rx="60" ry="15" fill="#80CBC4"/>
          
          <!-- Cat body -->
          <ellipse cx="100" cy="145" rx="35" ry="25" fill="url(#catGradient)"/>
          
          <!-- Cat head -->
          <circle cx="100" cy="105" r="30" fill="url(#catGradient)"/>
          
          <!-- Cat ears -->
          <polygon points="75,85 70,55 90,75" fill="url(#catGradient)"/>
          <polygon points="125,85 130,55 110,75" fill="url(#catGradient)"/>
          <polygon points="77,80 73,60 88,75" fill="#FFCDD2"/>
          <polygon points="123,80 127,60 112,75" fill="#FFCDD2"/>
          
          <!-- Cat face details -->
          <!-- Eyes -->
          <ellipse cx="88" cy="100" rx="6" ry="8" fill="#263238"/>
          <ellipse cx="112" cy="100" rx="6" ry="8" fill="#263238"/>
          <circle cx="90" cy="98" r="2" fill="#FFFFFF"/>
          <circle cx="114" cy="98" r="2" fill="#FFFFFF"/>
          
          <!-- Nose -->
          <path d="M100,112 L96,118 L104,118 Z" fill="#FF8A80"/>
          
          <!-- Mouth -->
          <path d="M100,118 Q100,122 96,124" stroke="#263238" stroke-width="1.5" fill="none"/>
          <path d="M100,118 Q100,122 104,124" stroke="#263238" stroke-width="1.5" fill="none"/>
          
          <!-- Whiskers -->
          <line x1="75" y1="110" x2="60" y2="105" stroke="#263238" stroke-width="1"/>
          <line x1="75" y1="115" x2="58" y2="115" stroke="#263238" stroke-width="1"/>
          <line x1="75" y1="120" x2="60" y2="125" stroke="#263238" stroke-width="1"/>
          <line x1="125" y1="110" x2="140" y2="105" stroke="#263238" stroke-width="1"/>
          <line x1="125" y1="115" x2="142" y2="115" stroke="#263238" stroke-width="1"/>
          <line x1="125" y1="120" x2="140" y2="125" stroke="#263238" stroke-width="1"/>
          
          <!-- Cat stripes -->
          <path d="M85,90 Q100,85 115,90" stroke="#BDBDBD" stroke-width="2" fill="none"/>
          <path d="M88,95 Q100,92 112,95" stroke="#BDBDBD" stroke-width="2" fill="none"/>
          
          <!-- Suitcase -->
          <rect x="130" y="140" width="25" height="20" rx="3" fill="#4DB6AC"/>
          <rect x="130" y="140" width="25" height="5" rx="2" fill="#26A69A"/>
          <rect x="138" y="136" width="10" height="5" rx="2" fill="#37474F"/>
          <line x1="142" y1="148" x2="142" y2="155" stroke="#37474F" stroke-width="2"/>
          <line x1="148" y1="148" x2="148" y2="155" stroke="#37474F" stroke-width="2"/>
          
          <!-- Cat tail -->
          <path d="M135,150 Q155,145 160,130 Q165,120 155,115" stroke="url(#catGradient)" stroke-width="8" fill="none" stroke-linecap="round"/>
        </svg>
      </div>
      
      <button class="btn-primary" id="btn-begin">Let's Begin</button>
    </div>
  `
}
