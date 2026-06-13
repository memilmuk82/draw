// --- UCL SYNTHESIZER ENGINE (Web Audio API) ---
class UCLSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }
  
  init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTick() {
    if (this.muted) return;
    this.init();
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(120, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  playStir() {
    if (this.muted) return;
    this.init();
    
    const now = this.ctx.currentTime;
    for (let i = 0; i < 6; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(80 + Math.random() * 40, now + i * 0.05);
      
      gain.gain.setValueAtTime(0.04, now + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.04);
      
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.04);
    }
  }

  playPop() {
    if (this.muted) return;
    this.init();
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playAnthem() {
    if (this.muted) return;
    this.init();
    
    const now = this.ctx.currentTime;
    
    const playSynthNode = (freq, start, duration, type = 'sawtooth', vol = 0.05) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(vol, start + 0.05);
      gain.gain.exponentialRampToValueAtTime(vol * 0.8, start + duration - 0.05);
      gain.gain.linearRampToValueAtTime(0.001, start + duration);
      
      osc.start(start);
      osc.stop(start + duration);
    };

    playSynthNode(130.81, now, 0.4, 'sine', 0.1);  // C3
    playSynthNode(146.83, now + 0.4, 0.4, 'sine', 0.1);  // D3
    playSynthNode(196.00, now + 0.8, 1.2, 'sine', 0.1);  // G3

    playSynthNode(261.63, now, 0.4, 'triangle', 0.06);
    playSynthNode(329.63, now, 0.4, 'triangle', 0.06);
    playSynthNode(392.00, now, 0.4, 'triangle', 0.06);

    playSynthNode(293.66, now + 0.4, 0.4, 'triangle', 0.06);
    playSynthNode(369.99, now + 0.4, 0.4, 'triangle', 0.06);
    playSynthNode(440.00, now + 0.4, 0.4, 'triangle', 0.06);

    playSynthNode(392.00, now + 0.8, 1.2, 'triangle', 0.08);
    playSynthNode(493.88, now + 0.8, 1.2, 'triangle', 0.08);
    playSynthNode(587.33, now + 0.8, 1.2, 'triangle', 0.08);

    playSynthNode(392.00, now, 0.2, 'sawtooth', 0.05);
    playSynthNode(523.25, now + 0.2, 0.2, 'sawtooth', 0.05);
    playSynthNode(493.88, now + 0.4, 0.2, 'sawtooth', 0.05);
    playSynthNode(523.25, now + 0.6, 0.6, 'sawtooth', 0.06);

    playSynthNode(392.00, now + 1.2, 0.8, 'sawtooth', 0.07); // G4
    playSynthNode(493.88, now + 1.2, 0.8, 'sawtooth', 0.07); // B4
    playSynthNode(587.33, now + 1.2, 0.8, 'sawtooth', 0.07); // D5
    playSynthNode(783.99, now + 1.2, 0.8, 'sawtooth', 0.05); // G5
  }
}

const sounds = new UCLSoundEngine();

// Sound toggle UI event
const toggleSoundBtn = document.getElementById('toggle-sound-btn');
toggleSoundBtn.addEventListener('click', () => {
  sounds.muted = !sounds.muted;
  if (sounds.muted) {
    toggleSoundBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    toggleSoundBtn.className = 'w-10 h-10 rounded-xl bg-rose-950/40 border border-rose-900/30 text-rose-400 flex items-center justify-center transition-colors';
  } else {
    toggleSoundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    toggleSoundBtn.className = 'w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors border border-slate-700';
    sounds.init();
  }
});


// --- CANVAS CONFETTI PHYSICS ENGINE ---
const canvasConfetti = document.getElementById('confetti-canvas');
const ctxConfetti = canvasConfetti.getContext('2d');
let confettiActive = false;
let confettiList = [];

function resizeCanvas() {
  canvasConfetti.width = window.innerWidth;
  canvasConfetti.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
  constructor(x, y, side) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 6;
    this.color = Math.random() > 0.3 ? `hsl(${45 + Math.random() * 15}, 90%, 55%)` : `hsl(${220 + Math.random() * 20}, 90%, 55%)`; // Gold & Blue
    this.angle = Math.random() * Math.PI * 2;
    this.rotationSpeed = Math.random() * 0.1 - 0.05;
    this.velocityX = (side === 'left' ? 1 : -1) * (Math.random() * 8 + 4);
    this.velocityY = -(Math.random() * 14 + 10);
    this.gravity = 0.35;
    this.drag = 0.985;
  }
  
  update() {
    this.velocityX *= this.drag;
    this.velocityY += this.gravity;
    this.x += this.velocityX;
    this.y += this.velocityY;
    this.angle += this.rotationSpeed;
  }
  
  draw() {
    ctxConfetti.save();
    ctxConfetti.translate(this.x, this.y);
    ctxConfetti.rotate(this.angle);
    ctxConfetti.fillStyle = this.color;
    ctxConfetti.shadowColor = this.color;
    ctxConfetti.shadowBlur = 4;
    ctxConfetti.fillRect(-this.size/2, -this.size/2, this.size, this.size);
    ctxConfetti.restore();
  }
}

