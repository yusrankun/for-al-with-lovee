const $ = (s) => document.querySelector(s);
const scenes = ['flowerScene','questionScene','thanksScene','boxScene','choiceGiftScene','finalScene'];
function show(id){scenes.forEach(x=>$('#'+x).classList.toggle('active',x===id));}
const questions=[
 {text:'Masih bete nggak,<br><em>sayang?</em>',sub:'Jawab jujur, ya. 🥺',wrong:'Yah, masih bete? 🥺 Yus bujuk lagi, ya. Coba pilih No.',right:'Yeay! Makasih sudah nggak bete lagi. ♡',correct:'no'},
 {text:'Al sayang Yus<br><em>nggak?</em>',sub:'Yus mau dengar jawaban yang sebenarnya. 🥹',wrong:'Kok Nooo? Yus jadi sedih. Coba pilih Yes, sayang. 💗',right:'Yus juga sayang Al, banyaaak banget! ❤️',correct:'yes'}
];
let questionIndex=0;
function renderQuestion(){const q=questions[questionIndex];$('#questionText').innerHTML=q.text;$('#questionSub').textContent=q.sub;$('#response').textContent='';const wrong=q.correct==='no'?'yes':'no';$('#questionChoices').innerHTML=`<button class="choice secondary" data-answer="${wrong}">${wrong==='yes'?'Yes':'No'}</button><button class="choice primary-choice" data-answer="${q.correct}">${q.correct==='yes'?'Yes':'No'}</button>`;$('#questionChoices').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>answer(b.dataset.answer)));}
function answer(value){const q=questions[questionIndex];if(value!==q.correct){$('#response').textContent=q.wrong;const b=$(`#questionChoices [data-answer="${value}"]`);b?.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:320});return;}$('#response').textContent=q.right;if(questionIndex===0){setTimeout(()=>{questionIndex=1;renderQuestion()},1400)}else{setTimeout(()=>show('thanksScene'),1500)}}
// The bouquet forms from particles, then the first question appears automatically.
show('flowerScene');
setTimeout(()=>{show('questionScene');questionIndex=0;renderQuestion()},5600);
$('#toMystery').addEventListener('click',()=>show('boxScene'));
$('#giftBox').addEventListener('click',()=>{show('choiceGiftScene');$('#boxHint').textContent='MYSTERY GIFT ♡'});
let noCount=0;
$('#notOpen').addEventListener('click',()=>{const msgs=['Yah, masa nggak mau lihat isinya? 🥺','Yus sudah siapkan khusus buat Al, please? 💗','Dikit lagi yaa… hadiah ini penuh sayang dari Yus.','Oke, sekarang tinggal tombol buka yang tersedia. 😚'];$('#presentResponse').textContent=msgs[Math.min(noCount,msgs.length-1)];noCount++;if(noCount>=3){$('#notOpen').disabled=true;$('#notOpen').classList.add('disabled-choice');$('#notOpen').textContent='Tidak (hehe, nggak bisa)';}});
$('#openPresent').addEventListener('click',()=>{show('finalScene');startRingParticles()});
$('#replay').addEventListener('click',()=>{questionIndex=0;noCount=0;$('#notOpen').disabled=false;$('#notOpen').classList.remove('disabled-choice');$('#notOpen').textContent='Tidak';$('#presentResponse').textContent='';show('flowerScene');setTimeout(()=>{show('questionScene');renderQuestion()},5600)});
function startRingParticles(){
  const canvas=$('#ringParticles'); if(!canvas)return;
  const ctx=canvas.getContext('2d');
  const rect=canvas.getBoundingClientRect(), d=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.max(1,rect.width*d); canvas.height=Math.max(1,rect.height*d);
  ctx.setTransform(d,0,0,d,0,0);
  const w=rect.width,h=rect.height,cx=w*.5,cy=h*.61;
  const pts=[];
  // Thousands of tiny luminous dust particles gather into a tilted upright ring band.
  const bandCount=1850;
  for(let i=0;i<bandCount;i++){
    const a=Math.random()*Math.PI*2;
    const thickness=(Math.random()-.5)*w*.095;
    const rx=w*.285+thickness, ry=h*.345+thickness*.72;
    pts.push({x:cx+Math.cos(a)*rx,y:cy+Math.sin(a)*ry,
      sx:Math.random()*w,sy:Math.random()*h,delay:Math.random()*.58,
      r:.35+Math.random()*1.35,alpha:.35+Math.random()*.65,metal:Math.random()});
  }
  // A brilliant-cut diamond silhouette at the top, built from fine dust points.
  const gemCount=760;
  for(let i=0;i<gemCount;i++){
    let x,y; const mode=Math.random();
    if(mode<.52){
      // Fill a tapered diamond crown polygon.
      const v=Math.random(), half=(1-v)*w*.105+w*.008;
      x=cx+(Math.random()*2-1)*half; y=h*(.105+v*.19);
    }else if(mode<.76){
      x=cx+(Math.random()-.5)*w*.255; y=h*(.285+Math.random()*.025);
    }else{
      const sign=Math.random()<.5?-1:1;
      x=cx+sign*w*(.075+Math.random()*.13); y=h*(.27+Math.random()*.12);
    }
    pts.push({x,y,sx:Math.random()*w,sy:Math.random()*h,delay:Math.random()*.72,
      r:.35+Math.random()*1.45,alpha:.45+Math.random()*.55,gem:true,metal:Math.random()});
  }
  // Loose glints around the ring remain drifting after the shape is formed.
  const dust=Array.from({length:150},()=>({x:Math.random()*w,y:Math.random()*h,
    r:.35+Math.random()*1.25,phase:Math.random()*Math.PI*2,speed:.4+Math.random()*1.4}));
  const start=performance.now();
  function draw(now){
    ctx.clearRect(0,0,w,h);
    const elapsed=(now-start)/1000, progress=Math.min(1,elapsed/3.15);
    const ease=1-Math.pow(1-progress,3);
    // Soft white-gold aura behind the forming particle sculpture.
    const halo=ctx.createRadialGradient(cx,cy,2,cx,cy,w*.43);
    halo.addColorStop(0,'rgba(220,231,245,.10)');halo.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
    for(const p of pts){
      const k=Math.max(0,Math.min(1,(progress-p.delay)/(1-p.delay)));
      const e=1-Math.pow(1-k,3);
      const wobble=(1-e)*Math.sin(elapsed*2.2+p.x*.08)*8;
      const x=p.sx+(p.x-p.sx)*e+wobble;
      const y=p.sy+(p.y-p.sy)*e;
      const shimmer=.62+.38*Math.sin(elapsed*3.2+p.x*.13+p.y*.07);
      const depth=.72+.28*(p.z+1)/2;
      ctx.globalAlpha=(.12+.88*e)*p.alpha*shimmer*depth;
      const warm=p.metal>.72;
      ctx.fillStyle=p.gem?(warm?'#fff2d7':'#f8fbff'):(warm?'#e8dfd1':'#dce7f5');
      ctx.shadowColor=p.gem?'#f4eddf':'#dce8fa';
      ctx.shadowBlur=p.gem?8:5;
      ctx.beginPath();ctx.arc(x,y,p.r*(p.gem?1.12:1),0,Math.PI*2);ctx.fill();
    }
    ctx.shadowBlur=0;
    for(const p of dust){
      const twinkle=.15+.7*(.5+.5*Math.sin(elapsed*p.speed+p.phase));
      ctx.globalAlpha=twinkle*(.35+.65*progress);
      ctx.fillStyle='#e8edf7';ctx.beginPath();ctx.arc(p.x+Math.sin(elapsed+p.phase)*3,p.y+Math.cos(elapsed*.7+p.phase)*4,p.r,0,Math.PI*2);ctx.fill();
    }
    // Tiny drifting dust motes and sharp glints on the diamond facets.
    if(progress>.72){
      const g=(progress-.72)/.28;
      for(const [dx,dy] of [[0,.16],[-.07,.28],[.07,.28],[0,.31]]){
        const x=cx+w*dx,y=h*dy;
        ctx.globalAlpha=(.25+.75*Math.abs(Math.sin(elapsed*2.8+dx*30)))*g;
        ctx.strokeStyle='#fff';ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-7);ctx.lineTo(x,y+7);ctx.stroke();
      }
    }
    ctx.globalAlpha=1;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
