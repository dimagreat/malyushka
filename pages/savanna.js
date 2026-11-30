(function () {
  const { add } = (typeof window !== "undefined" ? window : globalThis).COLORING;
  add("savanna", [
    { id: "lion", name: "Левеня", body: `
      <path d="M290 345 C 372 350 380 290 362 250 C 356 236 340 238 342 252 C 348 296 334 316 290 300 Z"/>
      <ellipse cx="358" cy="232" rx="22" ry="26"/>
      <ellipse cx="200" cy="300" rx="100" ry="76"/>
      <ellipse cx="200" cy="315" rx="54" ry="48"/>
      <circle cx="200" cy="52" r="44"/><circle cx="257.6" cy="70.7" r="44"/><circle cx="293.2" cy="119.7" r="44"/><circle cx="293.2" cy="180.3" r="44"/><circle cx="257.6" cy="229.3" r="44"/><circle cx="200" cy="248" r="44"/><circle cx="142.4" cy="229.3" r="44"/><circle cx="106.8" cy="180.3" r="44"/><circle cx="106.8" cy="119.7" r="44"/><circle cx="142.4" cy="70.7" r="44"/>
      <circle cx="200" cy="152" r="84"/>
      <ellipse cx="200" cy="190" rx="54" ry="36"/>
      <circle cx="162" cy="146" r="13" fill="#000"/><circle cx="166.6" cy="141.5" r="3.9" fill="#fff" stroke="none"/><circle cx="238" cy="146" r="13" fill="#000"/><circle cx="242.6" cy="141.5" r="3.9" fill="#fff" stroke="none"/>
      <path d="M188 176 Q 200 170 212 176 Q 206 188 200 190 Q 194 188 188 176 Z" fill="#000"/>
      <path d="M200 190 Q 194 204 182 200 M200 190 Q 206 204 218 200" fill="none"/>
      <ellipse cx="160" cy="362" rx="42" ry="24"/>
      <ellipse cx="240" cy="362" rx="42" ry="24"/>` },
    { id: "elephant", name: "Слоник", body: `
      <ellipse cx="200" cy="300" rx="104" ry="76"/>
      <ellipse cx="200" cy="318" rx="56" ry="48"/>
      <ellipse cx="102" cy="150" rx="74" ry="84"/>
      <ellipse cx="298" cy="150" rx="74" ry="84"/>
      <ellipse cx="200" cy="150" rx="92" ry="84"/>
      <circle cx="158" cy="146" r="13" fill="#000"/><circle cx="162.6" cy="141.5" r="3.9" fill="#fff" stroke="none"/><circle cx="242" cy="146" r="13" fill="#000"/><circle cx="246.6" cy="141.5" r="3.9" fill="#fff" stroke="none"/>
      <path d="M175 170 C 172 228 174 282 204 296 C 232 308 262 292 258 266 C 255 248 232 248 232 264 C 232 276 216 276 214 258 C 211 236 225 206 225 170 Z" stroke="none"/>
      <path d="M175 170 C 172 228 174 282 204 296 C 232 308 262 292 258 266 C 255 248 232 248 232 264 C 232 276 216 276 214 258 C 211 236 225 206 225 170" fill="none"/>
      <path d="M150 196 Q 160 208 172 204 M250 196 Q 240 208 228 204" fill="none"/>
      <ellipse cx="156" cy="362" rx="44" ry="25"/>
      <ellipse cx="244" cy="362" rx="44" ry="25"/>` },
    { id: "giraffe", name: "Жирафа", body: `
      <ellipse cx="200" cy="314" rx="102" ry="62"/>
      <path d="M136 265.7 C 152 256 158 240 160 220 C 163 190 165 150 166 120 L 234 120 C 235 150 237 190 240 220 C 242 240 248 256 264 265.7 L 264 290 L 136 290 Z" stroke="none"/>
      <path d="M136 265.7 C 152 256 158 240 160 220 C 163 190 165 150 166 120 L 234 120 C 235 150 237 190 240 220 C 242 240 248 256 264 265.7" fill="none"/>
      <ellipse cx="200" cy="222" rx="22" ry="24"/>
      <ellipse cx="146" cy="306" rx="26" ry="22" transform="rotate(-15 146 306)"/>
      <ellipse cx="254" cy="306" rx="26" ry="22" transform="rotate(15 254 306)"/>
      <ellipse cx="200" cy="290" rx="22" ry="18"/>
      <ellipse cx="164" cy="54" rx="20" ry="32" transform="rotate(-12 164 54)"/>
      <ellipse cx="236" cy="54" rx="20" ry="32" transform="rotate(12 236 54)"/>
      <ellipse cx="120" cy="106" rx="38" ry="21" transform="rotate(20 120 106)"/>
      <ellipse cx="280" cy="106" rx="38" ry="21" transform="rotate(-20 280 106)"/>
      <ellipse cx="200" cy="118" rx="80" ry="66"/>
      <circle cx="166" cy="112" r="13" fill="#000"/><circle cx="170.6" cy="107.5" r="3.9" fill="#fff" stroke="none"/><circle cx="234" cy="112" r="13" fill="#000"/><circle cx="238.6" cy="107.5" r="3.9" fill="#fff" stroke="none"/>
      <circle cx="182" cy="148" r="5" fill="#000"/><circle cx="218" cy="148" r="5" fill="#000"/>
      <path d="M178 162 Q 200 178 222 162" fill="none"/>
      <ellipse cx="160" cy="366" rx="42" ry="24"/>
      <ellipse cx="240" cy="366" rx="42" ry="24"/>` },
    { id: "zebra", name: "Зебра", body: `
      <ellipse cx="200" cy="304" rx="108" ry="72"/>
      <path d="M96.2 284.2 A 108 72 0 0 1 108.4 265.8 C 125.8 291.2 140 312 140 312 C 140 312 120.3 299.5 96.2 284.2 Z" fill="#000"/>
      <path d="M125 252.2 A 108 72 0 0 1 146 241.6 C 157 268.2 166 290 166 290 C 166 290 147.6 273 125 252.2 Z" fill="#000"/>
      <path d="M254 241.6 A 108 72 0 0 1 275 252.2 C 252.5 273 234 290 234 290 C 234 290 243 268.2 254 241.6 Z" fill="#000"/>
      <path d="M291.6 265.8 A 108 72 0 0 1 303.8 284.2 C 279.7 299.5 260 312 260 312 C 260 312 274.2 291.2 291.6 265.8 Z" fill="#000"/>
      <path d="M98.5 328.6 A 108 72 0 0 1 92.6 311.5 C 113.2 325 130 336 130 336 C 130 336 115.8 332.7 98.5 328.6 Z" fill="#000"/>
      <path d="M307.4 311.5 A 108 72 0 0 1 301.5 328.6 C 284.2 332.7 270 336 270 336 C 270 336 286.8 325 307.4 311.5 Z" fill="#000"/>
      <ellipse cx="136" cy="62" rx="24" ry="40" transform="rotate(-30 136 62)"/>
      <ellipse cx="264" cy="62" rx="24" ry="40" transform="rotate(30 264 62)"/>
      <ellipse cx="200" cy="36" rx="30" ry="32"/>
      <ellipse cx="200" cy="132" rx="76" ry="86"/>
      <path d="M184.2 47.9 A 76 86 0 0 1 215.8 47.9 C 207.1 73.3 200 94 200 94 C 200 94 192.9 73.3 184.2 47.9 Z" fill="#000"/>
      <path d="M143.5 74.5 A 76 86 0 0 1 159.7 59.1 C 161 81.6 162 100 162 100 C 162 100 153.7 88.5 143.5 74.5 Z" fill="#000"/>
      <path d="M240.3 59.1 A 76 86 0 0 1 256.5 74.5 C 246.3 88.5 238 100 238 100 C 238 100 239 81.6 240.3 59.1 Z" fill="#000"/>
      <path d="M124 135 A 76 86 0 0 1 126.9 108.3 C 137.4 119.1 146 128 146 128 C 146 128 136.1 131.2 124 135 Z" fill="#000"/>
      <path d="M273.1 108.3 A 76 86 0 0 1 276 135 C 263.9 131.2 254 128 254 128 C 254 128 262.6 119.1 273.1 108.3 Z" fill="#000"/>
      <ellipse cx="200" cy="196" rx="62" ry="40"/>
      <circle cx="170" cy="136" r="13" fill="#000"/><circle cx="174.6" cy="131.5" r="3.9" fill="#fff" stroke="none"/><circle cx="230" cy="136" r="13" fill="#000"/><circle cx="234.6" cy="131.5" r="3.9" fill="#fff" stroke="none"/>
      <ellipse cx="181" cy="190" rx="7" ry="9" fill="#000"/><ellipse cx="219" cy="190" rx="7" ry="9" fill="#000"/>
      <path d="M182 214 Q 200 226 218 214" fill="none"/>
      <ellipse cx="158" cy="362" rx="42" ry="24"/>
      <ellipse cx="242" cy="362" rx="42" ry="24"/>` },
  ]);
})();