function spawnConfetti() {
  for (let i = 0; i < 60; i++) {
    confettiList.push(new ConfettiParticle(50, canvasConfetti.height - 50, 'left'));
  }
  for (let i = 0; i < 60; i++) {
    confettiList.push(new ConfettiParticle(canvasConfetti.width - 50, canvasConfetti.height - 50, 'right'));
  }
  if (!confettiActive) {
    confettiActive = true;
    animateConfetti();
  }
}

function animateConfetti() {
  ctxConfetti.clearRect(0, 0, canvasConfetti.width, canvasConfetti.height);
  for (let i = confettiList.length - 1; i >= 0; i--) {
    const p = confettiList[i];
    p.update();
    p.draw();
    if (p.y > canvasConfetti.height + 20 || p.x < -20 || p.x > canvasConfetti.width + 20) {
      confettiList.splice(i, 1);
    }
  }
  
  if (confettiList.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiActive = false;
    ctxConfetti.clearRect(0, 0, canvasConfetti.width, canvasConfetti.height);
  }
}


// --- GLASS BOWL BALL PHYSICS SIMULATION (2D Canvas) ---
const bowlCanvas = document.getElementById('glass-bowl-canvas');
const bowlCtx = bowlCanvas.getContext('2d');
let balls = [];
let isMixing = false;
let drawnBall = null;
let mixEndTime = 0;
let pickedWinner = "";

class DrawBall {
  constructor(x, y, index) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = (Math.random() - 0.5) * 6;
    this.radius = 14;
    this.colorLeft = '#ffffff';
    this.colorRight = '#1d4ed8'; // Blue capsule
    this.index = index;
    this.isFloating = false;
    this.floatSpeed = 3.5;
  }

  update(bowlX, bowlY, bowlRadius) {
    if (this.isFloating) {
      this.y -= this.floatSpeed;
      return;
    }

    this.vx *= 0.99;
    this.vy *= 0.99;

    this.x += this.vx;
    this.y += this.vy;

    const dx = this.x - bowlX;
    const dy = this.y - bowlY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist + this.radius > bowlRadius) {
      const nx = dx / dist;
      const ny = dy / dist;
      
      const dot = this.vx * nx + this.vy * ny;
      this.vx = (this.vx - 2 * dot * nx) * 0.9;
      this.vy = (this.vy - 2 * dot * ny) * 0.9;

      this.x = bowlX + nx * (bowlRadius - this.radius);
      this.y = bowlY + ny * (bowlRadius - this.radius);

      if (Math.abs(this.vx) + Math.abs(this.vy) > 0.8) {
        sounds.playTick();
      }
    }
  }

  draw() {
    bowlCtx.save();
    bowlCtx.translate(this.x, this.y);

    bowlCtx.beginPath();
    bowlCtx.arc(0, 0, this.radius, Math.PI / 2, (3 * Math.PI) / 2);
    bowlCtx.fillStyle = this.colorLeft;
    bowlCtx.fill();

    bowlCtx.beginPath();
    bowlCtx.arc(0, 0, this.radius, (3 * Math.PI) / 2, Math.PI / 2);
    bowlCtx.fillStyle = this.colorRight;
    bowlCtx.fill();

    bowlCtx.beginPath();
    bowlCtx.moveTo(0, -this.radius);
    bowlCtx.lineTo(0, this.radius);
    bowlCtx.strokeStyle = '#000000';
    bowlCtx.lineWidth = 1;
    bowlCtx.stroke();

    bowlCtx.beginPath();
    bowlCtx.arc(-this.radius/3, -this.radius/3, this.radius/4, 0, Math.PI*2);
    bowlCtx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    bowlCtx.fill();

    bowlCtx.restore();
  }
}

// Synchronize balls count in bowl to match remaining eligible items count
function syncBowlBalls(poolCount) {
  if (balls.length === poolCount && balls.length > 0) return;
  
  balls = [];
  const bowlX = bowlCanvas.width / 2;
  const bowlY = bowlCanvas.height / 2 + 10;
  const spreadRadius = 75;

  for (let i = 0; i < poolCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * spreadRadius;
    const x = bowlX + Math.cos(angle) * dist;
    const y = bowlY + Math.sin(angle) * dist;
    balls.push(new DrawBall(x, y, i));
  }
}

