(() => {
  const canvas = document.querySelector('#game'), ctx = canvas.getContext('2d');
  const scoreEl = document.querySelector('#score'), livesEl = document.querySelector('#lives'), status = document.querySelector('#status');
  const W=canvas.width,H=canvas.height, keys=new Set();
  let paddle, ball, bricks, score, lives, running, paused, launched, last=0;
  function reset(){paddle={x:W/2-55,y:H-35,w:110,h:12,speed:470};ball={x:W/2,y:H-55,r:9,vx:0,vy:0};bricks=[];for(let r=0;r<5;r++)for(let c=0;c<10;c++)bricks.push({x:45+c*72,y:55+r*27,w:62,h:15,alive:true});score=0;lives=3;running=true;paused=false;launched=false;updateHud();status.textContent='Press Space to launch';}
  function updateHud(){scoreEl.textContent=score;livesEl.textContent=lives;}
  function launch(){if(!running){reset();return;}if(!launched){launched=true;ball.vx=190;ball.vy=-310;status.textContent='';}}
  addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();keys.add(e.key.toLowerCase());if(e.key===' '){if(!running)reset();else launch();}if(e.key.toLowerCase()==='p'&&running){paused=!paused;status.textContent=paused?'Paused':'';}});
  addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  function update(dt){if(!running||paused)return;let dir=(keys.has('arrowright')||keys.has('d')?1:0)-(keys.has('arrowleft')||keys.has('a')?1:0);paddle.x=Math.max(0,Math.min(W-paddle.w,paddle.x+dir*paddle.speed*dt));if(!launched){ball.x=paddle.x+paddle.w/2;return;}ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
    if(ball.x<ball.r||ball.x>W-ball.r)ball.vx*=-1;if(ball.y<ball.r)ball.vy=Math.abs(ball.vy);
    if(ball.vy>0&&ball.y+ball.r>=paddle.y&&ball.y-ball.r<=paddle.y+paddle.h&&ball.x>=paddle.x&&ball.x<=paddle.x+paddle.w){let offset=(ball.x-(paddle.x+paddle.w/2))/(paddle.w/2);ball.vx=offset*370;ball.vy=-Math.sqrt(Math.max(100,ball.vx*ball.vx+310*310));}
    for(const b of bricks)if(b.alive&&ball.x+ball.r>b.x&&ball.x-ball.r<b.x+b.w&&ball.y+ball.r>b.y&&ball.y-ball.r<b.y+b.h){b.alive=false;ball.vy*=-1;score+=10;updateHud();break;}
    if(ball.y>H+ball.r){lives--;updateHud();if(!lives){running=false;status.textContent='Game over · Space to restart';}else{launched=false;ball.vx=ball.vy=0;status.textContent='Life lost · Space to launch';}}
    if(bricks.every(b=>!b.alive)){running=false;status.textContent='You cleared the wall! · Space to replay';}
  }
  function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle='#182a49';for(const b of bricks)if(b.alive){ctx.fillStyle=['#65d6e8','#65a9e8','#8e8af4','#c08af4','#ed91be'][Math.floor((b.y-55)/27)];ctx.fillRect(b.x,b.y,b.w,b.h);}ctx.fillStyle='#f4f7ff';ctx.fillRect(paddle.x,paddle.y,paddle.w,paddle.h);ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);ctx.fillStyle='#7ef0dc';ctx.shadowBlur=18;ctx.shadowColor='#7ef0dc';ctx.fill();ctx.shadowBlur=0;}
  function frame(t){let dt=Math.min((t-last)/1000||0,.03);last=t;update(dt);draw();requestAnimationFrame(frame);}reset();requestAnimationFrame(frame);
})();
