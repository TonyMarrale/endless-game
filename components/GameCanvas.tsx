'use client';

import { useEffect, useRef, useState } from 'react';
import { Player, Obstacle, Level } from '@/types/game';
import { ENVIRONMENT_COLORS } from '@/config/levels';
import { useGameStore } from '@/store/gameStore';

interface GameCanvasProps {
  level: Level;
  onGameOver: (levelCompleted?: boolean, distance?: number) => void;
  isPaused?: boolean;
}

const GRAVITY = 0.8;
const JUMP_FORCE = -15;
const DOUBLE_JUMP_FORCE = -18; // Forza del secondo salto (più potente!)
const GLIDE_GRAVITY = 0.2; // Gravità ridotta durante la planata (come Super Mario con la foglia!)
const MAX_GLIDE_VELOCITY = 2; // Velocità massima di discesa durante la planata
const GROUND_HEIGHT = 100;
const PATTERN_REPETITIONS = 10; // Quante volte deve ripetersi il pattern per completare il livello

export default function GameCanvas({ level, onGameOver, isPaused = false }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const updateScore = useGameStore(state => state.updateScore);
  const gameLoopRef = useRef<number>();
  const obstacleTimerRef = useRef(0);
  const patternIndexRef = useRef(0);
  const gameOverRef = useRef(false);
  const distanceRef = useRef(0); // Mantiene la distanza tra i render
  const frameCountRef = useRef(0); // Mantiene il frame count tra i render
  const scoreRef = useRef(0); // Mantiene lo score interno al game loop

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Setup canvas size
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize player
    const player: Player = {
      x: 100,
      y: canvas.height - GROUND_HEIGHT - 50,
      width: 40,
      height: 50,
      velocityY: 0,
      isJumping: false,
      isGrounded: true,
    };

    const obstacles: Obstacle[] = [];
    let canDoubleJump = false; // Può fare il secondo salto
    let isDoubleJump = false; // Flag per indicare se è un super salto
    let jumpCount = 0; // Contatore salti
    let lastSpawnedObstacle: Obstacle | null = null; // Tiene traccia dell'ultimo ostacolo per ostacoli affiancati
    let isGliding = false; // Flag per la planata (come Super Mario con la foglia!)
    let isKeyHeld = false; // Traccia se il tasto/touch è tenuto premuto
    
    // Calcola la distanza totale basata sul pattern
    // Pattern più lungo = livello più lungo!
    const patternLength = level.pattern.length;
    // Aumentato il moltiplicatore per far durare i livelli di più
    const LEVEL_COMPLETION_DISTANCE = patternLength * PATTERN_REPETITIONS * 150; // 150 metri per carattere
    // Es: pattern di 35 caratteri → 35 * 10 * 150 = 52,500 metri
    // A velocità 5: ~175 secondi (~3 minuti)
    // A velocità 25: ~35 secondi
    
    // Reset refs all'inizio del gioco
    distanceRef.current = 0;
    frameCountRef.current = 0;
    scoreRef.current = 0;

    // Colors based on environment
    const colors = ENVIRONMENT_COLORS[level.environment];

    // Key/Touch DOWN - Inizia salto e abilita planata
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!isKeyHeld) {
          jump();
          isKeyHeld = true;
        }
      }
    };

    // Key/Touch UP - Disabilita planata
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        isKeyHeld = false;
        isGliding = false;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      if (!isKeyHeld) {
        jump();
        isKeyHeld = true;
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      e.preventDefault();
      isKeyHeld = false;
      isGliding = false;
    };

    const handleMouseDown = () => {
      if (!isKeyHeld) {
        jump();
        isKeyHeld = true;
      }
    };

    const handleMouseUp = () => {
      isKeyHeld = false;
      isGliding = false;
    };

    const jump = () => {
      if (gameOverRef.current) return;
      
      // PRIMO SALTO: Se il player è a terra
      if (player.isGrounded) {
        player.velocityY = JUMP_FORCE;
        player.isJumping = true;
        player.isGrounded = false;
        canDoubleJump = true; // Abilita il secondo salto
        isDoubleJump = false;
        jumpCount = 1;
        isGliding = false; // Reset planata
      } 
      // SECONDO SALTO (SUPER SALTO): Se è in aria e ha ancora il double jump disponibile
      else if (canDoubleJump && jumpCount === 1) {
        player.velocityY = DOUBLE_JUMP_FORCE; // Salto più potente! 🚀
        canDoubleJump = false; // Usa il double jump
        isDoubleJump = true;
        jumpCount = 2;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchend', handleTouchEnd);
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mouseup', handleMouseUp);

    // Generate obstacle based on pattern
    const spawnObstacle = () => {
      const pattern = level.pattern;
      const symbol = pattern[patternIndexRef.current % pattern.length];
      const nextSymbol = pattern[(patternIndexRef.current + 1) % pattern.length];
      patternIndexRef.current++;

      if (symbol === '.' || symbol === ' ') {
        return; // No obstacle
      }

      let height = 40;
      let width = 30;
      let type = 'basic';
      
      // Controlla se il prossimo ostacolo è immediatamente consecutivo (no spazio)
      const isConsecutive = nextSymbol !== '.' && nextSymbol !== ' ';

      switch (symbol) {
        // OSTACOLI BASSI (facili da saltare)
        case '_':
          height = 25;
          width = 30;
          type = 'very-low';
          break;
        case '#':
          height = 40;
          width = 30;
          type = 'low';
          break;
        case '=':
          height = 50;
          width = 32;
          type = 'medium-low';
          break;
          
        // OSTACOLI MEDI
        case '*':
          height = 60;
          width = 35;
          type = 'medium';
          break;
        case '|':
          height = 70;
          width = 30;
          type = 'medium-tall';
          break;
          
        // OSTACOLI ALTI (richiedono salto preciso)
        case '^':
          height = 80;
          width = 35;
          type = 'tall';
          break;
        case 'T':
          height = 90;
          width = 38;
          type = 'very-tall';
          break;
          
        // OSTACOLI SPECIALI
        case 'H':
          height = 100;
          width = 40;
          type = 'huge'; // Richiede DOUBLE JUMP!
          break;
        case 'W':
          height = 85;
          width = 50;
          type = 'wall'; // Muro largo
          break;
        case 'X':
          height = 50;
          width = 60;
          type = 'double'; // Due ostacoli ravvicinati
          break;
          
        // OSTACOLI EXTRA LARGHI
        case 'M':
          height = 70;
          width = 80;
          type = 'mega-wide'; // Molto largo!
          break;
        case 'B':
          height = 60;
          width = 100;
          type = 'barrier'; // Barriera enorme
          break;
        case 'S':
          height = 90;
          width = 70;
          type = 'super-wall'; // Super muro alto e largo
          break;
      }

      // Determina la posizione X dell'ostacolo
      let xPosition = canvas.width;
      
      // Se abbiamo un riferimento all'ultimo ostacolo, attacca questo ostacolo a quello
      if (lastSpawnedObstacle) {
        xPosition = lastSpawnedObstacle.x + lastSpawnedObstacle.width;
      }
      
      const newObstacle: Obstacle = {
        x: xPosition,
        y: canvas.height - GROUND_HEIGHT - height,
        width,
        height,
        type,
      };
      
      obstacles.push(newObstacle);
      
      // Se il prossimo ostacolo è consecutivo (no spazio), 
      // spawna IMMEDIATAMENTE il prossimo ostacolo attaccato!
      if (isConsecutive) {
        lastSpawnedObstacle = newObstacle; // Salva per il prossimo
        spawnObstacle(); // Chiamata ricorsiva per spawmare il prossimo ostacolo attaccato
      } else {
        // Reset del riferimento se il prossimo ha uno spazio
        lastSpawnedObstacle = null;
      }
    };

    // Collision detection
    const checkCollision = (player: Player, obstacle: Obstacle): boolean => {
      return (
        player.x < obstacle.x + obstacle.width &&
        player.x + player.width > obstacle.x &&
        player.y < obstacle.y + obstacle.height &&
        player.y + player.height > obstacle.y
      );
    };

    // Game loop
    const gameLoop = () => {
      if (gameOverRef.current) return;
      
      // Se il gioco è in pausa, non aggiornare physics/ostacoli ma continua a disegnare
      if (isPaused) {
        // Ridisegna solo lo stato corrente senza aggiornamenti
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw ground
      ctx.fillStyle = colors.ground;
      ctx.fillRect(0, canvas.height - GROUND_HEIGHT, canvas.width, GROUND_HEIGHT);

      // Draw ground line
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height - GROUND_HEIGHT);
      ctx.lineTo(canvas.width, canvas.height - GROUND_HEIGHT);
      ctx.stroke();

      // Update player physics
      // PLANATA: Se il tasto è tenuto premuto E il player è in aria E sta scendendo
      if (isKeyHeld && !player.isGrounded && player.velocityY > 0) {
        isGliding = true;
        // Applica gravità ridotta (planata come Super Mario!)
        player.velocityY += GLIDE_GRAVITY;
        // Limita la velocità massima di discesa
        if (player.velocityY > MAX_GLIDE_VELOCITY) {
          player.velocityY = MAX_GLIDE_VELOCITY;
        }
      } else {
        // Gravità normale
        isGliding = false;
        player.velocityY += GRAVITY;
      }
      
      player.y += player.velocityY;

      // Ground collision
      const groundY = canvas.height - GROUND_HEIGHT - player.height;
      if (player.y >= groundY) {
        player.y = groundY;
        player.velocityY = 0;
        player.isGrounded = true;
        player.isJumping = false;
        canDoubleJump = false; // Reset double jump quando tocca terra
        isDoubleJump = false;
        jumpCount = 0;
        isGliding = false; // Reset planata
      }

      // Draw player con effetti speciali
      if (isGliding) {
        // Effetto glow per planata (stile Super Mario con la foglia!)
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#90EE90'; // Verde chiaro per la foglia
      } else if (isDoubleJump && player.isJumping) {
        // Effetto glow per super salto 🌟
        ctx.shadowBlur = 20;
        ctx.shadowColor = colors.accent;
      }
      
      ctx.fillStyle = colors.player;
      ctx.fillRect(player.x, player.y, player.width, player.height);
      
      // Reset shadow
      ctx.shadowBlur = 0;
      
      // Player eyes (simple face)
      ctx.fillStyle = '#000';
      ctx.fillRect(player.x + 10, player.y + 15, 8, 8);
      ctx.fillRect(player.x + 22, player.y + 15, 8, 8);
      
      // Indicatore planata (priorità maggiore)
      if (isGliding) {
        ctx.fillStyle = '#90EE90';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('🍃', player.x + 10, player.y - 10); // Foglia come Super Mario!
      }
      // Indicatore super salto
      else if (isDoubleJump && player.isJumping) {
        ctx.fillStyle = colors.accent;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('🚀', player.x + 10, player.y - 10);
      }

      // Spawn obstacles
      obstacleTimerRef.current++;
      const spawnInterval = Math.max(80 - level.speed * 3, 40);
      if (obstacleTimerRef.current > spawnInterval) {
        spawnObstacle();
        obstacleTimerRef.current = 0;
      }

      // Update and draw obstacles
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obstacle = obstacles[i];
        obstacle.x -= level.speed;

        // Draw obstacle with style based on type
        ctx.fillStyle = colors.obstacle;
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        
        // Obstacle border
        ctx.strokeStyle = colors.accent;
        ctx.lineWidth = 2;
        ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

        // Check collision
        if (checkCollision(player, obstacle)) {
          gameOverRef.current = true;
          updateScore(scoreRef.current);
          onGameOver(false, distanceRef.current); // Collisione = sconfitta
          return;
        }

        // Remove off-screen obstacles and increase score
        if (obstacle.x + obstacle.width < 0) {
          obstacles.splice(i, 1);
          scoreRef.current += 10; // Aumenta lo score
        }
      }

      // Update distance and score
      distanceRef.current += level.speed;
      frameCountRef.current++;
      
      // Check completamento livello
      if (distanceRef.current >= LEVEL_COMPLETION_DISTANCE) {
        gameOverRef.current = true;
        updateScore(scoreRef.current);
        // Sblocca il prossimo livello
        useGameStore.getState().unlockNextLevel();
        onGameOver(true, distanceRef.current); // Completato = vittoria!
        return;
      }

      // Draw score e UI
      ctx.fillStyle = colors.accent;
      ctx.font = 'bold 24px monospace';
      ctx.fillText(`Score: ${scoreRef.current}`, 20, 40);
      ctx.fillText(`Distance: ${Math.floor(distanceRef.current)}m / ${LEVEL_COMPLETION_DISTANCE}m`, 20, 70);
      
      // Progress bar per completamento livello
      const progress = Math.min(distanceRef.current / LEVEL_COMPLETION_DISTANCE, 1);
      const barWidth = 200;
      const barHeight = 20;
      const barX = 20;
      const barY = 85;
      
      // Background barra
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(barX, barY, barWidth, barHeight);
      
      // Progress
      ctx.fillStyle = progress >= 1 ? '#00ff00' : colors.accent;
      ctx.fillRect(barX, barY, barWidth * progress, barHeight);
      
      // Bordo barra
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(barX, barY, barWidth, barHeight);
      
      // Testo progresso
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`${Math.floor(progress * 100)}%`, barX + barWidth + 10, barY + 15);
      
      // Hint doppio salto (solo primi secondi)
      if (frameCountRef.current < 300) {
        ctx.fillStyle = colors.player;
        ctx.font = 'bold 16px monospace';
        ctx.fillText('💡 Premi di nuovo in aria = SUPER SALTO! 🚀', 20, canvas.height - 20);
      }
      
      // Messaggio vicino al completamento
      if (progress > 0.8 && progress < 1) {
        ctx.fillStyle = '#00ff00';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('🏁 Quasi al traguardo!', canvas.width / 2 - 120, 50);
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [level, onGameOver, updateScore, isPaused]); // Aggiunto isPaused per gestire la pausa

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full touch-none"
      style={{ touchAction: 'none' }}
    />
  );
}