function updateBowlPhysics() {
  const bowlX = bowlCanvas.width / 2;
  const bowlY = bowlCanvas.height / 2 + 10;
  const bowlRadius = 110;

  bowlCtx.clearRect(0, 0, bowlCanvas.width, bowlCanvas.height);

  // Draw glass support bowl back half
  bowlCtx.beginPath();
  bowlCtx.arc(bowlX, bowlY, bowlRadius + 6, 0, Math.PI, false);
  bowlCtx.lineTo(bowlX - bowlRadius - 6, bowlY - 30);
  bowlCtx.lineTo(bowlX + bowlRadius + 6, bowlY - 30);
  bowlCtx.closePath();
  
  const rimGrad = bowlCtx.createLinearGradient(bowlX - bowlRadius, bowlY, bowlX + bowlRadius, bowlY);
  rimGrad.addColorStop(0, '#f59e0b');
  rimGrad.addColorStop(0.5, '#fef08a');
  rimGrad.addColorStop(1, '#f59e0b');
  
  bowlCtx.strokeStyle = rimGrad;
  bowlCtx.lineWidth = 4;
  bowlCtx.stroke();
  bowlCtx.fillStyle = 'rgba(15, 23, 42, 0.5)';
  bowlCtx.fill();

  // Glass highlights
  bowlCtx.beginPath();
  bowlCtx.arc(bowlX, bowlY, bowlRadius - 10, Math.PI * 0.7, Math.PI * 0.95);
  bowlCtx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  bowlCtx.lineWidth = 5;
  bowlCtx.stroke();

  // Draw remaining ball count label
  bowlCtx.fillStyle = 'rgba(251, 191, 36, 0.2)';
  bowlCtx.font = 'bold 36px Inter';
  bowlCtx.textAlign = 'center';
  bowlCtx.fillText(balls.length, bowlX, bowlY + 20);

  if (isMixing) {
    if (Date.now() < mixEndTime) {
      balls.forEach(ball => {
        if (Math.random() < 0.2) {
          ball.vx += (Math.random() - 0.5) * 8;
          ball.vy += (Math.random() - 0.5) * 8;
          sounds.playStir();
        }
      });
    } else {
      isMixing = false;
      drawOneBallFromBowl();
    }
  }

  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      const b1 = balls[i];
      const b2 = balls[j];
      if (b1.isFloating || b2.isFloating) continue;

      const dx = b2.x - b1.x;
      const dy = b2.y - b1.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const minDist = b1.radius + b2.radius;

      if (dist < minDist) {
        const nx = dx / dist;
        const ny = dy / dist;
        
        const overlap = minDist - dist;
        b1.x -= nx * overlap * 0.5;
        b1.y -= ny * overlap * 0.5;
        b2.x += nx * overlap * 0.5;
        b2.y += ny * overlap * 0.5;

        const kx = b1.vx - b2.vx;
        const ky = b1.vy - b2.vy;
        const p = 2 * (kx * nx + ky * ny) / 2;

        b1.vx -= p * nx;
        b1.vy -= p * ny;
        b2.vx += p * nx;
        b2.vy += p * ny;

        if (Math.abs(b1.vx) + Math.abs(b2.vx) > 1.2) {
          sounds.playTick();
        }
      }
    }
  }

  balls.forEach((ball, idx) => {
    ball.update(bowlX, bowlY, bowlRadius);
    if (ball.isFloating && ball.y < bowlY - 140) {
      triggerCapsuleRevealModal();
      balls.splice(idx, 1);
      drawnBall = null;
    } else {
      ball.draw();
    }
  });

  requestAnimationFrame(updateBowlPhysics);
}

function drawOneBallFromBowl() {
  if (balls.length === 0) return;
  const idx = Math.floor(Math.random() * balls.length);
  drawnBall = balls[idx];
  drawnBall.isFloating = true;
  drawnBall.vx = 0;
  drawnBall.vy = 0;
}


// --- SEED-BASED ROSTER & UCL RIGGING MATRIX STATE ---
const SAMPLE_SEEDS = {
  seed1: ["강도현", "김민수", "박민재", "서아윤", "이승우", "이영희", "장우진", "최민서"],
  seed2: ["김도영", "김지우", "박소율", "안수민", "윤서현", "이하은", "정예준", "최수현"],
  seed3: ["김서준", "박서연", "박준우", "오세준", "이민아", "정다은", "정하윤", "최윤우"],
  seed4: ["김지아", "성민규", "이준서", "조예은", "한지민", "황지우", "홍길동", "임꺽정"]
};

let drawMode = 'student'; // 'student' (individual) or 'division' (group seeds)
let activeRosterSeed = 1; // 1, 2, 3, 4 tab selection in editor

// Roster object holding seeds
let rosters = {
  seed1: [],
  seed2: [],
  seed3: [],
  seed4: []
};

let excludedStudents = []; // Flat list of drawn names
let rigMatrix = {}; // Matrix object: { "Group A": { 1: "name", 2: "name"... } }
let drawCount = 1; // Jo/Group count (1 to 8)
let drawQueueRemaining = 0;

// Load rosters from localStorage
function loadRosterData() {
  const stored = localStorage.getItem('ucl_seed_roster');
  if (stored) {
    rosters = JSON.parse(stored);
  } else {
    rosters = JSON.parse(JSON.stringify(SAMPLE_SEEDS));
    saveRosterData();
  }

  // Load rigging matrix
  const storedRig = localStorage.getItem('ucl_rig_matrix');
  if (storedRig) {
    rigMatrix = JSON.parse(storedRig);
  } else {
    initRigMatrix();
  }

  excludedStudents = [];
  updateUI();
  updateRiggingModalUI();
  syncBowlForCurrentDrawState();
}

function saveRosterData() {
  localStorage.setItem('ucl_seed_roster', JSON.stringify(rosters));
}

function initRigMatrix() {
  rigMatrix = {};
  const groups = ["Group A", "Group B", "Group C", "Group D", "Group E", "Group F", "Group G", "Group H"];
  groups.forEach(g => {
    rigMatrix[g] = { 1: "", 2: "", 3: "", 4: "" };
  });
}

