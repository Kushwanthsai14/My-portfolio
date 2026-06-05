// ============================================
// GAMES MODULE - Reaction Time & Memory Challenge
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  
  // ============================================
  // REACTION TIME GAME
  // ============================================
  const reactionGame = document.getElementById('reactionGame');
  const reactionMessage = document.getElementById('reactionMessage');
  const reactionResult = document.getElementById('reactionResult');
  const bestTimeEl = document.getElementById('bestTime');
  const avgTimeEl = document.getElementById('avgTime');
  
  let reactionState = 'idle';
  let reactionStartTime = 0;
  let reactionTimeout = null;
  let reactionTimes = [];
  let bestReactionTime = Infinity;
  
  reactionGame.addEventListener('click', () => {
    if (reactionState === 'idle') {
      reactionState = 'waiting';
      reactionMessage.textContent = 'Wait for green...';
      reactionResult.textContent = '';
      reactionGame.classList.add('waiting');
      reactionGame.classList.remove('ready');
      
      const delay = Math.random() * 3000 + 1000;
      reactionTimeout = setTimeout(() => {
        reactionState = 'ready';
        reactionMessage.textContent = 'CLICK NOW!';
        reactionGame.classList.remove('waiting');
        reactionGame.classList.add('ready');
        reactionStartTime = performance.now();
      }, delay);
    } else if (reactionState === 'waiting') {
      clearTimeout(reactionTimeout);
      reactionState = 'idle';
      reactionMessage.textContent = 'Too early! Click to try again';
      reactionGame.classList.remove('waiting');
    } else if (reactionState === 'ready') {
      const reactionTime = Math.round(performance.now() - reactionStartTime);
      reactionTimes.push(reactionTime);
      
      if (reactionTime < bestReactionTime) {
        bestReactionTime = reactionTime;
        bestTimeEl.textContent = `${reactionTime} ms`;
      }
      
      const avgTime = Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length);
      avgTimeEl.textContent = `${avgTime} ms`;
      
      reactionResult.textContent = `${reactionTime} ms`;
      reactionMessage.textContent = 'Click to try again';
      reactionGame.classList.remove('ready');
      reactionState = 'idle';
    }
  });

  // ============================================
  // MEMORY CHALLENGE GAME
  // ============================================
  const memoryGame = document.getElementById('memoryGame');
  const memoryGrid = document.getElementById('memoryGrid');
  const memoryMessage = document.getElementById('memoryMessage');
  const memoryResult = document.getElementById('memoryResult');
  const highScoreEl = document.getElementById('highScore');
  const currentLevelEl = document.getElementById('currentLevel');
  
  let memorySequence = [];
  let playerSequence = [];
  let memoryLevel = 1;
  let memoryHighScore = 0;
  let memoryState = 'idle';
  let isShowingSequence = false;
  
  function flashCell(index) {
    const cell = memoryGrid.querySelector(`[data-index="${index}"]`);
    cell.classList.add('active');
    setTimeout(() => cell.classList.remove('active'), 300);
  }
  
  function showSequence() {
    isShowingSequence = true;
    playerSequence = [];
    memoryMessage.textContent = 'Watch the sequence...';
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < memorySequence.length) {
        flashCell(memorySequence[i]);
        i++;
      } else {
        clearInterval(interval);
        isShowingSequence = false;
        memoryMessage.textContent = 'Your turn! Repeat the sequence';
      }
    }, 600);
  }
  
  function startMemoryGame() {
    memorySequence = [];
    memoryLevel = 1;
    memoryState = 'playing';
    addToSequence();
  }
  
  function addToSequence() {
    memorySequence.push(Math.floor(Math.random() * 9));
    currentLevelEl.textContent = memoryLevel;
    showSequence();
  }
  
  memoryGrid.addEventListener('click', (e) => {
    if (memoryState === 'idle') {
      startMemoryGame();
      return;
    }
    
    if (isShowingSequence) return;
    
    const cell = e.target.closest('.memory-cell');
    if (!cell) return;
    
    const index = parseInt(cell.dataset.index);
    playerSequence.push(index);
    flashCell(index);
    
    const currentIndex = playerSequence.length - 1;
    
    if (playerSequence[currentIndex] !== memorySequence[currentIndex]) {
      cell.classList.add('wrong');
      memoryMessage.textContent = `Wrong! Game Over. Score: ${memoryLevel - 1}`;
      memoryResult.textContent = 'Click to restart';
      memoryState = 'idle';
      
      if (memoryLevel - 1 > memoryHighScore) {
        memoryHighScore = memoryLevel - 1;
        highScoreEl.textContent = memoryHighScore;
      }
      return;
    }
    
    if (playerSequence.length === memorySequence.length) {
      memoryMessage.textContent = 'Correct! Next level...';
      memoryLevel++;
      setTimeout(() => addToSequence(), 1000);
    }
  });
  
  memoryGame.addEventListener('click', (e) => {
    if (e.target === memoryGame && memoryState === 'idle') {
      startMemoryGame();
    }
  });

  console.log('🎮 Games Module Loaded');
});
