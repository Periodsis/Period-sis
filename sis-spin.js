(() => {
  const box = document.getElementById('boxView');
  if (!box) return;
  const oldGame = document.getElementById('sisSpinGame');
  if (oldGame) oldGame.remove();
  const questions = [
    {q:'What is a period?',a:['A visit from a moon penguin','A little blood and tissue leaving the uterus','A new dance move'],correct:1},
    {q:'Are everyone’s cycles exactly the same?',a:['Yes, like matching socks','No, cycles can vary from person to person','Only on Tuesdays'],correct:1},
    {q:'What can you do if your flow is heavier than usual?',a:['A tiny umbrella','Layer your pads for extra coverage','A slice of pizza'],correct:1},
    {q:'Can you move and play while on your period?',a:['Yes, if you feel up to it','Only while wearing a cape','No, the moon says no'],correct:0},
    {q:'What might feel soothing for period cramps?',a:['A warm heating pad used safely','A frozen shoe','A tap-dancing broccoli'],correct:0},
    {q:'Who can you talk to about a period question?',a:['A trusted adult or health professional','Only a secret squirrel','Nobody, ever'],correct:0},
    {q:'When do people start their first period?',a:['Everyone starts on the same birthday','It varies from person to person','Whenever a unicorn sneezes'],correct:1},
    {q:'What should you do if period pain feels severe or worrying?',a:['Ask a trusted adult or health professional for help','Ask your socks for advice','Challenge a potato to a race'],correct:0},
    {q:'How often should you change a sanitary pad?',a:['Once a week','Generally every 4-6 hours, or sooner if it becomes full.','Only when you remember'],correct:1},
    {q:'Periods stop when you sleep.',a:['True','False! Your period continues while you sleep.','Only if you stay awake all night'],correct:1},
    {q:'Do you have to tell your friends when you get your period?',a:["No. You don't have to. Your period is personal, and you decide who you share that information with.",'Yes, every friend must know right away','Only your best friend gets to decide'],correct:0},
    {q:'What should you do if your period starts at school?',a:["Don't panic. Visit the school nurse or ask a trusted adult for a pad and help if you are unprepared.",'Hide in the bathroom all day','Wait quietly and hope someone notices'],correct:0},
    {q:'Is it okay to feel scared when you get your first period?',a:["Absolutely! It's a new experience, and it's okay to have questions.",'Only if the moon is full','Ask a nervous potato'],correct:0},
    {q:'What if you get your period while wearing white pants?',a:['Take a breath, tie a jacket around your waist if needed, and find a trusted person who can help.','Turn your pants into a flag','Hide in a cloud of glitter'],correct:0},
    {q:'Should you feel embarrassed about buying period products?',a:['Never. Taking care of yourself is nothing to hide.','Hide behind a shopping cart','Ask a dragon to shop'],correct:0},
    {q:'What should every girl keep in her backpack?',a:['A small period pouch with pads, clean underwear, wipes, and a disposal bag.','A tiny marching band','A teapot for a penguin'],correct:0},
    {q:'What should you do if you run out of pads at a sleepover?',a:["Ask your host, a trusted adult, or another girl for help. There's no shame in it.",'Ask a pillow for advice','Build a blanket fort'],correct:0},
    {q:"Is it okay to cancel plans because you aren't feeling up to them?",a:["Yes! You can listen to your body and communicate how you're feeling.",'Ask a squirrel to vote','Cancel with a kazoo'],correct:0},
    {q:'What should you do if period discomfort interferes with school or everyday activities?',a:["Tell a trusted adult. You don't have to push through severe discomfort.",'Ask your backpack to take notes','Wait for a marching band'],correct:0},
    {q:'What if a boy makes a joke about your period?',a:["You don't owe him an explanation. You can calmly tell him it's not something to make fun of.",'Ask a frog to explain it','Tell a banana joke'],correct:0},
    {q:"Is it okay to ask questions about periods even if you think they're silly?",a:["Yes! No question is too silly when you're learning about yourself.",'Wear a funny hat first','Only shoelaces may ask'],correct:0},
    {q:'What does being a Period Sis mean?',a:['Supporting yourself and other girls with kindness, confidence, and understanding.','Captain of a moon ship','Collecting rubber ducks'],correct:0},
    {q:'Should you make fun of another girl for having a period accident?',a:['Never. Show kindness and help her feel comfortable.','Start a silly dance contest','Ask a rubber duck to judge'],correct:0}
  ];
  const designs = [
    {kind:'sis',name:'Sis',category:'special',fill:'#e9d9f4',ink:'#57356f'},
    {kind:'flower',name:'Daisy',category:'Flowers & nature',glyph:'🌼',fill:'#ffe8a3',ink:'#96622c'},
    {kind:'flower',name:'Sunflower',category:'Flowers & nature',glyph:'🌻',fill:'#ffd789',ink:'#8a4b25'},
    {kind:'flower',name:'Tulip',category:'Flowers & nature',glyph:'🌷',fill:'#ffc8df',ink:'#943c66'},
    {kind:'flower',name:'Rose',category:'Flowers & nature',glyph:'🌹',fill:'#ffd0d0',ink:'#89394e'},
    {kind:'flower',name:'Lavender',category:'Flowers & nature',glyph:'💐',fill:'#e1d0ff',ink:'#62498b'},
    {kind:'flower',name:'Lucky Leaf',category:'Flowers & nature',glyph:'🍃',fill:'#c9f0d1',ink:'#35654b'},
    {kind:'flower',name:'Toadstool',category:'Flowers & nature',glyph:'🍄',fill:'#ffd5c8',ink:'#914a38'},
    {kind:'flower',name:'Rainbow Garden',category:'Flowers & nature',glyph:'🌈',fill:'#d1e5ff',ink:'#405f91'},
    {kind:'animal',name:'Bunny',category:'Cute animals',glyph:'🐰',fill:'#f8d9e8',ink:'#8c4d70'},
    {kind:'animal',name:'Kitten',category:'Cute animals',glyph:'🐱',fill:'#ffdfc7',ink:'#915336'},
    {kind:'animal',name:'Puppy',category:'Cute animals',glyph:'🐶',fill:'#ffe6b5',ink:'#87602f'},
    {kind:'animal',name:'Teddy Bear',category:'Cute animals',glyph:'🧸',fill:'#e8c7aa',ink:'#704a35'},
    {kind:'animal',name:'Butterfly',category:'Cute animals',glyph:'🦋',fill:'#d7d5ff',ink:'#51478e'},
    {kind:'fantasy',name:'Unicorn',category:'Unicorns',glyph:'🦄',fill:'#f2d5ff',ink:'#744b91'},
    {kind:'crown',name:'Princess Crown',category:'Princess & fantasy',fill:'#ffe29b',ink:'#80551f'},
    {kind:'fantasy',name:'Wand of Wishes',category:'Princess & fantasy',glyph:'🪄',fill:'#d8e8ff',ink:'#455e91'},
    {kind:'fantasy',name:'Storybook Castle',category:'Princess & fantasy',glyph:'🏰',fill:'#f5d7e9',ink:'#824b70'},
    {kind:'fantasy',name:'Friendly Dragon',category:'Princess & fantasy',glyph:'🐉',fill:'#c8eed9',ink:'#3d6c54'},
    {kind:'beauty',name:'Lip Gloss',category:'Beauty & fashion',glyph:'💄',fill:'#ffc9d9',ink:'#943e60'},
    {kind:'beauty',name:'Mini Purse',category:'Beauty & fashion',glyph:'👛',fill:'#ecd0ff',ink:'#684888'},
    {kind:'beauty',name:'Satin Bow',category:'Beauty & fashion',glyph:'🎀',fill:'#ffd1e7',ink:'#963d6a'},
    {kind:'beauty',name:'Nail Polish',category:'Beauty & fashion',glyph:'💅',fill:'#d4edff',ink:'#46658b'},
    {kind:'food',name:'Cupcake',category:'Food & treats',glyph:'🧁',fill:'#ffe1ed',ink:'#8c4d6b'},
    {kind:'food',name:'Strawberry',category:'Food & treats',glyph:'🍓',fill:'#ffd0cb',ink:'#963e3c'},
    {kind:'food',name:'Ice Cream',category:'Food & treats',glyph:'🍦',fill:'#d9f1ff',ink:'#4b6781'},
    {kind:'food',name:'Candy',category:'Food & treats',glyph:'🍬',fill:'#e7d7ff',ink:'#664a8c'},
    {kind:'coffee',name:'Iced Coffee Cup',category:'Food & treats',fill:'#dfc8b4',ink:'#59402f'},
    {kind:'affirmation',name:'Kind',category:'Positive affirmations',word:'KIND',fill:'#ffdfb7',ink:'#85562b'},
    {kind:'affirmation',name:'Brave',category:'Positive affirmations',word:'BRAVE',fill:'#c8e8ff',ink:'#365b7d'},
    {kind:'affirmation',name:'Proud',category:'Positive affirmations',word:'PROUD',fill:'#f9d0e2',ink:'#8c4564'},
    {kind:'affirmation',name:'Loved',category:'Positive affirmations',word:'LOVED',fill:'#e4d5ff',ink:'#624989'},
    {kind:'school',name:'Book Stack',category:'School & hobbies',glyph:'📚',fill:'#d6edff',ink:'#426384'},
    {kind:'school',name:'Sparkly Pencil',category:'School & hobbies',glyph:'✏️',fill:'#fff0ad',ink:'#866426'},
    {kind:'school',name:'Music Notes',category:'School & hobbies',glyph:'🎵',fill:'#e3d7ff',ink:'#604e8b'},
    {kind:'school',name:'Soccer Star',category:'School & hobbies',glyph:'⚽',fill:'#d2efd8',ink:'#3d6548'},
    {kind:'glitter',name:'Twinkle Burst',category:'Puffy & glitter',glyph:'✨',fill:'#fff0b8',ink:'#886628'},
    {kind:'glitter',name:'Gemstone',category:'Puffy & glitter',glyph:'💎',fill:'#c9edff',ink:'#3f6686'},
    {kind:'heart',name:'Puffy Heart',category:'Puffy & glitter',fill:'#ffd0e4',ink:'#923e65'},
    {kind:'glitter',name:'Crystal Ball',category:'Puffy & glitter',glyph:'🔮',fill:'#e4d3ff',ink:'#644789'},
    {kind:'shield',name:'Shining Shield',category:'Puffy & glitter',fill:'#c8eddc',ink:'#37634e'},
    {kind:'emotion',name:'Happy',category:'Emotions & expressions',glyph:'😀',fill:'#ffe49a',ink:'#856024'},
    {kind:'emotion',name:'Excited',category:'Emotions & expressions',glyph:'🤩',fill:'#ffd1e9',ink:'#8e456d'},
    {kind:'emotion',name:'Sleepy',category:'Emotions & expressions',glyph:'😴',fill:'#d9ddff',ink:'#4f558a'},
    {kind:'emotion',name:'Surprised',category:'Emotions & expressions',glyph:'😮',fill:'#d3edff',ink:'#466986'},
    {kind:'random',name:'Mystery Gift',category:'Random',glyph:'🎁',fill:'#ffd3d8',ink:'#914852'},
    {kind:'random',name:'Tiny Planet',category:'Random',glyph:'🪐',fill:'#d8dbff',ink:'#4d548a'},
    {kind:'random',name:'Garden Snail',category:'Random',glyph:'🐌',fill:'#d5efd4',ink:'#426344'},
    {kind:'random',name:'Paper Airplane',category:'Random',glyph:'🛩️',fill:'#d4ecff',ink:'#476687'}
  ];
  const lifetimeKey='periodSisSpinStickersV1', dailyKey='periodSisSpinDailyProgressV1', weeklyKey='periodSisSpinWeeklyCollectionV1', rotationKey='sisSpinDailyQuestionRotationV3', lastKey='sisSpinLastQuestionV1', resetKey='periodSisSpinCollectionResetV1';
  const get=k=>{try{return localStorage.getItem(k)}catch(_){return null}};
  const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
  const del=k=>{try{localStorage.removeItem(k)}catch(_){}};
  const read=(k)=>{try{return JSON.parse(get(k)||'null')}catch(_){return null}};
  const dateKey=(d)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const weekKey=(d)=>{const w=new Date(d.getFullYear(),d.getMonth(),d.getDate());w.setDate(w.getDate()-w.getDay());return dateKey(w)};
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const unique=a=>Array.isArray(a)?a.filter((n,i)=>Number.isInteger(n)&&n>=0&&n<questions.length&&a.indexOf(n)===i):[];
  let dayStamp=dateKey(new Date()), weekStamp=weekKey(new Date());
  if(get(resetKey)!=='award-repair-20261130-v1'){
    put(lifetimeKey,'0'); put(weeklyKey,JSON.stringify({week:weekStamp,count:0})); put(dailyKey,JSON.stringify({date:dayStamp,count:0,awarded:false})); put(resetKey,'award-repair-20261130-v1');
  }
  let lifetimeCount=Math.max(0,Math.floor(Number(get(lifetimeKey))||0)), dailyCount=0, dailyAwarded=false, weeklyCount=0;
  const savedDay=read(dailyKey); if(savedDay&&savedDay.date===dayStamp){dailyCount=Math.min(10,Math.max(0,Number(savedDay.count)||0));dailyAwarded=!!savedDay.awarded}
  const savedWeek=read(weeklyKey); if(savedWeek&&savedWeek.week===weekStamp)weeklyCount=Math.max(0,Number(savedWeek.count)||0);
  let rotation=read(rotationKey), previous=unique(read(lastKey));
  if(previous.length!==10&&rotation)previous=unique(rotation.set);
  if(dailyCount>=10){dailyCount=0;put(dailyKey,JSON.stringify({date:dayStamp,count:0,awarded:dailyAwarded}));del(rotationKey)}
  else if(dailyAwarded){dailyAwarded=false;put(dailyKey,JSON.stringify({date:dayStamp,count:dailyCount,awarded:false}))}
  let set=[], deck=[];
  const makeSet=(avoid=[])=>{const excluded=new Set(unique(avoid));const pool=questions.map((_,i)=>i).filter(i=>!excluded.has(i));set=shuffle(pool.length>=10?pool:questions.map((_,i)=>i)).slice(0,10);deck=shuffle(Array.from({length:10},(_,i)=>i));put(lastKey,JSON.stringify(set));saveRotation()};
  function saveRotation(){put(rotationKey,JSON.stringify({day:dayStamp,set,deck}))}
  if(rotation&&rotation.day===dayStamp&&unique(rotation.set).length===10&&dailyCount<10){set=unique(rotation.set);deck=unique(rotation.deck);if(!deck.length)makeSet(set)}else makeSet(previous);
  const game=document.createElement('section'); game.id='sisSpinGame'; game.setAttribute('aria-label','Sis Spin game');
  game.innerHTML='<h2>Sis Spin!</h2><p>Spin with your Sis, answer a question, and collect stickers!</p><div class="spin-stage"><div class="spin-avatar" aria-label="Your Sis"></div><div class="wheel-wrap"><div class="wheel" aria-label="Ten-segment question wheel"></div><div class="wheel-labels"></div><div class="wheel-hub">♥</div><div class="wheel-pointer" aria-hidden="true"></div></div></div><button class="spin-go" type="button">Spin!</button><p class="spin-question" aria-live="polite">Ready when you are!</p><div class="spin-answers"></div><p class="spin-message" role="status" aria-live="polite"></p><div class="spin-progress" role="status"></div><div class="spin-stats"><span>This week: <b class="week-count">0</b></span><span>Lifetime: <b class="life-count">0</b></span></div><div class="spin-sticker-panel"><strong>Sticker collection</strong><div class="spin-stickers" aria-live="polite"></div></div>';
  box.appendChild(game);
  const wheel=game.querySelector('.wheel'), labels=game.querySelector('.wheel-labels'), avatar=game.querySelector('.spin-avatar'), go=game.querySelector('.spin-go'), questionEl=game.querySelector('.spin-question'), answers=game.querySelector('.spin-answers'), message=game.querySelector('.spin-message'), shelf=game.querySelector('.spin-stickers'), progress=game.querySelector('.spin-progress');
  let current=null, answered=false;
  const extended=i=>({kind:'random',name:`Extended Sticker ${i-designs.length+1}`,category:'Random extension',glyph:['✨','💎','🌈','🦄'][i%4],fill:['#ffd6e7','#f7d5ff','#ffe9a9','#c9e9ff','#cbeed8','#ffd4c5'][i%6],ink:['#8d4565','#674980','#87652c','#3f6384','#3c684d','#8a493a'][i%6]});
  const designAt=i=>designs[i]||extended(i);
  const stickerSvg=(d,i)=>{
    const id=`sisSticker${i}`, shape=d.kind==='heart'?'M32 51 14 33C4 23 14 11 23 15q6 2 9 9 4-7 10-9c9-4 19 7 8 18Z':d.kind==='crown'?'M15 44 12 23 24 31 32 14 40 31 52 23 49 44Z':d.kind==='shield'?'M32 11 49 18V31Q47 43 32 52 17 43 15 31V18Z':'';
    let art='';
    if(d.kind==='sis'){const source=document.querySelector('#avatar svg');if(source){const copy=source.cloneNode(true);copy.setAttribute('x','14');copy.setAttribute('y','11');copy.setAttribute('width','36');copy.setAttribute('height','40');art=copy.outerHTML}else art='<text x="32" y="39" text-anchor="middle" font-size="13" font-weight="bold">Sis</text>'}
    else if(d.kind==='heart'||d.kind==='crown'||d.kind==='shield')art=`<path d="${shape}" fill="url(#${id}g)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="${shape}" fill="none" stroke="${d.ink}" stroke-width="2.2" stroke-linejoin="round"/>${d.kind==='shield'?`<path d="m23 31 6 6 12-14" fill="none" stroke="${d.ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`:''}`;
    else if(d.kind==='coffee')art=`<path d="M22 20h20l-2 31H24Z" fill="url(#${id}g)" stroke="#fff" stroke-width="4"/><path d="M22 22h20M25 29h14M28 15l6 7" fill="none" stroke="${d.ink}" stroke-width="2.2" stroke-linecap="round"/>`;
    else if(d.word)art=`<text x="32" y="37" text-anchor="middle" font-size="${d.word.length>4?9:11}" font-weight="900" fill="${d.ink}">${d.word}</text>`;
    else art=`<text x="32" y="40" text-anchor="middle" font-size="25">${d.glyph||'✦'}</text>`;
    return `<svg viewBox="0 0 64 64" role="img" aria-label="${d.name}" width="54" height="54"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="${d.fill}"/><stop offset="1" stop-color="${d.ink}" stop-opacity=".38"/></linearGradient><filter id="${id}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="${d.ink}" flood-opacity=".42"/></filter></defs><circle cx="32" cy="32" r="26" fill="#fff" stroke="#fff" stroke-width="7" filter="url(#${id}s)"/><circle cx="32" cy="32" r="24" fill="url(#${id}g)" stroke="${d.ink}" stroke-width="2.3"/><path d="M17 25q5-11 14-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>${art}</svg>`;
  };
  const refreshAvatar=()=>{const source=document.querySelector('#avatar svg');if(source){const copy=source.cloneNode(true);copy.setAttribute('width','100');copy.setAttribute('height','130');avatar.replaceChildren(copy)}else avatar.textContent='Your Sis is getting ready!'};
  const refreshProgress=()=>{progress.textContent=`${dailyCount} of 10 today`;game.querySelector('.week-count').textContent=String(weeklyCount);game.querySelector('.life-count').textContent=String(lifetimeCount)};
  const refreshShelf=()=>{shelf.innerHTML='';for(let i=0;i<lifetimeCount;i++){const d=designAt(i),item=document.createElement('span');item.className='sticker-item';item.title=`${d.name} — ${d.category}`;item.innerHTML=stickerSvg(d,i);shelf.appendChild(item)}};
  const saveDaily=()=>put(dailyKey,JSON.stringify({date:dayStamp,count:dailyCount,awarded:dailyAwarded}));
  const saveWeek=()=>put(weeklyKey,JSON.stringify({week:weekStamp,count:weeklyCount}));
  const rollCalendar=()=>{const d=dateKey(new Date()),w=weekKey(new Date());if(d!==dayStamp){dayStamp=d;dailyCount=0;dailyAwarded=false;const old=set.slice();makeSet(old);saveDaily()}if(w!==weekStamp){weekStamp=w;weeklyCount=0;saveWeek()}refreshProgress()};
  const confetti=()=>{const colors=['#f45e9b','#ffcc4d','#64c9f0','#8c6ce8','#65cf8a','#ff805b'];for(let i=0;i<32;i++){const bit=document.createElement('i');bit.className='sis-confetti';bit.style.left=`${Math.random()*100}%`;bit.style.background=colors[i%colors.length];bit.style.setProperty('--dx',`${(Math.random()-.5)*180}px`);bit.style.setProperty('--rot',`${Math.random()*720-360}deg`);game.appendChild(bit);setTimeout(()=>bit.remove(),1300)}};
  const showAward=d=>{message.textContent=`New sticker earned: ${d.name}!`;const pop=document.createElement('div');pop.className='sticker-pop';pop.setAttribute('role','status');pop.innerHTML=`<strong>New sticker earned!</strong><br>${stickerSvg(d,lifetimeCount-1)}<br>${d.name}`;game.appendChild(pop);setTimeout(()=>pop.remove(),1800)};
  const persistRotation=()=>put(rotationKey,JSON.stringify({day:dayStamp,set,deck}));
  const spin=()=>{rollCalendar();if(dailyCount>=10){message.textContent='That is 10 for today—come back tomorrow!';return}if(!deck.length)makeSet(set);const slot=deck.shift(),idx=set[slot];current=questions[idx];answered=false;answers.replaceChildren();message.textContent='';questionEl.textContent=current.q;go.textContent='Spin again!';persistRotation();const target=(360-(slot*36+18)+360)%360;try{wheel.style.transform=`rotate(${target+360*3}deg)`}catch(_){}current.a.forEach((text,i)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',()=>answer(i));answers.appendChild(b)})};
  const answer=which=>{if(!current||answered)return;rollCalendar();if(which!==current.correct){message.textContent=['Oops! The silly answer gremlin got that one! Try again!','That answer took a goofy detour—give it another go!','A tiny moon penguin mixed that up! Try again!'][Math.floor(Math.random()*3)];game.classList.remove('spin-wiggle');void game.offsetWidth;game.classList.add('spin-wiggle');return}answered=true;dailyCount=Math.min(10,dailyCount+1);saveDaily();confetti();answers.querySelectorAll('button').forEach(b=>b.disabled=true);message.textContent='You got it!';if(dailyCount===10&&!dailyAwarded){dailyAwarded=true;lifetimeCount++;weeklyCount++;put(lifetimeKey,String(lifetimeCount));saveWeek();saveDaily();refreshShelf();showAward(designAt(lifetimeCount-1))}refreshProgress()};
  go.addEventListener('click',spin);
  const style=document.createElement('style');style.id='sisSpinStyle';style.textContent=`#sisSpinGame{position:relative;overflow:hidden;margin:20px 0;padding:20px;border:2px solid #efc5d5;border-radius:24px;background:linear-gradient(145deg,#fffafd,#fff0f6 70%,#fff9fc);box-shadow:0 10px 24px rgba(125,65,99,.12);color:#4d3044}#sisSpinGame h2{margin:0 0 6px;color:#723c5c}#sisSpinGame p{margin:9px 0}#sisSpinGame .spin-stage{display:flex;align-items:center;justify-content:center;gap:22px;flex-wrap:wrap;padding:12px 0}#sisSpinGame .spin-avatar{width:116px;min-height:150px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 8px 7px rgba(105,65,91,.16))}#sisSpinGame .wheel-wrap{position:relative;width:220px;height:220px}#sisSpinGame .wheel{position:absolute;inset:0;border-radius:50%;border:7px solid #fff;box-shadow:0 7px 18px rgba(83,47,69,.24);transition:transform 1.2s cubic-bezier(.16,.75,.18,1)}#sisSpinGame .wheel-labels{position:absolute;inset:0;pointer-events:none}#sisSpinGame .wheel-label{position:absolute;left:50%;top:50%;width:24px;height:24px;margin:-12px;border-radius:50%;background:#fff;color:#65334f;text-align:center;line-height:24px;font-weight:900;box-shadow:0 1px 5px #70476266}#sisSpinGame .wheel-hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#fff,#f3c6dc);border:3px solid #fff;color:#a13b6a;box-shadow:0 2px 8px #65334f66}#sisSpinGame .wheel-pointer{position:absolute;left:50%;top:-7px;transform:translateX(-50%);z-index:4;border-left:14px solid transparent;border-right:14px solid transparent;border-top:28px solid #743b5c;filter:drop-shadow(0 2px 2px #555)}#sisSpinGame button{font:inherit;cursor:pointer;border:0;border-radius:13px;padding:11px 15px;background:#9a4e72;color:#fff;font-weight:800}#sisSpinGame .spin-go{display:block;margin:0 auto}#sisSpinGame .spin-answers{display:flex;flex-direction:column;gap:8px;max-width:620px;margin:12px auto}#sisSpinGame .spin-answers button{background:#fff;color:#643d57;border:1px solid #edc6d8;box-shadow:0 2px 6px #70476218;text-align:left}#sisSpinGame .spin-answers button:hover{background:#ffe8f2}#sisSpinGame .spin-answers button:disabled{opacity:.75}#sisSpinGame .spin-question{font-weight:800;text-align:center;color:#63364f;font-size:1.1rem;min-height:2em}#sisSpinGame .spin-message,#sisSpinGame .spin-progress{text-align:center;font-weight:700;color:#744361;min-height:1.5em}#sisSpinGame .spin-stats{display:flex;justify-content:center;gap:24px;margin:8px}#sisSpinGame .spin-sticker-panel{margin-top:10px;padding:10px;border-radius:14px;background:#fff8fc;text-align:center}#sisSpinGame .spin-stickers{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;min-height:58px;margin-top:7px}#sisSpinGame .sticker-item{display:inline-flex;flex-direction:column;align-items:center}#sisSpinGame .sticker-pop{position:absolute;left:50%;top:45%;z-index:9;transform:translate(-50%,-50%);padding:16px 22px;text-align:center;border-radius:18px;background:#fff8fd;border:2px solid #eaa9c7;box-shadow:0 9px 30px #4a294955;animation:sis-pop 1.8s ease forwards}#sisSpinGame .sis-confetti{position:absolute;top:42%;z-index:8;width:8px;height:12px;border-radius:2px;animation:sis-confetti 1.2s ease-out forwards;pointer-events:none}@keyframes sis-confetti{to{transform:translate(var(--dx),180px) rotate(var(--rot));opacity:0}}@keyframes sis-pop{0%{opacity:0;scale:.65}15%,75%{opacity:1;scale:1.05}100%{opacity:0;scale:.95}}#sisSpinGame .spin-wiggle{animation:sis-wiggle .5s ease-in-out}@keyframes sis-wiggle{25%{transform:rotate(-2deg)}75%{transform:rotate(2deg)}}@media(max-width:600px){#sisSpinGame{padding:14px}#sisSpinGame .spin-stage{gap:6px}#sisSpinGame .wheel-wrap{width:min(220px,62vw);height:min(220px,62vw)}}@media(prefers-reduced-motion:reduce){#sisSpinGame .wheel{transition:none}#sisSpinGame .sticker-pop,#sisSpinGame .spin-wiggle,#sisSpinGame .sis-confetti{animation:none}}`;
  try{const priorStyle=document.getElementById('sisSpinStyle');if(priorStyle)priorStyle.remove();document.head.appendChild(style);const colors=['#f7bfd8','#f8d8a8','#bfe7e4','#cfc7f3','#f4c8b9','#d7e8b0','#f7d5ee','#bddcf4','#ffdfa5','#e1c8f2'];wheel.style.width='220px';wheel.style.height='220px';wheel.style.background=`conic-gradient(${colors.map((c,i)=>`${c} ${i*36}deg ${(i+1)*36}deg`).join(',')})`;wheel.style.borderRadius='50%';wheel.style.position='absolute';wheel.style.inset='0';for(let i=0;i<10;i++){const lab=document.createElement('span');lab.className='wheel-label';lab.textContent=String(i+1);const angle=(i*36+18-90)*Math.PI/180;lab.style.left=`calc(50% + ${Math.cos(angle)*77}px)`;lab.style.top=`calc(50% + ${Math.sin(angle)*77}px)`;labels.appendChild(lab)}}catch(_){}
  refreshAvatar();refreshProgress();refreshShelf();setInterval(rollCalendar,30000);
})();



/* Painted SVG detail layered without changing the pickers. */ (() => { const host=document.getElementById('avatar'); if(!host)return; const ns='http://www.w3.org/2000/svg'; const node=(tag,attrs)=>{const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e;}; const decorate=()=>{const svg=host.querySelector('svg');if(!svg||svg.dataset.psArtDetail)return;svg.dataset.psArtDetail='1';const defs=node('defs',{});const grad=(id,stops)=>{const g=node('linearGradient',{id,x1:'0%',y1:'0%',x2:'100%',y2:'100%'});stops.forEach(([offset,color,opacity])=>g.appendChild(node('stop',{offset,'stop-color':color,'stop-opacity':opacity})));defs.appendChild(g);};grad('psPaintFace',[['0%','#fff1dc','.24'],['48%','#fff1dc','.02'],['100%','#532b35','.43']]);grad('psPaintLimb',[['0%','#fff3db','.23'],['45%','#fff3db','0'],['100%','#4f2934','.46']]);grad('psPaintDress',[['0%','#fff5dc','.20'],['55%','#fff5dc','0'],['100%','#542c47','.32']]);svg.prepend(defs);const shade=(shape,id)=>{if(!shape)return null;const over=shape.cloneNode(false);over.setAttribute('fill','url(#'+id+')');over.setAttribute('stroke','none');over.setAttribute('pointer-events','none');shape.after(over);return over;};const face=[...svg.children].find(e=>e.tagName.toLowerCase()==='path'&&/^(M58 58|M61 58)/.test(e.getAttribute('d')||''));shade(face,'psPaintFace');svg.querySelectorAll('path[d^="M67 129"],path[d^="M70 184"]').forEach(e=>shade(e,'psPaintLimb'));svg.querySelectorAll('ellipse[cy="84"][ry="3.4"]').forEach(e=>{e.setAttribute('opacity','.78');e.setAttribute('rx','6.6');});const lashes=svg.querySelector('g[stroke-linejoin="round"] path[d^="M62 70l-4-4"]');if(lashes){lashes.setAttribute('d','M62 70l-6-5M65 67l-4-6M69 65l-3-5M118 70l6-5M115 67l4-6M111 65l3-5');lashes.setAttribute('stroke','#24141e');lashes.setAttribute('stroke-width','2.5');}const hair=svg.querySelector('path[d^="M57 61"]');if(hair){const clip=node('clipPath',{id:'psPaintHairClip'});clip.appendChild(hair.cloneNode(false));defs.appendChild(clip);const shine=node('g',{'clip-path':'url(#psPaintHairClip)',fill:'none',stroke:'#ffe2d0','stroke-linecap':'round','pointer-events':'none'});shine.append(node('path',{d:'M62 40Q89 23 118 40','stroke-width':'7','stroke-opacity':'.32'}),node('path',{d:'M65 39Q75 32 83 30M88 29Q100 29 111 35M69 45Q77 37 84 35M99 32Q108 34 114 39','stroke-width':'1.5','stroke-opacity':'.75'}));hair.after(shine);}const skirt=svg.querySelector('path[d^="M67 160Q90 164 113 160C116 175"]');if(skirt){const over=shade(skirt,'psPaintDress');const folds=node('g',{fill:'none',stroke:'#623844','stroke-linecap':'round','pointer-events':'none'});folds.append(node('path',{d:'M79 165Q76 180 69 198M102 165Q106 183 113 198','stroke-opacity':'.55','stroke-width':'2'}),node('path',{d:'M87 167Q85 181 83 191M96 168Q98 179 101 188',stroke:'#fff4df','stroke-opacity':'.45','stroke-width':'1.4'}));over.after(folds);}};decorate();new MutationObserver(decorate).observe(host,{childList:true});})();