// Dynamically check and sync balls for current draw mode/state
function syncBowlForCurrentDrawState() {
  const excludeCheckbox = document.getElementById('exclude-winners');
  
  if (drawMode === 'student') {
    // Student mode combines all seeds
    const allPool = [...rosters.seed1, ...rosters.seed2, ...rosters.seed3, ...rosters.seed4];
    const eligiblePool = excludeCheckbox.checked 
      ? allPool.filter(s => !excludedStudents.includes(s))
      : allPool;
    syncBowlBalls(eligiblePool.length);
  } else {
    // Group mode draws seed by seed
    const activeSeedNum = getCurrentActiveSeedNumber();
    if (activeSeedNum <= 4) {
      const seedKey = 'seed' + activeSeedNum;
      const seedPool = rosters[seedKey] || [];
      const eligiblePool = excludeCheckbox.checked 
        ? seedPool.filter(s => !excludedStudents.includes(s))
        : seedPool;
      syncBowlBalls(eligiblePool.length);
    } else {
      syncBowlBalls(0); // All 4 seeds drawn
    }
  }
}

// Compute the current active seed stage based on drawn count in division mode
function getCurrentActiveSeedNumber() {
  if (drawMode === 'student') return 1;
  const drawnCount = excludedStudents.length;
  // first drawCount entries are Seed 1, next drawCount are Seed 2, etc.
  return Math.floor(drawnCount / drawCount) + 1;
}

