
let girl1;                 // Main player character object
let worm1;                 // Single worm instance (used initially)
let life1;                 // Life tracker object
let screen = 1;            // Current screen (1=start, 2/4=game, 10=win, 11=lose)
let worm_array = [];       // Array of all active worm objects

// Game state variables
let score = 0;             // Current player score
let time = 0;              // Frame/time counter
let wormspan = false;      // Worm spawn flags for controlling wave timing
let wormspan1 = false;
let wormspan2 = false;

// ML5 HandPose variables
let handPose;              // ML5 model instance
let video;                 // Webcam video capture
let hands = [];            // Detected hand data from ML5
let l = 0;                 // Helper counter for ML timing

// ------------------------------------------------------------
// Preload: Load images, sounds, and ML models before setup()
// ------------------------------------------------------------
function preload(){
  // Character sprites
  character = loadImage("assets/images/girl_2.png");
  character_f = loadImage("assets/images/girl_f.png");
  
  // Game assets
  worm_i = loadImage("assets/images/worm.png");
  life3 = loadImage("assets/images/life.png");
  background1 = loadImage("assets/images/background1.png");
  background2 = loadImage("assets/images/background2.png");
  openingScreen = loadImage("assets/images/openingScreen.png");
  menu_ = loadImage("assets/images/menu.png");
  screen4_library = loadImage("assets/images/screen4_library.png");
  winningScreen = loadImage("assets/images/winningScreen.png");
  loseScreen = loadImage("assets/images/loseScreen.png");
  howtoplay = loadImage("assets/images/how_to_play.png");
  how_not_to_play = loadImage("assets/images/how_to_not_play.png");
  
  // Sound effects
  jumping = loadSound('assets/audio/jump.mp3');
  backgroundmusic = loadSound("assets/audio/backgroundmusic.mp3");
  lifelose = loadSound("assets/audio/lifelose.mp3");
  
  // Load ML5 handPose model
  handPose = ml5.handPose();
}

// ------------------------------------------------------------
// Setup: Initialize canvas, video feed, and game objects
// ------------------------------------------------------------
function setup() {
  createCanvas(800, 400);
  
  // Start webcam for hand tracking
  video = createCapture(VIDEO);
  video.hide();
  handPose.detectStart(video, gotHands); 
  
  // Create main entities
  girl1 = new girl(character, character_f);
  worm1 = new worm(worm_i, 390);
  worm_array.push(worm1);
  life1 = new life(life3);
  
  // Start background music
  backgroundmusic.play();
}

// ------------------------------------------------------------
// Draw Loop: Runs every frame
// ------------------------------------------------------------
function draw() {
  console.log(mouseX, mouseY); // Debug mouse position
  
  // Keep background music looping
  if (!backgroundmusic.isPlaying()) backgroundmusic.loop();

  ML(); // Update hand-tracking logic each frame
  
  // Check for game over
  if (life1.life <= 0) screen = 11;
  
  // Handle active screen display
  if (screen == 1) openingScreen_();
  else if (screen == 3) how_to_play();
  else if (screen == 10) winscreen();
  else if (screen == 11) loseScreen_();
  else if (screen == 12) menu();
  else if (screen == 13) how_not_to_play_screen();
  
  // Main gameplay loop (screens 2 and 4)
  score_update();
  IncreaseWorm();
  
  if (screen == 2 || screen == 4){ 
    playingScreen();
    time += 1;
    
    girl1.drawGirl(); // Draw player character
    
    // Draw all worms
    for (let i = 0; i < worm_array.length; i++) worm_array[i].drawWorm();
    
    // Draw life icons and check for lost worms
    life1.drawLife();
    lifeDecrease();
    
    // Display score
    fill(255);
    textStyle(BOLD);
    textSize(20);
    text("Score: " + score, 20, 50);
  }
}

// ------------------------------------------------------------
// Keyboard Controls
// ------------------------------------------------------------
function keyPressed() {
  // Jump on up arrow
  if (key == "ArrowUp") {
    girl1.jump();
    jumping.play();
  }
  
  // Move horizontally
  girl1.update_x1_x2(key);
}

// ------------------------------------------------------------
// Mouse Input for Screen Navigation
// ------------------------------------------------------------
function mousePressed(){
  console.log(mouseX, mouseY); // Debug click position
  
  if (mouseButton === LEFT){
    if (screen == 1){
      // Start / How-to / Menu buttons on title screen
      if(mouseX>=554 && mouseX<=760 && mouseY>=260 && mouseY<=293) screen=2;  // Start game
      else if(mouseX>=595 && mouseX<=728 && mouseY>=306 && mouseY<=331) screen=3; // How to play
      else if(mouseX>=631 && mouseX<=764 && mouseY>=22 && mouseY<=51) screen=12;  // Menu
      else if(mouseX>=595 && mouseX<=728 && mouseY>=343 && mouseY<=369) screen=13; // Bonus guide
    } 
    else if (screen == 3) {
      // Navigation from "How to Play"
      if(mouseX>=693 && mouseX<=753 && mouseY>=244 && mouseY<=296) screen=2;
      else if(mouseX>=691 && mouseX<=756 && mouseY>=328 && mouseY<=383) screen=1;
    } 
    else if (screen == 10 && mouseX>=322 && mouseX<=459 && mouseY>=287 && mouseY<=310) openingScreen_();
    else if (screen == 11 && mouseX>=322 && mouseX<=459 && mouseY>=287 && mouseY<=310){ openingScreen_(); screen=1; }
    else if (screen == 12){
      // Menu navigation
      if(mouseX>=122 && mouseX<=364 && mouseY>=210 && mouseY<=249) screen=4;
      else if(mouseX>=448 && mouseY<=696 && mouseY>=209 && mouseY<=249) screen=2;
      else if(mouseX>=694 && mouseX<=755 && mouseY>=333 && mouseY<=383) screen=1;
    }
    else if (screen == 13 && mouseX>=693 && mouseX<=755 && mouseY>=327 && mouseY<=380) screen=1;
  }
}

