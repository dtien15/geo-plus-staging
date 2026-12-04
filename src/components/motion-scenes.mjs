/**
 * Cac canh chuyen dong lien tuc (60fps SVG + CSS Motion) phong cach AI/SaaS hien dai, nen trang chu xanh.
 */

export function renderHeroMotionScene() {
  return `
    <div class="motion-stage" role="img" aria-label="Hoạt ảnh mô phỏng dữ liệu website kết nối vào lõi AI Search và trích dẫn thương hiệu">
      <svg class="motion-svg" viewBox="0 0 520 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0B57D0"/>
            <stop offset="100%" stop-color="#3B82F6"/>
          </linearGradient>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Soft grid dots -->
        <rect width="520" height="320" rx="16" fill="#FFFFFF"/>
        <circle cx="260" cy="160" r="120" fill="url(#coreGlow)"/>

        <!-- Data stream paths (Website / Schema / llms.txt -> AI Core -> Citation) -->
        <path id="streamTop" d="M88 76 C160 76, 175 148, 232 156" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 5" class="dash-flow"/>
        <path id="streamMid" d="M88 160 L224 160" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 5" class="dash-flow"/>
        <path id="streamBot" d="M88 244 C160 244, 175 172, 232 164" stroke="#CFE0FF" stroke-width="2" stroke-dasharray="5 5" class="dash-flow"/>
        <path id="streamOut" d="M296 160 C340 160, 344 160, 376 160" stroke="#0B57D0" stroke-width="2.5" stroke-dasharray="6 4" class="dash-flow"/>

        <!-- Traveling energy pulses along Bezier paths -->
        <circle r="4.5" fill="#0B57D0">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M88 76 C160 76, 175 148, 232 156"/>
        </circle>
        <circle r="4.5" fill="#3B82F6">
          <animateMotion dur="2.1s" begin="0.4s" repeatCount="indefinite" path="M88 160 L224 160"/>
        </circle>
        <circle r="4.5" fill="#0B57D0">
          <animateMotion dur="2.8s" begin="0.8s" repeatCount="indefinite" path="M88 244 C160 244, 175 172, 232 164"/>
        </circle>
        <circle r="5" fill="#0B57D0">
          <animateMotion dur="1.6s" repeatCount="indefinite" path="M296 160 C340 160, 344 160, 376 160"/>
        </circle>

        <!-- Left Input Nodes (floating out of phase) -->
        <g class="svg-float-a">
          <rect x="24" y="54" width="84" height="44" rx="10" fill="#F6F9FF" stroke="#BFD6FF" stroke-width="1.5"/>
          <circle cx="42" cy="76" r="6" fill="#0B57D0"/>
          <rect x="54" y="70" width="42" height="5" rx="2.5" fill="#0B2545"/>
          <rect x="54" y="79" width="28" height="4" rx="2" fill="#7FA7E8"/>
        </g>

        <g class="svg-float-b">
          <rect x="24" y="138" width="84" height="44" rx="10" fill="#F6F9FF" stroke="#BFD6FF" stroke-width="1.5"/>
          <circle cx="42" cy="160" r="6" fill="#3B82F6"/>
          <rect x="54" y="154" width="40" height="5" rx="2.5" fill="#0B2545"/>
          <rect x="54" y="163" width="32" height="4" rx="2" fill="#7FA7E8"/>
        </g>

        <g class="svg-float-c">
          <rect x="24" y="222" width="84" height="44" rx="10" fill="#F6F9FF" stroke="#BFD6FF" stroke-width="1.5"/>
          <circle cx="42" cy="244" r="6" fill="#0B57D0"/>
          <rect x="54" y="238" width="36" height="5" rx="2.5" fill="#0B2545"/>
          <rect x="54" y="247" width="30" height="4" rx="2" fill="#7FA7E8"/>
        </g>

        <!-- Center Rotating AI Core -->
        <g transform="translate(260 160)">
          <circle r="48" stroke="#CFE0FF" stroke-width="1.5" stroke-dasharray="8 6" class="spin-slow"/>
          <circle r="36" stroke="#0B57D0" stroke-width="2" stroke-dasharray="18 10" class="spin-reverse"/>
          <circle r="24" fill="url(#blueGrad)" class="core-breathe"/>
          <!-- AI Spark icon -->
          <path d="M0 -11 L2.8 -2.8 L11 0 L2.8 2.8 L0 11 L-2.8 2.8 L-11 0 L-2.8 -2.8 Z" fill="#FFFFFF"/>
        </g>

        <!-- Right Verified AI Citation Card -->
        <g class="svg-float-b">
          <rect x="368" y="88" width="128" height="144" rx="14" fill="#FFFFFF" stroke="#0B57D0" stroke-width="1.8"/>
          <rect x="382" y="104" width="70" height="10" rx="5" fill="#EDF3FF"/>
          <rect x="382" y="124" width="100" height="7" rx="3.5" fill="#0B2545"/>
          <rect x="382" y="138" width="84" height="6" rx="3" fill="#7FA7E8"/>
          <rect x="382" y="151" width="92" height="6" rx="3" fill="#BFD6FF"/>
          <!-- Shimmering active citation pill -->
          <rect x="382" y="174" width="100" height="36" rx="9" fill="#EDF3FF" stroke="#BFD6FF"/>
          <circle cx="399" cy="192" r="9" fill="#0B57D0" class="core-breathe"/>
          <path d="M395 192 L398 195 L404 189" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="415" y="186" width="54" height="5" rx="2.5" fill="#0B57D0"/>
          <rect x="415" y="195" width="38" height="4" rx="2" fill="#52739E"/>
        </g>
      </svg>
    </div>
  `;
}

