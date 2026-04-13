let seagrasses = [];
let tribes = [];
let fishes = [];
let displayIframe;
let closeBtn;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // 初始化動態海草
  for (let i = 0; i < 15; i++) {
    seagrasses.push(new Seagrass(random(width)));
  }

  // 初始化生態部落 (作品泡泡)
  // 請在此修改 url 為各週作業的實際路徑
  let weekUrls = [
    { label: "第一週", url: "week1/index.html" },
    { label: "第二週", url: "week2/index.html" }
  ];

  for (let i = 0; i < weekUrls.length; i++) {
    tribes.push(new EcoTribe(random(width * 0.2, width * 0.8), random(height * 0.2, height * 0.6), weekUrls[i]));
  }

  // 初始化奇幻魚群
  for (let i = 0; i < 5; i++) {
    fishes.push(new FantasyFish());
  }

  // 建立 iframe 元素並隱藏
  displayIframe = createElement('iframe');
  displayIframe.id('uframe');
  displayIframe.style('width', '70%');
  displayIframe.style('height', '70%');
  displayIframe.style('border', '5px solid white');
  displayIframe.style('border-radius', '15px');
  displayIframe.style('box-shadow', '0 0 20px rgba(0,0,0,0.5)');
  displayIframe.style('z-index', '100'); // 確保在最上層
  displayIframe.position(width * 0.15, height * 0.15);
  displayIframe.hide();

  // 建立關閉按鈕
  closeBtn = createButton('Close X');
  closeBtn.style('z-index', '101'); // 確保按鈕在 iframe 之上
  closeBtn.position(width * 0.8, height * 0.11);
  closeBtn.mousePressed(() => {
    displayIframe.hide();
    closeBtn.hide();
  });
  closeBtn.hide();
}

function draw() {
  // 深海漸層背景效果
  background(10, 25, 50);
  noStroke();
  fill(20, 60, 100, 150);
  rect(0, 0, width, height);

  // 繪製海草
  seagrasses.forEach(grass => grass.display());

  // 繪製魚群
  fishes.forEach(fish => {
    fish.move();
    fish.display();
  });

  // 繪製生態部落 (泡泡)
  tribes.forEach(tribe => {
    tribe.float();
    tribe.display();
  });
}

function mousePressed() {
  tribes.forEach(tribe => tribe.checkClicked());
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  displayIframe.position(width * 0.15, height * 0.15);
  closeBtn.position(width * 0.8, height * 0.11);
}

// --- 類別定義 ---

class Seagrass {
  constructor(x) {
    this.x = x;
    this.segments = random(10, 20);
    this.h = random(100, 300);
    this.off = random(1000);
  }
  display() {
    stroke(46, 139, 87, 200);
    strokeWeight(8);
    noFill();
    beginShape();
    for (let i = 0; i <= this.segments; i++) {
      let y = map(i, 0, this.segments, height, height - this.h);
      let sway = map(noise(this.off + i * 0.1 + frameCount * 0.01), 0, 1, -30, 30);
      vertex(this.x + sway, y);
    }
    endShape();
  }
}

class EcoTribe {
  constructor(x, y, data) {
    this.pos = createVector(x, y);
    this.data = data;
    this.r = 60;
    this.off = random(1000);
  }
  float() {
    this.pos.y += sin(this.off + frameCount * 0.02) * 0.5;
  }
  display() {
    push();
    translate(this.pos.x, this.pos.y);
    fill(173, 216, 230, 100);
    stroke(255, 200);
    strokeWeight(2);
    circle(0, 0, this.r * 2);
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(16);
    text(this.data.label, 0, 0);
    pop();
  }
  checkClicked() {
    if (dist(mouseX, mouseY, this.pos.x, this.pos.y) < this.r) {
      displayIframe.attribute('src', this.data.url);
      displayIframe.show();
      closeBtn.show();
    }
  }
}

class FantasyFish {
  constructor() {
    this.pos = createVector(random(width), random(height));
    this.vel = createVector(random(1, 2), 0);
    this.size = random(20, 40);
    this.color = color(random(100, 255), random(100, 255), 255, 180);
  }
  move() {
    this.pos.add(this.vel);
    if (this.pos.x > width + 100) this.pos.x = -100;
  }
  display() {
    push();
    translate(this.pos.x, this.pos.y);
    fill(this.color);
    beginShape();
    vertex(this.size, 0); // 魚頭
    vertex(0, -this.size/2); // 魚背
    vertex(-this.size, 0); // 魚尾中心
    vertex(-this.size*1.5, -this.size/2); // 魚尾上
    vertex(-this.size*1.5, this.size/2); // 魚尾下
    vertex(-this.size, 0);
    vertex(0, this.size/2); // 魚肚
    endShape(CLOSE);
    pop();
  }
}
