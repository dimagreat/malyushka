(function () {
  const { add } = (typeof window !== "undefined" ? window : globalThis).COLORING;
  add("transport", [
    { id: "car", name: "Машинка", body: `
      <path d="M96 210 L 124 120 Q 132 98 156 98 L 244 98 Q 270 98 282 120 L 318 210 Z"/>
      <path d="M200 100 L 200 206" fill="none"/>
      <rect x="36" y="196" width="328" height="112" rx="44"/>
      <circle cx="236" cy="152" r="12" fill="#000"/><circle cx="240.2" cy="147.8" r="3.5999999999999996" fill="#fff" stroke="none"/><circle cx="272" cy="152" r="12" fill="#000"/><circle cx="276.2" cy="147.8" r="3.5999999999999996" fill="#fff" stroke="none"/>
      <path d="M232 178 Q 254 194 276 178" fill="none"/>
      <ellipse cx="336" cy="238" rx="18" ry="23"/>
      <circle cx="112" cy="304" r="54"/><circle cx="112" cy="304" r="18"/><circle cx="288" cy="304" r="54"/><circle cx="288" cy="304" r="18"/>` },
    { id: "firetruck", name: "Пожежна машина", body: `
      <rect x="294" y="54" width="56" height="46" rx="20"/>
      <path d="M248 300 L 248 112 Q 248 90 272 90 L 318 90 Q 346 90 356 116 L 374 196 Q 378 214 378 232 L 378 270 Q 378 300 348 300 Z"/>
      <path d="M266 108 L 322 108 Q 340 108 346 126 L 362 194 L 266 194 Z"/>
      <circle cx="288" cy="150" r="11" fill="#000"/><circle cx="291.85" cy="146.15" r="3.3" fill="#fff" stroke="none"/><circle cx="328" cy="150" r="11" fill="#000"/><circle cx="331.85" cy="146.15" r="3.3" fill="#fff" stroke="none"/>
      <path d="M290 174 Q 310 188 330 174" fill="none"/>
      <rect x="24" y="164" width="240" height="140" rx="30"/>
      <rect x="36" y="128" width="206" height="40" rx="20"/>
      <rect x="70" y="192" width="132" height="68" rx="22"/>
      <circle cx="100" cy="304" r="54"/><circle cx="100" cy="304" r="18"/><circle cx="306" cy="304" r="54"/><circle cx="306" cy="304" r="18"/>` },
    { id: "train", name: "Потяг", body: `
      <path d="M300 112 C 280 108 272 80 296 70 C 300 44 340 40 352 62 C 376 56 394 78 382 98 C 380 120 350 126 334 114 C 322 124 306 122 300 112 Z"/>
      <path d="M278 168 L 282 120 L 270 104 L 330 104 L 318 120 L 322 168 Z"/>
      <rect x="150" y="160" width="214" height="128" rx="40"/>
      <path d="M40 300 L 40 108 Q 40 80 68 80 L 172 80 Q 196 80 196 108 L 196 300 Z"/>
      <path d="M24 98 L 24 80 Q 24 54 54 54 L 186 54 Q 214 54 214 80 L 214 98 Z"/>
      <rect x="66" y="108" width="104" height="80" rx="22"/>
      <circle cx="240" cy="200" r="12" fill="#000"/><circle cx="244.2" cy="195.8" r="3.5999999999999996" fill="#fff" stroke="none"/><circle cx="290" cy="200" r="12" fill="#000"/><circle cx="294.2" cy="195.8" r="3.5999999999999996" fill="#fff" stroke="none"/>
      <path d="M238 228 Q 265 248 292 228" fill="none"/>
      <circle cx="112" cy="312" r="60"/><circle cx="112" cy="312" r="20"/><circle cx="222" cy="324" r="44"/><circle cx="328" cy="324" r="44"/>` },
    { id: "plane", name: "Літак", body: `
      <path d="M74 200 L 42 96 Q 38 80 56 80 L 80 80 Q 94 80 102 94 L 150 190 Z"/>
      <path d="M296 296 L 296 326" fill="none"/>
      <circle cx="296" cy="336" r="24"/>
      <path d="M60 210 Q 52 168 110 168 L 300 168 Q 352 168 352 236 Q 352 302 296 302 L 130 302 Q 70 302 60 210 Z"/>
      <ellipse cx="74" cy="226" rx="56" ry="20"/>
      <circle cx="150" cy="214" r="22"/>
      <circle cx="210" cy="214" r="22"/>
      <circle cx="282" cy="214" r="12" fill="#000"/><circle cx="286.2" cy="209.8" r="3.5999999999999996" fill="#fff" stroke="none"/><circle cx="318" cy="214" r="12" fill="#000"/><circle cx="322.2" cy="209.8" r="3.5999999999999996" fill="#fff" stroke="none"/>
      <path d="M280 244 Q 300 258 320 244" fill="none"/>
      <path d="M165 252 L 247 252 Q 263 252 255 266 L 167 340 Q 157 348 143 348 L 97 348 Q 81 348 89 334 L 145 262 Q 151 252 165 252 Z"/>
      <ellipse cx="370" cy="236" rx="20" ry="74"/>
      <circle cx="354" cy="236" r="20"/>` },
    { id: "ship", name: "Кораблик", body: `
      <path d="M218 168 L 218 76 Q 218 58 236 58 L 266 58 Q 284 58 284 76 L 284 168 Z"/>
      <path d="M218 102 L 284 102" fill="none"/>
      <rect x="96" y="148" width="200" height="98" rx="26"/>
      <circle cx="146" cy="196" r="22"/>
      <circle cx="214" cy="196" r="22"/>
      <path d="M30 232 Q 200 220 370 232 Q 380 234 374 246 L 334 314 Q 326 328 308 328 L 92 328 Q 74 328 66 314 L 26 246 Q 22 234 30 232 Z"/>
      <circle cx="240" cy="268" r="12" fill="#000"/><circle cx="244.2" cy="263.8" r="3.5999999999999996" fill="#fff" stroke="none"/><circle cx="290" cy="268" r="12" fill="#000"/><circle cx="294.2" cy="263.8" r="3.5999999999999996" fill="#fff" stroke="none"/>
      <path d="M238 294 Q 265 312 292 294" fill="none"/>
      <path d="M14 344 Q 44 326 74 344 Q 104 362 134 344 Q 164 326 194 344 Q 224 362 254 344 Q 284 326 314 344 Q 344 362 374 344 Q 388 336 394 340" fill="none"/>` },
  ]);
})();