export function renderAuditMotionScene() {
  return `
    <div class="motion-stage" role="img" aria-label="Hoạt ảnh radar quét AI Visibility và biểu đồ tỷ lệ trích dẫn trực tiếp">
      <svg class="motion-svg" viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="radarSweep" x1="0.5" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0B57D0" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#0B57D0" stop-opacity="0"/>
          </linearGradient>
        </defs>

        <rect width="520" height="300" rx="16" fill="#FFFFFF"/>

        <!-- Radar Scanner -->
        <g transform="translate(152 150)">
          <circle r="106" fill="#F6F9FF" stroke="#CFE0FF" stroke-width="1.5"/>
          <circle r="76" stroke="#DCE8FF" stroke-width="1.2"/>
          <circle r="46" stroke="#DCE8FF" stroke-width="1.2"/>
          <line x1="-106" y1="0" x2="106" y2="0" stroke="#E5EEFF" stroke-width="1"/>
          <line x1="0" y1="-106" x2="0" y2="106" stroke="#E5EEFF" stroke-width="1"/>

          <!-- Rotating Sweep Cone -->
          <g class="radar-spin">
            <path d="M0 0 L0 -104 A104 104 0 0 1 90 -52 Z" fill="url(#radarSweep)"/>
            <line x1="0" y1="0" x2="0" y2="-104" stroke="#0B57D0" stroke-width="2"/>
          </g>

          <circle r="8" fill="#0B57D0"/>
          <!-- Blinking target blips -->
          <circle cx="52" cy="-48" r="6" fill="#0B57D0" class="blip-1"/>
          <circle cx="-58" cy="-34" r="5" fill="#3B82F6" class="blip-2"/>
          <circle cx="44" cy="58" r="5.5" fill="#0B57D0" class="blip-3"/>
        </g>

        <!-- Live Analytics Panel -->
        <g class="svg-float-a">
          <rect x="292" y="42" width="198" height="216" rx="14" fill="#F6F9FF" stroke="#BFD6FF" stroke-width="1.5"/>
          <rect x="312" y="64" width="90" height="8" rx="4" fill="#0B2545"/>
          <circle cx="464" cy="68" r="5" fill="#0B57D0" class="blip-1"/>

          <!-- Animated metric bars -->
          <rect x="312" y="96" width="158" height="12" rx="6" fill="#E5EEFF"/>
          <rect x="312" y="96" width="128" height="12" rx="6" fill="#0B57D0" class="bar-pulse-1"/>

          <rect x="312" y="128" width="158" height="12" rx="6" fill="#E5EEFF"/>
          <rect x="312" y="128" width="106" height="12" rx="6" fill="#3B82F6" class="bar-pulse-2"/>

          <rect x="312" y="160" width="158" height="12" rx="6" fill="#E5EEFF"/>
          <rect x="312" y="160" width="142" height="12" rx="6" fill="#0B57D0" class="bar-pulse-3"/>

          <!-- Bottom status strip -->
          <rect x="312" y="196" width="158" height="40" rx="10" fill="#FFFFFF" stroke="#CFE0FF"/>
          <circle cx="332" cy="216" r="7" fill="#0B57D0" class="core-breathe"/>
          <rect x="348" y="210" width="76" height="5" rx="2.5" fill="#0B2545"/>
          <rect x="348" y="219" width="52" height="4" rx="2" fill="#52739E"/>
        </g>
      </svg>
    </div>
  `;
}