// Update badges, counts, headers and presentation boards
function updateUI() {
  // Update total counts
  const totalCount = rosters.seed1.length + rosters.seed2.length + rosters.seed3.length + rosters.seed4.length;
  document.getElementById('body-student-count').textContent = totalCount;

  // Active roster list title
  document.getElementById('roster-view-title').textContent = `시드 ${activeRosterSeed} 대기 리스트 (${rosters['seed' + activeRosterSeed].length}명)`;
  document.getElementById('input-seed-label').textContent = `시드 ${activeRosterSeed} 명단 등록 (줄바꿈/쉼표 구분)`;

  // Update Roster Badges
  const container = document.getElementById('students-badge-container');
  container.innerHTML = '';
  
  const activeSeedKey = 'seed' + activeRosterSeed;
  const currentSeedList = rosters[activeSeedKey] || [];

  if (currentSeedList.length === 0) {
    container.innerHTML = `<div class="text-slate-500 text-xs text-center py-8">시드 ${activeRosterSeed}에 등록된 대상이 없습니다.</div>`;
  } else {
    currentSeedList.forEach((name) => {
      const isDrawn = excludedStudents.includes(name);
      const badge = document.createElement('span');
      badge.className = `inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
        isDrawn 
        ? 'bg-slate-950/40 text-slate-600 border-slate-900/40 line-through' 
        : 'bg-indigo-950/40 text-indigo-300 border-indigo-900/40 hover:bg-indigo-900/30'
      }`;
      badge.innerHTML = `
        <span>${name}</span>
        <button class="remove-student-btn text-slate-500 hover:text-red-400 transition-colors ml-0.5" data-name="${name}">
          <i class="fa-solid fa-circle-xmark text-[10px]"></i>
        </button>
      `;
      container.appendChild(badge);
    });
  }

  // Remove Roster badge click listener
  document.querySelectorAll('.remove-student-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nameToRemove = btn.getAttribute('data-name');
      const activeSeedKey = 'seed' + activeRosterSeed;
      rosters[activeSeedKey] = rosters[activeSeedKey].filter(name => name !== nameToRemove);
      excludedStudents = excludedStudents.filter(name => name !== nameToRemove);
      saveRosterData();
      
      // Clean matrix
      const groups = Object.keys(rigMatrix);
      groups.forEach(g => {
        for (let s = 1; s <= 4; s++) {
          if (rigMatrix[g][s] === nameToRemove) rigMatrix[g][s] = "";
        }
      });
      localStorage.setItem('ucl_rig_matrix', JSON.stringify(rigMatrix));

      syncBowlForCurrentDrawState();
      updateUI();
      updateRiggingModalUI();
    });
  });

  // Render Draw Step Banner Status
  const banner = document.getElementById('active-draw-step-banner');
  if (drawMode === 'student') {
    banner.innerHTML = `<i class="fa-solid fa-graduation-cap text-indigo-400"></i><span>학생 개인 추첨 진행 중 (순서 발표)</span>`;
  } else {
    const activeSeedNum = getCurrentActiveSeedNumber();
    if (activeSeedNum <= 4) {
      const label = activeSeedNum === 1 ? '👑 시드 1 (조장)' : `시드 ${activeSeedNum}`;
      banner.innerHTML = `<i class="fa-solid fa-trophy text-amber-400 animate-pulse"></i><span>현재 추첨 단계: ${label} 조 배정 중</span>`;
    } else {
      banner.innerHTML = `<i class="fa-solid fa-check-double text-green-400"></i><span>조 추첨 완료! 모든 시드 매치 확정</span>`;
    }
  }

  // Render bottom Board
  const boardSectionTitle = document.getElementById('board-section-title');
  const boardContainer = document.getElementById('ucl-group-board-container');
  boardContainer.innerHTML = '';

  if (drawMode === 'division') {
    // --- GROUP STAGE BOARD ---
    boardSectionTitle.innerHTML = `<i class="fa-solid fa-cubes text-amber-400 text-xl"></i><h2 class="text-xl font-black text-slate-200 uppercase tracking-widest">UCL Group Stage Board (분단 조 편성 결과)</h2>`;
    
    const uclGroups = ["Group A", "Group B", "Group C", "Group D", "Group E", "Group F", "Group G", "Group H"];
    const activeGroupsCount = Math.max(1, Math.min(drawCount, 8));
    const activeGroups = uclGroups.slice(0, activeGroupsCount);

    let gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
    if (activeGroupsCount === 1) gridCols = "grid-cols-1 max-w-md mx-auto";
    else if (activeGroupsCount === 2) gridCols = "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto";
    else if (activeGroupsCount === 4) gridCols = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
    else if (activeGroupsCount >= 5) gridCols = "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

    boardContainer.className = `grid gap-6 ${gridCols}`;

    activeGroups.forEach((groupName, groupIdx) => {
      // Collect members belonging to this group index
      // member 0 (Seed 1) at index groupIdx
      // member 1 (Seed 2) at index activeGroupsCount + groupIdx
      // member 2 (Seed 3) at index 2*activeGroupsCount + groupIdx...
      const groupMembers = [];
      for (let s = 0; s < 4; s++) {
        const indexInDrawn = s * activeGroupsCount + groupIdx;
        if (indexInDrawn < excludedStudents.length) {
          groupMembers.push(excludedStudents[indexInDrawn]);
        }
      }

      const leaderName = groupMembers[0] || '미배정';
      const seed2Name = groupMembers[1] || '미배정';
      const seed3Name = groupMembers[2] || '미배정';
      const seed4Name = groupMembers[3] || '미배정';

      const groupDiv = document.createElement('div');
      groupDiv.className = 'bg-slate-950/70 border border-indigo-950 rounded-2xl p-4 flex flex-col justify-between star-glow-indigo min-h-[185px]';
      groupDiv.innerHTML = `
        <div class="flex justify-between items-center mb-3 border-b border-indigo-900/40 pb-1.5">
          <span class="text-xs font-black tracking-widest text-amber-400 uppercase">${groupName}</span>
          <span class="text-[10px] bg-indigo-950 text-indigo-300 px-1.5 py-0.5 rounded font-mono">${groupMembers.length}/4</span>
        </div>
        <div class="flex-grow space-y-1.5">
          <!-- Seed 1: Leader -->
          <div class="flex justify-between items-center bg-amber-500/10 px-2 py-1 rounded-lg border border-amber-500/20 text-xs">
            <span class="text-amber-400 font-bold text-[9px]">👑 시드 1</span>
            <span class="text-amber-200 font-black truncate max-w-[100px]">${leaderName}</span>
          </div>
          <!-- Seed 2 -->
          <div class="flex justify-between items-center bg-slate-900/60 px-2 py-1 rounded-lg border border-indigo-900/20 text-xs">
            <span class="text-slate-400 text-[9px]">시드 2</span>
            <span class="text-slate-200 font-bold truncate max-w-[100px]">${seed2Name}</span>
          </div>
          <!-- Seed 3 -->
          <div class="flex justify-between items-center bg-slate-900/60 px-2 py-1 rounded-lg border border-indigo-900/20 text-xs">
            <span class="text-slate-400 text-[9px]">시드 3</span>
            <span class="text-slate-200 font-bold truncate max-w-[100px]">${seed3Name}</span>
          </div>
          <!-- Seed 4 -->
          <div class="flex justify-between items-center bg-slate-900/60 px-2 py-1 rounded-lg border border-indigo-900/20 text-xs">
            <span class="text-slate-400 text-[9px]">시드 4</span>
            <span class="text-slate-200 font-bold truncate max-w-[100px]">${seed4Name}</span>
          </div>
        </div>
      `;
      boardContainer.appendChild(groupDiv);
    });

  } else {
    // --- PRESENTATION TIMELINE BOARD ---
    boardSectionTitle.innerHTML = `<i class="fa-solid fa-list-ol text-amber-400 text-xl"></i><h2 class="text-xl font-black text-slate-200 uppercase tracking-widest">Presentation Order Board (발표 선발 순서)</h2>`;
    boardContainer.className = "grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4";

    if (excludedStudents.length === 0) {
      boardContainer.className = "block w-full text-center py-12 bg-slate-950/40 border border-indigo-950 rounded-2xl";
      boardContainer.innerHTML = `<div class="text-slate-500 text-sm">아직 선발된 발표자가 없습니다. 상단에서 추첨을 시작하세요.</div>`;
    } else {
      excludedStudents.forEach((name, index) => {
        const orderDiv = document.createElement('div');
        orderDiv.className = 'bg-slate-950/60 border border-indigo-950 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-lg star-glow-indigo relative overflow-hidden';
        orderDiv.innerHTML = `
          <div class="absolute -top-6 -right-6 w-12 h-12 bg-indigo-500/10 rounded-full blur-xl pointer-events-none"></div>
          <span class="text-[10px] text-amber-400 font-bold uppercase tracking-widest font-mono mb-2">${index + 1}순위 발표</span>
          <span class="text-lg font-black text-slate-100">${name}</span>
        `;
        boardContainer.appendChild(orderDiv);
      });
    }
  }
}

