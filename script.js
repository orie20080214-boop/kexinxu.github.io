/**
 * ===================================================================
 *  占卜結果資料區  ─  修改此區塊即可自訂所有結果內容
 * ===================================================================
 *
 *  每筆資料結構：
 *  {
 *    type     : 運勢類型名稱
 *    emoji    : 代表 emoji
 *    desc     : 簡短結果說明
 *    aspects  : { work, study, love, money }  ← 各面向
 *        每個面向包含 stars (1-5) 與 text (一句話分析)
 *    quote    : 一句有趣或鼓勵性的結語
 *  }
 */

const FORTUNES = [
  {
    type: "超級大吉",
    emoji: "🌟",
    desc: "今天宇宙的所有能量都向你匯聚！無論做什麼都會順風順水，好運擋都擋不住。抓緊這股氣勢，大膽向前衝吧！",
    aspects: {
      work:  { stars: 5, text: "貴人相助，升遷有望" },
      study: { stars: 5, text: "思維敏捷，過目不忘" },
      love:  { stars: 5, text: "桃花朵朵開，甜蜜滿溢" },
      money: { stars: 5, text: "財源滾滾，意外之財降臨" }
    },
    quote: "✨ 你今天就是主角，全世界都為你打 spotlight！"
  },
  {
    type: "大吉",
    emoji: "🔮",
    desc: "運勢非常好！你的努力即將迎來豐碩的回報，保持目前的步調，好事自然會來敲門。",
    aspects: {
      work:  { stars: 5, text: "專案推進順利，獲得肯定" },
      study: { stars: 4, text: "專注力極佳，效率翻倍" },
      love:  { stars: 4, text: "感情升溫，默契十足" },
      money: { stars: 5, text: "投資眼光精準，收益可期" }
    },
    quote: "🌈 命運女神正在對你微笑，記得微笑回應她！"
  },
  {
    type: "中吉",
    emoji: "🍀",
    desc: "整體運勢不錯！雖然不是大爆發，但穩步前進中。保持積極態度，小確幸會不斷出現。",
    aspects: {
      work:  { stars: 4, text: "工作漸入佳境，穩中求進" },
      study: { stars: 4, text: "學習有突破，要把握節奏" },
      love:  { stars: 3, text: "細水長流，溫馨日常" },
      money: { stars: 4, text: "正財運佳，量入為出更好" }
    },
    quote: "🍀 不急不躁，幸運的四葉草已經在你腳邊了！"
  },
  {
    type: "小吉",
    emoji: "🌸",
    desc: "有小小的好運降臨！雖然不會有驚天動地的變化，但生活中的小驚喜會讓你嘴角上揚。",
    aspects: {
      work:  { stars: 3, text: "按部就班，有小成就" },
      study: { stars: 4, text: "靈光乍現，記得做筆記" },
      love:  { stars: 4, text: "浪漫小驚喜，心花怒放" },
      money: { stars: 3, text: "有小進帳，別衝動消費" }
    },
    quote: "🌸 生活的美好藏在細節裡，慢下來好好品味吧！"
  },
  {
    type: "吉",
    emoji: "☀️",
    desc: "今天是平穩而舒心的一天。沒有大風大浪，適合處理日常事務，享受平凡中的美好。",
    aspects: {
      work:  { stars: 3, text: "穩定執行，適合規劃未來" },
      study: { stars: 3, text: "基礎扎實，穩步學習" },
      love:  { stars: 3, text: "平淡即是真，好好珍惜" },
      money: { stars: 3, text: "財務平穩，適合儲蓄" }
    },
    quote: "☀️ 晴天不必打傘，好好享受當下的陽光吧！"
  },
  {
    type: "末吉",
    emoji: "🌤️",
    desc: "運勢普通偏好，有點像多雲轉晴的天氣。前半段可能有些迷茫，但後半段會越來越順。",
    aspects: {
      work:  { stars: 3, text: "先苦後甜，耐心等待" },
      study: { stars: 3, text: "先理解再記憶效果更好" },
      love:  { stars: 2, text: "需要主動一點才有火花" },
      money: { stars: 3, text: "量力而行，別貪小便宜" }
    },
    quote: "🌤️ 烏雲正在散去，陽光馬上就到！"
  },
  {
    type: "半吉半凶",
    emoji: "🎭",
    desc: "今天的運勢像翹翹板，好壞參半。關鍵在於你的心態——樂觀面對，壞事也能變好事！",
    aspects: {
      work:  { stars: 3, text: "有挑戰也有機會，小心應對" },
      study: { stars: 2, text: "容易分心，需要刻意專注" },
      love:  { stars: 3, text: "溝通是關鍵，多聽少說" },
      money: { stars: 2, text: "有進有出，記得記帳" }
    },
    quote: "🎭 人生就像巧克力，你永遠不知道下一塊是什麼口味！"
  },
  {
    type: "小凶",
    emoji: "🌧️",
    desc: "今天可能會遇到一些小插曲，但別擔心，這些都不是什麼大問題。保持冷靜，一切都會過去的。",
    aspects: {
      work:  { stars: 2, text: "小狀況頻出，仔細檢查" },
      study: { stars: 2, text: "注意力不集中，換個環境試試" },
      love:  { stars: 3, text: "小摩擦可能出現，包容一點" },
      money: { stars: 2, text: "避免大額消費，守住荷包" }
    },
    quote: "🌧️ 下雨天也有下雨天的浪漫，帶把傘就好了！"
  },
  {
    type: "凶",
    emoji: "🌊",
    desc: "今天可能會有些波折，像是在浪裡行舟。但記住，最暗的夜過後就是黎明。沉住氣，你可以的！",
    aspects: {
      work:  { stars: 2, text: "壓力較大，適時休息" },
      study: { stars: 1, text: "效率低迷，別硬撐" },
      love:  { stars: 2, text: "避免爭執，退一步海闊天空" },
      money: { stars: 1, text: "看緊錢包，減少不必要開支" }
    },
    quote: "🌊 暴風雨中學會的技能，晴天時會加倍回報你！"
  },
  {
    type: "大凶",
    emoji: "🌑",
    desc: "別怕！大凶其實代表觸底反彈，最壞的已經過去了。今天就當作是充電日，好好休息，明天一定更好！",
    aspects: {
      work:  { stars: 1, text: "低調行事，韜光養晦" },
      study: { stars: 1, text: "放慢腳步，休息也是學習" },
      love:  { stars: 1, text: "給彼此空間，會更好" },
      money: { stars: 1, text: "守財為上，靜待時機" }
    },
    quote: "🌑 新月是最暗的，但它也預示著滿月的到來！"
  },
  {
    type: "逆轉吉",
    emoji: "🔄",
    desc: "看似不順，實則暗藏轉機！今天遇到的任何困難都是偽裝的機會，危機就是轉機。",
    aspects: {
      work:  { stars: 3, text: "困境中發現新出路" },
      study: { stars: 3, text: "錯題反而讓你更強" },
      love:  { stars: 4, text: "誤會化解後感情更深" },
      money: { stars: 3, text: "失之東隅，收之桑榆" }
    },
    quote: "🔄 每一次跌倒，都是為了學會更優雅地站起來！"
  },
  {
    type: "奇蹟降臨",
    emoji: "💫",
    desc: "恭喜你抽到隱藏籤！今天可能會發生意想不到的好事，保持開放的心態，奇蹟就在轉角處等你。",
    aspects: {
      work:  { stars: 4, text: "意外的好消息即將到來" },
      study: { stars: 4, text: "靈感大爆發，創意無限" },
      love:  { stars: 5, text: "命中注定的相遇" },
      money: { stars: 4, text: "天降好運，驚喜不斷" }
    },
    quote: "💫 相信奇蹟的人，本身就是一個奇蹟！"
  }
];