// ------------------------------------------------------------
// Life & Collision Management
// ------------------------------------------------------------
function lifeDecrease(){
  // Deduct a life when worms move off-screen
  for(let i=0; i<worm_array.length; i++){
    if(worm_array[i].x < 0){
      life1.decreaseLife();
      worm_array[i].removeWorm();
      lifelose.play();
    }
  }
}

// ------------------------------------------------------------
// Worm Spawn Logic (Timed Spawning Waves)
// ------------------------------------------------------------
function IncreaseWorm(){
  if (time >= 100 && time <= 200 && !wormspan) {
    worm_array.push(new worm(worm_i, int(random(50,800)), 9));
    wormspan = true;
  }
  else if (time >= 200 && time <= 300 && !wormspan1){
    for (let i=0; i<3; i++) worm_array.push(new worm(worm_i, int(random(50,1000)), 10));
    wormspan1 = true;
  }
  else if(time >= 300 && time >= 400 && !wormspan2){
    for (let i=0; i<5; i++) worm_array.push(new worm(worm_i, int(random(10,1000)), 10));
    wormspan2 = true;
  }
  else if (time >= 900 && life1.life > 0){
    // End condition: all worms cleared → player wins
    let end = true;
    for(let i=0; i<worm_array.length; i++){
      if(!worm_array[i].off_screen) end = false;
    }
    if(end != false) screen = 10;
  }
}

// ------------------------------------------------------------
// Score Update (Collision Detection)
// ------------------------------------------------------------
function score_update(){
  // Check for collisions when girl jumps on a worm
  for (let i=0; i<worm_array.length; i++) {
    let worm = worm_array[i];
    let girlBottom = girl1.y + girl1.gheight; 
    let wormTop = worm.y;

    let overlapX = girl1.x < worm.x + worm.w && girl1.x + girl1.gwidth > worm.x;

    // If player is mid-jump and overlaps worm → remove worm & add score
    if (girl1.jumping && overlapX && girlBottom <= wormTop + worm.h) {
      worm.removeWorm();
      score++;
      break; // Only one worm per collision
    }
  }
}

// ------------------------------------------------------------
// Screen Renderers
// ------------------------------------------------------------
function winscreen(){
  image(winningScreen,0,0,800,400);
  reset();
  win.play();
}

function openingScreen_(){
  screen = 1;
  image(openingScreen,0,0,800,400);
  reset();
}

function playingScreen(){
  if (screen == 2) image(background1,0,0,800,400);
  else if (screen == 4) image(screen4_library,0,0,800,400);
}

function loseScreen_(){
  image(loseScreen,0,0,800,400);
  reset();
}

function how_to_play(){
  image(howtoplay,0,0,800,400);
}

function menu(){
  image(menu_,0,0,800,400);
}

function how_not_to_play_screen(){
  image(how_not_to_play,0,0,800,400);
}

// ------------------------------------------------------------
// Game Reset Function
// ------------------------------------------------------------
function reset(){
  score = 0;
  worm_array = [];
  girl1 = new girl(character, character_f);
  worm1 = new worm(worm_i, 390);
  worm_array.push(worm1);

  time = 0;
  wormspan = false;
  wormspan1 = false;
  wormspan2 = false;
  life1.life = 3;
  girl1.x = 3;
  girl1.right = true;
  
  // Restart background music
  if (!backgroundmusic.isPlaying()) {
    backgroundmusic.loop();
    backgroundmusic.setVolume(0.4); 
  }
}

// ------------------------------------------------------------
// Machine Learning Hand Control Logic
// ------------------------------------------------------------
function ML(){
  l = 0;
  
  for (let i = 0; i < hands.length; i++) {
    let hand = hands[i];
    
    for (let j = 0; j < hand.keypoints.length; j++) {
      let keypoint = hand.keypoints[j];
      
      // If index finger is below middle knuckle → interpret as "fist" → jump
      if(hand.keypoints[8].y >= hand.keypoints[5].y) {
        if(l % 10000 == 0 && (screen == 2 || screen == 4)){
          jumping.play();
          l++;
        }
        girl1.jump();
      }
      
      // Draw fingertip circle for visual feedback
      if(hand.keypoints[8]){
        fill(0,255,0);
        noStroke();
        circle(keypoint.x, keypoint.y, 10);
      }
      
      // Control movement via which hand is raised
      if (hand.handedness === "Left") {
        girl1.right = true;
        girl1.update_Ml();
      }
      if (hand.handedness === "Right") {
        girl1.right = false;
        girl1.update_Ml();
      }
    }
  }
}

// ------------------------------------------------------------
// ML5 Callback: Store Detected Hands
// ------------------------------------------------------------
function gotHands(results) {
  hands = results;
}