// Tab Switch event listeners for editor
document.querySelectorAll('.seed-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.seed-tab-btn').forEach(b => {
      b.classList.remove('bg-indigo-600', 'text-white', 'shadow');
      b.classList.add('text-slate-400', 'hover:text-slate-200');
    });
    btn.classList.add('bg-indigo-600', 'text-white', 'shadow');
    btn.classList.remove('text-slate-400', 'hover:text-slate-200');
    
    activeRosterSeed = parseInt(btn.getAttribute('data-seed'), 10);
    updateUI();
  });
});

// Mode tab clicks (Individual vs Group)
const modeStudentBtn = document.getElementById('mode-student-btn');
const modeDivisionBtn = document.getElementById('mode-division-btn');
const countWrapper = document.getElementById('draw-count-control-wrapper');

function switchMode(newMode) {
  if (isMixing || drawQueueRemaining > 0) return;
  if (drawMode === newMode) return;

  drawMode = newMode;
  excludedStudents = [];
  
  if (drawMode === 'student') {
    modeStudentBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all bg-indigo-600 text-white shadow';
    modeDivisionBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all text-slate-400 hover:text-slate-200';
    countWrapper.classList.add('hidden');
  } else {
    modeDivisionBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all bg-indigo-600 text-white shadow';
    modeStudentBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all text-slate-400 hover:text-slate-200';
    countWrapper.classList.remove('hidden');
  }

  syncBowlForCurrentDrawState();
  updateUI();
}

modeStudentBtn.addEventListener('click', () => switchMode('student'));
modeDivisionBtn.addEventListener('click', () => switchMode('division'));

// Set group count size click listeners
document.querySelectorAll('.count-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (isMixing || drawQueueRemaining > 0) return;
    
    document.querySelectorAll('.count-btn').forEach(b => {
      b.classList.remove('bg-amber-500', 'text-slate-950', 'shadow');
      b.classList.add('text-slate-400', 'hover:text-slate-200');
    });
    btn.classList.add('bg-amber-500', 'text-slate-950', 'shadow');
    btn.classList.remove('text-slate-400', 'hover:text-slate-200');

    drawCount = parseInt(btn.getAttribute('data-count'), 10);
    excludedStudents = []; // reset drawing on group count change
    syncBowlForCurrentDrawState();
    updateUI();
    updateRiggingModalUI();
  });
});

// Add roster items
document.getElementById('add-names-btn').addEventListener('click', () => {
  const rawInput = document.getElementById('bulk-names-input').value.trim();
  if (!rawInput) return;

  const newNames = rawInput.split(/[\n,]+/)
    .map(n => n.trim())
    .filter(n => n.length > 0);

  const activeSeedKey = 'seed' + activeRosterSeed;
  const currentList = rosters[activeSeedKey] || [];
  
  // Filter duplicates
  const filtered = newNames.filter(n => !currentList.includes(n));
  if (filtered.length > 0) {
    rosters[activeSeedKey] = [...currentList, ...filtered];
    saveRosterData();
    syncBowlForCurrentDrawState();
    updateUI();
    updateRiggingModalUI();
    document.getElementById('bulk-names-input').value = '';
  }
});

// Load sample roster
document.getElementById('load-sample-btn').addEventListener('click', () => {
  if (confirm('현재 명단을 비우고 32명의 샘플 조 편성용 명단(시드별 8명)으로 교체하시겠습니까?')) {
    rosters = JSON.parse(JSON.stringify(SAMPLE_SEEDS));
    excludedStudents = [];
    initRigMatrix();
    saveRosterData();
    localStorage.setItem('ucl_rig_matrix', JSON.stringify(rigMatrix));
    
    syncBowlForCurrentDrawState();
    updateUI();
    updateRiggingModalUI();
  }
});

// Reset Roster
document.getElementById('reset-roster-btn').addEventListener('click', () => {
  if (confirm('정말로 모든 시드의 명단을 완전히 비우시겠습니까?')) {
    rosters = { seed1: [], seed2: [], seed3: [], seed4: [] };
    excludedStudents = [];
    initRigMatrix();
    saveRosterData();
    localStorage.setItem('ucl_rig_matrix', JSON.stringify(rigMatrix));
    
    syncBowlForCurrentDrawState();
    updateUI();
    updateRiggingModalUI();
  }
});

// Reset Exclusions
document.getElementById('reset-history-btn').addEventListener('click', () => {
  excludedStudents = [];
  syncBowlForCurrentDrawState();
  updateUI();
  alert('추첨 배정 결과가 완전히 초기화되었습니다. 다시 처음부터 추첨을 진행할 수 있습니다.');
});


