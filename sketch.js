let x, y, d;
let offSet = 0;
let numCircles = 10;
let spacing, offSetAmount;
let colorPalette = ['#FFC4EB', '#FFE4FA', '#F1DEDC', '#E1DABD', '#ABC798'];

function setup() {
  createCanvas(600, 600);
  x = width / 2;
  y = height / 2;
  d = width;
  spacing = d / numCircles;
  offSetAmount = spacing;

}

function draw() {
  background(255);
  d = width;
  spacing = d / numCircles;

  let dynamicOffset = sin(frameCount * 0.05) * spacing;

  for (let i = 0; i < numCircles; i++) {
    fill(colorPalette[i % colorPalette.length]);
    ellipse(x + dynamicOffset + i * 10, y, d, d);
    d -= spacing;
  }
}
