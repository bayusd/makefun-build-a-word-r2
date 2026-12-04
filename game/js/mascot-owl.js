// Maskot SVG orisinal dari kode: burung hantu kuning bersyal merah dan rubah oranye untuk layar complete.
function owlSvg(size) {
  var s = size || 180;
  return '<svg class="mascot-owl" width="' + s + '" height="' + s + '" viewBox="0 0 200 200" role="img" aria-label="Burung hantu kuning">' +
    '<ellipse cx="100" cy="186" rx="52" ry="8" fill="rgba(60,40,10,.18)"/>' +
    '<path d="M46 62 Q30 30 58 22 Q52 44 62 54 Z" fill="#e8a91c"/>' +
    '<path d="M154 62 Q170 30 142 22 Q148 44 138 54 Z" fill="#e8a91c"/>' +
    '<ellipse cx="100" cy="108" rx="58" ry="66" fill="#ffd23e"/>' +
    '<ellipse cx="100" cy="130" rx="38" ry="42" fill="#fff3c4"/>' +
    '<path d="M44 100 Q22 128 38 154 Q54 138 56 112 Z" fill="#f0b41e"/>' +
    '<path d="M156 100 Q178 128 162 154 Q146 138 144 112 Z" fill="#f0b41e"/>' +
    '<circle cx="76" cy="88" r="21" fill="#ffffff"/>' +
    '<circle cx="124" cy="88" r="21" fill="#ffffff"/>' +
    '<circle cx="78" cy="90" r="11" fill="#26324a"/>' +
    '<circle cx="122" cy="90" r="11" fill="#26324a"/>' +
    '<circle cx="82" cy="85" r="4" fill="#ffffff"/>' +
    '<circle cx="126" cy="85" r="4" fill="#ffffff"/>' +
    '<path d="M92 104 L108 104 L100 116 Z" fill="#ff8a3d"/>' +
    '<circle cx="58" cy="108" r="8" fill="#ffb3a0" opacity=".8"/>' +
    '<circle cx="142" cy="108" r="8" fill="#ffb3a0" opacity=".8"/>' +
    '<path d="M62 140 Q100 156 138 140 L134 154 Q100 168 66 154 Z" fill="#e63946"/>' +
    '<path d="M124 152 L142 152 L138 176 L120 172 Z" fill="#d62839"/>' +
    '<path d="M78 176 L74 188 M86 176 L86 188 M114 176 L114 188 M122 176 L126 188" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round"/>' +
    '</svg>';
}
function owlSmallSvg(size) {
  return owlSvg(size || 72);
}
function foxSvg(size) {
  var s = size || 160;
  return '<svg class="mascot-fox" width="' + s + '" height="' + s + '" viewBox="0 0 200 200" role="img" aria-label="Rubah oranye">' +
    '<ellipse cx="100" cy="188" rx="54" ry="8" fill="rgba(60,40,10,.18)"/>' +
    '<path d="M150 130 Q196 118 188 78 Q172 108 148 112 Z" fill="#f4842c"/>' +
    '<path d="M176 92 Q188 78 188 78 Q186 100 172 110 Z" fill="#fff3e2"/>' +
    '<path d="M52 58 L40 14 L84 38 Z" fill="#f4842c"/>' +
    '<path d="M148 58 L160 14 L116 38 Z" fill="#f4842c"/>' +
    '<path d="M56 50 L50 28 L72 40 Z" fill="#7a3b12"/>' +
    '<path d="M144 50 L150 28 L128 40 Z" fill="#7a3b12"/>' +
    '<ellipse cx="100" cy="104" rx="60" ry="58" fill="#f4842c"/>' +
    '<path d="M52 110 Q100 176 148 110 Q132 162 100 164 Q68 162 52 110 Z" fill="#fff3e2"/>' +
    '<circle cx="76" cy="96" r="9" fill="#26324a"/>' +
    '<circle cx="124" cy="96" r="9" fill="#26324a"/>' +
    '<circle cx="79" cy="93" r="3" fill="#ffffff"/>' +
    '<circle cx="127" cy="93" r="3" fill="#ffffff"/>' +
    '<ellipse cx="100" cy="126" rx="11" ry="8" fill="#26324a"/>' +
    '<path d="M100 134 Q100 144 88 146 M100 134 Q100 144 112 146" stroke="#26324a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<circle cx="56" cy="116" r="8" fill="#ffb3a0" opacity=".85"/>' +
    '<circle cx="144" cy="116" r="8" fill="#ffb3a0" opacity=".85"/>' +
    '<path d="M72 178 L68 190 M84 178 L84 190 M116 178 L116 190 M128 178 L132 190" stroke="#7a3b12" stroke-width="5" stroke-linecap="round"/>' +
    '</svg>';
}
function starSvg(filled, size) {
  var s = size || 54;
  var fill = filled ? "#ffc21f" : "#c9cfda";
  var stroke = filled ? "#d99a00" : "#9aa3b5";
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true">' +
    '<path d="M50 6 L62 38 L96 39 L69 60 L79 93 L50 73 L21 93 L31 60 L4 39 L38 38 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="5" stroke-linejoin="round"/></svg>';
}
function lockSvg(size) {
  var s = size || 26;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true">' +
    '<path d="M30 46 V32 a20 20 0 0 1 40 0 V46" fill="none" stroke="#5b6474" stroke-width="10"/>' +
    '<rect x="22" y="44" width="56" height="42" rx="9" fill="#8a93a5"/>' +
    '<circle cx="50" cy="63" r="7" fill="#eef1f6"/></svg>';
}
function coinSvg(size) {
  var s = size || 24;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="42" fill="#ffc21f" stroke="#d99a00" stroke-width="7"/>' +
    '<text x="50" y="66" text-anchor="middle" font-size="44" font-weight="900" fill="#8a5c00">C</text></svg>';
}
