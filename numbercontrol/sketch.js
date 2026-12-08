const firebaseConfig = {
  apiKey: "AIzaSyA6yaSNNKcBfwDJ8Kpgg5TNv9crc7PFjRs",
  authDomain: "bubbledown-9d9e6.firebaseapp.com",
  databaseURL: "https://bubbledown-9d9e6-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "bubbledown-9d9e6",
  storageBucket: "bubbledown-9d9e6.firebasestorage.app",
  messagingSenderId: "396287628117",
  appId: "1:396287628117:web:2e7da5fbeaf73149cb95dc",
  measurementId: "G-9LN9HFR84B"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

let buttonX1;
let buttonX2;
let buttonY;
let buttonRadius;
let number = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  init();

  // Firebase에 저장된 현재 숫자를 받아 핸드폰 화면과 맞춤
  db.ref("number/value").on("value", (snap) => {
    if (snap.val() !== null) number = snap.val();
  });
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  init();
}

function init() {
  // 핸드폰 화면 폭에 맞춰 버튼 위치와 크기를 비율로 계산
  buttonX1 = width * 0.2;
  buttonX2 = width * 0.8;
  buttonY = height * 0.52;
  buttonRadius = constrain(min(width, height) * 0.1, 36, 56);
}

function draw() {
  background(15, 17, 21);

  // 상단 안내 텍스트 (모바일 패널 느낌)
  noStroke();
  fill(140, 150, 170);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.035, 13, 18));
  text("NUMBER CONTROL (0 - 9)", width * 0.5, height * 0.16);

  // 중앙 숫자 표시 패널 배경
  let panelW = min(width * 0.42, 220);
  let panelH = min(height * 0.34, 240);
  rectMode(CENTER);
  fill(26, 30, 38);
  stroke(50, 58, 72);
  strokeWeight(2);
  rect(width * 0.5, buttonY, panelW, panelH, 28);

  // 중앙 숫자
  noStroke();
  fill(255);
  textSize(constrain(panelH * 0.58, 80, 150));
  textAlign(CENTER, CENTER);
  text(number, width * 0.5, buttonY);

  // 왼쪽 감소 버튼 (buttonX1)
  drawButton(buttonX1, buttonY, buttonRadius, "left", number > 0);

  // 오른쪽 증가 버튼 (buttonX2)
  drawButton(buttonX2, buttonY, buttonRadius, "right", number < 9);

  // 하단 0~9 인디케이터 점
  drawDots();
}

function drawButton(x, y, r, dir, enabled) {
  push();
  translate(x, y);

  // 원형 버튼 배경 및 테두리
  fill(enabled ? 34 : 22, enabled ? 39 : 25, enabled ? 50 : 32);
  stroke(enabled ? 255 : 75);
  strokeWeight(2);
  ellipse(0, 0, r * 2, r * 2);

  // 화살표 삼각형
  noStroke();
  fill(enabled ? 255 : 85);
  let s = r * 0.32;
  if (dir === "left") {
    triangle(-s, 0, s * 0.65, -s * 0.9, s * 0.65, s * 0.9);
  } else {
    triangle(s, 0, -s * 0.65, -s * 0.9, -s * 0.65, s * 0.9);
  }
  pop();
}

function drawDots() {
  let dotSpacing = constrain(width * 0.055, 16, 26);
  let startX = width * 0.5 - (9 * dotSpacing) / 2;
  let dotY = height * 0.82;

  noStroke();
  for (let i = 0; i <= 9; i++) {
    if (i === number) {
      fill(255);
      ellipse(startX + i * dotSpacing, dotY, 10, 10);
    } else {
      fill(65, 72, 88);
      ellipse(startX + i * dotSpacing, dotY, 6, 6);
    }
  }
}

function mousePressed() {
  // 왼쪽 버튼: 숫자 1 감소 (최소 0)
  if (dist(mouseX, mouseY, buttonX1, buttonY) < buttonRadius) {
    number = max(0, number - 1);
    sendNumber();
  }

  // 오른쪽 버튼: 숫자 1 증가 (최대 9)
  if (dist(mouseX, mouseY, buttonX2, buttonY) < buttonRadius) {
    number = min(9, number + 1);
    sendNumber();
  }
}

// 바뀐 숫자를 Firebase에 저장
function sendNumber() {
  db.ref("number/value").set(number);
}