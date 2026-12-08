let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');
let drawing = false, tool = 'line', startX, startY, snapshot;

function setTool(t){
  tool = t;
  document.querySelectorAll('.toolbar button').forEach(b=>b.classList.remove('active'));
  document.getElementById('btn-'+t).classList.add('active');
}
function clearCanvas(){ ctx.clearRect(0,0,canvas.width,canvas.height); }

canvas.addEventListener('mousedown', e=>{
  drawing = true;
  let r = canvas.getBoundingClientRect();
  startX = e.clientX - r.left; startY = e.clientY - r.top;
  snapshot = ctx.getImageData(0,0,canvas.width,canvas.height);
});
canvas.addEventListener('mousemove', e=>{
  if(!drawing) return;
  let r = canvas.getBoundingClientRect();
  let x = e.clientX - r.left, y = e.clientY - r.top;
  ctx.putImageData(snapshot,0,0);
  ctx.strokeStyle = tool==='eraser' ? 'white' : document.getElementById('color').value;
  ctx.lineWidth = tool==='eraser' ? 20 : document.getElementById('width').value;
  ctx.beginPath();
  if(tool==='line' || tool==='eraser'){ ctx.moveTo(startX,startY); ctx.lineTo(x,y); ctx.stroke(); }
  if(tool==='circle'){ let rad = Math.sqrt((x-startX)**2+(y-startY)**2); ctx.arc(startX,startY,rad,0,Math.PI*2); ctx.stroke(); }
  if(tool==='rect'){ ctx.strokeRect(startX,startY,x-startX,y-startY); }
});
canvas.addEventListener('mouseup', ()=> drawing=false);
canvas.addEventListener('mouseleave', ()=> drawing=false);