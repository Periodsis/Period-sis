(() => {
  const box = document.getElementById('boxView');
  if (!box || document.getElementById('sisSpinGame')) return;

  const questions = [
    { q: 'What is a period?', a: ['A visit from a moon penguin', 'A little blood and tissue leaving the uterus', 'A new dance move'], correct: 1 },
    { q: 'Are everyone’s cycles exactly the same?', a: ['Yes, like matching socks', 'No, cycles can vary from person to person', 'Only on Tuesdays'], correct: 1 },
    { q: 'What can you do if your flow is heavier than usual?', a: ['A tiny umbrella', 'Layer your pads for extra coverage', 'A slice of pizza'], correct: 1 },
    { q: 'Can you move and play while on your period?', a: ['Yes, if you feel up to it', 'Only while wearing a cape', 'No, the moon says no'], correct: 0 },
    { q: 'What might feel soothing for period cramps?', a: ['A warm heating pad used safely', 'A frozen shoe', 'A tap-dancing broccoli'], correct: 0 },
    { q: 'Who can you talk to about a period question?', a: ['A trusted adult or health professional', 'Only a secret squirrel', 'Nobody, ever'], correct: 0 },
    { q: 'When do people start their first period?', a: ['Everyone starts on the same birthday', 'It varies from person to person', 'Whenever a unicorn sneezes'], correct: 1 },
    { q: 'What should you do if period pain feels severe or worrying?', a: ['Ask a trusted adult or health professional for help', 'Ask your socks for advice', 'Challenge a potato to a race'], correct: 0 },
    { q: 'How often should you change a sanitary pad?', a: ['Once a week', 'Generally every 4-6 hours, or sooner if it becomes full.', 'Only when you remember'], correct: 1 },
    { q: 'Periods stop when you sleep.', a: ['True', 'False! Your period continues while you sleep.', 'Only if you stay awake all night'], correct: 1 },
    { q: 'Do you have to tell your friends when you get your period?', a: ["No. You don't have to. Your period is personal, and you decide who you share that information with.", 'Yes, every friend must know right away', 'Only your best friend gets to decide'], correct: 0 },
    { q: 'What should you do if your period starts at school?', a: ["Don't panic. Visit the school nurse or ask a trusted adult for a pad and help if you are unprepared.", 'Hide in the bathroom all day', 'Wait quietly and hope someone notices'], correct: 0 },
    { q: 'Is it okay to feel scared when you get your first period?', a: ["Absolutely! It's a new experience, and it's okay to have questions.", 'Only if the moon is full', 'Ask a nervous potato'], correct: 0 },
    { q: 'What if you get your period while wearing white pants?', a: ['Take a breath, tie a jacket around your waist if needed, and find a trusted person who can help.', 'Turn your pants into a flag', 'Hide in a cloud of glitter'], correct: 0 },
    { q: 'Should you feel embarrassed about buying period products?', a: ['Never. Taking care of yourself is nothing to hide.', 'Hide behind a shopping cart', 'Ask a dragon to shop'], correct: 0 },
    { q: 'What should every girl keep in her backpack?', a: ['A small period pouch with pads, clean underwear, wipes, and a disposal bag.', 'A tiny marching band', 'A teapot for a penguin'], correct: 0 },
    { q: 'What should you do if you run out of pads at a sleepover?', a: ["Ask your host, a trusted adult, or another girl for help. There's no shame in it.", 'Ask a pillow for advice', 'Build a blanket fort'], correct: 0 },
    { q: "Is it okay to cancel plans because you aren't feeling up to them?", a: ["Yes! You can listen to your body and communicate how you're feeling.", 'Ask a squirrel to vote', 'Cancel with a kazoo'], correct: 0 },
    { q: 'What should you do if period discomfort interferes with school or everyday activities?', a: ["Tell a trusted adult. You don't have to push through severe discomfort.", 'Ask your backpack to take notes', 'Wait for a marching band'], correct: 0 },
    { q: 'What if a boy makes a joke about your period?', a: ["You don't owe him an explanation. You can calmly tell him it's not something to make fun of.", 'Ask a frog to explain it', 'Tell a banana joke'], correct: 0 },
    { q: "Is it okay to ask questions about periods even if you think they're silly?", a: ["Yes! No question is too silly when you're learning about yourself.", 'Wear a funny hat first', 'Only shoelaces may ask'], correct: 0 },
    { q: 'What does being a Period Sis mean?', a: ['Supporting yourself and other girls with kindness, confidence, and understanding.', 'Captain of a moon ship', 'Collecting rubber ducks'], correct: 0 },
    { q: 'Should you make fun of another girl for having a period accident?', a: ['Never. Show kindness and help her feel comfortable.', 'Start a silly dance contest', 'Ask a rubber duck to judge'], correct: 0 }
  ];

  const style = document.createElement('style');
  style.textContent = `
    #sisSpinGame{position:relative;overflow:hidden;margin:20px 0;padding:20px;border:2px solid #efc5d5;border-radius:24px;background:linear-gradient(145deg,#fffafd,#fff0f6 70%,#fff9fc);box-shadow:0 10px 24px rgba(125,65,99,.12);color:#4d3044}
    #sisSpinGame h2{margin:0 0 6px;font-size:1.4rem;color:#723c5c} #sisSpinGame p{margin:9px 0}
    #sisSpinGame .spin-stage{display:flex;align-items:center;justify-content:center;gap:22px;flex-wrap:wrap;padding:12px 0}
    #sisSpinGame .spin-avatar{width:116px;min-height:180px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 8px 7px rgba(105,65,91,.16))}
    #sisSpinGame .spin-avatar svg{width:112px!important;height:180px!important;max-width:100%}
    #sisSpinGame .wheel-wrap{position:relative;width:224px;height:224px;margin:16px auto 24px;filter:drop-shadow(0 12px 10px rgba(90,47,77,.24))}
    #sisSpinGame .wheel{position:relative;width:100%;height:100%;border:8px solid #9d4c78;border-radius:50%;box-sizing:border-box;overflow:hidden;background-color:#fff8fc;box-shadow:inset 0 4px 7px rgba(255,255,255,.95),inset 0 -8px 12px rgba(91,42,73,.2),0 3px 0 #743655;transition:transform 2.45s cubic-bezier(.12,.75,.18,1)}
    #sisSpinGame .wheel::before{content:'';position:absolute;inset:7px;border:2px solid rgba(255,255,255,.83);border-radius:50%;box-shadow:inset 0 0 0 1px rgba(123,58,91,.16);pointer-events:none;z-index:1}
    #sisSpinGame .wheel::after{content:'';position:absolute;left:9%;top:7%;width:43%;height:23%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,0));transform:rotate(-27deg);filter:blur(2px);pointer-events:none;z-index:1}
    #sisSpinGame .wheel span{position:absolute;left:50%;top:50%;z-index:2;display:flex;align-items:center;justify-content:center;width:22px;height:22px;border:1px solid rgba(255,255,255,.9);border-radius:50%;background:rgba(255,255,255,.78);box-shadow:0 1px 4px rgba(79,39,64,.2);font-weight:900;font-size:10px;line-height:1;color:#673b58}
    #sisSpinGame .wheel-hub{position:absolute;z-index:4;left:50%;top:50%;width:48px;height:48px;display:grid;place-items:center;transform:translate(-50%,-50%);border:0;border-radius:50%;background:#f4b1cf;box-shadow:0 3px 8px rgba(63,28,55,.28)}
    #sisSpinGame .wheel-pointer{position:absolute;left:50%;top:-7px;transform:translateX(-50%);z-index:6;width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-top:31px solid #b84f82;filter:drop-shadow(0 3px 2px rgba(72,35,59,.38))}
    #sisSpinGame button{font:inherit;cursor:pointer;border:0;border-radius:13px;padding:11px 15px;background:#a84f7c;color:#fff;font-weight:700;box-shadow:0 3px 0 #783856;transition:transform .12s ease,background .12s ease}
    #sisSpinGame button:hover{background:#81355d;transform:translateY(-1px)} #sisSpinGame button:focus-visible{outline:3px solid #f1a8ca;outline-offset:3px} #sisSpinGame button:disabled{opacity:.72;cursor:default;transform:none}
    #sisSpinGame .spin-go{display:block;margin:0 auto} #sisSpinGame .spin-answers{display:flex;flex-direction:column;align-items:stretch;gap:8px;max-width:520px;margin:10px auto}
    #sisSpinGame .spin-answers button{background:#fff;color:#643d57;border:1px solid #edc6d8;box-shadow:0 2px 0 #e4b5cb;text-align:left}
    #sisSpinGame .spin-answers button:hover{background:#ffe8f2} #sisSpinGame .spin-answers button:disabled{opacity:.78}
    #sisSpinGame .spin-question{font-weight:800;text-align:center;color:#63364f;font-size:1.1rem;min-height:1.5em}
    #sisSpinGame .spin-message{min-height:1.5em;text-align:center;font-weight:700;color:#744361}
    #sisSpinGame .spin-progress,#sisSpinGame .spin-stickers{text-align:center;color:#704762;font-size:.95rem}
    #sisSpinGame .spin-sticker-panel{margin-top:10px;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.68);border:1px solid #f0d2df}
    #sisSpinGame .spin-wiggle{animation:sis-wiggle .5s ease-in-out} @keyframes sis-wiggle{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-7px) rotate(-4deg)}75%{transform:translateX(7px) rotate(4deg)}}
    
    
    #sisSpinGame .sticker-pop{position:absolute;left:50%;top:46%;z-index:9;transform:translate(-50%,-50%);padding:10px 16px;border-radius:18px;background:#fff;color:#81355d;border:2px solid #f2c2d7;box-shadow:0 5px 18px rgba(92,38,70,.24);font-weight:900;animation:sis-pop 1.7s ease forwards;white-space:nowrap}
    @keyframes sis-pop{0%{opacity:0;scale:.65}15%,75%{opacity:1;scale:1.05}100%{opacity:0;scale:.95}}
    @media(max-width:600px){#sisSpinGame .spin-stage{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:center;gap:clamp(8px,3vw,14px);width:100%;max-width:390px;margin:0 auto}#sisSpinGame .spin-avatar{width:100%;min-width:0;min-height:0}#sisSpinGame .spin-avatar svg{width:100%!important;height:auto!important;max-width:112px;max-height:180px}#sisSpinGame .wheel-wrap{width:min(100%,224px);height:auto;aspect-ratio:1;margin:12px auto 18px}}
    @media(prefers-reduced-motion:reduce){#sisSpinGame .wheel{transition:none}#sisSpinGame .spin-wiggle,#sisSpinGame .sticker-pop{animation:none}}
  `;
  document.head.appendChild(style);

  const game = document.createElement('section');
  game.id = 'sisSpinGame';
  game.setAttribute('aria-label','Sis Spin game');
  game.innerHTML = '<h2> Sis Spin!</h2><p>Spin with your Sis, answer a question, and collect stickers!</p><div class="spin-stage"><div class="spin-avatar" aria-label="Your Sis"></div><div class="wheel-wrap"><div class="wheel" aria-hidden="true"></div><div class="wheel-hub" aria-hidden="true"></div><div class="wheel-pointer" aria-hidden="true"></div></div></div><button class="spin-go" type="button">Spin!</button><p class="spin-question" aria-live="polite">Ready when you are!</p><div class="spin-answers"></div><p class="spin-message" role="status" aria-live="polite"></p><div class="spin-sticker-panel"><p class="spin-progress" role="status" aria-live="polite"></p><p><strong>Sticker collection</strong></p><p class="spin-stickers" aria-live="polite"></p></div>';
  box.appendChild(game);

  const wheel = game.querySelector('.wheel');
  const avatar = game.querySelector('.spin-avatar');
  const go = game.querySelector('.spin-go');
  const question = game.querySelector('.spin-question');
  const answers = game.querySelector('.spin-answers');
  const message = game.querySelector('.spin-message');
  const stickers = game.querySelector('.spin-stickers');
  const progress = game.querySelector('.spin-progress');
  const lifetimeKey = 'periodSisSpinStickersV1';
  const dailyKey = 'periodSisSpinDailyProgressV1';
  const weeklyKey = 'periodSisSpinWeeklyCollectionV1';
  const rotationKey = 'sisSpinDailyQuestionRotationV3';
  const lastKey = 'sisSpinLastQuestionV1';
  const now = new Date();
  const dayStamp = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const weekStart = new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const dayOfWeek = weekStart.getDay() || 7;
  weekStart.setDate(weekStart.getDate()-dayOfWeek+1);
  const weekStamp = `${weekStart.getFullYear()}-${String(weekStart.getMonth()+1).padStart(2,'0')}-${String(weekStart.getDate()).padStart(2,'0')}`;
  const stickerResetKey='periodSisSpinCollectionResetV1';try{if(localStorage.getItem(stickerResetKey)!=='roster-reset-20261130-v2'){localStorage.setItem(lifetimeKey,'0');localStorage.setItem(weeklyKey,JSON.stringify({week:weekStamp,count:0}));localStorage.setItem(dailyKey,JSON.stringify({date:dayStamp,count:0,awarded:false}));localStorage.setItem(stickerResetKey,'roster-reset-20261130-v2');}}catch(_){} let lifetimeCount = 0, dailyCount = 0, dailyAwarded = false, weeklyCount = 0, rotation = 0;
  try {
    lifetimeCount = Math.max(0,Math.floor(Number(localStorage.getItem(lifetimeKey))||0));
    const savedDay = JSON.parse(localStorage.getItem(dailyKey)||'null');
    if (savedDay && savedDay.date === dayStamp) { dailyCount = Math.min(10,Math.max(0,Number(savedDay.count)||0)); dailyAwarded = !!savedDay.awarded; }
    const savedWeek = JSON.parse(localStorage.getItem(weeklyKey)||'null');
    if (savedWeek && savedWeek.week === weekStamp) weeklyCount = Math.max(0,Number(savedWeek.count)||0);
  } catch (_) {}
  if(dailyCount>=10&&!dailyAwarded){dailyCount=0;dailyAwarded=false;try{localStorage.setItem(dailyKey,JSON.stringify({date:dayStamp,count:0,awarded:false}));}catch(_){}}else if(dailyAwarded&&dailyCount<10){dailyAwarded=false;try{localStorage.setItem(dailyKey,JSON.stringify({date:dayStamp,count:dailyCount,awarded:false}));}catch(_){}}else if(dailyCount>=10&&dailyAwarded){let repaired=false;if(lifetimeCount<1){lifetimeCount=1;repaired=true;}if(weeklyCount<1){weeklyCount=1;repaired=true;}if(repaired){try{localStorage.setItem(lifetimeKey,String(lifetimeCount));localStorage.setItem(weeklyKey,JSON.stringify({week:weekStamp,count:weeklyCount}));}catch(_){}}}const refreshProgress = () => { progress.textContent = `${dailyCount} of 10 today`; };
  const stickerDesigns=[{kind:'sis',name:'Sis',category:'special',fill:'#e9d9f4',ink:'#57356f'},{kind:'flower',name:'Daisy',category:'Flowers & nature',glyph:'🌼',fill:'#ffe8a3',ink:'#96622c'},{kind:'flower',name:'Sunflower',category:'Flowers & nature',glyph:'🌻',fill:'#ffd789',ink:'#8a4b25'},{kind:'flower',name:'Tulip',category:'Flowers & nature',glyph:'🌷',fill:'#ffc8df',ink:'#943c66'},{kind:'flower',name:'Rose',category:'Flowers & nature',glyph:'🌹',fill:'#ffd0d0',ink:'#89394e'},{kind:'flower',name:'Lavender',category:'Flowers & nature',glyph:'💐',fill:'#e1d0ff',ink:'#62498b'},{kind:'flower',name:'Lucky Leaf',category:'Flowers & nature',glyph:'🍃',fill:'#c9f0d1',ink:'#35654b'},{kind:'flower',name:'Toadstool',category:'Flowers & nature',glyph:'🍄',fill:'#ffd5c8',ink:'#914a38'},{kind:'flower',name:'Rainbow Garden',category:'Flowers & nature',glyph:'🌈',fill:'#d1e5ff',ink:'#405f91'},{kind:'animal',name:'Bunny',category:'Cute animals',glyph:'🐰',fill:'#f8d9e8',ink:'#8c4d70'},{kind:'animal',name:'Kitten',category:'Cute animals',glyph:'🐱',fill:'#ffdfc7',ink:'#915336'},{kind:'animal',name:'Puppy',category:'Cute animals',glyph:'🐶',fill:'#ffe6b5',ink:'#87602f'},{kind:'animal',name:'Teddy Bear',category:'Cute animals',glyph:'🧸',fill:'#e8c7aa',ink:'#704a35'},{kind:'animal',name:'Butterfly',category:'Cute animals',glyph:'🦋',fill:'#d7d5ff',ink:'#51478e'},{kind:'fantasy',name:'Unicorn',category:'Princess & fantasy',glyph:'🦄',fill:'#f2d5ff',ink:'#744b91'},{kind:'crown',name:'Princess Crown',category:'Princess & fantasy',fill:'#ffe29b',ink:'#80551f'},{kind:'fantasy',name:'Wand of Wishes',category:'Princess & fantasy',glyph:'🪄',fill:'#d8e8ff',ink:'#455e91'},{kind:'fantasy',name:'Storybook Castle',category:'Princess & fantasy',glyph:'🏰',fill:'#f5d7e9',ink:'#824b70'},{kind:'fantasy',name:'Friendly Dragon',category:'Princess & fantasy',glyph:'🐉',fill:'#c8eed9',ink:'#3d6c54'},{kind:'beauty',name:'Lip Gloss',category:'Beauty & fashion',glyph:'💄',fill:'#ffc9d9',ink:'#943e60'},{kind:'beauty',name:'Mini Purse',category:'Beauty & fashion',glyph:'👛',fill:'#ecd0ff',ink:'#684888'},{kind:'beauty',name:'Satin Bow',category:'Beauty & fashion',glyph:'🎀',fill:'#ffd1e7',ink:'#963d6a'},{kind:'beauty',name:'Nail Polish',category:'Beauty & fashion',glyph:'💅',fill:'#d4edff',ink:'#46658b'},{kind:'food',name:'Cupcake',category:'Food & treats',glyph:'🧁',fill:'#ffe1ed',ink:'#8c4d6b'},{kind:'food',name:'Strawberry',category:'Food & treats',glyph:'🍓',fill:'#ffd0cb',ink:'#963e3c'},{kind:'food',name:'Ice Cream',category:'Food & treats',glyph:'🍦',fill:'#d9f1ff',ink:'#4b6781'},{kind:'food',name:'Candy',category:'Food & treats',glyph:'🍬',fill:'#e7d7ff',ink:'#664a8c'},{kind:'coffee',name:'Iced Coffee Cup',category:'Food & treats',fill:'#dfc8b4',ink:'#59402f'},{kind:'affirmation',name:'Kind',category:'Positive affirmations',word:'KIND',fill:'#ffdfb7',ink:'#85562b'},{kind:'affirmation',name:'Brave',category:'Positive affirmations',word:'BRAVE',fill:'#c8e8ff',ink:'#365b7d'},{kind:'affirmation',name:'Proud',category:'Positive affirmations',word:'PROUD',fill:'#f9d0e2',ink:'#8c4564'},{kind:'affirmation',name:'Loved',category:'Positive affirmations',word:'LOVED',fill:'#e4d5ff',ink:'#624989'},{kind:'school',name:'Book Stack',category:'School & hobbies',glyph:'📚',fill:'#d6edff',ink:'#426384'},{kind:'school',name:'Sparkly Pencil',category:'School & hobbies',glyph:'✏️',fill:'#fff0ad',ink:'#866426'},{kind:'school',name:'Music Notes',category:'School & hobbies',glyph:'🎵',fill:'#e3d7ff',ink:'#604e8b'},{kind:'school',name:'Soccer Star',category:'School & hobbies',glyph:'⚽',fill:'#d2efd8',ink:'#3d6548'},{kind:'glitter',name:'Twinkle Burst',category:'Puffy & glitter',glyph:'✨',fill:'#fff0b8',ink:'#886628'},{kind:'glitter',name:'Gemstone',category:'Puffy & glitter',glyph:'💎',fill:'#c9edff',ink:'#3f6686'},{kind:'heart',name:'Puffy Heart',category:'Puffy & glitter',fill:'#ffd0e4',ink:'#923e65'},{kind:'glitter',name:'Crystal Ball',category:'Puffy & glitter',glyph:'🔮',fill:'#e4d3ff',ink:'#644789'},{kind:'shield',name:'Shining Shield',category:'Puffy & glitter',fill:'#c8eddc',ink:'#37634e'},{kind:'emotion',name:'Happy',category:'Emotions & expressions',glyph:'😀',fill:'#ffe49a',ink:'#856024'},{kind:'emotion',name:'Excited',category:'Emotions & expressions',glyph:'🤩',fill:'#ffd1e9',ink:'#8e456d'},{kind:'emotion',name:'Sleepy',category:'Emotions & expressions',glyph:'😴',fill:'#d9ddff',ink:'#4f558a'},{kind:'emotion',name:'Surprised',category:'Emotions & expressions',glyph:'😮',fill:'#d3edff',ink:'#466986'},{kind:'random',name:'Mystery Gift',category:'Random',glyph:'🎁',fill:'#ffd3d8',ink:'#914852'},{kind:'random',name:'Tiny Planet',category:'Random',glyph:'🪐',fill:'#d8dbff',ink:'#4d548a'},{kind:'random',name:'Garden Snail',category:'Random',glyph:'🐌',fill:'#d5efd4',ink:'#426344'},{kind:'random',name:'Paper Airplane',category:'Random',glyph:'🛩️',fill:'#d4ecff',ink:'#476687'}]; const stickerIcons=(count)=>Array.from({length:count},(_,i)=>{const fills=['#ffd6e7','#f7d5ff','#ffe9a9','#c9e9ff','#cbeed8','#ffd4c5'],inks=['#8d4565','#674980','#87652c','#3f6384','#3c684d','#8a493a'],d=stickerDesigns[i]||{kind:'random',name:'Extended Sticker '+(i+1),category:'Random extension',glyph:['✨','💎','🌈','🦄'][i%4],fill:fills[i%fills.length],ink:inks[i%inks.length]},id='puffy'+i,defs='<defs><linearGradient id="'+id+'g" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="'+d.fill+'"/><stop offset="1" stop-color="'+d.ink+'" stop-opacity=".42"/></linearGradient><filter id="'+id+'s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="'+d.ink+'" flood-opacity=".42"/></filter></defs>',base='<circle cx="32" cy="32" r="26" fill="#fff" stroke="#fff" stroke-width="7" filter="url(#'+id+'s)"/><circle cx="32" cy="32" r="24" fill="url(#'+id+'g)" stroke="'+d.ink+'" stroke-width="2.3"/>',art='';if(d.kind==='sis'){const source=document.querySelector('#avatar svg');if(source){const copy=source.cloneNode(true);copy.setAttribute('x','15');copy.setAttribute('y','13');copy.setAttribute('width','34');copy.setAttribute('height','38');art=copy.outerHTML;}else art='<text x="32" y="39" text-anchor="middle" font-size="20" font-weight="bold" fill="'+d.ink+'">Sis</text>';}else if(d.kind==='heart'){const p='M32 50 14 32C4 22 14 11 23 15q6 2 9 9 4-7 10-9c9-4 19 7 8 17Z';art='<path d="'+p+'" fill="url(#'+id+'g)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="'+d.ink+'" stroke-width="2.2"/><path d="M18 25q4-9 11-3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>';}else if(d.kind==='crown'){const p='M16 44 13 23 24 31 32 15 40 31 51 23 48 44Z';art='<path d="'+p+'" fill="url(#'+id+'g)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="'+d.ink+'" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 48H47" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M17 48H47" stroke="'+d.ink+'" stroke-width="2.5" stroke-linecap="round"/><circle cx="13" cy="20" r="3" fill="#fff"/><circle cx="32" cy="12" r="3" fill="#fff"/><circle cx="51" cy="20" r="3" fill="#fff"/>';}else if(d.kind==='shield'){const p='M32 11 49 18V31Q47 43 32 52 17 43 15 31V18Z';art='<path d="'+p+'" fill="url(#'+id+'g)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="'+p+'" fill="none" stroke="'+d.ink+'" stroke-width="2.4"/><path d="m23 31 6 6 12-14" fill="none" stroke="'+d.ink+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 20q10-6 20 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>';}else if(d.kind==='coffee'){art='<path d="M22 22h20l-2 29H24Z" fill="url(#'+id+'g)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M22 22h20M25 29h14" fill="none" stroke="'+d.ink+'" stroke-width="2.2" stroke-linecap="round"/><path d="M28 15 34 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M40 29h5q5 0 4 5-1 4-7 4" fill="none" stroke="'+d.ink+'" stroke-width="2.5"/><path d="M26 34h12" stroke="#fff" stroke-width="2" opacity=".8"/>';}else if(d.kind==='affirmation'){art='<text x="32" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+(d.word.length>4?'12':'15')+'" font-weight="900" letter-spacing=".4" fill="#fff" stroke="'+d.ink+'" stroke-width=".7" paint-order="stroke">'+d.word+'</text><path d="m21 20 2 4 4 1-4 2-2 4-2-4-4-2 4-1Z" fill="#fff"/>';}else{art='<text x="32" y="43" text-anchor="middle" font-family="Arial,sans-serif" font-size="32">'+d.glyph+'</text>';}const shine='<ellipse cx="25" cy="14" rx="10" ry="3.5" transform="rotate(-22 25 14)" fill="#fff" opacity=".7"/>',serial=i>=stickerDesigns.length?'<text x="50" y="57" text-anchor="middle" font-family="Arial,sans-serif" font-size="7" font-weight="bold" fill="'+d.ink+'">'+(i+1)+'</text>':'',svg='<svg viewBox="0 0 64 64" width="54" height="54" role="img" aria-label="'+d.name+' puffy sticker" style="overflow:visible;filter:drop-shadow(0 3px 2px #6d456044)">'+defs+base+art+shine+serial+'</svg>';return '<span title="'+d.name+' · '+d.category+'" style="display:inline-flex;align-items:center;justify-content:center;width:58px;height:58px;margin:2px;vertical-align:middle">'+svg+'</span>';}).join(''); const refreshStickers = () => { stickers.innerHTML='<div style="padding:8px;border:2px dashed #e8a7ce;border-radius:12px;background:#fff7fb;margin:6px 0"><strong>This week · '+weeklyCount+'</strong><div aria-label="This week earned stickers">'+(weeklyCount?stickerIcons(weeklyCount):'—')+'</div></div><div style="padding:8px;border:2px dashed #e8a7ce;border-radius:12px;background:#fff7fb;margin:6px 0"><strong>Lifetime · '+lifetimeCount+'</strong><div aria-label="Lifetime earned stickers">'+(lifetimeCount?stickerIcons(lifetimeCount):'—')+'</div></div>'; };
  refreshProgress(); refreshStickers();

  const refreshAvatar = () => {
    const source = document.querySelector('#avatar svg');
    if (source) { const clone = source.cloneNode(true); clone.setAttribute('aria-label','Your custom Sis'); avatar.replaceChildren(clone); }
    else avatar.textContent = 'Your Sis is getting ready!';
  };
  refreshAvatar();

  const shuffle = list => { for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];} return list; };
  const validUnique = (list,max) => Array.isArray(list) ? list.filter((n,i)=>Number.isInteger(n)&&n>=0&&n<max&&list.indexOf(n)===i) : [];
  const allIndices = questions.map((_,i)=>i);
  let weekSet=[], weekDeck=[], reserve=[];
  try {
    const saved=JSON.parse(localStorage.getItem(rotationKey)||'null');
    if(saved && saved.date===dayStamp && validUnique(saved.set,questions.length).length===10){
      weekSet=validUnique(saved.set,questions.length);
      weekDeck=validUnique(saved.deck,10);
      reserve=validUnique(saved.reserve,questions.length).filter(i=>!weekSet.includes(i));
    } else {
      reserve=saved ? validUnique(saved.reserve,questions.length) : shuffle([...allIndices]);
      if(reserve.length<10){
        const avoid=saved ? validUnique(saved.set,questions.length) : [];
        reserve=reserve.concat(shuffle(allIndices.filter(i=>!reserve.includes(i)&&!avoid.includes(i))));
      }
      weekSet=reserve.splice(0,10);
      weekDeck=shuffle(weekSet.map((_,i)=>i));
      localStorage.setItem(rotationKey,JSON.stringify({date:dayStamp,set:weekSet,deck:weekDeck,reserve}));
    }
  } catch (_) {
    reserve=shuffle([...allIndices]); weekSet=reserve.splice(0,10); weekDeck=shuffle(weekSet.map((_,i)=>i));
  }
  if(weekSet.length!==10){reserve=shuffle([...allIndices]);weekSet=reserve.splice(0,10);weekDeck=shuffle(weekSet.map((_,i)=>i));}
  const saveRotation=()=>{try{localStorage.setItem(rotationKey,JSON.stringify({date:dayStamp,set:weekSet,deck:weekDeck,reserve}));}catch(_){}};

  const palette = ['#f6c6dc','#f6d8a9','#bfe4d2','#b9d7f5','#e0c5ef','#f8d1c5','#c5e2e8','#f4c5c9','#f4d9e7','#d3e9d8'];
  const slice = 360 / 10; const gradientStartAngle = -90; const labelRadius = 64;
  const stops = ['#000 0deg 0.8deg',...Array.from({length:10},(_,i) => `${palette[i%palette.length]} ${i*slice+0.8}deg ${(i+1)*slice-0.8}deg,#000 ${(i+1)*slice-0.8}deg ${(i+1)*slice+0.8}deg`)].join(',');
  wheel.style.background = `radial-gradient(circle at 30% 23%,rgba(255,255,255,.48),transparent 48%),conic-gradient(from -90deg,${stops})`;
  for (let i=0;i<10;i++) {
    const label = document.createElement('span');
    const angle = gradientStartAngle+i*slice+slice/2;
    label.textContent = String(i+1);
    label.style.transform = `translate(-50%,-50%) rotate(${angle}deg) translateY(-${labelRadius}px) rotate(${-angle}deg)`;
    wheel.appendChild(label);
  }

  const confetti=()=>{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!document.getElementById('sisConfettiStyle')){const css=document.createElement('style');css.id='sisConfettiStyle';css.textContent='.confetti-piece{position:absolute;top:-10px;pointer-events:none;z-index:8;animation:sis-confetti-fall var(--duration) cubic-bezier(.2,.6,.4,1) var(--delay) forwards}@keyframes sis-confetti-fall{to{transform:translate3d(var(--drift),300px,0) rotate(var(--rot));opacity:0}}';document.head.appendChild(css);}const colors=['#f28db6','#f6c85f','#8acfb6','#83bde9','#b99ae2','#ff9c80'];for(let i=0;i<32;i++){const piece=document.createElement('i');piece.className='confetti-piece';piece.setAttribute('aria-hidden','true');const shape=i%4;piece.style.width=(4+Math.random()*7)+'px';piece.style.height=(shape===3?12+Math.random()*10:4+Math.random()*8)+'px';piece.style.backgroundColor=colors[Math.floor(Math.random()*colors.length)];piece.style.borderRadius=shape===2?'50%':shape===3?'6px 2px':'1px';piece.style.left=(Math.random()*100)+'%';piece.style.setProperty('--drift',(Math.random()*130-65)+'px');piece.style.setProperty('--rot',Math.floor(Math.random()*720-360)+'deg');piece.style.setProperty('--duration',(1.1+Math.random()*.8)+'s');piece.style.setProperty('--delay',(Math.random()*.18)+'s');game.appendChild(piece);setTimeout(()=>piece.remove(),2200);}}; const showSticker = () => {
    const pop = document.createElement('div'); refreshStickers();     const forceShelf=(label,count)=>{       let shelf=stickers.querySelector(`[aria-label="${label}"]`);       if(!shelf){shelf=document.createElement('div');shelf.setAttribute('aria-label',label);stickers.appendChild(shelf);}       const current=shelf.querySelectorAll('svg').length;       if(current<count){         const rendered=document.createElement('div');rendered.innerHTML=stickerIcons(count);         const icons=rendered.querySelectorAll('svg');         for(let i=current;i<count&&i<icons.length;i++)shelf.appendChild(icons[i].cloneNode(true));       }     };     forceShelf('This week earned stickers',weeklyCount);     forceShelf('Lifetime earned stickers',lifetimeCount);     pop.className='sticker-pop'; pop.setAttribute('role','status'); pop.textContent='New sticker earned!'; game.appendChild(pop); setTimeout(()=>pop.remove(),1800);
  };
  const nextQuestion = () => {
    if(!weekDeck.length){const previous=[...weekSet];if(reserve.length<10)reserve=shuffle(allIndices.filter(i=>!reserve.includes(i)&&!previous.includes(i)));weekSet=reserve.splice(0,10);weekDeck=shuffle(weekSet.map((_,i)=>i));}
    let slot=weekDeck.shift();
    let idx=weekSet[slot];
    let last=null; try{last=Number(localStorage.getItem(lastKey));}catch(_){}
    if(weekDeck.length && idx===last){const j=1+Math.floor(Math.random()*(weekDeck.length));[slot,weekDeck[j-1]]=[weekDeck[j-1],slot];idx=weekSet[slot];}
    saveRotation();
    try{localStorage.setItem(lastKey,String(idx));}catch(_){}
    if(!Number.isInteger(idx)||!questions[idx]){weekSet=shuffle([...allIndices]).slice(0,10);weekDeck=shuffle(weekSet.map((_,i)=>i));slot=weekDeck.shift();idx=weekSet[slot];}saveRotation();try{localStorage.setItem(lastKey,String(idx));}catch(_){}return {slot,idx,question:questions[idx]};
  };

  go.addEventListener('click',()=>{
    refreshAvatar(); go.disabled=true; answers.replaceChildren(); message.textContent=''; question.textContent='Spinning…';
    let draw,item;try{draw=nextQuestion();item=draw.question;}catch(_){go.disabled=false;question.textContent='Ready when you are!';message.textContent='The wheel needs a quick reset. Please try again!';return;}if(!item){go.disabled=false;question.textContent='Ready when you are!';message.textContent='The wheel needs a quick reset. Please try again!';return;}
    const target=(360-(draw.slot*slice+slice/2)+360)%360;
    rotation += 1800 + ((target-(rotation%360)+360)%360);
    wheel.style.transform=`rotate(${rotation}deg)`;
    const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(()=>{
      question.textContent=`Question ${draw.slot+1} of 10: ${item.q}`;
      item.a.forEach((text,i)=>{
        const button=document.createElement('button'); button.type='button'; button.textContent=text;
        button.addEventListener('click',()=>{
          if(i!==item.correct){
            message.textContent=['Oops! Your Sis did a silly wiggle. Try again!','Boop! Your Sis says, “Not quite!” Try again!','Oops-a-daisy! Your Sis is doing the wiggly dance!'][Math.floor(Math.random()*3)];
            avatar.classList.remove('spin-wiggle'); void avatar.offsetWidth; avatar.classList.add('spin-wiggle'); button.disabled=true;
            return;
          }
          answers.querySelectorAll('button').forEach(b=>{b.disabled=true;});
          if(dailyCount<10) dailyCount=Math.min(10,dailyCount+1);
          let earnsSticker=false;
          if(dailyCount>=10&&!dailyAwarded){
            earnsSticker=true; dailyAwarded=true; lifetimeCount+=1; weeklyCount+=1;
            try{localStorage.setItem(lifetimeKey,String(lifetimeCount));localStorage.setItem(weeklyKey,JSON.stringify({week:weekStamp,count:weeklyCount}));}catch(_){}
          }
          try{localStorage.setItem(dailyKey,JSON.stringify({date:dayStamp,count:dailyCount,awarded:dailyAwarded}));}catch(_){}
          refreshProgress();refreshStickers();confetti();
          message.textContent=earnsSticker?`That's 10 today! New sticker earned. Answer: ${item.a[item.correct]}`:`You got it! Answer: ${item.a[item.correct]}`;
          if(earnsSticker)showSticker();
          go.disabled=false;go.textContent='Spin again!';
        });
        answers.appendChild(button);
      });
    },reduced?40:2500);
  });
})();
