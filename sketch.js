/*
Template for IMA's Creative Coding Lab 

Project A: Generative Creatures
CCLaboratories Biodiversity Atlas 
*/

let img;
let cnv; // p5 canvas reference

function preload() {
  img = loadImage("Infrared Gun.png");
}


let R = 1;
let Rc = 150; 
let n = 10;
let spin = false; 

function setup() {
    cnv = createCanvas(800, 500);
    cnv.id("p5-canvas");
    cnv.parent("p5-canvas-container");
    noCursor();
    angleMode(DEGREES);
}

function draw() {
noStroke();

fill(255, 0, 0, 7);      
ellipse(0, 0, 500, 300);

fill(0, 0, 255, 7);
ellipse(width, 0, 500, 300);

fill(0, 0, 255, 7);
ellipse(0, height, 500, 300);

fill(255, 0, 0, 7);
ellipse(width, height, 500, 300);
  
push();
translate(width/2, height/2);
noFill();
strokeWeight(2);

for (let a = 0; a < 360; a += 15) {
  let n = noise(a * 0.05, frameCount * 0.01);
  let r = map(n, 0, 1, 80, 200);
  let x = cos(a) * r;
  let y = sin(a) * r;
  
  let Shift = sin((frameCount )); 
  let red1 = map(Shift, -1, 1, 180, 255);
  let blue1 = map(Shift, -1, 1, 180, 255);
  
  if (a % 30 == 0) {
    stroke(red1, 0, 0, 25);  
  } else {
    stroke(0, 0, blue1, 25);  
  }
  point(x, y);
}
pop();
  
  let heat = (sin(frameCount * 0.6) + 1) * 0.3; 
let sw = map(heat, 0, 1, 1, 6);
let a  = map(heat, 0, 1, 90, 200);
stroke(0, a);
strokeWeight(sw);
  
  
  imageMode(CENTER);
  image(img, mouseX, mouseY, 50, 50);

  let bgPulse = sin(frameCount * 3);
  let bgGrey = map(bgPulse, -1, 1, 200, 240);
  background(bgGrey, 15);

  let x, y;

  if (spin == true) {
    let t = frameCount * 1.5; 
    x = width / 2  + width * 0.35 * sin(t);
    y = height / 2 + height * 0.25 * sin(t * 2);
  } else 
  { let angle = frameCount * 2.5;
    x = width/2 + Rc * cos(angle);
    y = height/2 + Rc * sin(angle);}
  
if (frameCount % 120) {
  push();
  noFill();
  stroke(255, 100);           
  strokeWeight(2);
  let shockSize = map(frameCount % 120, 0, 20, 50, 500);
  ellipse(x, y, shockSize, shockSize);
  pop();
}

  let x1 = x + R * cos(frameCount * n);
  let y1 = y + R * sin(frameCount * n);
  line(x, y, x1, y1);

  let x2 = x + R * cos(frameCount * n + 90);
  let y2 = y + R * sin(frameCount * n + 90);
  line(x, y, x2, y2);

  let x3 = x + R * cos(frameCount * n + 180);
  let y3 = y + R * sin(frameCount * n + 180);
  line(x, y, x3, y3);

  let x4 = x + R * cos(frameCount * n + 270);
  let y4 = y + R * sin(frameCount * n + 270);
  line(x, y, x4, y4);


  drawCreature(x, y);

  R = map(sin(frameCount * 3), -1, 1, 1, 200);
  let d = dist(width/2, height/2, mouseX, mouseY);
  n = map(d, 0, width, 1, 10);
}

function mousePressed() {
  if (spin == true) {
    spin = false;
  } else {
    spin = true;
  }
}

function drawCreature(x, y) {
  push();
noFill();
stroke(0, 40);
let u = -60 * sin(frameCount * 0.03);
let v = -60 * cos(frameCount * 0.02);
circle(x + u, y + v, 20);
push();
noFill();
stroke(0, 40);
let u2 = 60 * sin(frameCount * 0.03);
let v2 = 60 * cos(frameCount * 0.02);
circle(x + u2, y + v2, 20);
pop();
pop();
  
  push();
  translate(x, y); 
  
  noFill();
  stroke(30);
  strokeWeight(2);
  ellipse(0, 0, 40, 40);

  let leftBase  = 180 + sin(frameCount * 0.5) * 15;
  let rightBase = sin(frameCount * 0.5) * -15;

  drawLeftArm(-24, 0, 48, leftBase);
  drawRightArm(24, 0, 48, rightBase);

  pop();
}

function drawLeftArm(x, y, length, angle) {
  push();
  translate(x, y);
  rotate(angle);
  strokeWeight(6);
  stroke(0);
  line(0, 0, length, 0);

  translate(length, 0);
  let Base = sin(frameCount * 8);    
  let Angle = Base * 80; 
  rotate(Angle);
 
  let t = (Base + 1) * 0.5;          
  let cr = 255 * t;                      
  let cb = 255 * (1 - t);                 
  stroke(cr, 0, cb, 140);               
  line(0, 0, length / 2, 0);
  let wing2 = sin(frameCount ) * 2;
  line(0, 0, length * 1 + wing2, 0);
  pop();
  
}

function drawRightArm(x, y, length, angle) {
  push();
  translate(x, y);
  rotate(angle);
  strokeWeight(6);
  stroke(0);
  line(0, 0, length, 0);
  

  translate(length, 0);
  let Base = -sin(frameCount * 8);  
  let Angle = Base * 50;
  rotate(Angle);

  let t = (Base + 1) * 0.5;
  let rc = 255 * t;
  let bc = 255 * (1 - t);
  stroke(rc, 0, bc, 140);
  strokeWeight(8);
  line(0, 0, length / 2, 0);
  let wing2 = sin(frameCount ) * 2;
  line(0, 0, length * 1 + wing2, 0);
  pop();
}