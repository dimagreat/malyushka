(function () {
  const { add } = (typeof window !== "undefined" ? window : globalThis).COLORING;
  add("forest", [
    { id: "squirrel", name: "Білочка", body: `
      <path d="M230 345 C 330 370 398 300 390 210 C 386 140 372 70 320 40 C 286 22 250 36 252 64 C 254 90 286 92 296 112 C 316 150 322 200 300 240 C 290 270 262 290 232 298 Z"/>
      <path d="M100 118 Q 92 48 116 36 Q 140 32 170 86 Z"/>
      <path d="M250 118 Q 258 48 234 36 Q 210 32 180 86 Z"/>
      <ellipse cx="175" cy="295" rx="92" ry="74"/>
      <ellipse cx="175" cy="310" rx="52" ry="48"/>
      <ellipse cx="175" cy="155" rx="96" ry="84"/>
      <circle cx="136" cy="158" r="14" fill="#000"/><circle cx="140.9" cy="153.1" r="4" fill="#fff" stroke="none"/><circle cx="214" cy="158" r="14" fill="#000"/><circle cx="218.9" cy="153.1" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="120" cy="198" rx="22" ry="18"/>
      <ellipse cx="230" cy="198" rx="22" ry="18"/>
      <path d="M163 182 Q 175 176 187 182 Q 181 194 175 196 Q 169 194 163 182 Z" fill="#000"/><path d="M175 196 Q 167 212 151 205 M175 196 Q 183 212 199 205" fill="none"/>
      <ellipse cx="136" cy="364" rx="40" ry="24"/>
      <ellipse cx="214" cy="364" rx="40" ry="24"/>` },
    { id: "bear", name: "Ведмедик", body: `
      <circle cx="116" cy="80" r="42"/>
      <circle cx="284" cy="80" r="42"/>
      <ellipse cx="200" cy="300" rx="110" ry="78"/>
      <ellipse cx="200" cy="312" rx="58" ry="52"/>
      <ellipse cx="100" cy="296" rx="30" ry="44" transform="rotate(20 100 296)"/>
      <ellipse cx="300" cy="296" rx="30" ry="44" transform="rotate(-20 300 296)"/>
      <ellipse cx="200" cy="150" rx="104" ry="90"/>
      <circle cx="152" cy="146" r="14" fill="#000"/><circle cx="156.9" cy="141.1" r="4" fill="#fff" stroke="none"/><circle cx="248" cy="146" r="14" fill="#000"/><circle cx="252.9" cy="141.1" r="4" fill="#fff" stroke="none"/>
      <ellipse cx="200" cy="194" rx="50" ry="38"/>
      <ellipse cx="200" cy="178" rx="15" ry="10" fill="#000"/>
      <path d="M200 188 L 200 200 M200 200 Q 190 214 178 206 M200 200 Q 210 214 222 206" fill="none"/>
      <ellipse cx="158" cy="364" rx="44" ry="25"/>
      <ellipse cx="242" cy="364" rx="44" ry="25"/>` },
    { id: "owl", name: "Совеня", body: `
      <path d="M100 110 Q 82 40 96 30 Q 112 26 160 80 Z"/>
      <path d="M300 110 Q 318 40 304 30 Q 288 26 240 80 Z"/>
      <path d="M200 62 C 300 62 330 160 326 240 C 322 320 270 360 200 360 C 130 360 78 320 74 240 C 70 160 100 62 200 62 Z"/>
      <ellipse cx="200" cy="282" rx="72" ry="70"/>
      <path d="M78 190 C 40 220 44 300 96 330 C 120 290 116 230 78 190 Z"/>
      <path d="M322 190 C 360 220 356 300 304 330 C 280 290 284 230 322 190 Z"/>
      <circle cx="152" cy="160" r="50"/><circle cx="248" cy="160" r="50"/>
      <circle cx="152" cy="164" r="20" fill="#000"/><circle cx="159" cy="157" r="4" fill="#fff" stroke="none"/><circle cx="248" cy="164" r="20" fill="#000"/><circle cx="255" cy="157" r="4" fill="#fff" stroke="none"/>
      <path d="M176 200 Q 200 184 224 200 Q 214 226 200 240 Q 186 226 176 200 Z"/>
      <ellipse cx="166" cy="366" rx="36" ry="22"/>
      <ellipse cx="234" cy="366" rx="36" ry="22"/>` },
    { id: "hedgehog", name: "Їжачок", body: `
      <g transform="translate(0 -16)">
      <path d="M86.3 214.6 A 44.2 44.2 0 0 1 119.4 145.9 A 38.7 38.7 0 0 1 168.2 100.5 A 34.4 34.4 0 0 1 225.3 85.0 A 34.5 34.5 0 0 1 282.3 101.9 A 38.9 38.9 0 0 1 330.5 148.7 A 44.4 44.4 0 0 1 362.7 218.2 A 47.9 47.9 0 0 1 374.0 300.0 Z"/>
      <circle cx="196" cy="162" r="28"/>
      <ellipse cx="224" cy="302" rx="156" ry="74"/>
      <path d="M262 236 C 246 170 160 160 112 196 C 90 212 70 228 50 240 C 32 252 36 280 60 284 C 110 296 150 326 200 324 C 252 320 276 284 262 236 Z"/>
      <circle cx="150" cy="224" r="16" fill="#000"/><circle cx="155.6" cy="218.4" r="4" fill="#fff" stroke="none"/>
      <circle cx="44" cy="262" r="15" fill="#000"/>
      <ellipse cx="200" cy="262" rx="22" ry="17"/>
      <path d="M84 272 Q 104 286 124 274" fill="none"/>
      <ellipse cx="150" cy="366" rx="44" ry="24"/>
      <ellipse cx="290" cy="366" rx="44" ry="24"/>
      </g>` },
    { id: "butterfly", name: "Метелик", body: `
      <path d="M180 64 Q 160 30 128 22 M220 64 Q 240 30 272 22" fill="none"/>
      <circle cx="126" cy="22" r="10" fill="#000"/><circle cx="274" cy="22" r="10" fill="#000"/>
      <ellipse cx="132" cy="282" rx="74" ry="62" transform="rotate(30 132 282)"/>
      <ellipse cx="268" cy="282" rx="74" ry="62" transform="rotate(-30 268 282)"/>
      <ellipse cx="110" cy="170" rx="96" ry="76" transform="rotate(-25 110 170)"/>
      <ellipse cx="290" cy="170" rx="96" ry="76" transform="rotate(25 290 170)"/>
      <circle cx="96" cy="160" r="30"/><circle cx="304" cy="160" r="30"/>
      <circle cx="122" cy="300" r="26"/><circle cx="278" cy="300" r="26"/>
      <ellipse cx="200" cy="250" rx="32" ry="105"/>
      <circle cx="200" cy="108" r="52"/>
      <circle cx="179" cy="106" r="11" fill="#000"/><circle cx="182.85" cy="102.15" r="3.3" fill="#fff" stroke="none"/><circle cx="221" cy="106" r="11" fill="#000"/><circle cx="224.85" cy="102.15" r="3.3" fill="#fff" stroke="none"/>
      <path d="M188 128 Q 200 138 212 128" fill="none"/>` },
  ]);
})();
