/* ===== Renderer: two lanes, same script, without and with ===== */
const worldOf={},LWp=200,LHp=70,CHp=LHp*2+2;
const lanePix=(id,t,on)=>pix(LWp,LHp,.625,pal(worldOf[id],on),()=>{GT=t;c.beginPath();c.rect(0,0,W,L);c.clip();if(!V[id][2]?.nobg)bg();V[id][1](t,on)});
const chip=(x,s,X,Y,m,col)=>{x.font=`${11*m}px "Jersey 10","Courier New",monospace`;x.textAlign='left';x.textBaseline='middle';const w=Math.round(x.measureText(s).width/m)+6;x.fillStyle=INK;x.fillRect(X-m,Y-m,(w+2)*m,13*m);x.fillStyle=col;x.fillRect(X,Y,w*m,11*m);x.fillStyle='#ffffff';x.fillText(s,X+3*m,Y+5.8*m)};
const paint=(id,cv,t)=>{const m=cv.width/LWp,x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle=INK;x.fillRect(0,0,cv.width,cv.height);for(const on of[0,1]){const y=on?(LHp+2)*m:0;blit(x,lanePix(id,t,on),0,y,m);chip(x,on?'With':'Without',4*m,y+4*m,m,on?OK:'#4a3a58')}};
