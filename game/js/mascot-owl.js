// Maskot SVG orisinal dari kode: burung hantu kuning bersyal merah dan rubah oranye untuk layar complete.
function owlSvg(size) {
  var s = size || 180;
  return '<svg class="mascot-owl" width="' + s + '" height="' + s + '" viewBox="0 0 200 200" role="img" aria-label="Burung hantu kuning">' +
    '<ellipse cx="100" cy="186" rx="52" ry="8" fill="rgba(60,40,10,.18)"/>' +
    '<path d="M48 84 Q28 34 60 22 Q54 52 66 66 Z" fill="#e8a91c"/>' +
    '<path d="M152 84 Q172 34 140 22 Q146 52 134 66 Z" fill="#e8a91c"/>' +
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
    '<ellipse cx="100" cy="190" rx="54" ry="8" fill="rgba(60,40,10,.18)"/>' +
    '<path d="M130 148 Q188 140 186 92 Q170 126 136 130 Z" fill="#f4842c"/>' +
    '<path d="M172 106 Q186 92 186 92 Q184 118 168 126 Z" fill="#fff3e2"/>' +
    '<path d="M76 164 L73 191 M88 166 L88 191 M112 166 L112 191 M124 164 L127 191" stroke="#7a3b12" stroke-width="6" stroke-linecap="round"/>' +
    '<ellipse cx="100" cy="152" rx="36" ry="24" fill="#f4842c"/>' +
    '<ellipse cx="100" cy="158" rx="20" ry="15" fill="#fff3e2"/>' +
    '<path d="M50 84 L32 12 L90 44 Z" fill="#f4842c"/>' +
    '<path d="M150 84 L168 12 L110 44 Z" fill="#f4842c"/>' +
    '<path d="M56 72 L46 28 L74 46 Z" fill="#7a3b12"/>' +
    '<path d="M144 72 L154 28 L126 46 Z" fill="#7a3b12"/>' +
    '<ellipse cx="100" cy="92" rx="58" ry="54" fill="#f4842c"/>' +
    '<path d="M56 98 Q100 156 144 98 Q130 144 100 146 Q70 144 56 98 Z" fill="#fff3e2"/>' +
    '<circle cx="76" cy="86" r="9" fill="#26324a"/>' +
    '<circle cx="124" cy="86" r="9" fill="#26324a"/>' +
    '<circle cx="79" cy="83" r="3" fill="#ffffff"/>' +
    '<circle cx="127" cy="83" r="3" fill="#ffffff"/>' +
    '<ellipse cx="100" cy="114" rx="11" ry="8" fill="#26324a"/>' +
    '<path d="M100 122 Q100 132 88 134 M100 122 Q100 132 112 134" stroke="#26324a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<circle cx="56" cy="104" r="8" fill="#ffb3a0" opacity=".85"/>' +
    '<circle cx="144" cy="104" r="8" fill="#ffb3a0" opacity=".85"/>' +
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
