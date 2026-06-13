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
  // If count is correct and we have balls, don't reset unless empty
  if (balls.length === poolCount && balls.length > 0) return;
  
  balls = [];
  const bowlX = bowlCanvas.width / 2;
  const bowlY = bowlCanvas.height / 2 + 10;
  const bowlRadius = 110;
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

  bowlCtx.beginPath();
  bowlCtx.arc(bowlX, bowlY, bowlRadius - 10, Math.PI * 0.7, Math.PI * 0.95);
  bowlCtx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  bowlCtx.lineWidth = 5;
  bowlCtx.stroke();

  // Draw ball count text inside bowl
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


// --- APPLICATION STATE & UCL LOGIC ---
const SAMPLE_STUDENTS = [
  "강도현", "김도영", "김민수", "김서준", "김지아", 
  "김지우", "박민재", "박서연", "박소율", "박준우", 
  "서아윤", "성민규", "안수민", "오세준", "윤서현", 
  "이민아", "이승우", "이영희", "이준서", "이하은", 
  "장우진", "정다은", "정예준", "정하윤", "조예은", 
  "최민서", "최수현", "최윤우", "한지민", "황지우"
];

const SAMPLE_DIVISIONS = [
  "1분단 (Row 1)", "2분단 (Row 2)", "3분단 (Row 3)", "4분단 (Row 4)", 
  "5분단 (Row 5)", "6분단 (Row 6)", "7분단 (Row 7)", "8분단 (Row 8)"
];

let drawMode = 'student'; // 'student' or 'division'
let students = []; // Active roster names
let excludedStudents = []; // Drawn names
let riggingQueue = []; // Teacher secret list
let drawCount = 1; // Used in Group mode (Group allocation size). Individual always draws to timeline.
let drawQueueRemaining = 0;


// Load lists from LocalStorage based on active mode
function loadRoster() {
  const modeKey = drawMode === 'student' ? 'school_roster' : 'division_roster';
  const stored = localStorage.getItem(modeKey);
  
  if (stored) {
    students = JSON.parse(stored);
  } else {
    students = drawMode === 'student' ? [...SAMPLE_STUDENTS] : [...SAMPLE_DIVISIONS];
    saveRoster();
  }
  
  // Clear drawn state when switching roster modes
  excludedStudents = [];
  riggingQueue = [];
  updateUI();
  updateRiggingModalUI();
  
  // Initialize bowl balls for active roster
  const excludeCheckbox = document.getElementById('exclude-winners');
  const eligiblePool = excludeCheckbox.checked 
    ? students.filter(s => !excludedStudents.includes(s))
    : [...students];
  syncBowlBalls(eligiblePool.length);
}

function saveRoster() {
  const modeKey = drawMode === 'student' ? 'school_roster' : 'division_roster';
  localStorage.setItem(modeKey, JSON.stringify(students));
}

