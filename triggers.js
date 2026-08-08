function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6lvxOT1wLt4":
        Script1();
        break;
      case "5n9e4OP6RGl":
        Script2();
        break;
      case "67dmMJsvXE3":
        Script3();
        break;
      case "6DvSXyCMMQr":
        Script4();
        break;
      case "63ITxHEj7ek":
        Script5();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  player.once(() => {
const target = object('6bItXSXSAPQ');
const duration = 750;
const easing = 'ease-out';
const id = '6Ws8D4GmIWw';
const pulseAmount = 0.07;
const delay = 3000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  player.once(() => {
const target = object('6bR78OzWZFj');
const duration = 750;
const easing = 'ease-out';
const id = '6K9aTvK7U0A';
const growAmount = 0.2;
const delay = 18438;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  player.once(() => {
const target = object('6bR78OzWZFj');
const duration = 750;
const easing = 'ease-out';
const id = '6XsEMzAfjup';
const shrinkAmount = 0;
const delay = 18938;
addToTimeline(
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function()
{
  const target = object('6bR78OzWZFj');
const duration = 750;
const easing = 'ease-out';
const id = '6K9aTvK7U0A';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('6bR78OzWZFj');
const duration = 750;
const easing = 'ease-out';
const id = '6XsEMzAfjup';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
