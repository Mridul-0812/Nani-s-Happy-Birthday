/* =========================================================
   NANI'S BIRTHDAY CELEBRATION - MASTER INTERACTIVE SCRIPT
   Compatible with Touchscreens (iOS/Android) & Desktops (Mac/Win/Linux)
   ========================================================= */

   let ytPlayer = null;
   let ytReady = false;
   let isMusicPlaying = false;
   let pendingAutoPlay = false;
   
   /* ---------------------------------------------------------
      1. YOUTUBE BACKGROUND MUSIC (LOOPS smVZaeapiYM)
      --------------------------------------------------------- */
   window.onYouTubeIframeAPIReady = function () {
     ytPlayer = new YT.Player("yt-player", {
       height: "1",
       width: "1",
       videoId: "smVZaeapiYM",
       playerVars: {
         autoplay: 0,
         loop: 1,
         playlist: "smVZaeapiYM", // Required by YouTube API for single-video looping
         controls: 0,
         disablekb: 1,
         fs: 0,
         modestbranding: 1,
         playsinline: 1,
         rel: 0
       },
       events: {
         onReady: function () {
           ytReady = true;
           if (pendingAutoPlay) {
             startMusic();
           }
         },
         onStateChange: function (event) {
           if (event.data === YT.PlayerState.PLAYING) {
             isMusicPlaying = true;
             updateMusicUI();
           } else if (
             event.data === YT.PlayerState.PAUSED ||
             event.data === YT.PlayerState.ENDED
           ) {
             if (event.data === YT.PlayerState.ENDED && ytPlayer) {
               ytPlayer.seekTo(0);
               ytPlayer.playVideo();
             } else {
               isMusicPlaying = false;
               updateMusicUI();
             }
           }
         }
       }
     });
   };
   
   function startMusic() {
     if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
       ytPlayer.unMute();
       ytPlayer.setVolume(85);
       ytPlayer.playVideo();
       isMusicPlaying = true;
       pendingAutoPlay = false;
       updateMusicUI();
     } else {
       pendingAutoPlay = true;
     }
   }
   
   function stopMusic() {
     if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
       ytPlayer.pauseVideo();
     }
     isMusicPlaying = false;
     updateMusicUI();
   }
   
   function restartMusic() {
     if (ytReady && ytPlayer && typeof ytPlayer.seekTo === "function") {
       ytPlayer.seekTo(0, true);
       ytPlayer.playVideo();
       isMusicPlaying = true;
       updateMusicUI();
     } else {
       pendingAutoPlay = true;
     }
   }
   
   function updateMusicUI() {
     const toggleBtn = document.getElementById("btn-music-toggle");
     const statusDot = document.getElementById("music-status-dot");
     if (!toggleBtn || !statusDot) return;
   
     if (isMusicPlaying) {
       toggleBtn.textContent = "Stop Music";
       statusDot.classList.add("playing");
     } else {
       toggleBtn.textContent = "Play Music";
       statusDot.classList.remove("playing");
     }
   }
   
   /* ---------------------------------------------------------
      2. CONFETTI & AMBIENT FLOATING PARTICLES
      --------------------------------------------------------- */
   function fireConfetti(particleCount = 90) {
     if (typeof confetti === "function") {
       confetti({
         particleCount,
         spread: 75,
         origin: { y: 0.62 }
       });
     }
   }
   
   function initFloatingSparkles() {
     const container = document.getElementById("floating-elements");
     if (!container) return;
   
     const icons = ["✨", "🌸", "💛", "🎉", "🪔", "🎂", "🌺"];
     for (let i = 0; i < 18; i++) {
       const span = document.createElement("span");
       span.className = "floating-sparkle";
       span.textContent = icons[i % icons.length];
       span.style.left = `${Math.random() * 96}%`;
       span.style.animationDuration = `${12 + Math.random() * 14}s`;
       span.style.animationDelay = `${-Math.random() * 20}s`;
       span.style.fontSize = `${1 + Math.random() * 0.9}rem`;
       container.appendChild(span);
     }
   }
   
   /* ---------------------------------------------------------
      3. DOM INITIALIZATION & CORE NAVIGATION
      --------------------------------------------------------- */
   document.addEventListener("DOMContentLoaded", () => {
     initFloatingSparkles();
   
     const welcomeScreen = document.getElementById("welcome-screen");
     const topBar = document.getElementById("top-bar");
     const appContainer = document.getElementById("app-container");
     const enterBtn = document.getElementById("btn-enter-site");
   
     // Enter Site from Welcome Splash
     enterBtn.addEventListener("click", () => {
       welcomeScreen.classList.add("hidden");
       topBar.classList.remove("hidden");
       appContainer.classList.remove("hidden");
       startMusic();
       fireConfetti(120);
     });
   
     // Navigation Tabs
     const navBtns = document.querySelectorAll(".nav-btn");
     const pageViews = document.querySelectorAll(".page-view");
   
     navBtns.forEach((btn) => {
       btn.addEventListener("click", () => {
         const targetId = btn.getAttribute("data-target");
   
         // Close any enlarged photo when switching pages
         closeAllEnlargedPhotos();
   
         navBtns.forEach((b) => b.classList.remove("active"));
         btn.classList.add("active");
   
         pageViews.forEach((view) => {
           if (view.id === targetId) {
             view.classList.remove("hidden");
             view.classList.add("active");
           } else {
             view.classList.add("hidden");
             view.classList.remove("active");
           }
         });
   
         window.scrollTo({ top: 0, behavior: "smooth" });
       });
     });
   
     // Music Control Buttons
     document.getElementById("btn-music-toggle").addEventListener("click", () => {
       if (isMusicPlaying) {
         stopMusic();
       } else {
         startMusic();
       }
     });
   
     document.getElementById("btn-music-restart").addEventListener("click", () => {
       restartMusic();
     });
   
     // Changing Background Theme Cycler
     const themes = ["theme-marigold", "theme-royal", "theme-emerald", "theme-starlight"];
     let currentThemeIdx = 0;
   
     document.getElementById("btn-change-bg").addEventListener("click", () => {
       document.body.classList.remove(themes[currentThemeIdx]);
       currentThemeIdx = (currentThemeIdx + 1) % themes.length;
       document.body.classList.add(themes[currentThemeIdx]);
     });
   
     // Interactive Birthday Candle
     let candleLit = true;
     const flame = document.getElementById("flame");
     const candleBtn = document.getElementById("btn-candle");
     const wishStatus = document.getElementById("wish-status");
   
     candleBtn.addEventListener("click", () => {
       candleLit = !candleLit;
       if (!candleLit) {
         flame.classList.add("out");
         candleBtn.textContent = "Relight Candle";
         wishStatus.textContent = "Wish made! Happy Birthday, Nani!";
         fireConfetti(110);
       } else {
         flame.classList.remove("out");
         candleBtn.textContent = "Blow Out Candle";
         wishStatus.textContent = "Make a wish & blow out the candle!";
       }
     });
   
     document.getElementById("btn-confetti").addEventListener("click", () => {
       fireConfetti(90);
     });
   
     // Instructions & About Hindi Reveal Button
     const toggleHindiBtn = document.getElementById("btn-toggle-hindi-about");
     const aboutHindiPanel = document.getElementById("about-hindi");
   
     toggleHindiBtn.addEventListener("click", () => {
       const isHidden = aboutHindiPanel.classList.toggle("hidden");
       toggleHindiBtn.setAttribute("aria-expanded", String(!isHidden));
       toggleHindiBtn.textContent = isHidden
         ? "हिंदी में जानकारी देखें (Reveal in Hindi)"
         : "हिंदी जानकारी छिपाएँ (Hide Hindi)";
     });
   
     // Initialize Scattered Photo Interactions & Mini-Games
     setupScatteredPhotos();
     setupTreatCatcherGame();
     setupDialogueSpinner();
     setupMemoryMatchGame();
   });
   
   /* ---------------------------------------------------------
      4. SCATTERED PHOTOS: 1-TAP ENLARGE vs 2-TAP FLIP (ROAST)
      --------------------------------------------------------- */
   function closeAllEnlargedPhotos() {
     const backdrop = document.getElementById("zoom-backdrop");
     document.querySelectorAll(".photo-node.enlarged").forEach((node) => {
       node.classList.remove("enlarged");
     });
     if (backdrop) {
       backdrop.classList.add("hidden");
     }
   }
   
   function setupScatteredPhotos() {
     const photoNodes = document.querySelectorAll(".photo-node");
     const backdrop = document.getElementById("zoom-backdrop");
     const DOUBLE_TAP_DELAY = 310; // ms window distinguishing 1 tap vs 2 taps
   
     if (backdrop) {
       backdrop.addEventListener("click", closeAllEnlargedPhotos);
     }
   
     document.addEventListener("keydown", (e) => {
       if (e.key === "Escape") {
         closeAllEnlargedPhotos();
       }
     });
   
     photoNodes.forEach((node) => {
       let clickTimer = null;
       let tapCount = 0;
   
       const handleSingleTap = () => {
         const wasEnlarged = node.classList.contains("enlarged");
         closeAllEnlargedPhotos();
         if (!wasEnlarged) {
           node.classList.add("enlarged");
           if (backdrop) backdrop.classList.remove("hidden");
         }
       };
   
       const handleDoubleTap = () => {
         node.classList.toggle("flipped");
         if (node.classList.contains("flipped")) {
           fireConfetti(35);
         }
       };
   
       node.addEventListener("click", (e) => {
         e.stopPropagation();
         tapCount += 1;
   
         if (tapCount === 1) {
           clickTimer = setTimeout(() => {
             tapCount = 0;
             handleSingleTap();
           }, DOUBLE_TAP_DELAY);
         } else if (tapCount === 2) {
           clearTimeout(clickTimer);
           tapCount = 0;
           handleDoubleTap();
         }
       });
   
       // Keyboard accessibility: Enter = Enlarge, Space = Flip
       node.addEventListener("keydown", (e) => {
         if (e.key === "Enter") {
           e.preventDefault();
           handleSingleTap();
         } else if (e.key === " ") {
           e.preventDefault();
           handleDoubleTap();
         }
       });
     });
   }
   
   /* ---------------------------------------------------------
      5. GAME 1: CATCH NANI'S CHAI & LADDOOS (TOUCH + DESKTOP)
      --------------------------------------------------------- */
   function setupTreatCatcherGame() {
     const canvas = document.getElementById("catcher-canvas");
     const startBtn = document.getElementById("btn-start-catcher");
     const scoreEl = document.getElementById("catcher-score");
     const timeEl = document.getElementById("catcher-time");
   
     if (!canvas || !startBtn) return;
     const ctx = canvas.getContext("2d");
   
     let animationId = null;
     let timerId = null;
     let running = false;
     let score = 0;
     let timeLeft = 30;
     let items = [];
   
     const basket = {
       x: canvas.width / 2 - 36,
       y: canvas.height - 46,
       width: 72,
       height: 30
     };
   
     const treatTypes = [
       { emoji: "☕", points: 10 },
       { emoji: "🟠", points: 15 }, // Laddoo
       { emoji: "🍰", points: 20 },
       { emoji: "🥒", points: -15 } // Bitter Karela!
     ];
   
     function drawIdleScreen(message = "Tap 'Start Treat Catcher' to play!") {
       ctx.clearRect(0, 0, canvas.width, canvas.height);
       ctx.fillStyle = "#2b1d14";
       ctx.font = "bold 16px sans-serif";
       ctx.textAlign = "center";
       ctx.fillText(message, canvas.width / 2, canvas.height / 2 - 10);
       ctx.font = "28px sans-serif";
       ctx.fillText("☕  🟠  🍰", canvas.width / 2, canvas.height / 2 + 30);
     }
   
     function moveBasketToClientX(clientX) {
       const rect = canvas.getBoundingClientRect();
       const scaleX = canvas.width / rect.width;
       const targetX = (clientX - rect.left) * scaleX - basket.width / 2;
       basket.x = Math.max(0, Math.min(canvas.width - basket.width, targetX));
     }
   
     // Unified Pointer & Touch Support
     canvas.addEventListener("pointermove", (e) => {
       if (running) moveBasketToClientX(e.clientX);
     });
   
     canvas.addEventListener("pointerdown", (e) => {
       if (running) moveBasketToClientX(e.clientX);
     });
   
     // Keyboard Arrow Support
     document.addEventListener("keydown", (e) => {
       if (!running) return;
       if (e.key === "ArrowLeft") {
         basket.x = Math.max(0, basket.x - 26);
       } else if (e.key === "ArrowRight") {
         basket.x = Math.min(canvas.width - basket.width, basket.x + 26);
       }
     });
   
     function spawnItem() {
       const pick = treatTypes[Math.floor(Math.random() * treatTypes.length)];
       items.push({
         x: 20 + Math.random() * (canvas.width - 40),
         y: -24,
         speed: 2.3 + Math.random() * 2.2,
         emoji: pick.emoji,
         points: pick.points
       });
     }
   
     function gameLoop() {
       if (!running) return;
       ctx.clearRect(0, 0, canvas.width, canvas.height);
   
       if (Math.random() < 0.045) {
         spawnItem();
       }
   
       // Draw Nani's Thali / Plate
       ctx.fillStyle = "#d94e1f";
       ctx.beginPath();
       ctx.roundRect(basket.x, basket.y, basket.width, basket.height, 12);
       ctx.fill();
   
       ctx.fillStyle = "#ffffff";
       ctx.font = "bold 12px sans-serif";
       ctx.textAlign = "center";
       ctx.fillText("NANI'S THALI", basket.x + basket.width / 2, basket.y + 19);
   
       // Update & Draw Falling Treats
       ctx.font = "26px sans-serif";
       for (let i = items.length - 1; i >= 0; i--) {
         const it = items[i];
         it.y += it.speed;
         ctx.fillText(it.emoji, it.x, it.y);
   
         // Collision Check
         if (
           it.y >= basket.y &&
           it.y <= basket.y + basket.height + 10 &&
           it.x >= basket.x - 10 &&
           it.x <= basket.x + basket.width + 10
         ) {
           score = Math.max(0, score + it.points);
           scoreEl.textContent = String(score);
           items.splice(i, 1);
           continue;
         }
   
         if (it.y > canvas.height + 30) {
           items.splice(i, 1);
         }
       }
   
       animationId = requestAnimationFrame(gameLoop);
     }
   
     function endGame() {
       running = false;
       clearInterval(timerId);
       cancelAnimationFrame(animationId);
       startBtn.textContent = "Play Again";
       drawIdleScreen(`Time's up! Final Score: ${score}`);
       if (score >= 50) fireConfetti(70);
     }
   
     startBtn.addEventListener("click", () => {
       running = true;
       score = 0;
       timeLeft = 30;
       items = [];
       scoreEl.textContent = "0";
       timeEl.textContent = "30";
       startBtn.textContent = "Restart Game";
   
       clearInterval(timerId);
       cancelAnimationFrame(animationId);
   
       timerId = setInterval(() => {
         timeLeft -= 1;
         timeEl.textContent = String(timeLeft);
         if (timeLeft <= 0) {
           endGame();
         }
       }, 1000);
   
       gameLoop();
     });
   
     drawIdleScreen();
   }
   
   /* ---------------------------------------------------------
      6. GAME 2: NANI'S ICONIC DIALOGUE & BLESSING SPINNER
      --------------------------------------------------------- */
   function setupDialogueSpinner() {
     const spinBtn = document.getElementById("btn-spin-wheel");
     const iconEl = document.getElementById("spinner-icon");
     const resultEl = document.getElementById("spinner-result");
     if (!spinBtn || !iconEl || !resultEl) return;
   
     const outcomes = [
       { icon: "🍛", text: "\"Have you eaten properly? You look too thin!\" — Instant Extra Serving Unlocked!" },
       { icon: "👑", text: "VIP Birthday Pass: Nani gets full remote-control authority for the entire week!" },
       { icon: "🫖", text: "\"First drink hot chai, then we will talk!\" — Mandatory Chai Break!" },
       { icon: "💰", text: "Secret Grandkid Fund: Nani quietly slips you extra pocket money when parents aren't looking!" },
       { icon: "📸", text: "Photo Director Mode: Everyone must pose until Nani approves the lighting!" },
       { icon: "🧿", text: "100% Nazar Shield Activated: Nani's blessings protect the whole family all year!" }
     ];
   
     spinBtn.addEventListener("click", () => {
       iconEl.classList.remove("spinning");
       void iconEl.offsetWidth; // Restart CSS animation
       iconEl.classList.add("spinning");
   
       const choice = outcomes[Math.floor(Math.random() * outcomes.length)];
       setTimeout(() => {
         iconEl.textContent = choice.icon;
         resultEl.textContent = choice.text;
       }, 280);
     });
   }
   
   /* ---------------------------------------------------------
      7. GAME 3: NANI'S FAVORITES MEMORY MATCH
      --------------------------------------------------------- */
   function setupMemoryMatchGame() {
     const grid = document.getElementById("memory-grid");
     const movesEl = document.getElementById("memory-moves");
     const pairsEl = document.getElementById("memory-pairs");
     const resetBtn = document.getElementById("btn-reset-memory");
     if (!grid || !resetBtn) return;
   
     const symbols = ["🫖", "🌺", "🎂", "📿", "🥭", "👑"];
     let cards = [];
     let flippedTiles = [];
     let moves = 0;
     let matchedPairs = 0;
     let lockBoard = false;
   
     function initBoard() {
       grid.innerHTML = "";
       flippedTiles = [];
       moves = 0;
       matchedPairs = 0;
       lockBoard = false;
       movesEl.textContent = "0";
       pairsEl.textContent = "0";
   
       cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
   
       cards.forEach((symbol) => {
         const tile = document.createElement("button");
         tile.type = "button";
         tile.className = "memory-tile";
         tile.dataset.symbol = symbol;
         tile.textContent = "?";
         tile.setAttribute("aria-label", "Hidden Memory Card");
   
         tile.addEventListener("click", () => {
           if (lockBoard || tile.classList.contains("revealed") || tile.classList.contains("matched")) {
             return;
           }
   
           tile.classList.add("revealed");
           tile.textContent = symbol;
           flippedTiles.push(tile);
   
           if (flippedTiles.length === 2) {
             moves += 1;
             movesEl.textContent = String(moves);
             lockBoard = true;
   
             const [first, second] = flippedTiles;
             if (first.dataset.symbol === second.dataset.symbol) {
               first.classList.add("matched");
               second.classList.add("matched");
               matchedPairs += 1;
               pairsEl.textContent = String(matchedPairs);
               flippedTiles = [];
               lockBoard = false;
   
               if (matchedPairs === symbols.length) {
                 fireConfetti(95);
               }
             } else {
               setTimeout(() => {
                 first.classList.remove("revealed");
                 second.classList.remove("revealed");
                 first.textContent = "?";
                 second.textContent = "?";
                 flippedTiles = [];
                 lockBoard = false;
               }, 650);
             }
           }
         });
   
         grid.appendChild(tile);
       });
     }
   
     resetBtn.addEventListener("click", initBoard);
     initBoard();
   }