/*
Name:Lost in Digit Time, 
Date:18 October 2025, 
Author: Jiang He Zhang (Hez)

Inspired by Ryoji Ikeda, I tried to use digits of "0"and "1" to shape the concept of time.
It looks like an eye, losing in the sight of time. 

Reference: Ryoji Ikeda, Code-verse, 2018, https://www.ryojiikeda.com/project/x_verse/#data_verse_1
*/

let lastTime = 0;
let num = 0;
let info = ["1", "0"];
let secondAngle = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
}

function draw() {
  background(0);
  //hour
  let totalSeconds = minute() * 60 + second();
  let hourSize = map(totalSeconds, 0, 3600, 0, width / 2); //60min*60sec->size

  //Rotate and increase drawDigit() and drawRec(). I used chatgpt to tell me how to increase and rotate drawDigit() simutaneously

  let now = millis(); //value of sec
  if (now - lastTime > 1000) {
    //reset
    num++;
    lastTime = now;
  }

  for (let i = 0; i < num; i++) {
    push();
    translate(width / 2, height / 2);
    rotate(i * 6 - 90); //360/(12*5)
    drawRec();
    pop();
  }
  fill(0);
  circle(width / 2, height / 2, windowWidth / 1.5);
  for (let i = 0; i < num; i++) {
    push();
    translate(width / 2, height / 2);
    rotate(-i * 6); //360/(12*5)
    drawDigit();
    pop();
  }

  //balck hole
  print(hourSize);
  fill(0);
  circle(width / 2, height / 2, windowWidth / 30 + hourSize);
}

//one line of drawDigit()
function drawDigit() {
  let digit = random(info);
  //1 line of digits
  for (let i = 0; i < windowWidth / 3; i += 10) {
    push();
    fill(255);
    let x = random(i); //horizontal movement
    textSize(10);
    text(digit, x + 5, 5);
    pop();
  }
}

//one line of drawRec()
function drawRec() {
  for (let i = 0; i < windowWidth; i += 20) {
    push();
    fill(255);
    let x = random(i);
    rect(0, x, random(20), 2);
    pop();
  }
}
