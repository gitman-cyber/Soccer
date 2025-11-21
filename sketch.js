let player, opponent, ball;
let goalLeft, goalRight;
let playerSpeed = 5;
let ballMaxSpeed = 8;
let scorePlayer = 0;
let scoreOpponent = 0;
let fieldWidth = 800;
let fieldHeight = 400;

function setup() {
  createCanvas(fieldWidth, fieldHeight);

  // Player
  player = createSprite(100, height / 2, 40, 40);
  player.shapeColor = color(0, 0, 255);

  // Opponent
  opponent = createSprite(width - 100, height / 2, 40, 40);
  opponent.shapeColor = color(255, 0, 0);

  // Ball
  ball = createSprite(width / 2, height / 2, 20, 20);
  ball.shapeColor = color(255, 255, 0);
  ball.friction = 0.6;

  // Goals
  goalLeft = createSprite(10, height / 2, 20, 100);
  goalLeft.immovable = true;

  goalRight = createSprite(width - 10, height / 2, 20, 100);
  goalRight.immovable = true;
}

function draw() {
  background(0, 128, 0);

  // Draw field
  stroke(255);
  line(width / 2, 0, width / 2, height);
  ellipse(width / 2, height / 2, 100, 100);

  // Player movement
  if (keyDown(UP_ARROW)) player.position.y -= playerSpeed;
  if (keyDown(DOWN_ARROW)) player.position.y += playerSpeed;
  if (keyDown(LEFT_ARROW)) player.position.x -= playerSpeed;
  if (keyDown(RIGHT_ARROW)) player.position.x += playerSpeed;

  // Keep player in bounds
  player.position.x = constrain(player.position.x, 0, width);
  player.position.y = constrain(player.position.y, 0, height);

  // Enhanced Opponent AI
  opponentAI();

  // Ball collision with player
  player.collide(ball, playerKick);
  opponent.collide(ball, opponentKick);

  // Ball slows down gradually
  ball.velocity.x *= ball.friction;
  ball.velocity.y *= ball.friction;

  // Check goals
  if (ball.overlap(goalLeft)) {
    scoreOpponent++;
    resetBall();
  }
  if (ball.overlap(goalRight)) {
    scorePlayer++;
    resetBall();
  }

  // Score display
  fill(255);
  textSize(32);
  textAlign(CENTER);
  text(`${scorePlayer} : ${scoreOpponent}`, width / 2, 40);

  drawSprites();
}

// Player kicking function
function playerKick(playerSprite, ballSprite) {
  let kickSpeed = ballMaxSpeed;
  let dx = 0;
  let dy = 0;

  if (keyDown('w')) dy = -kickSpeed;
  if (keyDown('s')) dy = kickSpeed;
  if (keyDown('a')) dx = -kickSpeed;
  if (keyDown('d')) dx = kickSpeed;

  // If no key pressed, push ball away from player
  if (dx === 0 && dy === 0) {
    dx = (ball.position.x - player.position.x) * 0.5;
    dy = (ball.position.y - player.position.y) * 0.5;
  }

  ball.velocity.x = dx;
  ball.velocity.y = dy;
}

// Opponent kicking function
function opponentKick(opponentSprite, ballSprite) {
  let dx = (goalLeft.position.x - ball.position.x) * 0.25;
  let dy = (goalLeft.position.y - ball.position.y) * 0.25;
  ball.velocity.x = dx;
  ball.velocity.y = dy;
}

// Enhanced AI function
function opponentAI() {
  // Move toward the ball if it's on their side or close to them
  let speed = 3;
  let predictionX = ball.position.x + ball.velocity.x * 5;
  let predictionY = ball.position.y + ball.velocity.y * 5;

  if (predictionX > width / 2) {
    // Horizontal movement to align with ball
    if (predictionY < opponent.position.y) opponent.position.y -= speed;
    if (predictionY > opponent.position.y) opponent.position.y += speed;

    if (predictionX < opponent.position.x + 50) opponent.position.x -= speed;
  } else {
    // Return toward initial position
    if (opponent.position.y < height / 2) opponent.position.y += speed;
    if (opponent.position.y > height / 2) opponent.position.y -= speed;
    if (opponent.position.x < width - 100) opponent.position.x += speed;
  }

  // Keep opponent in bounds
  opponent.position.x = constrain(opponent.position.x, width / 2, width);
  opponent.position.y = constrain(opponent.position.y, 0, height);
}

// Reset ball
function resetBall() {
  ball.position.x = width / 2;
  ball.position.y = height / 2;
  ball.velocity.x = 0;
  ball.velocity.y = 0;
  player.position.x = 100;
  player.position.y = height / 2;
  opponent.position.x = width - 100;
  opponent.position.y = height / 2;
}
