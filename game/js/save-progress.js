// Progres tersimpan di localStorage: bintang per level, level terbuka, koin, rekor, streak, misi, hadiah harian, stok toko, dan suara.
var SAVE_KEY = "baw-huruf-emas-v1";
var MISSIONS = [
  { id: "levels5", label: "Selesaikan 5 level", goal: 5, reward: 120 },
  { id: "stars15", label: "Kumpulkan 15 bintang", goal: 15, reward: 150 },
  { id: "golden10", label: "Main 10 kata Huruf Emas", goal: 10, reward: 100 }
];
var DAILY_REWARDS = [30, 40, 50, 60, 80, 100, 150];
var SHOP_ITEMS = [
  { id: "hint3", label: "3× HINT", cost: 60, hint: 3, shuffle: 0 },
  { id: "shuffle3", label: "3× SHUFFLE", cost: 60, hint: 0, shuffle: 3 },
  { id: "pack", label: "Paket 5 HINT + 5 SHUFFLE", cost: 180, hint: 5, shuffle: 5 }
];
function defaultProgress() {
  return {
    stars: {},
    records: {},
    unlocked: 1,
    coins: 120,
    streak: 1,
    lastPlayDay: "",
    hints: 3,
    shuffles: 3,
    sound: true,
    goldenWords: 0,
    levelsDone: 0,
    missionsClaimed: {},
    dailyDay: 0,
    dailyClaimedOn: ""
  };
}
function todayKey(now) {
  var d = now || new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function loadProgress() {
  try {
    var raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultProgress();
    var data = JSON.parse(raw);
    var base = defaultProgress();
    Object.keys(base).forEach(function (k) {
      if (data[k] !== undefined) base[k] = data[k];
    });
    return base;
  } catch (e) {
    return defaultProgress();
  }
}
function saveProgress(progress) {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
  } catch (e) {
    // Penyimpanan penuh atau diblokir: permainan tetap berjalan tanpa simpan.
  }
  return progress;
}
function totalStars(progress) {
  var sum = 0;
  Object.keys(progress.stars || {}).forEach(function (k) { sum += progress.stars[k] || 0; });
  return sum;
}
function awardStars(progress, level, score) {
  var stars = starsForScore(level, score);
  var prev = progress.stars[level] || 0;
  if (stars > prev) progress.stars[level] = stars;
  var prevRecord = progress.records[level] || 0;
  var isRecord = score > prevRecord;
  if (isRecord) progress.records[level] = score;
  if (level >= progress.unlocked && level < 20) progress.unlocked = level + 1;
  if (prev === 0) progress.levelsDone += 1;
  progress.coins += 20 + stars * 15;
  var today = todayKey();
  if (progress.lastPlayDay !== today) {
    var y = new Date(Date.now() - 86400000);
    progress.streak = progress.lastPlayDay === todayKey(y) ? progress.streak + 1 : 1;
    progress.lastPlayDay = today;
  }
  saveProgress(progress);
  return { stars: stars, isRecord: isRecord, record: progress.records[level] };
}
function missionProgress(progress, mission) {
  if (mission.id === "levels5") return Math.min(mission.goal, progress.levelsDone);
  if (mission.id === "stars15") return Math.min(mission.goal, totalStars(progress));
  if (mission.id === "golden10") return Math.min(mission.goal, progress.goldenWords);
  return 0;
}
function claimMission(progress, missionId) {
  var mission = MISSIONS.filter(function (m) { return m.id === missionId; })[0];
  if (!mission || progress.missionsClaimed[missionId]) return false;
  if (missionProgress(progress, mission) < mission.goal) return false;
  progress.missionsClaimed[missionId] = true;
  progress.coins += mission.reward;
  saveProgress(progress);
  return true;
}
function claimDailyReward(progress) {
  var today = todayKey();
  if (progress.dailyClaimedOn === today) return 0;
  var idx = Math.min(DAILY_REWARDS.length - 1, progress.dailyDay);
  var amount = DAILY_REWARDS[idx];
  progress.coins += amount;
  progress.dailyClaimedOn = today;
  progress.dailyDay = (progress.dailyDay + 1) % DAILY_REWARDS.length;
  saveProgress(progress);
  return amount;
}
function buyShopItem(progress, itemId) {
  var item = SHOP_ITEMS.filter(function (s) { return s.id === itemId; })[0];
  if (!item || progress.coins < item.cost) return false;
  progress.coins -= item.cost;
  progress.hints += item.hint;
  progress.shuffles += item.shuffle;
  saveProgress(progress);
  return true;
}
