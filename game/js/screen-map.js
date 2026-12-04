// Peta 20 level BUILD A WORD: jalur berliku 4 zona (MEADOW, HUTAN BAMBU, NGARAI PASIR, PUNCAK SALJU) dengan bintang, gembok, node aktif, dan istana level 20.
var MAP_NODE_POS = [
  [150, 540], [165, 420], [140, 300], [160, 185],
  [395, 185], [380, 300], [400, 420], [385, 540],
  [630, 540], [645, 420], [620, 300], [640, 185],
  [875, 185], [860, 300], [880, 420], [865, 540],
  [1105, 540], [1120, 420], [1095, 300], [1110, 175]
];
function castleSvg(size) {
  var s = size || 120;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 160 160" aria-label="Istana level 20">' +
    '<rect x="30" y="70" width="100" height="70" rx="8" fill="#f4e3c2" stroke="#c9a86a" stroke-width="4"/>' +
    '<rect x="14" y="52" width="30" height="88" rx="7" fill="#eed9ae" stroke="#c9a86a" stroke-width="4"/>' +
    '<rect x="116" y="52" width="30" height="88" rx="7" fill="#eed9ae" stroke="#c9a86a" stroke-width="4"/>' +
    '<path d="M8 56 L29 26 L50 56 Z" fill="#ef4f78"/>' +
    '<path d="M110 56 L131 26 L152 56 Z" fill="#ef4f78"/>' +
    '<path d="M62 72 L80 38 L98 72 Z" fill="#ef4f78"/>' +
    '<rect x="68" y="104" width="24" height="36" rx="10" fill="#8a5c2e"/>' +
    '<rect x="44" y="88" width="14" height="18" rx="6" fill="#ffd23e"/>' +
    '<rect x="102" y="88" width="14" height="18" rx="6" fill="#ffd23e"/>' +
    '<path d="M80 38 L80 16 L98 22 L80 28" fill="#ffd23e" stroke="#d99a00" stroke-width="2"/>' +
    '</svg>';
}
function mapSceneSvg() {
  var pts = MAP_NODE_POS.map(function (p) { return p[0] + "," + p[1]; }).join(" ");
  return '<svg class="map-scene" viewBox="0 0 1280 656" preserveAspectRatio="none" aria-hidden="true">' +
    '<ellipse cx="170" cy="640" rx="330" ry="120" fill="#8fe08a"/>' +
    '<ellipse cx="420" cy="660" rx="300" ry="110" fill="#6fce68"/>' +
    '<g fill="#3da35d"><rect x="330" y="210" width="16" height="330" rx="8"/><rect x="372" y="170" width="16" height="370" rx="8"/><rect x="414" y="230" width="16" height="310" rx="8"/><rect x="456" y="190" width="16" height="350" rx="8"/></g>' +
    '<g fill="#2e7d46"><ellipse cx="338" cy="200" rx="34" ry="14" transform="rotate(-24 338 200)"/><ellipse cx="380" cy="158" rx="36" ry="14" transform="rotate(20 380 158)"/><ellipse cx="422" cy="218" rx="32" ry="13" transform="rotate(-18 422 218)"/><ellipse cx="464" cy="178" rx="34" ry="14" transform="rotate(24 464 178)"/></g>' +
    '<path d="M560 656 L640 470 L720 560 L800 430 L880 656 Z" fill="#f2b25c"/>' +
    '<path d="M600 656 L690 520 L770 590 L840 500 L910 656 Z" fill="#e08a3c"/>' +
    '<path d="M940 656 L1120 300 L1280 560 L1280 656 Z" fill="#dbeafe"/>' +
    '<path d="M1040 470 L1120 300 L1200 470 L1160 430 L1120 470 L1080 430 Z" fill="#ffffff"/>' +
    '<polyline points="' + pts + '" fill="none" stroke="#fff8e7" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>' +
    '<polyline points="' + pts + '" fill="none" stroke="#e8d9a8" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 30" opacity=".8"/>' +
    '<polyline points="' + pts + '" fill="none" stroke="#c9a86a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="12 10"/>' +
    '</svg>';
}
function nodeStarsHtml(stars) {
  var html = "";
  for (var i = 1; i <= 3; i++) html += i <= stars ? "★" : '<span class="off">★</span>';
  return html;
}
function renderMapScreen() {
  var p = App.progress;
  var el = document.getElementById("screen-map");
  var nodes = "";
  for (var n = 1; n <= 20; n++) {
    var pos = MAP_NODE_POS[n - 1];
    var stars = p.stars[n] || 0;
    var locked = n > p.unlocked;
    var isActive = n === p.unlocked && stars === 0;
    var cls = "map-node" + (stars > 0 ? " done" : locked ? " locked" : isActive ? " active-node" : "") + (n === 20 ? " terminus" : "");
    var inner = locked
      ? '<span class="map-node-num">' + n + '</span><span class="map-node-lock">' + lockSvg(15) + "</span>"
      : String(n);
    nodes += '<button class="' + cls + '" data-level="' + n + '" style="left:' + pos[0] + 'px;top:' + pos[1] + 'px" ' + (locked ? "disabled" : "") + '>' + inner + "</button>";
    if (stars > 0) nodes += '<div class="map-node-stars" style="left:' + pos[0] + 'px;top:' + (pos[1] + 30) + 'px">' + nodeStarsHtml(stars) + "</div>";
  }
  el.innerHTML =
    '<div class="map-topbar">' +
      '<button class="btn btn-ghost map-btn" id="map-back">← JUDUL</button>' +
      '<div class="map-logo">BUILD A WORD <span class="gold">★ HURUF EMAS</span></div>' +
      '<div class="spacer"></div>' +
      '<span class="chip">' + coinSvg(20) + ' ' + p.coins + '</span>' +
      '<span class="chip">★ ' + totalStars(p) + ' / 60</span>' +
      '<button class="btn btn-purple map-btn" id="map-misi">MISI</button>' +
      '<button class="btn btn-pink map-btn" id="map-hadiah">HADIAH</button>' +
      '<button class="btn btn-orange map-btn" id="map-toko">TOKO</button>' +
    '</div>' +
    '<div class="map-area">' +
      mapSceneSvg() +
      '<div class="map-zone-label" style="left:36px;top:96px">MEADOW · 1–5</div>' +
      '<div class="map-zone-label" style="left:300px;top:96px">HUTAN BAMBU · 6–10</div>' +
      '<div class="map-zone-label" style="left:596px;top:96px">NGARAI PASIR · 11–15</div>' +
      '<div class="map-zone-label" style="left:766px;top:48px">PUNCAK SALJU · 16–20</div>' +
      '<div class="map-castle" style="left:1056px;top:38px">' + castleSvg(108) + '</div>' +
      nodes +
      '<div class="map-hint">Ketuk level terbuka untuk bermain — lewati <span class="gold">★ HURUF EMAS</span> untuk skor ×2!</div>' +
    '</div>';
  document.getElementById("map-back").addEventListener("click", function () { playClick(); showScreen("title"); });
  document.getElementById("map-misi").addEventListener("click", function () { playClick(); openOverlay("missions"); });
  document.getElementById("map-hadiah").addEventListener("click", function () { playClick(); openOverlay("daily"); });
  document.getElementById("map-toko").addEventListener("click", function () { playClick(); openOverlay("shop"); });
  el.querySelectorAll(".map-node").forEach(function (btn) {
    btn.addEventListener("click", function () {
      playClick();
      startLevel(parseInt(btn.getAttribute("data-level"), 10));
    });
  });
}
