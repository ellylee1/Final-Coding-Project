let particles = [];
let pulses = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(2);

  for (let i = 0; i < 450; i++) {
    particles.push({
      angle: random(TWO_PI),
      radius: random(0.29, 0.46),
      speed: random(0.002, 0.009),
      size: random(0.7, 2.4),
      seed: random(1000)
    });
  }
}

function draw() {
  background(0);

  translate(width / 2, height / 2);

  let s = min(width, height);
  let t = millis() / 1000;

  blendMode(ADD);

  // Orbital particles
  for (let p of particles) {
    p.angle += p.speed;

    let r = s * (
      p.radius + 0.018 * sin(t * 1.4 + p.seed)
    );

    let x = cos(p.angle) * r;
    let y = sin(p.angle) * r;

    noStroke();

    // Purple glow
    fill(105, 70, 255, 25);
    circle(x, y, p.size * 5);

    // Cyan particles
    fill(100, 210, 255, 170);
    circle(x, y, p.size);
  }

  // Automatic energy pulses
  if (frameCount % 100 === 1) {
    pulses.push({ age: 0 });
  }

  for (let p of pulses) {
    p.age += 0.009;

    let r = s * (0.275 + p.age * 0.22);

    noFill();
    stroke(
      100, 170, 255,
      100 * max(0, 1 - p.age)
    );
    strokeWeight(1);

    beginShape();

    for (let i = 0; i < 180; i++) {
      let a = i * TWO_PI / 180;

      let rr = r
        + s * 0.009 * sin(a * 9 + t * 2)
        + s * 0.004 * sin(a * 17 - t);

      vertex(
        cos(a) * rr,
        sin(a) * rr
      );
    }

    endShape(CLOSE);
  }

  pulses = pulses.filter(p => p.age < 1);

  blendMode(BLEND);
}

// Click to create an energy pulse
function mousePressed() {
  pulses.push({ age: 0 });
}

// Responsive canvas
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