// Update badges, counts and dynamically sized group stage board / Presentation timeline
function updateUI() {
  document.getElementById('header-student-count').textContent = students.length;
  document.getElementById('body-student-count').textContent = students.length;

  // Render badge list
  const container = document.getElementById('students-badge-container');
  container.innerHTML = '';
  
  const targetLabel = drawMode === 'student' ? '학생' : '분단/그룹';
  
  if (students.length === 0) {
    container.innerHTML = `<div class="text-slate-500 text-xs text-center py-10">${targetLabel}이 등록되지 않았습니다.<br>위에서 명단을 추가하거나 샘플을 로드하세요.</div>`;
  } else {
    students.forEach((name) => {
      const isDrawn = excludedStudents.includes(name);
      const badge = document.createElement('span');
      badge.className = `inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-semibold border transition-all ${
        isDrawn 
        ? 'bg-slate-950/40 text-slate-600 border-slate-900/40 line-through' 
        : 'bg-indigo-950/40 text-indigo-300 border-indigo-900/40 hover:bg-indigo-900/30'
      }`;
      badge.innerHTML = `
        <span>${name}</span>
        <button class="remove-student-btn text-slate-500 hover:text-red-400 transition-colors ml-1" data-name="${name}">
          <i class="fa-solid fa-circle-xmark text-xs"></i>
        </button>
      `;
      container.appendChild(badge);
    });
  }

  // Remove listener
  document.querySelectorAll('.remove-student-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nameToRemove = btn.getAttribute('data-name');
      students = students.filter(name => name !== nameToRemove);
      excludedStudents = excludedStudents.filter(name => name !== nameToRemove);
      riggingQueue = riggingQueue.filter(name => name !== nameToRemove);
      saveRoster();
      
      const excludeCheckbox = document.getElementById('exclude-winners');
      const eligiblePool = excludeCheckbox.checked 
        ? students.filter(s => !excludedStudents.includes(s))
        : [...students];
      syncBowlBalls(eligiblePool.length);
      
      updateUI();
      updateRiggingModalUI();
    });
  });

  // Dynamic Group Allocation Board based on active mode
  const boardSectionTitle = document.getElementById('board-section-title');
  const boardContainer = document.getElementById('ucl-group-board-container');
  boardContainer.innerHTML = '';

  if (drawMode === 'division') {
    // --- GROUP / DIVISION DRAW MODE ---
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
      const groupMembers = [];
      for (let i = groupIdx; i < excludedStudents.length; i += activeGroupsCount) {
        groupMembers.push(excludedStudents[i]);
      }

      const groupDiv = document.createElement('div');
      groupDiv.className = 'bg-slate-950/70 border border-indigo-950 rounded-2xl p-4 flex flex-col justify-between star-glow-indigo min-h-[140px]';
      
      // Determine leaders (POT 1 is index 0)
      const leaderName = groupMembers[0] || '미지정 (조장)';
      const otherMembers = groupMembers.slice(1);

      groupDiv.innerHTML = `
        <div class="flex justify-between items-center mb-2 border-b border-indigo-900/40 pb-1.5">
          <span class="text-xs font-black tracking-widest text-amber-400 uppercase">${groupName}</span>
          <span class="text-[10px] bg-indigo-950 text-indigo-300 px-1.5 py-0.5 rounded font-mono">${groupMembers.length}선택</span>
        </div>
        <div class="flex-grow space-y-1">
          <!-- POT 1: Group Leader -->
          <div class="flex justify-between items-center bg-amber-500/10 px-2.5 py-1.5 rounded-lg border border-amber-500/30 text-xs mb-2 shadow-sm">
            <span class="text-amber-400 font-bold text-[9px] mr-2">👑 조장 (POT 1)</span>
            <span class="text-amber-200 font-black text-right flex-grow">${leaderName}</span>
          </div>
          <!-- Subsequent POTs -->
          ${otherMembers.map((name, i) => `
            <div class="flex justify-between items-center bg-slate-900/60 px-2.5 py-1.5 rounded-lg border border-indigo-900/20 text-xs">
              <span class="text-slate-400 font-mono text-[9px] mr-2">팀원 (POT ${i+2})</span>
              <span class="text-slate-200 font-bold text-right flex-grow">${name}</span>
            </div>
          `).join('')}
        </div>
      `;
      boardContainer.appendChild(groupDiv);
    });

  } else {
    // --- INDIVIDUAL STUDENT PRESENTATION ORDER MODE ---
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
          <span class="text-[10px] text-amber-400 font-bold uppercase tracking-widest font-mono mb-2">${index + 1}순위 선발</span>
          <span class="text-lg font-black text-slate-100">${name}</span>
        `;
        boardContainer.appendChild(orderDiv);
      });
    }
  }
}

// Draw mode selection switching
const modeStudentBtn = document.getElementById('mode-student-btn');
const modeDivisionBtn = document.getElementById('mode-division-btn');

function switchMode(newMode) {
  if (isMixing || drawQueueRemaining > 0) return;
  if (drawMode === newMode) return;

  drawMode = newMode;

  const modeControls = document.getElementById('draw-count-control-wrapper');

  if (drawMode === 'student') {
    modeStudentBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all bg-indigo-600 text-white shadow';
    modeDivisionBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all text-slate-400 hover:text-slate-200';
    // Hide group count selector when in individual student mode (just draws 1 by 1)
    if (modeControls) modeControls.classList.add('hidden');
  } else {
    modeDivisionBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all bg-indigo-600 text-white shadow';
    modeStudentBtn.className = 'px-4 py-1 rounded-lg text-xs font-bold transition-all text-slate-400 hover:text-slate-200';
    // Show group count selector in division mode
    if (modeControls) modeControls.classList.remove('hidden');
  }

  loadRoster();
}

modeStudentBtn.addEventListener('click', () => switchMode('student'));
modeDivisionBtn.addEventListener('click', () => switchMode('division'));

// Set draw count selector (supporting up to 8 groups)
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
    
    // sync balls in glass bowl on change
    const excludeCheckbox = document.getElementById('exclude-winners');
    const eligiblePool = excludeCheckbox.checked 
      ? students.filter(s => !excludedStudents.includes(s))
      : [...students];
    syncBowlBalls(eligiblePool.length);

    updateUI();
  });
});

// Add names
document.getElementById('add-names-btn').addEventListener('click', () => {
  const rawInput = document.getElementById('bulk-names-input').value.trim();
  if (!rawInput) return;
  
  const newNames = rawInput.split(/[\n,]+/)
    .map(n => n.trim())
    .filter(n => n.length > 0 && !students.includes(n));
  
  if (newNames.length > 0) {
    students = [...students, ...newNames];
    saveRoster();
    
    const excludeCheckbox = document.getElementById('exclude-winners');
    const eligiblePool = excludeCheckbox.checked 
      ? students.filter(s => !excludedStudents.includes(s))
      : [...students];
    syncBowlBalls(eligiblePool.length);

    updateUI();
    updateRiggingModalUI();
    document.getElementById('bulk-names-input').value = '';
  }
});

// Load sample
document.getElementById('load-sample-btn').addEventListener('click', () => {
  const label = drawMode === 'student' ? '학생' : '분단';
  if (confirm(`현재 명단을 비우고 UCL 리그를 진행할 예시 ${label} 명단으로 교체하시겠습니까?`)) {
    students = drawMode === 'student' ? [...SAMPLE_STUDENTS] : [...SAMPLE_DIVISIONS];
    excludedStudents = [];
    riggingQueue = [];
    saveRoster();
    
    syncBowlBalls(students.length);
    updateUI();
    updateRiggingModalUI();
  }
});

// Reset Roster
document.getElementById('reset-roster-btn').addEventListener('click', () => {
  if (confirm('정말로 전체 명단을 비우시겠습니까?')) {
    students = [];
    excludedStudents = [];
    riggingQueue = [];
    saveRoster();
    
    syncBowlBalls(0);
    updateUI();
    updateRiggingModalUI();
  }
});

// Reset exclusions
document.getElementById('reset-history-btn').addEventListener('click', () => {
  excludedStudents = [];
  
  const excludeCheckbox = document.getElementById('exclude-winners');
  const eligiblePool = excludeCheckbox.checked 
    ? students.filter(s => !excludedStudents.includes(s))
    : [...students];
  syncBowlBalls(eligiblePool.length);
  
  updateUI();
  alert('조 추첨 배정 목록이 초기화되었습니다. 다시 1차 조 추첨(POT 1)이 시작됩니다.');
});


// --- TRIGGER UCL DRAW MIXING FLOW ---
function startDrawFlow() {
  if (isMixing || drawQueueRemaining > 0) return;

  const excludeCheckbox = document.getElementById('exclude-winners');
  const eligiblePool = excludeCheckbox.checked 
    ? students.filter(s => !excludedStudents.includes(s))
    : [...students];

  if (eligiblePool.length === 0) {
    alert('추첨 가능한 대기 대상이 없습니다. 명단을 확인해 주세요.');
    return;
  }
  
  // In individual mode, we just draw 1 target at a time.
  const targetBatch = drawMode === 'student' ? 1 : drawCount;
  
  if (eligiblePool.length < targetBatch) {
    alert(`추출 가능한 대상(${eligiblePool.length}개)이 요청한 추첨 개수(${targetBatch}개)보다 적습니다.`);
    return;
  }

  sounds.init();
  drawQueueRemaining = targetBatch;
  executeSingleDrawCycle();
}

function executeSingleDrawCycle() {
  if (drawQueueRemaining <= 0) return;

  document.getElementById('spin-btn').disabled = true;
  document.getElementById('spin-btn').classList.add('opacity-50', 'cursor-not-allowed');

  const excludeCheckbox = document.getElementById('exclude-winners');
  const eligiblePool = excludeCheckbox.checked 
    ? students.filter(s => !excludedStudents.includes(s))
    : [...students];

  // sync balls inside the bowl before starting
  syncBowlBalls(eligiblePool.length);

  let winner = null;
  
  while (riggingQueue.length > 0) {
    const candidate = riggingQueue.shift();
    const isValid = students.includes(candidate) && 
                    (!excludeCheckbox.checked || !excludedStudents.includes(candidate));
    if (isValid) {
      winner = candidate;
      break;
    }
  }

  if (!winner) {
    const randIdx = Math.floor(Math.random() * eligiblePool.length);
    winner = eligiblePool[randIdx];
  }

  pickedWinner = winner;
  updateRiggingModalUI();

  // Trigger mixing animation
  isMixing = true;
  mixEndTime = Date.now() + 2000;
}

// Trigger capsule open modal
function triggerCapsuleRevealModal() {
  sounds.playPop();
  
  const modal = document.getElementById('capsule-reveal-overlay');
  const wrapper = document.getElementById('reveal-capsule-wrapper');
  const cardName = document.getElementById('revealed-student-name');
  
  cardName.textContent = pickedWinner;
  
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

  // Render immediately (so dynamic board is drawn)
  updateUI();

  // Visually sync the remaining balls inside the bowl (decreased count)
  const remainingEligible = excludeCheckbox.checked
    ? students.filter(s => !excludedStudents.includes(s))
    : [...students];
  syncBowlBalls(remainingEligible.length);

  drawQueueRemaining--;

  if (drawQueueRemaining > 0) {
    setTimeout(() => {
      executeSingleDrawCycle();
    }, 800);
  } else {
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

function updateRiggingModalUI() {
  const rosterList = document.getElementById('rigging-roster-list');
  rosterList.innerHTML = '';

  if (students.length === 0) {
    rosterList.innerHTML = '<span class="text-slate-600 text-xs">조작 가능한 대상이 명단에 없습니다.</span>';
  } else {
    students.forEach(name => {
      const btn = document.createElement('button');
      btn.className = 'px-2 py-1 bg-slate-850 hover:bg-amber-900 border border-slate-700/80 text-slate-300 hover:text-white text-xs font-bold rounded-lg transition-colors';
      btn.textContent = name;
      btn.addEventListener('click', () => {
        riggingQueue.push(name);
        updateRiggingModalUI();
      });
      rosterList.appendChild(btn);
    });
  }

  const queueContainer = document.getElementById('rigging-queue-container');
  if (riggingQueue.length === 0) {
    queueContainer.innerHTML = '<span class="text-slate-500 text-xs block text-center py-3">지정된 조작 예약이 없습니다.</span>';
  } else {
    queueContainer.innerHTML = '';
    riggingQueue.forEach((name, index) => {
      const item = document.createElement('div');
      item.className = 'flex justify-between items-center bg-amber-950/20 border border-amber-900/30 rounded-lg p-2 text-xs text-amber-200';
      item.innerHTML = `
        <span><strong>${index + 1}순위:</strong> ${name}</span>
        <button class="remove-rig-item text-amber-500 hover:text-amber-300" data-idx="${index}">
          <i class="fa-solid fa-square-minus"></i>
        </button>
      `;
      queueContainer.appendChild(item);
    });

    document.querySelectorAll('.remove-rig-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        riggingQueue.splice(idx, 1);
        updateRiggingModalUI();
      });
    });
  }
}

document.getElementById('clear-rigging-queue').addEventListener('click', () => {
  riggingQueue = [];
  updateRiggingModalUI();
});

document.getElementById('save-rigging-btn').addEventListener('click', () => {
  closeRiggingModal();
});


// --- INITIALIZATION ---
loadRoster();
// initialize physics engine loop
requestAnimationFrame(updateBowlPhysics);
