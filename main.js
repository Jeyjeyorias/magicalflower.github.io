 // --- Create twinkling stars ---
    const starLayer = document.getElementById('stars');
    const STAR_COUNT = 140;
    for(let i=0;i<STAR_COUNT;i++){
      const s=document.createElement('i');
      const x = Math.random()*100; const y=Math.random()*100;
      const size = Math.random()*1.8 + .6;
      s.style.left = x+"%"; s.style.top = y+"%"; s.style.width = size+"px"; s.style.height=size+"px";
      s.style.animationDelay = (Math.random()*3)+'s';
      starLayer.appendChild(s);
    }

    // --- Neon text write-on: measure length and set dash ---
    const loveText = document.getElementById('love-text');
    // Use <textPath> math by approximating chars length via getComputedTextLength
    const length = loveText.getComputedTextLength();
    loveText.style.setProperty('--len', length);

    // --- Fireflies ---
    const wrap = document.getElementById('fireflies');
    function spawnFirefly(x=null,y=null){
      const f=document.createElement('span');
      const ww = window.innerWidth, hh = window.innerHeight;
      f.style.left = (x ?? Math.random()*ww) + 'px';
      f.style.top  = (y ?? (hh*0.55 + Math.random()*hh*0.35)) + 'px';
      // gentle drift vector
      f.style.setProperty('--dx', (Math.random()*80-40)+'px');
      f.style.setProperty('--dy', (Math.random()*-120-20)+'px');
      f.style.animationDelay = (Math.random()*2)+'s';
      wrap.appendChild(f);
      // remove when finished some cycles to avoid DOM bloat
      setTimeout(()=>f.remove(), 18000);
    }
    for(let i=0;i<36;i++) setTimeout(()=>spawnFirefly(), i*160);

    // click/tap to add more fireflies
    document.addEventListener('pointerdown', (e)=>{
      for(let i=0;i<6;i++) setTimeout(()=>spawnFirefly(e.clientX+(Math.random()*60-30), e.clientY+(Math.random()*60-30)), i*80);
    });