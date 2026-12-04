// Suara WebAudio synth tanpa aset: pop jalur, chime kombo naik, buzz invalid, sparkle emas, fanfare menang, tick timer, dan klik tombol.
var audioCtx = null;
var soundEnabled = true;
function ensureAudio() {
  if (!soundEnabled) return null;
  try {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch (e) {
    return null;
  }
}
function setSoundEnabled(on) {
  soundEnabled = !!on;
  return soundEnabled;
}
function tone(freq, durSec, type, gainVal, delaySec, slideTo) {
  var ctx = ensureAudio();
  if (!ctx) return;
  var t0 = ctx.currentTime + (delaySec || 0);
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + durSec);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainVal || 0.12, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + durSec + 0.05);
}
function playPop(step) {
  tone(420 + (step || 0) * 40, 0.09, "sine", 0.1);
}
function playClick() {
  tone(660, 0.06, "triangle", 0.08);
}
function playValid(comboCount) {
  var base = 523 + Math.min(4, comboCount || 0) * 60;
  tone(base, 0.14, "triangle", 0.14);
  tone(base * 1.25, 0.16, "triangle", 0.12, 0.07);
  tone(base * 1.5, 0.2, "sine", 0.1, 0.14);
}
function playGolden() {
  tone(880, 0.16, "sine", 0.14);
  tone(1175, 0.18, "sine", 0.12, 0.08);
  tone(1568, 0.26, "sine", 0.12, 0.16, 2093);
  tone(2637, 0.2, "triangle", 0.07, 0.3);
}
function playInvalid() {
  tone(180, 0.2, "sawtooth", 0.08, 0, 120);
  tone(140, 0.22, "square", 0.05, 0.05, 95);
}
function playTick() {
  tone(980, 0.05, "square", 0.05);
}
function playShuffle() {
  tone(300, 0.12, "triangle", 0.1, 0, 620);
  tone(620, 0.12, "triangle", 0.08, 0.09, 380);
}
function playHint() {
  tone(740, 0.12, "sine", 0.1);
  tone(988, 0.16, "sine", 0.09, 0.09);
}
function playWin() {
  var notes = [523, 659, 784, 1047, 784, 1047, 1319];
  notes.forEach(function (f, i) { tone(f, 0.24, "triangle", 0.13, i * 0.11); });
  tone(1568, 0.5, "sine", 0.1, notes.length * 0.11);
}
function playLose() {
  tone(392, 0.25, "triangle", 0.1);
  tone(330, 0.25, "triangle", 0.1, 0.18);
  tone(262, 0.4, "triangle", 0.1, 0.36, 196);
}
function playStar(step) {
  tone(784 + (step || 0) * 180, 0.22, "sine", 0.12, 0, 1175 + (step || 0) * 220);
}