/* ===================================================================
 *  面向設定  ─  修改此處可自訂面向名稱與圖示
 * =================================================================== */
const ASPECT_META = {
  work:  { label: "工作", icon: "💼" },
  study: { label: "學業", icon: "📚" },
  love:  { label: "愛情", icon: "💕" },
  money: { label: "金錢", icon: "💰" }
};

/* ===================================================================
 *  Canvas 星空背景
 * =================================================================== */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");

  let stars = [];
  const STAR_COUNT = 120;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.3,
        alpha: Math.random(),
        dAlpha: (Math.random() - 0.5) * 0.01
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.dAlpha;
      if (s.alpha <= 0.1 || s.alpha >= 1) s.dAlpha *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 190, 255, ${s.alpha.toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();
  window.addEventListener("resize", () => { resize(); createStars(); });
}

/* ===================================================================
 *  Canvas 水晶球
 * =================================================================== */
function drawCrystalBall(highlight = false) {
  const canvas = document.getElementById("crystalBall");
  const ctx = canvas.getContext("2d");
  const w = canvas.width = 180;
  const h = canvas.height = 180;
  const cx = w / 2, cy = h / 2, r = 72;

  ctx.clearRect(0, 0, w, h);

  // Outer glow
  const glow = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 1.3);
  glow.addColorStop(0, "rgba(167,139,250,0)");
  glow.addColorStop(1, highlight ? "rgba(167,139,250,0.25)" : "rgba(167,139,250,0.1)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Ball body
  const grad = ctx.createRadialGradient(cx - 15, cy - 20, 10, cx, cy, r);
  grad.addColorStop(0, highlight ? "rgba(210, 200, 255, 0.5)" : "rgba(180, 170, 240, 0.35)");
  grad.addColorStop(0.5, highlight ? "rgba(100, 80, 200, 0.4)" : "rgba(80, 60, 170, 0.25)");
  grad.addColorStop(1, "rgba(20, 15, 60, 0.6)");
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Inner sparkle
  ctx.beginPath();
  ctx.arc(cx - 18, cy - 22, 18, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fill();

  // Border ring
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = highlight ? "rgba(167,139,250,0.6)" : "rgba(167,139,250,0.3)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Base
  ctx.beginPath();
  ctx.ellipse(cx, cy + r + 6, 36, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(100, 80, 180, 0.35)";
  ctx.fill();
  ctx.strokeStyle = "rgba(167,139,250,0.25)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Floating particles inside
  const time = Date.now() * 0.001;
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * 2 / 8) * i + time * 0.5;
    const dist = 25 + Math.sin(time + i) * 18;
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    const pr = 1.5 + Math.sin(time * 2 + i) * 0.8;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200, 180, 255, ${0.3 + Math.sin(time + i) * 0.2})`;
    ctx.fill();
  }
}

function animateCrystalBall() {
  drawCrystalBall(false);
  requestAnimationFrame(animateCrystalBall);
}

/* ===================================================================
 *  星星渲染
 * =================================================================== */
function renderStars(count) {
  return "★".repeat(count) + "☆".repeat(5 - count);
}

/* ===================================================================
 *  占卜邏輯
 * =================================================================== */
let isAnimating = false;

function startDivination() {
  if (isAnimating) return;
  isAnimating = true;

  const btn = document.getElementById("divinationBtn");
  const resultSection = document.getElementById("result");
  const wrapper = document.querySelector(".crystal-ball-wrapper");

  // Hide previous result
  resultSection.classList.remove("is-visible");
  btn.classList.add("is-spinning");
  btn.textContent = "✨ 占卜中 ...";
  wrapper.classList.add("is-active");

  // Glow animation on crystal ball
  let frame = 0;
  const glowAnim = setInterval(() => {
    drawCrystalBall(frame % 2 === 0);
    frame++;
  }, 200);

  // Reveal result after delay
  setTimeout(() => {
    clearInterval(glowAnim);
    drawCrystalBall(true);
    wrapper.classList.remove("is-active");

    const fortune = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
    showResult(fortune);

    btn.classList.remove("is-spinning");
    btn.innerHTML = "🔮 再占卜一次";
    isAnimating = false;
  }, 1800);
}

function showResult(fortune) {
  const section = document.getElementById("result");

  document.getElementById("resultType").textContent = fortune.type;
  document.getElementById("resultEmoji").textContent = fortune.emoji;
  document.getElementById("resultDesc").textContent = fortune.desc;
  document.getElementById("resultQuote").textContent = fortune.quote;

  // Build aspects
  const grid = document.getElementById("aspectsGrid");
  grid.innerHTML = "";

  for (const [key, meta] of Object.entries(ASPECT_META)) {
    const data = fortune.aspects[key];
    const div = document.createElement("div");
    div.className = "aspect";
    div.innerHTML = `
      <span class="aspect__icon">${meta.icon}</span>
      <span class="aspect__label">${meta.label}</span>
      <div class="aspect__stars">${renderStars(data.stars)}</div>
      <div class="aspect__text">${data.text}</div>
    `;
    grid.appendChild(div);
  }

  // Show with animation
  section.classList.add("is-visible");
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ===================================================================
 *  初始化
 * =================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initStarfield();
  animateCrystalBall();

  document.getElementById("divinationBtn").addEventListener("click", startDivination);
  document.getElementById("retryBtn").addEventListener("click", startDivination);

  // Crystal ball click also triggers divination
  document.querySelector(".crystal-ball-wrapper").addEventListener("click", startDivination);
});
