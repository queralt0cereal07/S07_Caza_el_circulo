let x, y;
let rBase = 30;        // mida base del cercle
let rPulse = 0;        // pulsació del cercle
let pulseDir = 1;
let score = 0;
let startTime = 0;
let gameOver = false;
let pausa = false;
let dificil = false;
let circleColor;        // color actual del cercle

// Colors fixos que canvia el cercle
let colors = [
  [248, 220, 155], // groguenc
  [255,158,151], // vermell
  [164,193,221], // blau
  [165,193,168], // verd
  [216,153,107]  // taronja
];
let colorIndex = 0;

// Confeti de pollitos
let confeti = [];

function setup() {
  let canvas = createCanvas(900, 500);
  canvas.parent("contenedor");
  textAlign(CENTER, CENTER);
  x = width / 2;
  y = height / 2;
  moveCircle();
  startTime = millis();
  circleColor = color(...colors[colorIndex]);
}

function draw() {
  background(255,255,224);

  if (pausa) {
    fill(248, 220, 155);
    textSize(24);
    text("PAUSA (P per seguir)", width / 2, height / 2);
    return;
  }

  let t = timeLeft();
  if (t === 0 && !gameOver) {
  gameOver = true;
  // generar confeti
  for (let i = 0; i < 40; i++) {
    confeti.push({
      x: random(width),
      y: random(-400, -20),
      vy: random(1, 3),
      emoji: random(["🐥", "🥚", "🐣"]),  // escollim aleatoriament pollito o ou
      rot: random(TWO_PI),
      rSpeed: random(-0.05, 0.05)
    });
  }
  }

  // Text superior
  fill(248, 220, 155);
  textSize(18);
  text("Temps: " + nf(t, 2), width / 2, 30);
  text("Punts: " + score, width / 2, 60);

  // Cercle amb pulsació i glow
  if (!gameOver) {
    rPulse += 0.2 * pulseDir;
    if (rPulse > 4 || rPulse < -4) pulseDir *= -1;

    let d = dist(mouseX, mouseY, x, y);
    if (d < rBase) {
    } else {
      strokeWeight(3);
      stroke(125, 106, 66);
    }

    fill(circleColor);
    circle(x, y, (rBase + rPulse) * 2);
  }

  // Confeti si s'ha acabat el joc
  if (gameOver) {
    textSize(28);
    fill(248, 220, 155);
    text("¡FI! Punts: " + score, width / 2, height / 2);

    for (let p of confeti) {
      push();
      translate(p.x, p.y);
      rotate(p.rot);
      textSize(24);
      text(p.emoji, 0, 0);
      pop();

      p.y += p.vy;
      p.rot += p.rSpeed;
    }

    confeti = confeti.filter(p => p.y < height + 40);
  }
}

function moveCircle() {
  x = random(rBase, width - rBase);
  y = random(rBase, height - rBase);
}

function mousePressed() {
  if (gameOver) return;
  let d = dist(mouseX, mouseY, x, y);
  if (d < rBase) {
    moveCircle();
    rBase = max(10, rBase - 2);
    score++;

    // canvi de color en ordre
    colorIndex++;
    if (colorIndex >= colors.length) colorIndex = 0;
    circleColor = color(...colors[colorIndex]);
  }
}

function timeLeft() {
  let total = dificil ? 10 : 20;
  let elapsed = int((millis() - startTime) / 1000);
  return max(0, total - elapsed);
}

function keyPressed() {
  if (key === 'R' || key === 'r') {
    score = 0;
    gameOver = false;
    startTime = millis();
    moveCircle();
    rBase = 30;
    colorIndex = 0;
    circleColor = color(...colors[colorIndex]);
    confeti = [];
  }
  if (key === 'P' || key === 'p') pausa = !pausa;
  if (key === 'D' || key === 'd') {
    dificil = !dificil;
    startTime = millis();
  }
}