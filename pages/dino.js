(function () {
  const { add } = (typeof window !== "undefined" ? window : globalThis).COLORING;
  add("dino", [
    { id: "trex", name: "Тиранозаврик", body: `
      <path d="M120 226 C 70 256 34 300 6 344 C 54 340 104 324 146 302 Z"/>
      <ellipse cx="175" cy="278" rx="100" ry="86"/>
      <ellipse cx="198" cy="292" rx="54" ry="60"/>
      <ellipse cx="270" cy="250" rx="30" ry="17" transform="rotate(30 270 250)"/>
      <path d="M140 122 C 140 62 190 40 252 42 C 322 46 362 80 362 128 C 362 180 322 202 260 202 C 196 202 140 190 140 122 Z"/>
      <circle cx="222" cy="128" r="15" fill="#000"/><circle cx="227.25" cy="122.75" r="4" fill="#fff" stroke="none"/><circle cx="290" cy="128" r="15" fill="#000"/><circle cx="295.25" cy="122.75" r="4" fill="#fff" stroke="none"/>
      <circle cx="340" cy="104" r="5" fill="#000"/>
      <path d="M246 164 Q 300 196 346 158" fill="none"/>
      <ellipse cx="138" cy="364" rx="50" ry="26"/>
      <ellipse cx="238" cy="364" rx="50" ry="26"/>` },
    { id: "brachio", name: "Довгошийка", body: `
      <path d="M84 306 C 40 326 10 320 2 284 C 34 288 62 270 92 248 Z"/>
      <path d="M196 236 C 222 196 226 150 232 108 L 318 108 C 314 160 306 220 300 282 Z"/>
      <rect x="80" y="280" width="68" height="106" rx="32"/>
      <rect x="204" y="280" width="68" height="106" rx="32"/>
      <ellipse cx="176" cy="278" rx="122" ry="74"/>
      <ellipse cx="172" cy="296" rx="66" ry="40"/>
      <ellipse cx="296" cy="88" rx="90" ry="62"/>
      <circle cx="266" cy="98" r="15" fill="#000"/><circle cx="271.25" cy="92.75" r="4" fill="#fff" stroke="none"/><circle cx="330" cy="98" r="15" fill="#000"/><circle cx="335.25" cy="92.75" r="4" fill="#fff" stroke="none"/>
      <path d="M280 124 Q 298 140.2 316 124" fill="none"/>` },
    { id: "triceratops", name: "Трицератопс", body: `
      <path d="M86 310 C 40 330 4 312 2 248 C 36 276 66 262 96 236 Z"/>
      <rect x="124" y="284" width="62" height="104" rx="30"/>
      <rect x="240" y="284" width="62" height="104" rx="30"/>
      <rect x="62" y="290" width="68" height="98" rx="30"/>
      <rect x="182" y="290" width="68" height="98" rx="30"/>
      <ellipse cx="160" cy="270" rx="118" ry="78"/>
      <ellipse cx="148" cy="296" rx="62" ry="38"/>
      <circle cx="136" cy="197" r="34"/><circle cx="164" cy="135" r="34"/><circle cx="226" cy="105" r="34"/><circle cx="292" cy="121" r="34"/>
      <circle cx="236" cy="204" r="88"/>
      <path d="M232 214 C 240 162 274 124 334 100 C 334 144 320 186 300 220 Z"/>
      <path d="M282 224 C 306 180 346 150 398 140 C 380 176 360 204 342 222 Z"/>
      <path d="M342 262 C 344 236 354 214 374 196 C 390 218 396 240 392 262 Z"/>
      <path d="M318 270 C 336 244 372 240 390 256 C 402 272 392 300 360 304 C 340 306 322 296 318 270 Z"/>
      <ellipse cx="270" cy="248" rx="80" ry="64"/>
      <circle cx="240" cy="244" r="14" fill="#000"/><circle cx="244.9" cy="239.1" r="4" fill="#fff" stroke="none"/><circle cx="296" cy="244" r="14" fill="#000"/><circle cx="300.9" cy="239.1" r="4" fill="#fff" stroke="none"/>
      <path d="M248 280 Q 266 296.2 284 280" fill="none"/>` },
    { id: "stego", name: "Стегозавр", body: `
      <path d="M100 312 C 50 328 10 306 4 252 C 40 272 70 260 100 234 Z"/>
      <path d="M74 240 C 68 174 98 134 112 124 C 126 134 156 174 150 240 Z"/>
      <path d="M126 230 C 120 146 154 106 168 96 C 182 106 216 146 210 230 Z"/>
      <path d="M194 230 C 188 168 220 128 234 118 C 248 128 280 168 274 230 Z"/>
      <rect x="78" y="280" width="68" height="106" rx="32"/>
      <rect x="196" y="280" width="68" height="106" rx="32"/>
      <ellipse cx="172" cy="274" rx="122" ry="80"/>
      <ellipse cx="168" cy="300" rx="66" ry="40"/>
      <ellipse cx="310" cy="238" rx="78" ry="64"/>
      <circle cx="280" cy="246" r="14" fill="#000"/><circle cx="284.9" cy="241.1" r="4" fill="#fff" stroke="none"/><circle cx="340" cy="246" r="14" fill="#000"/><circle cx="344.9" cy="241.1" r="4" fill="#fff" stroke="none"/>
      <path d="M295 272 Q 311 286.4 327 272" fill="none"/>` },
    { id: "babydino", name: "Динозаврик в яйці", body: `
      <path d="M110 140 C 104 96 128 56 142 46 C 156 56 180 96 174 140 Z"/>
      <path d="M168 130 C 162 76 186 36 200 26 C 214 36 238 76 232 130 Z"/>
      <path d="M226 140 C 220 96 244 56 258 46 C 272 56 296 96 290 140 Z"/>
      <ellipse cx="200" cy="176" rx="104" ry="90"/>
      <circle cx="160" cy="176" r="16" fill="#000"/><circle cx="165.6" cy="170.4" r="4" fill="#fff" stroke="none"/><circle cx="240" cy="176" r="16" fill="#000"/><circle cx="245.6" cy="170.4" r="4" fill="#fff" stroke="none"/>
      <path d="M178 208 Q 200 227.8 222 208" fill="none"/>
      <path d="M64 230 L 104 254 L 152 222 L 200 254 L 248 222 L 296 254 L 336 230 C 346 330 296 392 200 392 C 104 392 54 330 64 230 Z"/>
      <ellipse cx="116" cy="246" rx="30" ry="20"/>
      <ellipse cx="284" cy="246" rx="30" ry="20"/>` },
  ]);
})();
