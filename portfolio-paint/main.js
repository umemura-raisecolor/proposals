// メニュー開閉
const menuBtn = document.querySelector('.menu-btn');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', document.body.classList.contains('menu-open'));
  });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
}

// スクロールで表示
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 数字のカウントアップ
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const to = parseInt(el.dataset.to, 10);
    const dur = 1600;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-to]').forEach(el => countIO.observe(el));

// 施工事例の絞り込み
const filters = document.querySelectorAll('.filters button');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  const cat = btn.dataset.cat;
  document.querySelectorAll('.work[data-cat]').forEach(w => {
    w.classList.toggle('hide', cat !== 'all' && w.dataset.cat !== cat);
  });
}));

// デモ用フォーム(送信はされません)
const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    form.querySelector('.msg').classList.add('show');
  });
}

/* ヒーローのローラー演出 */
(function(){
  var cv=document.querySelector('.hero .paintcv'),rh=document.querySelector('.hero .rollerhand');
  if(!cv||!rh||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){if(cv)cv.remove();if(rh)rh.remove();return;}
  var hero=cv.parentNode,W=hero.clientWidth,H=hero.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
  cv.width=W*dpr;cv.height=H*dpr;var g=cv.getContext('2d');g.scale(dpr,dpr);
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  var small=W<700,Lr=small?190:290,sp=Lr*.78,R2=Math.SQRT1_2;
  // 行ごとの経路(x+y=c の斜め線を、左下→右上、右上→左下と往復)
  var pts=[],k=0,c=-20;
  while(c<W+H+Lr){
    var x0=Math.max(-60,c-H-60),x1=Math.min(W+60,c+60),A=[x0,c-x0],B=[x1,c-x1];
    if(k%2==0){pts.push(A,B)}else{pts.push(B,A)}
    c+=sp*Math.SQRT2;k++;
  }
  var segs=[],total=0;
  for(var i=1;i<pts.length;i++){var dx=pts[i][0]-pts[i-1][0],dy=pts[i][1]-pts[i-1][1],l=Math.hypot(dx,dy);segs.push([pts[i-1],pts[i],l]);total+=l;}
  var dur=10000,delay=3000,start=null,done=0,prev=pts[0];
  rh.style.opacity=1;
  function pos(d){var a=0;for(var i=0;i<segs.length;i++){if(d<=a+segs[i][2]||i==segs.length-1){var t=Math.min(1,(d-a)/(segs[i][2]||1)),p=segs[i][0],q=segs[i][1];return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];}a+=segs[i][2];}}
  function frame(ts){
    if(start===null)start=ts;
    var e=ts-start-delay;
    if(e<0){var hx=small?220:560,hy=small?260:300;rh.style.transform='translate('+(hx-202)+'px,'+(hy-130)+'px) scale('+(small?.65:1)+')';requestAnimationFrame(frame);return;}
    if(e<500){var q=e/500,hx2=small?220:560,hy2=small?260:300;rh.style.transform='translate('+(hx2+(pts[0][0]-hx2)*q-202)+'px,'+(hy2+(pts[0][1]-hy2)*q-130)+'px) scale('+(small?.65:1)+')';requestAnimationFrame(frame);return;}
    e-=500;
    var u=Math.min(1,e/dur),ease=u,cur=pos(total*ease);
    var dx=cur[0]-prev[0],dy=cur[1]-prev[1];
    if(dx||dy){g.save();g.globalCompositeOperation='destination-out';g.lineWidth=Lr;g.lineCap='butt';g.beginPath();g.moveTo(prev[0],prev[1]);g.lineTo(cur[0],cur[1]);g.stroke();g.restore();}
    prev=cur;
    rh.style.transform='translate('+(cur[0]-202)+'px,'+(cur[1]-130)+'px) scale('+(small?.65:1)+')';
    if(u<1){requestAnimationFrame(frame);}else{
      g.save();g.globalCompositeOperation='destination-out';g.fillRect(0,0,W,H);g.restore();
      rh.style.transition='opacity .5s';rh.style.opacity=0;
      setTimeout(function(){cv.remove();rh.remove();},700);
    }
  }
  requestAnimationFrame(frame);
})();
