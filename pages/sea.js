(function () {
  const { add } = (typeof window !== "undefined" ? window : globalThis).COLORING;
  add("sea", [
    { id: "fish", name: "Рибка", body: `
      <path d="M200 92 C 210 40 280 40 300 90 C 280 110 230 115 200 92 Z"/>
      <path d="M165 300 C 180 385 270 385 275 290 Z"/>
      <path d="M300 200 C 340 150 370 110 388 118 C 400 150 395 250 388 282 C 370 290 340 250 300 200 Z"/>
      <ellipse cx="185" cy="200" rx="148" ry="122"/>
      <path d="M70 277 Q 185 268 300 277 A 148 122 0 0 1 70 277 Z"/>
      <path d="M210 205 C 240 180 285 190 290 222 C 270 248 230 240 210 205 Z"/>
      <circle cx="110" cy="190" r="18" fill="#000"/><circle cx="116.3" cy="183.7" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="128" cy="236" rx="22" ry="18"/>
      <path d="M52 220 Q 66 234 80 222" fill="none"/>
      <circle cx="55" cy="80" r="24"/>
      <circle cx="98" cy="40" r="18"/>` },
    { id: "octopus", name: "Восьминіг", body: `
      <path d="M125 236 C 92 268 60 282 34 272 C 22 266 18 254 24 244" fill="none" stroke-width="54"/><path d="M125 236 C 92 268 60 282 34 272 C 22 266 18 254 24 244" fill="none" stroke="#fff" stroke-width="42"/>
      <path d="M275 236 C 308 268 340 282 366 272 C 378 266 382 254 376 244" fill="none" stroke-width="54"/><path d="M275 236 C 308 268 340 282 366 272 C 378 266 382 254 376 244" fill="none" stroke="#fff" stroke-width="42"/>
      <path d="M150 256 C 125 300 95 330 70 352 C 58 360 56 372 64 378" fill="none" stroke-width="54"/><path d="M150 256 C 125 300 95 330 70 352 C 58 360 56 372 64 378" fill="none" stroke="#fff" stroke-width="42"/>
      <path d="M250 256 C 275 300 305 330 330 352 C 342 360 344 372 336 378" fill="none" stroke-width="54"/><path d="M250 256 C 275 300 305 330 330 352 C 342 360 344 372 336 378" fill="none" stroke="#fff" stroke-width="42"/>
      <path d="M182 262 C 178 310 165 340 142 362" fill="none" stroke-width="54"/><path d="M182 262 C 178 310 165 340 142 362" fill="none" stroke="#fff" stroke-width="42"/>
      <path d="M218 262 C 222 310 235 340 258 362" fill="none" stroke-width="54"/><path d="M218 262 C 222 310 235 340 258 362" fill="none" stroke="#fff" stroke-width="42"/>
      <path d="M200 36 C 315 36 335 150 322 215 C 314 258 270 272 200 272 C 130 272 86 258 78 215 C 65 150 85 36 200 36 Z"/>
      <circle cx="160" cy="190" r="16" fill="#000"/><circle cx="165.6" cy="184.4" r="4" fill="#fff" stroke="none"/><circle cx="240" cy="190" r="16" fill="#000"/><circle cx="245.6" cy="184.4" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="122" cy="226" rx="22" ry="18"/>
      <ellipse cx="278" cy="226" rx="22" ry="18"/>
      <path d="M184 222 Q 200 238 216 222" fill="none"/>` },
    { id: "whale", name: "Кит", body: `
      <path d="M168 112 L 168 64" fill="none" stroke-width="46"/><path d="M168 64 C 150 42 120 44 112 72" fill="none" stroke-width="46"/><path d="M168 64 C 186 42 216 44 224 72" fill="none" stroke-width="46"/><path d="M168 112 L 168 64" fill="none" stroke="#fff" stroke-width="34"/><path d="M168 64 C 150 42 120 44 112 72" fill="none" stroke="#fff" stroke-width="34"/><path d="M168 64 C 186 42 216 44 224 72" fill="none" stroke="#fff" stroke-width="34"/>
      <path d="M338 150 C 296 135 290 92 312 84 C 330 86 338 108 338 128 C 340 108 350 86 368 84 C 390 92 382 135 338 150 Z"/>
      <path d="M50 255 C 32 170 100 112 190 112 C 260 112 292 165 312 172 C 326 166 328 150 326 138 L 350 140 C 356 180 345 230 322 268 C 298 306 248 322 182 322 C 118 322 66 302 50 255 Z"/>
      <path d="M52 262 C 110 246 230 250 318 272 C 290 310 240 324 182 324 C 120 324 72 304 52 262 Z"/>
      <path d="M175 268 C 200 250 245 262 250 292 C 225 310 190 300 175 268 Z"/>
      <circle cx="108" cy="205" r="16" fill="#000"/><circle cx="113.6" cy="199.4" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="146" cy="232" rx="22" ry="18"/>
      <path d="M64 228 Q 80 244 96 230" fill="none"/>` },
    { id: "turtle", name: "Черепаха", body: `
      <g transform="translate(5 -25)">
      <ellipse cx="150" cy="292" rx="38" ry="32"/>
      <ellipse cx="300" cy="292" rx="38" ry="32"/>
      <path d="M110 255 C 110 60 350 60 350 255 Z"/>
      <path d="M195 150 L 265 150 L 290 195 L 265 245 L 195 245 L 170 195 Z"/>
      <path d="M195 150 L 178 122 M265 150 L 282 122 M170 195 L 119 195 M290 195 L 341 195" fill="none"/>
      <rect x="96" y="240" width="268" height="38" rx="19"/>
      <ellipse cx="108" cy="235" rx="36" ry="34"/>
      <circle cx="78" cy="180" r="62"/>
      <circle cx="62" cy="182" r="14" fill="#000"/><circle cx="66.9" cy="177.1" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="96" cy="210" rx="20" ry="17"/>
      <path d="M34 205 Q 46 218 58 207" fill="none"/></g>` },
    { id: "crab", name: "Крабик", body: `
      <path d="M95 255 C 60 265 40 290 32 320" fill="none" stroke-width="42"/><path d="M95 255 C 60 265 40 290 32 320" fill="none" stroke="#fff" stroke-width="30"/>
      <path d="M110 285 C 85 305 72 330 70 362" fill="none" stroke-width="42"/><path d="M110 285 C 85 305 72 330 70 362" fill="none" stroke="#fff" stroke-width="30"/>
      <path d="M305 255 C 340 265 360 290 368 320" fill="none" stroke-width="42"/><path d="M305 255 C 340 265 360 290 368 320" fill="none" stroke="#fff" stroke-width="30"/>
      <path d="M290 285 C 315 305 328 330 330 362" fill="none" stroke-width="42"/><path d="M290 285 C 315 305 328 330 330 362" fill="none" stroke="#fff" stroke-width="30"/>
      <path d="M110 215 C 80 190 70 160 72 140" fill="none" stroke-width="48"/><path d="M110 215 C 80 190 70 160 72 140" fill="none" stroke="#fff" stroke-width="36"/>
      <path d="M290 215 C 320 190 330 160 328 140" fill="none" stroke-width="48"/><path d="M290 215 C 320 190 330 160 328 140" fill="none" stroke="#fff" stroke-width="36"/>
      <path d="M72 162 C 30 160 20 100 45 72 C 60 56 82 56 92 70 L 72 100 L 108 92 C 118 125 105 162 72 162 Z"/>
      <path d="M328 162 C 370 160 380 100 355 72 C 340 56 318 56 308 70 L 328 100 L 292 92 C 282 125 295 162 328 162 Z"/>
      <path d="M165 160 L 156 90" fill="none" stroke-width="42"/><path d="M165 160 L 156 90" fill="none" stroke="#fff" stroke-width="30"/>
      <path d="M235 160 L 244 90" fill="none" stroke-width="42"/><path d="M235 160 L 244 90" fill="none" stroke="#fff" stroke-width="30"/>
      <circle cx="154" cy="78" r="24"/>
      <circle cx="246" cy="78" r="24"/>
      <ellipse cx="200" cy="240" rx="128" ry="100"/>
      <circle cx="160" cy="240" r="16" fill="#000"/><circle cx="165.6" cy="234.4" r="4" fill="#fff" stroke="none"/><circle cx="240" cy="240" r="16" fill="#000"/><circle cx="245.6" cy="234.4" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="120" cy="272" rx="22" ry="18"/>
      <ellipse cx="280" cy="272" rx="22" ry="18"/>
      <path d="M184 272 Q 200 288 216 272" fill="none"/>` },
  ]);
})();
