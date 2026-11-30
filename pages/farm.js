(function () {
  const { add } = (typeof window !== "undefined" ? window : globalThis).COLORING;
  add("farm", [
    { id: "cow", name: "Корівка", body: `
      <path d="M282 336 C 356 336 372 282 360 250 C 352 230 322 234 328 254 C 334 276 320 292 282 292 Z"/>
      <circle cx="350" cy="236" r="20"/>
      <ellipse cx="200" cy="300" rx="102" ry="76"/>
      <ellipse cx="200" cy="314" rx="56" ry="48"/>
      <ellipse cx="158" cy="362" rx="44" ry="26"/>
      <ellipse cx="242" cy="362" rx="44" ry="26"/>
      <path d="M128 98 C 112 72 116 42 132 36 C 150 32 160 62 164 84 Z"/>
      <path d="M272 98 C 288 72 284 42 268 36 C 250 32 240 62 236 84 Z"/>
      <ellipse cx="90" cy="138" rx="46" ry="24" transform="rotate(20 90 138)"/>
      <ellipse cx="310" cy="138" rx="46" ry="24" transform="rotate(-20 310 138)"/>
      <ellipse cx="200" cy="158" rx="104" ry="90"/>
      <path d="M140 86 C 168 70 200 76 206 98 C 212 122 184 136 160 126 C 140 118 124 98 140 86 Z"/>
      <ellipse cx="200" cy="208" rx="74" ry="44"/>
      <circle cx="150" cy="150" r="14" fill="#000"/><circle cx="154.9" cy="145.1" r="4" fill="#fff" stroke="none"/><circle cx="250" cy="150" r="14" fill="#000"/><circle cx="254.9" cy="145.1" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="174" cy="200" rx="9" ry="12" fill="#000"/>
      <ellipse cx="226" cy="200" rx="9" ry="12" fill="#000"/>
      <path d="M176 228 Q 200 242 224 228" fill="none"/>` },
    { id: "pig", name: "Свинка", body: `
      <path d="M300 292 Q 334 300 334 272 Q 334 248 358 254" fill="none"/>
      <ellipse cx="200" cy="300" rx="104" ry="76"/>
      <ellipse cx="200" cy="314" rx="56" ry="48"/>
      <ellipse cx="158" cy="362" rx="44" ry="26"/>
      <ellipse cx="242" cy="362" rx="44" ry="26"/>
      <path d="M112 116 C 96 76 104 44 122 40 C 146 36 170 62 178 86 Z"/>
      <path d="M288 116 C 304 76 296 44 278 40 C 254 36 230 62 222 86 Z"/>
      <ellipse cx="200" cy="162" rx="108" ry="96"/>
      <circle cx="148" cy="140" r="14" fill="#000"/><circle cx="152.9" cy="135.1" r="4" fill="#fff" stroke="none"/><circle cx="252" cy="140" r="14" fill="#000"/><circle cx="256.9" cy="135.1" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="200" cy="194" rx="60" ry="42"/>
      <ellipse cx="180" cy="204" rx="8" ry="11" fill="#000"/>
      <ellipse cx="220" cy="204" rx="8" ry="11" fill="#000"/>
      <path d="M182 244 Q 200 254 218 244" fill="none"/>` },
    { id: "chicken", name: "Курочка", body: `
      <path d="M180 330 L 180 366 M180 366 L 154 384 M180 366 L 180 392 M180 366 L 206 384" fill="none" stroke-width="9"/>
      <path d="M246 330 L 246 366 M246 366 L 220 384 M246 366 L 246 392 M246 366 L 272 384" fill="none" stroke-width="9"/>
      <ellipse cx="276" cy="126" rx="26" ry="58" transform="rotate(-12 276 126)"/>
      <ellipse cx="318" cy="138" rx="26" ry="58" transform="rotate(18 318 138)"/>
      <ellipse cx="348" cy="174" rx="26" ry="54" transform="rotate(48 348 174)"/>
      <path d="M118 96 C 104 70 124 50 144 62 C 148 36 178 34 184 58 C 200 42 226 54 216 82 C 228 92 222 108 208 108 L 126 112 Z"/>
      <path d="M98 170 C 92 100 140 76 180 84 C 228 94 236 150 252 180 C 268 206 300 212 324 200 C 344 190 358 222 352 260 C 344 314 300 344 220 344 C 130 348 76 300 90 236 C 94 214 100 196 98 170 Z"/>
      <path d="M100 194 C 74 212 66 252 92 258 C 120 262 124 222 104 194 Z"/>
      <path d="M104 142 C 80 148 58 160 46 172 C 58 186 80 198 104 204 C 112 186 112 160 104 142 Z"/>
      <circle cx="148" cy="150" r="15" fill="#000"/><circle cx="153.25" cy="144.75" r="4" fill="#fff" stroke="none"/>
      <path d="M176 254 C 176 214 262 206 316 236 C 290 296 196 306 176 254 Z"/>` },
    { id: "sheep", name: "Овечка", body: `
      <path d="M309 316 A 45.7 45.7 0 0 1 245.2 352.8 A 56 56 0 0 1 154.8 352.8 A 45.7 45.7 0 0 1 91 316 A 32.3 32.3 0 0 1 91 264 A 45.7 45.7 0 0 1 154.8 227.2 A 56 56 0 0 1 245.2 227.2 A 45.7 45.7 0 0 1 309 264 A 32.3 32.3 0 0 1 309 316 Z"/>
      <ellipse cx="200" cy="312" rx="56" ry="44"/>
      <ellipse cx="158" cy="364" rx="44" ry="26"/>
      <ellipse cx="242" cy="364" rx="44" ry="26"/>
      <ellipse cx="102" cy="168" rx="44" ry="22" transform="rotate(20 102 168)"/>
      <ellipse cx="298" cy="168" rx="44" ry="22" transform="rotate(-20 298 168)"/>
      <path d="M200 70 A 46 46 0 0 1 270.4 93.3 A 34.3 34.3 0 0 1 287.7 145.8 A 39.9 39.9 0 0 1 239 187.9 A 48.4 48.4 0 0 1 161 187.9 A 39.9 39.9 0 0 1 112.3 145.8 A 34.3 34.3 0 0 1 129.6 93.3 A 46 46 0 0 1 200 70 Z"/>
      <ellipse cx="200" cy="180" rx="78" ry="70"/>
      <circle cx="168" cy="176" r="13" fill="#000"/><circle cx="172.55" cy="171.45" r="3.9" fill="#fff" stroke="none"/><circle cx="232" cy="176" r="13" fill="#000"/><circle cx="236.55" cy="171.45" r="3.9" fill="#fff" stroke="none"/>
      <path d="M190 204 Q 200 198 210 204 Q 206 214 200 216 Q 194 214 190 204 Z" fill="#000"/>
      <path d="M200 216 Q 192 230 180 224 M200 216 Q 208 230 220 224" fill="none"/>` },
  ]);
})();