// --- TRIGGER DRAW CYCLE FLOW ---
function startDrawFlow() {
  if (isMixing || drawQueueRemaining > 0) return;

  const excludeCheckbox = document.getElementById('exclude-winners');
  
  if (drawMode === 'student') {
    // Individual mode: draws 1 target at a time
    const allPool = [...rosters.seed1, ...rosters.seed2, ...rosters.seed3, ...rosters.seed4];
    const eligiblePool = excludeCheckbox.checked 
      ? allPool.filter(s => !excludedStudents.includes(s))
      : allPool;

    if (eligiblePool.length === 0) {
      alert('추첨 가능한 대기 학생이 없습니다.');
      return;
    }
    
    sounds.init();
    drawQueueRemaining = 1;
    executeSingleDrawCycle();

  } else {
    // Group mode: draws all remaining slots for the current active seed (which is drawCount)
    // E.g., if we draw for Seed 1, we draw drawCount times.
    const activeSeedNum = getCurrentActiveSeedNumber();
    if (activeSeedNum > 4) {
      alert('모든 시드(1~4)의 조 배정이 완료되었습니다.');
      return;
    }

    const seedKey = 'seed' + activeSeedNum;
    const seedPool = rosters[seedKey] || [];
    const eligiblePool = excludeCheckbox.checked 
      ? seedPool.filter(s => !excludedStudents.includes(s))
      : seedPool;

    const neededCount = Math.max(1, Math.min(drawCount, 8));
    
    if (eligiblePool.length === 0) {
      alert(`시드 ${activeSeedNum}의 대기 인원이 없습니다. 시드 명단을 등록해 주세요.`);
      return;
    }

    if (eligiblePool.length < neededCount) {
      alert(`시드 ${activeSeedNum}의 남은 인원(${eligiblePool.length}명)이 조 개수(${neededCount}개)보다 적어 추첨할 수 없습니다.`);
      return;
    }

    sounds.init();
    drawQueueRemaining = neededCount;
    executeSingleDrawCycle();
  }
}

function executeSingleDrawCycle() {
  if (drawQueueRemaining <= 0) return;

  document.getElementById('spin-btn').disabled = true;
  document.getElementById('spin-btn').classList.add('opacity-50', 'cursor-not-allowed');

  const excludeCheckbox = document.getElementById('exclude-winners');
  
  let winner = null;
  let currentSeedNum = 1;

  if (drawMode === 'student') {
    const allPool = [...rosters.seed1, ...rosters.seed2, ...rosters.seed3, ...rosters.seed4];
    const eligiblePool = excludeCheckbox.checked 
      ? allPool.filter(s => !excludedStudents.includes(s))
      : allPool;
    
    // Pick random
    const randIdx = Math.floor(Math.random() * eligiblePool.length);
    winner = eligiblePool[randIdx];

  } else {
    // Group/Division mode
    currentSeedNum = getCurrentActiveSeedNumber();
    const seedKey = 'seed' + currentSeedNum;
    const seedPool = rosters[seedKey] || [];
    const eligiblePool = excludeCheckbox.checked 
      ? seedPool.filter(s => !excludedStudents.includes(s))
      : seedPool;

    // Determine target group index for this specific step in the sequence
    const activeGroupsCount = Math.max(1, Math.min(drawCount, 8));
    const targetGroupIdx = excludedStudents.length % activeGroupsCount;
    const uclGroups = ["Group A", "Group B", "Group C", "Group D", "Group E", "Group F", "Group G", "Group H"];
    const targetGroupName = uclGroups[targetGroupIdx];

    // Check Rig Matrix dropdown settings
    const riggedCandidate = rigMatrix[targetGroupName] ? rigMatrix[targetGroupName][currentSeedNum] : "";
    const isValidRig = riggedCandidate && rosters[seedKey].includes(riggedCandidate) &&
                       (!excludeCheckbox.checked || !excludedStudents.includes(riggedCandidate));
    
    if (isValidRig) {
      winner = riggedCandidate;
    } else {
      // Pick random from current seed pool
      const randIdx = Math.floor(Math.random() * eligiblePool.length);
      winner = eligiblePool[randIdx];
    }
  }

  pickedWinner = winner;

  // Sync bowl ball count to match active seed pool size before mixing
  syncBowlForCurrentDrawState();

  // Start mixing physics
  isMixing = true;
  mixEndTime = Date.now() + 2000; // 2 seconds spin
}

