let x,y,d;
let offSet = 0;
let numCricles = 10;
let lineSize;
let spacing;
let offSetAmount;
let colorPalette = ['#55C4F2','#B38450','#F2A955','#6B8F9D','#736B62','#55C4F2','#B38450','#F2A955','#6B8F9D','#736B62'];
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);

  x = width/2;
  y = height/2;

  d = width;
  spacing = d/numCricles;
  offSetAmount = spacing;
}
function draw() {

  d = width;
  offSet = 0;
  spacing = d/numCricles;
  offSetAmount = spacing;


for (let i=0;i < numCricles;i++)
{

fill(colorPalette[i]);
ellipse(x + offSet,y,d);
d = d - spacing;

offSet += offSetAmount;

if (offSet > spacing || offSet < -spacing)
{
  offSetAmount = offSetAmount * -1;
}


}
}
