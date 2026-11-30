(function () {
  const { add } = (typeof window !== "undefined" ? window : globalThis).COLORING;
  add("holiday", [
    { id: "tree", name: "Ялинка", body: `
      <rect x="168" y="318" width="64" height="58" rx="12"/>
      <path d="M200 176 L 352 314 Q 366 334 342 334 L 58 334 Q 34 334 48 314 Z"/>
      <path d="M200 112 L 318 236 Q 332 256 308 256 L 92 256 Q 68 256 82 236 Z"/>
      <path d="M200 64 L 280 158 Q 292 176 270 176 L 130 176 Q 108 176 120 158 Z"/>
      <path d="M200.0 18.0 L 212.3 45.0 L 241.8 48.4 L 220.0 68.5 L 225.9 97.6 L 200.0 83.0 L 174.1 97.6 L 180.0 68.5 L 158.2 48.4 L 187.7 45.0 Z"/>
      <circle cx="122" cy="300" r="22"/>
      <circle cx="278" cy="300" r="22"/>
      <circle cx="200" cy="284" r="22"/>
      <circle cx="152" cy="220" r="21"/>
      <circle cx="248" cy="220" r="21"/>
      <circle cx="200" cy="142" r="20"/>` },
    { id: "cake", name: "Тортик", body: `
      <rect x="64" y="226" width="272" height="126" rx="24"/>
      <path d="M64 256 Q 87 296 110 262 Q 132 296 155 262 Q 177 296 200 262 Q 223 296 245 262 Q 268 296 290 262 Q 313 296 336 256" fill="none"/>
      <circle cx="164" cy="306" r="12" fill="#000"/><circle cx="168.2" cy="301.8" r="3.6" fill="#fff" stroke="none"/><circle cx="236" cy="306" r="12" fill="#000"/><circle cx="240.2" cy="301.8" r="3.6" fill="#fff" stroke="none"/>
      <path d="M184 320 Q 200 334 216 320" fill="none"/>
      <rect x="180" y="96" width="40" height="64" rx="10"/>
      <rect x="108" y="146" width="184" height="88" rx="22"/>
      <rect x="40" y="342" width="320" height="42" rx="21"/>
      <path d="M200 88 L 200 98" fill="none"/>
      <path d="M200 26 Q 228 56 224 70 Q 220 88 200 88 Q 180 88 176 70 Q 172 56 200 26 Z"/>` },
    { id: "snowman", name: "Сніговик", body: `
      <path d="M110 270 L 52 222 M80 245 L 58 252 M290 270 L 348 222 M320 245 L 342 252" fill="none"/>
      <circle cx="200" cy="292" r="94"/>
      <circle cx="200" cy="168" r="78"/>
      <circle cx="200" cy="290" r="9" fill="#000"/>
      <circle cx="200" cy="335" r="9" fill="#000"/>
      <rect x="228" y="236" width="44" height="88" rx="14" transform="rotate(-10 250 236)"/>
      <path d="M116 206 Q 200 244 284 206 L 288 244 Q 200 284 112 244 Z"/>
      <circle cx="172" cy="160" r="12" fill="#000"/><circle cx="176.2" cy="155.8" r="3.6" fill="#fff" stroke="none"/><circle cx="228" cy="160" r="12" fill="#000"/><circle cx="232.2" cy="155.8" r="3.6" fill="#fff" stroke="none"/>
      <path d="M196 172 Q 218 174 242 186 Q 218 194 196 192 Z" fill="#000"/>
      <path d="M178 202 Q 200 216 222 202" fill="none"/>
      <rect x="146" y="22" width="108" height="84" rx="14"/>
      <rect x="118" y="96" width="164" height="36" rx="18"/>` },
    { id: "gift", name: "Подарунок", body: `
      <path d="M200 134 C 150 50 84 34 74 76 C 64 118 140 140 200 134 Z"/>
      <path d="M200 134 C 250 50 316 34 326 76 C 336 118 260 140 200 134 Z"/>
      <rect x="72" y="186" width="256" height="190" rx="18"/>
      <rect x="174" y="186" width="52" height="190"/>
      <rect x="56" y="136" width="288" height="62" rx="18"/>
      <rect x="174" y="136" width="52" height="62"/>
      <rect x="174" y="104" width="52" height="46" rx="16"/>` },
    { id: "balloons", name: "Кульки", body: `
      <path d="M108 252 Q 120 310 200 372 M200 200 Q 186 290 200 372 M292 252 Q 280 310 200 372" fill="none"/>
      <ellipse cx="106" cy="168" rx="72" ry="84"/>
      <ellipse cx="294" cy="168" rx="72" ry="84"/>
      <path d="M100 258 L 106 250 L 112 258 Z" fill="#000"/>
      <path d="M288 258 L 294 250 L 300 258 Z" fill="#000"/>
      <ellipse cx="200" cy="112" rx="76" ry="88"/>
      <path d="M194 206 L 200 198 L 206 206 Z" fill="#000"/>
      <path d="M60 140 Q 66 112 86 100 M326 104 Q 346 116 352 140 M154 82 Q 160 56 180 44" fill="none"/>` },
  ]);
})();