// Trigger capsule open modal
function triggerCapsuleRevealModal() {
  sounds.playPop();
  
  const modal = document.getElementById('capsule-reveal-overlay');
  const wrapper = document.getElementById('reveal-capsule-wrapper');
  const cardName = document.getElementById('revealed-student-name');
  const cardPotLabel = document.getElementById('revealed-card-pot-label');
  
  cardName.textContent = pickedWinner;
  
  if (drawMode === 'student') {
    cardPotLabel.textContent = `UEFA INDIVIDUAL SELECTION`;
  } else {
    const activeSeedNum = getCurrentActiveSeedNumber();
    cardPotLabel.textContent = `UEFA DRAW SEED ${activeSeedNum}`;
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  setTimeout(() => {
    wrapper.classList.add('open');
    sounds.playAnthem();
    spawnConfetti();
  }, 600);
}

// Close capsule reveal overlay and proceed
document.getElementById('close-reveal-overlay-btn').addEventListener('click', () => {
  const modal = document.getElementById('capsule-reveal-overlay');
  const wrapper = document.getElementById('reveal-capsule-wrapper');
  
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  wrapper.classList.remove('open');

  const excludeCheckbox = document.getElementById('exclude-winners');
  if (excludeCheckbox.checked) {
    if (!excludedStudents.includes(pickedWinner)) {
      excludedStudents.push(pickedWinner);
    }
  } else {
    excludedStudents.push(pickedWinner);
  }
  
  // Render bottom grid boards
  updateUI();

  // Update physical balls count inside bowl (decreased count)
  syncBowlForCurrentDrawState();

  drawQueueRemaining--;

  if (drawQueueRemaining > 0) {
    // Proceed to next drawing in batch sequence
    setTimeout(() => {
      executeSingleDrawCycle();
    }, 800);
  } else {
    // Completed draw sequence
    document.getElementById('spin-btn').disabled = false;
    document.getElementById('spin-btn').classList.remove('opacity-50', 'cursor-not-allowed');
  }
});

document.getElementById('spin-btn').addEventListener('click', startDrawFlow);


// --- TEACHER RIGGING MODE (SECRET PATHS) ---
const logoBtn = document.getElementById('app-logo');
const titleBtn = document.getElementById('app-title');
const rigModal = document.getElementById('rigging-modal');

function openRiggingModal() {
  rigModal.classList.remove('hidden');
  rigModal.classList.add('flex');
  updateRiggingModalUI();
}

function closeRiggingModal() {
  rigModal.classList.add('hidden');
  rigModal.classList.remove('flex');
  logoClicks = 0;
}

let logoClicks = 0;
function onLogoClick() {
  logoClicks++;
  if (logoClicks >= 5) {
    openRiggingModal();
  }
}
logoBtn.addEventListener('click', onLogoClick);
titleBtn.addEventListener('click', onLogoClick);

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'K') {
    e.preventDefault();
    openRiggingModal();
  }
  if (e.key === 'Escape') {
    closeRiggingModal();
  }
});

document.getElementById('close-rigging-modal').addEventListener('click', closeRiggingModal);
rigModal.addEventListener('click', (e) => {
  if (e.target === rigModal) {
    closeRiggingModal();
  }
});

// Update the select matrix grids in Rigging Modal
function updateRiggingModalUI() {
  const tbody = document.getElementById('rigging-matrix-tbody');
  tbody.innerHTML = '';

  const uclGroups = ["Group A", "Group B", "Group C", "Group D", "Group E", "Group F", "Group G", "Group H"];
  const activeGroupsCount = Math.max(1, Math.min(drawCount, 8));
  const activeGroups = uclGroups.slice(0, activeGroupsCount);

  activeGroups.forEach(groupName => {
    const tr = document.createElement('tr');
    tr.className = 'border-b border-indigo-950/60 hover:bg-slate-950/40 transition-colors';
    
    // Group Name cell
    let htmlContent = `<td class="p-3 font-bold text-slate-100">${groupName}</td>`;
    
    // 4 Seeds cells dropdowns
    for (let s = 1; s <= 4; s++) {
      const seedKey = 'seed' + s;
      const seedList = rosters[seedKey] || [];
      const currentSelected = rigMatrix[groupName] ? rigMatrix[groupName][s] : "";

      let selectOptions = `<option value="">[랜덤 추첨]</option>`;
      seedList.forEach(name => {
        const isSelected = name === currentSelected ? 'selected' : '';
        selectOptions += `<option value="${name}" ${isSelected}>${name}</option>`;
      });

      htmlContent += `
        <td class="p-2">
          <select data-group="${groupName}" data-seed="${s}" class="rig-select w-full bg-slate-950 border border-indigo-950 text-slate-300 rounded px-2.5 py-1 text-xs focus:border-amber-400 focus:outline-none">
            ${selectOptions}
          </select>
        </td>
      `;
    }

    tr.innerHTML = htmlContent;
    tbody.appendChild(tr);
  });

  // Bind change listeners to selects
  document.querySelectorAll('.rig-select').forEach(select => {
    select.addEventListener('change', () => {
      const group = select.getAttribute('data-group');
      const seed = parseInt(select.getAttribute('data-seed'), 10);
      const val = select.value;
      
      if (!rigMatrix[group]) {
        rigMatrix[group] = { 1: "", 2: "", 3: "", 4: "" };
      }
      rigMatrix[group][seed] = val;
      localStorage.setItem('ucl_rig_matrix', JSON.stringify(rigMatrix));
    });
  });
}

document.getElementById('clear-rigging-queue').addEventListener('click', () => {
  initRigMatrix();
  localStorage.setItem('ucl_rig_matrix', JSON.stringify(rigMatrix));
  updateRiggingModalUI();
  alert('모든 조작 설정이 초기화되었습니다.');
});

document.getElementById('save-rigging-btn').addEventListener('click', () => {
  closeRiggingModal();
});


// --- INITIALIZATION ---
loadRosterData();
// Start loop
requestAnimationFrame(updateBowlPhysics);
